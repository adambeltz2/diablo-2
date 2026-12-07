#!/usr/bin/env python3
"""Build the Cloudflare Workers upload folder for Meta Moo.

The site in the repository root is plain HTML/CSS/JS and is served as-is by a
local static server. This script produces the folder Cloudflare actually serves:

  * every page, with canonical and Open Graph tags for the given origin
  * one real page per build and per guide — /build/<id> and /guide/<id> — each
    with its own title, description, canonical and Open Graph tags, plus a
    summary in the HTML itself, so search results and link previews show that
    build or guide instead of the generic shell; a guide's whole body is in the
    file too, because it is already finished HTML in data.js
  * a composed 1200x630 share card per build and per guide (assets/img/og/,
    committed; --og-cards redraws them), so a link preview shows a card rather
    than a crop of portrait artwork
  * JSON-LD on every page a crawler can index: a BreadcrumbList for the trail it
    sits on, and an Article on every guide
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
import json
import re
import shutil
import sys
import urllib.request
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

# Structured data: the trail each page sits on, home first and the page itself
# last. Every indexable page carries a BreadcrumbList built from this, and every
# guide also carries an Article. `404.html` and the `build.html` / `guide.html`
# fallback shells describe no page of their own and carry neither.
PAGE_TRAILS = {
    "/": [("/", "Home")],
    "/builds": [("/", "Home"), ("/builds", "Builds")],
    "/guides": [("/", "Home"), ("/guides", "Guides")],
    "/skill-tree": [("/", "Home"), ("/skill-tree", "Skill tree")],
    "/metrics": [("/", "Home"), ("/metrics", "Metrics")],
    "/chronicles": [("/", "Home"), ("/chronicles", "Chronicles")],
    "/chronicle": [("/", "Home"), ("/chronicles", "Chronicles"), ("/chronicle", "Chronicle")],
    "/start": [("/", "Home"), ("/start", "Start a class")],
    "/build-planner": [("/", "Home"), ("/build-planner", "Build planner")],
    "/plan": [("/", "Home"), ("/build-planner", "Build planner"), ("/plan", "Character guide")],
}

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

# Share cards.
#
# A link preview crops og:image to landscape: the class illustrations are
# 880x1184 and the guide banners are 3:1, so the card showed a slice of a
# portrait. Each build and guide therefore gets a composed 1200x630 card --
# illustration on the right, name, summary and meta on the left -- committed
# under assets/img/og/. The build references and checks them; `--og-cards`
# redraws them from data.js.
CARD_W, CARD_H = 1200, 630
CARD_DIR = "assets/img/og"
CARD_QUALITY = 80
CARD_FONT_DIR = ROOT / ".cache/og-fonts"
CARD_FONTS = {
    "display": (
        "cinzel.ttf",
        "https://raw.githubusercontent.com/google/fonts/main/ofl/cinzel/Cinzel%5Bwght%5D.ttf",
    ),
    "body": (
        "inter.ttf",
        "https://raw.githubusercontent.com/google/fonts/main/ofl/inter/Inter%5Bopsz,wght%5D.ttf",
    ),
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


def card_url(kind: str, entry_id: str) -> str:
    """Where one composed share card lives, root-relative."""
    return "/%s/%s-%s.jpg" % (CARD_DIR, kind, entry_id)


def image_size(url: str) -> tuple[int, int]:
    """Pixel size for an og:image, including the cards the build generates."""
    if url.startswith("/" + CARD_DIR + "/"):
        return (CARD_W, CARD_H)
    return IMAGE_SIZES.get(url, IMAGE_SIZES[OG_IMAGE])


def jpeg_size(path: Path) -> tuple[int, int] | None:
    """Width and height from a JPEG's frame header.

    The build checks the committed cards without needing Pillow: nothing here
    may import it, because Workers Builds runs this script with the standard
    library alone.
    """
    data = path.read_bytes()
    if data[:2] != b"\xff\xd8":
        return None
    i = 2
    while i + 9 < len(data):
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
            return (
                int.from_bytes(data[i + 7 : i + 9], "big"),
                int.from_bytes(data[i + 5 : i + 7], "big"),
            )
        length = int.from_bytes(data[i + 2 : i + 4], "big")
        if length < 2:
            return None
        i += 2 + length
    return None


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
        for key in ("gearNeed", "power"):
            m = re.search(r"^    %s: (\d+)" % key, chunk, re.M)
            if m:
                values[key] = m.group(1)
        m = re.search(r"^    solo: \{ rating: (\d+)", chunk, re.M)
        if m:
            values["solo"] = m.group(1)
        # A guide's body is a multi-line template literal of finished HTML.
        m = re.search(r"^    body: `\n(.*?)^    `$", chunk, re.M | re.S)
        if m:
            values["body"] = m.group(1).strip("\n")
        fields[entry_id] = values
    return fields


def head_of(text: str) -> tuple[str, str]:
    title = re.search(r"<title>(.*?)</title>", text, re.S)
    desc = re.search(r'<meta name="description" content="([^"]*)"', text)
    return (
        html.escape(title.group(1).strip()) if title else SITE_NAME,
        html.escape(desc.group(1).strip()) if desc else "",
    )


def first_heading(body: str) -> str:
    """The first <h2> of a guide body, used to prove the body reached the page."""
    m = re.search(r"<h2[^>]*>(.*?)</h2>", body or "", re.S)
    return m.group(1).strip() if m else ""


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
    width, height = image_size(image)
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


def json_ld(*payloads: dict) -> str:
    """Script tags for structured data.

    `<`, `>` and `&` are escaped: a guide title must never be able to close the
    script element early.
    """
    tags = []
    for payload in payloads:
        text = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
        text = text.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")
        tags.append('<script type="application/ld+json">%s</script>' % text)
    return "\n".join(tags)


def breadcrumb(origin: str, trail: list[tuple[str, str]]) -> dict:
    """A BreadcrumbList for one trail of (path, name), home first."""
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": position, "name": name, "item": origin + path}
            for position, (path, name) in enumerate(trail, 1)
        ],
    }


def article(origin: str, meta: dict[str, str], fields: dict[str, str]) -> dict:
    """The Article for one guide, matching what its head already says.

    No datePublished: nothing in data.js dates a guide, and an invented date is
    worse than none. Add it here once the content carries real dates.
    """
    data = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": meta["name"],
        "description": meta["desc"],
        "image": origin + meta["og_image"],
        "url": origin + meta["path"],
        "mainEntityOfPage": {"@type": "WebPage", "@id": origin + meta["path"]},
        "inLanguage": "en",
        "author": {"@type": "Organization", "name": SITE_NAME},
        "publisher": {"@type": "Organization", "name": SITE_NAME, "url": origin + "/"},
    }
    if fields.get("category"):
        data["articleSection"] = fields["category"]
    return data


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
    if page not in SHELL_PAGES:
        # The fallback shells have no page of their own to describe.
        block += "\n" + json_ld(breadcrumb(origin, PAGE_TRAILS[PAGE_URLS[page]]))
    if "</head>" not in text:
        raise SystemExit("%s has no </head>" % page)
    text = text.replace("</head>", block + "\n</head>", 1)
    return ATTR_RE.sub(rewrite_attr, text)


def rewrite_js(text: str) -> str:
    for pattern, replacement in JS_LINK_REWRITES:
        text = re.sub(pattern, replacement, text)
    return text


def detail_meta(kind: str, entry_id: str, fields: dict[str, str]) -> dict[str, str]:
    """Title, description, URL, page illustration and share card for one entry."""
    name = fields.get("name") or fields.get("title") or entry_id
    if kind == "build":
        image = CLASS_IMAGES.get(fields.get("class", ""), OG_IMAGE)
    else:
        image = GUIDE_IMAGES.get(fields.get("category", ""), OG_IMAGE)
    return {
        "title": "%s — Diablo II: Resurrected — Meta Moo" % name,
        "desc": clamp(fields.get("summary", "")),
        "path": "/%s/%s" % (kind, entry_id),
        # image is the illustration the page itself shows; og_image is the
        # composed landscape card a chat client can crop safely.
        "image": image,
        "og_image": card_url(kind, entry_id),
        "name": name,
    }


def static_summary(kind: str, meta: dict[str, str], fields: dict[str, str]) -> str:
    """The part of the page that exists without JavaScript.

    app.js replaces this block on load, so readers get the full page; search
    engines and text browsers still get the name, the summary and the context.
    """
    image = meta["image"]
    width, height = image_size(image)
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
        # The body is finished HTML in data.js, so the whole guide is in the file:
        # a reader without JavaScript gets the article, not just the summary.
        "%s"
        '<p class="muted">Keep reading: <a href="/guides">every guide</a> · '
        '<a href="/builds">every build</a> · <a href="/metrics">the tables behind them</a>.</p>'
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
        fields.get("body", ""),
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
        image=meta["og_image"],
        card="summary_large_image",
        og_type="article",
    )
    section = ("/builds", "Builds") if kind == "build" else ("/guides", "Guides")
    structured = [breadcrumb(origin, [("/", "Home"), section, (meta["path"], meta["name"])])]
    if kind == "guide":
        structured.append(article(origin, meta, fields))
    text = text.replace("</head>", block + "\n" + json_ld(*structured) + "\n</head>", 1)
    text = text.replace(
        '<div id="%s-detail"></div>' % kind,
        static_summary(kind, meta, fields),
        1,
    )
    return ATTR_RE.sub(rewrite_attr, text), meta


def gear_label(value: int) -> str:
    """The same wording the cards in app.js use for gearNeed."""
    if value <= 2:
        return "Minimal gear"
    if value == 3:
        return "Medium gear"
    return "High gear"


def og_fonts() -> None:
    CARD_FONT_DIR.mkdir(parents=True, exist_ok=True)
    for kind, (filename, url) in CARD_FONTS.items():
        target = CARD_FONT_DIR / filename
        if target.exists() and target.stat().st_size > 20000:
            continue
        print("fetching the %s font for the share cards…" % kind)
        try:
            with urllib.request.urlopen(url, timeout=60) as response:
                target.write_bytes(response.read())
        except OSError as exc:
            raise SystemExit(
                "error: could not download the %s font (%s); --og-cards needs a network connection "
                "the first time it runs" % (kind, exc)
            )


def og_font(kind: str, size: int, weight: int = 400):
    """A cached display or body font at one size, at the heaviest weight."""
    try:
        from PIL import ImageFont
    except ImportError:
        raise SystemExit("error: --og-cards needs Pillow: python3 -m pip install pillow")
    font = ImageFont.truetype(str(CARD_FONT_DIR / CARD_FONTS[kind][0]), size)
    try:
        names = [n.decode() if isinstance(n, bytes) else n for n in font.get_variation_names()]
    except OSError:
        names = []
    for want in (("Bold", "SemiBold") if weight >= 600 else ("Regular", "Book")):
        pick = next((n for n in names if want.lower() in n.lower()), None)
        if pick:
            font.set_variation_by_name(pick)
            break
    return font


def tracked(draw, xy: tuple[int, int], text: str, font, fill: str, tracking: float = 0.0) -> float:
    """Draw text with letter-spacing; returns the x it ends at."""
    x, y = xy
    for char in text:
        draw.text((x, y), char, font=font, fill=fill)
        x += draw.textlength(char, font=font) + tracking
    return x


def wrap_exact(draw, text: str, font, width: int, max_lines: int) -> tuple[list[str], bool]:
    """Line breaks only: (lines, whether all the text is on them)."""
    words = " ".join((text or "").split()).split(" ")
    lines: list[str] = []
    current = ""
    for word in words:
        trial = (current + " " + word).strip()
        if not current or draw.textlength(trial, font=font) <= width:
            current = trial
            continue
        if len(lines) == max_lines - 1:
            return (lines + [current]) if current else lines, False
        lines.append(current)
        current = word
    if current:
        lines.append(current)
    return lines or [""], True


def wrap_text(draw, text: str, font, width: int, max_lines: int) -> list[str]:
    """Word-wrap to a pixel width, ellipsising what will not fit.

    Whole words are dropped before letters, so a cut line ends on a word.
    """
    lines, complete = wrap_exact(draw, text, font, width, max_lines)
    if complete:
        return lines
    last = lines[-1]
    while " " in last and draw.textlength(last + "…", font=font) > width:
        last = last.rsplit(" ", 1)[0].rstrip(" ,.;:—")
    while last and draw.textlength(last + "…", font=font) > width:
        last = last[:-1]
    lines[-1] = last.rstrip(" ,.;:—") + "…"
    return lines


def og_card(kind: str, entry_id: str, fields: dict[str, str], art_file: Path, host: str):
    """Draw one 1200x630 share card: artwork right, type left, gold frame."""
    try:
        from PIL import Image, ImageDraw, ImageFilter
    except ImportError:
        raise SystemExit("error: --og-cards needs Pillow: python3 -m pip install pillow")

    card = Image.new("RGB", (CARD_W, CARD_H), "#0a0908")

    # the page's warm blood-red glow, upper left
    glow = Image.new("L", (CARD_W // 5, CARD_H // 5), 0)
    ImageDraw.Draw(glow).ellipse([-140, -110, 250, 110], fill=255)
    glow = glow.filter(ImageFilter.GaussianBlur(22)).resize((CARD_W, CARD_H), Image.BICUBIC)
    card.paste(Image.new("RGB", (CARD_W, CARD_H), "#8e2420"), (0, 0), glow.point(lambda v: int(v * 0.18)))

    # the illustration, cover-cropped into a right-hand panel and faded in
    panel = 600
    art = Image.open(art_file).convert("RGB")
    scale = max(panel / art.width, CARD_H / art.height)
    art = art.resize(
        (max(panel, round(art.width * scale)), max(CARD_H, round(art.height * scale))),
        Image.LANCZOS,
    )
    left = max(0, (art.width - panel) // 2)
    top = max(0, round((art.height - CARD_H) * 0.32))
    art = art.crop((left, top, left + panel, top + CARD_H))
    fade = Image.new("L", (panel, CARD_H), 0)
    fade_draw = ImageDraw.Draw(fade)
    ramp = 340
    for x in range(ramp):
        fade_draw.line([(x, 0), (x, CARD_H)], fill=int(255 * (x / ramp) ** 1.4))
    fade_draw.rectangle([ramp, 0, panel, CARD_H], fill=255)
    card.paste(art, (CARD_W - panel, 0), fade)

    # a scrim so the footer reads over whatever the artwork does down there
    scrim = Image.new("L", (CARD_W, CARD_H), 0)
    scrim_draw = ImageDraw.Draw(scrim)
    for y in range(360, CARD_H):
        scrim_draw.line(
            [(0, y), (CARD_W, y)],
            fill=int(150 * ((y - 360) / (CARD_H - 360)) ** 1.6),
        )
    card.paste(Image.new("RGB", (CARD_W, CARD_H), "#070605"), (0, 0), scrim)

    draw = ImageDraw.Draw(card)
    pad, text_w = 72, 512

    if kind == "build":
        kicker = "%s · SOLO SELF-FOUND" % fields.get("class", "").upper()
        title = fields.get("name") or entry_id
        summary = fields.get("summary", "")
        meta = " · ".join(
            x
            for x in (
                gear_label(int(fields.get("gearNeed") or 0)).upper() if fields.get("gearNeed") else "",
                "POWER %s/5" % fields["power"] if fields.get("power") else "",
                "SOLO %s/5" % fields["solo"] if fields.get("solo") else "",
            )
            if x
        )
    else:
        kicker = "GUIDE · %s" % fields.get("category", "").upper()
        title = fields.get("title") or entry_id
        summary = fields.get("summary", "")
        read_time = fields.get("readTime", "")
        meta = "%s MINUTE READ · SOLO SELF-FOUND" % read_time if read_time else "SOLO SELF-FOUND"

    tracked(draw, (pad, 104), kicker, og_font("body", 19, 600), "#c9a45f", 3.4)

    # The biggest size that fits the whole title on three lines inside the
    # column: a long name shrinks instead of losing words or reaching into the
    # artwork ("Necromancer" alone is 651px at 84).
    title_font, lines = None, []
    for size in (92, 84, 76, 68, 60, 54, 48, 42, 36):
        font = og_font("display", size, 700)
        candidate, complete = wrap_exact(draw, title, font, text_w, 3)
        widest = max(draw.textlength(line, font=font) for line in candidate)
        if complete and widest <= text_w and len(candidate) * round(size * 1.16) <= 196:
            title_font, lines = font, candidate
            break
    if title_font is None:
        title_font = og_font("display", 36, 700)
        lines = wrap_text(draw, title, title_font, text_w, 3)

    y = 150
    for line in lines:
        draw.text((pad, y), line, font=title_font, fill="#f2ebdd")
        y += round(title_font.size * 1.16)

    y += 4
    draw.rectangle([pad, y, pad + 92, y + 1], fill="#c9a45f")

    # The summary steps down to 20 or 18 rather than being cut short: the
    # space between the rule and the meta line depends on how many lines the
    # title needed.
    summary_top = y + 30
    meta_y = 492
    available = meta_y - 24 - summary_top
    body_font, summary_lines, line_h = None, [], 30
    for size in (22, 20, 18):
        font = og_font("body", size)
        height = round(size * 1.36)
        candidate, complete = wrap_exact(
            draw, summary, font, text_w, min(3, max(1, available // height))
        )
        if complete:
            body_font, summary_lines, line_h = font, candidate, height
            break
    if body_font is None:
        body_font, line_h = og_font("body", 22), 30
        summary_lines = wrap_text(draw, summary, body_font, text_w, max(1, available // line_h))

    sy = summary_top
    for line in summary_lines:
        draw.text((pad, sy), line, font=body_font, fill="#b3a892")
        sy += line_h

    tracked(draw, (pad, meta_y), meta, og_font("body", 15, 600), "#a68b57", 2.6)

    end = tracked(draw, (pad, 540), "META MOO", og_font("display", 24, 700), "#ecd09a", 2.2)
    draw.rectangle([end + 14, 556, end + 17, 559], fill="#c9a45f")
    draw.text((end + 28, 544), host, font=og_font("body", 17), fill="#8f8471")

    # gold corner brackets, the same motif as the site's panel frames
    frame = Image.new("RGBA", (CARD_W, CARD_H), (0, 0, 0, 0))
    frame_draw = ImageDraw.Draw(frame)
    inset, arm = 26, 54
    gold = (201, 164, 95, 130)
    for cx, cy, dx, dy in (
        (inset, inset, 1, 1),
        (CARD_W - inset, inset, -1, 1),
        (CARD_W - inset, CARD_H - inset, -1, -1),
        (inset, CARD_H - inset, 1, -1),
    ):
        frame_draw.line([(cx, cy), (cx + dx * arm, cy)], fill=gold, width=2)
        frame_draw.line([(cx, cy), (cx, cy + dy * arm)], fill=gold, width=2)

    return Image.alpha_composite(card.convert("RGBA"), frame).convert("RGB")


def write_og_cards(
    origin: str,
    builds: list[str],
    build_fields: dict[str, dict[str, str]],
    guides: list[str],
    guide_fields: dict[str, dict[str, str]],
) -> int:
    """Redraw every share card into the source tree and report what changed."""
    og_fonts()
    host = origin.split("//", 1)[-1]
    out = ROOT / CARD_DIR
    out.mkdir(parents=True, exist_ok=True)

    written: list[Path] = []
    for kind, ids, fields in (("build", builds, build_fields), ("guide", guides, guide_fields)):
        for entry_id in ids:
            values = fields.get(entry_id, {})
            if kind == "build":
                art_url = CLASS_IMAGES.get(values.get("class", ""), OG_IMAGE)
            else:
                art_url = GUIDE_IMAGES.get(values.get("category", ""), OG_IMAGE)
            art = ROOT / art_url.lstrip("/")
            if not art.exists():
                raise SystemExit("error: no illustration for %s %s (%s)" % (kind, entry_id, art))
            card = og_card(kind, entry_id, values, art, host)
            if card.size != (CARD_W, CARD_H):
                raise SystemExit("error: %s %s drew a %dx%d card" % (kind, entry_id, *card.size))
            target = out / ("%s-%s.jpg" % (kind, entry_id))
            card.save(target, "JPEG", quality=CARD_QUALITY, optimize=True, progressive=True)
            written.append(target)

    stale = [p for p in sorted(out.glob("*.jpg")) if p not in written]
    for path in stale:
        path.unlink()

    total = sum(p.stat().st_size for p in written)
    print("cards:    %d files, %dx%d, %.1f MiB" % (len(written), CARD_W, CARD_H, total / 1048576))
    print("output:   %s" % out)
    if stale:
        print("removed:  %s" % ", ".join(p.name for p in stale))
    for path in written:
        if path.stat().st_size > 220000:
            print("warning:  %s is %d KiB; lower CARD_QUALITY" % (path.name, path.stat().st_size // 1024))
    return 0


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


JSON_LD_RE = re.compile(r'<script type="application/ld\+json">(.*?)</script>', re.S)


def json_ld_scripts(text: str) -> list[dict]:
    """Every JSON-LD block on one page, parsed."""
    return [json.loads(m.group(1)) for m in JSON_LD_RE.finditer(text)]


def page_path(rel: str) -> str:
    """The URL Workers serves for one file in the output folder."""
    return "/" if rel == "index.html" else "/" + rel[: -len(".html")]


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


def check(
    out: Path,
    origin: str,
    builds: list[str],
    guides: list[str],
    chronicles: list[str],
    titles: dict[str, str],
    guide_fields: dict[str, dict[str, str]],
) -> list[str]:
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

    # one page per build and per guide, each with its own composed share card
    expected_cards = {
        "/%s/%s" % (kind, entry_id): card_url(kind, entry_id)
        for kind, ids in (("build", builds), ("guide", guides))
        for entry_id in ids
    }
    card_owners: dict[str, str] = {}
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
        card = expected_cards[path]
        for prop in ("og:image", "twitter:image"):
            image = re.search(r'(?:property|name)="%s" content="([^"]*)"' % prop, text)
            if not image or image.group(1) != origin + card:
                problems.append("%s should show its share card in %s (%s)" % (rel, prop, card))
        twitter_card = re.search(r'<meta name="twitter:card" content="([^"]*)"', text)
        if not twitter_card or twitter_card.group(1) != "summary_large_image":
            problems.append("%s is not a summary_large_image card" % rel)
        card_file = out / card.lstrip("/")
        if not card_file.exists():
            problems.append("%s has no share card (%s); run --og-cards" % (rel, card))
        else:
            size = jpeg_size(card_file)
            if size != (CARD_W, CARD_H):
                problems.append("%s is %s, not %dx%d" % (card, size, CARD_W, CARD_H))
        if card_owners.get(card):
            problems.append("%s and %s share the share card %s" % (card_owners[card], rel, card))
        card_owners[card] = rel
        desc = re.search(r'<meta name="description" content="([^"]*)"', text)
        if not desc or len(desc.group(1)) < 40:
            problems.append("%s has no useful description" % rel)
        if seen.get(expected):
            problems.append("%s and %s share the title %r" % (seen[expected], rel, expected))
        seen[expected] = rel

        # the guide body itself has to be in the file, not only in data.js
        if path.startswith("/guide/"):
            body = guide_fields.get(path.rsplit("/", 1)[-1], {}).get("body", "")
            heading = first_heading(body)
            if not body:
                problems.append("%s has no body in data.js" % rel)
            elif heading and heading not in text:
                problems.append("%s is missing its guide body (no %r)" % (rel, heading))

    # structured data: the trail on every indexable page, the article on guides
    for file in all_pages:
        rel = file.relative_to(out).as_posix()
        text = read(file)
        if rel == "404.html" or rel in SHELL_PAGES:
            if JSON_LD_RE.search(text):
                problems.append("%s is noindex and should not carry structured data" % rel)
            continue
        path = page_path(rel)
        try:
            blocks = json_ld_scripts(text)
        except ValueError as exc:
            problems.append("%s has JSON-LD that does not parse (%s)" % (rel, exc))
            continue
        crumbs = [block for block in blocks if block.get("@type") == "BreadcrumbList"]
        articles = [block for block in blocks if block.get("@type") == "Article"]
        if len(crumbs) != 1:
            problems.append("%s should carry one BreadcrumbList, found %d" % (rel, len(crumbs)))
            continue
        crumb = crumbs[0]
        items = crumb.get("itemListElement") or []
        if crumb.get("@context") != "https://schema.org":
            problems.append("%s BreadcrumbList has no schema.org context" % rel)
        if not items:
            problems.append("%s BreadcrumbList is empty" % rel)
            continue
        for position, item in enumerate(items, 1):
            if item.get("@type") != "ListItem" or item.get("position") != position:
                problems.append("%s BreadcrumbList item %d is out of order" % (rel, position))
            if not (item.get("name") or "").strip():
                problems.append("%s BreadcrumbList item %d has no name" % (rel, position))
            item_url = item.get("item") or ""
            if not item_url.startswith(origin + "/"):
                problems.append("%s BreadcrumbList item %d is off-site (%s)" % (rel, position, item_url))
                continue
            target = local_target(item_url[len(origin):])
            if not (out / target).exists():
                problems.append("%s BreadcrumbList item %d points at missing %s" % (rel, position, target))
        if items[0].get("item") != origin + "/":
            problems.append("%s BreadcrumbList does not start at the home page" % rel)
        if items[-1].get("item") != origin + path:
            problems.append(
                "%s BreadcrumbList ends at %r, not %s%s" % (rel, items[-1].get("item"), origin, path)
            )

        if rel.startswith("guide/"):
            entry_id = rel.rsplit("/", 1)[-1][: -len(".html")]
            # Compare against what the page was built from, not a fresh guess:
            # one rule for the headline, summary and card, in one place.
            page_meta = detail_meta("guide", entry_id, guide_fields.get(entry_id, {}))
            expected = {
                "headline": page_meta["name"],
                "description": page_meta["desc"],
                "image": origin + page_meta["og_image"],
                "url": origin + page_meta["path"],
            }
            if len(articles) != 1:
                problems.append("%s should carry one Article, found %d" % (rel, len(articles)))
            else:
                data = articles[0]
                for key, want in expected.items():
                    if data.get(key) != want:
                        problems.append("%s Article %s is %r, not %r" % (rel, key, data.get(key), want))
                if (data.get("publisher") or {}).get("@type") != "Organization":
                    problems.append("%s Article has no publisher organization" % rel)
                if (data.get("mainEntityOfPage") or {}).get("@id") != origin + path:
                    problems.append("%s Article does not name the page it is on" % rel)
        elif articles:
            problems.append("%s carries an Article but is not a guide" % rel)

    # a card left behind by a renamed or deleted build or guide
    for file in sorted((out / CARD_DIR).glob("*.jpg")):
        url = "/" + file.relative_to(out).as_posix()
        if url not in set(expected_cards.values()):
            problems.append("share card with no build or guide: %s" % url.lstrip("/"))

    return problems


def main() -> int:
    parser = argparse.ArgumentParser(description="Build the Cloudflare folder for Meta Moo.")
    parser.add_argument("--origin", required=True, help="site origin, e.g. https://metamoo.solorpgdungeon.com")
    parser.add_argument("--out", default="dist", help="output folder (default: dist)")
    parser.add_argument(
        "--og-cards",
        action="store_true",
        help="redraw the 1200x630 share cards into assets/img/og (needs Pillow; writes to the source tree)",
    )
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

    if args.og_cards:
        return write_og_cards(origin, builds, build_fields, guides, guide_fields)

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

    problems = check(out, origin, builds, guides, chronicles, titles, guide_fields)
    size = sum(f.stat().st_size for f in out.rglob("*") if f.is_file())
    print("origin:   %s" % origin)
    print("output:   %s" % out)
    print("pages:    %d html files" % len(list(out.rglob("*.html"))))
    print("data:     %d builds, %d guides, %d chronicles" % (len(builds), len(guides), len(chronicles)))
    print("cards:    %d share cards, %dx%d" % (len(builds) + len(guides), CARD_W, CARD_H))
    print("detail:   %d build pages, %d guide pages" % (len(builds), len(guides)))
    print("size:     %.1f MiB" % (size / 1048576))
    if problems:
        print("\nFAILED checks (%d):" % len(problems), file=sys.stderr)
        for problem in problems:
            print("  - %s" % problem, file=sys.stderr)
        return 1
    print("checks:   links, images, ids, canonical, og tags, structured data and per-page titles all resolve")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
