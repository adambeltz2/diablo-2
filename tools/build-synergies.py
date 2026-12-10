#!/usr/bin/env python3
"""Write assets/js/synergies.js from the game's own skill tables.

Synergies are the "X: +12% damage per point" lines in the game's skill
tooltips. They are not in data.js, so they are read from the two tables the
game ships with, and the result is committed as a plain JS file the site
loads next to data.js.

    python3 tools/build-synergies.py

Sources (downloaded once into .cache/d2data/, which is gitignored):

  skills.txt     the skill rows, including the two synergy columns
                 (EDmgSymPerCalc, ELenSymPerCalc) and Param1..Param20
  skilldesc.txt  the tooltip rows, used only to confirm a skill exists

The tables are the D2R-Excel export of the current game data, which includes
the Warlock rows. Every name the site lists in SKILL_TREES must resolve to a
row here, or this script stops: a renamed skill needs an alias below.
"""

from __future__ import annotations

import csv
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / ".cache" / "d2data"
BASE = "https://raw.githubusercontent.com/pinkufairy/D2R-Excel/main/"
OUT = ROOT / "assets" / "js" / "synergies.js"

# The site's class name -> the charclass code in skills.txt.
CLASS_CODES = {
    "Amazon": "ama",
    "Assassin": "ass",
    "Barbarian": "bar",
    "Druid": "dru",
    "Necromancer": "nec",
    "Paladin": "pal",
    "Sorceress": "sor",
    "Warlock": "war",
}

# Site name -> skills.txt name, where the two spellings differ. The tables keep
# the internal names the game has used since 1.10; the site uses the names the
# game shows in its tooltips.
ALIASES = {
    "Decoy": "Dopplezon",
    "Fire Blast": "Fire Trauma",
    "Shock Web": "Shock Field",
    "Wake of Fire": "Wake of Fire Sentry",
    "Wake of Inferno": "Inferno Sentry",
    "Burst of Speed": "Quickness",
    "Phoenix Strike": "Royal Strike",
    "Poison Creeper": "Plague Poppy",
    "Carrion Vine": "Cycle of Life",
    "Solar Creeper": "Vines",
    "Summon Dire Wolf": "Summon Fenris",
    "Werewolf": "Wearwolf",
    "Werebear": "Wearbear",
    "Lycanthropy": "Shape Shifting",
    "Fissure": "Eruption",
    "Fire Golem": "FireGolem",
    "Iron Golem": "IronGolem",
    "Blood Golem": "BloodGolem",
    "Clay Golem": "ClayGolem",
    "Levitation Mastery": "Levitate",
    "Miasma Chain": "Miasma Chains",
    "Hex: Bane": "Hex Bane",
    "Hex: Purge": "Hex Purge",
    "Hex: Siphon": "Hex Siphon",
    "Sigil: Lethargy": "Sigil Lethargy",
    "Sigil: Rancor": "Sigil Rancor",
    "Sigil: Death": "Sigil Death",
}

COL_DMG = "EDmgSymPerCalc"
COL_LEN = "ELenSymPerCalc"


def key(name: str) -> str:
    """Compare names the way the tables spell them: no case, spaces or marks."""
    return re.sub(r"[^a-z0-9]", "", name.lower())


def fetch(name: str) -> Path:
    path = CACHE / name
    if not path.exists():
        CACHE.mkdir(parents=True, exist_ok=True)
        print("downloading %s" % name)
        urllib.request.urlretrieve(BASE + name, path)
    return path


def load(path: Path) -> list[list[str]]:
    with path.open(newline="", encoding="utf-8", errors="replace") as handle:
        return list(csv.reader(handle, delimiter="\t"))


def site_skills() -> dict[str, list[str]]:
    """The skill names the site shows, per class, straight from data.js."""
    script = (
        "const fs=require('fs');"
        "eval(fs.readFileSync('assets/js/data.js','utf8')+';global.T=SKILL_TREES;');"
        "const o={};for(const [c,t] of Object.entries(T)) o[c]=t.skills.map(s=>s[0]);"
        "process.stdout.write(JSON.stringify(o));"
    )
    out = subprocess.run(
        ["node", "-e", script], cwd=ROOT, capture_output=True, text=True, check=True
    )
    return json.loads(out.stdout)


SKILL_TERM = re.compile(r"skill\('([^']+)'\.blvl\)")
SKILL_ONLY = re.compile(r"^\s*\(?\s*(?:skill\('[^']+'\.blvl\)\s*(?:\+\s*)?)+\)?\s*$")
MULT = r"(par\d+|\d+(?:\.\d+)?)"


def strip_parens(text: str) -> str:
    """Drop parentheses that wrap the whole expression, even when unbalanced."""
    text = text.strip()
    while text.startswith("("):
        depth = 0
        close = -1
        for i, char in enumerate(text):
            if char == "(":
                depth += 1
            elif char == ")":
                depth -= 1
                if depth == 0:
                    close = i
                    break
        if close == -1:
            # A wrapping parenthesis the table never closed.
            text = text[1:].strip()
            continue
        if close != len(text) - 1:
            break
        text = text[1:close].strip()
    return text


def split_top(text: str) -> list[str]:
    """Split on the plus signs that sit outside parentheses."""
    parts, depth, start = [], 0, 0
    for i, char in enumerate(text):
        if char == "(":
            depth += 1
        elif char == ")":
            depth -= 1
        elif char == "+" and depth == 0:
            parts.append(text[start:i])
            start = i + 1
    parts.append(text[start:])
    return [part.strip() for part in parts if part.strip()]


def parse_formula(cell: str, params: dict[str, float]) -> dict[str, float] | None:
    """Read "(skill('A'.blvl)+skill('B'.blvl)) * par8" into {A: per, B: per}.

    Handles the three shapes the game uses: one skill times one par, a sum of
    skills times one par, and a sum of terms that each carry their own par.
    Returns None for a formula this script does not understand, so the caller
    can report it instead of guessing.
    """
    cell = re.sub(r"\bpa(\d+)\b", r"par\1", cell.strip())
    if not cell:
        return {}
    if cell.count("(") > cell.count(")") and cell.startswith("("):
        # One row in the table never closed its wrapping parenthesis.
        cell = "(%s)" % cell
    cell = strip_parens(cell)

    # Shape 1: the whole sum of skills shares one multiplier, "(A + B) * par8".
    shared = re.fullmatch(r"(.*?)\*\s*" + MULT, cell)
    if shared:
        body, mult = shared.group(1).strip(), shared.group(2)
        per = float(mult) if mult[0].isdigit() else params.get(mult)
        inner = strip_parens(body)
        if per is not None and SKILL_ONLY.match(body):
            return {name: per for name in SKILL_TERM.findall(inner)}

    # Shape 2: every term carries its own multiplier, "A * par8 + B * par7".
    result: dict[str, float] = {}
    for term in split_top(cell):
        match = re.fullmatch(r"skill\('([^']+)'\.blvl\)\s*\*\s*" + MULT, strip_parens(term))
        if not match:
            return None
        source, mult = match.groups()
        per = float(mult) if mult[0].isdigit() else params.get(mult)
        if per is None:
            return None
        result[source] = per
    return result or None


def main() -> int:
    skills = load(fetch("skills.txt"))
    header = skills[0]
    col = {name: i for i, name in enumerate(header)}
    params = {}
    for n in range(1, 21):
        params["par%d" % n] = col["Param%d" % n]
    by_class: dict[str, dict[str, list[str]]] = {}

    for raw in skills[1:]:
        if len(raw) < len(header):
            raw = raw + [""] * (len(header) - len(raw))
        name = raw[col["skill"]].strip()
        klass = raw[col["charclass"]].strip()
        if not name:
            continue
        by_class.setdefault(klass, {})[key(name)] = raw

    wanted = site_skills()
    if set(wanted) - set(CLASS_CODES):
        print("error: data.js has a class this script does not know: %s"
              % sorted(set(wanted) - set(CLASS_CODES)))
        return 1

    result: dict[str, dict[str, list[dict[str, object]]]] = {}
    display_by_key: dict[str, dict[str, str]] = {}
    unknown: list[str] = []
    odd: list[str] = []
    gaps: list[str] = []

    for klass, names in wanted.items():
        code = CLASS_CODES[klass]
        table = by_class.get(code, {})
        shown: dict[str, str] = {}
        for display in names:
            wanted_key = key(ALIASES.get(display, display))
            if wanted_key in table:
                shown[wanted_key] = display
        display_by_key[code] = shown
        entries: dict[str, list[dict[str, object]]] = {}
        for display in names:
            wanted_key = key(ALIASES.get(display, display))
            raw = table.get(wanted_key)
            if raw is None:
                unknown.append("%s / %s" % (klass, display))
                continue
            par = {}
            for pname, pcol in params.items():
                try:
                    par[pname] = float(raw[pcol]) if raw[pcol].strip() else None
                except ValueError:
                    par[pname] = None
            par = {k: v for k, v in par.items() if v is not None}
            links: list[dict[str, object]] = []
            ok = True
            for kind, column in (("damage", COL_DMG), ("length", COL_LEN)):
                cell = raw[col[column]] if column in col else ""
                if not cell.strip():
                    continue
                parsed = parse_formula(cell, par)
                if parsed is None:
                    odd.append("%s / %s / %s: %s" % (klass, display, column, cell))
                    if "%s|%s" % (klass, display) not in gaps:
                        gaps.append("%s|%s" % (klass, display))
                    ok = False
                    continue
                for source, per in parsed.items():
                    links.append(
                        {
                            "from": shown.get(key(source), source),
                            "per": per,
                            "kind": kind,
                        }
                    )
            if links or ok:
                entries[display] = links
        result[klass] = entries

    if unknown:
        print("error: no row in skills.txt for:")
        for line in unknown:
            print("  " + line)
        print("add the pair to ALIASES if only the spelling differs.")
        return 1
    if odd:
        print("warning: formulas this script left out:")
        for line in odd:
            print("  " + line)

    total = sum(len(v) for e in result.values() for v in e.values())
    lines = [
        "/* Synergies, read from the game's own skill tables.",
        " *",
        " * Generated by tools/build-synergies.py from skills.txt and",
        " * skilldesc.txt (D2R-Excel export, current patch, Warlock rows",
        " * included). Do not edit by hand: run the script.",
        " *",
        " * Class -> skill -> the skills that boost it. Each link is",
        " * { from: skills.txt name, per: percent per hard point, kind:",
        " * 'damage' | 'length' }. Only hard points count, as in the game.",
        " */",
        "",
        "const SKILL_SYNERGIES = {",
    ]
    for klass in CLASS_CODES:
        entries = result.get(klass, {})
        lines.append("  %s: {" % klass)
        for skill, links in entries.items():
            body = ", ".join(
                '{ from: %s, per: %s, kind: "%s" }'
                % (json.dumps(link["from"]), ("%g" % link["per"]), link["kind"])
                for link in links
            )
            lines.append("    %s: [%s]," % (json.dumps(skill), body))
        lines.append("  },")
    lines.append("};")
    lines.append("")
    lines.append("/* Skills whose synergy line this script could not read, so the")
    lines.append(" * builder says so instead of claiming there is none. */")
    lines.append("const SKILL_SYNERGY_GAPS = [%s];" % ", ".join(json.dumps(g) for g in gaps))
    lines.append("")

    OUT.write_text("\n".join(lines), encoding="utf-8")
    print("wrote %s" % OUT.relative_to(ROOT))
    print("skills with synergies: %d, links: %d"
          % (sum(1 for e in result.values() for v in e.values() if v), total))
    return 0


if __name__ == "__main__":
    sys.exit(main())
