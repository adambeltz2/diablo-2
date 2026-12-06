#!/usr/bin/env python3
"""Build the Cloudflare Pages upload folder for Meta Moo.

The site in the repository root is plain HTML/CSS/JS and is served as-is by a
local static server. This script produces the folder that actually goes to
Cloudflare Pages:

  * every page, with canonical and Open Graph tags for the given origin
  * page links rewritten to the extensionless URLs Pages serves
    (/builds.html is 308-redirected to /builds, so we link the final URL)
  * sitemap.xml, robots.txt, 404.html and the _headers rules
  * only the files the site needs (no screenshots, no tooling)
  * a link, image and id check over the result; exits non-zero on breakage

Usage:
  python3 tools/deploy-prep.py --origin https://metamoo.solorpgdungeon.com

Nothing here writes to the source tree; --out (default "dist") is disposable.
"""

from __future__ import annotations

import argparse
import html
import re
import shutil
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

SITE_NAME = "Meta Moo"
OG_IMAGE = "/assets/img/hero-party.jpg"
OG_IMAGE_W, OG_IMAGE_H = 1392, 752
THEME_COLOR = "#0a0908"

PAGE_FILES = [
    "index.html",
    "builds.html",
    "build.html",
    "guides.html",
    "guide.html",
    "skill-tree.html",
    "metrics.html",
    "chronicles.html",
    "chronicle.html",
    "start.html",
    "build-planner.html",
    "plan.html",
]

# Detail shells are filled in by app.js from the query string. Their canonical
# cannot know which build or guide is on screen, so they get no canonical tag
# at all rather than one that would collapse every build onto one URL.
DETAIL_PAGES = {"build.html", "guide.html", "chronicle.html"}

PAGE_URLS = {p: ("/" if p == "index.html" else "/" + p[: -len(".html")]) for p in PAGE_FILES}

# Internal links built in JavaScript (app.js) and inside guide bodies (data.js).
JS_LINK_REWRITES = [
    (r"build\.html\?", "/build?"),
    (r"guide\.html\?", "/guide?"),
    (r"chronicle\.html\?", "/chronicle?"),
    (r"build-planner\.html#", "/build-planner#"),
    (r"plan\.html\?", "/plan?"),
    (r"start\.html\?", "/start?"),
]

ASSET_DIRS = ["assets/css", "assets/js", "assets/img"]

CLASS_ART = [
    "amazon",
    "assassin",
    "barbarian",
    "druid",
    "necromancer",
    "paladin",
    "sorceress",
    "warlock",
]

CLASS_NAMES = [name[:1].upper() + name[1:] for name in CLASS_ART]

REMOTE_PREFIXES = ("http://", "https://", "//", "mailto:", "tel:", "data:", "#")


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def section_ids(source: str, name: str, next_names: list[str]) -> list[str]:
    """Top-level ids of one data.js array (entries are indented 4 spaces)."""
    start = source.index("const %s = [" % name)
    ends = [source.find("const %s =" % n, start + 1) for n in next_names]
    end = min([e for e in ends if e != -1], default=len(source))
    return re.findall(r'^    id: "([^"]+)"', source[start:end], re.M)


def head_of(text: str) -> tuple[str, str]:
    title = re.search(r"<title>(.*?)</title>", text, re.S)
    desc = re.search(r'<meta name="description" content="([^"]*)"', text)
    return (
        html.escape(title.group(1).strip()) if title else SITE_NAME,
        html.escape(desc.group(1).strip()) if desc else "",
    )


def meta_block(origin: str, page: str, title: str, desc: str) -> str:
    url = origin + PAGE_URLS[page]
    image = origin + OG_IMAGE
    lines = [
        '<meta name="theme-color" content="%s">' % THEME_COLOR,
    ]
    if page not in DETAIL_PAGES:
        lines.append('<link rel="canonical" href="%s">' % html.escape(url))
    lines += [
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="%s">' % SITE_NAME,
        '<meta property="og:title" content="%s">' % title,
        '<meta property="og:description" content="%s">' % desc,
        '<meta property="og:url" content="%s">' % html.escape(url),
        '<meta property="og:image" content="%s">' % html.escape(image),
        '<meta property="og:image:width" content="%d">' % OG_IMAGE_W,
        '<meta property="og:image:height" content="%d">' % OG_IMAGE_H,
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="twitter:title" content="%s">' % title,
        '<meta name="twitter:description" content="%s">' % desc,
        '<meta name="twitter:image" content="%s">' % html.escape(image),
    ]
    return "\n".join(lines)


ATTR_RE = re.compile(r'(?P<attr>\b(?:href|src)=")(?P<url>[^"]*)"')


def rewrite_attr(match: re.Match) -> str:
    attr, url = match.group("attr"), match.group("url")
    if url.startswith(REMOTE_PREFIXES):
        return match.group(0)

    path, _, rest = url.partition("?")
    frag = ""
    if "#" in rest:
        rest, _, frag_part = rest.partition("#")
        frag = "#" + frag_part
    elif "#" in path:
        path, _, frag_part = path.partition("#")
        frag = "#" + frag_part

    name = path.lstrip("/")
    suffix = ("?" + rest if rest else "") + frag

    if name in PAGE_URLS:
        return attr + PAGE_URLS[name] + suffix + '"'
    if name.startswith("assets/"):
        return attr + "/" + name + suffix + '"'
    return match.group(0)


def rewrite_page(text: str, page: str, origin: str) -> str:
    title, desc = head_of(text)
    block = meta_block(origin, page, title, desc)
    if "</head>" not in text:
        raise SystemExit("%s has no </head>" % page)
    text = text.replace("</head>", block + "\n</head>", 1)
    return ATTR_RE.sub(rewrite_attr, text)


def rewrite_js(text: str) -> str:
    for pattern, replacement in JS_LINK_REWRITES:
        text = re.sub(pattern, replacement, text)
    return text


def build_sitemap(origin: str, builds: list[str], guides: list[str], chronicles: list[str]) -> str:
    today = date.today().isoformat()
    urls: list[tuple[str, str]] = [("/", "1.0")]
    for page in PAGE_FILES:
        if page == "index.html":
            continue
        urls.append((PAGE_URLS[page], "0.8"))
    urls += [("/build?b=" + b, "0.9") for b in builds]
    urls += [("/guide?g=" + g, "0.8") for g in guides]
    urls += [("/chronicle?id=" + c, "0.7") for c in chronicles]

    out = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for path, priority in urls:
        out.append(
            "  <url><loc>%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>"
            % (html.escape(origin + path), today, priority)
        )
    out.append("</urlset>")
    return "\n".join(out) + "\n"


def build_robots(origin: str) -> str:
    return "User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n" % origin


def local_target(url: str) -> str:
    """Map a root-relative URL from the built site to its file on disk."""
    path = url.split("?")[0].split("#")[0]
    if path in ("", "/"):
        return "index.html"
    path = path.lstrip("/")
    if path.endswith("/"):
        return path + "index.html"
    if Path(path).suffix:
        return path
    return path + ".html"


def check(out: Path, builds: list[str], guides: list[str], chronicles: list[str]) -> list[str]:
    problems: list[str] = []
    build_ids, guide_ids, chronicle_ids = set(builds), set(guides), set(chronicles)

    for file in sorted(out.glob("*.html")):
        text = read(file)
        for m in ATTR_RE.finditer(text):
            url = m.group("url")
            if url.startswith(REMOTE_PREFIXES):
                continue
            target = local_target(url)
            if not (out / target).exists():
                problems.append("%s -> missing %s (%s)" % (file.name, target, url))
            query = url.partition("?")[2]
            if query:
                params = dict(
                    pair.split("=", 1) for pair in query.split("&") if "=" in pair
                )
                if "b" in params and params["b"] not in build_ids:
                    problems.append("%s links unknown build %r" % (file.name, params["b"]))
                if "g" in params and params["g"] not in guide_ids:
                    problems.append("%s links unknown guide %r" % (file.name, params["g"]))
                if "id" in params and url.startswith("/chronicle") and params["id"] not in chronicle_ids:
                    problems.append("%s links unknown chronicle %r" % (file.name, params["id"]))
                if "c" in params and url.startswith("/start") and params["c"] not in CLASS_NAMES:
                    problems.append("%s links unknown class path %r" % (file.name, params["c"]))
        if re.search(r'(?:href|src)="[^"]*\.html(?:[?#][^"]*)?"', text):
            problems.append("%s still links a .html URL: %s" % (file.name, re.search(r'(?:href|src)="[^"]*\.html(?:[?#][^"]*)?"', text).group(0)))

    # CSS images
    for css in (out / "assets/css").glob("*.css"):
        for url in re.findall(r'url\("?([^")]+)"?\)', read(css)):
            if url.startswith(("data:", "http:", "https:", "//")):
                continue
            target = (css.parent / url).resolve()
            if not target.exists():
                problems.append("css image missing: %s (%s)" % (target, url))

    # data.js links built at runtime and in guide bodies
    data_js = read(out / "assets/js/data.js")
    for build_id in re.findall(r"build\.html\?b=([A-Za-z0-9_-]+)", data_js) + re.findall(r"/build\?b=([A-Za-z0-9_-]+)", data_js):
        if build_id not in build_ids:
            problems.append("data.js links unknown build %r" % build_id)
    for guide_id in re.findall(r"guide\.html\?g=([A-Za-z0-9_-]+)", data_js) + re.findall(r"/guide\?g=([A-Za-z0-9_-]+)", data_js):
        if guide_id not in guide_ids:
            problems.append("data.js links unknown guide %r" % guide_id)

    # class illustrations the cards expect
    for cls in CLASS_ART:
        if not (out / "assets/img/classes" / (cls + ".jpg")).exists():
            problems.append("missing class art: assets/img/classes/%s.jpg" % cls)

    # head metadata
    for page in PAGE_FILES:
        text = read(out / page)
        if page not in DETAIL_PAGES and 'rel="canonical"' not in text:
            problems.append("%s has no canonical" % page)
        if 'property="og:image"' not in text:
            problems.append("%s has no og:image" % page)
    return problems


def main() -> int:
    parser = argparse.ArgumentParser(description="Build the Cloudflare Pages folder for Meta Moo.")
    parser.add_argument("--origin", required=True, help="site origin, e.g. https://metamoo.solorpgdungeon.com")
    parser.add_argument("--out", default="dist", help="output folder (default: dist)")
    args = parser.parse_args()

    origin = args.origin.rstrip("/")
    if not re.match(r"^https://[a-z0-9.-]+$", origin):
        print("error: --origin must look like https://host (no path, no trailing slash)", file=sys.stderr)
        return 2

    out = (ROOT / args.out).resolve()
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)

    source_data = read(ROOT / "assets/js/data.js")
    builds = section_ids(source_data, "BUILDS", ["GUIDES"])
    guides = section_ids(source_data, "GUIDES", ["RUNEWORDS"])
    chronicles = section_ids(source_data, "CHRONICLES", ["CLASS_STARTERS"])
    if len(builds) < 5 or len(guides) < 5 or len(chronicles) < 1:
        print("error: could not read the data.js ids (builds=%d guides=%d chronicles=%d)" % (len(builds), len(guides), len(chronicles)), file=sys.stderr)
        return 2

    for dirname in ASSET_DIRS:
        shutil.copytree(ROOT / dirname, out / dirname)

    for js_name in ("data.js", "app.js"):
        target = out / "assets/js" / js_name
        target.write_text(rewrite_js(read(target)), encoding="utf-8")

    for page in PAGE_FILES:
        text = read(ROOT / page)
        (out / page).write_text(rewrite_page(text, page, origin), encoding="utf-8")

    not_found = read(ROOT / "404.html")
    not_found = not_found.replace("</head>", '<meta name="robots" content="noindex">\n<meta name="theme-color" content="' + THEME_COLOR + '">\n</head>', 1)
    (out / "404.html").write_text(not_found, encoding="utf-8")

    (out / "sitemap.xml").write_text(build_sitemap(origin, builds, guides, chronicles), encoding="utf-8")
    (out / "robots.txt").write_text(build_robots(origin), encoding="utf-8")
    shutil.copyfile(ROOT / "_headers", out / "_headers")

    problems = check(out, builds, guides, chronicles)
    size = sum(f.stat().st_size for f in out.rglob("*") if f.is_file())
    print("origin:   %s" % origin)
    print("output:   %s" % out)
    print("pages:    %d html files" % len(list(out.glob("*.html"))))
    print("data:     %d builds, %d guides, %d chronicles" % (len(builds), len(guides), len(chronicles)))
    print("size:     %.1f MiB" % (size / 1048576))
    if problems:
        print("\nFAILED checks (%d):" % len(problems), file=sys.stderr)
        for problem in problems:
            print("  - %s" % problem, file=sys.stderr)
        return 1
    print("checks:   links, images, ids, canonical and og tags all resolve")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
