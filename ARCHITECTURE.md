# Architecture
## Overview
    action or typing -> handler (A / IN / FN) -> put() -> docs (memory)
                                                  |-> localStorage mirror
                                                  |-> send queue -> database
                                                  '-> render() -> morph the page in place
    database snapshot -> merge with unsent edits -> render()

## Files, in load order
| File | Job |
|---|---|
| `store.js` | defaults, saving and sync, dates, money, streaks, recurring plans |
| `scene.js` | the 5 illustrated places, tinted for 5 times of day |
| `pages-day.js` | shared UI helpers, Today, Calendar, day dialog, habits |
| `pages-life.js` | Health, Goals, Finances, Content |
| `pages-year.js` | Vision board, Year in balloons, Monthly review, Settings, backup, calendar file |
| `pages-work.js` | Career, Purchases, first-run examples |
| `pages-extra.js` | Travel map, Focus, Insights, Search dialog, extra PDF sections |
| `report.js` | monthly PDF report |
| `app.js` | routing, rendering, events, dialog, toast, confetti, start-up |
| `planner.css` | themes, glass cards, layout, phone rules |

The scripts share one global scope, so order matters.

## Rendering
Each page is a function in `PAGE` that returns HTML. `morph()` updates the live DOM to match,
so typing, focus and scroll position survive a save. `data-k` marks items that can move.
Dialogs are functions in `M`.

## Events
One listener per event type on `document`:
- `data-a="name:arg"` runs `A.name(arg)` on click
- `data-in="name:arg"` runs `IN.name(element, arg)` while typing
- `data-f="name:arg"` runs `FN.name(values, form, arg)` on submit

## Saving
- One document per day, per month and per item, so devices rarely overwrite each other.
- Unsent edits are tracked by field and kept in localStorage until the database accepts them.
- Failed writes are retried. The side menu shows the save state.
- Two devices editing the same field: the last write wins.

## Browser-only records
Ids matching `LOCAL` in `store.js` (Career, Purchases, Travel, Focus) go to their own localStorage key and are
never queued for the database. Travel photos are in IndexedDB. `seed()` runs once per browser and after a reset.

## Platform capabilities (claude.ai)
`db` (entries), `user` (private path `data/users/<id>`), `assets` (photos), `downloads` (files).
Each may be missing, and the app carries on without it.

## Themes and layout
`body` carries `data-pal` (7 colour themes), `data-phase` (5 times of day) and `data-tone` (light or dark).
Above 1080px there is a full side menu, 701 to 1080px an icon rail, up to 700px a bottom bar.

## PDF report
Pages are drawn on a canvas and wrapped as JPEG images in a hand-written PDF. This prints ₹, emoji
and Hindi with no library, but the text cannot be selected or searched.

## Limits
- Reminders show only while the planner is open. The calendar file gives phone alerts.
- A backup holds vision board photo positions, not those photos. Travel photos are included.
