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
import hashlib
import html
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.request
from datetime import date, datetime, timezone
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]

SITE_NAME = "Meta Moo"

# Google shows about 60 characters of a <title> before it cuts the rest. Every
# page title stays under it, so a search result is a whole phrase.
TITLE_LIMIT = 60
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
    "runes.html",
    "classes.html",
    "season.html",
    "run.html",
    "grail.html",
    "items.html",
    "solo.html",
    "warlock.html",
    "plan.html",
    "route.html",
    "updates.html",
]

# Detail shells are filled in by app.js from the query string. Their canonical
# cannot know which build or guide is on screen, so they get no canonical tag
# at all rather than one that would collapse every build onto one URL.
DETAIL_PAGES = {"build.html", "guide.html", "chronicle.html"}

# Builds, guides and chronicles get a prerendered page each, so their shells
# are only a fallback for old ?b= / ?g= / ?id= links: no canonical, out of the
# sitemap, and noindex.
SHELL_PAGES = {"build.html", "guide.html", "chronicle.html"}

# Pages a crawler should not index: the fallback shells above, plus `/plan`,
# which app.js assembles from the visitor's own saved plan and so is an empty
# document with JavaScript off. They stay linked (and `/plan` stays in
# llms.txt, which says what it becomes in a browser), but they are noindex, out
# of the sitemap and carry no structured data describing a page they cannot
# render.
UNINDEXED_PAGES = SHELL_PAGES | {"plan.html"}

PAGE_URLS = {p: ("/" if p == "index.html" else "/" + p[: -len(".html")]) for p in PAGE_FILES}

# Structured data: the trail each page sits on, home first and the page itself
# last. Every indexable page carries a BreadcrumbList built from this, and every
# guide also carries an Article. `404.html`, the fallback shells and `/plan`
# (see UNINDEXED_PAGES) describe no page a crawler should index and carry neither.
PAGE_TRAILS = {
    "/": [("/", "Home")],
    "/builds": [("/", "Home"), ("/builds", "Builds")],
    "/guides": [("/", "Home"), ("/guides", "Guides")],
    "/skill-tree": [("/", "Home"), ("/skill-tree", "Skill tree")],
    "/metrics": [("/", "Home"), ("/metrics", "Metrics")],
    "/chronicles": [("/", "Home"), ("/chronicles", "Chronicles")],
    "/start": [("/", "Home"), ("/start", "Start a class")],
    "/build-planner": [("/", "Home"), ("/build-planner", "Build planner")],
    "/runes": [("/", "Home"), ("/runes", "Rune checker")],
    "/classes": [("/", "Home"), ("/classes", "Classes")],
    "/season": [("/", "Home"), ("/season", "Your first week")],
    "/run": [("/", "Home"), ("/run", "Solo run tracker")],
    "/grail": [("/", "Home"), ("/grail", "Holy Grail tracker")],
    "/items": [("/", "Home"), ("/items", "Item list")],
    "/solo": [("/", "Home"), ("/solo", "Playing alone")],
    "/warlock": [("/", "Home"), ("/start", "Start a class"), ("/warlock", "Warlock")],
    "/route": [("/", "Home"), ("/route", "Next run")],
    "/updates": [("/", "Home"), ("/updates", "Site updates")],
}

# The one game these pages are about, as a schema.org thing. The guides and
# chronicles name it in `about`, which states the topic instead of hoping the
# body text does it.
VIDEOGAME = {"@type": "VideoGame", "name": "Diablo II: Resurrected"}

# The class accents app.js paints the detail pages with, mirrored so the
# prerendered page and the browser do not disagree about the colour.
ACCENTS = {
    "Amazon": "#7ea55f",
    "Assassin": "#9b6fb0",
    "Barbarian": "#b4503c",
    "Druid": "#b5793a",
    "Necromancer": "#5f9b8f",
    "Paladin": "#c9a45f",
    "Sorceress": "#5f88c0",
    "Warlock": "#8a76c0",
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
    (r"chronicle\.html\?id=([A-Za-z0-9_-]+)", r"/chronicle/\1"),
    (r"chronicle\.html\?", "/chronicle?"),
    (r"build-planner\.html#", "/build-planner#"),
    (r"plan\.html\?", "/plan?"),
    (r"start\.html\?", "/start?"),
]

ASSET_DIRS = ["assets/css", "assets/js", "assets/img", "assets/fonts"]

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

# WebP: the illustrations are the heaviest thing on a card, and every browser
# that runs Resurrected's site can read them. The same pixels at about half the
# bytes of the JPEGs they replaced.
CLASS_IMAGES = {name: "/assets/img/classes/%s.webp" % art for name, art in zip(CLASS_NAMES, CLASS_ART)}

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
    "character",
    "className",
    "era",
    "quote",
    "build",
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


def class_names(source: str) -> list[str]:
    """CLASS_ORDER: the classes a path and a breakpoint row are promised for."""
    m = re.search(r"^const CLASS_ORDER = \[([^\]]*)\]", source, re.M)
    return js_strings(m.group(1)) if m else []


def table_rows(source: str, name: str) -> dict[str, str]:
    """id -> label for one breakpoint table array (FCR_TABLES, FHR_TABLES)."""
    marker = "const %s = [" % name
    if marker not in source:
        return {}
    start = source.index(marker)
    end = source.index("];", start)
    return {
        m.group(1): m.group(2)
        for m in re.finditer(r'\{ id: "([^"]+)", label: "([^"]+)"', source[start:end])
    }


def class_paths(source: str) -> dict[str, list[str]]:
    """class -> the build ids its starting path points at.

    CLASS_STARTERS is keyed by class (`  Amazon: {`), and each path holds three
    archetype cards plus one `primaryBuild`. A path with no finished build page
    has an empty `buildId`, which is valid; what is not valid is pointing at
    another class's build, because the card would then leave the path it sits
    on, or naming a build that does not exist.
    """
    marker = "const CLASS_STARTERS = {"
    if marker not in source:
        return {}
    start = source.index(marker)
    end = source.index("\n};", start)
    body = source[start:end]
    marks = [(m.group(1), m.start()) for m in re.finditer(r"^  (\w+): \{", body, re.M)]
    paths: dict[str, list[str]] = {}
    for i, (cls, at) in enumerate(marks):
        chunk = body[at : marks[i + 1][1] if i + 1 < len(marks) else len(body)]
        ids = re.findall(r'buildId: "([^"]*)"', chunk)
        ids += re.findall(r'primaryBuild: "([^"]*)"', chunk)
        paths[cls] = [entry for entry in ids if entry]
    return paths


def sunder_rows(source: str) -> dict[str, str]:
    """charm -> the damage type it breaks, from SUNDERS."""
    marker = "const SUNDERS = ["
    if marker not in source:
        return {}
    start = source.index(marker)
    end = source.index("];", start)
    return {
        m.group(1): m.group(2)
        for m in re.finditer(r'name: "([^"]*)", breaks: "([^"]*)"', source[start:end])
    }


def sunder_rule(source: str) -> str:
    """The one sentence on who a sunder charm helps, from data.js."""
    match = re.search(r'const SUNDER_RULE = "([^"]*)";', source)
    return match.group(1) if match else ""


_ITEM_NAMES: dict[str, str] = {}


def item_names() -> dict[str, str]:
    """item name -> the /items URL that finds it, from the generated list."""
    if _ITEM_NAMES:
        return _ITEM_NAMES
    path = ROOT / "assets/js/items-data.js"
    if not path.exists():
        return {}
    for match in re.finditer(
        r'^\s*\[\d+, "((?:[^"\\]|\\.)*)", "[^"]*", "[^"]*", "(?:unique|set)", \d+',
        read(path),
        re.M,
    ):
        name = match.group(1).replace('\\"', '"')
        _ITEM_NAMES[name] = "/items?q=" + quote(name, safe="")
    return _ITEM_NAMES


def gear_link(text: str) -> str:
    """One gear line, with the item it names linked to the item list.

    The whole name has to appear, longest first, so "Harlequin Crest" links and
    a stray "Crest" does not. A line that names no listed item stays plain text,
    because the list holds uniques and sets, not bases or runewords.
    """
    names = item_names()
    for name in sorted(names, key=len, reverse=True):
        match = re.search(r"(?<![\w'\u2019])%s(?![\w'\u2019])" % re.escape(name), text, re.I)
        if not match:
            continue
        # The whole line is the link, not only the name inside it: a tag in the
        # middle of a gear line would split its punctuation, and the build's
        # "every field is on its page" check reads the text as one run.
        return '<a href="%s">%s</a>' % (names[name], html.escape(text))
    return html.escape(text)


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
        # Every entry says when it last changed; guides also say when they
        # first appeared. Both are real dates from the content, never the
        # build date, and the sitemap reuses them.
        for key in ("published", "updated"):
            m = re.search(r"^    %s: \"([0-9-]{10})\"" % key, chunk, re.M)
            if m:
                values[key] = m.group(1)
        # A guide's body is a multi-line template literal of finished HTML.
        m = re.search(r"^    body: `\n(.*?)^    `$", chunk, re.M | re.S)
        if m:
            values["body"] = m.group(1).strip("\n")
        fields[entry_id] = values
    return fields


def entry_blocks(source: str, name: str, next_names: list[str]) -> dict[str, str]:
    """id -> the raw source of one entry, for the structured fields."""
    start = source.index("const %s = [" % name)
    ends = [source.find("const %s =" % n, start + 1) for n in next_names]
    end = min([e for e in ends if e != -1], default=len(source))
    body = source[start:end]
    marks = [(m.group(1), m.start()) for m in re.finditer(r'^    id: "([^"]+)"', body, re.M)]
    return {
        entry_id: body[at : marks[i + 1][1] if i + 1 < len(marks) else len(body)]
        for i, (entry_id, at) in enumerate(marks)
    }


def field_block(chunk: str, key: str) -> str:
    """The source of one `    key:` field, up to the next field at that indent."""
    m = re.search(r"^    %s:[ \t]" % re.escape(key), chunk, re.M)
    if not m:
        return ""
    rest = chunk[m.end() :]
    nxt = re.search(r"^    [a-zA-Z]+:", rest, re.M)
    return rest[: nxt.start()] if nxt else rest


def js_strings(block: str) -> list[str]:
    """The double-quoted strings of one array, in order."""
    return [m.replace('\\"', '"') for m in re.findall(r'"((?:[^"\\]|\\.)*)"', block)]


def build_rows(source: str) -> dict[str, dict]:
    """The structured half of each build: skills, gear tiers, breakpoints.

    The build pages are prerendered from this, so every field here is checked
    to be non-empty rather than silently rendering a shorter page.
    """
    rows: dict[str, dict] = {}
    for entry_id, chunk in entry_blocks(source, "BUILDS", ["GUIDES"]).items():
        gear_block = field_block(chunk, "gear")
        tiers: dict[str, list[str]] = {}
        marks = list(re.finditer(r"(starter|mid|endgame): \[", gear_block))
        for i, mark in enumerate(marks):
            end = marks[i + 1].start() if i + 1 < len(marks) else len(gear_block)
            tiers[mark.group(1)] = js_strings(gear_block[mark.end() : end])
        solo = re.search(r'rating: (\d+), note: "([^"]*)"', field_block(chunk, "solo"))
        rows[entry_id] = {
            "damage": js_strings(field_block(chunk, "damage")),
            # Where the damage comes from, when it is not the character's own
            # skills: "minions" is what makes a sunder charm useless.
            "damageFrom": (re.search(r'damageFrom: "([^"]*)"', chunk) or [None, ""])[1],
            # Where to farm each gear tier, solo. No odds, no counts: the guard
            # refuses a digit in `why`, so a drop rate cannot get in.
            "farm": [
                {"tier": a, "area": b, "why": c}
                for a, b, c in re.findall(
                    r'\{\s*tier: "([^"]*)",\s*area: "([^"]*)",\s*why: "([^"]*)"\s*\}',
                    field_block(chunk, "farm"),
                )
            ],
            "skills": [
                {"name": a, "pts": b, "note": c}
                for a, b, c in re.findall(
                    r'\{\s*name: "([^"]*)",\s*pts: "([^"]*)",\s*note: "([^"]*)"\s*\}',
                    field_block(chunk, "skills"),
                )
            ],
            "gear": tiers,
            "stats": {
                "plan": (re.search(r'plan: "([^"]*)"', field_block(chunk, "stats")) or [None, ""])[1],
                "note": (re.search(r'note: "([^"]*)"', field_block(chunk, "stats")) or [None, ""])[1],
            },
            "breakpoints": [
                {"label": a, "value": b}
                for a, b in re.findall(
                    r'\{\s*label: "([^"]*)",\s*value: "([^"]*)"\s*\}',
                    field_block(chunk, "breakpoints"),
                )
            ],
            "levels": [
                {"band": a, "skills": b, "stats": c, "gear": d}
                for a, b, c, d in re.findall(
                    r'\{\s*band: "([^"]*)",\s*skills: "([^"]*)",\s*stats: "([^"]*)",\s*gear: "([^"]*)"\s*\}',
                    field_block(chunk, "levels"),
                )
            ],
            "sunder": {
                "charm": (re.search(r'charm: "([^"]*)"', field_block(chunk, "sunder")) or [None, ""])[1],
                "why": (re.search(r'why: "([^"]*)"', field_block(chunk, "sunder")) or [None, ""])[1],
            },
            "playstyle": js_strings(field_block(chunk, "playstyle")),
            "pros": js_strings(field_block(chunk, "pros")),
            "cons": js_strings(field_block(chunk, "cons")),
            "tips": js_strings(field_block(chunk, "tips")),
            "solo_note": solo.group(2) if solo else "",
        }
    return rows


def chronicle_rows(source: str) -> dict[str, dict]:
    """Sheet rows, chapters and closing of each chronicle."""
    rows: dict[str, dict] = {}
    for entry_id, chunk in entry_blocks(source, "CHRONICLES", ["CLASS_STARTERS"]).items():
        closing = re.search(r"closing: `(.*?)`\s*\n", chunk, re.S)
        rows[entry_id] = {
            "sheet": re.findall(r'\[\s*"([^"]*)",\s*"([^"]*)"\s*\]', field_block(chunk, "sheet")),
            "chapters": [
                {"title": title, "body": body.strip()}
                for title, body in re.findall(
                    r'\{\s*title: "([^"]*)",\s*body: `(.*?)`\s*\}',
                    field_block(chunk, "chapters"),
                    re.S,
                )
            ],
            "closing": closing.group(1).strip() if closing else "",
        }
    return rows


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


def item_list(origin: str, entries: list[tuple[str, str]]) -> dict:
    """The ordered list a hub page shows, as an ItemList."""
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListOrder": "https://schema.org/ItemListOrderAscending",
        "numberOfItems": len(entries),
        "itemListElement": [
            {"@type": "ListItem", "position": position, "url": origin + path, "name": name}
            for position, (path, name) in enumerate(entries, 1)
        ],
    }


def website(origin: str) -> dict:
    """The site itself: one entity for crawlers and assistants to attach to."""
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": SITE_NAME,
        "url": origin + "/",
        "inLanguage": "en",
        "description": "An unofficial solo self-found reference for Diablo II: Resurrected.",
        "about": VIDEOGAME,
        "publisher": {"@type": "Organization", "name": SITE_NAME, "url": origin + "/"},
    }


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


def article(origin: str, meta: dict[str, str], fields: dict[str, str], kind: str = "guide") -> dict:
    """The Article for one guide or chronicle, matching what its head says.

    The dates are the entry's own `published` / `updated` from data.js — real
    content dates, not the build date — which is what an Article rich result
    needs and what the sitemap's lastmod repeats.
    """
    data = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": meta["name"],
        "description": meta["desc"],
        "image": origin + meta["og_image"],
        "url": origin + meta["path"],
        "mainEntityOfPage": {"@type": "WebPage", "@id": origin + meta["path"]},
        "isPartOf": {"@type": "WebSite", "@id": origin + "/"},
        "about": VIDEOGAME,
        "inLanguage": "en",
        "author": {"@type": "Organization", "name": SITE_NAME},
        "publisher": {"@type": "Organization", "name": SITE_NAME, "url": origin + "/"},
    }
    section = fields.get("category") or fields.get("className") if kind == "guide" else "Chronicle"
    if section:
        data["articleSection"] = section
    if fields.get("published"):
        data["datePublished"] = fields["published"]
    if fields.get("updated"):
        data["dateModified"] = fields["updated"]
    return data


ATTR_RE = re.compile(r'(?P<attr>\b(?:href|src)=\")(?P<url>[^\"]*)\"')

DETAIL_ATTR_RE = re.compile(r"^(build|guide)\.html\?(?:b|g)=([A-Za-z0-9_-]+)(#[^\"]*)?$")


def rewrite_attr(match: re.Match) -> str:
    attr, url = match.group("attr"), match.group("url")
    if url.startswith(REMOTE_PREFIXES):
        return match.group(0)

    detail = DETAIL_ATTR_RE.match(url)
    if detail:
        return (
            attr
            + "/"
            + detail.group(1)
            + "/"
            + detail.group(2)
            + (detail.group(3) or "")
            + '"'
        )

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


def rewrite_page(text: str, page: str, origin: str, catalog: dict[str, list[tuple[str, str]]]) -> str:
    title, desc = head_of(text)
    path = PAGE_URLS[page]
    block = meta_block(
        origin,
        path,
        title,
        desc,
        canonical=page not in DETAIL_PAGES,
    )
    if page not in UNINDEXED_PAGES:
        # The fallback shells and /plan have no page of their own to describe.
        structured = [breadcrumb(origin, PAGE_TRAILS[path])]
        if path in catalog:
            # The hub pages already list these in order; saying so is free.
            structured.append(item_list(origin, catalog[path]))
        if path == "/":
            structured.append(website(origin))
        block += "\n" + json_ld(*structured)
    if "</head>" not in text:
        raise SystemExit("%s has no </head>" % page)
    text = text.replace("</head>", block + "\n</head>", 1)
    return focusable_tables(ATTR_RE.sub(rewrite_attr, text))


def rewrite_js(text: str) -> str:
    for pattern, replacement in JS_LINK_REWRITES:
        text = re.sub(pattern, replacement, text)
    return text


FOCUS_TAG_RE = re.compile(r"<(/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*?)(/?)>")

VOID_TAGS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
}


def tables_without_tab_stop(text: str) -> list[str]:
    """Tables a keyboard cannot reach: no tab stop of their own, no wrapper that has one.

    On a narrow screen the stylesheet turns every article table into its own
    scroll box, so an unwrapped table needs a tab stop as much as a wrapped one.
    """
    problems: list[str] = []
    stack: list[bool] = []
    for match in FOCUS_TAG_RE.finditer(text):
        closing, name, attrs = match.group(1), match.group(2).lower(), match.group(3)
        if closing:
            if stack:
                stack.pop()
            continue
        focusable = "tabindex=" in attrs
        if name == "table" and not any(stack) and not focusable:
            problems.append(match.group(0)[:80])
        if name in VOID_TAGS or match.group(4) == "/":
            continue
        stack.append(focusable)
    return problems


def focusable_tables(text: str) -> str:
    """Give every wide table a tab stop.

    A table wider than its column scrolls inside .table-wrap. Without a tab
    stop a keyboard user cannot reach it and the outer columns stay cut off.
    A table with no wrapper at all becomes its own scroll box on a phone, so it
    gets the tab stop directly.
    """
    text = text.replace('<div class="table-wrap">', '<div class="table-wrap" tabindex="0">')
    parts: list[str] = []
    last = 0
    stack: list[bool] = []
    for match in FOCUS_TAG_RE.finditer(text):
        closing, name, attrs = match.group(1), match.group(2).lower(), match.group(3)
        if closing:
            if stack:
                stack.pop()
            continue
        focusable = "tabindex=" in attrs
        if name == "table" and not any(stack) and not focusable:
            parts.append(text[last:match.start()])
            parts.append("<table" + attrs.rstrip() + ' tabindex="0"' + match.group(4) + ">")
            last = match.end()
            focusable = True
        if name in VOID_TAGS or match.group(4) == "/":
            continue
        stack.append(focusable)
    parts.append(text[last:])
    return "".join(parts)


def without_data_script(text: str) -> str:
    """Drop data.js from a page whose whole article is already in the file.

    Runs before and after the attribute rewrite, so the src may be relative or
    root-relative by the time it gets here.
    """
    return re.sub(r'\n?<script src="/?assets/js/data\.js"></script>', "", text)


# ---------------------------------------------------------------------------
# Reports, one patch constant, page-sized data files and the claim review.

ISSUES_URL = "https://github.com/adambeltz2/diablo-2/issues/new"

# Pages that no longer need the whole of data.js: the build writes the consts
# each one uses into a smaller file and points the page at it. Home loads no
# data at all, because the build prerenders it.
PAGE_DATA = {
    "start.html": ("CLASS_STARTERS", "CLASS_ORDER"),
    "runes.html": ("RUNEWORDS", "BASE_TYPES", "RUNEWORD_SOURCES", "RUNE_UPGRADES", "SUNDERS", "CLASS_ORDER"),
    "skill-tree.html": ("SKILL_TREES", "SKILL_SLOTS", "CLASS_STATS", "CLASS_ORDER"),
    "metrics.html": (
        "BUILDS",
        "CLASS_ORDER",
        "CLASS_STATS",
        "FCR_TABLES",
        "FHR_TABLES",
        "IAS_TABLES",
        "RUNEWORDS",
        "BASE_TYPES",
        "RUNEWORD_SOURCES",
        "RUNE_UPGRADES",
        "RUNE_FARMING",
        "SUNDERS",
        "AREAS",
        "PLAYSTYLES",
    ),
}

# The three builds the home page shows. The build draws them, so the page needs
# no data file and the cards are in the first paint.
# A build whose damage no sunder charm can help — traps and pets are minions —
# says this instead of naming a charm that does nothing for it. The panel then
# reads "Charm: None" over the build's own why.
NO_SUNDER = "None"

# A build whose damage comes from minions gains nothing from a sunder charm: the
# charm only helps the skills the character casts itself. `damageFrom` in data.js
# says so, and the build refuses a charm for that build.
MINION_DAMAGE = "minions"

# Filled from data.js at the start of a build: the one sentence about who a
# sunder charm helps, printed in every build page's sunder panel.
SUNDER_RULE_TEXT: list[str] = [""]

FEATURED_BUILDS = ("summoner", "trapper", "hammerdin")

# Guides that quote a rule rather than a table. Each ends with a line that names
# the register holding the number, so a reader checks the guide in one click.
GUIDE_SOURCES = {
    "terror-zones": ("the rotation and the caps", "/guide/numbers#tz-rotation"),
    "sunders": ("the resistance numbers", "/guide/numbers#sunder-floor"),
    "magic-find": ("the Terror Zone caps", "/guide/numbers#tz-cap-hell"),
    "hardcore": ("the resistance penalties", "/guide/numbers#resistances"),
    "mercenaries": ("the hireling rules", "/guide/numbers#mercenary-rules"),
    "gambling": ("the gambling figures", "/guide/numbers#gambling"),
    "ubers": ("the numbers this guide quotes", "/guide/numbers"),
    "drop-locations": ("the sunder drop rules", "/guide/numbers#sunder-floor"),
    "bases-and-sockets": ("the rune and socket recipes", "/metrics#runewords"),
    "offline-and-online": ("the ladder and offline rules", "/guide/numbers#ladder-rules"),
}


def number_word(value: int) -> str:
    """The way the copy writes a small number out."""
    ones = [
        "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
        "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen",
        "eighteen", "nineteen",
    ]
    tens = {20: "twenty", 30: "thirty", 40: "forty", 50: "fifty", 60: "sixty", 70: "seventy", 80: "eighty", 90: "ninety"}
    if value < 20:
        return ones[value]
    if value < 100:
        ten, one = divmod(value, 10)
        return tens[ten * 10] + ("-" + ones[one] if one else "")
    return str(value)


NUMBER_VALUES = {number_word(n): n for n in range(0, 41)}
NUMBER_VALUES.update({number_word(n): n for n in range(41, 100, 10)})


def apply_tokens(text: str, values: dict[str, str]) -> str:
    """Write the counts and the patch into the copy, instead of trusting it."""
    return re.sub(r"\{\{([A-Z_]+)\}\}", lambda m: values.get(m.group(1), m.group(0)), text)


def leftover_tokens(text: str) -> list[str]:
    return sorted(set(re.findall(r"\{\{[A-Z_]+\}\}", text)))


def patch_info(source_data: str) -> dict[str, str]:
    match = re.search(r"const LIVE_PATCH = \{(.*?)\};", source_data, re.S)
    if not match:
        return {}
    return dict(re.findall(r'(\w+):\s*"([^"]*)"', match.group(1)))


def stamp_patch(text: str, version: str) -> str:
    """One footer sentence, written from one place."""
    return re.sub(
        r"Tables reflect D2R patch \d+\.\d+ and later\.",
        "Tables reflect D2R patch %s and later." % version,
        text,
    )


def report_line(origin: str, path: str, name: str, version: str) -> str:
    """A prefilled issue link, so a reader's report names the page and patch."""
    title = quote("Wrong number on %s" % name)
    body = quote(
        "Page: %s%s\n\nWhat is wrong:\n\nWhat the game shows:\n\nPatch: %s\n" % (origin, path, version)
    )
    return (
        '<p class="report-line muted">Spotted a wrong number? '
        '<a href="%s?title=%s&amp;body=%s">Report it on the tracker</a> '
        "and it gets checked against the patch.</p>" % (ISSUES_URL, title, body)
    )


def const_block(source: str, name: str) -> str:
    """One top-level const, from its `const` line to the next one."""
    marker = "const %s = " % name
    start = source.index(marker)
    nxt = source.find("\nconst ", start + len(marker))
    return source[start : nxt if nxt != -1 else len(source)].rstrip()


def write_page_data(out: Path, source_data: str, page: str) -> str:
    """Write the consts one page uses, and return the script tag for it."""
    stem = Path(page).stem
    parts = ["/* Written by tools/deploy-prep.py for /%s. Edit data.js, not this file. */" % stem]
    for name in ("LIVE_PATCH",) + PAGE_DATA[page]:
        parts.append(const_block(source_data, name))
    target = out / "assets/js" / ("data-%s.js" % stem)
    target.write_text("\n\n".join(parts) + "\n", encoding="utf-8")
    return '<script src="/assets/js/data-%s.js"></script>' % stem


def area_rows(source: str) -> list[dict[str, str]]:
    match = re.search(r"const AREAS = \[(.*?)\n\];", source, re.S)
    block = match.group(1) if match else ""
    pattern = r'\{ act: "([^"]+)", level: (\d+), name: "([^"]+)", from: "([^"]+)", note: "([^"]+)" \}'
    return [
        {"act": act, "level": level, "name": name, "from": frm, "note": note}
        for act, level, name, frm, note in re.findall(pattern, block)
    ]


def update_rows(source: str) -> list[dict[str, str]]:
    match = re.search(r"const UPDATES = \[(.*?)\n\];", source, re.S)
    block = match.group(1) if match else ""
    pattern = (
        r'\{\s*date: "([^"]+)",\s*title: "([^"]+)",\s*body: "([^"]+)",'
        r'\s*link: "([^"]+)",\s*label: "([^"]+)"\s*\}'
    )
    return [
        {"date": a, "title": b, "body": c, "link": d, "label": e}
        for a, b, c, d, e in re.findall(pattern, block, re.S)
    ]


def count_problems(out: Path, counts: dict[str, int]) -> list[str]:
    """Copy that says how many things the site holds, against the data."""
    problems: list[str] = []
    pattern = r"\b(\d{1,3}|[a-z]+(?:-[a-z]+)?)\s+(builds|guides|chronicles|runewords)\b"
    for page in ("index.html", "builds.html", "guides.html", "chronicles.html", "metrics.html"):
        text = visible_text(read(out / page))
        for word, noun in re.findall(pattern, text, re.I):
            value = int(word) if word.isdigit() else NUMBER_VALUES.get(word.lower())
            if value is None:
                continue
            want = counts[noun.lower()]
            if value != want:
                problems.append("%s says %r %s; the data has %d" % (page, word, noun, want))
    return problems


def footer_problems(out: Path, version: str) -> list[str]:
    """Every page names the same patch in its footer, and it is the data's."""
    problems: list[str] = []
    pattern = re.compile(r"Tables reflect D2R patch (\d+\.\d+) and later\.")
    for file in sorted(out.rglob("*.html")):
        rel = file.relative_to(out).as_posix()
        if rel in UNINDEXED_PAGES:
            continue
        found = pattern.findall(read(file))
        if not found:
            problems.append("%s has no patch line in its footer" % rel)
        for other in found:
            if other != version:
                problems.append("%s says patch %s; data.js says %s" % (rel, other, version))
    return problems


def page_guard_problems(out: Path, builds: list[str], guides: list[str], chronicles: list[str]) -> list[str]:
    """What every page needs since the report and data-slice work: a way to
    report a mistake, no unreplaced token, and no full data.js on a sliced page."""
    problems: list[str] = []
    pages = [p for p in PAGE_FILES if p not in UNINDEXED_PAGES]
    pages += ["build/%s.html" % b for b in builds]
    pages += ["guide/%s.html" % g for g in guides]
    pages += ["chronicle/%s.html" % c for c in chronicles]
    for rel in pages:
        if not (out / rel).exists():
            continue
        if ISSUES_URL not in read(out / rel):
            problems.append("%s has no report link" % rel)
    for page in PAGE_FILES:
        left = leftover_tokens(read(out / page))
        if left:
            problems.append("%s still has the token %s" % (page, left[0]))
    if "assets/js/data.js" in read(out / "index.html"):
        problems.append("index.html still loads all of data.js")
    for page in PAGE_DATA:
        text = read(out / page)
        if re.search(r"assets/js/data\.js", text):
            problems.append("%s still loads all of data.js" % page)
        stem = Path(page).stem
        if not re.search(r"assets/js/data-%s(?:\.[0-9a-f]{10})?\.js" % stem, text):
            problems.append("%s does not load its own data file" % page)
    return problems


def title_within(name: str, tails: tuple[str, ...]) -> str:
    """The longest suffix that keeps a title under TITLE_LIMIT."""
    for tail in tails:
        if len(name + tail) <= TITLE_LIMIT:
            return name + tail
    return name


def build_title(name: str) -> str:
    """The <title> of a build page: SSF first, and short enough not to be cut.

    Solo self-found is the search this site can win, so every build title says
    SSF. The tail is the longest one that still fits under TITLE_LIMIT. There is
    no brand suffix: the site name is already in og:site_name.
    """
    return title_within("%s SSF Build (D2R)" % name, (": Skills, Gear, Breakpoints", ": Skills, Gear", ": Skills"))


def detail_meta(kind: str, entry_id: str, fields: dict[str, str]) -> dict[str, str]:
    """Title, description, URL, page illustration and share card for one entry."""
    name = fields.get("name") or fields.get("title") or entry_id
    if kind == "build":
        image = CLASS_IMAGES.get(fields.get("class", ""), OG_IMAGE)
    elif kind == "chronicle":
        image = CLASS_IMAGES.get(fields.get("className", ""), OG_IMAGE)
    else:
        image = GUIDE_IMAGES.get(fields.get("category", ""), OG_IMAGE)
    if kind == "build":
        page_title = build_title(name)
    elif kind == "guide":
        page_title = title_within("%s" % name, (" (D2R) Guide", " (D2R)"))
    else:
        page_title = title_within("%s" % name, (" — D2R Chronicle", ""))
    return {
        "title": page_title,
        "desc": clamp(fields.get("summary") or fields.get("tagline", "")),
        "path": "/%s/%s" % (kind, entry_id),
        # image is the illustration the page itself shows; og_image is the
        # composed landscape card a chat client can crop safely.
        "image": image,
        "og_image": card_url(kind, entry_id),
        "name": name,
    }


def pretty_date(value: str) -> str:
    """`2026-12-06` as `6 Dec 2026`, without depending on the C locale."""
    parts = (value or "").split("-")
    if len(parts) != 3 or not all(part.isdigit() for part in parts):
        return value
    year, month, day = (int(part) for part in parts)
    months = ("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec")
    if not 1 <= month <= 12:
        return value
    return "%d %s %d" % (day, months[month - 1], year)


def online_label(level: int) -> str:
    """The same wording app.js uses for onlineBy."""
    return "Online at level 1" if level <= 1 else "Online by level %d" % level


def related_block(entries: list[tuple[str, str, str]]) -> str:
    """`(href, label, context)` rows as a "Keep reading" list."""
    if not entries:
        return ""
    items = "".join(
        '<li><a href="%s">%s</a> <span class="muted">%s</span></li>'
        % (html.escape(href), html.escape(label), html.escape(context))
        for href, label, context in entries
    )
    return '<div class="detail-block"><h2>Keep reading</h2><ul class="plain-list">' + items + "</ul></div>"


def build_static(meta: dict[str, str], fields: dict[str, str], rows: dict, related: list, run: dict | None) -> str:
    """The whole build page, without JavaScript.

    This mirrors renderBuildDetail in app.js: the same sections, the same class
    names, so the stylesheet needs no page-specific rules. app.js stands down on
    this page (data-static) and only renders the old ?b= fallback.
    """
    image = meta["image"]
    width, height = image_size(image)
    cls = fields.get("class", "")
    arch = fields.get("archetype", "")
    accent = ACCENTS.get(cls, "#c9a45f")
    chips = []
    for damage in rows.get("damage", []):
        chips.append('<span class="chip" data-dmg="%s">%s damage</span>' % (html.escape(damage), html.escape(damage)))
    if fields.get("gearNeed"):
        chips.append('<span class="chip">%s</span>' % html.escape(gear_label(int(fields["gearNeed"]))))
    if fields.get("power"):
        chips.append('<span class="chip">Power %s/5</span>' % html.escape(fields["power"]))
    if fields.get("solo"):
        chips.append('<span class="chip chip-solo">Solo %s/5</span>' % html.escape(fields["solo"]))
    if fields.get("onlineBy"):
        chips.append('<span class="chip">%s</span>' % html.escape(online_label(int(fields["onlineBy"]))))

    skills = "".join(
        "<tr><td>%s</td><td>%s</td><td>%s</td></tr>"
        % (html.escape(skill["name"]), html.escape(skill["pts"]), html.escape(skill["note"]))
        for skill in rows.get("skills", [])
    )
    tiers = "".join(
        '<div class="gear-tier"><h3>%s</h3><p class="tier-note">%s</p><ul>%s</ul></div>'
        % (label, note, "".join("<li>%s</li>" % gear_link(item) for item in rows.get("gear", {}).get(key, [])))
        for key, label, note in (
            ("starter", "Minimal", "Functional. Enough to start farming."),
            ("mid", "Medium", "Comfortable in Hell."),
            ("endgame", "High", "The finished character."),
        )
    )
    levels = "".join(
        "<tr><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>"
        % (
            html.escape(row.get("band", "")),
            html.escape(row.get("skills", "")),
            html.escape(row.get("stats", "")),
            html.escape(row.get("gear", "")),
        )
        for row in rows.get("levels", [])
    )
    steps = "".join("<li>%s</li>" % html.escape(step) for step in rows.get("playstyle", []))
    pros = "".join("<li>%s</li>" % html.escape(item) for item in rows.get("pros", []))
    cons = "".join("<li>%s</li>" % html.escape(item) for item in rows.get("cons", []))
    tips = "".join("<li>%s</li>" % html.escape(item) for item in rows.get("tips", []))
    breakpoints = "".join(
        '<div class="stat-row"><span>%s</span><strong>%s</strong></div>'
        % (html.escape(bp["label"]), html.escape(bp["value"]))
        for bp in rows.get("breakpoints", [])
    )
    sunder = rows.get("sunder", {})
    sunder_panel = ""
    if sunder.get("charm"):
        # The rule is one constant: the panel prints it and the sunders guide
        # quotes the same sentence. A build's why explains the build instead of
        # restating the rule in its own words.
        sunder_panel = (
            '<div class="panel panel-stack"><h3>Sunder charm</h3>'
            '<div class="stat-row"><span>Charm</span><strong>%s</strong></div>'
            '<p class="muted sunder-rule" style="margin:14px 0 0">%s</p>'
            '<p class="muted" style="margin:12px 0 0">%s</p>'
            '<p class="muted" style="margin:12px 0 0"><a href="/guide/sunders">How a sunder works →</a></p></div>'
        ) % (
            html.escape(sunder["charm"]),
            html.escape(SUNDER_RULE_TEXT[0]),
            html.escape(sunder.get("why", "")),
        )
    stats = rows.get("stats", {})
    run_panel = ""
    if run:
        run_panel = (
            '<div class="panel panel-stack run-panel"><span class="hub-label">The run behind it</span>'
            '<p class="muted" style="margin:10px 0 12px">%s played this build through %s.</p>'
            '<p class="run-quote">“%s”</p>'
            '<p style="margin:14px 0 0"><a class="head-action" href="/chronicle/%s">Read %s →</a></p></div>'
        ) % (
            html.escape(run.get("character", "")),
            html.escape(run.get("era", "")),
            html.escape(run.get("quote", "")),
            html.escape(run["id"]),
            html.escape(run.get("title", "")),
        )

    farm_rows = "".join(
        "<tr><td>%s</td><td>%s</td><td>%s</td></tr>"
        % (
            html.escape({"starter": "Minimal", "mid": "Medium", "endgame": "High"}.get(row.get("tier", ""), row.get("tier", ""))),
            html.escape(row.get("area", "")),
            html.escape(row.get("why", "")),
        )
        for row in rows.get("farm", [])
    )
    farm_panel = ""
    if farm_rows:
        farm_panel = (
            '<div class="detail-block" id="where-to-farm"><h2>Where to farm it</h2>'
            '<p class="tier-lede">Solo, the gear has to come from an area this build can clear. One area per '
            "tier, chosen for what this build does rather than for a drop table. The game level of every area is "
            'on <a href="/metrics">Metrics</a>, and the drop rules are on '
            '<a href="/guide/drop-locations">Drop locations</a>.</p>'
            '<div class="table-wrap" tabindex="0"><table class="data farm-table">'
            "<thead><tr><th>Tier</th><th>Area</th><th>Why this one</th></tr></thead>"
            "<tbody>" + farm_rows + "</tbody></table></div></div>"
        )
    jump = (
        '<nav class="page-jump" aria-label="On this page"><span>On this page</span>'
        '<a href="#overview">Overview</a><a href="#skill-plan">Skills</a>'
        '<a href="#level-by-level">Level by level</a><a href="#gear-by-tier">Gear</a>'
        + ('<a href="#where-to-farm">Where to farm</a>' if farm_rows else "")
        + '<a href="#how-to-play">Play</a><a href="#strengths">Pros &amp; cons</a></nav>'
    )
    body = (
        '<section class="detail-hero"><div class="wrap">'
        '<p class="breadcrumb"><a href="/builds">Builds</a><span>/</span>' + html.escape(cls) + "</p>"
        '<figure class="detail-art"><img src="' + image + '" alt="' + html.escape(cls)
        + ' illustration" width="' + str(width) + '" height="' + str(height) + '"></figure>'
        '<span class="class-tag" style="--accent:' + accent + '">'
        + html.escape(cls + (" · " + arch if arch else "")) + "</span>"
        "<h1>" + html.escape(meta["name"]) + "</h1>"
        '<p class="lead">' + html.escape(fields.get("summary", "")) + "</p>"
        '<div class="detail-meta">' + "".join(chips) + "</div>"
        "</div></section>" + jump +
        '<div class="wrap"><div class="detail-grid"><div>'
        '<div class="detail-block" id="overview"><h2>Overview</h2><p>' + html.escape(fields.get("overview", "")) + "</p></div>"
        '<div class="detail-block" id="skill-plan"><h2>Skill plan</h2>'
        '<div class="table-wrap" tabindex="0"><table class="skill-table">'
        "<thead><tr><th>Skill</th><th>Points</th><th>Why</th></tr></thead>"
        "<tbody>" + skills + "</tbody></table></div></div>"
        '<div class="detail-block" id="level-by-level"><h2>Level by level</h2>'
        '<p class="tier-lede">Every level gives one skill point and five stat points, plus the quest skill '
        "points. The skill column spends them in the order the plan above sets out. The gear column is the "
        "tier you should be wearing in that band.</p>"
        '<div class="table-wrap"><table class="skill-table level-table">'
        '<thead><tr><th>Levels</th><th>Skill points</th><th>Stat points</th><th>Gear</th></tr></thead>'
        "<tbody>" + levels + "</tbody></table></div></div>"
        '<div class="detail-block" id="gear-by-tier"><h2>Gear by tier</h2>'
        '<p class="tier-lede">Minimal is what the build needs to function. Medium is comfortable Hell farming. '
        "High is the finished character — the version you are working toward. "
        '<a href="/guide/rune-farming">Where to farm the runes in each tier →</a></p>'
        '<div class="gear-tiers">' + tiers + "</div></div>" + farm_panel +
        '<div class="detail-block" id="how-to-play"><h2>How to play it</h2><ol class="steps">' + steps + "</ol></div>"
        '<div class="detail-block" id="strengths"><h2>Strengths &amp; weaknesses</h2><div class="pros-cons">'
        '<div><h3>Strengths</h3><ul class="plain-list plus">' + pros + "</ul></div>"
        '<div><h3>Weaknesses</h3><ul class="plain-list minus">' + cons + "</ul></div>"
        "</div></div>" + related_block(related) +
        "</div>"
        '<aside><div class="panel panel-stack"><h3>Plan it</h3>'
        '<p class="muted" style="margin:0 0 14px">Take this build into the planner: spend the 505 stat points '
        "against the real class values and tick off the gear as you find it.</p>"
        '<a class="btn btn-sm" href="/build-planner#c=' + html.escape(cls) + "&amp;b="
        + html.escape(meta["path"].rsplit("/", 1)[-1]) + '">Open the build planner</a></div>'
        '<div class="panel panel-stack"><h3>Solo &amp; early game</h3>'
        '<div class="stat-row"><span>Comes online</span><strong>Level '
        + html.escape(fields.get("onlineBy", "")) + "</strong></div>"
        '<div class="stat-row"><span>Solo self-found</span><strong>'
        + html.escape(fields.get("solo", "")) + " / 5</strong></div>"
        '<p class="muted" style="margin:14px 0 0">' + html.escape(rows.get("solo_note", "")) + "</p></div>"
        + run_panel +
        '<div class="panel panel-stack"><h3>Stat points</h3><p class="muted">'
        + html.escape(stats.get("plan", "")) + "</p>"
        '<div class="stat-row"><span>Note</span><strong>' + html.escape(stats.get("note", "")) + "</strong></div></div>"
        '<div class="panel panel-stack"><h3>Breakpoints</h3>' + breakpoints + "</div>" + sunder_panel +
        '<div class="panel panel-stack"><h3>Field notes</h3><ul class="plain-list">' + tips + "</ul></div>"
        "</aside></div></div>"
    )
    return '<div id="build-detail" data-static="1">' + body + "</div>"


def heading_id(text: str, used: dict[str, int]) -> str:
    """A stable URL id for one heading, unique on the page."""
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-") or "section"
    if slug[0].isdigit():
        slug = "s-" + slug
    seen = used.get(slug, 0) + 1
    used[slug] = seen
    return slug if seen == 1 else "%s-%d" % (slug, seen)


def guide_body_and_contents(body: str) -> tuple[str, list[tuple[str, str]]]:
    """Give every <h2> in a guide body an id, and list them for a contents box.

    A long guide is easier to scan with a short list at the top, and each
    section gets a link a reader can copy. A heading that already carries an id
    keeps it.
    """
    heads: list[tuple[str, str]] = []
    used: dict[str, int] = {}

    def mark(match: re.Match) -> str:
        attrs, inner = match.group(1), match.group(2)
        text = visible_text(inner)
        if not text:
            return match.group(0)
        existing = re.search(r'id="([^"]+)"', attrs)
        if existing:
            heads.append((existing.group(1), text))
            return match.group(0)
        entry = heading_id(text, used)
        heads.append((entry, text))
        return '<h2%s id="%s">%s</h2>' % (attrs, entry, inner)

    return re.sub(r"<h2([^>]*)>(.*?)</h2>", mark, body, flags=re.S), heads


def contents_block(heads: list[tuple[str, str]]) -> str:
    """The contents list for a guide, or nothing when it has few sections."""
    if len(heads) < 3:
        return ""
    items = "".join(
        '<li><a href="#%s">%s</a></li>' % (html.escape(entry), html.escape(text))
        for entry, text in heads
    )
    return (
        '<nav class="toc" aria-labelledby="toc-head">'
        '<h2 class="toc-head" id="toc-head">On this page</h2>'
        "<ol>%s</ol></nav>" % items
    )


# The live patch and the origin, filled from data.js and --origin by main().
PATCH: dict[str, str] = {}
ORIGIN: list[str] = [""]


def guide_static(meta: dict[str, str], fields: dict[str, str], related: list) -> str:
    """The whole guide page: head, banner, the article body from data.js."""
    image = meta["image"]
    width, height = image_size(image)
    category = fields.get("category", "")
    tail = category
    if fields.get("readTime"):
        tail += " · %s minute read" % fields["readTime"]
    if fields.get("updated"):
        tail += " · Updated " + pretty_date(fields["updated"])
    body_html, heads = guide_body_and_contents(fields.get("body", ""))
    body = (
        '<div class="wrap"><article class="article">'
        '<p class="breadcrumb"><a href="/guides">Guides</a><span>/</span>' + html.escape(category) + "</p>"
        "<h1>" + html.escape(meta["name"]) + "</h1>"
        '<p class="lead">' + html.escape(fields.get("summary", "")) + "</p>"
        '<p class="muted mono">' + html.escape(tail) + "</p>"
        '<figure class="guide-art"><img src="' + image + '" alt="' + html.escape(category)
        + ' illustration" width="' + str(width) + '" height="' + str(height) + '"></figure>'
        + contents_block(heads)
        + body_html
        + source_line(meta) +
        related_block(related) +
        '<p class="muted">Keep reading: <a href="/guides">every guide</a> · '
        '<a href="/builds">every build</a> · <a href="/metrics">the tables behind them</a>.</p>'
        "</article></div>"
    )
    return '<div id="guide-detail" data-static="1">' + body + "</div>"


def source_line(meta: dict[str, str]) -> str:
    """Where a rule-bearing guide's numbers come from, on the page itself."""
    guide_id = meta.get("path", "").rsplit("/", 1)[-1]
    if guide_id not in GUIDE_SOURCES:
        return ""
    label, href = GUIDE_SOURCES[guide_id]
    return (
        '<p class="muted source-line">Where this comes from: %s are in the '
        '<a href="%s">numbers register</a>, checked against patch %s. '
        'If the game disagrees, the game is right — <a href="%s">report it</a>.</p>'
        % (label, href, PATCH.get("version", ""), ISSUES_URL)
    )


def chronicle_static(meta: dict[str, str], fields: dict[str, str], rows: dict, related: list) -> str:
    """The whole chronicle page: hero sheet, chapters, closing, other runs."""
    image = meta["image"]
    width, height = image_size(image)
    cls = fields.get("className", "")
    sheet = "".join(
        "<div><dt>%s</dt><dd>%s</dd></div>" % (html.escape(label), html.escape(value))
        for label, value in rows.get("sheet", [])
    )
    chapters = "".join(
        '<section class="chapter"><h2>%s</h2>%s</section>' % (html.escape(chapter["title"]), chapter["body"])
        for chapter in rows.get("chapters", [])
    )
    others = "".join(
        '<a class="guide-mini" href="%s"><span class="cat">%s</span><strong>%s</strong></a>'
        % (html.escape(href), html.escape(context), html.escape(label))
        for href, label, context in related
    )
    build_link = ""
    if fields.get("build"):
        build_link = '<a class="head-action" href="/build/%s">Play the build →</a>' % html.escape(fields["build"])
    body = (
        '<section class="page-head"><div class="wrap">'
        '<p class="breadcrumb"><a href="/chronicles">Chronicles</a><span>/</span>' + html.escape(cls) + "</p>"
        '<figure class="chronicle-art"><img src="' + image + '" alt="' + html.escape(cls)
        + ' illustration" width="' + str(width) + '" height="' + str(height) + '"></figure>'
        '<p class="eyebrow">Diablo II: Resurrected · Chronicle</p>'
        "<h1>" + html.escape(meta["name"]) + "</h1>"
        '<p class="lead">' + html.escape(fields.get("tagline", "")) + "</p>"
        '<dl class="sheet">' + sheet + "</dl>"
        "</div></section>"
        '<div class="wrap"><div class="chronicle-layout">'
        '<article class="prose">'
        '<blockquote class="epigraph">“' + html.escape(fields.get("quote", "")) + "”</blockquote>"
        + chapters +
        '<div class="chronicle-closing">' + rows.get("closing", "") + "</div>"
        '<p class="muted" style="margin-top:34px">' + build_link +
        '<a class="head-action" href="/chronicles" style="margin-left:18px">All chronicles →</a></p>'
        "</article>"
        "<aside>"
        '<div class="panel panel-stack"><h3>Character</h3>'
        '<div class="stat-row"><span>Name</span><strong>' + html.escape(fields.get("character", "")) + "</strong></div>"
        '<div class="stat-row"><span>Class</span><strong>' + html.escape(cls) + "</strong></div>"
        '<div class="stat-row"><span>Run</span><strong>' + html.escape(fields.get("era", "")) + "</strong></div>"
        "</div>"
        '<div class="panel panel-stack"><h3>Write your own</h3><ul class="plain-list">'
        "<li>Write in first person, years after the run — let the character know how it ends.</li>"
        "<li>Keep one concrete detail per entry: a rune, a name, a doorway.</li>"
        "<li>End on a cost, not a victory.</li>"
        "</ul>"
        '<p style="margin:14px 0 0"><a class="head-action" href="/chronicles#prompt-stage">Draw a scene →</a></p>'
        "</div>"
        '<div class="panel panel-stack"><h3>Other chronicles</h3>' + others + "</div>"
        "</aside></div></div>"
    )
    return '<div id="chronicle-detail" data-static="1">' + body + "</div>"


# The guides the hub lists under "After the Worldstone", in this order. The
# rest of the list follows data.js order. Mirrors ENDGAME_GUIDES in app.js.
ENDGAME_GUIDES = ("ubers", "magic-find", "rune-farming", "sunders", "crafting", "diablo-clone")


def meters(value: str, maximum: int = 5) -> str:
    """The five-pip meter app.js draws beside power and gear need."""
    filled = int(value or 0)
    pips = "".join('<i class="on"></i>' if i <= filled else "<i></i>" for i in range(1, maximum + 1))
    return '<span class="meter">%s</span>' % pips


def card_art(cls: str) -> str:
    """The 16:9 crop a hub card loads, or "" for a class without art."""
    image = CLASS_IMAGES.get(cls, "")
    return image.replace(".webp", "-card.webp") if image else ""


def build_card(entry_id: str, fields: dict[str, str], rows: dict) -> str:
    """One build card: the markup buildCard in app.js draws.

    `data-class`, `data-early`, `data-solo` and `data-hay` are what the filter
    bar reads once the page has no data.js to filter from.
    """
    cls = fields.get("class", "")
    chips = "".join(
        '<span class="chip" data-dmg="%s">%s damage</span>' % (html.escape(d), html.escape(d))
        for d in rows.get("damage", [])
    )
    if fields.get("onlineBy"):
        chips += '<span class="chip">%s</span>' % html.escape(online_label(int(fields["onlineBy"])))
    if fields.get("solo"):
        chips += '<span class="chip chip-solo">Solo %s/5</span>' % html.escape(fields["solo"])
    hay = " ".join(
        [
            fields.get("name", ""),
            cls,
            fields.get("archetype", ""),
            " ".join(rows.get("damage", [])),
            fields.get("summary", ""),
        ]
    ).lower()
    return (
        '<article class="build-card reveal" style="--accent:%s" data-class="%s" data-early="%s"'
        ' data-solo="%s" data-hay="%s">'
        '<figure class="card-art"><img src="%s" alt="%s illustration" loading="lazy" width="728" height="410"></figure>'
        '<div class="build-card-top"><span class="class-tag">%s</span><span class="chip">%s</span></div>'
        '<h3><a href="/build/%s">%s</a></h3>'
        '<div class="chip-row">%s</div>'
        "<p>%s</p>"
        '<div class="card-foot"><span class="meter-label">Power %s</span><span>Gear %s</span></div>'
        "</article>"
        % (
            ACCENTS.get(cls, "#c9a45f"),
            html.escape(cls, quote=True),
            "1" if int(fields.get("onlineBy") or 99) <= 24 else "0",
            "1" if int(fields.get("solo") or 0) >= 4 else "0",
            html.escape(hay, quote=True),
            card_art(cls),
            html.escape(cls),
            html.escape(cls),
            html.escape(fields.get("archetype", "")),
            html.escape(entry_id),
            html.escape(fields.get("name", entry_id)),
            chips,
            html.escape(fields.get("summary", "")),
            meters(fields.get("power", "")),
            meters(fields.get("gearNeed", "")),
        )
    )


def guide_item(entry_id: str, fields: dict[str, str]) -> str:
    """One row of the guides hub: the markup renderGuidesIndex draws."""
    return (
        '<article class="guide-item"><span class="cat">%s</span>'
        '<div><h3><a href="/guide/%s">%s</a></h3><p>%s</p></div>'
        '<span class="time">%s min read</span></article>'
    ) % (
        html.escape(fields.get("category", "")),
        html.escape(entry_id),
        html.escape(fields.get("title", entry_id)),
        html.escape(fields.get("summary", "")),
        html.escape(fields.get("readTime", "")),
    )


def chronicle_card(entry_id: str, fields: dict[str, str], build_fields: dict, rows: dict) -> str:
    """One chronicle card: the markup chronicleCard in app.js draws."""
    build = build_fields.get(fields.get("build", ""), {})
    cls = build.get("class") or fields.get("className", "")
    played = (
        "<span>Played as the %s</span>" % html.escape(build["name"]) if build.get("name") else ""
    )
    return (
        '<article class="chronicle-card reveal">'
        '<img class="chronicle-portrait" src="%s" alt="%s portrait" loading="lazy" width="880" height="1184">'
        '<span class="who">%s \u00b7 %s</span>'
        '<h3><a href="/chronicle/%s">%s</a></h3>'
        '<p class="quote">\u201c%s\u201d</p>'
        '<p class="sum">%s</p>'
        '<div class="meta"><span>%s</span><span>%d entries</span>%s</div></article>'
    ) % (
        CLASS_IMAGES.get(cls, ""),
        html.escape(cls),
        html.escape(fields.get("character", "")),
        html.escape(cls),
        html.escape(entry_id),
        html.escape(fields.get("title", entry_id)),
        html.escape(fields.get("quote", "")),
        html.escape(fields.get("tagline", "")),
        html.escape(fields.get("era", "")),
        len(rows.get("chapters", [])),
        played,
    )


def chronicle_prompts(source: str) -> dict[str, list[str]]:
    """The scene prompts, so the chronicles hub needs no data.js to draw one."""
    marker = "const CHRONICLE_PROMPTS = {"
    if marker not in source:
        return {}
    start = source.index(marker)
    end = source.index("\n};", start)
    body = source[start + len(marker) : end]
    return {m.group(1): js_strings(m.group(2)) for m in re.finditer(r"\b(\w+): \[(.*?)\]", body, re.S)}


def route_static(builds: list[str], build_fields: dict[str, dict[str, str]], build_data: dict[str, dict], source_data: str) -> str:
    """Build, charm, area: one page that ends a session with a decision."""
    rows = "".join(
        '<tr><td class="strong"><a href="/build/%s">%s</a></td><td>%s</td><td>%s</td><td>%s</td></tr>'
        % (
            entry_id,
            html.escape(build_fields.get(entry_id, {}).get("name", entry_id)),
            html.escape(build_fields.get(entry_id, {}).get("class", "")),
            html.escape(build_data.get(entry_id, {}).get("sunder", {}).get("charm", "")),
            html.escape(gear_label(int(build_fields.get(entry_id, {}).get("gearNeed", 3) or 3))),
        )
        for entry_id in builds
    )
    areas = "".join(
        '<tr><td class="strong">%s</td><td>%s</td><td>%s</td><td>%s</td><td>%s</td></tr>'
        % (
            html.escape(area["act"]),
            html.escape(area["name"]),
            html.escape(area["level"]),
            html.escape(area["from"]),
            html.escape(area["note"]),
        )
        for area in area_rows(source_data)
    )
    return (
        '<div class="wrap"><article class="article">'
        '<p class="breadcrumb"><a href="/">Home</a><span>/</span>Next run</p>'
        "<h1>Your next run, in three steps</h1>"
        '<p class="lead">A finished character still has to choose a session. Pick the build you are playing, '
        "read the charm it names, then run an area that pays for it.</p>"
        '<h2>1. The build</h2>'
        "<p>Every build on the site names the sunder charm it wants, or says that no charm helps it, "
        "and the gear tier it needs. "
        'The <a href="/builds">builds page</a> filters the same list by class, early game and solo play.</p>'
        '<div class="table-wrap" tabindex="0"><table class="data"><thead><tr>'
        "<th>Build</th><th>Class</th><th>Sunder charm</th><th>Gear</th></tr></thead><tbody>"
        + rows
        + "</tbody></table></div>"
        '<h2>2. The areas that pay</h2>'
        "<p>These are the level 85 areas the site lists. A build with a cold sunder can enter the ones whose note "
        'says there are no cold immunes; a build without one should read <a href="/guide/terror-zones">the Terror Zone guide</a> first.</p>'
        '<div class="table-wrap" tabindex="0"><table class="data"><thead><tr>'
        "<th>Act</th><th>Area</th><th>Monster level</th><th>From</th><th>Why</th></tr></thead><tbody>"
        + areas
        + "</tbody></table></div>"
        '<h2>3. What to keep</h2>'
        "<p>The run is not over when the area is empty. The planner holds a keep list of the runes, gems and "
        'socketed bases the runewords on this site ask for: <a href="/build-planner#keep-list">the keep list</a>. '
        'The <a href="/guide/drop-locations">drop targets guide</a> says what each target is for, and '
        '<a href="/guide/magic-find">the magic find guide</a> says what magic find does and does not move, '
        'and <a href="/guide/maps">the maps guide</a> draws the routes through the acts.</p>'
        + report_line(ORIGIN[0], "/route", "the route page", PATCH.get("version", ""))
        + "</article></div>"
    )


JS_STRING = r'"((?:[^"\\]|\\.)*)"'


def js_text(raw: str) -> str:
    """One double-quoted data.js string, unescaped."""
    return json.loads('"%s"' % raw)


def class_path(source: str, cls: str) -> dict:
    """One CLASS_STARTERS path: its cards, level bands, focus points and closing.

    The Warlock page is written from this, so a field that comes back empty
    stops the build rather than printing a page with a hole in it.
    """
    marker = "const CLASS_STARTERS = {"
    start = source.index(marker)
    end = source.index("\n};", start)
    body = source[start:end]
    m = re.search(r"^  %s: \{" % re.escape(cls), body, re.M)
    if not m:
        raise SystemExit("CLASS_STARTERS has no path for %s" % cls)
    nxt = re.search(r"^  \w+: \{", body[m.end() :], re.M)
    chunk = body[m.start() : m.end() + nxt.start()] if nxt else body[m.start() :]

    def objects(key: str, fields: tuple[str, ...]) -> list[dict[str, str]]:
        block = re.search(r"^    %s: \[(.*?)^    \]" % key, chunk, re.M | re.S)
        rows = []
        for obj in re.findall(r"\{(.*?)\n      \}", block.group(1) if block else "", re.S):
            row = {}
            for f in fields:
                fm = re.search(r"\b%s: %s" % (f, JS_STRING), obj)
                row[f] = js_text(fm.group(1)) if fm else ""
            rows.append(row)
        return rows

    def one(key: str) -> str:
        fm = re.search(r"^    %s:\s*%s" % (key, JS_STRING), chunk, re.M)
        return js_text(fm.group(1)) if fm else ""

    path = {
        "archetypes": objects("archetypes", ("name", "tagline", "fit", "body", "buildId")),
        "levels": objects("levels", ("band", "take", "skip", "why")),
        "focus": objects("focus", ("head", "body")),
        "avoid": objects("avoid", ("name", "why")),
        "levelIntro": one("levelIntro"),
        "archetypeIntro": one("archetypeIntro"),
        "closing": one("closing"),
    }
    for key in ("archetypes", "levels", "focus", "avoid"):
        if not path[key] or any(not v for row in path[key] for k, v in row.items() if k != "buildId"):
            raise SystemExit("CLASS_STARTERS.%s.%s is empty or has an empty field" % (cls, key))
    return path


def breakpoint_row(source: str, table: str, row_id: str) -> tuple[list[int], list[int]]:
    """(values, frames) of one row of FCR_TABLES, FHR_TABLES or IAS_TABLES."""
    start = source.index("const %s = [" % table)
    end = source.index("];", start)
    m = re.search(
        r'\{ id: "%s", label: "[^"]*", values: \[([^\]]*)\], frames: \[([^\]]*)\]' % re.escape(row_id),
        source[start:end],
    )
    if not m:
        raise SystemExit("%s has no %s row" % (table, row_id))
    return [int(v) for v in m.group(1).split(",")], [int(v) for v in m.group(2).split(",")]


WARLOCK_BUILDS = ("demon-binder", "eldritch-blade", "chaos-warlock")
WARLOCK_RIVAL = "summoner"


def warlock_static(source: str, build_fields: dict[str, dict[str, str]], build_data: dict[str, dict]) -> str:
    """The Warlock page: his three builds, the level bands and the Necromancer question.

    Every sentence that carries a fact is read from data.js — the class path,
    the build entries and the breakpoint tables — so the page cannot drift from
    the pages it summarises.
    """
    path = class_path(source, "Warlock")
    esc = html.escape
    blocks = entry_blocks(source, "BUILDS", ["GUIDES"])

    def online(entry_id: str) -> str:
        m = re.search(r"^    onlineBy: (\d+)", blocks.get(entry_id, ""), re.M)
        if not m:
            raise SystemExit("build %s has no onlineBy" % entry_id)
        return online_label(int(m.group(1)))
    cards_by_build = {a["buildId"]: a for a in path["archetypes"]}
    for entry_id in WARLOCK_BUILDS + (WARLOCK_RIVAL,):
        if entry_id not in build_fields:
            raise SystemExit("the Warlock page names a build that does not exist: %s" % entry_id)
    for entry_id in WARLOCK_BUILDS:
        if build_fields[entry_id].get("class") != "Warlock":
            raise SystemExit("the Warlock page lists %s, which is not a Warlock build" % entry_id)
        if entry_id not in cards_by_build:
            raise SystemExit("the Warlock class path has no card for %s" % entry_id)

    def chips(entry_id: str) -> str:
        f = build_fields[entry_id]
        return (
            '<p class="chip-row">'
            '<span class="chip">%s</span><span class="chip">%s</span><span class="chip chip-solo">Solo %s/5</span>'
            "</p>"
            % (
                esc(gear_label(int(f.get("gearNeed", 3) or 3))),
                esc(online(entry_id)),
                esc(f.get("solo", "")),
            )
        )

    cards = "".join(
        '<article class="panel warlock-pick">'
        '<span class="start-tag">%s</span>'
        '<h3><a href="/build/%s">%s</a></h3>'
        '<p class="start-tagline">%s</p>'
        "%s"
        "<p>%s</p>"
        '<p class="muted">%s</p>'
        "</article>"
        % (
            esc(cards_by_build[e]["fit"]),
            e,
            esc(build_fields[e].get("name", e)),
            esc(cards_by_build[e]["tagline"]),
            chips(e),
            esc(build_fields[e].get("summary", "")),
            esc(build_data.get(e, {}).get("solo_note", "")),
        )
        for e in WARLOCK_BUILDS
    )

    bands = "".join(
        '<tr><td class="strong">%s</td><td>%s</td><td>%s</td><td>%s</td></tr>'
        % (esc(l["band"]), esc(l["take"]), esc(l["skip"]), esc(l["why"]))
        for l in path["levels"]
    )

    us, rival = "demon-binder", WARLOCK_RIVAL
    fu, fr = build_fields[us], build_fields[rival]
    du, dr = build_data.get(us, {}), build_data.get(rival, {})
    same = {
        name: breakpoint_row(source, table, "warlock") == breakpoint_row(source, table, "necromancer")
        for name, table in (("cast", "FCR_TABLES"), ("hit recovery", "FHR_TABLES"), ("attack", "IAS_TABLES"))
    }
    frames_line = (
        "The same table for both"
        if all(same.values())
        else "; ".join("%s: %s" % (k, "same" if v else "different") for k, v in same.items())
    )
    compare_rows = [
        ("Solo rating on this site", "%s/5" % fu.get("solo", ""), "%s/5" % fr.get("solo", "")),
        ("Gear it needs", gear_label(int(fu.get("gearNeed", 3))), gear_label(int(fr.get("gearNeed", 3)))),
        ("When it comes online", online(us), online(rival)),
        ("Damage", ", ".join(du.get("damage", [])), ", ".join(dr.get("damage", []))),
        ("Sunder charm", du.get("sunder", {}).get("charm", ""), dr.get("sunder", {}).get("charm", "")),
    ]
    compare = "".join(
        '<tr><td class="strong">%s</td><td>%s</td><td>%s</td></tr>' % (esc(a), esc(b), esc(c))
        for a, b, c in compare_rows
    )
    compare += '<tr><td class="strong">Cast, hit recovery and attack frames</td><td colspan="2">%s</td></tr>' % esc(
        frames_line
    )
    su, sr = int(fu.get("solo", 0) or 0), int(fr.get("solo", 0) or 0)
    if sr > su:
        verdict = (
            "By this site's own ratings the %s goes first: it scores %d against the %s's %d, and it is online from "
            "the first level. The %s is the better second character, and the gear the first one finds carries over."
            % (fr.get("name"), sr, fu.get("name"), su, fu.get("name"))
        )
    elif su > sr:
        verdict = "By this site's own ratings the %s goes first: it scores %d against the %s's %d." % (
            fu.get("name"),
            su,
            fr.get("name"),
            sr,
        )
    else:
        verdict = "By this site's own ratings the two are level: both score %d. Pick the one you want to play." % su
    myth = next((a for a in path["avoid"] if "Necromancer" in a["name"]), None)
    myth_line = "<p><strong>%s.</strong> %s</p>" % (esc(myth["name"]), esc(myth["why"])) if myth else ""
    meta = next((f for f in path["focus"] if "meta" in f["head"].lower()), None)
    meta_line = "<p>%s</p>" % esc(meta["body"]) if meta else ""

    def frames_table(table: str, label: str) -> str:
        values, frames = breakpoint_row(source, table, "warlock")
        return (
            '<div class="table-wrap" tabindex="0"><table class="data"><caption>%s</caption>'
            "<thead><tr><th>%s</th>%s</tr></thead><tbody><tr><th>Frames</th>%s</tr></tbody></table></div>"
            % (
                esc(label),
                esc(table.split("_")[0]),
                "".join("<td>%d%%</td>" % v for v in values),
                "".join("<td>%d</td>" % f for f in frames),
            )
        )

    return (
        '<div class="wrap"><article class="article warlock-page">'
        '<p class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/start">Start a class</a><span>/</span>Warlock</p>'
        '<p class="eyebrow">The newest class · Reign of the Warlock</p>'
        "<h1>The Warlock, solo self-found</h1>"
        '<p class="lead">Which of his three builds to aim for, what to take at every level with nothing traded, '
        "and whether he or the Necromancer should be your first character.</p>"
        '<h2 id="pick">Pick your Warlock</h2>'
        "<p>%s</p>" % esc(path["archetypeIntro"])
        + '<div class="warlock-picks">' + cards + "</div>"
        '<h2 id="levels">Level by level, with nothing traded</h2>'
        "<p>%s</p>" % esc(path["levelIntro"])
        + '<div class="table-wrap" tabindex="0"><table class="data"><thead><tr>'
        "<th>Levels</th><th>Take</th><th>Leave</th><th>Why</th></tr></thead><tbody>"
        + bands
        + "</tbody></table></div>"
        '<p>The first ten points, gear slot by slot and the four mistakes to avoid are on the '
        '<a href="/start?c=Warlock">Warlock class path</a>; every point to level 99 is on each build page.</p>'
        '<h2 id="necromancer">Warlock or Necromancer first?</h2>'
        "<p>Both fight from behind something they summoned. This compares the Warlock's no-gear build with the "
        "Necromancer's, using the numbers on their build pages.</p>"
        '<div class="table-wrap" tabindex="0"><table class="data"><thead><tr><th scope="col">Compared on</th>'
        '<th scope="col"><a href="/build/%s">%s</a></th><th scope="col"><a href="/build/%s">%s</a></th>'
        "</tr></thead><tbody>" % (us, esc(fu.get("name", us)), rival, esc(fr.get("name", rival)))
        + compare
        + "</tbody></table></div>"
        "<p>%s</p>" % esc(verdict)
        + myth_line
        + '<h2 id="open">Still being worked out</h2>'
        + meta_line
        + "<p>His breakpoints are in the site's tables like every other class. These are the rows the build pages "
        'quote; <a href="/metrics#breakpoints">the metrics page</a> has every class, and '
        '<a href="/guide/numbers">the numbers register</a> says which patch each rule was checked against.</p>'
        + frames_table("FCR_TABLES", "Faster cast rate")
        + frames_table("FHR_TABLES", "Faster hit recovery")
        + frames_table("IAS_TABLES", "Increased attack speed")
        + '<h2 id="next">Read next</h2><ul>'
        '<li><a href="/guide/sunders">Sunder charms</a>: the immune monster his demons cannot hurt is the one a charm fixes.</li>'
        '<li><a href="/guide/terror-zones">Terror Zones</a>: where to take him once the build is online.</li>'
        '<li><a href="/skill-tree">The skill tree builder</a>: all thirty Warlock skills with their real levels.</li>'
        '<li><a href="/grail">The Holy Grail tracker</a>: tick off what he finds, the Warlock uniques included.</li>'
        "</ul>"
        + report_line(ORIGIN[0], "/warlock", "the Warlock page", PATCH.get("version", ""))
        + "</article></div>"
    )


def update_href(link: str) -> str:
    """A link from the updates list as the URL Workers serves."""
    for pattern, replacement in JS_LINK_REWRITES:
        link = re.sub(pattern, replacement, link)
    return link.replace("route.html", "/route").replace("updates.html", "/updates")


def updates_static(source_data: str) -> str:
    """The dated list of what changed on the site, and why."""
    rows = update_rows(source_data)
    items = "".join(
        '<li class="update-item"><time datetime="%s">%s</time><h2>%s</h2><p>%s</p>'
        '<p class="update-link"><a href="%s">%s</a></p></li>'
        % (
            html.escape(row["date"]),
            html.escape(pretty_date(row["date"])),
            html.escape(row["title"]),
            html.escape(row["body"]),
            update_href(row["link"]),
            html.escape(row["label"]),
        )
        for row in rows
    )
    return (
        '<div class="wrap"><article class="article">'
        '<p class="breadcrumb"><a href="/">Home</a><span>/</span>Site updates</p>'
        "<h1>What changed, and why</h1>"
        '<p class="lead">Numbers move, guides get fixed, and a page sometimes gets added. This list says what '
        "changed on the site and points at the page it touched.</p>"
        '<ol class="update-list">' + items + "</ol>"
        + report_line(ORIGIN[0], "/updates", "the updates page", PATCH.get("version", ""))
        + "</article></div>"
    )


def prerender_hub(
    page: str,
    text: str,
    builds: list[str],
    build_fields: dict[str, dict[str, str]],
    build_data: dict[str, dict],
    guides: list[str],
    guide_fields: dict[str, dict[str, str]],
    chronicles: list[str],
    chronicle_fields: dict[str, dict[str, str]],
    chronicle_data: dict[str, dict],
    class_order: list[str],
    prompts: dict[str, list[str]],
    source_data: str = "",
) -> str:
    """Fill a hub page with the cards app.js used to draw, and drop data.js.

    The cards and the filter buttons land in the HTML, so the page needs no
    data file. The filter bar still works: renderBuildsIndex filters the cards
    that are already in the document instead of rebuilding them from data.
    """
    if page == "builds.html":
        cards = "".join(
            build_card(entry_id, build_fields.get(entry_id, {}), build_data.get(entry_id, {}))
            for entry_id in builds
        )
        classes = [
            cls for cls in class_order if any(build_fields.get(b, {}).get("class") == cls for b in builds)
        ]
        class_buttons = '<button class="filter-btn" type="button" data-class="All" aria-pressed="true">All classes</button>'
        class_buttons += "".join(
            '<button class="filter-btn" type="button" data-class="%s" aria-pressed="false">%s</button>'
            % (html.escape(cls, quote=True), html.escape(cls))
            for cls in classes
        )
        modes = (
            ("all", "Every build", ""),
            ("early", "Early game (by level 24)", "Builds that get their main skill by character level 24"),
            ("solo", "Solo self-found 4+", ""),
        )
        mode_buttons = "".join(
            '<button class="filter-btn" type="button" data-mode="%s" aria-pressed="%s"%s>%s</button>'
            % (
                mode,
                "true" if mode == "all" else "false",
                ' title="%s"' % html.escape(hint, quote=True) if hint else "",
                html.escape(label),
            )
            for mode, label, hint in modes
        )
        text = re.sub(
            r'(<div id="class-filters"[^>]*>)</div>',
            lambda m: m.group(1) + class_buttons + "</div>",
            text,
        )
        text = re.sub(
            r'(<div class="filter-row" id="mode-filters"[^>]*>)</div>',
            lambda m: m.group(1) + mode_buttons + "</div>",
            text,
        )
        text = text.replace(
            '<div class="grid grid-3" id="build-grid"></div>',
            '<div class="grid grid-3" id="build-grid" data-static="1">%s</div>' % cards,
        )
        text = text.replace(
            '<span class="result-count" id="build-count" aria-live="polite"></span>',
            '<span class="result-count" id="build-count" aria-live="polite">%d builds</span>' % len(builds),
        )
    elif page == "guides.html":
        endgame = "".join(
            guide_item(entry_id, guide_fields.get(entry_id, {}))
            for entry_id in ENDGAME_GUIDES
            if entry_id in guide_fields
        )
        rest = "".join(
            guide_item(entry_id, guide_fields.get(entry_id, {}))
            for entry_id in guides
            if entry_id not in ENDGAME_GUIDES
        )
        text = text.replace(
            '<div class="guide-list" id="guide-list"></div>',
            '<div class="guide-list" id="guide-list" data-static="1">%s</div>' % rest,
        )
        text = text.replace(
            '<div class="guide-list" id="endgame-list"></div>',
            '<div class="guide-list" id="endgame-list" data-static="1">%s</div>' % endgame,
        )
    elif page == "chronicles.html":
        cards = "".join(
            chronicle_card(
                entry_id,
                chronicle_fields.get(entry_id, {}),
                build_fields,
                chronicle_data.get(entry_id, {}),
            )
            for entry_id in chronicles
        )
        text = text.replace(
            '<div class="chronicle-grid" id="chronicle-grid"></div>',
            '<div class="chronicle-grid" id="chronicle-grid" data-static="1">%s</div>' % cards,
        )
        payload = json.dumps(prompts, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
        text = text.replace(
            "</main>",
            '<script type="application/json" id="chronicle-prompts">%s</script>\n</main>' % payload,
            1,
        )
    elif page == "index.html":
        featured = "".join(
            build_card(entry_id, build_fields.get(entry_id, {}), build_data.get(entry_id, {}))
            for entry_id in FEATURED_BUILDS
            if entry_id in build_fields
        )
        text = text.replace(
            '<div class="grid grid-3" id="featured-builds"></div>',
            '<div class="grid grid-3" id="featured-builds" data-static="1">%s</div>' % featured,
        )
        latest = "".join(
            '<a class="guide-mini" href="/guide/%s"><span class="cat">%s · %s min</span>'
            "<strong>%s</strong><span class=\"sum\">%s</span></a>"
            % (
                entry_id,
                html.escape(guide_fields.get(entry_id, {}).get("category", "")),
                html.escape(guide_fields.get(entry_id, {}).get("readTime", "")),
                html.escape(guide_fields.get(entry_id, {}).get("title", "")),
                html.escape(guide_fields.get(entry_id, {}).get("summary", "")),
            )
            for entry_id in guides[:4]
        )
        text = text.replace(
            '<div id="home-guides"></div>',
            '<div id="home-guides" data-static="1">%s</div>' % latest,
        )
        teasers = "".join(
            chronicle_card(
                entry_id,
                chronicle_fields.get(entry_id, {}),
                build_fields,
                chronicle_data.get(entry_id, {}),
            )
            for entry_id in chronicles[:2]
        )
        text = text.replace(
            '<div class="chronicle-grid" id="home-chronicles"></div>',
            '<div class="chronicle-grid" id="home-chronicles" data-static="1">%s</div>' % teasers,
        )
        return without_data_script(text)
    elif page == "route.html":
        text = text.replace(
            '<div id="route-body"></div>',
            route_static(builds, build_fields, build_data, source_data),
        )
        return without_data_script(text)
    elif page == "warlock.html":
        text = re.sub(
            r'<div id="warlock-body">.*?</article></div></div>',
            lambda _m: warlock_static(source_data, build_fields, build_data),
            text,
            count=1,
            flags=re.S,
        )
        return without_data_script(text)
    elif page == "updates.html":
        text = text.replace(
            '<div id="updates-body"></div>',
            updates_static(source_data),
        )
        return without_data_script(text)
    else:
        return text
    return without_data_script(text)


def static_page(kind: str, meta: dict[str, str], fields: dict[str, str], rows: dict, related: list, run: dict | None = None) -> str:
    """The first paint of one detail page, chosen by kind."""
    if kind == "build":
        return build_static(meta, fields, rows, related, run)
    if kind == "chronicle":
        return chronicle_static(meta, fields, rows, related)
    return guide_static(meta, fields, related)


def detail_page(
    shell: str,
    kind: str,
    entry_id: str,
    fields: dict[str, str],
    rows: dict,
    origin: str,
    related: list,
    run: dict | None = None,
) -> tuple[str, dict[str, str]]:
    """A copy of the detail shell with its own head, structured data and page."""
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
    section = {
        "build": ("/builds", "Builds"),
        "guide": ("/guides", "Guides"),
        "chronicle": ("/chronicles", "Chronicles"),
    }[kind]
    structured = [breadcrumb(origin, [("/", "Home"), section, (meta["path"], meta["name"])])]
    if kind in ("guide", "chronicle"):
        structured.append(article(origin, meta, fields, kind))
    text = text.replace("</head>", block + "\n" + json_ld(*structured) + "\n</head>", 1)
    body = static_page(kind, meta, fields, rows, related, run)
    if body.endswith("</div>"):
        body = (
            body[: -len("</div>")]
            + report_line(origin, meta["path"], meta["name"], PATCH.get("version", ""))
            + "</div>"
        )
    text = text.replace(
        '<div id="%s-detail"></div>' % kind,
        focusable_tables(body),
        1,
    )
    # The article, its tables and its links are all in the file already, so the
    # browser has no use for the 400 KB of data they were built from.
    text = without_data_script(text)
    return focusable_tables(ATTR_RE.sub(rewrite_attr, text)), meta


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

    if kind == "chronicle":
        kicker = "CHRONICLE \u00b7 %s" % fields.get("className", "").upper()
        title = fields.get("title") or entry_id
        summary = fields.get("tagline", "")
        meta = (fields.get("era") or "SOLO SELF-FOUND").upper()
    elif kind == "build":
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
    chronicles: list[str],
    chronicle_fields: dict[str, dict[str, str]],
) -> int:
    """Redraw every share card into the source tree and report what changed."""
    og_fonts()
    host = origin.split("//", 1)[-1]
    out = ROOT / CARD_DIR
    out.mkdir(parents=True, exist_ok=True)

    written: list[Path] = []
    for kind, ids, fields in (
        ("build", builds, build_fields),
        ("guide", guides, guide_fields),
        ("chronicle", chronicles, chronicle_fields),
    ):
        for entry_id in ids:
            values = fields.get(entry_id, {})
            if kind == "build":
                art_url = CLASS_IMAGES.get(values.get("class", ""), OG_IMAGE)
            elif kind == "chronicle":
                art_url = CLASS_IMAGES.get(values.get("className", ""), OG_IMAGE)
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


def build_sitemap(origin: str, urls: list[tuple[str, str]]) -> str:
    """One entry per page, each with the date its content last changed.

    There is no <priority>: Google has ignored it for years. A lastmod that
    reset to the build date on every deploy taught crawlers to distrust it, so
    every date here comes from the content itself.
    """
    out = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for path, lastmod in urls:
        out.append(
            "  <url><loc>%s</loc><lastmod>%s</lastmod></url>"
            % (html.escape(origin + path), html.escape(lastmod))
        )
    out.append("</urlset>")
    return "\n".join(out) + "\n"


def one_line(text: str, limit: int = 200) -> str:
    """One paragraph line for llms.txt."""
    flat = " ".join((text or "").split())
    return flat if len(flat) <= limit else flat[: limit - 1].rstrip(" ,.;:") + "\u2026"


def build_llms(
    origin: str,
    builds: list[str],
    build_fields: dict[str, dict[str, str]],
    guides: list[str],
    guide_fields: dict[str, dict[str, str]],
    chronicles: list[str],
    chronicle_fields: dict[str, dict[str, str]],
) -> str:
    """A plain-text map of the site for assistants and crawlers that read one.

    Every indexable URL here is also in sitemap.xml; this file only adds one
    sentence per page so a reader can tell which page answers which question.
    `/plan` is the one exception, and says so in its own line: it is noindex.
    """
    lines = [
        "# Meta Moo",
        "",
        "> An unofficial solo self-found reference for Diablo II: Resurrected: "
        "builds with gear tiers and breakpoints, progression guides, and character chronicles.",
        "",
        "Meta Moo covers Diablo II: Resurrected only, written for solo self-found play: no trading, "
        "no ladder-only gear assumed, and every runeword says where its runes come from. Build, guide "
        "and chronicle pages are complete in the HTML. The hub lists, the breakpoint tables, the class "
        "paths and the planner, skill tree and character sheet reader are drawn in the browser.",
        "",
        "## Sections",
        "",
        "- [Every build](%s/builds): all %d endgame builds, each with skill plan, gear tiers and breakpoints."
        % (origin, len(builds)),
        "- [Every guide](%s/guides): progression, mechanics, gear, farming and endgame." % origin,
        "- [Every chronicle](%s/chronicles): first-person character memoirs from completed runs." % origin,
        "",
        "## Builds",
        "",
    ]
    for entry_id in builds:
        values = build_fields.get(entry_id, {})
        lines.append(
            "- [%s](%s/build/%s): %s"
            % (values.get("name", entry_id), origin, entry_id, one_line(values.get("summary", "")))
        )
    lines += ["", "## Guides", ""]
    for entry_id in guides:
        values = guide_fields.get(entry_id, {})
        lines.append(
            "- [%s](%s/guide/%s): %s"
            % (values.get("title", entry_id), origin, entry_id, one_line(values.get("summary", "")))
        )
    lines += ["", "## Chronicles", ""]
    for entry_id in chronicles:
        values = chronicle_fields.get(entry_id, {})
        lines.append(
            "- [%s](%s/chronicle/%s): %s"
            % (values.get("title", entry_id), origin, entry_id, one_line(values.get("tagline", "")))
        )
    lines += [
        "",
        "## Reference tables",
        "",
        "- [Breakpoints, runewords and area levels](%s/metrics): the FCR and FHR tables, rune upgrades and farming spots." % origin,
        "- [Rune checker](%s/runes): add the runes you have and see which runewords they make, with the base and the ones you are a rune short of."
        % origin,
        "- [Playing alone](%s/solo): the front door for solo play: solo self-found online, offline single player or hardcore, "
        "and every solo tool and guide in the order a run needs them." % origin,
        "- [Holy Grail tracker](%s/grail): tick off every unique, set item and runeword you find, Warlock items included; "
        "saved in the browser, with a backup file." % origin,
        "- [Skill tree](%s/skill-tree): every class tree with prerequisites and a point budget." % origin,
        "- [Build planner](%s/build-planner): spend stat points and plan gear in the browser, saved in localStorage." % origin,
        "- [Character guide](%s/plan): the saved plan written up as a document, downloadable as Markdown or printable; "
        "it is assembled in the browser from your own saved plan, so the page itself is a shell." % origin,
        "- [Warlock](%s/warlock): the newest class for solo self-found play: his three builds, the level bands and "
        "how he compares with the Necromancer." % origin,
        "- [Start a class](%s/start): the first ten points and the levelling route for all %d classes."
        % (origin, len(CLASS_ART)),
        "",
        "## About",
        "",
        "Unofficial fan work, not affiliated with Blizzard. Illustrations are original. "
        "Content dates are published and updated per page and repeated in the sitemap.",
    ]
    return "\n".join(lines) + "\n"


def page_entry(rel: str, out: Path) -> dict[str, str]:
    """One search row for a page that is not built from a data.js entry."""
    text = read(out / rel)
    title = re.search(r"<title>(.*?)</title>", text, re.S)
    label = html.unescape(title.group(1)) if title else rel
    label = label.split(" — ")[0].strip() or rel
    desc = re.search(r'<meta name="description" content="([^"]*)"', text)
    return {
        "url": page_path(rel),
        "title": label,
        "section": "Page",
        "text": html.unescape(desc.group(1)) if desc else "",
    }


def item_search_rows() -> list[dict[str, str]]:
    """One search row per item name, so the box finds "Shako" by its name.

    The URL carries the name in ?q=, and items.js fills its search box from it,
    so the result lands on the one row the reader picked. Two items with the
    same name (the Rainbow Facets) are one row: they land in the same place.
    """
    path = ROOT / "assets/js/items-data.js"
    if not path.exists():
        return []
    rows: dict[str, dict[str, str]] = {}
    for match in re.finditer(
        r'^\s*\[\d+, "((?:[^"\\]|\\.)*)", "([^"]*)", "([^"]*)", "(unique|set)", \d+, "([^"]*)"\]',
        read(path),
        re.M,
    ):
        name = match.group(1).replace('\\"', '"')
        base, slot, kind, set_name = match.group(2), match.group(3), match.group(4), match.group(5)
        rows.setdefault(
            name,
            {
                "url": "/items?q=" + quote(name, safe=""),
                "title": name,
                "section": "Item · " + ("Unique" if kind == "unique" else "Set item"),
                "text": " ".join(part for part in (base, slot, set_name) if part),
                "kind": "item",
            },
        )
    return list(rows.values())


def runeword_search_rows(source: str) -> list[dict[str, str]]:
    """One search row per runeword; ?q= fills the runeword search on /metrics."""
    rows: list[dict[str, str]] = []
    for match in re.finditer(
        r'^  \{ name: "([^"]*)", runes: "([^"]*)", base: "([^"]*)", tier: "([^"]*)", effect: "([^"]*)"',
        const_block(source, "RUNEWORDS"),
        re.M,
    ):
        name, runes, base, tier, effect = match.groups()
        rows.append(
            {
                "url": "/metrics?q=" + quote(name, safe=""),
                "title": name,
                "section": "Runeword · " + tier.capitalize(),
                "text": " ".join(part for part in (runes, base, effect) if part),
                "kind": "runeword",
            }
        )
    return rows


def build_search_index(
    builds: list[str],
    build_fields: dict[str, dict[str, str]],
    build_data: dict[str, dict],
    guides: list[str],
    guide_fields: dict[str, dict[str, str]],
    chronicles: list[str],
    chronicle_fields: dict[str, dict[str, str]],
    pages: list[dict[str, str]],
    items: list[dict[str, str]],
    runewords: list[dict[str, str]],
) -> str:
    """The one file the browser searches instead of scanning every page.

    It holds exactly the pages the sitemap lists: app.js builds the search box
    from it on every page, and it has no other way to know a page exists. URLs
    stay root-relative, so the same file works on any host.
    """
    entries: list[dict[str, str]] = []
    for entry_id in builds:
        fields = build_fields.get(entry_id, {})
        damage = " ".join(build_data.get(entry_id, {}).get("damage", []))
        entries.append(
            {
                "url": "/build/" + entry_id,
                "title": fields.get("name", entry_id),
                "section": "Build · " + fields.get("class", ""),
                "text": " ".join(
                    part
                    for part in (fields.get("summary", ""), fields.get("archetype", ""), damage)
                    if part
                ),
            }
        )
    for entry_id in guides:
        fields = guide_fields.get(entry_id, {})
        entries.append(
            {
                "url": "/guide/" + entry_id,
                "title": fields.get("title", entry_id),
                "section": "Guide · " + fields.get("category", ""),
                "text": fields.get("summary", ""),
            }
        )
    for entry_id in chronicles:
        fields = chronicle_fields.get(entry_id, {})
        entries.append(
            {
                "url": "/chronicle/" + entry_id,
                "title": fields.get("title", entry_id),
                "section": "Chronicle · " + fields.get("className", ""),
                "text": " ".join(
                    part for part in (fields.get("tagline", ""), fields.get("character", "")) if part
                ),
            }
        )
    entries += pages
    # A name is worth finding as well as a page: one row per item and one per
    # runeword sends the reader to the page that shows it, with the name filled
    # in. `kind` marks those rows, so the page checks still test the page rows.
    entries += items
    entries += runewords
    return json.dumps({"site": SITE_NAME, "count": len(entries), "pages": entries}, ensure_ascii=False, indent=1) + "\n"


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


TAG_RE = re.compile(r"<[^>]+>")


def visible_text(markup: str) -> str:
    """The words a reader sees: tags dropped, entities decoded, spaces collapsed."""
    return " ".join(html.unescape(TAG_RE.sub(" ", markup)).split())


def text_runs(markup: str) -> list[str]:
    """Each run of text between tags, the way `visible_text` would show it."""
    return [
        run
        for run in (" ".join(html.unescape(part).split()) for part in TAG_RE.split(markup))
        if run
    ]


def page_values(fields: dict[str, str], rows: dict, kind: str) -> list[tuple[str, str]]:
    """Every value from data.js that one prerendered page has to show.

    The page builders are the only thing that turns data.js into HTML, so a
    field one of them forgets, or a page that goes stale against an edited
    entry, shows up as a value missing from its own page. Values are compared
    as text with the tags stripped, so a value may sit in a table cell, a list
    item, a chip or a paragraph without this having to know which.
    """
    values: list[tuple[str, str]] = []

    def add(label: str, value) -> None:
        text = " ".join(str(value or "").split())
        if text:
            values.append((label, text))

    if kind == "build":
        for key in ("name", "summary", "overview", "class", "archetype"):
            add(key, fields.get(key))
        if fields.get("gearNeed"):
            add("gear need", gear_label(int(fields["gearNeed"])))
        if fields.get("power"):
            add("power", "Power %s/5" % fields["power"])
        if fields.get("solo"):
            add("solo", "Solo %s/5" % fields["solo"])
        if fields.get("onlineBy"):
            add("onlineBy", online_label(int(fields["onlineBy"])))
        for damage in rows.get("damage", []):
            add("damage", "%s damage" % damage)
        for skill in rows.get("skills", []):
            add("skill name", skill["name"])
            add("skill points", skill["pts"])
            add("skill note", skill["note"])
        for tier, items in rows.get("gear", {}).items():
            for item in items:
                add("gear (%s)" % tier, item)
        for step in rows.get("playstyle", []):
            add("playstyle step", step)
        for item in rows.get("pros", []):
            add("strength", item)
        for item in rows.get("cons", []):
            add("weakness", item)
        for item in rows.get("tips", []):
            add("field note", item)
        for breakpoint in rows.get("breakpoints", []):
            add("breakpoint label", breakpoint["label"])
            add("breakpoint value", breakpoint["value"])
        if rows.get("sunder", {}).get("charm"):
            add("sunder charm", rows["sunder"]["charm"])
            add("sunder note", rows["sunder"].get("why"))
        add("stat plan", rows.get("stats", {}).get("plan"))
        add("stat note", rows.get("stats", {}).get("note"))
        add("solo note", rows.get("solo_note"))
    elif kind == "chronicle":
        for key in ("title", "tagline", "quote", "character", "className", "era"):
            add(key, fields.get(key))
        for label, value in rows.get("sheet", []):
            add("sheet label", label)
            add("sheet value", value)
        for chapter in rows.get("chapters", []):
            add("chapter title", chapter["title"])
            for run in text_runs(chapter["body"]):
                add("chapter text", run)
        for run in text_runs(rows.get("closing", "")):
            add("closing text", run)
    else:
        for key in ("title", "summary", "category"):
            add(key, fields.get(key))
        if fields.get("readTime"):
            add("read time", "%s minute read" % fields["readTime"])
        if fields.get("updated"):
            add("updated line", "Updated " + pretty_date(fields["updated"]))
        for run in text_runs(fields.get("body", "")):
            add("body text", run)
    return values


def missing_from_page(label: str, values: list[tuple[str, str]], text: str) -> list[str]:
    """The values from data.js that a prerendered page does not show."""
    shown = visible_text(text)
    return [
        "%s does not show its %s: %r" % (label, name, value[:80])
        for name, value in values
        if value not in shown
    ]


# Patch-sensitive numbers that have been wrong once, or that a patch can move.
# Each row is (page in the output, text the page must contain, what the text
# claims, the day it was last checked). A patch that changes one means editing
# data.js and this list in the same commit, so a stale number fails the build
# instead of shipping quietly. A row checked before the live patch shipped also
# fails: the review list says which rows need a look after a new season.
CLAIM_CHECKED = "2026-12-11"

CLAIM_PRESENT: list[tuple[str, str, str, str]] = [
    ("guide/numbers.html", "45 / 47 / 48", "the Terror Zone caps on Normal", CLAIM_CHECKED),
    ("guide/numbers.html", "71 / 73 / 74", "the Terror Zone caps on Nightmare", CLAIM_CHECKED),
    ("guide/numbers.html", "96 / 98 / 99", "the Terror Zone caps on Hell", CLAIM_CHECKED),
    ("guide/numbers.html", "<td>every 30 minutes</td>", "the Terror Zone rotation", CLAIM_CHECKED),
    ("guide/numbers.html", "set to 95%", "a sunder's resistance floor", CLAIM_CHECKED),
    ("guide/numbers.html", "−70% to −90%", "the elemental sunder penalty", CLAIM_CHECKED),
    ("guide/numbers.html", "one fifth effectiveness", "Conviction and Lower Resist after a sunder", CLAIM_CHECKED),
    ("guide/numbers.html", "Latent", "how a sunder drops", CLAIM_CHECKED),
    (
        "guide/numbers.html",
        "Mania, Hysteria, Metamorphosis, Ground, Temper, Hearth, Cure and Bulwark",
        "the eight runewords 3.3 held back in the base game",
        CLAIM_CHECKED,
    ),
    (
        "guide/numbers.html",
        "Sources disagree about those eight, so this page names both",
        "the stated disagreement on the eight Ladder recipes",
        CLAIM_CHECKED,
    ),
    (
        "guide/numbers.html",
        "Ladder and Non-Ladder both; owning the expansion lifts the lock",
        "the expansion reading of the eight Ladder recipes",
        CLAIM_CHECKED,
    ),
    ("guide/numbers.html", "Non-Ladder only", "Mosaic's ladder rule", CLAIM_CHECKED),
    ("guide/numbers.html", "checked against <strong>patch 3.4</strong>", "the patch the numbers were checked on", CLAIM_CHECKED),
    ("guide/numbers.html", "Rows with no source link", "the plain list of rows with no source link", CLAIM_CHECKED),
    (
        "guide/numbers.html",
        "Which recipes the 3.3 rollover freed",
        "the 3.3 ladder direction named as a row with no source link",
        CLAIM_CHECKED,
    ),
    ("guide/terror-zones.html", 'href="/guide/numbers#tz-rotation"><strong>thirty minutes</strong>', "the Terror Zone rotation", CLAIM_CHECKED),
    ("guide/sunders.html", "set to <strong>95%</strong>", "a sunder's resistance floor", CLAIM_CHECKED),
    ("guide/hardcore.html", "enters Hell at +15%", "the Nightmare-to-Hell resistance margin", CLAIM_CHECKED),
    ("guide/difficulty-gates.html", "walks into Hell at <strong>+15%</strong>", "the Nightmare-to-Hell resistance margin", CLAIM_CHECKED),
    ("guide/magic-find.html", "96 for standard monsters", "the Terror Zone level caps", CLAIM_CHECKED),
    ("metrics.html", "Metamorphosis", "the Ladder-only recipe tag", CLAIM_CHECKED),
    ("guide/numbers.html", "1 in 2,000 (0.05%)", "the gamble odds for a unique", "2026-12-12"),
    ("guide/numbers.html", "your character level −5 to +4, floor 5", "the item level of a gambled item", "2026-12-12"),
    ("guide/gambling.html", "two thousand purchases per unique", "the gamble odds for a unique", "2026-12-12"),
    ("guide/gambling.html", "with a floor at five", "the item level of a gambled item", "2026-12-12"),
    ("guide/numbers.html", "only the character wearing it: not the mercenary, summons, traps or party members", "who a sunder charm works for", "2026-12-12"),
    ("guide/sunders.html", "only helps the character wearing it", "who a sunder charm works for", "2026-12-12"),
    (
        "guide/mercenaries.html",
        "Nightmare and Hell both offer all six",
        "the Act II aura list by difficulty",
        "2026-12-12",
    ),
    (
        "guide/mercenaries.html",
        "offers hirelings at your character's level",
        "a hireling's level",
        "2026-12-12",
    ),
    (
        "guide/mercenaries.html",
        "Recommendations by build",
        "the hireling table by build",
        "2026-12-12",
    ),
    (
        "guide/numbers.html",
        "points at a CloudFront address that is gone",
        "the Arreat Summit offline notice, and the day it was checked",
        "2026-12-12",
    ),
    (
        "guide/numbers.html",
        "Patch 1.11 Runeword",
        "the live patch-split runeword list that cross-checks the offline classic lists",
        "2026-12-12",
    ),
    (
        "guide/numbers.html",
        "all six: the three above plus Thorns, Holy Freeze and Might",
        "the Act II aura list by difficulty",
        "2026-12-12",
    ),
    (
        "guide/numbers.html",
        "offered at your level since 2.4, then gains levels with you, up to 98",
        "a hireling's level",
        "2026-12-12",
    ),
    (
        "build/trapper.html",
        "No charm helps a trapper",
        "that no sunder charm helps a trapper",
        "2026-12-13",
    ),
]

# Wording that was wrong once. If a page brings it back, the build stops.
CLAIM_ABSENT: list[tuple[str, str, str, str]] = [
    ("build/trapper.html", "traps count for sunder purposes", "who a sunder charm works for", "2026-12-12"),
    ("build/trapper.html", "Sunder charms work on traps", "who a sunder charm works for", "2026-12-12"),
    # The trapper wears no charm: its damage is the sentries', not its own. Any
    # of the six names on the page means the sunder field drifted back to naming
    # a charm that does nothing for traps, which is the mistake this stops.
    ("build/trapper.html", "Black Cleft", "that the trapper wears no sunder charm", "2026-12-13"),
    ("build/trapper.html", "Bone Break", "that the trapper wears no sunder charm", "2026-12-13"),
    ("build/trapper.html", "Cold Rupture", "that the trapper wears no sunder charm", "2026-12-13"),
    ("build/trapper.html", "Crack of the Heavens", "that the trapper wears no sunder charm", "2026-12-13"),
    ("build/trapper.html", "Flame Rift", "that the trapper wears no sunder charm", "2026-12-13"),
    ("build/trapper.html", "Rotting Fissure", "that the trapper wears no sunder charm", "2026-12-13"),
    ("build/summoner.html", "The skeletons and the mercenary deal physical damage, so", "who a sunder charm works for", "2026-12-12"),
    ("build/demon-binder.html", "The bound demons and the mercenary deal physical damage, so", "who a sunder charm works for", "2026-12-12"),
    ("guide/mercenaries.html", "Fire and poison both want Conviction", "what Conviction lowers", "2026-12-12"),
    ("guide/gambling.html", "the name changes before you buy", "what the gamble window shows", "2026-12-12"),
    ("guide/sunders.html", "only from Champion, Unique, Super Unique or Boss monsters", "the 2.5 sunder drop rule", CLAIM_CHECKED),
    ("guide/magic-find.html", "only from Champion, Unique, Super Unique and Boss", "the 2.5 sunder drop rule", CLAIM_CHECKED),
    ("guide/patch-history.html", "unlocked eight of them", "the direction of the 3.3 ladder change", CLAIM_CHECKED),
    ("build/mosaic.html", "ladder-only to create", "Mosaic's ladder rule", CLAIM_CHECKED),
    (
        "guide/mercenaries.html",
        "so hire in the difficulty whose aura you want",
        "the pre-2.4 aura rule",
        "2026-12-12",
    ),
    (
        "guide/mercenaries.html",
        "level is set at hire",
        "the classic hireling-level rule",
        "2026-12-12",
    ),
]

# Facts that live in the data rather than in a built page.
CLAIM_SOURCE: list[tuple[str, str, str]] = [
    ('name: "Holy Thunder"', "the runeword table's original rows", "2026-12-12"),
    ('name: "Obsession"', "the runeword table's later rows", "2026-12-12"),
    ('name: "Void"', "the runeword table's Warlock-era rows", "2026-12-12"),
    ('base: "5-socket melee or missile weapon"', "Eternity's 3.4 base", CLAIM_CHECKED),
    ("300–390% damage", "Eternity's 3.4 damage", CLAIM_CHECKED),
    ('src: "34"', "Eternity's 3.4 source", CLAIM_CHECKED),
    ('ladder: "only"', "Metamorphosis's Ladder-only rule", CLAIM_CHECKED),
    ('ladder: "off"', "Mosaic's Non-Ladder-only rule", CLAIM_CHECKED),
]


# "Best solo class" is the question this site answers first, and the answer is
# the build's own solo rating: the copy names four builds as 5/5, so a rating
# that drops below 5 makes the sentence false. The build stops instead of
# leaving a wrong answer on the pages that rank for the question.
BEST_SOLO: tuple[tuple[str, str, str], ...] = (
    ("start.html", "Best solo class", "the best-solo-class question"),
    ("start.html", "Summoner Necromancer", "the pick for a first solo run"),
    ("builds.html", "Best solo class?", "the best-solo-class callout"),
)
BEST_SOLO_BUILDS = ("summoner", "hammerdin", "blizzard", "trapper")


def claims_review(patch: dict[str, str]) -> str:
    """The guarded facts, their dates and their sources: the review queue."""
    lines = [
        "# Guarded facts",
        "",
        "Live patch: %s, released %s." % (patch.get("version", "?"), patch.get("released", "?")),
        "A fact checked before that date fails the build until it is re-checked.",
        "",
    ]
    for rel, needle, claim, checked in CLAIM_PRESENT:
        lines.append("- must say: %s — %s (checked %s)" % (rel, claim, checked))
    for rel, needle, claim, checked in CLAIM_ABSENT:
        lines.append("- must not say: %s — %s (checked %s)" % (rel, claim, checked))
    for needle, claim, checked in CLAIM_SOURCE:
        lines.append("- data: %s (checked %s)" % (claim, checked))
    return "\n".join(lines) + "\n"


def claim_problems(out: Path, source_data: str, patch: dict[str, str]) -> list[str]:
    """The patch-sensitive claims a page must still make, and must not un-make."""
    problems: list[str] = []
    released = patch.get("released", "")
    for rel, needle, claim, checked in CLAIM_PRESENT:
        page = out / rel
        if not page.exists():
            problems.append("claim check: %s is missing" % rel)
        elif needle not in read(page):
            problems.append("claim check: %s no longer states %s (%r)" % (rel, claim, needle))
        if released and checked < released:
            problems.append(
                "claim check: %s was checked on %s, before patch %s shipped — re-check it"
                % (claim, checked, patch.get("version", "?"))
            )
    for rel, needle, claim, checked in CLAIM_ABSENT:
        page = out / rel
        if page.exists() and needle in read(page):
            problems.append("claim check: %s still states %s (%r)" % (rel, claim, needle))
        if released and checked < released:
            problems.append(
                "claim check: %s was checked on %s, before patch %s shipped — re-check it"
                % (claim, checked, patch.get("version", "?"))
            )
    for needle, claim, checked in CLAIM_SOURCE:
        if needle not in source_data:
            problems.append("claim check: data.js no longer has %s (%r)" % (claim, needle))
        if released and checked < released:
            problems.append(
                "claim check: %s was checked on %s, before patch %s shipped — re-check it"
                % (claim, checked, patch.get("version", "?"))
            )
    for rel in ("index.html", "metrics.html"):
        if not re.search(r"patch \d+\.\d+", read(out / rel)):
            problems.append("claim check: %s no longer names the patch its tables reflect" % rel)
    return problems


def check(
    out: Path,
    origin: str,
    builds: list[str],
    guides: list[str],
    chronicles: list[str],
    titles: dict[str, str],
    guide_fields: dict[str, dict[str, str]],
    build_fields: dict[str, dict[str, str]] | None = None,
    chronicle_fields: dict[str, dict[str, str]] | None = None,
    build_data: dict[str, dict] | None = None,
    chronicle_data: dict[str, dict] | None = None,
    sitemap_urls: list[tuple[str, str]] | None = None,
    source_data: str = "",
    max_age_days: int = 365,
    counts: dict[str, int] | None = None,
    patch: dict[str, str] | None = None,
) -> list[str]:
    build_fields = build_fields or {}
    chronicle_fields = chronicle_fields or {}
    build_data = build_data or {}
    chronicle_data = chronicle_data or {}
    sitemap_urls = sitemap_urls or []
    problems: list[str] = []
    build_ids, guide_ids, chronicle_ids = set(builds), set(guides), set(chronicles)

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

    not_found_text = read(out / "404.html")
    for attr in ('href="assets/', 'src="assets/', 'href="index.html"'):
        if attr in not_found_text:
            problems.append("404.html still uses the relative link %s" % attr)

    for name in sorted(UNINDEXED_PAGES):
        robots = re.search(r'<meta name="robots" content="([^"]*)"', read(out / name))
        if not robots or "noindex" not in robots.group(1):
            problems.append("%s should be noindex" % name)

    # CSS images
    for css in (out / "assets/css").glob("*.css"):
        for url in re.findall(r'url\("?([^")]+)"?\)', read(css)):
            if url.startswith(("data:", "http:", "https:", "//")):
                continue
            target = (css.parent / url).resolve()
            if not target.exists():
                problems.append("css image missing: %s (%s)" % (target, url))

    # data.js links built at runtime and in guide bodies
    data_js = "".join(read(path) for path in sorted((out / "assets/js").glob("data*.js")))
    for build_id in re.findall(r"/build/([A-Za-z0-9_-]+)", data_js):
        if build_id not in build_ids:
            problems.append("data.js links unknown build %r" % build_id)
    for guide_id in re.findall(r"/guide/([A-Za-z0-9_-]+)", data_js):
        if guide_id not in guide_ids:
            problems.append("data.js links unknown guide %r" % guide_id)

    # class illustrations the cards expect
    for cls in CLASS_ART:
        if not any((out / "assets/img/classes").glob(cls + ".*")):
            problems.append("missing class art: assets/img/classes/%s.webp" % cls)
        # The hub cards load the small 16:9 crop; the build page keeps the portrait.
        if not any((out / "assets/img/classes").glob(cls + "-card.*")):
            problems.append("missing class card art: assets/img/classes/%s-card.webp" % cls)

    # head metadata on the static pages
    for page in PAGE_FILES:
        text = read(out / page)
        if page not in DETAIL_PAGES and 'rel="canonical"' not in text:
            problems.append("%s has no canonical" % page)
        if 'property="og:image"' not in text:
            problems.append("%s has no og:image" % page)

    # The hubs app.js used to draw are prerendered too, so the 400 KB data file
    # stays off them; their filter bar works on the cards already in the page.
    hub_cards = {
        "builds.html": ('class="build-card reveal"', len(builds)),
        "guides.html": ('class="guide-item"', len(guides)),
        "chronicles.html": ('class="chronicle-card', len(chronicles)),
    }
    for page, (needle, expected) in hub_cards.items():
        text = read(out / page)
        if "assets/js/data." in text:
            problems.append("%s is prerendered and should not load data.js" % page)
        found = text.count(needle)
        if found < expected:
            problems.append("%s lists %d of the %d entries" % (page, found, expected))

    # The best-solo-class answer, against the ratings it is built on.
    for rel, needle, what in BEST_SOLO:
        if needle not in read(out / rel):
            problems.append("%s no longer states %s (%r)" % (rel, what, needle))
    for entry_id in BEST_SOLO_BUILDS:
        rating = build_fields.get(entry_id, {}).get("solo", "")
        if rating != "5":
            problems.append(
                "best solo class names %s, but data.js rates it %s/5" % (entry_id, rating or "nothing")
            )

    # Every dated entry has to reach /updates. The parser reads a fixed field
    # order, so a rewritten body can drop out of it and vanish without a word.
    updates_block = re.search(r"const UPDATES = \[(.*?)\n\];", source_data, re.S)
    declared = len(re.findall(r'^    date: "', updates_block.group(1), re.M)) if updates_block else 0
    listed = read(out / "updates.html").count('<li class="update-item">')
    if declared != listed:
        problems.append(
            "updates.html lists %d of the %d dated entries in data.js" % (listed, declared)
        )

    # one page per build and per guide, each with its own composed share card
    expected_cards = {
        "/%s/%s" % (kind, entry_id): card_url(kind, entry_id)
        for kind, ids in (("build", builds), ("guide", guides), ("chronicle", chronicles))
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
        if found_title and len(found_title.group(1)) > TITLE_LIMIT:
            problems.append(
                "%s has a %d-character title, over the %d a search result shows"
                % (rel, len(found_title.group(1)), TITLE_LIMIT)
            )
        if "assets/js/data." in text:
            problems.append("%s is prerendered and should not load data.js" % rel)
        if '<div class="table-wrap">' in text:
            problems.append("%s has a wide table the keyboard cannot reach" % rel)
        unreachable = tables_without_tab_stop(text)
        if unreachable:
            problems.append(
                "%s has %d table(s) the keyboard cannot reach" % (rel, len(unreachable))
            )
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

    # the prerendered build page and app.js draw the same page: a section one of
    # them gains or loses is a difference between what a crawler reads and what a
    # reader on an old ?b= link sees
    if builds:
        app_js = "".join(read(path) for path in sorted((out / "assets/js").glob("app*.js")))
        start = app_js.find("function renderBuildDetail(")
        end = app_js.find("\n  function ", start + 10)
        scripted = [
            visible_text(m).strip()
            for m in re.findall(r"<h2[^>]*>(.*?)</h2>", app_js[start:end], re.S)
        ]
        # Only the article itself: the footer carries its own h2 column heads,
        # and "Keep reading" is added by the prerendered page on purpose.
        page = read(out / "build" / (builds[0] + ".html"))
        article = page[page.find('<div id="build-detail"') : page.find("</main>")]
        static_heads = [
            visible_text(m).strip()
            for m in re.findall(r"<h2[^>]*>(.*?)</h2>", article, re.S)
            if visible_text(m).strip() != "Keep reading"
        ]
        for heading in scripted:
            if heading not in static_heads:
                problems.append("app.js draws a %r section that the build pages do not" % heading)
        for heading in static_heads:
            if heading not in scripted:
                problems.append("build pages show %r, which app.js does not draw" % heading)

    # structured data: the trail on every indexable page, the article on guides
    for file in all_pages:
        rel = file.relative_to(out).as_posix()
        text = read(file)
        unreachable = tables_without_tab_stop(text)
        if unreachable:
            problems.append(
                "%s has %d table(s) the keyboard cannot reach (no tab stop)"
                % (rel, len(unreachable))
            )
        if rel == "404.html" or rel in UNINDEXED_PAGES:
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

        if rel.startswith(("guide/", "chronicle/")):
            kind = rel.split("/", 1)[0]
            entry_id = rel.rsplit("/", 1)[-1][: -len(".html")]
            # Compare against what the page was built from, not a fresh guess:
            # one rule for the headline, summary and card, in one place.
            source_fields = guide_fields if kind == "guide" else chronicle_fields
            page_meta = detail_meta(kind, entry_id, source_fields.get(entry_id, {}))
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
                for key in ("datePublished", "dateModified"):
                    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(data.get(key, ""))):
                        problems.append("%s Article has no %s" % (rel, key))
                if (data.get("about") or {}).get("name") != VIDEOGAME["name"]:
                    problems.append("%s Article does not name the game it is about" % rel)
        elif articles:
            problems.append("%s carries an Article but is not a guide" % rel)

    # a card left behind by a renamed or deleted build or guide
    for file in sorted((out / CARD_DIR).glob("*.jpg")):
        url = "/" + file.relative_to(out).as_posix()
        if url not in set(expected_cards.values()):
            problems.append("share card with no build or guide: %s" % url.lstrip("/"))

    # every entry carries the dates the sitemap and the Article repeat
    for kind, fields in (("build", build_fields), ("guide", guide_fields), ("chronicle", chronicle_fields)):
        for entry_id, values in fields.items():
            keys = ("published", "updated") if kind == "guide" else ("updated",)
            for key in keys:
                value = values.get(key, "")
                if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value or ""):
                    problems.append("%s %s has no %s date" % (kind, entry_id, key))
                elif value > date.today().isoformat():
                    problems.append("%s %s has a %s in the future (%s)" % (kind, entry_id, key, value))
                else:
                    age = (date.today() - date.fromisoformat(value)).days
                    if age > max_age_days:
                        problems.append(
                            "%s %s was last checked %d days ago (%s); check it again, or raise --max-age-days"
                            % (kind, entry_id, age, value)
                        )

    # every class the site names has a row in both breakpoint tables: the
    # metrics page and the build copy quote them, so a class without one is a
    # class with no numbers to quote
    if source_data:
        classes = class_names(source_data)
        if not classes:
            problems.append("data.js has no CLASS_ORDER")
        for name in ("FCR_TABLES", "FHR_TABLES", "IAS_TABLES"):
            rows = table_rows(source_data, name)
            if not rows:
                problems.append("%s has no rows" % name)
            for cls in classes:
                if cls.lower() not in rows:
                    problems.append("%s has no row in %s" % (cls, name))

        # every listed area states its Hell monster level: the areas tab shows
        # the column, so a row without a number is a blank cell in a table
        marker = "const AREAS = ["
        if marker not in source_data:
            problems.append("data.js has no AREAS")
        else:
            start = source_data.index(marker)
            block = source_data[start : source_data.index("];", start)]
            entries = re.findall(r'\{ act: "[^"]+", level: (\d+), name: "([^"]+)"', block)
            if not entries:
                problems.append("AREAS has no levelled areas")
            for level, area in entries:
                if not 80 <= int(level) <= 96:
                    problems.append("area %s has an impossible level %s" % (area, level))
            if block.count("{ act:") != len(entries):
                problems.append("an AREAS entry has no level")

        # the rune ladder is one chain from El to Zod: each row names the next
        # rune, three-to-one up to Pul and two-to-one after it, and the gem the
        # cube asks for. The metrics table prints these rows, so a missing gem
        # is a row that quotes a cheaper recipe than the game runs
        marker = "const RUNE_UPGRADES = ["
        if marker not in source_data:
            problems.append("data.js has no RUNE_UPGRADES")
        else:
            start = source_data.index(marker)
            block = source_data[start : source_data.index("];", start)]
            rows = re.findall(r'\["([^"]+)", "([^"]+)", "(\d+)", "([^"]*)"\]', block)
            ladder = [
                "El", "Eld", "Tir", "Nef", "Eth", "Ith", "Tal", "Ral", "Ort", "Thul",
                "Amn", "Sol", "Shael", "Dol", "Hel", "Io", "Lum", "Ko", "Fal", "Lem",
                "Pul", "Um", "Mal", "Ist", "Gul", "Vex", "Ohm", "Lo", "Sur", "Ber",
                "Jah", "Cham", "Zod",
            ]
            gem_order = ["topaz", "amethyst", "sapphire", "ruby", "emerald", "diamond"]
            gems = [""] * 9
            gems += ["chipped " + gem for gem in gem_order]
            gems += ["flawed " + gem for gem in gem_order]
            gems += list(gem_order)
            gems += ["flawless " + gem for gem in gem_order[:5]]
            steps = len(ladder) - 1
            if len(rows) != steps:
                problems.append("RUNE_UPGRADES has %d rows, not %d" % (len(rows), steps))
            for index, (src, dst, count, gem) in enumerate(rows[:steps]):
                want_count = "3" if index <= 19 else "2"
                if src != ladder[index] or dst != ladder[index + 1]:
                    problems.append(
                        "RUNE_UPGRADES row %d goes %s to %s, not %s to %s"
                        % (index + 1, src, dst, ladder[index], ladder[index + 1])
                    )
                if count != want_count:
                    problems.append(
                        "RUNE_UPGRADES %s to %s needs %s runes, not %s" % (src, dst, want_count, count)
                    )
                if gem.lower() != gems[index]:
                    problems.append(
                        "RUNE_UPGRADES %s to %s also needs %s, not %r"
                        % (src, dst, gems[index] or "no gem", gem or "nothing")
                    )

        # every runeword names the source its recipe was checked against, and the
        # name is one the metrics page can turn into a link. A row without one is
        # a recipe a reader has to take on trust.
        marker = "const RUNEWORDS = ["
        if marker not in source_data:
            problems.append("data.js has no RUNEWORDS")
        else:
            start = source_data.index(marker)
            block = source_data[start : source_data.index("\n];", start)]
            rows = re.findall(r'\{ name: "([^"]+)",([^\n]*)', block)
            source_block = re.search(
                r"const RUNEWORD_SOURCES = \{(.*?)\n\};", source_data, re.S
            )
            known = set(
                re.findall(r'^\s+"?([a-z0-9]+)"?: \{ label:', source_block.group(1), re.M)
            ) if source_block else set()
            if not known:
                problems.append("data.js has no RUNEWORD_SOURCES")
            # a source link has to open. classic.battle.net went offline in 2026:
            # the name points at a CloudFront address that no longer exists, so
            # the classic recipes cite Internet Archive copies of the same pages.
            if source_block:
                for url in re.findall(r'url: "([^"]+)"', source_block.group(1)):
                    if "classic.battle.net" in url and "web.archive.org" not in url:
                        problems.append(
                            "RUNEWORD_SOURCES cites %s, and classic.battle.net no longer answers: link an Internet Archive copy"
                            % url
                        )
            if len(rows) < 40:
                problems.append("RUNEWORDS has %d rows, not the site's list" % len(rows))
            # and every runeword says who it is for: a class, a build on this
            # site, or one of the four labels the metrics page explains.
            order = re.search(r"const CLASS_ORDER = \[(.*?)\];", source_data, re.S)
            classes = set(re.findall(r'"([^"]+)"', order.group(1))) if order else set()
            generic = {"Any class", "Any caster", "Mercenary", "Melee"}
            build_names = set()
            if "const BUILDS = [" in source_data:
                b_start = source_data.index("const BUILDS = [")
                b_block = source_data[b_start : source_data.index("\n];", b_start)]
                build_names = set(re.findall(r'^    name: "([^"]+)"', b_block, re.M))
            for name, rest in rows:
                match = re.search(r'src: "([^"]*)"', rest)
                if not match:
                    problems.append("runeword %s does not say where its recipe was checked" % name)
                elif match.group(1) not in known:
                    problems.append(
                        "runeword %s names the unknown source %r" % (name, match.group(1))
                    )
                best = re.search(r'bestFor: "([^"]*)"', rest)
                if not best:
                    problems.append("runeword %s does not say what it is best for" % name)
                elif (
                    best.group(1) not in generic
                    and best.group(1) not in classes
                    and best.group(1) not in build_names
                ):
                    problems.append(
                        "runeword %s is best for %r, which is not a class, a build or a known label"
                        % (name, best.group(1))
                    )

            # every recipe the runeword table tags for a mercenary is also named
            # in the mercenary guide, so a reader shopping for a hireling does
            # not have to find the recipe on another page.
            merc_page = out / "guide/mercenaries.html"
            if merc_page.exists():
                merc_text = read(merc_page)
                for name, rest in rows:
                    if 'bestFor: "Mercenary"' in rest and name not in merc_text:
                        problems.append(
                            "guide/mercenaries.html does not name %s, which the runeword table gives to a mercenary"
                            % name
                        )

        # a class path only links builds of its own class, and no build page is
        # an orphan: the path cards, the chronicles and the guides are what get
        # a reader to a build, so a build none of them name is unreachable
        paths = class_paths(source_data)
        if not paths:
            problems.append("data.js has no CLASS_STARTERS paths")
        reachable = set(re.findall(r"/build/([A-Za-z0-9_-]+)", data_js))
        reachable |= {x for x in re.findall(r'^    build: "([^"]+)"', source_data, re.M)}
        for cls in classes:
            if cls not in paths:
                problems.append("CLASS_STARTERS has no path for %s" % cls)
                continue
            if not paths[cls]:
                problems.append("%s path names no build at all" % cls)
            for build_id in paths[cls]:
                if build_id not in build_ids:
                    problems.append("%s path names unknown build %r" % (cls, build_id))
                    continue
                owner = build_fields.get(build_id, {}).get("class", "")
                if owner and owner != cls:
                    problems.append("%s path links the %s build %r" % (cls, owner, build_id))
            reachable |= set(paths[cls])
        for entry_id in builds:
            if entry_id not in reachable:
                problems.append(
                    "build %s is not linked from a path, a chronicle or a guide" % entry_id
                )

        # the play styles are the other way into the same paths: every card a
        # style names must sit on a class path, and every card must sit in one
        # style, or a reader who starts from "melee" never sees that build
        marker = "const PLAYSTYLES = ["
        if marker not in source_data:
            problems.append("data.js has no PLAYSTYLES")
        else:
            start = source_data.index(marker)
            block = source_data[start : source_data.index("\n];", start)]
            style_ids = re.findall(r'^    id: "([^"]+)"', block, re.M)
            if len(set(style_ids)) != len(style_ids):
                problems.append("PLAYSTYLES repeats a style id")
            listed: list[str] = []
            for chunk in re.findall(r"builds: \[([^\]]*)\]", block):
                listed += re.findall(r'"([^"]*)"', chunk)
            card_ids = {entry for ids in paths.values() for entry in ids}
            for build_id in listed:
                if build_id not in card_ids:
                    problems.append(
                        "a play style names %r, which is not a card on a class path" % build_id
                    )
            for build_id in sorted(card_ids - set(listed)):
                problems.append("no play style offers the %r path" % build_id)
            for build_id in sorted(set(listed)):
                if listed.count(build_id) > 1:
                    problems.append("the play styles list %r more than once" % build_id)

    # every build names one sunder charm, and it is a charm that breaks one of
    # the damage types the build actually deals: the field says which immunity
    # the character is buying a charm for, so it has to match the damage chips.
    # A build that no charm can help says NO_SUNDER, and then its why carries the
    # explanation, because a charm field that names a charm doing nothing for the
    # build is the mistake this check exists to stop.
    if source_data:
        charms = sunder_rows(source_data)
        if len(charms) < 6:
            problems.append("SUNDERS lists %d charms, not one per damage type" % len(charms))
        for entry_id in builds:
            rows = build_data.get(entry_id, {})
            charm = rows.get("sunder", {}).get("charm", "")
            if not charm or not rows.get("sunder", {}).get("why"):
                problems.append("build %s has no sunder charm in data.js" % entry_id)
                continue
            # `damageFrom` says where the build's damage comes from. When it is
            # minions, no charm can help the character wearing it, so naming one
            # is the mistake: the charm would only ever be a wasted slot.
            source_of_damage = rows.get("damageFrom", "")
            if source_of_damage and source_of_damage != MINION_DAMAGE:
                problems.append(
                    "build %s has damageFrom %r, not %r"
                    % (entry_id, source_of_damage, MINION_DAMAGE)
                )
            if charm == NO_SUNDER:
                if source_of_damage != MINION_DAMAGE:
                    problems.append(
                        "build %s names no sunder charm, so it needs damageFrom: %r to say why"
                        % (entry_id, MINION_DAMAGE)
                    )
                if "no sunder" not in rows["sunder"]["why"].lower() and "no charm" not in rows["sunder"]["why"].lower():
                    problems.append(
                        "build %s names no sunder charm, so its why has to say that in words" % entry_id
                    )
                continue
            if source_of_damage == MINION_DAMAGE:
                problems.append(
                    "build %s deals its damage through minions, so it cannot take %s"
                    % (entry_id, charm)
                )
            if charm not in charms:
                problems.append("build %s names unknown sunder charm %r" % (entry_id, charm))
                continue
            damage = [d.lower() for d in rows.get("damage", [])]
            if charms[charm].lower() not in damage:
                problems.append(
                    "build %s takes %s, which breaks %s damage, but deals only %s"
                    % (entry_id, charm, charms[charm], ", ".join(rows.get("damage", [])))
                )

        # one wording for the rule, and no page says it twice: the panel prints
        # SUNDER_RULE on every build page, the sunders guide quotes it, and a
        # build's why talks about the build instead.
        rule = sunder_rule(source_data)
        if len(rule) < 60:
            problems.append("data.js has no SUNDER_RULE sentence")
        else:
            guide_page = out / "guide" / "sunders.html"
            if guide_page.exists() and rule not in visible_text(read(guide_page)):
                problems.append("guide/sunders.html no longer states the shared sunder rule")
            for entry_id in builds:
                page = out / "build" / (entry_id + ".html")
                if not page.exists():
                    continue
                count = visible_text(read(page)).count(rule)
                if count != 1:
                    problems.append(
                        "build/%s.html states the sunder rule %d times, not once "
                        "(the panel prints it; the why explains the build)" % (entry_id, count)
                    )

    # a build page carries its plan, not only its summary
    for entry_id in builds:
        target = out / "build" / (entry_id + ".html")
        if not target.exists():
            problems.append("missing prerendered page build/%s.html" % entry_id)
            continue
        text = read(target)
        rows = build_data.get(entry_id, {})
        for key in ("skills", "playstyle", "pros", "cons", "tips", "breakpoints", "damage"):
            if not rows.get(key):
                problems.append("build %s has no %s in data.js" % (entry_id, key))
        if not all(rows.get("gear", {}).get(tier) for tier in ("starter", "mid", "endgame")):
            problems.append("build %s is missing a gear tier in data.js" % entry_id)
        if not rows.get("stats", {}).get("plan"):
            problems.append("build %s has no stat plan in data.js" % entry_id)
        # the level plan is what a reader follows while levelling: five bands
        # that cover 1 to 99, each with a skill spend, a stat spend and gear
        plan = rows.get("levels", [])
        if len(plan) != 5:
            problems.append("build %s has %d level bands, not 5" % (entry_id, len(plan)))
        else:
            bands = [row.get("band") for row in plan]
            if bands != ["1–11", "12–23", "24–41", "42–74", "75–99"]:
                problems.append("build %s has the level bands %r" % (entry_id, bands))
            for row in plan:
                if not all(row.get(key) for key in ("skills", "stats", "gear")):
                    problems.append("build %s has an empty level-plan cell" % entry_id)
                    break
        # Probe the markup, not the words: a skill name also appears in the
        # overview prose, so a plain substring test would pass without a table.
        probes = ["<td>%s</td>" % html.escape(rows["skills"][0]["name"])] if rows.get("skills") else []
        probes += ["<li>%s</li>" % html.escape(rows["gear"]["starter"][0])] if rows.get("gear", {}).get("starter") else []
        # A gear line may now be one link to the item list, so the probe also
        # reads the page with an anchor that fills the whole <li> taken out.
        bare = re.sub(r"<li><a [^>]*>([^<]*)</a></li>", r"<li>\1</li>", text)
        probes += ["<strong>%s</strong>" % html.escape(rows["breakpoints"][0]["value"])] if rows.get("breakpoints") else []
        probes += ["<li>%s</li>" % html.escape(rows["tips"][0])] if rows.get("tips") else []
        for probe in probes:
            # The value inside each probe is escaped already; the wrapper is markup.
            if probe not in text and probe not in bare:
                problems.append("build %s is missing %r from its page" % (entry_id, probe))
        if 'data-static="1"' not in text:
            problems.append("build %s is not marked as prerendered" % entry_id)
        # Every value, not just the first row of each section: this is what
        # makes an edit to data.js show up in CI when the page builder misses it.
        problems += missing_from_page(
            "build %s" % entry_id,
            page_values(build_fields.get(entry_id, {}), rows, "build"),
            text,
        )

    # every chronicle has a page of its own, with its chapters in it
    for entry_id in chronicles:
        target = out / "chronicle" / (entry_id + ".html")
        if not target.exists():
            problems.append("missing prerendered page chronicle/%s.html" % entry_id)
            continue
        text = read(target)
        rows = chronicle_data.get(entry_id, {})
        if not rows.get("sheet"):
            problems.append("chronicle %s has no sheet rows in data.js" % entry_id)
        if not rows.get("chapters"):
            problems.append("chronicle %s has no chapters in data.js" % entry_id)
        for chapter in rows.get("chapters", []):
            if html.escape(chapter["title"]) not in text:
                problems.append("chronicle %s is missing chapter %r" % (entry_id, chapter["title"]))
        if rows.get("closing") and rows["closing"][:60] not in text:
            problems.append("chronicle %s is missing its closing" % entry_id)
        if 'data-static="1"' not in text:
            problems.append("chronicle %s is not marked as prerendered" % entry_id)
        problems += missing_from_page(
            "chronicle %s" % entry_id,
            page_values(chronicle_fields.get(entry_id, {}), rows, "chronicle"),
            text,
        )

    # a guide page carries its whole article, and every word of it is on the page
    for entry_id in guides:
        target = out / "guide" / (entry_id + ".html")
        if not target.exists():
            problems.append("missing prerendered page guide/%s.html" % entry_id)
            continue
        text = read(target)
        fields = guide_fields.get(entry_id, {})
        if 'data-static="1"' not in text:
            problems.append("guide %s is not marked as prerendered" % entry_id)
        problems += missing_from_page(
            "guide %s" % entry_id, page_values(fields, {}, "guide"), text
        )

    # the hub pages describe the list they show, and home says what the site is
    for name, count in (("builds.html", len(builds)), ("guides.html", len(guides)), ("chronicles.html", len(chronicles))):
        blocks = json_ld_scripts(read(out / name))
        lists = [block for block in blocks if block.get("@type") == "ItemList"]
        if len(lists) != 1:
            problems.append("%s should carry one ItemList, found %d" % (name, len(lists)))
        elif lists[0].get("numberOfItems") != count:
            problems.append("%s ItemList lists %r items, not %d" % (name, lists[0].get("numberOfItems"), count))
    if not any(block.get("@type") == "WebSite" for block in json_ld_scripts(read(out / "index.html"))):
        problems.append("index.html should carry the WebSite entity")

    # the sitemap: no query strings, no priority, and honest lastmod dates
    sitemap = read(out / "sitemap.xml")
    pairs = re.findall(r"<loc>([^<]+)</loc>\s*<lastmod>([^<]+)</lastmod>", sitemap)
    if "<priority>" in sitemap:
        problems.append("sitemap.xml still writes a priority")
    locs = [loc for loc, _ in pairs]
    if any("?" in loc for loc in locs):
        problems.append("sitemap.xml lists a query-string URL")
    if len(locs) != len(set(locs)):
        problems.append("sitemap.xml repeats a URL")
    dates_by_loc = dict(pairs)
    for path, lastmod in sitemap_urls:
        loc = origin + path
        if loc not in dates_by_loc:
            problems.append("sitemap.xml is missing %s" % path)
        elif dates_by_loc[loc] != lastmod:
            problems.append("sitemap.xml lastmod for %s is %s, not %s" % (path, dates_by_loc[loc], lastmod))
    if len(locs) != len(sitemap_urls):
        problems.append("sitemap.xml has %d urls, not %d" % (len(locs), len(sitemap_urls)))
    # a noindex page has no business in the sitemap
    for loc in locs:
        target = out / local_target(loc[len(origin):])
        if not target.exists():
            continue
        if re.search(r'<meta name="robots" content="[^"]*noindex', read(target)):
            problems.append("sitemap.xml lists %s, which is noindex" % loc[len(origin):])

    # the search index lists every page a reader can search for, and no page
    # that should not be indexed: the box in the header reads this one file
    index_file = out / "search-index.json"
    if not index_file.exists():
        problems.append("search-index.json is missing")
    else:
        try:
            index = json.loads(read(index_file))
        except ValueError as exc:
            index = {}
            problems.append("search-index.json does not parse (%s)" % exc)
        rows = index.get("pages") or []
        if index.get("count") != len(rows):
            problems.append("search-index.json says %r entries, not %d" % (index.get("count"), len(rows)))
        urls = [row.get("url", "") for row in rows]
        if len(urls) != len(set(urls)):
            problems.append("search-index.json repeats a page")
        expected = {"/"}
        expected |= {PAGE_URLS[page] for page in PAGE_FILES if page not in UNINDEXED_PAGES}
        expected |= {"/build/" + entry_id for entry_id in builds}
        expected |= {"/guide/" + entry_id for entry_id in guides}
        expected |= {"/chronicle/" + entry_id for entry_id in chronicles}
        page_urls = {row.get("url", "") for row in rows if not row.get("kind")}
        for url in sorted(page_urls - expected):
            problems.append("search-index.json lists %r, which is not a page" % url)
        for url in sorted(expected - page_urls):
            problems.append("search-index.json is missing %s" % url)
        # an item or runeword row points at the page that shows the name, with
        # ?q= filled in, so the page it reaches is the page it has to name
        named = {"item": "/items", "runeword": "/metrics"}
        seen_kinds = {kind: 0 for kind in named}
        for row in rows:
            kind = row.get("kind")
            if not kind:
                continue
            if kind not in named:
                problems.append("search-index.json has an unknown row kind %r" % kind)
                continue
            seen_kinds[kind] += 1
            if (row.get("url") or "").split("?")[0] != named[kind]:
                problems.append(
                    "search-index.json sends the %s %r to %r, not %s"
                    % (kind, row.get("title", ""), row.get("url", ""), named[kind])
                )
        for kind, seen in seen_kinds.items():
            if not seen:
                problems.append("search-index.json has no %s rows" % kind)
        for row in rows:
            if not row.get("title") or not row.get("section"):
                problems.append("search-index.json has a row without a title or section: %r" % row.get("url"))
            if not (out / local_target(row.get("url", "/"))).exists():
                problems.append("search-index.json links missing %s" % row.get("url"))

    # llms.txt points at every page, and no page loads a third-party font
    llms = read(out / "llms.txt")
    for path in (
        "/builds",
        "/guides",
        "/chronicles",
        "/skill-tree",
        "/build-planner",
        "/plan",
        "/start",
        "/metrics",
        "/runes",
        "/grail",
        "/solo",
        "/warlock",
    ):
        if origin + path not in llms:
            problems.append("llms.txt does not mention %s" % path)
    for kind, ids in (("build", builds), ("guide", guides), ("chronicle", chronicles)):
        for entry_id in ids:
            if "%s/%s/%s" % (origin, kind, entry_id) not in llms:
                problems.append("llms.txt does not mention /%s/%s" % (kind, entry_id))
    for file in all_pages:
        if "fonts.googleapis.com" in read(file) or "fonts.gstatic.com" in read(file):
            problems.append("%s still loads Google Fonts" % file.relative_to(out).as_posix())
    for css in (out / "assets/css").glob("*.css"):
        for url in re.findall(r'url\("?([^")]+\.woff2)"?\)', read(css)):
            if not (css.parent / url).resolve().exists():
                problems.append("css font missing: %s" % url)

    counts = counts or {}
    patch = patch or {}
    if counts:
        problems += count_problems(out, counts)
    problems += page_guard_problems(out, builds, guides, chronicles)
    problems += footer_problems(out, patch.get("version", ""))
    problems.extend(claim_problems(out, source_data, patch))

    return problems


def hash_assets(out: Path) -> list[tuple[str, str]]:
    """Rename CSS, JS, fonts and illustrations to names that carry a hash.

    A fingerprinted file never changes under one name, so _headers can keep it
    for a year. The HTML, JSON and share cards that name these files still
    revalidate on every visit. Share cards keep their fixed names: a crawler has
    to re-read a card when the page it belongs to is rewritten.
    """
    targets: list[Path] = []
    for folder in ("css", "js", "fonts", "img"):
        for path in sorted((out / "assets" / folder).rglob("*")):
            if not path.is_file():
                continue
            if path.relative_to(out).as_posix().startswith("assets/img/og/"):
                continue
            targets.append(path)

    renamed: list[tuple[str, str]] = []
    for path in targets:
        digest = hashlib.sha256(path.read_bytes()).hexdigest()[:10]
        hashed = path.with_name("%s.%s%s" % (path.stem, digest, path.suffix))
        path.rename(hashed)
        renamed.append(
            (
                path.relative_to(out / "assets").as_posix(),
                hashed.relative_to(out / "assets").as_posix(),
            )
        )
    if not renamed:
        return renamed

    for file in sorted(out.rglob("*")):
        if not file.is_file() or file.suffix not in {".html", ".css", ".js", ".json", ".txt", ".xml"}:
            continue
        text = read(file)
        updated = text
        for old, new in renamed:
            updated = updated.replace(old, new)
        if updated != text:
            file.write_text(updated, encoding="utf-8")
    return renamed


def write_class_data(
    out: Path,
    build_fields: dict[str, dict[str, str]],
    build_data: dict[str, dict],
    class_order: list[str],
) -> str:
    """A compact BUILDS slice for /classes, in the shape one build card expects.

    The table needs eight numbers per build, not the whole article, so the page
    gets this file instead of the 124 KB BUILDS block in data.js.
    """
    rows: list[str] = []
    for entry_id, fields in build_fields.items():
        data = build_data.get(entry_id, {})
        rows.append(
            "  { id: %s, name: %s, class: %s, power: %d, gearNeed: %d, onlineBy: %d, "
            "solo: { rating: %d, note: %s }, damage: %s }"
            % (
                json.dumps(entry_id),
                json.dumps(fields.get("name", entry_id)),
                json.dumps(fields.get("class", "")),
                int(fields.get("power") or 0),
                int(fields.get("gearNeed") or 0),
                int(fields.get("onlineBy") or 1),
                int(fields.get("solo") or 0),
                json.dumps(data.get("solo_note", "")),
                json.dumps(data.get("damage", [])),
            )
        )
    body = "/* Written by tools/deploy-prep.py for /classes. Edit data.js, not this file. */\n"
    body += "const CLASS_ORDER = %s;\n\n" % json.dumps(class_order)
    body += "const BUILDS = [\n%s\n];\n" % ",\n".join(rows)
    (out / "assets/js" / "data-classes.js").write_text(body, encoding="utf-8")
    return '<script src="/assets/js/data-classes.js"></script>'


def write_run_data(out: Path, build_fields: dict[str, dict[str, str]], build_data: dict[str, dict]) -> None:
    """The one file /run reads: five level bands per build, nothing else.

    The bands are the build's own `levels` rows, so the tracker cannot say
    something the build page does not already say.
    """
    tracks: list[str] = []
    for entry_id, fields in build_fields.items():
        bands = build_data.get(entry_id, {}).get("levels", [])
        rows = ",\n".join(
            "    { band: %s, skills: %s, stats: %s, gear: %s }"
            % (
                json.dumps(row.get("band", "")),
                json.dumps(row.get("skills", "")),
                json.dumps(row.get("stats", "")),
                json.dumps(row.get("gear", "")),
            )
            for row in bands
        )
        tracks.append(
            "  { id: %s, name: %s, class: %s, bands: [\n%s\n  ] }"
            % (
                json.dumps(entry_id),
                json.dumps(fields.get("name", entry_id)),
                json.dumps(fields.get("class", "")),
                rows,
            )
        )
    body = "/* Written by tools/deploy-prep.py for /run. Edit data.js, not this file. */\n"
    body += "const RUN_TRACKS = [\n%s\n];\n" % ",\n".join(tracks)
    (out / "assets/js" / "data-run.js").write_text(body, encoding="utf-8")


def content_problems(
    out: Path,
    builds: list[str],
    build_fields: dict[str, dict[str, str]],
    build_data: dict[str, dict],
    source_data: str,
) -> list[str]:
    """The farm path, page slice and run-time table checks.

    `farm` is new copy on every build page, so it gets the same treatment as a
    number: an area that is not in AREAS, a tier out of order, or a digit in the
    reason fails the build. A farm path is advice, never a drop rate.
    """
    problems: list[str] = []
    areas = {row["name"] for row in area_rows(source_data)}
    for entry_id in builds:
        farm = build_data.get(entry_id, {}).get("farm") or []
        if [row.get("tier") for row in farm] != ["starter", "mid", "endgame"]:
            problems.append(
                "%s has no farm path of three tiers (starter, mid, endgame)" % entry_id
            )
            continue
        text = visible_text(read(out / "build" / (entry_id + ".html")))
        for row in farm:
            if row["area"] not in areas:
                problems.append("%s farms %r, which is not in AREAS" % (entry_id, row["area"]))
            if re.search(r"\d|%", row["why"]):
                problems.append(
                    "%s farm row for %s states a number; a farm path carries no odds"
                    % (entry_id, row["area"])
                )
            if row["area"] not in text:
                problems.append(
                    "build page %s does not show its %s farm area %r"
                    % (entry_id, row["tier"], row["area"])
                )
    for page, stem in (("classes.html", "data-classes"), ("run.html", "data-run")):
        if stem not in read(out / page):
            problems.append("%s does not load %s.js" % (page, stem))
    app_js = "".join(read(path) for path in sorted((out / "assets/js").glob("app*.js")))
    for bad, what in (
        ('<div class="table-wrap">', "a .table-wrap with no tab stop"),
        ('class="bp-table">', "a breakpoint table with no tab stop"),
    ):
        if bad in app_js:
            problems.append("app.js draws %s" % what)
    # a scroll box a keyboard user can land on has to show the focus ring, and
    # the ring is drawn inside it because `contain: paint` clips the outside
    styles = read(ROOT / "assets/css/styles.css")
    for needle, what in (
        (".table-wrap:focus-visible", "a visible focus ring on .table-wrap"),
        ("outline-offset: -2px", "the focus ring drawn inside the scroll box"),
    ):
        if needle not in styles:
            problems.append("styles.css no longer has %s" % what)
    return problems


def page_date_problems(
    build_fields: dict[str, dict[str, str]],
    guide_fields: dict[str, dict[str, str]],
) -> list[str]:
    """A page re-checked after its own `updated` date has to say so.

    A guard row carries the day its fact was last checked. When that day is
    later than the page's `updated`, the page shows a verified number under an
    older date, so the entry's date moves to the day the fact was checked.
    """
    problems: list[str] = []
    newest: dict[str, str] = {}
    for rel, _needle, _claim, checked in CLAIM_PRESENT + CLAIM_ABSENT:
        if "/" not in rel:
            continue
        newest[rel] = max(newest.get(rel, ""), checked)
    for rel, checked in sorted(newest.items()):
        kind, name = rel.split("/", 1)
        fields = {"build": build_fields, "guide": guide_fields}.get(kind, {}).get(
            name[: -len(".html")]
        )
        if not fields:
            continue
        updated = fields.get("updated", "")
        if updated and checked > updated:
            problems.append(
                "%s was checked on %s, after its updated date %s — set that entry's updated date to %s"
                % (rel, checked, updated, checked)
            )
    return problems


def build_stamp() -> str:
    """The commit and time this folder was written, so a live page says what is live."""
    sha = (os.environ.get("WORKERS_CI_COMMIT_SHA") or os.environ.get("GITHUB_SHA") or "").strip()
    if not sha:
        try:
            sha = subprocess.check_output(
                ["git", "rev-parse", "--short", "HEAD"],
                cwd=ROOT,
                text=True,
                stderr=subprocess.DEVNULL,
            ).strip()
        except (OSError, subprocess.CalledProcessError):
            sha = ""
    return "%s %s" % (sha[:7] or "unversioned", datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ"))


def stamp_pages(out: Path, stamp: str) -> int:
    """Write the stamp into every page's head, so one curl says which build is live."""
    tag = '<meta name="build" content="%s">\n' % html.escape(stamp)
    written = 0
    for page in sorted(out.rglob("*.html")):
        text = page.read_text(encoding="utf-8")
        if "</head>" in text and 'name="build"' not in text:
            page.write_text(text.replace("</head>", tag + "</head>", 1), encoding="utf-8")
            written += 1
    return written


def main() -> int:
    parser = argparse.ArgumentParser(description="Build the Cloudflare folder for Meta Moo.")
    parser.add_argument("--origin", required=True, help="site origin, e.g. https://metamoo.solorpgdungeon.com")
    parser.add_argument("--out", default="dist", help="output folder (default: dist)")
    parser.add_argument(
        "--max-age-days",
        type=int,
        default=365,
        help="fail when a page was last checked longer ago than this (default: 365)",
    )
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
    SUNDER_RULE_TEXT[0] = sunder_rule(source_data)
    PATCH.update(patch_info(source_data))
    if not PATCH.get("version") or not PATCH.get("released"):
        print("error: data.js has no LIVE_PATCH with a version and a released date", file=sys.stderr)
        return 2
    ORIGIN[0] = origin
    builds = section_ids(source_data, "BUILDS", ["GUIDES"])
    guides = section_ids(source_data, "GUIDES", ["RUNEWORDS"])
    chronicles = section_ids(source_data, "CHRONICLES", ["CLASS_STARTERS"])
    build_fields = section_fields(source_data, "BUILDS", ["GUIDES"])
    guide_fields = section_fields(source_data, "GUIDES", ["RUNEWORDS"])
    chronicle_fields = section_fields(source_data, "CHRONICLES", ["CLASS_STARTERS"])
    build_data = build_rows(source_data)
    chronicle_data = chronicle_rows(source_data)
    if len(builds) < 5 or len(guides) < 5 or len(chronicles) < 1:
        print("error: could not read the data.js ids (builds=%d guides=%d chronicles=%d)" % (len(builds), len(guides), len(chronicles)), file=sys.stderr)
        return 2

    counts = {
        "builds": len(builds),
        "guides": len(guides),
        "chronicles": len(chronicles),
        "runewords": len(re.findall(r"^  \{ name:", const_block(source_data, "RUNEWORDS"), re.M)),
    }
    tokens = {
        "BUILDS": str(counts["builds"]),
        "BUILDS_WORD": number_word(counts["builds"]),
        "GUIDES": str(counts["guides"]),
        "GUIDES_WORD": number_word(counts["guides"]),
        "CHRONICLES": str(counts["chronicles"]),
        "CHRONICLES_WORD": number_word(counts["chronicles"]),
        "RUNEWORDS": str(counts["runewords"]),
        "PATCH": PATCH["version"],
    }

    if args.og_cards:
        return write_og_cards(origin, builds, build_fields, guides, guide_fields, chronicles, chronicle_fields)

    for dirname in ASSET_DIRS:
        shutil.copytree(ROOT / dirname, out / dirname)

    for js_name in ("data.js", "app.js", "classes.js", "run.js"):
        target = out / "assets/js" / js_name
        target.write_text(rewrite_js(read(target)), encoding="utf-8")

    # Related pages come from links the content already contains, so nothing
    # here has to be maintained by hand.
    guides_by_build: dict[str, list[str]] = {entry_id: [] for entry_id in builds}
    for guide_id in guides:
        body = guide_fields.get(guide_id, {}).get("body", "")
        for mention in re.findall(r"build\.html\?b=([A-Za-z0-9_-]+)", body):
            if mention in guides_by_build and guide_id not in guides_by_build[mention]:
                guides_by_build[mention].append(guide_id)
    builds_by_class: dict[str, list[str]] = {}
    for entry_id in builds:
        builds_by_class.setdefault(build_fields.get(entry_id, {}).get("class", ""), []).append(entry_id)
    runs_by_build = {
        chronicle_fields[entry_id].get("build", ""): entry_id
        for entry_id in chronicles
        if chronicle_fields[entry_id].get("build")
    }

    def build_related(entry_id: str) -> list[tuple[str, str, str]]:
        rows = [
            (
                "/guide/" + guide_id,
                guide_fields.get(guide_id, {}).get("title", guide_id),
                guide_fields.get(guide_id, {}).get("category", "Guide"),
            )
            for guide_id in guides_by_build.get(entry_id, [])[:3]
        ]
        cls = build_fields.get(entry_id, {}).get("class", "")
        rows += [
            ("/build/" + other, build_fields.get(other, {}).get("name", other), "Same class")
            for other in builds_by_class.get(cls, [])
            if other != entry_id
        ]
        return rows[:6]

    def guide_related(entry_id: str) -> list[tuple[str, str, str]]:
        rows: list[tuple[str, str, str]] = []
        seen: set[str] = set()
        body = guide_fields.get(entry_id, {}).get("body", "")
        for mention in re.findall(r"build\.html\?b=([A-Za-z0-9_-]+)", body):
            if mention in build_fields and mention not in seen:
                seen.add(mention)
                rows.append(("/build/" + mention, build_fields[mention].get("name", mention), "Build"))
        category = guide_fields.get(entry_id, {}).get("category", "")
        rows += [
            ("/guide/" + other, guide_fields.get(other, {}).get("title", other), category)
            for other in guides
            if other != entry_id and guide_fields.get(other, {}).get("category") == category
        ]
        return rows[:6]

    def chronicle_related(entry_id: str) -> list[tuple[str, str, str]]:
        return [
            (
                "/chronicle/" + other,
                chronicle_fields.get(other, {}).get("title", other),
                "%s \u00b7 %s"
                % (
                    chronicle_fields.get(other, {}).get("character", ""),
                    chronicle_fields.get(other, {}).get("className", ""),
                ),
            )
            for other in chronicles
            if other != entry_id
        ]

    catalog = {
        "/builds": [
            ("/build/" + entry_id, build_fields.get(entry_id, {}).get("name", entry_id)) for entry_id in builds
        ],
        "/guides": [
            ("/guide/" + entry_id, guide_fields.get(entry_id, {}).get("title", entry_id)) for entry_id in guides
        ],
        "/chronicles": [
            ("/chronicle/" + entry_id, chronicle_fields.get(entry_id, {}).get("title", entry_id))
            for entry_id in chronicles
        ],
    }

    class_order = class_names(source_data)
    prompts = chronicle_prompts(source_data)
    for page in PAGE_FILES:
        text = read(ROOT / page)
        if page in UNINDEXED_PAGES:
            text = text.replace("</head>", '<meta name="robots" content="noindex">\n</head>', 1)
        text = rewrite_page(text, page, origin, catalog)
        text = prerender_hub(
            page,
            text,
            builds,
            build_fields,
            build_data,
            guides,
            guide_fields,
            chronicles,
            chronicle_fields,
            chronicle_data,
            class_order,
            prompts,
            source_data,
        )
        text = apply_tokens(text, tokens)
        text = stamp_patch(text, PATCH["version"])
        # One place for the two pages that are not in the old footer yet.
        text = text.replace(
            '<a href="/runes">Rune checker</a>',
            '<a href="/solo">Playing alone</a>\n          <a href="/runes">Rune checker</a>\n          <a href="/classes">Class table</a>\n          <a href="/run">Run tracker</a>\n          <a href="/grail">Holy Grail tracker</a>\n          <a href="/season">Your first week</a>\n          <a href="/route">Next run</a>\n          <a href="/updates">Site updates</a>',
            1,
        )
        if ISSUES_URL not in text:
            page_title = head_of(text)[0]
            text = text.replace(
                "<p>Tables reflect",
                report_line(origin, PAGE_URLS[page], page_title, PATCH["version"]) + "\n      <p>Tables reflect",
                1,
            )
        if page in PAGE_DATA:
            tag = write_page_data(out, source_data, page)
            text = re.sub(
                r'<script src="/?assets/js/data\.js"></script>',
                lambda m: tag,
                text,
                count=1,
            )
        elif page == "classes.html":
            text = re.sub(
                r'<script src="/?assets/js/data\.js"></script>',
                lambda m: write_class_data(out, build_fields, build_data, class_order),
                text,
                count=1,
            )
        elif page == "run.html":
            write_run_data(out, build_fields, build_data)
        (out / page).write_text(text, encoding="utf-8")

    # One real page per build, guide and chronicle, with its own head and page.
    titles: dict[str, str] = {}
    for kind, ids, fields, rows, shell_file, related in (
        ("build", builds, build_fields, build_data, "build.html", build_related),
        ("guide", guides, guide_fields, {}, "guide.html", guide_related),
        ("chronicle", chronicles, chronicle_fields, chronicle_data, "chronicle.html", chronicle_related),
    ):
        folder = out / kind
        folder.mkdir(parents=True, exist_ok=True)
        shell = read(ROOT / shell_file)
        for entry_id in ids:
            run = None
            if kind == "build" and runs_by_build.get(entry_id):
                run_id = runs_by_build[entry_id]
                run = dict(chronicle_fields.get(run_id, {}), id=run_id)
            page, meta = detail_page(
                shell,
                kind,
                entry_id,
                fields.get(entry_id, {}),
                rows.get(entry_id, {}),
                origin,
                related(entry_id),
                run,
            )
            # A guide's tables come straight from data.js, so they get the tab
            # stop here rather than in the body copy.
            (folder / (entry_id + ".html")).write_text(
                focusable_tables(page), encoding="utf-8"
            )
            titles[meta["path"]] = meta["title"]

    not_found = read(ROOT / "404.html")
    not_found = not_found.replace(
        "</head>",
        '<meta name="robots" content="noindex">\n<meta name="theme-color" content="' + THEME_COLOR + '">\n</head>',
        1,
    )
    # Workers serves this file for any unmatched path, so its links have to be
    # root-relative: a relative assets/ URL would resolve under /deep/path/.
    not_found = focusable_tables(ATTR_RE.sub(rewrite_attr, not_found))
    (out / "404.html").write_text(not_found, encoding="utf-8")

    site_updated = max(
        [build_fields.get(entry_id, {}).get("updated", "") for entry_id in builds]
        + [guide_fields.get(entry_id, {}).get("updated", "") for entry_id in guides]
        + [chronicle_fields.get(entry_id, {}).get("updated", "") for entry_id in chronicles]
    )
    sitemap_urls: list[tuple[str, str]] = [("/", site_updated)]
    for page in PAGE_FILES:
        if page == "index.html" or page in UNINDEXED_PAGES:
            continue
        sitemap_urls.append((PAGE_URLS[page], site_updated))
    sitemap_urls += [
        ("/build/" + entry_id, build_fields.get(entry_id, {}).get("updated", site_updated)) for entry_id in builds
    ]
    sitemap_urls += [
        ("/guide/" + entry_id, guide_fields.get(entry_id, {}).get("updated", site_updated)) for entry_id in guides
    ]
    sitemap_urls += [
        ("/chronicle/" + entry_id, chronicle_fields.get(entry_id, {}).get("updated", site_updated))
        for entry_id in chronicles
    ]
    (out / "sitemap.xml").write_text(build_sitemap(origin, sitemap_urls), encoding="utf-8")
    (out / "robots.txt").write_text(build_robots(origin), encoding="utf-8")
    (out / "llms.txt").write_text(
        build_llms(origin, builds, build_fields, guides, guide_fields, chronicles, chronicle_fields),
        encoding="utf-8",
    )
    shutil.copyfile(ROOT / "_headers", out / "_headers")

    static_pages = [page_entry(page, out) for page in PAGE_FILES if page not in UNINDEXED_PAGES]
    item_rows = item_search_rows()
    runeword_rows = runeword_search_rows(source_data)
    row_notes: list[str] = []
    if len(runeword_rows) != counts["runewords"]:
        row_notes.append(
            "the search index read %d runewords, but data.js lists %d"
            % (len(runeword_rows), counts["runewords"])
        )
    if not item_rows:
        row_notes.append("the search index read no items from assets/js/items-data.js")
    (out / "search-index.json").write_text(
        build_search_index(
            builds,
            build_fields,
            build_data,
            guides,
            guide_fields,
            chronicles,
            chronicle_fields,
            static_pages,
            item_rows,
            runeword_rows,
        ),
        encoding="utf-8",
    )

    (out / "claims-review.txt").write_text(claims_review(PATCH), encoding="utf-8")

    hashed = hash_assets(out)
    problems = check(
        out,
        origin,
        builds,
        guides,
        chronicles,
        titles,
        guide_fields,
        build_fields=build_fields,
        chronicle_fields=chronicle_fields,
        build_data=build_data,
        chronicle_data=chronicle_data,
        sitemap_urls=sitemap_urls,
        source_data=source_data,
        max_age_days=args.max_age_days,
        counts=counts,
        patch=PATCH,
    )
    problems += content_problems(out, builds, build_fields, build_data, source_data)
    problems += page_date_problems(build_fields, guide_fields)
    problems += row_notes
    size = sum(f.stat().st_size for f in out.rglob("*") if f.is_file())
    print("origin:   %s" % origin)
    print("output:   %s" % out)
    print("pages:    %d html files" % len(list(out.rglob("*.html"))))
    print("data:     %d builds, %d guides, %d chronicles" % (len(builds), len(guides), len(chronicles)))
    print("cards:    %d share cards, %dx%d" % (len(builds) + len(guides) + len(chronicles), CARD_W, CARD_H))
    print(
        "search:   %d entries"
        % (len(static_pages) + len(builds) + len(guides) + len(chronicles) + len(item_rows) + len(runeword_rows))
    )
    print(
        "detail:   %d build pages, %d guide pages, %d chronicle pages"
        % (len(builds), len(guides), len(chronicles))
    )
    print("size:     %.1f MiB" % (size / 1048576))
    print("assets:   %d files renamed to a content hash" % len(hashed))
    if problems:
        print("\nFAILED checks (%d):" % len(problems), file=sys.stderr)
        for problem in problems:
            print("  - %s" % problem, file=sys.stderr)
        return 1
    stamp = build_stamp()
    stamp_pages(out, stamp)
    print('build:    %s (in every page as <meta name="build">)' % stamp)
    print(
        "checks:   links, ids, metadata, structured data, sitemap, search index, a breakpoint row, a "
        "build link and a sunder charm for every class, every data.js value on its own page, and every guarded fact still says what its source says pass"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
