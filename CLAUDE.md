# Notes for Claude

A single-user 2027 life planner. Plain scripts, no build, no dependencies. See ARCHITECTURE.md.

## Commands
- Run: `python3 -m http.server 8000 --directory src` and open `/local.html`
- Syntax check: `for f in src/*.js; do node --check "$f"; done`
- Smoke test: `python3 tests/smoke.py` (needs Python Playwright)

## Rules
- Change only what was asked.
- No sample data. Only the owner's own answers are built in (`DEF` in `src/store.js`).
- Everything a person types must be editable and deletable.
- Past days' water is view-only.
- Keep data backward compatible: never rename document ids or fields without converting old data.
- Escape every saved value with `esc()` before it goes into HTML.
- Write through `put` / `drop` (or `putDay`, `putMon`, `setS`, `setC`), never change `docs` directly.
- Store photos as asset ids, never as base64 in documents.
- Check 320px, 390px, 768px and desktop, in light and night themes.
- Fonts: Fraunces (headings), Manrope (text), Doto (big numbers).
- `local.html` is `index.html` plus one `standalone.js` script tag. Keep them in step.
