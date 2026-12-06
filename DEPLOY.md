# Deploying Meta Moo to Cloudflare

Meta Moo is a static site: plain HTML, CSS and JavaScript with no build step and no
dependencies. This document is the handoff for putting it on
`<subdomain>.solorpgdungeon.com` through Cloudflare. The repository is the source of
truth; `dist/` is generated and disposable.

## Why a subdomain and not a folder

`solorpgdungeon.com` serves a root-scoped service worker (`/sw.js`). A subdirectory
would be inside that scope and inherit it. A separate hostname is a separate origin:
its own service worker scope, its own storage, its own analytics and DNS record. Keep
the two sites linked but independent — no shared assets, cookies or scripts.

## What is already done

- All pages, assets and data are committed on this branch.
- `tools/deploy-prep.py` builds the upload folder and checks it.
- `_headers` (security + cache rules), `404.html`, `robots.txt`, `sitemap.xml` and
  canonical/Open Graph tags are generated per deploy.
- Internal links use the extensionless URLs Cloudflare serves. (Pages answers
  `/builds.html` with a `308` to `/builds`, so the site never links the `.html` form.)
- The nav highlights the current page for both `/builds` and `/builds.html`.

## Inputs the deploy needs

1. The **exact hostname**, e.g. `metamoo.solorpgdungeon.com`. It goes into every
   canonical URL, the Open Graph tags, `robots.txt` and `sitemap.xml`, so it must be
   final before the build runs. No `www`, no trailing slash, HTTPS only.
2. Access to the Cloudflare account that holds the `solorpgdungeon.com` zone.
3. Python 3.8+ locally (standard library only). Node is only needed if you deploy
   with Wrangler instead of the dashboard.

## 1. Build the upload folder

```bash
python3 tools/deploy-prep.py --origin https://metamoo.solorpgdungeon.com
```

Expected output:

```
origin:   https://metamoo.solorpgdungeon.com
output:   .../dist
pages:    13 html files
data:     14 builds, 10 guides, 3 chronicles
size:     ~1.8 MiB
checks:   links, images, ids, canonical and og tags all resolve
```

The script exits non-zero and lists the problems if any internal link, image, build
id, guide id or canonical is wrong. Treat a non-zero exit as "do not deploy".

`dist/` contains only `*.html`, `assets/`, `sitemap.xml`, `robots.txt`, `_headers`
and `404.html`. Screenshots, tooling and this document are deliberately excluded.

## 2. Create the Pages project and upload

Either route works; both deploy the same folder.

**Dashboard (direct upload):** Cloudflare dashboard → Workers & Pages → Create →
Pages → Upload assets → project name `meta-moo` → drag `dist/` in.

**Wrangler:**

```bash
npx wrangler pages deploy dist --project-name meta-moo
```

The first deploy gives a `<hash>.meta-moo.pages.dev` URL. Check the site there before
attaching the domain.

## 3. Attach the subdomain

Pages project → **Custom domains** → *Set up a custom domain* →
`metamoo.solorpgdungeon.com`.

- If `solorpgdungeon.com` is a zone in the same Cloudflare account, Pages offers to
  create the CNAME automatically. Accept it; keep it **proxied** (orange cloud).
- If DNS is hosted elsewhere, create `CNAME metamoo → meta-moo.pages.dev` at that
  provider, then add the custom domain in Pages.
- Wait for the certificate to show **Active** (usually minutes). HTTPS is enforced by
  Pages; no separate redirect rule is needed.

Do not point the subdomain at the parent site's host or add a Worker/Pages Function.
The site is static and needs neither.

## 4. Verify the live site

Run these against the real hostname. Status codes are the point, not the HTML.

```bash
curl -sSI https://metamoo.solorpgdungeon.com/            # 200
curl -sSI https://metamoo.solorpgdungeon.com/builds      # 200
curl -sSI https://metamoo.solorpgdungeon.com/build?b=summoner   # 200
curl -sSI https://metamoo.solorpgdungeon.com/guide?g=magic-find # 200
curl -sSI https://metamoo.solorpgdungeon.com/nope        # 404, styled 404 page
curl -sS  https://metamoo.solorpgdungeon.com/sitemap.xml | head -5
curl -sS  https://metamoo.solorpgdungeon.com/robots.txt
curl -sSI https://metamoo.solorpgdungeon.com/assets/css/styles.css | grep -i cache
```

Also confirm:

- `curl -sSI https://metamoo.solorpgdungeon.com/builds.html` returns **308** to
  `/builds`. That is Pages' own normalisation and is expected, not a bug.
- `curl -sS https://metamoo.solorpgdungeon.com/ | grep canonical` shows the exact
  hostname used in the build.
- The response headers include `x-content-type-options: nosniff` and
  `referrer-policy`, and HTML is `cache-control: public, max-age=0, must-revalidate`.
- Open the home page, one build (`/build?b=summoner`), one guide, the planner and the
  skill tree in a browser: art loads, the nav marks the current page, the skill tree
  and planner keep state after a reload, and a bad URL lands on the 404 page.
- In the browser console there are no 404s for `assets/…`.

## 5. After launch

- Link the two sites: a "Meta Moo" link in the parent site's navigation or footer, and
  a "solorpgdungeon.com" link in Meta Moo's footer. One link each way, nothing shared.
- Add `https://metamoo.solorpgdungeon.com/sitemap.xml` in Google Search Console (and
  Bing) if the parent site already has those properties set up.
- Paste a build URL into Discord or a share-preview tool once. It should show the
  Meta Moo card and the hero image.

## Known gaps (deliberate, documented so nobody hunts for them)

- **Build and guide links unfurl as the generic site card.** Those pages are rendered
  by `app.js` from the query string, so there is no per-page HTML for a crawler or an
  unfurler to read. Prerendering each build and guide into its own file — and giving it
  its own OG image — is the next planned step, and it is what will make those pages
  rank individually. Until then the sitemap lists them and Google renders the JS.
- **URLs are query strings** (`/build?b=summoner`) rather than paths
  (`/build/summoner`). Changing that belongs with the prerender step, not before it.
- **No analytics.** Add a privacy-friendly counter after launch if you want to know
  whether people use the planner or the tables.
- **No CSP.** The site uses inline `style` attributes for class accents and Google
  Fonts; a content-security-policy needs a pass of its own or it will break the theme.
- **Fonts come from Google Fonts.** Self-hosting them is a small follow-up win.

## Rollback

Pages keeps every deployment: project → **Deployments** → pick the previous one →
*Rollback*. The domain and certificates are untouched. To take the subdomain offline
without deleting anything, remove the custom domain (or pause the project) — the
`solorpgdungeon.com` zone and the parent site are unaffected either way.

## Local preview of the exact upload folder

`dist/` is written for Pages' routing (`/builds` served from `builds.html`, custom
404), so a plain `python3 -m http.server` inside it will 404 on the extensionless
links. Preview the source tree instead (`python3 -m http.server 3000` from the
repository root); it is identical except that links keep their `.html` form.
