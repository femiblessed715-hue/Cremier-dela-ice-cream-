# KOFEBD Global Resources website

Static marketing and wholesale-enquiry website for KOFEBD Global Resources, including Early Bell Ice Cream and Creamier Dela Ice Cream Powder.

- **Official website:** https://www.kofebd.com
- **Repository branch documented here:** `appjet`
- **Architecture:** plain HTML5, one shared stylesheet and vanilla JavaScript. There is no build step, framework, package manager, dependency manifest, database, server runtime or required environment variable.
- **Current deployment status:** not deployed by AppJet. The public site is hosted externally and currently serves a pre-upgrade snapshot; see [DEPLOYMENT.md](DEPLOYMENT.md).

## Directory structure

```text
.
├── 404.html                         Custom "page not found" document
├── about.html                       About KOFEBD
├── contact.html                     Contact page and enquiry form
├── faq.html                         Frequently asked questions
├── gallery.html                     Product and business gallery
├── index.html                       Homepage (single-page sections plus enquiry form)
├── training.html                    Training and business support
├── wholesale.html                   Wholesale enquiry form
├── guides/
│   └── index.html                   Resources hub (noindex, follow; absent from sitemap)
├── products/
│   ├── early-bell-ice-cream.html
│   ├── early-bell-vanilla.html
│   ├── early-bell-strawberry.html
│   ├── early-bell-banana.html
│   └── creamier-dela-ice-cream-powder.html
├── machines/
│   ├── ice-cream-machines.html
│   ├── soft-serve-machines.html
│   └── batch-machines.html
├── images/                          Eight original business photographs
│   └── responsive/                  Responsive derivatives (AVIF/WebP/JPEG)
├── styles.css                       Shared responsive stylesheet
├── script.js                        Navigation, slider, footer year, forms and disabled analytics foundation
├── robots.txt                       Crawler access and sitemap reference
├── sitemap.xml                      15 canonical business-page URLs
├── CHANGELOG.md                     Stage-by-stage implementation and rollback history
├── DEPLOYMENT.md                    Hosting evidence, requirements, deployment plan and rollback
└── README.md                        This file
```

`guides/index.html` is publicly reachable as a noindex hub, but it is intentionally excluded from `sitemap.xml`. Editorial guides awaiting owner approval are stored outside the deployable `appjet` branch. `404.html` is also excluded from the sitemap and carries `noindex, follow`.

## Website features

- Shared responsive header, navigation, mobile menu and footer across pages.
- Homepage anchors preserved: `#home`, `#about`, `#products`, `#services`, `#machines`, `#gallery`, `#contact`.
- Dedicated pages for products, machine categories, training, gallery, FAQ, wholesale, contact and about.
- Machine slider and navigation interactions in vanilla JavaScript.
- Click-to-call, email and WhatsApp calls to action using verified contact details.
- Office location sections with directions links.
- Accessibility support including a skip link, semantic landmarks, labelled controls, focus styling and reduced-motion handling in the stylesheet.
- Responsive image markup, dimensions and lazy loading below the fold; original photographs are retained under `images/`.
- SEO metadata, canonical URLs, Open Graph/Twitter tags, JSON-LD structured data, `sitemap.xml` and `robots.txt`.
- A custom `404.html` using root-relative assets and links.
- A GA4-ready analytics foundation that is **disabled**: `GA4_MEASUREMENT_ID` is empty, `ANALYTICS_PRIVACY_NOTICE_APPROVED` is `false`, no Google Tag Manager is used, and no analytics script is loaded without the owner's later configuration and explicit visitor opt-in.

## Forms and data flow

There are three enquiry forms: the homepage form (`#enquiryForm`), the contact-page form (`#enquiryForm`) and the wholesale form (`#wholesaleForm`).

- Native form submission is intercepted by `script.js`; no customer-entered information is POSTed to a KOFEBD server or placed in a URL query string.
- JavaScript validates the fields, then prepares a WhatsApp message and opens the WhatsApp handoff. The visitor must send the message in WhatsApp; the page never reports an enquiry as sent before that happens.
- The fields of each form start inside a disabled `<fieldset>` and a visible `.form-js-notice` explains the direct WhatsApp, telephone and email alternatives. `script.js` enables the fieldset and hides the notice only after its handlers have initialised. If JavaScript is disabled, blocked or throws during initialisation, the fieldset stays disabled and the notice stays visible.
- No enquiry values are written to browser storage or sent to analytics.

## Local preview

No installation or build step is required. Serve the repository over HTTP rather than opening files directly with `file://`, so root-relative paths on `404.html` and browser behaviour match a hosting environment.

```bash
# Run from the repository root
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in a browser. A static server serves `http://localhost:8000/404.html` as a normal 200 response; only the production host can serve that document automatically with HTTP status 404 for an unmatched URL.

Stop the server with `Ctrl+C`.

## Local checks

There is no committed test framework, package manifest or runtime dependency. Use the following checks when changing the site:

1. **JavaScript syntax:** `node --check script.js` (optional; Node is not required to run the site).
2. **Static checks:** confirm all 17 HTML documents are well formed and contain one main landmark; every local `href`, `src`, `srcset` and in-page anchor resolves; `sitemap.xml` lists the 15 canonical `https://www.kofebd.com/...` URLs and no guides/404 URL; `robots.txt` allows public content and references the sitemap; titles, descriptions and canonicals remain unique/correct; JSON-LD parses.
3. **Desktop and mobile browser checks:** use a Chromium browser at 1280×900 and 390×844. Visit all 17 routes, check navigation (including mobile menu), the machine slider, images, breadcrumbs and absence of horizontal overflow.
4. **Network and console checks:** confirm no console/page errors, no failed local requests, no analytics requests/scripts, and no POST requests or unexpected browser storage.
5. **Form protection checks:** for all three forms, test JavaScript disabled, `script.js` blocked, a simulated `script.js` initialisation failure, and normal JavaScript. Confirm unavailable states keep the fieldset effectively disabled and the notice visible; normal state validates input and opens the WhatsApp handoff without posting data. Confirm all 21 Stage 5C form-protection regression checks pass before accepting a release.
6. **404 check on hosting preview:** request a missing URL and confirm HTTP status 404, the custom `404.html` markup and successfully loaded `/styles.css` and `/script.js`.

## Hosting requirements (platform-neutral)

Any production host must satisfy these requirements:

- Serve the repository root as static files with HTTPS; no build command, server process, database or environment variable is required.
- Keep the canonical URL structure, including `.html` paths, exactly as committed. Do not enable clean URLs, pretty URLs or a single-page-app fallback that rewrites missing paths to `index.html`.
- Treat paths as case-sensitive, matching the repository filenames.
- Serve `/robots.txt` and `/sitemap.xml` at the domain root with appropriate text/plain and XML content types.
- Serve `404.html` for unmatched routes with an **HTTP 404 status** while keeping `/styles.css`, `/script.js` and `/images/...` available from the domain root. A redirect to the homepage or a 200 response is not acceptable.
- Preserve content types for HTML, CSS, JavaScript, XML, JPEG, PNG, WebP, AVIF and other committed image assets.
- Send the canonical host to `https://www.kofebd.com`; any apex/www redirect policy must be agreed and tested without changing DNS or Search Console verification outside the owner's control.
- Reject or ignore form POSTs: forms are deliberately client-side and hand off to WhatsApp.

### Verified production platform note

The public site at `https://www.kofebd.com` is served by **Vercel** (verified from response headers and DNS; see [DEPLOYMENT.md](DEPLOYMENT.md)). Vercel's official documentation confirms that a `404.html` file at the root of a static project's output directory is automatically served with a 404 status for unmatched requests and needs no Vercel configuration file. The existing root `404.html` therefore satisfies that convention. No `vercel.json` has been added: the production project's root/output-directory and branch linkage are not recorded in this repository, and an unnecessary configuration file could conflict with the owner's Vercel project settings.

If the Vercel project uses a different output directory, its owner must configure it so `404.html`, `robots.txt`, `sitemap.xml`, `styles.css`, `script.js` and `images/` are present at the deployment root. Production currently serves Vercel's plain-text default 404 because it is running an older deployment, not this repository state.

## Deployment prerequisites

Before any production deployment, the owner must:

1. Give explicit approval to deploy. Deployment is currently on hold.
2. Confirm ownership and access to the Vercel project serving `kofebd.com`, including its connected GitHub repository, production branch, root/output directory and whether preview deployments are enabled.
3. Confirm which branch is intended to become production (`appjet` or another branch) and reconcile the older public homepage with the approved repository version.
4. Confirm the apex/www/HTTPS behaviour and keep DNS and Google Search Console verification unchanged.
5. Preserve a rollback deployment or commit reference and test on a preview URL first.
6. Confirm GA4 remains disabled during deployment unless the owner separately approves analytics and privacy wording.

See [DEPLOYMENT.md](DEPLOYMENT.md) for the evidence, proposed deployment sequence and rollback procedure.

## Rollback

- **Stage 5D-D documentation rollback point:** branch `stage-5d-d-baseline` at commit `8eaaa95d32771f878a4e8e7127098bec9927c4d2` (the accepted Stage 5D-C state). To undo this documentation stage only, revert its commit(s) or restore `README.txt` and remove the later documentation files.
- **Website stage rollback:** `CHANGELOG.md` records earlier rollback tags/branches for Stages 2, 3, 4, 5A, 5B, 5C and 5D-A through 5D-C. Revert the relevant commit(s) or restore the 17 HTML documents and `styles.css` from the appropriate baseline.
- **Hosted rollback after a future deployment:** promote the prior known-good Vercel production deployment, then verify the canonical pages, assets, sitemap, robots and custom 404 response.

No deployment, DNS change, hosting-account change or analytics activation is performed by AppJet in this stage.
