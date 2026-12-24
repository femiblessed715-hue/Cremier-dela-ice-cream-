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

## Deployed-hosting notes

- The upgrade keeps the existing URLs. `index.html` stays the homepage and every existing
  in-page anchor (`#home`, `#about`, `#products`, `#services`, `#machines`, `#gallery`, `#contact`)
  is preserved, so indexed URLs continue to resolve without redirects.
- If new pages are added in Stage 3 they use new, non-conflicting paths, so no 301 redirects
  are required. Any future change to an existing path will be documented here with its redirect.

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

### Stage 2 — Premium responsive corporate design (current)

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

### Next stages

- Stage 3 — Product, service and supporting pages (only where distinct content exists)
- Stage 4 — Technical and on-page SEO (GA4 prepared, disabled until a real measurement ID is supplied)
- Stage 5 — Performance, accessibility and quality assurance
