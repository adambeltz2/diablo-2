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
  path name, canonical, `og:image` or share card fails to resolve. Fix the source
  and rebuild; never hand-edit `dist/`.
- `wrangler.jsonc` serves `dist/` as Workers static assets with no Worker
  script: `npx wrangler deploy`. Workers Builds runs the build command above and
  then that deploy command on every push to `main`, so `dist/` is never
  committed. `_headers` and `404.html` are part of the output.
- Every build and guide gets its own page in the output — `/build/<id>`,
  `/guide/<id>` — with its own title, description, canonical, Open Graph tags and
  a no-JavaScript summary, all generated from `data.js`. A guide's whole article
  is in the file as well: `body` is already finished HTML, so the build lifts it
  into the page verbatim. Build pages carry name, class, summary and overview;
  their skill plan, gear tiers and breakpoints still render in the browser.
  `app.js` reads the id from the path and falls back to `?b=` / `?g=` for old
  links. Adding a build or guide needs no new HTML file; the page exists on the
  next build. The old
  `build.html` / `guide.html` shells stay as fallbacks and are `noindex`.
- Each of those pages points `og:image` (and `twitter:image`) at its own composed
  1200×630 card — `assets/img/og/build-<id>.jpg` / `guide-<id>.jpg` — with the
  illustration on the right and the name, summary and gear/power/read-time line on
  the left, in Cinzel gold on the site's charcoal. The cards are committed art: the
  deploy build never draws them, it only checks that each exists, is 1200×630, and
  is claimed by exactly one page. Adding or renaming a build or guide, or rewriting
  its summary, means redrawing the cards:

  ```bash
  pip install pillow   # once
  python3 tools/deploy-prep.py --origin https://<subdomain>.solorpgdungeon.com --og-cards
  ```

  That downloads the two OFL fonts once into `.cache/og-fonts/` (gitignored), draws
  every card, deletes cards whose build or guide no longer exists, and reports the
  total size. It is the only step that needs Pillow or a network connection.
- Every indexable page carries JSON-LD: a `BreadcrumbList` built from `PAGE_TRAILS`
  (home → section → the page itself) and, on every guide, an `Article` with the
  guide's headline, summary, share card, category and publisher. The check fails if
  a page loses its breadcrumb, if an item does not resolve or the trail does not end
  on the page, or if a guide's `Article` disagrees with its head tags. Adding a
  static page means adding it to `PAGE_FILES` **and** `PAGE_TRAILS`. `404.html` and
  the `build.html` / `guide.html` shells carry none; the `Article` has no
  `datePublished` because nothing in `data.js` dates a guide.

## Content lives in `assets/js/data.js`

All copy and data are top-level `const` declarations in `assets/js/data.js`. The
`.html` files are shells with `data-page="start"`-style attributes; `app.js`
dispatches on that attribute and renders the page body.

- `BUILDS`, `GUIDES`, `CHRONICLES` are arrays of 4-space-indented objects: the
  `id:` line sits at four spaces, values are double-quoted. Match the
  surrounding shape exactly.
- A build object carries `id`, `name`, `class`, `archetype`, `damage[]`,
  `power`, `gearNeed`, `onlineBy`, `solo{}`, `summary`, `overview`, `skills[]`,
  `gear{starter,mid,endgame}`, `stats{}`, `breakpoints[]`, `playstyle[]`,
  `pros[]`, `cons[]`, `tips[]`.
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
  slots), `avoid` (4). `primaryBuild: ""` is valid and hides the build button —
  use it when that path has no finished build page.
- Reference data: `FCR_TABLES`, `FHR_TABLES`, `RUNEWORDS`, `RUNE_UPGRADES`,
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
