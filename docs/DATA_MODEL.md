# Data model

## Synced records
Stored under `data/users/<user id>/`. Locally, all of it sits in localStorage key `life-planner-2027`.
Dates are `YYYY-MM-DD`. All fields are optional unless the app sets them.

| Document id | Holds | Fields |
|---|---|---|
| `core` | profile and lists | `name, word, goals[], habits[], jars[], cats[], bills[], gro[], bh, set{}` |
| `d-<date>` | one day | `hab{}, hn, todos[], mood (1-5), jr, hl, water, sleep, steps, wo[], me_b, me_l, me_d, me_s, en, kg, seen{}` |
| `m-<YYYY-MM>` | one month | `nos{}, rate, well, proud, ins, mov, notes, ach[], pri[], word` |
| `p-<id>` | calendar plan | `t, d, time, end, rep, until, c, n, ex[]` |
| `t-<id>` | income or spending | `y (in/out), n, a, d, c, b` |
| `j-<id>` | savings jar entry | `j, a, d` |
| `c-<id>` | content post | `t, pf, st (0-3), d, url, n, done` |
| `l-<id>` | learning item | `t, ty, st (0-2), by, pr, url, n, done, rt` |
| `v-<id>` | vision board item | `k, x, y, r, s, z, t, c, src` |

## Lists inside `core`
- goal: `id, n, e, v, max, u, st, due, why, steps[{id,t,d}], log{month: percent}`
- habit: `id, n, e, c`
- jar: `id, n, g` · category: `id, n, l, c` · bill: `id, n, a, day, c` · grocery: `id, t, d`

## Backup file
`{ "planner": 2027, "saved": "<ISO time>", "docs": { "<id>": {...} }, "photos": { "<id>": "<JPEG data URL>" } }`

## Browser-only records
Never sent to the database. Stored in localStorage key `life-planner-2027-local`.

| Id | Holds |
| --- | --- |
| `a-*` | job application: co, role, link, d, fu, st (0 to 4), n |
| `k-*` | document: n, st, ex, note |
| `b-*` | purchase item: n, e, price, by, o |
| `e-*` | amount saved: b (item id), a, d, note |
| `w-*` | place: n, c, st, bud, d, note, lat, lon, ph (photo ids) |
| `f-*` | focus session: d, kind, m |
| `n-DATE` | side business day: t, inc, idea |
| `q-*` | prompt: t, m |
| `r-DATE` | practice: prompt, rate, n |
| `z-timer` | timer state |
| `z-cfg` | `v` (first-run marker), `hab_learn`, `hab_biz` |

Travel photos are JPEG data URLs in IndexedDB `life-planner-2027-photos`. A backup file holds them under `photos`.
