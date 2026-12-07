#!/usr/bin/env python3
"""Build the Cloudflare Workers upload folder for Meta Moo.

The site in the repository root is plain HTML/CSS/JS and is served as-is by a
local static server. This script produces the folder Cloudflare actually serves:

  * every page, with canonical and Open Graph tags for the given origin
  * one real page per build and per guide — /build/<id> and /guide/<id> — each
    with its own title, description, canonical and Open Graph tags, plus a
    summary in the HTML itself, so search results and link previews show that
    build or guide instead of the generic shell
  * page links rewritten to the URLs Workers serves (/builds.html is
    307-redirected to /builds, so we link the final URL; build and guide links
    point at their own pages)
  * sitemap.xml, robots.txt, 404.html and the _headers rules
  * only the files the site needs (no screenshots, no tooling)
  * a link, image, id and metadata check over the result; exits non-zero on
    breakage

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

# Builds and guides get a prerendered page each, so the shells are only a
# fallback for old ?b= / ?g= links: out of the sitemap, and noindex.
SHELL_PAGES = {"build.html", "guide.html"}

PAGE_URLS = {p: ("/" if p == "index.html" else "/" + p[: -len(".html")]) for p in PAGE_FILES}

# Internal links built in JavaScript (app.js) and inside guide bodies (data.js).
# The id-capturing rules come first: those links now have a page of their own.
JS_LINK_REWRITES = [
    (r"build\.html\?b=([A-Za-z0-9_-]+)", r"/build/\1"),
    (r"guide\.html\?g=([A-Za-z0-9_-]+)", r"/guide/\1"),
    # the same prefix with the id concatenated in JavaScript
    (r"build\.html\?b=", "/build/"),
    (r"guide\.html\?g=", "/guide/"),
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

CLASS_IMAGES = {name: "/assets/img/classes/%s.jpg" % art for name, art in zip(CLASS_NAMES, CLASS_ART)}

# Real pixel sizes of the illustrations, so og:image:width/height are honest.
IMAGE_SIZES = {
    "/assets/img/hero-party.jpg": (1392, 752),
    "/assets/img/pasture.jpg": (1568, 672),
    "/assets/img/armory.jpg": (1248, 832),
}
IMAGE_SIZES.update({url: (880, 1184) for url in CLASS_IMAGES.values()})

# Guide banners by category, mirroring GUIDE_ART in app.js.
GUIDE_IMAGES = {
    "Progression": "/assets/img/hero-party.jpg",
    "Mechanics": "/assets/img/hero-party.jpg",
    "Gear": "/assets/img/hero-party.jpg",
    "Solo play": "/assets/img/hero-party.jpg",
    "Farming": "/assets/img/pasture.jpg",
    "Endgame": "/assets/img/pasture.jpg",
}

REMOTE_PREFIXES = ("http://", "https://", "//", "mailto:", "tel:", "data:", "#")

STRING_FIELDS = (
    "name",
    "summary",
    "overview",
    "class",
    "archetype",
    "title",
    "category",
    "tagline",
)


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def section_ids(source: str, name: str, next_names: list[str]) -> list[str]:
    """Top-level ids of one data.js array (entries are indented 4 spaces)."""
    start = source.index("const %s = [" % name)
    ends = [source.find("const %s =" % n, start + 1) for n in next_names]
    end = min([e for e in ends if e != -1], default=len(source))
    return re.findall(r'^    id: "([^"]+)"', source[start:end], re.M)


def section_fields(source: str, name: str, next_names: list[str]) -> dict[str, dict[str, str]]:
    """id -> the single-line text fields of that entry, for head metadata."""
    start = source.index("const %s = [" % name)
    ends = [source.find("const %s =" % n, start + 1) for n in next_names]
    end = min([e for e in ends if e != -1], default=len(source))
    body = source[start:end]
    marks = [(m.group(1), m.start()) for m in re.finditer(r'^    id: "([^"]+)"', body, re.M)]
    fields: dict[str, dict[str, str]] = {}
    for i, (entry_id, at) in enumerate(marks):
        chunk = body[at : marks[i + 1][1] if i + 1 < len(marks) else len(body)]
        values: dict[str, str] = {}
        for key in STRING_FIELDS:
            # data.js breaks long values onto the next line after the key.
            m = re.search(r'^    %s:[ \t]*\n?[ \t]*"([^"\n]*)"' % key, chunk, re.M)
            if m:
                values[key] = m.group(1)
        m = re.search(r"^    readTime: (\d+)", chunk, re.M)
        if m:
            values["readTime"] = m.group(1)
        fields[entry_id] = values
    return fields


def head_of(text: str) -> tuple[str, str]:
    title = re.search(r"<title>(.*?)</title>", text, re.S)
    desc = re.search(r'<meta name="description" content="([^"]*)"', text)
    return (
        html.escape(title.group(1).strip()) if title else SITE_NAME,
        html.escape(desc.group(1).strip()) if desc else "",
    )


def clamp(text: str, limit: int = 158) -> str:
    """A description that fits a search result or a preview card."""
    words = " ".join((text or "").split())
    if len(words) <= limit:
        return words
    cut = words[: limit - 1]
    cut = cut[: cut.rfind(" ")].rstrip(" ,.;:-—")
    return cut + "…"


def meta_block(
    origin: str,
    path: str,
    title: str,
    desc: str,
    image: str = OG_IMAGE,
    card: str = "summary_large_image",
    og_type: str = "website",
    canonical: bool = True,
) -> str:
    url = origin + path
    width, height = IMAGE_SIZES.get(image, IMAGE_SIZES[OG_IMAGE])
    lines = ['<meta name="theme-color" content="%s">' % THEME_COLOR]
    if canonical:
        lines.append('<link rel="canonical" href="%s">' % html.escape(url))
    lines += [
        '<meta property="og:type" content="%s">' % og_type,
        '<meta property="og:site_name" content="%s">' % SITE_NAME,
        '<meta property="og:title" content="%s">' % title,
        '<meta property="og:description" content="%s">' % desc,
        '<meta property="og:url" content="%s">' % html.escape(url),
        '<meta property="og:image" content="%s">' % html.escape(origin + image),
        '<meta property="og:image:width" content="%d">' % width,
        '<meta property="og:image:height" content="%d">' % height,
        '<meta name="twitter:card" content="%s">' % card,
        '<meta name="twitter:title" content="%s">' % title,
        '<meta name="twitter:description" content="%s">' % desc,
        '<meta name="twitter:image" content="%s">' % html.escape(origin + image),
    ]
    return "\n".join(lines)


ATTR_RE = re.compile(r'(?P<attr>\b(?:href|src)=\")(?P<url>[^\"]*)\"')

DETAIL_ATTR_RE = re.compile(r"^(build|guide)\.html\?(?:b|g)=([A-Za-z0-9_-]+)$")


def rewrite_attr(match: re.Match) -> str:
    attr, url = match.group("attr"), match.group("url")
    if url.startswith(REMOTE_PREFIXES):
        return match.group(0)

    detail = DETAIL_ATTR_RE.match(url)
    if detail:
        return attr + "/" + detail.group(1) + "/" + detail.group(2) + '"'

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
    block = meta_block(
        origin,
        PAGE_URLS[page],
        title,
        desc,
        canonical=page not in DETAIL_PAGES,
    )
    if "</head>" not in text:
        raise SystemExit("%s has no </head>" % page)
    text = text.replace("</head>", block + "\n</head>", 1)
    return ATTR_RE.sub(rewrite_attr, text)


def rewrite_js(text: str) -> str:
    for pattern, replacement in JS_LINK_REWRITES:
        text = re.sub(pattern, replacement, text)
    return text


def detail_meta(kind: str, entry_id: str, fields: dict[str, str]) -> dict[str, str]:
    """Title, description, URL and illustration for one build or guide page."""
    name = fields.get("name") or fields.get("title") or entry_id
    if kind == "build":
        image = CLASS_IMAGES.get(fields.get("class", ""), OG_IMAGE)
        desc = clamp(fields.get("summary", ""))
        card = "summary"
    else:
        image = GUIDE_IMAGES.get(fields.get("category", ""), OG_IMAGE)
        desc = clamp(fields.get("summary", ""))
        card = "summary_large_image"
    return {
        "title": "%s — Diablo II: Resurrected — Meta Moo" % name,
        "desc": desc,
        "path": "/%s/%s" % (kind, entry_id),
        "image": image,
        "card": card,
        "name": name,
    }


def static_summary(kind: str, meta: dict[str, str], fields: dict[str, str]) -> str:
    """The part of the page that exists without JavaScript.

    app.js replaces this block on load, so readers get the full page; search
    engines and text browsers still get the name, the summary and the context.
    """
    image = meta["image"]
    width, height = IMAGE_SIZES.get(image, IMAGE_SIZES[OG_IMAGE])
    summary = html.escape(meta["desc"])
    name = html.escape(meta["name"])

    if kind == "build":
        cls = fields.get("class", "")
        arch = fields.get("archetype", "")
        kicker = cls + (" · " + arch if arch else "")
        overview = fields.get("overview", "")
        body = (
            '<section class="detail-hero"><div class="wrap">'
            '<p class="breadcrumb"><a href="/builds">Builds</a><span>/</span>%s</p>'
            '<figure class="detail-art"><img src="%s" alt="%s illustration" width="%d" height="%d"></figure>'
            '<span class="class-tag">%s</span>'
            "<h1>%s</h1>"
            '<p class="lead">%s</p>'
            "</div></section>"
            '<div class="wrap"><div class="article">'
            "%s"
            '<p class="muted">The skill plan, gear tiers, breakpoints and field notes for this build are '
            'put together by the browser. <a href="/builds">Browse every build</a>, '
            '<a href="/start">start from a class path</a>, or <a href="/guide/rune-farming">see where the '
            "runes come from</a>.</p>"
            "</div></div>"
        ) % (
            html.escape(cls),
            image,
            html.escape(cls),
            width,
            height,
            html.escape(kicker),
            name,
            summary,
            "<p>%s</p>" % html.escape(overview) if overview else "",
        )
        return '<div id="build-detail">' + body + "</div>"

    category = fields.get("category", "")
    read_time = fields.get("readTime", "")
    tail = category + (" · %s minute read" % read_time if read_time else "")
    body = (
        '<div class="wrap"><article class="article">'
        '<p class="breadcrumb"><a href="/guides">Guides</a><span>/</span>%s</p>'
        "<h1>%s</h1>"
        '<p class="lead">%s</p>'
        '<p class="muted mono">%s</p>'
        '<figure class="guide-art"><img src="%s" alt="%s illustration" width="%d" height="%d"></figure>'
        '<p class="muted">The guide itself is laid out by the browser. <a href="/guides">Every guide</a>, '
        '<a href="/builds">every build</a>, or <a href="/metrics">the tables behind them</a>.</p>'
        "</article></div>"
    ) % (
        html.escape(category),
        name,
        summary,
        html.escape(tail),
        image,
        html.escape(category),
        width,
        height,
    )
    return '<div id="guide-detail">' + body + "</div>"


def build_detail_page(shell: str, kind: str, entry_id: str, fields: dict[str, str], origin: str) -> tuple[str, dict[str, str]]:
    """A copy of the detail shell with its own head and its own first paint."""
    meta = detail_meta(kind, entry_id, fields)
    title = html.escape(meta["title"])
    desc = html.escape(meta["desc"])

    text = re.sub(r"<title>.*?</title>", "<title>%s</title>" % title, shell, count=1, flags=re.S)
    text = re.sub(
        r'<meta name="description" content="[^"]*">',
        '<meta name="description" content="%s">' % desc,
        text,
        count=1,
    )
    block = meta_block(
        origin,
        meta["path"],
        title,
        desc,
        image=meta["image"],
        card=meta["card"],
        og_type="article",
    )
    text = text.replace("</head>", block + "\n</head>", 1)
    text = text.replace(
        '<div id="%s-detail"></div>' % kind,
        static_summary(kind, meta, fields),
        1,
    )
    return ATTR_RE.sub(rewrite_attr, text), meta


def build_sitemap(origin: str, builds: list[str], guides: list[str], chronicles: list[str]) -> str:
    today = date.today().isoformat()
    urls: list[tuple[str, str]] = [("/", "1.0")]
    for page in PAGE_FILES:
        if page == "index.html" or page in SHELL_PAGES:
            continue
        urls.append((PAGE_URLS[page], "0.8"))
    urls += [("/build/" + b, "0.9") for b in builds]
    urls += [("/guide/" + g, "0.8") for g in guides]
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


def check(out: Path, origin: str, builds: list[str], guides: list[str], chronicles: list[str], titles: dict[str, str]) -> list[str]:
    problems: list[str] = []
    build_ids, guide_ids, chronicle_ids = set(builds), set(guides), set(chronicles)

    shell_pages = sorted(out.glob("*.html"))
    all_pages = sorted(out.rglob("*.html"))

    for file in all_pages:
        rel = file.relative_to(out).as_posix()
        text = read(file)
        for m in ATTR_RE.finditer(text):
            url = m.group("url")
            if url.startswith(REMOTE_PREFIXES):
                continue
            target = local_target(url)
            if not (out / target).exists():
                problems.append("%s -> missing %s (%s)" % (rel, target, url))
            query = url.partition("?")[2]
            if query:
                params = dict(
                    pair.split("=", 1) for pair in query.split("&") if "=" in pair
                )
                if "b" in params and params["b"] not in build_ids:
                    problems.append("%s links unknown build %r" % (rel, params["b"]))
                if "g" in params and params["g"] not in guide_ids:
                    problems.append("%s links unknown guide %r" % (rel, params["g"]))
                if "id" in params and url.startswith("/chronicle") and params["id"] not in chronicle_ids:
                    problems.append("%s links unknown chronicle %r" % (rel, params["id"]))
                if "c" in params and url.startswith("/start") and params["c"] not in CLASS_NAMES:
                    problems.append("%s links unknown class path %r" % (rel, params["c"]))
        stray = re.search(r'(?:href|src)="[^"]*\.html(?:[?#][^"]*)?"', text)
        if stray:
            problems.append("%s still links a .html URL: %s" % (rel, stray.group(0)))

    for file in shell_pages:
        if file.name in SHELL_PAGES and 'name="robots"' not in read(file):
            problems.append("%s should be noindex now that builds and guides have pages" % file.name)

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
    for build_id in re.findall(r"/build/([A-Za-z0-9_-]+)", data_js):
        if build_id not in build_ids:
            problems.append("data.js links unknown build %r" % build_id)
    for guide_id in re.findall(r"/guide/([A-Za-z0-9_-]+)", data_js):
        if guide_id not in guide_ids:
            problems.append("data.js links unknown guide %r" % guide_id)

    # class illustrations the cards expect
    for cls in CLASS_ART:
        if not (out / "assets/img/classes" / (cls + ".jpg")).exists():
            problems.append("missing class art: assets/img/classes/%s.jpg" % cls)

    # head metadata on the static pages
    for page in PAGE_FILES:
        text = read(out / page)
        if page not in DETAIL_PAGES and 'rel="canonical"' not in text:
            problems.append("%s has no canonical" % page)
        if 'property="og:image"' not in text:
            problems.append("%s has no og:image" % page)

    # one page per build and per guide, with its own card
    seen: dict[str, str] = {}
    for path, expected in titles.items():
        target = out / (path.lstrip("/") + ".html")
        rel = target.relative_to(out).as_posix()
        if not target.exists():
            problems.append("missing prerendered page %s" % rel)
            continue
        text = read(target)
        found_title = re.search(r"<title>(.*?)</title>", text, re.S)
        if not found_title or found_title.group(1) != html.escape(expected):
            problems.append("%s has the wrong title (%s)" % (rel, found_title.group(1) if found_title else "none"))
        for prop in ("og:title", "twitter:title"):
            m = re.search(r'(?:property|name)="%s" content="([^"]*)"' % prop, text)
            if not m or m.group(1) != html.escape(expected):
                problems.append("%s has the wrong %s" % (rel, prop))
        canonical = re.search(r'<link rel="canonical" href="([^"]+)"', text)
        if not canonical or canonical.group(1) != origin + path:
            problems.append("%s has the wrong canonical (%s)" % (rel, canonical.group(1) if canonical else "none"))
        og_url = re.search(r'<meta property="og:url" content="([^"]*)"', text)
        if not og_url or og_url.group(1) != origin + path:
            problems.append("%s has the wrong og:url" % rel)
        image = re.search(r'<meta property="og:image" content="([^"]*)"', text)
        if not image or not image.group(1).startswith(origin + "/assets/img/"):
            problems.append("%s has no absolute og:image" % rel)
        elif not (out / image.group(1)[len(origin) + 1 :]).exists():
            problems.append("%s points at a missing og:image (%s)" % (rel, image.group(1)))
        desc = re.search(r'<meta name="description" content="([^"]*)"', text)
        if not desc or len(desc.group(1)) < 40:
            problems.append("%s has no useful description" % rel)
        if seen.get(expected):
            problems.append("%s and %s share the title %r" % (seen[expected], rel, expected))
        seen[expected] = rel

    return problems


def main() -> int:
    parser = argparse.ArgumentParser(description="Build the Cloudflare folder for Meta Moo.")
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
    build_fields = section_fields(source_data, "BUILDS", ["GUIDES"])
    guide_fields = section_fields(source_data, "GUIDES", ["RUNEWORDS"])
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
        if page in SHELL_PAGES:
            text = text.replace("</head>", '<meta name="robots" content="noindex">\n</head>', 1)
        (out / page).write_text(rewrite_page(text, page, origin), encoding="utf-8")

    # One real page per build and per guide, with its own head and summary.
    titles: dict[str, str] = {}
    for kind, ids, fields, shell_file in (
        ("build", builds, build_fields, "build.html"),
        ("guide", guides, guide_fields, "guide.html"),
    ):
        folder = out / kind
        folder.mkdir(parents=True, exist_ok=True)
        shell = read(ROOT / shell_file)
        for entry_id in ids:
            values = fields.get(entry_id, {})
            page, meta = build_detail_page(shell, kind, entry_id, values, origin)
            (folder / (entry_id + ".html")).write_text(page, encoding="utf-8")
            titles[meta["path"]] = meta["title"]

    not_found = read(ROOT / "404.html")
    not_found = not_found.replace("</head>", '<meta name="robots" content="noindex">\n<meta name="theme-color" content="' + THEME_COLOR + '">\n</head>', 1)
    (out / "404.html").write_text(not_found, encoding="utf-8")

    (out / "sitemap.xml").write_text(build_sitemap(origin, builds, guides, chronicles), encoding="utf-8")
    (out / "robots.txt").write_text(build_robots(origin), encoding="utf-8")
    shutil.copyfile(ROOT / "_headers", out / "_headers")

    problems = check(out, origin, builds, guides, chronicles, titles)
    size = sum(f.stat().st_size for f in out.rglob("*") if f.is_file())
    print("origin:   %s" % origin)
    print("output:   %s" % out)
    print("pages:    %d html files" % len(list(out.rglob("*.html"))))
    print("data:     %d builds, %d guides, %d chronicles" % (len(builds), len(guides), len(chronicles)))
    print("detail:   %d build pages, %d guide pages" % (len(builds), len(guides)))
    print("size:     %.1f MiB" % (size / 1048576))
    if problems:
        print("\nFAILED checks (%d):" % len(problems), file=sys.stderr)
        for problem in problems:
            print("  - %s" % problem, file=sys.stderr)
        return 1
    print("checks:   links, images, ids, canonical, og tags and per-page titles all resolve")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
