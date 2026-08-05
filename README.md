# Fulcrum AI Labs — Company Website

Static, client-side company site for Fulcrum AI Labs Inc. (v2, per Website Requirements v1.1 and the July 31, 2026 board review — see `docs/board-review-2026-07-31.md`). Multi-page: each top-nav section is its own page.

## Structure

| File | Purpose |
|---|---|
| `index.html` | Home — hero + track record, problem, overviews of each section with links through |
| `what-we-do.html` | Three pillars in depth + "Three low-risk ways to start" |
| `the-pod.html` | Pod roles, engagement phases, boundaries, fit check, comparison table |
| `the-system.html` | The compounding-system story (Prove → See → Scale → Sustain) |
| `proof.html` | Research stats, delivery narratives, governance controls (`#governance`) |
| `assessment.html` | Interactive AI Maturity Assessment (nav CTA) |
| `faq.html` / `about.html` | FAQ accordion · founders and firm info |
| `styles.css` | All styles — navy/forest/teal system per the Fulcrum deck palette |
| `js/site.js` | Nav (mobile + current-page state), booking-link plumbing, analytics shim (`track()`) |
| `js/assessment.js` | AI Maturity Assessment — data objects + engine + client-side report download |

No build step, no backend, no PII collected. Deployable as-is on Vercel or any static host.

The shared nav and footer are duplicated across pages by design (no build step). When editing either, apply the change to all eight pages — they are identical blocks, so a find-and-replace across `*.html` works.

## Before production launch

1. **Booking link** — set `BOOKING_URL` in `js/site.js` (Jeff). Until then booking CTAs fall back to a working mailto.
2. **Track-record figures** — confirm the 490+/325K+/2,000+/17 numbers and the founder-attribution wording in the hero strip (all founders).
3. **Placeholders** — everything pending founder input is marked with `class="ph"`. Pre-deploy check: `grep -c 'class="ph"' *.html` must return 0 for every page before DNS cutover.
4. **Benchmarks** — validate the illustrative benchmark table in `js/assessment.js` against chosen published sources (RJ/Dushan).
5. Remaining placeholder owners are listed in `docs/board-review-2026-07-31.md`.

## Editing the assessment

All assessment content lives in data objects at the top of `js/assessment.js` (`QUESTIONS`, `BENCHMARKS`, `STAGES`, `GAP_COPY`, `HELP_MAP`). Edit those; don't touch the engine below them. Stage bands are 1.00–1.75 Nascent · 1.76–2.50 Emerging · 2.51–3.25 Operational · 3.26–4.00 Leading.
