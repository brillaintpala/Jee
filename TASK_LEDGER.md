# TASK_LEDGER.md — completed, pending and blocked work

_Rules from the master prompt (§19–20): coverage is measured against `SYLLABUS_MANIFEST.json`; a foundation page is never counted complete; unfinished work is labelled, never hidden. Update this file every milestone._

## Phase 1 — Research and audit
- [x] Audit source repository (1,663 files inventoried; see docs/source-inventory-summary.md)
- [x] Licensing decision recorded (no redistribution of stripped-licence PDFs; RESEARCH_LOG.md §1)
- [x] Official NTA syllabus obtained and read unit-by-unit (Paper 1, 2026 bulletin, verified 2026-12-28)
- [x] Master syllabus manifest created (54 units, 312 subtopics, prerequisites, NCERT mapping)
- [ ] Structured review of the 25 reference websites (§16 list) — strengths/weaknesses/what to learn
- [ ] Per-chapter research records (claims verified, conflicts, corrections) — rolling review now that all chapters exist

## Phase 2 — Foundation (done this milestone)
- [x] Static, dependency-light architecture: HTML/CSS/vanilla JS, no build step (fast on low-end devices, GitHub-Pages-ready)
- [x] Design system (light/dark, reading mode, subject colour coding, responsive, reduced-motion aware): `css/styles.css`
- [x] Hash routing: home dashboard, subject pages, chapter pages, practice, revise, syllabus manifest
- [x] Content engine from the manifest (`js/syllabus-data.js`, `js/chapters.js`)
- [x] Mathematical rendering via KaTeX (CDN) with offline text fallback; brace-balance tests
- [x] Search across chapter titles and subtopics

## Phase 3 — Educational content (COMPLETE 2026-12-28: 54 / 54 deep — pending only per-chapter verification re-reads as chapters are reviewed)
Deep chapters published (full notes + formula sheet + misconceptions + summary):
Units & Measurements · Kinematics · Laws of Motion · Some Basic Concepts · Atomic Structure · Chemical Bonding · Sets/Relations/Functions · Complex Numbers & Quadratics · Limits/Continuity/Differentiability · Trigonometry · Work-Energy-Power · Rotational Motion · Gravitation · Oscillations & Waves · Chemical Thermodynamics · Solutions · Equilibrium · Redox & Electrochemistry · Chemical Kinetics · Periodicity · Matrices & Determinants · Permutations & Combinations · Sequence & Series · Integral Calculus · Coordinate Geometry.

- [x] Deep notes for all 54 units (batches in js/chapters*.js; enforced by tests)
- [x] Source-library depth pass: all 1,663 supplied PDFs inventoried/classified; core theory PDFs read per chapter; Depth-layer sections on all 54 chapters (docs/source-library-map.md)
- [ ] Per-chapter verification re-reads against NCERT mapping (rolling review)
- [x] UI v2 design system from Figma-style tokens (`design/design-tokens.json`, `docs/FIGMA_UI_NOTES.md`, `css/styles.css` rewrite) — Figma file access pending a shared file link (connector denied team-folder listing, Invalid scope)
- [ ] Recreate/verify tokens+components inside Figma once a file link is provided
- [ ] Worked-example and graph coverage review per chapter against NCERT mapping
- [ ] Research record per chapter in RESEARCH_LOG.md (§10 of spec)

## Phase 4 — Interactive learning (foundation done)
- [x] Animations: projectile lab, SHM lab, Argand-plane lab, tangent explorer, integral-as-area lab (`js/animations.js`) — sliders, play/pause/reset, live values, reduced-motion starts paused
- [x] Original question bank: 162 questions (3 per chapter × 54) with hints, solutions, wrong-route explanations
- [x] Question modes: chapter practice (in-page) + mixed/subject/chapter practice engine
- [x] Verified lecture links (7: Kinematics ×2, Rotational, Thermodynamics*, Electrostatics, Optics, Equilibrium — *caveated) with “research pending” elsewhere — no fabricated links
- [x] Additional labs: integral-as-area, convex lens, dot/cross explorer (7 total)
- [ ] More labs as enhancement: E-field maps, conics, bonding/MO visuals, thermo P–V explorer
- [ ] Lecture-based original notes/quizzes and flashcards from lectures (requires watching/recorded scope per lecture)
- [ ] Genuine PYQs with verified answer keys (source-recorded per §4 of RESEARCH_LOG)

## Phase 5 — Personalisation (done, local-first)
- [x] Progress dashboard (subtopic checklists = manifest), bookmarks, personal notes, mistake notebook, formula flashcards — all persisted in localStorage, no account required
- [x] Study tools page (flashcards + mistakes with spaced re-attempt flow)
- [ ] Optional account sync (only if a backend is ever justified; local-first is a feature, not a gap)

## Phase 6 — Optimisation & QA (partial)
- [x] Automated data tests (`node tests/validate-data.js` — 22 checks; see QA_REPORT.md)
- [x] Unverified-content warnings displayed to users (banner, lecture/chapter/question/syllabus warnings — regression-tested)
- [x] SEO basics: unique titles/descriptions, semantic HTML, robots.txt, OG tags (hash routing noted as a limitation — see below)
- [ ] Lighthouse audit on the deployed URL (Performance/Accessibility/Best Practices/SEO) and fixes
- [ ] Mobile viewport + keyboard walkthrough on a real device/emulator; broken-link sweep of lecture URLs
- [ ] Consider static generation (SSG) so every chapter is a real crawlable URL — current hash routes are app-style, which limits SEO (§13)

## Phase 7 — Deployment (pending owner action)
- [ ] Merge branch → GitHub Pages from `main` (instructions in README.md)
- [ ] Verify production URL on mobile; submit sitemap to Search Console with the real domain
- [ ] Generate `sitemap.xml` with the confirmed production base URL (scripted placeholder intentionally not shipped with a guessed domain)

## Blocked / external dependencies
- NTA 2027 bulletin: not published as of 2026-12-28 → manifest stands on the 2026 bulletin; re-diff on release.
- PYQ corpus: needs verified official papers/keys before any “PYQ” label is used.
