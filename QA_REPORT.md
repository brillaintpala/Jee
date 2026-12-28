# QA_REPORT.md — testing results per milestone

## Milestone 1 — Foundation + first 10 deep chapters (2026-12-28)

### Automated data tests — `node tests/validate-data.js`
All **19 checks passed**:
- Manifest: 54 units (Physics 20 · Chemistry 20 · Mathematics 14), unique slugs, 312 subtopics, every unit sourced.
- Prerequisites: all resolve; graph is acyclic (the test caught and we fixed 3 cycles: Dual Nature↔Atoms, d/f-Block↔Coordination, Vector↔3D Geometry).
- Chapters: every `deep` unit has notes; every notes entry maps to the manifest; ≥3 sections each; 48 formulas pass brace-balance (KaTeX sanity).
- Questions: 30 originals; every one maps to a chapter, has ≥4 options, in-range answer, hint + solution + wrong-route explanation, unique prompt, and an explicit “not a previous-year question” label (enforced).
- Lectures: every URL is a well-formed `youtube.com/watch` link with a verification stamp; unknown metadata is `null`, never invented.

### Syntax
`node --check` clean on all files in `js/`, `scripts/`, `tests/`.

### HTTP smoke test (local `python3 -m http.server`)
`200` for `/`, `/index.html`, `/css/styles.css`, `/js/app.js`, `/js/chapters.js`, `/SYLLABUS_MANIFEST.json`, `/robots.txt`, `/manifest.webmanifest`, `/sprint.html`. Total first-party payload ≈ 202 KB unminified (no frameworks, no images), suitable for low-end devices.

### Manual/code review findings fixed this milestone
- Prerequisite cycles (above).
- Animation RAF loops now stop when their canvas leaves the DOM (SPA navigation leak guard).
- `prefers-reduced-motion`: animations start paused; smooth scrolling disabled.

### Not yet done (tracked in TASK_LEDGER.md, not claimed)
- Lighthouse scores on the deployed URL (Performance/Accessibility/Best Practices/SEO targets are **goals**, unverified until measured).
- Real-device mobile + keyboard walkthrough; lecture-link live check sweep.
- KaTeX rendering visual check per formula on a phone viewport (brace tests are a proxy, not a substitute).
- Hash routing limits per-chapter SEO; static generation is the planned remedy (§13 of spec).

## Milestone 2 — UI v2 + 15 more deep chapters (2026-12-28)

- Data tests: **19/19 pass** — manifest now 25 deep units; 123 chapter formulas brace-checked; **75 original questions** validated (options/answer/hint/solution/why-others-fail/non-PYQ label all enforced); 4 lectures well-formed + stamped.
- `node --check` clean on all `js/*.js` including new `chapters-part2/3/4.js`, `questions-part2.js`.
- Figma: credentials validate; team-folder listing denied (Invalid scope) — UI v2 therefore built from `design/design-tokens.json` + `docs/FIGMA_UI_NOTES.md`; file-scoped Figma reads remain available once a file link is shared. No Figma content was copied.
- Rejected lecture candidate: PW Matrices search surfaced Advanced-focused/PYQ-only material — not added (would mislabel Main coverage).
- Still pending (unchanged): Lighthouse on deployed URL, real-device walkthrough, visual KaTeX check per formula, hash-routing SEO limitation (SSG planned).

## Milestone 3 — Syllabus completion (2026-12-28)

- Deep chapters: **54/54** (added the final 29: Physics 13, Chemistry 11, Maths 5). Manifest export confirms 54 deep.
- Questions: **162** (3/chapter). Tests enforce mapping, options/answer validity, hint+solution+wrong-route, uniqueness, non-PYQ labelling.
- Formulas brace-checked: **255**. All `js/*.js` syntax-clean.
- Animations: 7 (added convex-lens lab and dot/cross explorer).
- Lectures: 7 verified (added Electrostatics PW C9XTw_YuRxc, Optics PW WUpqCGtZkBE, Chemical Equilibrium um79w3u4DTw — each with scope/caveat notes; durations unverified → shown as "—").
- Remaining honest gaps: per-chapter lecture curation for 47 chapters, PYQ ingestion (needs verified keys), NTA 2027 re-diff, Lighthouse + device pass, SSG for SEO. None are silently claimed done.

## Milestone 4 — Unverified-content warnings (2026-12-28)

User requirement: give the user a warning wherever displayed content is unverified.
- Site-wide dismissible banner (`#verifyBanner`, session-dismiss) stating lecture metadata was search-found/not watched end-to-end and syllabus is NTA-2026-based pending 2027.
- Lecture cards: amber `verify-warning` listing precisely which fields are unconfirmed (duration/publish date/language/channel, computed from null/`confirm` fields) + "Unverified — check on YouTube" badge; heading changed from "verified links" to "links found by search, details unverified". Chapters without lectures show a "Not yet verified" warning instead of a bare pending note.
- Every chapter page: "Verification status" warning (NTA 2026 checked 2026-12-28; treat as unverified against 2027 until re-diffed).
- Every practice question card (before answering): "Original — not a verified PYQ" badge + explanation.
- Syllabus manifest page: "Unverified against 2027" warning; home coverage note updated.
- Regression test added (banner + lecture + chapter + question warnings + styles must exist): suite now **20 checks, all passing**.

## Milestone 5 — Source-library depth pass (2026-12-28)

User direction: notes were basic; go through the supplied PDFs. Actions and honest scope:
- Inventoried all **1,663 files (1,658 PDFs, 7.37 GB)** of `rishabnayakai28/IIT-JEE-Materials` via the GitHub tree; keyword-classified 804 files directly to chapters, the rest identified as full books, test papers, answer keys or coded sheets (Resonance codes decoded by reading samples — e.g. BIN = Basic Inorganic Nomenclature, not binomial).
- Core-read set: 2 theory PDFs × 47 chapters (Bansal/Resonance/VMC/Allen/Narayana), fetched blob-by-blob and read — text extraction where possible; most Bansal PDFs are scans (no text layer), so pages were rendered with PyMuPDF and read visually (bonding/electrostatics samples confirm 73–97 pp narrative module treatment vs ~2 pp prior notes). Page counts per chapter recorded in `docs/source-library-map.md`.
- Deliverable: `js/chapters-enrich-physics/chemistry/maths.js` (~159 KB original writing) — 2 Depth-layer sections, ≥2 extra misconceptions and ≥1 extra formula per chapter for all 54 chapters.
- Tests: suite extended to **22 checks, all passing** (depth sections present on all 54; ≥5 misconceptions each; **365 formulas** brace-balanced). HTTP smoke: index + enrichment files 200.
- Honest limit: not every page of all 1,658 PDFs was OCR'd (the collection is mostly test papers/answer keys and duplication across publishers); every file was inventoried and classified, and the theory core per chapter was read. Remaining depth work is per-chapter verification re-reads (TASK_LEDGER).
