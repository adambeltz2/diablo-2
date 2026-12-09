# Meta Moo

Unofficial fan reference for Diablo II: Resurrected, written for solo self-found
play: builds with minimal/medium/high gear, guides, breakpoint tables, a skill
tree and stat planner, and per-class "So you want to be a…" starting paths.

Static site — plain HTML, one stylesheet, three scripts. No build step, no
dependencies, no package manager. Edit a file and reload.

Repo: `github.com/adambeltz2/diablo-2`, branch `main`. Deploy target: Cloudflare
Workers static assets on `metamoo.solorpgdungeon.com`, configured by
`wrangler.jsonc` and deployed automatically by Workers Builds on every push to
`main`. `DEPLOY.md` is the full runbook.

## Preview locally

```bash
python3 -m http.server 3000 --bind 0.0.0.0
# http://localhost:3000/
```

Serve from the repo root. The source tree links `.html` files on purpose; Workers
serves extensionless URLs (`auto-trailing-slash`) and redirects `.html` to them,
so the links are rewritten during the deploy build, not in the source. Build and
guide links keep their `build.html?b=<id>` / `guide.html?g=<id>` form here and
become `/build/<id>` / `/guide/<id>` in the output.

## Build the deploy folder

```bash
python3 tools/deploy-prep.py --origin https://<subdomain>.solorpgdungeon.com
```

- `--origin` is required: the real host, `https://` only, no path, no trailing
  slash. It is stamped into canonical tags, Open Graph tags, `sitemap.xml` and
  `robots.txt`. The hostname is deliberately not committed, so every build
  passes it.
- Output goes to `dist/` (`--out` to change it), which is disposable and
  gitignored. Nothing writes to the source tree except `--og-cards`, which only
  touches `assets/img/og/`.
- The script exits non-zero if a link, image, build/guide/chronicle id, class
  path name, canonical, `og:image` or share card fails to resolve. It also
  checks every value an entry holds against the page built for it, so a field a
  page builder drops — or a page that went stale against an edited entry — fails
  too, that every class in `CLASS_ORDER` has a row in `FCR_TABLES`,
  `FHR_TABLES` and `IAS_TABLES`, because the metrics page and the build copy
  quote them, that every `AREAS` entry states its Hell monster level, and that
  every class path links only builds of its own class, every build page is
  linked from a path, a chronicle or a guide, and the search index lists exactly
  the pages the sitemap lists. Every build also names one sunder charm, and the
  build fails if that charm is not in `SUNDERS` or does not break a damage type
  the build deals. Fix the source and rebuild; never hand-edit `dist/`.
- `wrangler.jsonc` serves `dist/` as Workers static assets with no Worker
  script: `npx wrangler deploy`. Workers Builds runs the build command above and
  then that deploy command on every push to `main`, so `dist/` is never
  committed. `_headers` and `404.html` are part of the output.
- Every build, guide and chronicle gets its own page in the output —
  `/build/<id>`, `/guide/<id>`, `/chronicle/<id>` — with its own title,
  description, canonical, Open Graph tags and full content, all generated from
  `data.js`. Guides carry their whole article (`body` is already finished HTML);
  builds carry the skill table, gear tiers, playstyle, strengths, weaknesses,
  stat plan, breakpoints, the sunder charm and field notes; chronicles carry the sheet, every
  chapter and the closing. Each of those pages is marked `data-static="1"`, so
  `app.js` stands down and the browser does not re-render what is already in the
  file. `app.js` still reads the id from the path and falls back to `?b=` / `?g=`
  / `?id=` for old links. Adding an entry needs no new HTML file; the page exists
  on the next build. The old `build.html` / `guide.html` / `chronicle.html`
  shells stay as fallbacks: no canonical, `noindex`, out of the sitemap.
  `plan.html` is `noindex` too, for a different reason — `app.js` builds the
  document from the saved plan, so with JavaScript off it holds an empty
  article — but it keeps its canonical, because it has one URL of its own.
- Each of those pages points `og:image` (and `twitter:image`) at its own composed
  1200×630 card — `assets/img/og/build-<id>.jpg`, `guide-<id>.jpg`,
  `chronicle-<id>.jpg` — with the illustration on the right and the name, summary
  and gear/power/read-time (or character/era) line on the left, in Cinzel gold on
  the site's charcoal. The cards are committed art: the
  deploy build never draws them, it only checks that each exists, is 1200×630, and
  is claimed by exactly one page. Adding or renaming a build or guide, or rewriting
  its summary, means redrawing the cards:

  ```bash
  pip install pillow   # once
  python3 tools/deploy-prep.py --origin https://<subdomain>.solorpgdungeon.com --og-cards
  ```

  That downloads the two OFL fonts once into `.cache/og-fonts/` (gitignored), draws
  every card, deletes cards whose entry no longer exists, and reports the total
  size. It is the only step that needs Pillow or a network connection, and it is
  never part of a deploy.
- Every indexable page carries JSON-LD: a `BreadcrumbList` built from `PAGE_TRAILS`
  (home → section → the page itself); an `Article` on every guide and chronicle with
  its headline, summary, share card, section, `datePublished` / `dateModified` and
  the game it is `about`; an `ItemList` on `/builds`, `/guides` and `/chronicles`
  with the count those pages actually list; and a `WebSite` entity on the home page.
  The check fails if a page loses its breadcrumb, if an item does not resolve or the
  trail does not end on the page, if an `Article` disagrees with its head tags or has
  no dates, if a hub `ItemList` has the wrong count, or if home loses its `WebSite`.
  Adding a static page means adding it to `PAGE_FILES` **and** `PAGE_TRAILS`,
  unless it belongs in `UNINDEXED_PAGES` (the fallback shells and `/plan`).
  `404.html`, the three fallback shells and `/plan` carry none.
- `sitemap.xml` and `llms.txt` are written from the same data. Each `<url>` takes
  the entry's own `updated` date as `lastmod` — never the build date — and there is
  no `<priority>`. `llms.txt` is a plain-text map of every page for assistants and
  crawlers that read one; the build checks that every entry is in it. `/plan` is
  the one page in `llms.txt` and not in `sitemap.xml`: it is `noindex`, and the
  build fails if a noindex page is listed.
- `search-index.json` is the file the box in the header searches: one row per
  page the sitemap lists (`url`, `title`, `section`, `text`), no `/plan` and no
  fallback shell. `app.js` fetches it the first time the box opens; a source
  checkout that was never built has no such file and the box says so. The build
  fails if a row is missing, repeated, has no title, or points at no page.
- Fonts are self-hosted: two variable woff2 files in `assets/fonts/`, declared in
  `@font-face` rules at the top of `styles.css` and preloaded in every page head.
  Do not add a Google Fonts link back — the build fails if a page loads one.

## Content lives in `assets/js/data.js`

All copy and data are top-level `const` declarations in `assets/js/data.js`. The
`.html` files are shells with `data-page="start"`-style attributes; `app.js`
dispatches on that attribute and renders the page body.

- `BUILDS`, `GUIDES`, `CHRONICLES` are arrays of 4-space-indented objects: the
  `id:` line sits at four spaces, values are double-quoted. Match the
  surrounding shape exactly.
- Every entry carries `updated: "YYYY-MM-DD"`, and guides and chronicles also carry
  `published`. These are real content dates: they feed the guide's "Updated" line,
  the `Article`'s `datePublished` / `dateModified` and the sitemap's `lastmod`. Bump
  `updated` when you change an entry. The build fails on a missing, malformed or
  future date, and it must never be the build date.
- A build object carries `id`, `name`, `class`, `archetype`, `damage[]`,
  `power`, `gearNeed`, `onlineBy`, `solo{}`, `summary`, `overview`, `skills[]`,
  `gear{starter,mid,endgame}`, `stats{}`, `breakpoints[]`, `sunder{charm,why}`,
  `playstyle[]`, `pros[]`, `cons[]`, `tips[]`. The `charm` must be one of
  `SUNDERS` and must break one of the build's `damage` types; it shows in its own
  panel on the build page.
- A guide's `body` is a backtick template literal of finished HTML, indented six
  spaces and closed by a line with four spaces and a backtick. The build copies it
  into `/guide/<id>` unchanged and rewrites its links like any other, so links
  inside a body are written `build.html?b=<id>` here and become `/build/<id>` in
  the output. Never put a backtick inside a body.
- Ids are cross-referenced (`chronicle.build`, `CLASS_STARTERS[…].archetypes[].buildId`,
  `primaryBuild`, guide bodies) and validated at build time. Renaming an id
  means grepping for it.
- `CLASS_STARTERS` is the class onboarding path: one entry per class in
  `CLASS_ORDER`, alphabetical, each with `archetypes` (3), `focus` (6),
  `levels` (6 bands: take / skip / why), `opening` (10 points), `gear` (8
  slots), `avoid` (4). `buildId: ""` and `primaryBuild: ""` are valid — the
  card then says there is no build page yet and points at the skill-tree builder
  — so use them when that path has no finished build page.
- Reference data: `FCR_TABLES`, `FHR_TABLES`, `IAS_TABLES`, `RUNEWORDS`, `RUNE_UPGRADES`,
  `RUNE_FARMING`, `SUNDERS`, `AREAS`. The skill tree and planner read
  `SKILL_TREES`, `SKILL_SLOTS` and `CLASS_STATS`.
- Class names are the eight in `CLASS_ORDER`; art is
  `assets/img/classes/<class lowercase>.jpg`. Images are original
  illustrations, not Blizzard assets, and the cards rely on their `width` and
  `height` attributes.

Planner state is stored in `localStorage` under `hcodex.*`. The site was renamed
after those keys shipped and they are what keep returning visitors' plans alive
— do not rename them.

Scope rules for content: D2R only (never classic Diablo II or mods), solo
self-found advice, no ladder-only gear assumed unless stated, and runeword
suggestions must say where the runes come from.
