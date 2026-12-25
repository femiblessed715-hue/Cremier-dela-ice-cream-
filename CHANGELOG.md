# KOFEBD Global Resources — website upgrade log

- Repository: `femiblessed715-hue/Cremier-dela-ice-cream-`
- Branch: `appjet`
- Official website: https://www.kofebd.com
- Stack: plain HTML, CSS and vanilla JavaScript. No build step, no dependencies, no database.

## Rollback point

**Pre-upgrade baseline: commit `524b4df42ed8ed48feb57601da15ce6d9eeee1d3`** ("Update index.html", 18 Oct 2026).

This is the state of the repository before any upgrade work started. To roll back:

- Revert the stage commits with `git revert`, or
- Restore the four original files: `git checkout 524b4df -- index.html styles.css script.js README.txt`, then redeploy.

The eight original photographs in `images/` were not modified, renamed or removed in any stage.

**Stage 3 rollback point: commit `006a9bb264011ee99ff2f4c1158e7328a96d2e2a`** (tag `stage-2-approved`).

This is the approved Stage 2 state immediately before Stage 3 work began. The worktree was clean at this commit. To roll back Stage 3 only, use `git revert` on the Stage 3 commit(s), or restore `index.html` and `styles.css` from this commit; the Stage 3 page folders (`products/`, `machines/`) and root pages (`about.html`, `training.html`, `gallery.html`, `faq.html`, `wholesale.html`, `contact.html`) can then be removed. `script.js` Stage 3 changes are limited to the navigation dropdown toggles and the separate wholesale form handler.

**Stage 4 rollback point: commit `7621a5756a5ac1b89fe5c8c69f479f63fbb637cd`** (tag `stage-3-approved`).

This is the approved Stage 3 state immediately before Stage 4 work began. To roll back Stage 4 only, use `git revert` on the Stage 4 commit(s), or restore all 15 HTML pages from this commit and remove `sitemap.xml`, `robots.txt` and `404.html`. `styles.css`, `script.js` and `images/` were not modified in Stage 4.

**Stage 5A rollback point: commit `5ea518d795c39b5c5263a62f985c5a55262b3832`** (tag `stage-4-approved`).

This is the approved Stage 4 state immediately before Stage 5A work began. To roll back Stage 5A only, use `git revert` on the Stage 5A commit(s), or restore the 15 HTML pages, `script.js` and `styles.css` from this commit and remove `images/responsive/`. The eight original photographs in `images/` were not modified, replaced or removed in Stage 5A.

## Deployed-hosting notes

- The upgrade keeps the existing URLs. `index.html` stays the homepage and every existing
  in-page anchor (`#home`, `#about`, `#products`, `#services`, `#machines`, `#gallery`, `#contact`)
  is preserved, so indexed URLs continue to resolve without redirects.
- If new pages are added in Stage 3 they use new, non-conflicting paths, so no 301 redirects
  are required. Any future change to an existing path will be documented here with its redirect.
- Stage 4 canonical URLs, sitemap and robots directives all use the confirmed domain
  `https://www.kofebd.com`. `sitemap.xml` contains exactly the 15 indexable pages and no
  invented `lastmod` dates. `robots.txt` allows crawling and references the sitemap.
- `404.html` is ready with root-relative asset paths and `noindex, follow`, but the live
  hosting platform must be configured to serve it for missing paths before it can be claimed
  as live. The site was not deployed in Stage 4, so server-level 404 behaviour is unverified.
- GA4 remains disabled because no real measurement ID was supplied. No Google Search Console
  verification tag was present in the pre-Stage 4 HTML; no verification or DNS records were changed.

## Stage history

### Stage 1 — Repairs

Files modified: `index.html`, `styles.css`, `script.js`.

Files created: `CHANGELOG.md`.

What changed:

- Completed the truncated HTML: the footer, `</body>` and `</html>` closing tags are restored.
- Connected `script.js` to the page with `defer`.
- Removed the inline `<style>` block from `index.html`; the machine-slider styles now live in
  `styles.css`.
- Rebuilt the mobile navigation toggle (correct `aria-expanded` / `aria-controls`, closes on link
  click and Escape).
- Implemented the machine slider logic (previous / next / dots) that the markup referenced but
  never had; the dots are now keyboard-accessible buttons.
- Rebuilt the enquiry form: visible labels, client-side validation with inline error messages,
  `method="post"` so visitor details never appear in a URL query string, and a correctly encoded
  WhatsApp `wa.me` message. A visible fallback link appears if the browser blocks the new tab.
  No success message is shown, because nothing is sent until the visitor presses send in WhatsApp.
- Corrected the website link to https://www.kofebd.com.
- Corrected the delivery badge to "Free delivery to customers' states within Nigeria".

### Stage 2 — Premium responsive corporate design

Files modified: `index.html`, `styles.css`, `CHANGELOG.md`.

Files created: none (no frameworks, dependencies, fonts, or additional image files).

What changed:

- **Design system (`styles.css`)**: deep navy (#0a1c37), warm cream (#fbf6ee), burnt-orange accent (#c4561a), serif display headings paired with a clean sans body stack, consistent spacing rhythm, responsive type scale, subtle hover/scroll motion with `prefers-reduced-motion` support, and `focus-visible` styles. No external font or icon requests.
- **Header and navigation**: sticky header; slim navy top contact bar with the Abuja and Enugu office addresses, phone and email; crisp KG brand lockup; underline nav states; green WhatsApp pill in the desktop nav; compact WhatsApp icon button in the tablet/mobile header; and an always-visible floating WhatsApp button. Mobile menu still closes on link click and Escape and keeps `aria-expanded` in sync.
- **Homepage hero**: full-bleed existing office photograph with navy overlay, strong headline, supporting copy, three actions (Chat on WhatsApp, Explore Products, Talk to Us), and the verified delivery statement preserved unchanged.
- **Product presentation**: Early Bell Vanilla, Strawberry and Banana as distinct cards with soft flavour tints, decorative monogram letters and flavour emoji, product tags, descriptions and enquiry links. No new product photographs were invented.
- **Company profile**: two-column About section with the existing office photograph, head office and regional office cards, and Mission / Vision / Values cards.
- **Services and training**: numbered service cards plus a navy training banner with Request Training and Ask on WhatsApp actions.
- **Machines**: existing slider and all five machine names preserved. The active slide is now a two-column card on desktop and single column at ≤820px, with a per-machine enquiry link. Previous/Next/dots/counter behaviour is unchanged.
- **Gallery**: captions added under the three existing photographs; gallery images lazy-load.
- **Contact and business sections**: dark navy contact section with a white form card; business-partner section with the existing quote. Form fields, IDs, validation and WhatsApp behaviour are unchanged from Stage 1.
- **Footer**: four-column corporate footer with company description, Explore links, Contact details (phone, email, WhatsApp, website) and both office addresses, plus the existing dynamic copyright year and a Back-to-top link.

Files/behaviours preserved: all seven in-page anchors, every `data-machine-*` hook, `#machineCounter`, form field IDs, `#enquiryStatus`, `#whatsappFallback`, `#year`, Google Search Console verification tag, all eight original photographs at their original paths, and plain HTML/CSS/JS with zero dependencies.

Tests performed in Stage 2:

- Shared `web` preset (browser route/text assertions): passed.
- Multi-viewport headless Chromium interaction check at desktop 1440×900, tablet 820×1024 and mobile 390×844: **0 failures**. Exercised: footer year; hydration of all 8 unique images across 10 placements; no horizontal overflow at any viewport (including menu open); console errors, page errors, failed requests and HTTP ≥400 all zero; mobile/tablet menu open → link click → closed + hash change, and Escape close; slider initial 1/5 → next 2/5 → slide 5/5 → wrap to 1/5 → previous wraps to 5/5 → dot 3/5; slider is 2-column desktop and 1-column mobile; empty form submit shows 4 field errors and opens nothing; short phone rejected; valid submit produces an encoded `https://wa.me/2347039493653?text=…` URL containing name, phone, interest and message, shows the fallback link, keeps the address bar free of visitor data, and displays "Nothing is sent until you press send"; delivery badge and conversion links present. Screenshots captured at all three viewports.
- Managed browser checks: desktop home passed; mobile home passed; desktop `/#products` check initially failed only because the `.product-card` selector matched all three cards (strict-mode ambiguity in the test, not an app defect) and was re-run with the unique `.product-card.vanilla` selector.
- Dependency security scan from Stage 1 still applies (`not_applicable`: zero dependency packages; no dependency files changed).

### Stage 3 — Product, service and supporting pages

Files modified: `index.html`, `styles.css`, `script.js`, `CHANGELOG.md`.

Files created (14):

- `products/early-bell-ice-cream.html`
- `products/early-bell-vanilla.html`
- `products/early-bell-strawberry.html`
- `products/early-bell-banana.html`
- `products/creamier-dela-ice-cream-powder.html`
- `machines/ice-cream-machines.html`
- `machines/soft-serve-machines.html`
- `machines/batch-machines.html`
- `training.html`
- `about.html`
- `gallery.html`
- `faq.html`
- `wholesale.html`
- `contact.html`

Rollback point: Stage 2 is tagged `stage-2-approved` at commit `006a9bb264011ee99ff2f4c1158e7328a96d2e2a`. The worktree was clean at that checkpoint. To roll back Stage 3 only, revert the Stage 3 commit(s), or restore `index.html`, `styles.css` and `script.js` from that tag and remove the new page files and folders listed above.

What changed:

- **Clarified `script.js` scope**: the approved Stage 2 checkpoint already contained the Stage 1 slider, mobile-menu and homepage enquiry logic in `script.js`. Stage 3 additions are limited to accessible navigation dropdown toggles (click, outside-click and Escape handling) and a separate validated wholesale-form handler. The existing slider, homepage enquiry form and mobile-menu behaviour were preserved.
- **Product pages**: Early Bell Ice Cream catalogue page plus dedicated Early Bell Vanilla, Strawberry and Banana pages and a Creamier Dela Ice Cream Powder page. Each has a unique description, breadcrumb, related-product links, wholesale enquiry CTA and direct WhatsApp link. Creamier Dela is presented as a powder distributed by KOFEBD in Nigeria for businesses producing their own soft-serve and batch ice cream. No ingredients, nutrition, packaging, shelf life, certification, price or unverified specification was invented.
- **Machine pages**: Ice Cream Machines, Soft-Serve Machines and Batch Machines pages. Existing machine names (Table Top Soft Serve Machine, Denver Soft Serve Machine, Batch Machine, Denver Ice Cream Machine) are preserved exactly, with existing machine photographs, descriptions, enquiry CTAs and links to relevant training.
- **Training page**: dedicated Training and Business Support page covering soft-serve machine training, batch-machine training, product handling, product costing, business support and delivery within Nigeria. No invented prices, durations, certificates or guarantees.
- **Company and customer pages**: About KOFEBD, Product Gallery, FAQ, Wholesale Enquiries and Contact Us pages using only verified business information, both office addresses, phone, email and official website.
- **Wholesale enquiry workflow**: separate wholesale form with customer name, optional business name, phone number, delivery state selection (all Nigerian states and FCT), product/service selection, quantity and optional notes. Client-side validation shows inline errors; successful preparation builds an encoded WhatsApp message, shows a fallback link and never claims the message was sent. Customer details are submitted with `POST` handling and are never placed in the page URL. Product/machine CTA links pass only a non-sensitive product name in the query string to preselect the relevant option.
- **Navigation and internal links**: grouped Products, Services, Machines and About navigation menus on desktop and mobile, with accessible disclosure buttons, Escape/outside-click close and `aria-expanded` state. Homepage product, service, machine, gallery and about sections now link to their dedicated pages. Footer Explore links updated. Existing homepage anchors `#home`, `#about`, `#products`, `#services`, `#machines`, `#gallery` and `#contact` are preserved.
- **Shared presentation and responsiveness**: `styles.css` now includes reusable inner-page hero, breadcrumb, product, machine, training, gallery, FAQ, contact and wholesale form layouts, matching the approved navy/cream/burnt-orange design system on desktop, tablet and mobile.

Tests performed in Stage 3:

- Static validation across all 15 HTML documents: **0** missing local links/assets, **0** duplicate IDs and **0** missing image alt attributes.
- Shared `web` preset: 8 key routes checked at desktop 1280px and mobile 390px — passed, including page text and key element assertions.
- Managed browser desktop interaction check (1280×800): homepage Products dropdown → Early Bell Vanilla page → wholesale CTA → empty submission shows inline validation → valid test submission shows the "Opening WhatsApp in a new tab" status and fallback link. **Passed**, with 0 console errors, 0 page errors and 0 failed network requests. One test locator was corrected because two identically labelled CTA buttons share the same selector; this was a locator ambiguity, not an application defect.
- Managed browser mobile interaction check (390×844): Open menu → Products disclosure → Early Bell Vanilla page → wholesale CTA → form submission without manually reselecting the product (proving query-string preselection) → WhatsApp status/fallback. **Passed**, with 0 console/page/network errors.
- Additional read-only browser checks and screenshots captured for Early Bell Vanilla (desktop), Soft-Serve Machines (desktop) and Training and Business Support (mobile): passed with no errors.
- Visual screenshots for the wholesale page captured at desktop and mobile; input fields are masked by the browser capture tool for privacy.
- Dependency security scan from Stage 1 remains applicable (`not_applicable`: no dependency files or packages were introduced).

Broken links found: **none**. Outstanding Stage 3 issues: **none**. The site was **not deployed** and Stage 4 was **not started**, as instructed.

### Stage 4 — Technical SEO and search visibility

Rollback point: tag `stage-3-approved` at commit `7621a5756a5ac1b89fe5c8c69f479f63fbb637cd`.

The site was **not deployed** and Stage 5 was **not started**.

Files modified (16):

- `index.html`, `about.html`, `training.html`, `gallery.html`, `faq.html`, `wholesale.html`, `contact.html`
- `products/early-bell-ice-cream.html`, `products/early-bell-vanilla.html`, `products/early-bell-strawberry.html`, `products/early-bell-banana.html`, `products/creamier-dela-ice-cream-powder.html`
- `machines/ice-cream-machines.html`, `machines/soft-serve-machines.html`, `machines/batch-machines.html`
- `CHANGELOG.md`

Files created (3):

- `sitemap.xml`
- `robots.txt`
- `404.html`

Not modified: `styles.css`, `script.js`, `images/` and all eight original photographs. No framework, dependency, database or build step was introduced.

What changed:

- **Metadata**: every page now uses `lang="en-NG"`, a unique descriptive title, a unique meta description, `robots` `index, follow`, its own canonical URL on `https://www.kofebd.com`, Open Graph tags (`og:type`, `site_name`, `locale`, `title`, `description`, `url`, `image`, `image:type`, `image:width`, `image:height`, `image:alt`), and Twitter summary metadata. Favicon and stylesheet links were preserved.
- **Headings**: descriptive H1 headings replace vague marketing headlines on the homepage (`Ice Cream Manufacturing. Wholesale Supply in Nigeria.`), Wholesale Enquiries (`Wholesale Ice Cream and Machine Enquiries`) and the Early Bell catalogue (`Early Bell Ice Cream`). All 15 pages have one H1.
- **Structured data**: each page emits one valid JSON-LD `@graph` containing `Organization` + `LocalBusiness` (verified name, URL, description, incorporation date, phone, email, brand, Abuja head office and Enugu regional office, Nigeria service area and contact point), `WebSite`, the appropriate page type (`WebPage`, `AboutPage`, `ContactPage`, `FAQPage` or `CollectionPage`), and `BreadcrumbList` for inner pages. `faq.html` carries all 10 visible questions and answers; the Early Bell catalogue carries an `ItemList` of four products; Gallery carries eight `ImageObject` entries. No `Product`, `Offer`, price, price currency, rating, review, aggregate rating, opening hours, geographic coordinates or machine specification was invented. The wrong domain `kofeb.com` appears nowhere.
- **Sitemap and robots**: `sitemap.xml` is valid XML with absolute `https://www.kofebd.com` URLs for exactly 15 indexable pages (homepage `/` plus the 14 Stage 3 pages). `robots.txt` allows all crawlers and declares `Sitemap: https://www.kofebd.com/sitemap.xml`; it does not block CSS, JS, images or key pages.
- **Internal linking and breadcrumbs**: visible breadcrumbs were corrected on About, Training, the Early Bell catalogue and Ice Cream Machines so each breadcrumb matches its schema position and URL, with parent links to the appropriate homepage section. No page is orphaned: every one of the 15 pages receives links from the other 14; all 701 local references and all seven existing homepage anchors resolve.
- **Image SEO**: all 30 `img` tags across the site now use accurate descriptive alt text and actual `width`/`height` dimensions measured from the eight original photographs. Paths and files were unchanged; no stock image was introduced.
- **404 page**: `404.html` uses the existing header/footer design with root-relative asset and navigation URLs, a single H1, helpful links to key pages, and `noindex, follow`; it deliberately has no canonical or JSON-LD. Actual serving of this page for missing paths depends on the hosting platform and is unverified because deployment was not permitted.
- **Analytics**: GA4 remains disabled. No measurement ID was invented and no `gtag`, Google Tag Manager or analytics script exists in any page or `script.js`.

Stage 4 validation results:

- Custom static validation across all 15 pages plus `404.html`: **0 errors, 0 warnings**. Verified balanced document structure, unique titles (15/15) and descriptions (15/15), canonical/OG/Twitter consistency, valid JSON-LD parsing with all internal `@id` references resolved, schema restrictions (no forbidden product/offer/review fields), visible breadcrumbs matched to `BreadcrumbList`, H1 counts, image alt and dimension presence, all image files and local references (701), all homepage anchors preserved, all eight original photos referenced, sitemap XML and exact 15-URL set, robots syntax, 404 noindex/asset checks, and absence of GA/GSC vendor tokens.
- Managed browser desktop workflow (1280×800): passed. Homepage heading, machine slider counter `1 / 5` → next slide (`2 / 5`, Batch Machine), empty enquiry validation message, populated enquiry form with `Early Bell Ice Cream`, WhatsApp preparation message and visible fallback link; **0 page errors, 0 console errors, 0 network failures**.
- Managed browser mobile workflow (390×844): passed. Menu toggle opens navigation, navigates to Wholesale Enquiries, confirms the heading, validates an empty wholesale form, prepares a populated enquiry (`Test Business`, `Lagos`, `Early Bell Vanilla`, `10 cartons`) with the WhatsApp fallback visible; **0 page errors, 0 console errors, 0 network failures**.
- One earlier browser attempt failed only because the test expected `1 / 4` while the app correctly renders `1 / 5` for its five slides; it showed zero page/console/network errors. A fresh check with the correct counter passed. This was a test expectation mismatch, not an application defect.

Sitemap URL list (15):

- `https://www.kofebd.com/`
- `https://www.kofebd.com/about.html`
- `https://www.kofebd.com/products/early-bell-ice-cream.html`
- `https://www.kofebd.com/products/early-bell-vanilla.html`
- `https://www.kofebd.com/products/early-bell-strawberry.html`
- `https://www.kofebd.com/products/early-bell-banana.html`
- `https://www.kofebd.com/products/creamier-dela-ice-cream-powder.html`
- `https://www.kofebd.com/machines/ice-cream-machines.html`
- `https://www.kofebd.com/machines/soft-serve-machines.html`
- `https://www.kofebd.com/machines/batch-machines.html`
- `https://www.kofebd.com/training.html`
- `https://www.kofebd.com/gallery.html`
- `https://www.kofebd.com/faq.html`
- `https://www.kofebd.com/wholesale.html`
- `https://www.kofebd.com/contact.html`

Remaining / outstanding items:

- Google Search Console verification and DNS were not modified. No new GA4 measurement ID was supplied, so analytics remains disabled.
- The custom 404 page is in the repository but live 404 routing was not tested and requires host configuration after an approved deployment.
- Rich-result eligibility and Google indexing/rankings are not guaranteed and were not promised; structured data uses only verified information.

### Stage 5A — Conversion, performance and analytics foundation

Owner decisions applied: Decision 1 approved Stage 5A; Decision 2 held all new response-time, payment, delivery-procedure and order-confirmation claims (no such claims were added); Decisions 3–12 used the conservative safe defaults. GA4 remains disabled and nothing was deployed.

**Created (30 files):** `images/responsive/` derivatives only — `office-{480,960,1280}.{avif,webp,jpg}` plus `{400.jpg,400.webp,689.webp}` for each of the seven other photographs. The eight original photographs are untouched.

**Modified:** `script.js`, `styles.css`, `index.html`, `contact.html`, `training.html`, `products/early-bell-ice-cream.html`, `products/early-bell-vanilla.html`, `products/early-bell-strawberry.html`, `products/early-bell-banana.html`, `products/creamier-dela-ice-cream-powder.html`, `machines/ice-cream-machines.html`, `machines/soft-serve-machines.html`, `machines/batch-machines.html`, `CHANGELOG.md`.

**Changes:**

- **Analytics foundation, disabled by default.** `script.js` defines an empty `GA4_MEASUREMENT_ID` placeholder. No Google tag loads while it is empty or not a valid `G-` ID. When a real ID is supplied the loader remains gated behind the existing consent-safe configuration; until then no analytics request is made. A small `trackIntent()` helper emits privacy-safe intent events (`interest_select`, `whatsapp_cta_click`, `tel_click`, `email_click`, `whatsapp_enquiry` when the customer opens the prepared message, `enquiry_form_error` without field values). No names, phone numbers, states, quantities or other customer-entered values are sent.
- **Enquiry context carried by allow-listed values.** Homepage, contact and product/machine links can preselect an interest/product option only when the value exactly matches an existing option in the form; unknown values are ignored. Select labels and the existing form validation are unchanged.
- **Standardised conversion blocks.** The five product pages, three machine pages and training page now share one enquiry block: form enquiry button, WhatsApp button with a prefilled product/machine message, and visible call/email alternatives. Machine cards that lacked a WhatsApp action on the Denver Ice Cream Machine, Table Top Soft Serve Machine and Denver Soft Serve Machine cards were given matching WhatsApp buttons.
- **Performance / Core Web Vitals.** The homepage hero is a responsive `<picture>` (AVIF → WebP → JPEG) with an AVIF preload and high fetch priority instead of a CSS background image. All 30 remaining photograph placements use `<picture>` with WebP/JPEG `srcset`, `sizes`, explicit width/height, and below-the-fold `loading="lazy"` plus `decoding="async"`. No framework, dependency, build step or database was added.
- **Verified wording preserved.** The delivery statement remains "Free delivery to customers' states within Nigeria". The FAQ delivery answer already used this wording, so `faq.html` was not modified.

**Tests:** static HTML/asset/reference validation, JavaScript syntax check, HTTP route checks and a managed-browser journey on the homepage and wholesale form (see Stage 5A report).

### Stage 5B — Resources hub, office strengthening, directions and NAP consistency (current)

Owner approval applied: Stage 5B only. Stage 5A preserved; GA4 remains disabled; no deployment; no international landing pages; no DNS or Search Console verification changes; no invented specifications, ingredients, prices, certifications, delivery promises or testimonials.

**Created on appjet (1 public file):**

- `guides/index.html` — public Resources hub, indexable and included in `sitemap.xml`. It lists the three guides as "Editorial review in progress" without linking to draft URLs, and links to existing wholesale, product, machine, training, FAQ and contact pages.

**Modified:** `index.html`, `about.html`, `contact.html`, `faq.html`, `gallery.html`, `wholesale.html`, `training.html`, `404.html`, the five `products/*.html` pages, the three `machines/*.html` pages, `styles.css`, `script.js`, `sitemap.xml`, `CHANGELOG.md`.

**Changes:**

- **Resources hub.** Added a public hub at `guides/index.html` using the existing header, footer, WhatsApp action and design system. The hub introduces the three guides in editorial review without publishing or linking them, and provides links to existing product, machine, training, FAQ, wholesale and contact pages.
- **Three unpublished guide drafts kept outside deployment.** The full draft source was removed from the deployable `appjet` branch and preserved on the separate non-deployed review branch `stage-5b-draft-guides-review` at commit `64cd084840a687d196a7ff11a8b2a15b62e9fb2e`. Drafts remain absent from the sitemap and are not linked from any public page.
- **Strengthened verified offices.** The contact page office section explains the Nigeria operating base and both verified offices, and every page footer now gives the full verified office addresses with Google Maps directions links. Office cards retain only verified names and addresses.
- **Google Maps directions links.** Added keyless `https://www.google.com/maps/dir/?api=1&destination=...` links for No. 23 Sabon Geri, Abuja, Nigeria and 400 Agbani Road, Enugu, Nigeria, with `target="_blank"`, `rel="noopener noreferrer"` and explicit accessible labels. No interactive iframe or API key was added.
- **NAP standardisation.** Business name is standardised to "KOFEBD Global Resources" (including brand `aria-label` values), visible phone display is standardised to "0703 949 3653" (existing `tel:+2347039493653` links preserved), address is standardised to "No. 23 Sabon Geri, Abuja, Nigeria" and "400 Agbani Road, Enugu, Nigeria", and JSON-LD street address uses "No. 23 Sabon Geri". Footer explore lists include the Resources hub.
- **Analytics event hook.** Added `office_directions_click` click tracking for the directions links through the existing disabled-by-default analytics helper; no analytics request occurs while `GA4_MEASUREMENT_ID` is empty.
- **Sitemap.** Added `https://www.kofebd.com/guides/` only. Draft guides are excluded.

**Tests:** static HTML/tag-balance/local-asset/JSON-LD/heading checks on all 20 HTML documents; NAP variant audit; draft isolation checks; HTTP route and asset checks; managed-browser checks on the Resources hub, contact directions links and a draft guide; desktop and mobile layout checks. See Stage 5B report for results and limitations.

#### Stage 5B correction — Draft guides removed from deployable branch

Owner correction applied. No deployment, GA4 activation, guide publication, DNS/Search Console change or Stage 5C work.

**Rollback point:** tag `stage-5b-accepted` at commit `64cd084840a687d196a7ff11a8b2a15b62e9fb2e`.

**Removed from appjet:** `guides/how-to-start-an-ice-cream-business-in-nigeria.html`, `guides/ice-cream-powder-wholesale-buying-guide.html`, `guides/soft-serve-or-batch-ice-cream-machine.html`.

**Modified:** `guides/index.html`, `CHANGELOG.md`.

**Review artifact:** complete draft HTML source preserved on the separate non-deployed branch `stage-5b-draft-guides-review` at commit `64cd084840a687d196a7ff11a8b2a15b62e9fb2e`. The review branch is not the deployable `appjet` branch.

**Changes:** removed the three draft HTML pages from the deployable branch so they cannot be served as public URLs; kept the Resources hub public and clearly stated that the guides are undergoing editorial review and the draft pages are kept outside the website; preserved all other Stage 5B files and behaviour.

**Tests:** static validation passed for all 17 remaining HTML documents (structure, single H1, image alt text, local references, JSON-LD); the sitemap has 16 URLs with no draft URLs; no draft URL appears in public site files; the three removed files are absent from `appjet`; and the review branch `stage-5b-draft-guides-review` points to the pre-correction commit containing all three drafts. Managed browser checks passed for the Resources hub editorial-review text, contact-page Google Maps directions text, and HTTP 404 for all three removed draft URLs. The homepage readiness assertion timed out in two managed-check attempts on unchanged homepage code, which remained covered by the earlier Stage 5B route suite.

### Stage 5C — Privacy foundation (owner review; GA4 remains disabled)

Owner confirmations applied: privacy contact `kofebdglobalresource@gmail.com`; Abuja and Enugu offices are staffed and open to customers; explicit opt-in analytics consent; initial 2-month retention preference; Google Signals and advertising personalisation disabled; enquiry-intent-only conversion measurement; GA4 remains disabled. No deployment, DNS or Search Console change was made.

**Rollback point:** branch `stage-5c-privacy-baseline` at commit `dd9dfd56e20513f440189004a028e9cfbd8a29a8` (also review branch `stage-5c-privacy-review`).

**Modified:** `script.js`, `CHANGELOG.md`.

**Changes:**

- Analytics loader now requires all three conditions: valid `GA4_MEASUREMENT_ID` (still empty), `ANALYTICS_PRIVACY_NOTICE_APPROVED === true` (still false), and explicit stored opt-in. No Google Tag Manager container is used.
- Added `window.KOFEBDConsent` (`getConsent`, `analyticsConfigured`, `analyticsActive`, `grant`, `withdraw`). Consent is stored as only `granted`/`denied` under `kofebd_analytics_consent_v1`; the default is undecided and no analytics loads.
- Withdrawal sets `ga-disable-<ID>`, revokes Google consent signals, removes the GA4 script, clears `_ga` cookies and empties `dataLayer`; the denied preference persists and blocks future loads. Google Signals, ad storage, ad user data and ad personalization are denied/disabled.
- Analytics events use a fixed allow-list and sanitised page path; customer-entered enquiry values are never sent. Removed `interest` and `product` values from `whatsapp_intent_prepared` events.
- Privacy notice draft was prepared for owner review only and is not published on `appjet`; no privacy page, footer link or consent banner was added until approved wording exists.

**Tests:** focused Chromium regression passed baseline disabled GA4, no-load-before-consent, grant/gated gtag with test-only ID, sanitized enquiry event, withdrawal, denied reload persistence, contact form handoff, mobile navigation, no unexpected storage/transmission and no analytics requests; `node --check script.js` passed; static checks confirm empty GA4 ID, false approval flag, no analytics tags in HTML and no privacy drafts on `appjet`.

#### Stage 5C — No-JavaScript form-submission protection (awaiting owner review)

Prevents unintended native form submissions when JavaScript is unavailable, blocked or fails to initialize. No deployment, GA4 activation, privacy notice publication, DNS, Search Console or storage change.

**Rollback point:** tag `stage-5c-form-protection-baseline` at commit `aad591b40daa8ba96c9734b3967171009c1bcabc`.

**Modified:** `index.html`, `contact.html`, `wholesale.html`, `script.js`, `styles.css`, `CHANGELOG.md`.

**Changes:**

- The three enquiry forms (`#enquiryForm` on `index.html` and `contact.html`, `#wholesaleForm` on `wholesale.html`) now wrap their fields in a `<fieldset class="form-fieldset" data-form-fieldset disabled>` that is disabled by default, so the native POST can never be triggered without JavaScript. The existing `method="post"`, actions, field names, IDs, labels, autocomplete values, validation rules, option values, error messages, accessibility attributes and native submit buttons are unchanged.
- A JavaScript-required notice (`data-form-js-notice`) is rendered before the disabled fieldset. It states that the form is unavailable and nothing has been submitted, and provides working direct WhatsApp (`https://wa.me/2347039493653`), telephone (`tel:+2347039493653`) and email (`mailto:kofebdglobalresource@gmail.com`) links.
- `script.js` enables each fieldset and hides its notice only after every field handler and the submit handler have been attached and the required controls are present. If `script.js` fails to load, throws, or required controls are missing, the controls stay disabled and the notice stays visible. `event.preventDefault()` remains the first action in both submit handlers, and the WhatsApp handoff plus popup-blocked fallback are unchanged. Nothing is reported as sent before the visitor presses send inside WhatsApp.
- The earlier `<noscript>` paragraphs were removed because the always-present notice now covers both JavaScript-disabled and script-failure states without duplicating the message.
- Styles added for the notice, its contact link row, the fieldset layout reset and the visually hidden fieldset legend.

**Tests:** see Stage 5C form-protection report for Chromium results across JavaScript-disabled, script-blocked, simulated-initialization-failure, JavaScript-enabled, accessibility, privacy and desktop/mobile viewport checks.

### Stage 5D-A — Accessibility and HTML semantics

Owner-authorised Stage 5D-A completed. No deployment, GA4, privacy, DNS, hosting or content/business/SEO metadata changes.

**Rollback point:** tag `stage-5d-a-baseline` at commit `1d34d0d2a4fe4e83cd77cb9c3bd89d61c476ce1a`. To roll back Stage 5D-A only, revert the Stage 5D-A commit(s) or restore the 17 HTML documents and `styles.css` from that commit.

**Modified:** all 17 HTML documents (`index.html`, `about.html`, `contact.html`, `faq.html`, `gallery.html`, `training.html`, `wholesale.html`, `404.html`, `guides/index.html`, `products/early-bell-ice-cream.html`, `products/early-bell-vanilla.html`, `products/early-bell-strawberry.html`, `products/early-bell-banana.html`, `products/creamier-dela-ice-cream-powder.html`, `machines/ice-cream-machines.html`, `machines/soft-serve-machines.html`, `machines/batch-machines.html`), `styles.css`, `CHANGELOG.md`.

**Changes:**

- Added one `<a class="skip-link" href="#main-content">Skip to main content</a>` as the first element after `<body>` on every document (17/17).
- Added `id="main-content" tabindex="-1"` to the single `<main>` element on every document (17/17), using `<main id="main-content" tabindex="-1">`, so the skip link has a focusable target.
- Changed the three footer column headings from `<h4>` to `<h3>` in every document, removing the h2 → h4 heading-level jump; the `.footer-col h4` rule became `.footer-col h3` (`margin: 0 0 18px; line-height: inherit`) so visual styling is unchanged.
- Added `.skip-link` styles: absolutely positioned off-screen at top-left until keyboard-focused, then `.skip-link:focus` / `:focus-visible` slides it into view with the existing accent outline; added `main#main-content` scroll margin and suppressed the focus outline on the focus target.
- Added `aria-current="page"` to the homepage active navigation item (`Home` in `#primaryNav`) only.
- No JavaScript (`script.js`), form markup, SEO metadata, canonical/OG/JSON-LD, business/product information, analytics/consent code, privacy or guide files were modified.

**Tests:** Chromium (Playwright) verification at desktop 1280×900 and mobile 390×844 across all 17 documents: skip link hidden before focus, first Tab focuses it, `:focus-visible` + 3px outline + on-screen position confirmed, Enter moves focus to `main#main-content` with hash `#main-content`, next Tab lands inside main content; 0 console/page/network errors; no horizontal overflow; footer h3 count 3 and 0 h4; heading order no jumps. Static crawl: 0 broken internal links, assets, srcset entries or anchors (127 anchors checked); all 17 internal page URLs HTTP 200. Desktop dropdown (open/aria-expanded/submenu visible/Escape close/outside-click close) and machine slider; mobile menu toggle, dropdown, Escape close + focus return, link click close all preserved. Stage 5C no-JavaScript form-protection regression: all 21 groups passed (JS disabled, script blocked, init failure, JS enabled handoff, privacy/no GA4, desktop and mobile, no overflow, no console errors).

### Stage 5D-B — Image loading and performance priorities

Owner-authorised Stage 5D-B completed. No deployment, GA4, privacy, DNS, hosting, content, business or SEO metadata changes.

**Rollback point:** tag `stage-5d-b-baseline` at commit `bc8d8bfdd85bbff3d210db0d326bb0fceaef8ce7`. To roll back Stage 5D-B only, revert the Stage 5D-B commit(s) or restore the six HTML documents below from that commit.

**Modified:** `about.html`, `gallery.html`, `training.html`, `machines/ice-cream-machines.html`, `machines/soft-serve-machines.html`, `machines/batch-machines.html`, `CHANGELOG.md`. No CSS, JavaScript, image binaries, image paths, responsive variants, metadata or other pages were changed.

**Changes:**

- `about.html`: primary `images/abuja-office.jpg` set to `loading="eager"` and `fetchpriority="high"`.
- `gallery.html`: first photo `images/reception.jpg` set to `loading="eager"` and `fetchpriority="high"`. The remaining seven gallery photos (including responsive variants) stayed lazy.
- `training.html`: `images/training.jpg` set to `loading="eager"` and `fetchpriority="high"`.
- `machines/ice-cream-machines.html`: first two machine photographs set to `loading="eager"` with `fetchpriority="high"` on the primary `../images/soft-serve-machine.jpg`; the later batch-machine photo stayed lazy.
- `machines/soft-serve-machines.html`: the two above-fold machine photographs set to `loading="eager"` with `fetchpriority="high"` on the primary `../images/soft-serve-machine.jpg`; the training photograph stayed lazy.
- `machines/batch-machines.html`: the two above-fold machine photographs set to `loading="eager"` with `fetchpriority="high"` on the primary `../images/batch-machine.jpg`; the later batch-machine photo stayed lazy.
- The homepage hero already had eager loading, `fetchpriority="high"` and its preload; it was not modified. Across all pages, `fetchpriority="high"` appears only on the six measured primary/LCP images (one per image-led page, plus the existing homepage hero).
- All 17 documents already had `alt`, `width`, `height`, `decoding` and valid responsive `srcset` descriptors; no dimension, path, file-quality or compression changes were needed or made. Below-the-fold images remain lazy everywhere.

**Tests:** Chromium (Playwright) at desktop 1280×900 and mobile 390×844 across the seven pages with content images (baseline clean archive of `stage-5d-b-baseline` vs post-change workspace): 31/31 `<img>` tags match browser DOM, all have `alt`, `width` and `height`, no external image origin, all laid-out images complete with `naturalWidth > 0`; above-fold image/viewport instances eager (10), below-fold instances lazy (17); `fetchpriority="high"` only on the six measured primary images; 0 console/page/network errors; CLS 0; initial and final image bytes/requests unchanged. Lab LCP readings are from a single unthrottled local Chromium run and varied run-to-run, so they are indicative only, not Lighthouse or field Core Web Vitals. Full Stage 5D-A regression: all 17 pages desktop/mobile, 127 anchors, navigation, slider, links, skip links and 0 errors passed; all 21 Stage 5C form-protection groups passed.

**Limitations:** No production Lighthouse/CrUX field data was collected because the site was not deployed. Image binaries, formats and bytes are unchanged by design; the optimisation is limited to loading priority, eager/lazy placement and preserved dimensions.

### Stage 5D-C — Technical SEO and metadata polish

Stage 5D-C completed. No deployment, GA4 activation, privacy/legal, form-protection, content, business or dependency changes.

**Rollback point:** tag `stage-5d-c-baseline` at commit `20f662dece963e62735a2231a140b4a3cdcd35ef`. To roll back Stage 5D-C only, revert the Stage 5D-C commit(s) or restore the modified HTML documents and `sitemap.xml` from that commit.

**Modified:** all 17 HTML documents (`404.html`, `about.html`, `contact.html`, `faq.html`, `gallery.html`, `guides/index.html`, `index.html`, `machines/batch-machines.html`, `machines/ice-cream-machines.html`, `machines/soft-serve-machines.html`, `products/creamier-dela-ice-cream-powder.html`, `products/early-bell-banana.html`, `products/early-bell-ice-cream.html`, `products/early-bell-strawberry.html`, `products/early-bell-vanilla.html`, `training.html`, `wholesale.html`), `sitemap.xml`, `CHANGELOG.md`. No CSS, JavaScript, image, `robots.txt`, privacy/legal or other asset changes.

**Changes:**

- Added `<meta name="theme-color" content="#0a1c37">` to all 17 HTML documents, matching the site's primary brand navy.
- Set `guides/index.html` to `<meta name="robots" content="noindex, follow">`, shortened its meta description to 156 characters and aligned its Open Graph and Twitter title/description with the page metadata. The Resources hub remains accessible at HTTP 200 and keeps its canonical URL.
- Removed `https://www.kofebd.com/guides/` from `sitemap.xml`; the sitemap now contains exactly the 15 canonical business pages. `robots.txt` remains `Allow: /` with the sitemap reference.
- Corrected three breadcrumb parent links to resolve to the homepage sections: `training.html` Services (`../#services`), `products/early-bell-ice-cream.html` Products (`../#products`), and `machines/ice-cream-machines.html` Machines (`../#machines`). Breadcrumb structured data and visible breadcrumbs now match.
- Preserved canonical URLs, unique titles and descriptions, Open Graph image dimensions/type/alt (office image 1477×1536; other business images 689×1536), `summary` Twitter cards, Organization/LocalBusiness, WebSite, page, BreadcrumbList and FAQPage JSON-LD (10 questions/answers), homepage `aria-current="page"` on Home (`#home`), verified business information, and the GA4-disabled state.
- No new location pages, prices, certifications, reviews, specifications, delivery promises or dependencies were introduced.

**Tests:** `run_tests` passed (`STATIC_OK`/`BROWSER_OK`): static validation of all 17 HTML documents and 1,064 local links/assets; 15 sitemap URLs; 16 JSON-LD pages; unique titles/descriptions/canonicals; Open Graph, Twitter, theme-colour, robots and canonical consistency; breadcrumb schema versus visible breadcrumbs; FAQ schema versus visible questions; homepage `aria-current`; GA4 disabled. Chromium (Playwright) at desktop 1280×900 and mobile 390×844 passed all 17 routes with zero console/page/network errors, zero analytics requests or scripts, zero POST requests, no browser storage keys and no horizontal overflow; layout image loading, mobile navigation toggle and corrected breadcrumb URL resolution were checked. All Stage 5C form-protection groups passed (JS off, `script.js` blocked, `script.js` initialisation throw, and JS on across homepage, contact and wholesale enquiries) with effectively disabled fields and visible notice when JS is unavailable, and no POST/popup/storage/analytics activity. The first browser harness run failed only because its assertion read each child control's own `disabled` property instead of the effective `:disabled` state inside a disabled fieldset; the corrected assertion passed all scenarios.

**Limitations:** Local static and Chromium verification only; no deployment was performed, so live hosting behavior, Search Console state and production Lighthouse/CrUX field data were not measured. Lab results do not promise search rankings or traffic.

### Stage 5D-D — Final documentation and hosting readiness assessment

Stage 5D-D completed as a documentation and hosting-readiness stage only. No production deployment, DNS change, hosting-account change, GA4 activation, privacy/legal work, new page, business claim, dependency, framework, customer-form change or WhatsApp workflow change was made.

**Rollback point:** branch `stage-5d-d-baseline` at commit `8eaaa95d32771f878a4e8e7127098bec9927c4d2` (the Stage 5D-C accepted `appjet` HEAD).

**Changed:** removed outdated `README.txt`; created `README.md` and `DEPLOYMENT.md`; updated `CHANGELOG.md`. No HTML, CSS, JavaScript, image, sitemap, robots, form, metadata or business-content files changed.

**Changes:**

- Replaced the outdated four-file `README.txt` with `README.md` covering the plain HTML5/CSS/vanilla-JavaScript architecture, full directory and 17-document structure, existing website features, progressive-enhancement form protections and data flow, local preview (`python3 -m http.server 8000`), local QA expectations, platform-neutral hosting requirements, verified hosting note, deployment prerequisites, rollback guidance and Stage 5D-D status.
- Added `DEPLOYMENT.md` with the hosting-platform evidence, a production-versus-repository comparison, custom 404 readiness, runtime and cache requirements, deployment prerequisites, a proposed deployment sequence (not executed), post-deployment verification, rollback references and unresolved deployment prerequisites.
- Hosting evidence: `https://www.kofebd.com/` responses report `server: Vercel`, Vercel cache headers and `x-vercel-id`; DNS resolves to Vercel address space/`vercel-dns.com`; a missing production path returns Vercel's default `404` (`text/plain`, `x-vercel-error: NOT_FOUND`). Confidence that production is served by Vercel is high.
- Production versus repository: production served the older pre-upgrade single-page site (20,049-byte response, `last-modified` 21 Dec 2026, no `script.js` or JSON-LD and only legacy homepage anchors), while the approved `appjet` repository contains the upgraded 17-document site. Production does not match the approved repository state and was not changed.
- 404 readiness: `404.html` at the repository root is a complete custom not-found document with base-path-safe root-relative assets and links. Vercel's official documentation (`https://vercel.com/docs/routing/custom-404-pages`) confirms that a root `404.html` is served automatically with HTTP 404 for unmatched paths; therefore no `vercel.json` or other hosting configuration was needed or added. The actual Vercel project-to-repository connection and production branch remain owner prerequisites to confirm.

**Tests:** `run_tests` passed:

- `node --check script.js` passed.
- `STATIC_OK`: 17 HTML documents, 1,064 local links/assets, 15 sitemap URLs, 16 JSON-LD pages; Open Graph, Twitter, theme-colour, canonical, robots, breadcrumb, FAQ, homepage `aria-current` and GA4-disabled checks passed; `404.html` validated.
- `DOCS_OK`: README/DEPLOYMENT claims and local Markdown links validated; only README.txt → README.md + DEPLOYMENT.md changed; no site code, config or dependency changes.
- Stage 5C form-protection suite: **all 21 groups passed** (JavaScript disabled, `script.js` blocked, initialization failure, mobile no-JS, JavaScript-enabled form validation/WhatsApp handoff, privacy, navigation/slider/images/footer/year and overflow checks) across homepage, contact and wholesale forms.
- Chromium desktop 1280×900 and mobile 390×844: all 17 routes passed with zero console/page/network errors, zero analytics requests or scripts, zero POST requests, no browser storage keys and no horizontal overflow; mobile menu and breadcrumb resolution verified.

**Limitations:** No deployment or external production-hosting configuration change was performed. The exact Vercel project owner, production branch mapping and build/output settings must be confirmed in the owner's Vercel account before any deployment. Local lab checks are not production Lighthouse/Core Web Vitals field data.

### Next stages

- Deployment approval — owner review of `DEPLOYMENT.md`, confirmation of Vercel project/branch settings and explicit deployment approval (no deployment has been executed)
- Stage 5C — performance, accessibility and quality assurance implementation (awaits approval)
- Privacy notice — owner and legal review of the draft; publish approved notice and consent UI before any GA4 activation
- Guide publication — the three drafts stay unpublished until the owner reviews and approves their content
- GA4 activation — awaits owner-approved privacy notice, consent interface, real measurement ID and explicit approval
