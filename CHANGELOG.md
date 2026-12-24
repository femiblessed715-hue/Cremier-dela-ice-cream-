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

## Deployed-hosting notes

- The upgrade keeps the existing URLs. `index.html` stays the homepage and every existing
  in-page anchor (`#home`, `#about`, `#products`, `#services`, `#machines`, `#gallery`, `#contact`)
  is preserved, so indexed URLs continue to resolve without redirects.
- If new pages are added in Stage 3 they use new, non-conflicting paths, so no 301 redirects
  are required. Any future change to an existing path will be documented here with its redirect.

## Stage history

### Stage 1 — Repairs (current)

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

### Next stages

- Stage 2 — Premium responsive corporate design
- Stage 3 — Product, service and supporting pages (only where distinct content exists)
- Stage 4 — Technical and on-page SEO (GA4 prepared, disabled until a real measurement ID is supplied)
- Stage 5 — Performance, accessibility and quality assurance
