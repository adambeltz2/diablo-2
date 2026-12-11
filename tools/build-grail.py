#!/usr/bin/env python3
"""Write assets/js/grail-data.js, the item list the Holy Grail tracker ticks off.

The list is every unique, set item and runeword a player can find or make in
Diablo II: Resurrected, read from the game's own tables rather than typed by
hand, so nothing is misspelt or missing:

    python3 tools/build-grail.py

Sources (downloaded once into .cache/d2data-grail/, which is gitignored): the
blizzhackers/d2data JSON export of the current D2R game files, which includes
the Reign of the Warlock rows, plus its English string table, which turns the
tables' internal names ("Thudergod's Vigor", "Unique Warlock Helm") into the
names the game shows ("Thundergod's Vigor", "Hellwarden's Will").

What counts:
  uniques    every row marked spawnable, minus the six quest items. The eight
             Rainbow Facets stay separate (each element, on death or on level
             up), and a sunder charm counts in the Latent form it drops in.
  set items  every row marked spawnable, grouped by its set.
  runewords  every recipe the game marks complete; a recipe with two rows
             (Hustle in armour and in a weapon) counts once.

Each entry keeps the game's own row number as its id, so a player's ticks
survive a re-run of this script. The output is committed; the deploy build
only checks it.
"""

from __future__ import annotations

import json
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "d2data-grail"
BASE = "https://raw.githubusercontent.com/blizzhackers/d2data/master/json/"
FILES = ("uniqueitems", "setitems", "sets", "runes", "armor", "weapons", "misc", "allstrings-eng")
OUT = ROOT / "assets" / "js" / "grail-data.js"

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
RUNES = ["El", "Eld", "Tir", "Nef", "Eth", "Ith", "Tal", "Ral", "Ort", "Thul", "Amn", "Sol", "Shael", "Dol", "Hel", "Io", "Lum",
         "Ko", "Fal", "Lem", "Pul", "Um", "Mal", "Ist", "Gul", "Vex", "Ohm", "Lo", "Sur", "Ber", "Jah", "Cham", "Zod"]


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

    uniques = []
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
        uniques.append([row["*ID"], name, base, slot(row.get("code"))])

    set_names = {row.get("index"): text(row.get("index")) for row in data["sets"].values() if row.get("index")}
    sets = []
    for row in data["setitems"].values():
        index = row.get("index")
        if not index or row.get("spawnable") != 1:
            continue
        set_key = row.get("set")
        if set_key not in set_names:
            problems.append("set item %s names an unknown set %r" % (index, set_key))
        sets.append([row["*ID"], text(index), bases.get(row.get("item"), ""), set_names.get(set_key, set_key)])

    runewords = []
    seen = set()
    for row in data["runes"].values():
        if row.get("complete") != 1:
            continue
        name = re.sub(r"\s*\(.*\)$", "", row.get("*Rune Name") or "").strip()
        if not name or name in seen:
            continue
        seen.add(name)
        runes = []
        for i in range(1, 7):
            code = row.get("Rune%d" % i)
            if code:
                n = int(code[1:]) if re.fullmatch(r"r\d\d", code) else 0
                if not 1 <= n <= len(RUNES):
                    problems.append("runeword %s has an unknown rune %r" % (name, code))
                    continue
                runes.append(RUNES[n - 1])
        runewords.append([row["Name"], name, " · ".join(runes)])

    # Every name must be a real string, every id unique within its list.
    for label, rows in (("unique", uniques), ("set item", sets), ("runeword", runewords)):
        ids = [r[0] for r in rows]
        if len(ids) != len(set(ids)):
            problems.append("%s ids repeat" % label)
        for r in rows:
            if not r[1] or "ÿ" in r[1]:
                problems.append("%s %r has no clean name" % (label, r[0]))
    if len({r[1] for r in uniques}) != len(uniques):
        problems.append("two uniques share a name: %s" % sorted({r[1] for r in uniques if [x[1] for x in uniques].count(r[1]) > 1}))
    if problems:
        print("\n".join(problems), file=sys.stderr)
        return 1

    order = {s: i for i, s in enumerate(SLOT_ORDER)}
    uniques.sort(key=lambda r: (order[r[3]], r[1].lower()))
    sets.sort(key=lambda r: (r[3].lower(), r[0]))
    runewords.sort(key=lambda r: r[1].lower())

    lines = [
        "/* Generated by tools/build-grail.py from the D2R game tables (blizzhackers/d2data). Do not edit by hand. */",
        "/* Uniques: [id, name, base, slot]. Set items: [id, name, base, set]. Runewords: [id, name, runes]. */",
        "const GRAIL = {",
        "  slots: " + json.dumps(SLOT_ORDER, ensure_ascii=False) + ",",
        "  uniques: [",
    ]
    lines += ["    " + json.dumps(r, ensure_ascii=False) + "," for r in uniques]
    lines += ["  ],", "  sets: ["]
    lines += ["    " + json.dumps(r, ensure_ascii=False) + "," for r in sets]
    lines += ["  ],", "  runewords: ["]
    lines += ["    " + json.dumps(r, ensure_ascii=False) + "," for r in runewords]
    lines += ["  ]", "};", ""]
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print("wrote %s: %d uniques, %d set items in %d sets, %d runewords"
          % (OUT.relative_to(ROOT), len(uniques), len(sets), len({r[3] for r in sets}), len(runewords)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
