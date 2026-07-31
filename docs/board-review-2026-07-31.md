# Website Redesign — Board Review Decision Brief
**Convened by:** Jordan Calloway, Chief of Staff · July 31, 2026
**Panel:** CEO · CMO · CTO · CRO · CSO
**Inputs:** Website prototype v1 (single-page HTML) · Website Requirements v1.1 (Dushan) · Fulcrum AI Platform Framework 2026 slide (six offerings)

---

## The decision

Build v2 of the site on the prototype's spine. **Three-pillar front door, six offerings as one sequenced system behind it, attributed proof, channel economics off the site.**

The central question — reconcile the requirements doc's three pillars with the six-offering framework slide — was answered unanimously (5–0): **keep the three-pillar buyer story top-level; nest all six offerings beneath it.** Buyers navigate journeys, not org charts. Six co-equal offerings on the homepage fails the 30-second comprehension rule and repositions Fulcrum from "the firm that ships one workflow to governed production" into "a mid-sized services menu."

### Offering-to-pillar mapping (all six captured)

| Buyer-facing pillar | Absorbs from the six-offering framework |
|---|---|
| **Discovery** | Process Discovery (Core Delivery) · Corporate AI Hub intake scoring & portfolio view · SaaS Rationalization diagnostic · Change Readiness Assessment |
| **Agentic Pods** (flagship) | Agentic POD teams + Production Support (Core Delivery) · Corporate AI Hub as portfolio governance layer · Productized IP accelerators (Claims, Supply Chain) · Managed AI Operations as optional continuation |
| **Employee AI Engine** | Training & Enablement (Exec AI Strategy, IT Fluency Bootcamps, Responsible AI Governance) · Change Management (readiness, hybrid workforce coaching, NIST AI RMF sprint, adoption comms) |
| **Technology Partnerships** | **Not buyer-facing.** Off the site except a quiet capability line. See vetoes. |

## What changes vs. the prototype

1. **Track-record strip under the hero** — 490+ automations · 325K+ hours recaptured · 2,000+ employees trained · 17 functions transformed — attributed explicitly to the founding team's enterprise careers ("References under NDA"). Unattributed numbers were declared a red line by all five members. *Founders must confirm figures + attribution wording before production DNS cutover.*
2. **"Ways to start" strip** (CRO) — three low-risk entry offers inside the What-we-do section: Change Readiness Assessment · Responsible AI Governance Sprint (NIST AI RMF-aligned, 4–6 weeks — method claim) · SaaS Rationalization (method typically identifies 15–22% redundant spend — method claim). **No published pricing** (majority overruled CRO's "from $15K" framing).
3. **"One compounding system" section** (CSO/CMO) — Prove → See → Scale → Sustain, after the engagement-process section, translating the slide's flywheel into buyer language. Closing: *"The first workflow is the engagement. The system it compounds into is the relationship."* Plus "never an automatic subscription."
4. **Assessment upgrades** (CMO/CSO/CTO) — stage-aware CTA on the results screen and in the report routing into the scoping funnel; user input escaped in the report generator; aria-live announcements; analytics events; "no email required" promise retained.
5. **Technical hardening** (CTO) — mobile navigation (prototype had none below 940px); non-blocking font loading; Organization JSON-LD + OG tags + canonical; `track()` analytics shim (CTA clicks, assessment start/complete, report download); CSS/JS split out of the single file.
6. **No dead CTAs** — booking buttons are driven by one `BOOKING_URL` constant; until Jeff supplies the Calendly/Cal.com URL they fall back to a working mailto. Governance PDF button becomes "Request the control matrix" mailto until the one-pager exists.
7. **Copy hygiene** — "CONTROL RAIL" kicker renamed; "Wk 11" stat replaced with method claims; internal axis vocabulary ("Foundation → Agentic," "compounding revenue") kept off top-level copy.

## Board vetoes (binding on this build)

- **CEO:** No homepage presenting six co-equal offerings.
- **CMO:** No commercial internals (reseller margins, referral fees, price bands) anywhere buyer-facing.
- **CTO:** No six full-depth offering sections on the single page; no framework migration on ship day.
- **CRO:** No publication of Technology Partnerships economics (10–20% margin, 5–7% referrals) — "a positioning self-inflicted wound."
- **CSO:** Technology Partnerships stream stays off the public site entirely; no Horizon-2 offerings (Hub SaaS, Managed AI Operations) sold as buy-today products.

## Open items for founders (blocking production launch, not this build)

| # | Item | Owner |
|---|---|---|
| 1 | Booking link (Calendly/Cal.com) → set `BOOKING_URL` in `js/site.js` | Jeff |
| 2 | Confirm track-record figures + attribution wording | All three |
| 3 | Partner-name permission check (Reliath / UiPath / Ahatis) before any logo strip | Jeff |
| 4 | Founder photos, bios, LinkedIn URLs | All three |
| 5 | Final logo SVG | Dushan |
| 6 | Privacy Policy + Terms (adapt v1.2 docs) | Dushan |
| 7 | Governance one-pager PDF (adapt Security Controls v1.3) | Dushan |
| 8 | Benchmark source validation | RJ / Dushan |
| 9 | Anonymized delivery narratives ×2 (confidentiality-cleared) | Dushan |
| 10 | Custom domain + DNS, analytics tool choice | RJ |

*The 80% rule applied: this direction ships today; the items above are the gate to production DNS, not to the build.*
