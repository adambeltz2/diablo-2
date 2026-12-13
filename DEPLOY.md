# Deploying Meta Moo to Cloudflare

Meta Moo is a static site: plain HTML, CSS and JavaScript with no build step and no
dependencies. Cloudflare serves the generated folder as **Workers static assets**, and
**Workers Builds** runs the build and deploy on every push to `main`. The repository is
the source of truth; `dist/` is generated, disposable and never committed.

## Why a subdomain and not a folder

`solorpgdungeon.com` serves a root-scoped service worker (`/sw.js`). A subdirectory
would be inside that scope and inherit it. A separate hostname is a separate origin:
its own service worker scope, its own storage, its own analytics and DNS record. Keep
the two sites linked but independent — no shared assets, cookies or scripts.

## How the deploy works

`wrangler.jsonc` at the repo root describes the whole deployment:

- no `main` — there is no Worker script, Cloudflare only serves files;
- `assets.directory: "./dist"` — the folder `tools/deploy-prep.py` writes;
- `html_handling: "auto-trailing-slash"` — `/builds` serves `builds.html`, and
  `/builds.html` is redirected to `/builds`;
- `not_found_handling: "404-page"` — unmatched URLs get `dist/404.html` with a real
  404 status.

On every push to `main`, Workers Builds runs the build command and then the deploy
command (`npx wrangler deploy`). There is nothing to upload by hand.

## What is already done

- All pages, assets and data are committed, and `wrangler.jsonc` is committed.
- `tools/deploy-prep.py` builds the upload folder and checks it.
- `_headers` (security + cache rules), `404.html`, `robots.txt`, `sitemap.xml` and
  canonical/Open Graph tags are generated per deploy. Workers reads `_headers` from
  the uploaded folder, same syntax as Pages.
- Internal links use the extensionless URLs Cloudflare serves.
- Every build, guide and chronicle has its own page (`/build/<id>`, `/guide/<id>`,
  `/chronicle/<id>`) with its own title, description, canonical and Open Graph tags,
  generated from `data.js` by the build. The whole page is in the HTML: guides carry
  their article, builds their skill table, gear tiers, breakpoints and sunder charm, chronicles
  their chapters. The build fails if a build page is missing a skill, a gear tier, a
  breakpoint or a tip, or if a chronicle page is missing a chapter.
- Each of those pages shares a composed 1200×630 card of its own
  (`assets/img/og/build-<id>.jpg`, `guide-<id>.jpg`, `chronicle-<id>.jpg`): the
  illustration on the right,
  the name, summary and gear/power/read-time line on the left, in the site's gold on
  charcoal. They are committed art the build only checks, so a preview never crops a
  portrait.
- Every indexable page carries JSON-LD: a `BreadcrumbList` of the trail it sits on;
  an `Article` with real `datePublished` / `dateModified` on every guide and chronicle;
  an `ItemList` on `/builds`, `/guides` and `/chronicles`; and a `WebSite` entity on
  the home page. The build checks them with the rest of the metadata — a page that
  loses its breadcrumb, an `Article` that disagrees with its title, card or URL or has
  no dates, a hub `ItemList` with the wrong count, or a home page without `WebSite`
  fails the build.
- `sitemap.xml` dates every URL with the entry's own `updated` date (no `<priority>`,
  no query strings), and `llms.txt` is generated beside it. `/plan` is the exception:
  it is `noindex` (the document is built in the browser from the saved plan), so it
  is in `llms.txt` but not the sitemap. `search-index.json` is written beside them:
  one row per page the sitemap lists, which the header's search box fetches the
  first time it opens. Fonts are self-hosted
  from `assets/fonts/`, so a first visit makes no third-party request.
- `.github/workflows/build.yml` runs the same build on every push and pull request, so
  a broken link, card, JSON-LD block or a `data.js` value missing from its page fails
  in CI instead of in production. `.github/workflows/sources.yml` fetches every cited
  source weekly, and `.github/workflows/live.yml` runs `tools/smoke-check.py` against
  the live site daily: the build never uses the network, so it cannot see a source that
  moved or a page the edge serves wrong. `tools/patch-day.py` prints the guarded facts
  to re-check when a patch ships, with their source URLs.
- The nav highlights the current page for both `/builds` and `/builds.html`.
- CSS, JavaScript, fonts and illustrations are renamed to a name that carries a hash of
  their content, and `_headers` keeps those files for a year (`immutable`). The HTML,
  JSON and share cards keep revalidating, because they change in place. Each rule that
  tightens the cache first removes the broad `Cache-Control` with `! Cache-Control`;
  overlapping rules are joined with a comma, so two `max-age` values would be ambiguous.
- `_headers` also sets a Content-Security-Policy: everything is same-origin, with
  `'unsafe-inline'` allowed for style only (the pages carry `style` attributes).
- The build fails when an entry's `updated` date is more than a year old, so the
  "Last checked" line cannot quietly go stale. Raise or lower that with
  `--max-age-days`.

## Inputs the deploy needs

1. The **exact hostname**, e.g. `metamoo.solorpgdungeon.com`. It goes into every
   canonical URL, the Open Graph tags, `robots.txt` and `sitemap.xml`, so it must be
   final before the build runs. No `www`, no trailing slash, HTTPS only. It lives in
   the Workers Builds **build command**, not in the repository.
2. Access to the Cloudflare account that holds the `solorpgdungeon.com` zone.
3. Python 3.10+ and the standard library (the build uses `X | None` annotations). The Workers Builds image ships Python 3.14,
   so the build command works in CI as-is. Pillow is needed only to redraw the share
   cards by hand (`--og-cards`), never for a deploy. Node is only needed for manual
   Wrangler commands on your own machine.

## 1. Check the build locally

```bash
python3 tools/deploy-prep.py --origin https://metamoo.solorpgdungeon.com
```

Expected output:

```
origin:   https://metamoo.solorpgdungeon.com
output:   .../dist
pages:    58 html files
data:     24 builds, 17 guides, 3 chronicles
cards:    44 share cards, 1200x630
search:   53 entries
detail:   24 build pages, 17 guide pages, 3 chronicle pages
size:     ~5.5 MiB
checks:   links, ids, metadata, structured data, sitemap, search index, a breakpoint row, a build link and a sunder charm for every class, and every data.js value on its own page pass
```

The script exits non-zero and lists the problems if any internal link, image, build
id, guide id, class path name, canonical, per-page title, `og:image` or share card is
wrong — a missing card, a card that is not 1200×630, or one card claimed by two pages
— or if a value an entry holds is missing from the page built for it, or if a class in `CLASS_ORDER` has no row in `FCR_TABLES`, `FHR_TABLES` or `IAS_TABLES`, or if an `AREAS` entry has no Hell level, or if a
class path links a build of another class or a build page nothing links to, or if a build names a sunder charm that does not break one of its own damage
types (the build that no charm can help says `"None"` instead), or if `search-index.json` misses, repeats or misdirects a page.
Treat a non-zero exit as "do not deploy" — in CI that failure stops the deploy too.

`dist/` contains only `*.html`, `build/`, `guide/`, `chronicle/`, `assets/`,
`sitemap.xml`, `llms.txt`, `search-index.json`, `robots.txt`, `_headers` and `404.html`. Screenshots, tooling and this document are
deliberately excluded.

To see the built folder exactly as Workers will route it:

```bash
npx wrangler dev
```

## 2. Connect the repository (Workers Builds)

Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** →
`adambeltz2/diablo-2`, then:

| Setting | Value |
| --- | --- |
| Name | `metamoo` — must match `name` in `wrangler.jsonc`, or the deploy fails |
| Build command | `python3 tools/deploy-prep.py --origin https://metamoo.solorpgdungeon.com` |
| Deploy command | `npx wrangler deploy` |
| Production branch | `main` |

Save and Deploy. The first build gives a `metamoo.<account>.workers.dev` address —
check the site there before attaching the domain. Every later push to `main`
redeploys; pushes to other branches produce preview versions.

If the hostname ever changes, change it in the build command **and** rebuild: the
canonical tags, sitemap and robots file are stamped at build time.

## 3. Attach the subdomain

The `metamoo` Worker → **Settings** → **Domains & Routes** → **Add** →
**Custom domain** → `metamoo.solorpgdungeon.com`.

- `solorpgdungeon.com` must be a zone in the same Cloudflare account. Cloudflare
  creates the DNS record and the certificate itself; wait for the domain to show
  **Active** (usually minutes).
- If DNS for the parent domain is hosted elsewhere, create `CNAME metamoo →
  metamoo.<account>.workers.dev` at that provider (proxied), then add the custom
  domain in Cloudflare.
- Do not point the subdomain at the parent site's host, and do not add a Worker script.
  The site is static and needs neither.

## 4. Verify the live site

Run these against the real hostname. Status codes are the point, not the HTML.

```bash
curl -sSI https://metamoo.solorpgdungeon.com/                        # 200
curl -sSI https://metamoo.solorpgdungeon.com/builds                  # 200
curl -sSI https://metamoo.solorpgdungeon.com/build/summoner          # 200, its own page
curl -sSI https://metamoo.solorpgdungeon.com/build/demon-binder      # 200, its own page
curl -sSI https://metamoo.solorpgdungeon.com/guide/magic-find        # 200, its own page
curl -sSI https://metamoo.solorpgdungeon.com/build/summoner/         # 307 to /build/summoner
curl -sSI https://metamoo.solorpgdungeon.com/build?b=summoner        # 200, old link still works
curl -sSI https://metamoo.solorpgdungeon.com/start                   # 200
curl -sSI https://metamoo.solorpgdungeon.com/nope                    # 404, styled 404 page
curl -sS  https://metamoo.solorpgdungeon.com/build/summoner | grep -i '<title>'   # names the build
curl -sS  https://metamoo.solorpgdungeon.com/guide/magic-find | grep -c 'application/ld+json'   # 2: breadcrumb + article
curl -sS  https://metamoo.solorpgdungeon.com/sitemap.xml | head -5
curl -sS  https://metamoo.solorpgdungeon.com/robots.txt
curl -sSI https://metamoo.solorpgdungeon.com/assets/css/styles.css | grep -i cache
```

Also confirm:

- `curl -sSI https://metamoo.solorpgdungeon.com/builds.html` returns **307** to
  `/builds`. That is Workers' own HTML normalisation and is expected, not a bug.
- `curl -sS https://metamoo.solorpgdungeon.com/ | grep canonical` shows the exact
  hostname used in the build.
- Response headers include `x-content-type-options: nosniff` and `referrer-policy`,
  and every HTML and asset response is `cache-control: public, max-age=0,
  must-revalidate` — one value, not a merged list. If the headers are missing,
  `_headers` did not reach the assets directory; if `cache-control` appears twice, a
  second rule is matching and needs to be folded into the single `/*` block.
- Open the home page, one build (`/build/summoner`), the class path `/start`, the
  planner and the skill tree in a browser: art loads, the nav marks the current page,
  the skill tree and planner keep state after a reload, and a bad URL lands on the
  404 page.
- In the browser console there are no 404s for `assets/…`.

Last verified 10 December 2026, from a shell outside Cloudflare, after the push that
added the rune checker, the Terror Zone guide and the hardcore guide: `/`, `/runes`,
`/guides`, `/guide/terror-zones`, `/guide/hardcore` and `/plan` returned 200; `/nope`
returned the styled 404; `/builds.html` redirected to `/builds` with 307; every HTML
response carried one `cache-control` value plus CSP, `x-content-type-options`,
`referrer-policy`, `permissions-policy` and `x-frame-options`; `sitemap.xml` and
`search-index.json` each listed 53 pages; the rune checker, both new guides and the 17
entries on `/guides` worked in a browser. Repeat the block above after a deploy.

**Which build is live.** Every page carries the commit and build time it came from,
written by the build:

```bash
curl -sS https://metamoo.solorpgdungeon.com/ | grep -o '<meta name="build"[^>]*>'
# <meta name="build" content="41ebbad 2026-12-10T01:19Z">
```

Compare it with `git log -1 --format='%h %ci'` on `main`. If the stamp is older than the
last push, the push built but did not deploy: check the Workers Builds log for that
commit in the dashboard. CI (`build`) passing does not mean the site changed.

## 5. After launch

- Link the two sites: a "Meta Moo" link in the parent site's navigation or footer, and
  a "solorpgdungeon.com" link in Meta Moo's footer. One link each way, nothing shared.
- Tell Google. With no inbound links, the sitemap is how it gets discovered: in Search
  Console, a **Domain** property for `solorpgdungeon.com` already includes subdomains —
  open **Sitemaps** there and submit
  `https://metamoo.solorpgdungeon.com/sitemap.xml`. If the existing property is a URL
  prefix instead, add a new **URL prefix** property for
  `https://metamoo.solorpgdungeon.com/` and submit the sitemap in that one.
- Paste a build URL (`https://metamoo.solorpgdungeon.com/build/summoner`) into Discord
  or a share-preview tool once. It should show that build's composed card — its name,
  class, summary and art — not the generic Meta Moo card and not a cropped portrait.

## Known gaps (deliberate, documented so nobody hunts for them)

- **Two renderers for one page.** The build writes the whole detail page; `app.js`
  still carries a renderer for the `?b=` / `?g=` / `?id=` fallback shells. They only
  have to agree for those legacy URLs — the pretty URLs carry `data-static="1"` and
  never run the JS renderer.
- **Share cards are baked images.** They are drawn from `data.js` when a build or guide
  is added, so editing a summary or swapping class art does not change its card until
  someone reruns `python3 tools/deploy-prep.py --origin … --og-cards` and commits the
  result (Pillow, plus one download of the two OFL fonts into `.cache/og-fonts`). The
  text is not selectable and the cards are not translated or themed per category beyond
  the artwork.
- **The planner, skill tree and prompt drawer need JavaScript.** They are tools, not
  articles: `/chronicle/<id>` carries its chapters, but the chronicle writing prompt at
  `/chronicles#prompt-stage` is drawn in the browser.
- **No analytics.** Add a privacy-friendly counter after launch if you want to know
  whether people use the planner or the tables.
- **The CSP still allows inline styles.** Class accents are inline `style` attributes,
  so `style-src` needs `'unsafe-inline'`; `script-src` is `'self'`. The JSON-LD blocks
  are `application/ld+json`, not scripts, so the policy does not touch them. The rest
  of the policy is in `_headers` and served on every response.
- **Cloudflare Web Analytics is allowed but not switched on in code.** `script-src`
  lists `https://static.cloudflareinsights.com` and `connect-src` lists
  `https://cloudflareinsights.com`, because the beacon is blocked without them.
  Analytics itself is a dashboard setting, so the site carries no analytics tag.
- **The cache split is three rules doing one job.** `_headers` sets
  `Cache-Control: public, max-age=0, must-revalidate` on `/*`, then detaches it before
  `/assets/*` (a year, immutable, hashed names) and `/assets/img/og/*` (revalidate,
  fixed names). Verified in production on 10 December 2026: a hashed stylesheet came
  back `max-age=31536000, immutable`, a share card came back `max-age=0,
  must-revalidate`, and no response carried two values. Re-check one asset after any
  change to `_headers`.
## Rollback

The Worker → **Deployments** (or **Version History**) → pick the previous version →
roll back. The domain, DNS record and certificate are untouched. From a terminal:

```bash
npx wrangler rollback
```

To take the subdomain offline without deleting anything, remove the custom domain —
the `solorpgdungeon.com` zone and the parent site are unaffected. Deleting the Worker
removes the site and its domain; the repository is unaffected either way.

## Local preview

- **Source tree**: `python3 -m http.server 3000` from the repository root. This is the
  working copy; links keep their `.html` form, so it is not a routing test.
- **Built folder**: build `dist/`, then `npx wrangler dev`. This serves exactly what
  Cloudflare will serve — extensionless URLs, the 307 from `.html`, the custom 404 and
  the `_headers` rules — without a Cloudflare account.
