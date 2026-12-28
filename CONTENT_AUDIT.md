# CONTENT_AUDIT.md — coverage measured against SYLLABUS_MANIFEST.json

_Last verified: 2026-12-28 (milestone 3 — syllabus completion) · Authority: NTA JEE Main 2026 syllabus, Paper 1 (official PDF)._
_Status: **deep** = full notes + formula sheet + misconceptions + summary published · **foundation** = scope/checklist only._

## Summary — syllabus coverage complete

| Subject | Units | Deep | Foundation |
|---|---|---|---|
| Physics | 20 | 20 | 0 |
| Chemistry | 20 | 20 | 0 |
| Mathematics | 14 | 14 | 0 |
| **Total** | **54** | **54** | **0** |

312 subtopics, each with a checkable in-app checklist item.

**Chapter files:** `js/chapters.js` (batch 1, 10) · `chapters-part2.js` (Physics, 4) · `chapters-part3.js` (Chemistry Physical, 6) · `chapters-part4.js` (Mathematics, 5) · `chapters-part5.js` (Physics A, 7) · `chapters-part6.js` (Physics B, 6) · `chapters-part7.js` (Inorganic Chem, 3) · `chapters-part8.js` (Organic I, 4) · `chapters-part9.js` (Organic II + Biomolecules + Practical, 4) · `chapters-part10.js` (Mathematics final, 5).

## Supporting assets (honest counts)

- Original practice questions: **162** (3 per chapter × 54) — hints, solutions, wrong-route explanations; none labelled PYQ.
- Animations: **7** (projectile, SHM, Argand plane, tangent explorer, integral-as-area, convex lens, dot/cross explorer). Other visual topics (fields, conics, thermo cycles…) are described in notes/diagrams-in-text; adding more labs is enhancement, not missing syllabus coverage.
- Verified lecture links: **7** (Kinematics ×2, Rotational Motion, Thermodynamics*, Electrostatics, Optics, Chemical Equilibrium) — *with recorded caveats. The remaining chapters intentionally show "research pending" — completing per-chapter Hindi+English lecture curation is the main ongoing editorial task (see TASK_LEDGER), and no link is ever fabricated.
- PYQs: **0 ingested** — by design until verified official papers/keys are source-recorded (RESEARCH_LOG §4).

## Quality gate applied per chapter

Concept-first exposition with derivations where the syllabus demands them, formula interpretation, ≥1 fully worked example, named misconceptions, NCERT mapping checked against the manifest, ≥3 original questions with hints/solutions. Automated enforcement: `node tests/validate-data.js` (19 checks).

## Known limitations (tracked, not hidden)

1. Manifest pinned to the **2026** NTA bulletin (2027 not published at verification); re-diff on release.
2. Lecture curation incomplete (7/54 chapters linked).
3. Hash routing limits per-chapter SEO; static generation is the planned remedy.
4. No Lighthouse/device run yet on the deployed URL.
