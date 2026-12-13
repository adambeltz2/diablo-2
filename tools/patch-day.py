#!/usr/bin/env python3
"""The patch-day worklist: the guarded facts to re-check when a patch ships.

A patch can move a number the site guards. Every guard row carries the day it
was last checked, and the build fails when that day is before the live patch
shipped. The build prints the flat list into dist/claims-review.txt; this script
says what the list means: which page each stale row guards, which source URLs to
open for it, and which commands to run once the edits are in.

    python3 tools/patch-day.py             # the whole worklist
    python3 tools/patch-day.py --stale     # only the rows that need a look
    python3 tools/patch-day.py --stale --json
    python3 tools/patch-day.py --strict    # exit 1 when a row is stale

The rows and the URLs come from tools/check-sources.py, so the two tools cannot
disagree about which fact rests on which source. Nothing is fetched, no file is
written, and no part of this runs during the deploy build.
"""

from __future__ import annotations

import argparse
import importlib.util
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "assets" / "js" / "data.js"
ORIGIN = "https://metamoo.solorpgdungeon.com"

# What to run once the rows are edited. The build is last before the commit;
# the source check says which page still says what it quotes.
# The registers check-sources.py follows a page fact to, named the way it names
# them. A page that points at /guide/numbers rests on every URL in that list.
REGISTERS = {"numbers": "the source list on /guide/numbers", "runewords": "the runeword source table"}

COMMANDS = [
    ("python3 tools/check-sources.py", "fetch every source the guards cite"),
    ("python3 tools/deploy-prep.py --origin " + ORIGIN, "the deploy build: guards, links, share cards"),
    ("python3 tools/build-grail.py", "after a patch that adds items"),
    ("python3 tools/build-items.py", "after a patch that adds items"),
    ("python3 tools/build-synergies.py", "after a patch that changes skills"),
]


def checker():
    """tools/check-sources.py as a module, so its parser stays the only one."""
    path = ROOT / "tools" / "check-sources.py"
    spec = importlib.util.spec_from_file_location("metamoo_check_sources", path)
    if spec is None or spec.loader is None:
        raise SystemExit("patch-day: cannot load %s" % path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def live_patch() -> dict[str, str]:
    """The version and the release date from LIVE_PATCH in data.js."""
    data = DATA.read_text(encoding="utf-8")
    block = re.search(r"const LIVE_PATCH = \{(.*?)\n\};", data, re.S)
    if not block:
        raise SystemExit("patch-day: data.js has no LIVE_PATCH")
    patch: dict[str, str] = {}
    for key in ("version", "released"):
        match = re.search(r'%s:\s*"([^"]*)"' % key, block.group(1))
        if match:
            patch[key] = match.group(1)
    if not patch.get("released"):
        raise SystemExit("patch-day: LIVE_PATCH has no released date")
    return patch


def guarded(module) -> tuple[list[dict], dict[str, list[str]]]:
    """Every guard row, the source URLs it rests on, and the registers by name.

    A page fact is followed to its register through check-sources' own
    `follow()`; a data fact inherits the source its runeword entry names.
    """
    on_page, in_data = module.claims()
    runewords, sources, source_text = module.register()
    registers = {
        "numbers": [row["url"] for row in sources if row["where"] == "numbers"],
        "runewords": [row["url"] for row in sources if row["where"] == "runewords"],
    }

    rows: list[dict] = []
    for claim in on_page:
        rows.append(
            {
                "page": claim["page"],
                "claim": claim["claim"],
                "checked": claim["checked"],
                "registers": list(module.follow(claim)),
                "sources": [],
                "kind": "page",
            }
        )

    # A page can restate a fact that another page's guard already covers: same
    # claim, same register, so it is reached through the row that has one.
    known = {row["claim"]: row["registers"] for row in rows if row["registers"]}
    for row in rows:
        if not row["registers"]:
            row["registers"] = known.get(row["claim"], [])
        seen: list[str] = []
        for register in row["registers"]:
            seen += [url for url in registers.get(register, []) if url not in seen]
        row["sources"] = seen

    for claim in in_data:
        named = re.search(r'src: "([^"]*)"', claim["key"])
        source = named.group(1) if named else ""
        if not source:
            # A row like `base:` or `ladder:` is a field of a runeword entry,
            # and that entry names the source for the whole of it.
            source = next((src for line, src in module.source_rows(source_text) if claim["key"] in line), "")
        url = runewords.get(source, {}).get("url", "")
        rows.append(
            {
                "page": "data: assets/js/data.js",
                "claim": claim["claim"],
                "checked": claim["checked"],
                "registers": [],
                "sources": [url] if url else [],
                "kind": "data",
            }
        )
    return rows, registers


def change_list(rows: list[dict], registers: dict[str, list[str]]) -> list[str]:
    """One block per page: the rows it needs, then the sources to open.

    A page that rests on a register names it rather than printing the same
    eleven URLs under six pages; the URLs are listed once at the end.
    """
    lines: list[str] = []
    pages: dict[str, list[dict]] = {}
    for row in rows:
        pages.setdefault(row["page"], []).append(row)
    for page in sorted(pages):
        block = pages[page]
        lines.append("%s  (%d)" % (page, len(block)))
        for row in block:
            lines.append("  - %s — checked %s" % (row["claim"], row["checked"]))
        named = sorted({register for row in block for register in row["registers"]})
        if named:
            lines.append("  sources to re-check: " + " and ".join(REGISTERS.get(name, name) for name in named))
        direct = sorted({url for row in block for url in row["sources"] if not row["registers"]})
        if direct:
            lines.append("  sources to re-check:")
            lines.extend("    " + url for url in direct)
        if not named and not direct:
            lines.append("  sources to re-check: none linked — check this page by hand")
        lines.append("")

    used = sorted({register for row in rows for register in row["registers"]})
    if used:
        lines.append("Open these sources once each:")
        for register in used:
            lines.append("  %s:" % REGISTERS.get(register, register))
            lines.extend("    " + url for url in registers.get(register, []))
        lines.append("")
    return lines


def main() -> int:
    parser = argparse.ArgumentParser(description="The guarded facts to re-check when a patch ships.")
    parser.add_argument("--stale", action="store_true", help="only the rows that need a look")
    parser.add_argument("--json", action="store_true", help="one JSON object")
    parser.add_argument("--strict", action="store_true", help="exit 1 when a row is stale")
    args = parser.parse_args()

    patch = live_patch()
    version, released = patch.get("version", "?"), patch["released"]
    rows, registers = guarded(checker())
    stale = sorted(
        (row for row in rows if row["checked"] < released),
        key=lambda row: (row["page"], row["checked"], row["claim"]),
    )
    on_page = sum(1 for row in rows if row["kind"] == "page")

    if args.json:
        print(
            json.dumps(
                {
                    "patch": version,
                    "released": released,
                    "counts": {"page": on_page, "data": len(rows) - on_page, "stale": len(stale)},
                    "stale": [
                        {
                            "page": row["page"],
                            "claim": row["claim"],
                            "checked": row["checked"],
                            "sources": row["sources"],
                        }
                        for row in stale
                    ],
                    "commands": [command for command, _ in COMMANDS],
                },
                indent=2,
                ensure_ascii=False,
            )
        )
        return 1 if args.strict and stale else 0

    lines: list[str] = []
    if not args.stale:
        lines += [
            "Patch day — Meta Moo",
            "",
            "Live patch: %s, released %s." % (version, released),
            "Guarded facts: %d on a page, %d in the data. Stale: %d." % (on_page, len(rows) - on_page, len(stale)),
            "",
        ]

    if stale:
        lines.append(
            "Stale: %d guarded fact%s %s checked before patch %s shipped."
            % (len(stale), "" if len(stale) == 1 else "s", "was" if len(stale) == 1 else "were", version)
        )
        lines.append("")
        lines += change_list(stale, registers)
    else:
        lines.append("Nothing is stale: every guarded fact was checked against patch %s." % version)
        lines.append("")

    if not args.stale:
        lines.append("Next, once the rows and data.js agree:")
        for number, (command, why) in enumerate(COMMANDS, 1):
            lines.append("  %d. %s  (%s)" % (number, command, why))

    print("\n".join(lines).rstrip("\n"))
    return 1 if args.strict and stale else 0


if __name__ == "__main__":
    sys.exit(main())
