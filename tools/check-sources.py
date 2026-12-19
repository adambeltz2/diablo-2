#!/usr/bin/env python3
"""Check that the pages this site cites as sources still say what it quotes.

Every guarded fact names the patch it was checked against and the source that
says it. A wiki moves a page, a season note gets rewritten, a URL starts to 404
— and the fact on this site is then a claim with nothing behind it. The deploy
build cannot catch that: it never uses the network. So this is a separate, hand
run check:

    python3 tools/check-sources.py            # fetch and report, exit 1 on a lost source
    python3 tools/check-sources.py --offline  # parse and list the rows, fetch nothing
    python3 tools/check-sources.py --only numbers --offline
    python3 tools/check-sources.py --json     # machine output

Where the rows come from: the guarded facts are CLAIM_PRESENT, CLAIM_ABSENT and
CLAIM_SOURCE in tools/deploy-prep.py. The URLs are the register in
tools/../assets/js/data.js: RUNEWORD_SOURCES, the source list at the end of
/guide/numbers and LIVE_PATCH's notes link. A page fact is followed to its
register through GUIDE_SOURCES; a row in RUNEWORDS names its register with `src`,
and a guarded field of that row inherits it.

OK is a 200 whose quoted phrase is still on the page. MISSING TEXT is a page
that loaded without the wording the site quotes. GONE is a 404 or 410. ERROR is
a network failure, a blocked request or a page with no readable text: check
those by hand. Output goes to stdout only — no cache, no file, and no part of
the deploy build.
"""

from __future__ import annotations

import argparse
import ast
import json
import re
import sys
import time
import urllib.error
import urllib.request
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PREP = ROOT / "tools" / "deploy-prep.py"
DATA = ROOT / "assets" / "js" / "data.js"
AGENT = "MetaMooFactCheck/1.0 (+https://metamoo.solorpgdungeon.com)"
STATUS = {"ok": "OK", "missing text": "MISSING TEXT", "gone": "GONE", "error": "ERROR"}
# Keep these in step with the guard lists in tools/deploy-prep.py, so a row that
# is dropped or removed fails this check instead of vanishing from its output.
GUARD_COUNTS = {"CLAIM_PRESENT": 35, "CLAIM_ABSENT": 18, "CLAIM_SOURCE": 8}


def literal(node: ast.AST, constants: dict[str, object]):
    """Evaluate one literal guard value, resolving names such as CLAIM_CHECKED."""
    if isinstance(node, ast.Name):
        if node.id in constants:
            return constants[node.id]
        raise SystemExit("check-sources: deploy-prep.py guard uses unknown name %s" % node.id)
    if isinstance(node, ast.Tuple):
        return tuple(literal(item, constants) for item in node.elts)
    if isinstance(node, ast.List):
        return [literal(item, constants) for item in node.elts]
    try:
        return ast.literal_eval(node)
    except (ValueError, TypeError, SyntaxError) as error:
        raise SystemExit("check-sources: deploy-prep.py guard has a non-literal value: %s" % error)


def guard_rows(prep: str) -> tuple[dict[str, object], dict[str, list[tuple[str, ...]]]]:
    """The top-level guard lists in deploy-prep.py, read with ast."""
    try:
        tree = ast.parse(prep, filename=str(PREP))
    except SyntaxError as error:
        raise SystemExit("check-sources: cannot parse deploy-prep.py: %s" % error)
    constants: dict[str, object] = {}
    lists: dict[str, ast.expr] = {}
    names = ("CLAIM_PRESENT", "CLAIM_ABSENT", "CLAIM_SOURCE")
    for node in tree.body:
        if isinstance(node, ast.Assign):
            targets, value = node.targets, node.value
        elif isinstance(node, ast.AnnAssign) and node.value is not None:
            targets, value = [node.target], node.value
        else:
            continue
        for target in targets:
            if not isinstance(target, ast.Name):
                continue
            if target.id == "CLAIM_CHECKED":
                constants[target.id] = literal(value, constants)
            elif target.id in names:
                lists[target.id] = value
    for name in names:
        if name not in lists:
            raise SystemExit("check-sources: deploy-prep.py has no %s list" % name)
    rows_by_name: dict[str, list[tuple[str, ...]]] = {}
    for name in names:
        value = lists[name]
        if not isinstance(value, (ast.List, ast.Tuple)):
            raise SystemExit("check-sources: deploy-prep.py %s is not a list" % name)
        raw = value.elts
        rows: list[tuple[str, ...]] = []
        for row_node in raw:
            if not isinstance(row_node, ast.Tuple):
                raise SystemExit("check-sources: deploy-prep.py %s has a row that is not a tuple" % name)
            row = literal(row_node, constants)
            if not isinstance(row, tuple) or not all(isinstance(item, str) for item in row):
                raise SystemExit("check-sources: deploy-prep.py %s has a row that is not all text" % name)
            rows.append(row)
        if len(rows) != len(raw):
            raise SystemExit(
                "check-sources: read %d of %d rows from %s in deploy-prep.py"
                % (len(rows), len(raw), name)
            )
        expected = GUARD_COUNTS[name]
        if len(rows) != expected:
            raise SystemExit(
                "check-sources: %s has %d rows in deploy-prep.py, expected %d — update GUARD_COUNTS with the guard row"
                % (name, len(rows), expected)
            )
        rows_by_name[name] = rows
    return constants, rows_by_name


def claims() -> tuple[list[dict[str, str]], list[dict[str, str]]]:
    """The guarded facts: (those on a page, those in the data)."""
    prep = PREP.read_text(encoding="utf-8")
    # Rows end in CLAIM_CHECKED, an identifier rather than a string, so the day
    # comes from that constant unless the row states its own.
    constants, rows = guard_rows(prep)
    default = constants.get("CLAIM_CHECKED", "?")
    on_page = []
    for name in ("CLAIM_PRESENT", "CLAIM_ABSENT"):
        for row in rows[name]:
            if len(row) not in (3, 4):
                raise SystemExit("check-sources: deploy-prep.py %s has a row with %d fields" % (name, len(row)))
            page, needle, claim = row[0], row[1], row[2]
            checked = row[3] if len(row) > 3 else default
            on_page.append({"page": page, "needle": needle, "claim": claim, "checked": checked})
    in_data = []
    for row in rows["CLAIM_SOURCE"]:
        if len(row) not in (2, 3):
            raise SystemExit("check-sources: deploy-prep.py CLAIM_SOURCE has a row with %d fields" % len(row))
        key, claim = row[0], row[1]
        in_data.append({"key": key, "claim": claim, "checked": row[2] if len(row) > 2 else default})
    return on_page, in_data


def source_rows(data: str) -> list[tuple[str, str]]:
    """Each RUNEWORDS row with the source key its own entry names."""
    block = re.search(r"const RUNEWORDS = \[(.*?)\n\];", data, re.S)
    if not block:
        return []
    rows = []
    for line in block.group(1).splitlines():
        src = re.search(r'src: "([^"]*)"', line)
        if src:
            rows.append((line, src.group(1)))
    return rows


def register() -> tuple[dict[str, dict[str, str]], list[dict[str, str]], str]:
    """The URLs the site cites: (RUNEWORD_SOURCES by key, the other rows, data.js)."""
    data = DATA.read_text(encoding="utf-8")
    block = re.search(r"const RUNEWORD_SOURCES = \{(.*?)\n\};", data, re.S)
    if not block:
        raise SystemExit("check-sources: data.js has no RUNEWORD_SOURCES")
    runewords = {
        key: {"label": label, "url": url}
        for key, label, url in re.findall(
            r'"?([A-Za-z0-9]+)"?:\s*\{\s*label: "([^"]*)",\s*url: "([^"]*)"\s*\}', block.group(1)
        )
    }
    rows = [dict(row, where="runewords") for row in runewords.values()]

    # The numbered sources at the end of /guide/numbers. A quoted phrase in the
    # description is the text the site takes from that page, so it is checked.
    numbers = re.search(r"<h2>Sources</h2>\s*<ul>(.*?)</ul>", data, re.S)
    if not numbers:
        raise SystemExit("check-sources: /guide/numbers has no Sources list")
    for url, label, rest in re.findall(r'<li><a href="([^"]+)">([^<]+)</a>(.*?)</li>', numbers.group(1), re.S):
        quote = re.search(r"[\u201c\"](.+?)[\u201d\"]", unescape(rest))
        rows.append({
            "label": label,
            "url": url,
            "where": "numbers",
            "quote": unescape(quote.group(1)) if quote else "",
        })

    patch = re.search(r'notes:\s*"(https?://[^"]+)"', data)
    if patch:
        rows.append({"label": "Live patch notes", "url": patch.group(1), "where": "patch"})
    return runewords, rows, data


def follow(claim: dict[str, str]) -> list[str]:
    """The URLs one guarded page claim rests on, through GUIDE_SOURCES."""
    prep = PREP.read_text(encoding="utf-8")
    guide = claim["page"].split("/")[-1].replace(".html", "")
    if claim["page"].startswith("guide/"):
        target = re.search(r'^\s*"%s": \("[^"]*", "([^"]*)"' % re.escape(guide), prep, re.M)
        if target and target.group(1).startswith("/metrics"):
            return ["runewords"]
        if target and target.group(1).startswith("/guide/numbers"):
            return ["numbers"]
        if guide == "numbers":
            return ["numbers"]
    if claim["page"] in ("metrics.html", "runes.html"):
        return ["runewords"]
    if claim["page"].startswith("build/") and "sunder" in claim["claim"].lower():
        # A build's sunder line rests on the rule in the numbers register, not
        # on a row of its own.
        return ["numbers"]
    return []


def visible(page: str) -> str:
    """The words on a fetched page: no tags, no script, entities decoded."""
    page = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", page, flags=re.S | re.I)
    page = re.sub(r"<[^>]+>", " ", page)
    return re.sub(r"\s+", " ", unescape(page)).strip()


def fetch(url: str, timeout: float) -> tuple[str, str]:
    """(status, page text or the reason there is none) for one URL."""
    request = urllib.request.Request(url, headers={"User-Agent": AGENT, "Accept": "text/html,*/*;q=0.8"})
    last = ""
    for attempt in range(2):
        if attempt:
            time.sleep(1.5)
        try:
            with urllib.request.urlopen(request, timeout=timeout) as response:
                body = response.read()
                charset = response.headers.get_content_charset() or "utf-8"
                text = visible(body.decode(charset, "replace"))
                if len(text) < 400:
                    return "error", "no readable text (script shell or blocked)"
                return "ok", text
        except urllib.error.HTTPError as error:
            if error.code in (404, 410):
                return "gone", "HTTP %d" % error.code
            if error.code in (401, 403, 429):
                return "error", "HTTP %d — blocked, check by hand" % error.code
            last = "HTTP %d" % error.code
        except (urllib.error.URLError, TimeoutError, OSError) as error:
            last = str(getattr(error, "reason", error))
    return "error", last


def main() -> int:
    parser = argparse.ArgumentParser(description="Check the sources this site quotes.")
    parser.add_argument("--offline", action="store_true", help="parse and list the rows, fetch nothing")
    parser.add_argument("--only", default="", help="only rows whose label, URL or claim contains this")
    parser.add_argument("--json", action="store_true", help="one JSON object per source")
    parser.add_argument("--timeout", type=float, default=15.0, help="seconds per request (default 15)")
    args = parser.parse_args()

    on_page, in_data = claims()
    runewords, rows, source = register()

    by_url: dict[str, dict] = {}
    for row in rows:
        entry = by_url.setdefault(row["url"], {"url": row["url"], "labels": [], "quotes": [], "claims": []})
        if row["label"] not in entry["labels"]:
            entry["labels"].append(row["label"] + ("" if row["where"] == "runewords" else " (%s)" % row["where"]))
        if row.get("quote"):
            entry["quotes"].append(row["quote"])
        entry.setdefault("where", row["where"])

    for claim in in_data:
        key = re.search(r'src: "([^"]*)"', claim["key"])
        name = key.group(1) if key else ""
        if not name:
            # A row like `base:` or `ladder:` is a field of a runeword entry, and
            # the entry names the source for the whole of it, so the field is
            # reached through that entry rather than left with no URL.
            name = next((src for line, src in source_rows(source) if claim["key"] in line), "")
        url = runewords.get(name, {}).get("url") if name else ""
        if url and url in by_url:
            by_url[url]["claims"].append(claim["claim"])
        claim["url"] = url or ""

    # A page fact rests on a whole register rather than one row, so it is not
    # credited to a single URL: it is reached through the list it points at.
    registers = {"numbers": "the source list on /guide/numbers", "runewords": "the runeword source table"}
    for claim in on_page:
        claim["url"] = " and ".join(registers[target] for target in follow(claim))
    # A page can restate a fact another page's guard already covers — a build's
    # rule, or a second guide on the same number. Same claim, same register, so
    # it is reached through the row that has one.
    known = {c["claim"]: c["url"] for c in on_page if c["url"]}
    for claim in on_page:
        if not claim["url"]:
            claim["url"] = known.get(claim["claim"], "")

    keep = [e for e in by_url.values() if not args.only or args.only.lower() in " ".join(
        [e["url"]] + e["labels"] + e["claims"]).lower()]
    keep.sort(key=lambda e: (e["url"]))
    no_register = ["%s, on %s" % (c["claim"], c["page"]) for c in on_page if not c["url"]]
    no_source = [c["claim"] for c in in_data if not c["url"]]
    results = []
    for entry in keep:
        if args.offline:
            status, detail = "offline", ""
        else:
            status, detail = fetch(entry["url"], args.timeout)
            if status == "ok":
                page = detail.lower()
                for quote in entry["quotes"]:
                    if re.sub(r"\s+", " ", quote).lower() not in page:
                        status, detail = "missing text", "quoted text not on the page: %r" % quote[:60]
                        break
                detail = "" if status == "ok" else detail
        results.append(dict(entry, status=status, detail=detail))

    if args.json:
        print(json.dumps(
            {"sources": results, "page_facts": on_page, "data_facts": in_data},
            indent=2, ensure_ascii=False,
        ))
    else:
        if args.offline:
            print("offline: %d source URLs parsed, nothing fetched\n" % len(results))
        for result in results:
            print("%-12s %s" % (STATUS.get(result["status"], result["status"].upper()), result["url"]))
            print("             cited as: %s" % "; ".join(result["labels"]))
            if result["claims"]:
                print("             guarded:  %s" % "; ".join(sorted(set(result["claims"]))))
            if result["detail"]:
                print("             detail:   %s" % result["detail"])
        if not args.only:
            reached = len(on_page) - len(no_register)
            print("\npage facts: %d of %d reached through a register this check fetches" % (reached, len(on_page)))
            for title, items in (
                ("page facts with no register, so this check cannot reach them", no_register),
                ("guarded data facts with no source URL, so this check cannot reach them", no_source),
            ):
                if items:
                    print("%d %s:" % (len(items), title))
                    for claim in items:
                        print("  - %s" % claim)

    counts = {s: sum(1 for r in results if r["status"] == s) for s in STATUS}
    if args.offline:
        head = "offline: %d rows" % len(results)
    else:
        head = "%d source%s" % (len(results), "" if len(results) == 1 else "s")
    parts = ["%d %s" % (counts[s], label.lower()) for s, label in STATUS.items() if counts[s]]
    print("%s: %s" % (head, ", ".join(parts) if parts else "none"))
    return 1 if counts["missing text"] or counts["gone"] else 0


if __name__ == "__main__":
    sys.exit(main())
