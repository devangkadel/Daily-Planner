# Notes for Claude

A single-user 2027 life planner with 15 pages; Search is a dialog on Today. Plain scripts, no build, no dependencies. See ARCHITECTURE.md.

## Commands
- Run: `python3 -m http.server 8000 --directory src` and open `/local.html`
- Syntax check: `for f in src/*.js; do node --check "$f"; done`
- Smoke test: `python3 tests/smoke.py` (needs Python Playwright)

## Deploy
- A push to `main` runs `.github/workflows/deploy.yml`: test, build `_site` from `src/`, publish to GitHub Pages.
- The build publishes `local.html` as the site's `index.html`.

## Rules
- Ids matching `LOCAL` in `store.js` stay in the browser. Never send them to the database.
- Change only what was asked.
- Keep personal data out of the code. Defaults are placeholders (`DEF` in `src/store.js`); the only examples are the
  two Career records made by `seed()`.
- Everything a person types must be editable and deletable.
- Past days' water is view-only.
- Keep data backward compatible: never rename document ids or fields without converting old data.
- Escape every saved value with `esc()` before it goes into HTML.
- Write through `put` / `drop` (or `putDay`, `putMon`, `setS`, `setC`), never change `docs` directly.
- Store photos as asset ids, never as base64 in documents.
- Check 320px, 390px, 768px and desktop, in light and night themes.
- Fonts: Fraunces (headings), Manrope (text), Doto (big numbers).
- `local.html` is `index.html` plus one `standalone.js` script tag. Keep them in step.
