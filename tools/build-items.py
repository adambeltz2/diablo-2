#!/usr/bin/env python3
"""Write assets/js/items-data.js, the item reference behind /items.

The page lists every unique and every set item a player can find in Diablo II:
Resurrected, read from the game's own tables rather than typed by hand:

    python3 tools/build-items.py

Sources (downloaded once into .cache/d2data-items/, which is gitignored): the
blizzhackers/d2data JSON export of the current D2R game files, which includes
the Reign of the Warlock rows, plus its English string table, which turns the
tables' internal names into the names the game shows. It is the same export and
the same rules as tools/build-grail.py, so the two lists agree.

What counts:
  uniques    every row marked spawnable, minus the six quest items. The eight
             Rainbow Facets stay separate (each element, on death or on level
             up), and a sunder charm counts in the Latent form it drops in.
  set items  every row marked spawnable, with the name of its set.

The one number on the page is the item's required level: the game's `lvl req`
column, which is the character level you must reach to wear the item. It is not
the item level a monster has to reach for the item to drop — the drop-locations
guide and the level 85 area table cover that — and the page says so.

Each entry keeps the game's own row number as its id. The output is committed;
the deploy build only checks it.
"""

from __future__ import annotations

import json
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "d2data-items"
BASE = "https://raw.githubusercontent.com/blizzhackers/d2data/master/json/"
FILES = ("uniqueitems", "setitems", "sets", "armor", "weapons", "misc", "allstrings-eng")
OUT = ROOT / "assets" / "js" / "items-data.js"

# Quest items are uniques in the tables but nobody hunts them for a grail.
QUEST = {"Amulet of the Viper", "Staff of Kings", "Horadric Staff", "Hell Forge Hammer", "KhalimFlail", "SuperKhalimFlail"}

# The slot a base item belongs to, from its item type code.
SLOTS = [
    ("Helms", {"helm", "circ", "pelt", "phlm"}),
    ("Body armour", {"tors"}),
    ("Shields and off-hands", {"shie", "ashd", "head"}),
    ("Gloves", {"glov"}),
    ("Belts", {"belt"}),
    ("Boots", {"boot"}),
    ("Rings and amulets", {"ring", "amul"}),
    ("Charms and jewels", {"scha", "mcha", "lcha", "jewl"}),
]
SLOT_ORDER = [s for s, _ in SLOTS] + ["Weapons"]

ELEMENTS = {"ltng": "Lightning", "cold": "Cold", "fire": "Fire", "pois": "Poison"}


def fetch(name: str) -> dict:
    CACHE.mkdir(parents=True, exist_ok=True)
    path = CACHE / (name + ".json")
    if not path.exists():
        print("downloading", name)
        urllib.request.urlretrieve(BASE + name + ".json", path)
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> int:
    data = {name: fetch(name) for name in FILES}
    strings = data["allstrings-eng"]

    def text(key: str) -> str:
        value = strings.get(key, key)
        value = re.sub(r"ÿc.", "", value)  # colour codes
        value = value.split("\n")[-1]  # some strings carry a second line on top
        return value.strip()

    bases = {}
    types = {}
    for table in ("armor", "weapons", "misc"):
        for row in data[table].values():
            code = row.get("code")
            if not code:
                continue
            bases[code] = text(row.get("namestr") or row.get("name") or code)
            types[code] = (row.get("type"), table)

    def slot(code: str) -> str:
        itype, table = types.get(code, (None, None))
        if table == "weapons":
            return "Weapons"
        for name, codes in SLOTS:
            if itype in codes:
                return name
        if table == "armor":  # class-only and expansion off-hands
            return "Shields and off-hands"
        return "Charms and jewels"

    problems: list[str] = []
    no_level = 0

    def level_of(row: dict) -> int:
        nonlocal no_level
        raw = row.get("lvl req")
        try:
            value = int(raw)
        except (TypeError, ValueError):
            no_level += 1
            return 0
        if value <= 0:
            no_level += 1
            return 0
        return value

    items = []
    for row in data["uniqueitems"].values():
        index = row.get("index")
        if not index or row.get("spawnable") != 1 or index in QUEST:
            continue
        name = text(index)
        base = bases.get(row.get("code"), "")
        if index == "Rainbow Facet":
            props = [row.get("prop%d" % i) or "" for i in range(1, 12)]
            element = next((ELEMENTS[p[4:]] for p in props if p.startswith("dmg-") and p[4:] in ELEMENTS), "")
            when = "on death" if "death-skill" in props else "on level-up" if "levelup-skill" in props else ""
            if not element or not when:
                problems.append("a Rainbow Facet row has no element or trigger")
            name = "Rainbow Facet (%s, %s)" % (element, when)
        if not base:
            problems.append("%s has no base item" % name)
        items.append([row["*ID"], name, base, slot(row.get("code")), "unique", level_of(row), ""])

    set_names = {row.get("index"): text(row.get("index")) for row in data["sets"].values() if row.get("index")}
    for row in data["setitems"].values():
        index = row.get("index")
        if not index or row.get("spawnable") != 1:
            continue
        set_key = row.get("set")
        if set_key not in set_names:
            problems.append("set item %s names an unknown set %r" % (index, set_key))
        base = bases.get(row.get("item"), "")
        if not base:
            problems.append("%s has no base item" % index)
        items.append([
            row["*ID"],
            text(index),
            base,
            slot(row.get("item")),
            "set",
            level_of(row),
            set_names.get(set_key, set_key),
        ])

    seen = set()
    for it in items:
        key = (it[4], it[0])
        if key in seen:
            problems.append("%s id %r repeats" % (it[4], it[0]))
        seen.add(key)
        if not it[1] or "ÿ" in it[1]:
            problems.append("%s %r has no clean name" % (it[4], it[0]))
        if it[3] not in SLOT_ORDER:
            problems.append("%s has an unknown slot %r" % (it[1], it[3]))
        if it[4] == "set" and not it[6]:
            problems.append("set item %s has no set name" % it[1])
    uniques = [it for it in items if it[4] == "unique"]
    sets = [it for it in items if it[4] == "set"]
    if len({it[1] for it in uniques}) != len(uniques):
        problems.append("two uniques share a name")
    if len({it[1] for it in sets}) != len(sets):
        problems.append("two set items share a name")
    if problems:
        print("\n".join(problems), file=sys.stderr)
        return 1

    order = {s: i for i, s in enumerate(SLOT_ORDER)}
    items.sort(key=lambda r: (order[r[3]], r[4], r[5], r[1].lower()))

    lines = [
        "/* Generated by tools/build-items.py from the D2R game tables (blizzhackers/d2data). Do not edit by hand. */",
        "/* [id, name, base, slot, kind, required level, set name]. Required level is the game's `lvl req`:",
        "   the character level you must reach to wear the item. 0 means the tables give none. */",
        "const ITEMS = {",
        "  slots: " + json.dumps(SLOT_ORDER, ensure_ascii=False) + ",",
        "  items: [",
    ]
    lines += ["    " + json.dumps(r, ensure_ascii=False) + "," for r in items]
    lines += ["  ]", "};", ""]
    OUT.write_text("\n".join(lines), encoding="utf-8")

    print("wrote %s: %d uniques, %d set items in %d sets, %d rows without a required level"
          % (OUT.relative_to(ROOT), len(uniques), len(sets), len({it[6] for it in sets}), no_level))
    return 0


if __name__ == "__main__":
    sys.exit(main())
