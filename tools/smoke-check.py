#!/usr/bin/env python3
"""Check the live site after a deploy.

Workers Builds deploys `dist/` on every push to `main`, so the page a reader
gets is not the folder the deploy build checked. A rewrite can stop matching, a
404 handler can answer 200, a JSON file can come back as HTML — and the build
never sees it. This script fetches the live site and checks the pages a reader
reaches first:

    python3 tools/smoke-check.py
    python3 tools/smoke-check.py --origin https://metamoo.solorpgdungeon.com
    python3 tools/smoke-check.py --retries 5 --json

A page passes when it answers with the status and the content type it should,
and still holds the words that say it is that page. A failed fetch is tried
again up to --retries times, 2 s apart, before it is reported. Exit 1 on any
FAIL.

What this does not check: `_headers` (Cloudflare applies those at the edge, and
a missing header changes no status and no words) and anything that needs a
click or JavaScript to appear. Those are checked by hand.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import time
import urllib.error
import urllib.request

AGENT = "MetaMooSmoke/1.0 (+https://metamoo.solorpgdungeon.com)"

# path, what the file is, and a phrase that is on the page. The phrase is the
# test: a 200 with an error page in it is still a broken site.
CHECKS: list[dict[str, object]] = [
    {"path": "/", "kind": "html", "marker": "Builds, guides and hard numbers for Sanctuary."},
    {"path": "/builds", "kind": "html", "marker": "Builds for every class"},
    {"path": "/builds.html", "kind": "html", "marker": "Builds for every class"},
    {"path": "/guides", "kind": "html", "marker": "Guides worth reading twice"},
    {"path": "/items", "kind": "html", "marker": "The item list"},
    {"path": "/metrics", "kind": "html", "marker": "The numbers"},
    {"path": "/guide/numbers", "kind": "html", "marker": "Numbers, and the patch they were checked on"},
    {"path": "/solo", "kind": "html", "marker": "Playing alone"},
    {"path": "/plan", "kind": "html", "marker": "Character guide"},
    {"path": "/search-index.json", "kind": "json"},
    {"path": "/sitemap.xml", "kind": "xml", "marker": "<urlset"},
    {"path": "/llms.txt", "kind": "text", "marker": "Meta Moo"},
    {"path": "/robots.txt", "kind": "text", "marker": "Sitemap:"},
    {"path": "/no-such-page-xyz", "kind": "missing"},
]

TAG_RE = re.compile(r"<[^>]+>")


def visible(markup: str) -> str:
    """The words on a page: tags dropped and spaces collapsed.

    A phrase can be split by a tag in the middle of it, so a marker is matched
    against the text a reader sees, not against the markup.
    """
    return " ".join(TAG_RE.sub(" ", markup).split())


KINDS = {
    "html": "text/html",
    "json": "JSON",
    "xml": "XML",
    "text": "text",
}


def fetch(origin: str, path: str, timeout: float) -> tuple[int, str, str]:
    """(status, content type, body text) for one path. Status 0 means no answer."""
    request = urllib.request.Request(
        origin.rstrip("/") + path,
        headers={"User-Agent": AGENT, "Accept": "text/html,application/json,*/*;q=0.8"},
    )
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            body = response.read()
            charset = response.headers.get_content_charset() or "utf-8"
            return response.status, (response.headers.get("Content-Type") or ""), body.decode(charset, "replace")
    except urllib.error.HTTPError as error:
        return error.code, (error.headers.get("Content-Type") or ""), ""
    except (urllib.error.URLError, TimeoutError, OSError) as error:
        return 0, "", str(getattr(error, "reason", error))


def type_ok(kind: str, content_type: str) -> bool:
    """Is this the content type the file should be served with?"""
    content_type = content_type.lower()
    if kind == "html":
        return "text/html" in content_type
    if kind == "json":
        return "json" in content_type
    if kind == "xml":
        return "xml" in content_type
    if kind == "text":
        return "text/" in content_type
    return True


def check_one(origin: str, spec: dict[str, object], timeout: float, retries: int) -> dict[str, object]:
    """One check, with its retries. Reason is empty when it passed."""
    path = str(spec["path"])
    kind = str(spec["kind"])
    marker = str(spec.get("marker", ""))
    reason = ""
    status, content_type, body = 0, "", ""
    for attempt in range(max(1, retries)):
        status, content_type, body = fetch(origin, path, timeout)
        reason = reason_for(spec, status, content_type, body)
        if not reason:
            break
        if attempt + 1 < retries:
            time.sleep(2)
    return {
        "path": path,
        "status": status,
        "content_type": content_type.split(";")[0].strip(),
        "reason": reason,
        "ok": not reason,
    }


def reason_for(spec: dict[str, object], status: int, content_type: str, body: str) -> str:
    """Why one answer is not good enough. Empty means it passed."""
    kind = str(spec["kind"])
    marker = str(spec.get("marker", ""))
    if kind == "missing":
        # A dead URL must not answer 200: that is a 404 handler that lost its
        # status, and every mistyped address would then look like a page.
        if status == 200:
            return "answers 200, so a missing page looks like a real one"
        if status != 404:
            return "answers %s, not 404" % (status or "no answer")
        return ""
    if status != 200:
        return "HTTP %s" % (status or "no answer")
    if not type_ok(kind, content_type):
        return "served as %r, not %s" % (content_type.split(";")[0].strip(), KINDS.get(kind, kind))
    if kind == "json":
        try:
            data = json.loads(body)
        except ValueError:
            return "does not parse as JSON"
        if not isinstance(data.get("pages"), list):
            return "has no pages list"
        if data.get("count") != len(data["pages"]):
            return "says %r entries, not %d" % (data.get("count"), len(data["pages"]))
        return ""
    words = visible(body) if kind == "html" else body
    if marker and marker not in words:
        return "does not say %r" % marker
    return ""


def main() -> int:
    parser = argparse.ArgumentParser(description="Check the live site after a deploy.")
    parser.add_argument("--origin", default="https://metamoo.solorpgdungeon.com", help="the live host")
    parser.add_argument("--timeout", type=float, default=20.0, help="seconds per request (default 20)")
    parser.add_argument("--retries", type=int, default=3, help="tries per check (default 3)")
    parser.add_argument("--json", action="store_true", help="one JSON object as output")
    args = parser.parse_args()

    results = []
    for spec in CHECKS:
        results.append(check_one(args.origin, spec, args.timeout, args.retries))

    if args.json:
        print(json.dumps({"origin": args.origin, "checks": results}, indent=2, ensure_ascii=False))
    else:
        print("live site: %s\n" % args.origin)
        for result in results:
            line = "%-4s %s" % ("OK" if result["ok"] else "FAIL", result["path"])
            if result["reason"]:
                line += " — " + str(result["reason"])
            print(line)
        failed = [r for r in results if not r["ok"]]
        print(
            "\n%d of %d checks passed%s"
            % (
                len(results) - len(failed),
                len(results),
                "" if not failed else ", %d failed" % len(failed),
            )
        )
        print("not checked: the _headers file and anything that needs a click or JavaScript.")
    return 1 if any(not result["ok"] for result in results) else 0


if __name__ == "__main__":
    sys.exit(main())
