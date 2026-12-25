# Deployment and hosting readiness — KOFEBD Global Resources

- Repository: `femiblessed715-hue/Cremier-dela-ice-cream-`
- Reviewed branch: `appjet`
- Reviewed baseline commit: `8eaaa95d32771f878a4e8e7127098bec9927c4d2`
- Official website: https://www.kofebd.com
- Current AppJet deployment status: **not deployed** (AppJet's deployment record for this branch is empty)
- Production deployment authorization: **not granted**. Nothing in this document authorizes or performs a production deployment.

## 1. Production hosting evidence

| Check | Observation | Interpretation |
| --- | --- | --- |
| `https://www.kofebd.com/` response | HTTP/2 200; `server: Vercel`; `x-vercel-cache: HIT`; `x-vercel-id: iad1::...`; `content-type: text/html; charset=utf-8`; `last-modified: Mon, 21 Dec 2026 09:41:39 GMT`; `content-length: 20059` | The public site is served from Vercel's CDN. |
| `www.kofebd.com` DNS resolution | Resolves to Vercel edge addresses (including `76.76.21.98` / `76.76.21.164`, with `vercel-dns.com` naming) | DNS for the public host is pointed at Vercel. |
| Unmatched production path | `GET /__stage-5dd-missing-probe-7c1e__` returned HTTP 404, `content-type: text/plain; charset=utf-8`, 79 bytes, `x-vercel-error: NOT_FOUND`, `server: Vercel` | Production currently uses Vercel's default plain-text 404, not this repository's custom `404.html`. |
| Repository hosting configuration | No `.vercel/`, `vercel.json`, `.github/workflows/`, `package.json`, lockfile or build configuration is tracked | The Vercel project linkage, production branch and output-directory setting are not recorded in the repository. |

**Provider conclusion:** the public site at `kofebd.com` is hosted on **Vercel**. Confidence is **high** for the serving platform because independent DNS and HTTP response-header evidence agree.

**Project linkage confidence:** the Vercel project that owns the domain, the Git repository/branch connected to it, and its deployment settings are **not identified by repository evidence**. They must be confirmed by the owner in the Vercel dashboard. No Vercel account, domain, DNS or deployment configuration was changed.

## 2. Production versus repository

Only the production homepage and one unmatched URL were inspected without changing anything; no loop or load probing was performed.

| Item | Public production homepage | Repository `appjet` (17 HTML documents) |
| --- | --- | --- |
| Response size | 20,059 bytes (19,992 characters) | `index.html` is 43,125 bytes; site has separate pages and shared assets |
| Last modified header | Mon, 21 Dec 2026 09:41:39 GMT | Stage 5D-C commit `8eaaa95`, 24–25 Dec 2026 workspace history |
| Navigation | Section anchors `#home`, `#about`, `#products`, `#services`, `#machines`, `#gallery`, `#contact`, plus `mailto:`, `tel:` and `wa.me` links | Same homepage anchors preserved, plus links to dedicated product, machine, training, gallery, FAQ, wholesale, contact and about pages |
| Scripts | No script elements | `script.js` included for navigation, machine slider, footer year, forms and disabled analytics foundation |
| Structured data / SEO | Only `description` and `viewport` meta names observed; no JSON-LD | Unique titles/descriptions/canonicals, Open Graph/Twitter metadata, JSON-LD, `sitemap.xml`, `robots.txt` |
| Custom 404 | Vercel default `NOT_FOUND`, 79-byte text response | Custom `404.html` with `noindex, follow`, root-relative styles/script and navigation links |
| Homepage classes/markup | Pre-upgrade single-page structure; does not contain the newer skip link, form notice/fieldset protections or JSON-LD | Current accessible multi-page structure with Stage 5C form protection |

**Conclusion:** production does **not** match the approved `appjet` repository state. It appears to serve a pre-upgrade single-page snapshot. A deployment is therefore a real production change, not just a documentation update.

## 3. Current repository deployment surface

- **Static output:** the repository root is the deployable site. There is no build command or generated output directory.
- **Canonical pages in `sitemap.xml`:** 15 URLs under `https://www.kofebd.com/` (homepage, about, training, gallery, FAQ, wholesale, contact, five product pages, three machine pages).
- **Additional reachable documents:** `guides/index.html` (noindex, follow; intentionally not in sitemap), `404.html` (error document; not in sitemap), and `robots.txt`.
- **Assets:** `styles.css`, `script.js`, `images/` with eight original photographs and responsive derivatives under `images/responsive/`.
- **Data/services:** no server runtime, database, API routes, external JavaScript dependencies or environment variables. Enquiry forms use client-side validation and WhatsApp handoff only; no POST endpoint. GA4 is disabled (`GA4_MEASUREMENT_ID` empty and `ANALYTICS_PRIVACY_NOTICE_APPROVED` false).
- **Missing operational configuration:** the old four-file `README.txt` was inaccurate and has been replaced by `README.md`; this runbook supplies deployment prerequisites and rollback. No hosting config is required for the static files beyond ordinary root serving and custom 404 behaviour.

## 4. Custom 404 readiness

`404.html` at the repository root is a complete custom not-found document:

- `<!doctype html>`, `lang` language metadata, `meta name="robots" content="noindex, follow"`, title and description.
- Root-relative assets `/styles.css` and `/script.js` and root-relative navigation links (`/index.html`, pages and anchors), so it renders correctly from any missing nested URL when the site is served at the domain root.
- No canonical URL or JSON-LD is expected for this error document, and it is not listed in the sitemap.
- It cannot be used as an ordinary page to make a missing URL return HTTP 200; the host must set the status code.

**Verified Vercel behaviour:** Vercel's official documentation page <https://vercel.com/docs/routing/custom-404-pages> states: "If your project has no framework, or your framework doesn't create a 404 page, add a file named `404.html` to the root of your output directory. Vercel serves the file with a `404` status code for every request that doesn't match another file and doesn't start with `/api`." The page also states custom 404 pages need no Vercel configuration.

**Readiness result:** the repository already contains the required root `404.html`; no `vercel.json` or other Vercel configuration file is needed and none was added. Readiness is conditional on the Vercel project's deployment root/output directory containing `404.html` at its root. The owner must verify that setting because it is not represented in this repository. The live production site will not show this custom 404 until a deployment from this repository is promoted.

## 5. Required hosting configuration

No provider-specific repository file is required for the verified Vercel platform, provided the Vercel project deploys this repository root (or copies these files to its output root):

1. Framework preset: none / Other; no build command; no server runtime.
2. Output/root must expose `/index.html`, all page files/directories, `/styles.css`, `/script.js`, `/images/`, `/robots.txt`, `/sitemap.xml` and `/404.html` at the domain root.
3. Keep `.html` URLs and case-sensitive paths; do not enable clean URLs or SPA rewrites to `index.html`.
4. Vercel automatically returns root `404.html` with HTTP 404 for unmatched non-`/api` paths.
5. Preserve HTTPS and canonical `https://www.kofebd.com`; any apex-to-www redirect should be checked and agreed by the owner.
6. No form endpoint, database, environment variable or analytics script is part of this deployment.

## 6. Deployment prerequisites (owner-controlled)

- [ ] Explicit owner approval to deploy (currently withheld; AppJet does not deploy this stage).
- [ ] Owner confirms which Vercel project serves `kofebd.com`, that it is connected to `femiblessed715-hue/Cremier-dela-ice-cream-`, and which branch is its production branch.
- [ ] Owner confirms/sets the Vercel Root/Output directory to this static repository root so `404.html`, `robots.txt`, `sitemap.xml` and assets are in the output.
- [ ] Owner agrees the apex/www/HTTPS redirect behaviour; DNS and Google Search Console verification must remain untouched unless separately authorized.
- [ ] Owner confirms the older production snapshot is intentionally superseded and identifies any production-only content or settings that need preservation.
- [ ] A preview deployment of `appjet` is available for testing before promotion.
- [ ] Known-good rollback deployment and the `stage-5d-d-baseline` branch reference are retained.
- [ ] GA4 remains disabled (`GA4_MEASUREMENT_ID` empty, approval flag false) unless separately approved with privacy wording; editorial guides remain unpublished.

## 7. Proposed deployment plan (not executed)

1. **Confirm linkage:** owner opens the Vercel project for `kofebd.com`, records its connected branch, root/output directory and current production deployment ID.
2. **Freeze production:** retain the current production deployment as the rollback target and keep DNS/Search Console settings unchanged.
3. **Build a preview only:** create a Vercel preview deployment from the intended commit on `appjet` with no production-domain promotion.
4. **Validate the preview:** request all 15 canonical pages (expect HTTP 200), `/robots.txt` and `/sitemap.xml` (200 with correct content types), `/guides/index.html` (200 with `noindex, follow`), and a missing URL (expect HTTP 404 with the custom title `Page Not Found | KOFEBD Global Resources`, `/styles.css` and `/script.js` returning 200). Check no clean-URL rewriting, no console/network errors, no analytics requests, no form POST and no horizontal overflow at desktop 1280×900 and mobile 390×844. Run the full Stage 5C form-protection regression.
5. **Owner review:** present preview results and receive explicit approval before promotion. Do not touch DNS or Google Search Console verification.
6. **Promote:** point the Vercel production deployment/domain to the approved preview build through Vercel's normal deployment flow; this is the only step that changes the public website and has not been executed.
7. **Post-promotion verification:** check the production homepage, representative product/machine pages, sitemap, robots and custom 404 status, then keep the prior deployment available for rollback. Monitoring remains the owner's normal hosting practice; no ranking or traffic promise is made.
8. **Rollback if needed:** promote the previous Vercel production deployment (or deploy the `stage-5d-d-baseline`/appropriate earlier stage baseline) and re-check representative URLs and the 404 status. For Git-only rollback, revert the deployment commit(s) or restore the approved baseline files.

## 8. Rollback references

- Stage 5D-D documentation baseline: branch `stage-5d-d-baseline` at `8eaaa95d32771f878a4e8e7127098bec9927c4d2`.
- Earlier stage rollback points and detailed changes: `CHANGELOG.md`.
- Hosting rollback: promote the previous known-good Vercel production deployment, or redeploy the chosen Git baseline; verify public pages, assets, sitemap, robots and 404 status afterward.
