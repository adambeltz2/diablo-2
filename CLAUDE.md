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

## After a change: test, commit, push

A push to `main` deploys the live site. That is the normal end of a change, so a
finished change is not left sitting in the working tree.

- Test the change first: run the build above (and look at the page when it is a
  visible change). A green build plus a look at the page is enough.
- Then commit and push to `main`. Do not ask for approval for a normal change:
  text, data, styles, a new guide or build, a new page, a small fix.
- Never push a failing build. Fix the cause first.
- One commit per change. The message says why, not only what.
- If a push is rejected, fetch and merge (`cloud_git` pull), then push again.
  Never force push and never rewrite history.

Ask first, and do not push, when the change is hard to undo or changes who can
reach the site: deleting content, branches or the repository; changing DNS,
the domain, Cloudflare settings or secrets; anything that spends money; a
history rewrite; a change to the deploy pipeline itself.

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
  the build deals. A build that no charm can help — traps and pets are minions —
  says `charm: "None"` (`NO_SUNDER`) and explains in its `why`; naming a charm
  that does nothing for the build is the failure this check exists to stop. That
  build also carries `damageFrom: "minions"`, which is what tells the check the
  damage is not the character's own: a minion build cannot name a charm, and a
  build that says `"None"` must carry the field. The rule sentence itself is
  `SUNDER_RULE` in `data.js`: every build page prints it in its sunder panel, the
  sunders guide must quote it word for word, and a build's `why` explains the
  build instead of restating the rule in its own words.
  Fix the source and rebuild; never hand-edit `dist/`.
- `wrangler.jsonc` serves `dist/` as Workers static assets with no Worker
  script: `npx wrangler deploy`. Workers Builds runs the build command above and
  then that deploy command on every push to `main`, so `dist/` is never
  committed. `_headers` and `404.html` are part of the output.
- Every build, guide and chronicle gets its own page in the output —
  `/build/<id>`, `/guide/<id>`, `/chronicle/<id>` — with its own title,
  description, canonical, Open Graph tags and full content, all generated from
  `data.js`. Guides carry their whole article (`body` is already finished HTML);
  builds carry the skill table, the level-by-level table, gear tiers, playstyle,
  strengths, weaknesses, stat plan, breakpoints, the sunder charm and field notes; chronicles carry the sheet, every
  chapter and the closing. Each of those pages is marked `data-static="1"`, so
  `app.js` stands down and the browser does not re-render what is already in the
  file. `app.js` still reads the id from the path and falls back to `?b=` / `?g=`
  / `?id=` for old links. Adding an entry needs no new HTML file; the page exists
  on the next build. The old `build.html` / `guide.html` / `chronicle.html`
  shells stay as fallbacks: no canonical, `noindex`, out of the sitemap.
- The home page is prerendered the same way: the three featured builds, the four
  latest guides and two chronicle cards are written into `index.html`, and the
  page loads no data file at all. `/runes`, `/start`, `/metrics` and
  `/skill-tree` are drawn by `app.js`, so the build writes only the consts each
  one uses into `assets/js/data-<page>.js` (`PAGE_DATA`) and points the page at
  it instead of the 410 KB `data.js`. The build fails if a sliced page loads the
  full file, if home loads any data, or if a file is missing.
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
  fallback shell. Then one row per item and one per runeword, marked
  `kind: "item"` or `kind: "runeword"`: the URL carries `?q=<name>` and lands on
  `/items` or `/metrics`, whose search box fills from it, so the box finds
  "Shako" and "Enigma" as well as a page. A `kind` row must point at the page its
  kind belongs to. `app.js` fetches the file the first time the box opens; a
  source checkout that was never built has no such file and the box says so. The
  build fails if a row is missing, repeated, has no title, or points at no page.
- Fonts are self-hosted: two variable woff2 files in `assets/fonts/`, declared in
  `@font-face` rules at the top of `styles.css` and preloaded in every page head.
  Do not add a Google Fonts link back — the build fails if a page loads one.
- Every page title stays under 60 characters, which is what a search result
  shows. Build titles read `<name> SSF Build (D2R)` and then the longest tail
  that still fits (`: Skills, Gear, Breakpoints`, `: Skills, Gear`, `: Skills`);
  guide and chronicle titles drop their brand suffix the same way. There is no
  `— Meta Moo` on a detail page. The build fails on a title over the limit, so a
  new entry with a long name drops its tail instead of being cut off.
- A prerendered page carries its whole article, so it does **not** load
  `assets/js/data.js`. That covers `/build/<id>`, `/guide/<id>`,
  `/chronicle/<id>` and the three hubs that list them (`/builds`, `/guides`,
  `/chronicles`). Only the pages `app.js` still draws from data (`/`, `/start`,
  `/metrics`, `/runes`, `/skill-tree`, the planner and `/plan`) load it. The
  build fails if a prerendered page loads it, because that is 400 KB a phone
  does not need.
- A prerendered hub keeps its filters. The cards carry `data-class`,
  `data-early`, `data-solo` and `data-hay`, and the filter bar is written into
  the page; `renderBuildsIndex` then shows and hides those cards instead of
  rebuilding them from `BUILDS`. The chronicles hub carries its scene prompts
  as a JSON block (`#chronicle-prompts`) for the same reason.
- The hub cards show a 16:9 crop at about 364 px wide, so `assets/img/classes/`
  holds a `<class>-card.webp` next to each 880x1184 portrait. The cards load the
  crop with `loading="lazy"`; the build page keeps the portrait. Redrawing a
  class illustration means redrawing both.
- Every wide table scrolls inside `.table-wrap`, which needs `tabindex="0"` or a keyboard user cannot reach it. A table with no wrapper becomes its own scroll box on a phone, so the build gives it the tab stop directly.   `focusable_tables` runs on static pages, build pages, guide pages, chronicle pages and `404.html`; the build fails when any table has neither its own tab stop nor a wrapper that has one. Guide bodies need no `tabindex` of their own — the build adds it. `.table-wrap:focus-visible` draws the ring just inside the box (`outline-offset: -2px`), because `contain: paint` clips anything outside it; the build fails if the rule goes. On `/items`, `items.js` shows a swipe hint while the table is wider than its box.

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
  `gear{starter,mid,endgame}`, `stats{}`, `breakpoints[]`,   `sunder{charm,why}` (plus `damageFrom: "minions"` on a build whose damage is its minions'),
  `playstyle[]`, `pros[]`, `cons[]`, `tips[]`, `levels[]`. The `charm` must be one of
  `SUNDERS` and must break one of the build's `damage` types, or be `"None"` when
  the build's damage is dealt by minions (traps, pets) that a charm cannot help; it
  shows in its own panel on the build page.
- `levels` is the level-by-level plan: exactly five rows, bands `1–11`, `12–23`,
  `24–41`, `42–74`, `75–99`, each with `band`, `skills`, `stats` and `gear`. It
  renders as the Level by level table after the skill plan and mirrors the
  build's own `skills` order, `stats.plan` and gear tiers — no new items or
  numbers. Each row is one line so the build parser can read it; the build fails
  on a missing band, a wrong band name or an empty cell.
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
- `UPDATES` is the dated change list behind `/updates`: `date`, `title`, `body`,
  `link`, `label`, newest first. Add an entry when a change has a reason a reader
  should know about.
- A `RUNEWORDS` row may carry `ladder: "only"` or `ladder: "off"`; the metrics
  table shows it as a tag. Use it only where a source states the rule, and keep
  `/guide/numbers#ladder-rules` in step. The build guards both.
- Reference data: `FCR_TABLES`, `FHR_TABLES`, `IAS_TABLES`, `RUNEWORDS`, `RUNE_UPGRADES`,
  `RUNE_FARMING`, `SUNDERS`, `AREAS`. Every `RUNEWORDS` row carries `bestFor`: a
  class from `CLASS_ORDER`, a build `name` from `BUILDS`, or one of the four
  labels the metrics page explains (`Any class`, `Any caster`, `Melee`,
  `Mercenary`). The build fails on anything else, so a new runeword needs one. A recipe tagged
  `Mercenary` must also be named in `/guide/mercenaries`, which holds every
  hireling version and the hireling recommended for each build. The skill tree and planner read
  `SKILL_TREES`, `SKILL_SLOTS` and `CLASS_STATS`.
- A `RUNEWORDS` row's `base` is `<n>-socket <type>`, with several types joined
  by ` or `. The rune checker splits it and adds the matching note from
  `BASE_TYPES` (`body armour` means chest armour only; a mace, hammer and club
  are three types), so a new base type needs a note there. The checker also
  draws its own rune marks from `RUNE_STROKES` in `app.js` — never game art.
- Skill synergies are not in `data.js`: `assets/js/synergies.js` holds them, and
  `tools/build-synergies.py` writes that file from the game's own `skills.txt`
  (the `EDmgSymPerCalc` / `ELenSymPerCalc` columns and their `Param` values).
  Run the script after a patch that changes skills; it stops if a skill name in
  `SKILL_TREES` has no row, so a renamed skill needs an entry in its `ALIASES`.
  Never type a synergy percentage by hand.
- The Holy Grail list on `/grail` is not in `data.js` either:
  `assets/js/grail-data.js` is written by `tools/build-grail.py` from the game
  tables in blizzhackers/d2data (`uniqueitems`, `setitems`, `runes` and the
  item bases, with display names from `allstrings-eng`). Uniques and set items
  count when `spawnable` is 1, minus the quest items; runewords count when
  `complete` is 1. Run the script after a patch that adds items; never edit the
  list by hand. `assets/js/grail.js` saves ticks under `metamoo.grail.v1` and
  backups carry `app: "metamoo-grail"`: the list's ids (`u<n>`, `s<n>`,
  `rRuneword<n>`) are the game's row ids, so a regenerated list keeps old ticks.
- `/warlock` is prerendered by `warlock_static()` in `tools/deploy-prep.py` from
  `CLASS_STARTERS.Warlock`, the three Warlock builds (`WARLOCK_BUILDS`), the
  Summoner Necromancer (`WARLOCK_RIVAL`) and the Warlock rows of the FCR, FHR
  and IAS tables. It holds no copy of its own: edit those entries and the page
  follows. The build stops if a listed build is missing, is not a Warlock, or
  has no card on the class path.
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

## Fact checks

A wrong number costs a reader an evening, and the site its reason to exist. Treat
every patch-sensitive claim as three parts: the number, the patch it was checked
against, and a link to the source that says it.

- `CLAIM_PRESENT`, `CLAIM_ABSENT` and `CLAIM_SOURCE` in `tools/deploy-prep.py`
  guard the numbers that have been wrong once, or that a patch can move. The
  build fails if a page drops a guarded claim or brings back the wrong wording.
  When a patch moves one, edit `data.js` and the list in the same commit. Never
  delete a row to get a green build.
- The answer to "best solo class" is the build's own `solo.rating`, not a
  separate opinion: `/start` and the `/builds` callout name the four builds that
  score 5/5. `BEST_SOLO` and `BEST_SOLO_BUILDS` in `tools/deploy-prep.py` fail
  the build if the copy loses the answer or a named build drops below 5, so the
  sentence and the rating stay together.
- The reader-facing copy is `/guide/numbers`: one row per number, with the patch
  and the source URL. Update that page first, then the guides that repeat it.
  `tools/check-sources.py` fetches every URL the page cites; a guarded claim it
  cannot reach is named on `/guide/numbers` under "Rows with no source link",
  so a reader sees which lines rest on the site's reading rather than a source.
  When you give one a link, remove its row from that list in the same commit.
  The same check runs weekly in `.github/workflows/sources.yml`, and
  `tools/smoke-check.py` fetches the live site daily in `live.yml`. When a patch
  ships, `python3 tools/patch-day.py` turns the guard rows into the worklist:
  the stale facts by page, the source URLs to open, and the commands to run.
- If you cannot link a source, do not ship the number. Soften the sentence or cut
  it, and say what is uncertain on the page — "Two numbers still open" on
  `/guide/numbers` is the pattern.
- Where two sources disagree, name both and say which one the site quotes. Do not
  choose quietly.
- A build's gear lines link the item they name to `/items?q=<name>`: the whole
  line is the link, and a line that names no listed unique or set item stays plain
  text, because the item list holds no bases and no runewords.
- Every guard row carries the day it was last checked (`CLAIM_CHECKED`, or its
  own date). A row dated after its own page's `updated` fails the build: the page
  moves its date to the day the fact was checked. The build writes `dist/claims-review.txt`, the list of guarded
  facts with their dates, and fails when a row was checked before
  `LIVE_PATCH.released` in `data.js` shipped. After a new season, set
  `LIVE_PATCH` and re-check every row: the build names the ones that are stale.
- `LIVE_PATCH` (version and release date) is the only place the patch is written.
  The build stamps it into every footer and fails when a page names another
  patch, so a new season is one edit and no page is left behind.
- Counts in copy are tokens, not numbers: `{{BUILDS}}`, `{{GUIDES}}`,
  `{{GUIDES_WORD}}`, `{{CHRONICLES}}`, `{{CHRONICLES_WORD}}`, `{{RUNEWORDS}}`,
  `{{PATCH}}`. The build writes them from the data and fails on a leftover token
  or on a page that says a count the data does not have ("seventeen guides" was
  wrong on the home page for exactly this reason).
- Every indexable page carries a prefilled report link to the site tracker
  (`report_line`), so a reader's issue names the page and the patch. Do not add a
  page without it: the build fails.
- Rule-bearing guides end with a "Where this comes from" line (`GUIDE_SOURCES` in
  `tools/deploy-prep.py`) that links the register, so the number is one click
  from the sentence that uses it.

## Working with others

More than one writer, and more than one chat, commits to `main`. A change has to
survive someone else's commit landing first.

- Start from the newest `main`: fetch, then fast-forward your branch before you
  edit. Never edit on a stale checkout.
- One change, one commit, pushed once the build is green. Do not leave finished
  work sitting unmerged while another writer moves the site.
- If a push is rejected, fetch and merge `main` into your branch, fix the cause,
  rebuild, push again. Never force push and never rewrite history.
- The shared files are `tools/deploy-prep.py`, `assets/js/data.js`,
  `assets/css/styles.css`, `index.html` and this file. Add your rows next to
  theirs and never reformat or reorder what is already there.
- Never delete a guard row, a claim row or a check to get a green build. If a
  merge drops one, the merge is wrong.
- After a merge from `main`, read the diff that came into `tools/deploy-prep.py`
  and `assets/js/data.js`. The build catches a guard that no longer matches the
  data; it cannot catch a guard someone removed.
- If your edit and someone else's touch the same sentence, show both versions to
  the site owner and let them choose. Do not overwrite silently.

## Pages added after the first eight

- `/classes` is drawn by `assets/js/classes.js` from `assets/js/data-classes.js`,
  a compact `BUILDS` slice the build writes (`id, name, class, power, gearNeed,
  onlineBy, solo, damage`). Do not point it at `data.js`: the whole block is
  124 KB for eight rows.
- `/items` (`items.html`, styles in `assets/css/items.css`) is the item list: every
  unique and set item with its base, its slot and the level it needs. It is drawn
  by `assets/js/items.js` from `assets/js/items-data.js`, which
  `tools/build-items.py` writes from the same game tables as the Holy Grail list.
  Do not edit either file by hand; run the script after a patch that adds items.
  The page shows no item stats and no drop odds, on purpose.
- `/run` is the solo run tracker. `assets/js/run.js` reads `RUN_TRACKS` from
  `data-run.js`, which the build writes from each build's own `levels` rows, and
  saves under `hcodex.run`. A band is never typed here: add a row to `levels`.
- `/season` is static copy with one `{{PATCH}}` token. It carries no dates.
- `/solo` (`solo.html`, styles in `assets/css/solo.css`) is the front door for
  solo play: three kinds of solo player (self-found online, offline, hardcore),
  then five stages of a run (Starting, Climbing, Farming, Chasing, Risking it),
  each a list of links to existing pages. It holds no facts of its own; a fact
  belongs on the page it links to. "Play solo" is the second link in every
  page header and the home page's first button. Two guides were written for it:
  `offline-and-online` (every row links the guide that sources it; console
  player count is left open until a patch note says) and `challenge-runs`
  (build picks follow the builds' own `gearNeed`, `onlineBy` and solo rating).
- Every build entry has `farm`: three rows (`starter`, `mid`, `endgame`), each an
  `AREAS` name and a `why` with no digit in it. The build fails on a missing
  tier, an unknown area, a number, or a farm area that is not on the page.
- Build pages carry a `.page-jump` bar. Its targets are ids written by
  `build_static`, so a new section needs an id there to appear in the bar.
