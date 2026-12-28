# RESEARCH_LOG.md — sources, verification and licensing decisions

_Last updated: 2026-12-28. This file is the durable record; chat memory is not trusted for project facts._

## 1. Source repository audit (Phase 1)

Repository: https://github.com/rishabnayakai28/IIT-JEE-Materials
Method: blobless clone (`git clone --depth 1 --filter=blob:none --no-checkout`), then `git ls-tree -r HEAD`. File *contents* were not copied into this project. Full summary: `docs/source-inventory-summary.md`.

- **1,663 tracked files**, of which ~1,658 are PDFs.
- Largest top-level folders: NARAYANA (303), RESONANCE (266), BANSAL (262), FIIT JEE (218), VIDYAMANDIR CLASSES (161), SRICHAITANYA (97), Allen (82), plus PHYSICS GALAXY, MIND MAPS and concept sheets, publishers (Pearson, McGraw Hill, Arihant, Disha, Wiley Maestro…).
- The README describes coaching-institute modules, publisher books (some Advanced-level, e.g. Irodov, Clayden) and notes that files >50 MB live in a Google Drive folder.

### Licensing finding — important

- The tracked tree contains **no LICENSE/COPYING file** (only `README.md` and `.gitignore` at the root).
- The project owner clarified on 2026-12-28 that the PDFs in that repository are not officially licensed copies and that **licence/copyright pages were stripped from them to compress the files**.
- Consequence: redistribution rights for that material **cannot be established**. The unchanged books are also mostly JEE Advanced-heavy/coaching-branded, which the master prompt (§2) says not to mix into the JEE Main curriculum unlabelled.

**Policy adopted (recorded here so future sessions do not regress):**

1. JEE NOTES does **not** copy, host, link to, or redistribute any PDF or text from that repository.
2. The audit is used only as a *map of which resource belongs to which chapter/subject*, and to know what students already have access to.
3. All published notes (`js/chapters.js`), questions (`js/questions.js`) and animations (`js/animations.js`) are **original work written for this site** from the official syllabus scope.
4. If a properly licensed/open resource (e.g. NCERT, NTA, CC-licensed material) is used later, its licence and attribution must be recorded in this log first.

## 2. Official syllabus (authoritative scope)

- Source: NTA, “Syllabus for JEE (Main) - 2026”, Paper 1 (B.E./B.Tech.) — official PDF linked from https://jeemain.nta.nic.in/document/syllabus-2026/ (file `202510311323551056.pdf`, dated 2025-10-31).
- Verified 2026-12-28 by reading the full Paper 1 text: **Physics 20 units, Chemistry 20 units (8 Physical + 4 Inorganic + 8 Organic/practical), Mathematics 14 units.**
- Encoded as the master checklist: `js/syllabus-data.js` → exported to `SYLLABUS_MANIFEST.json` (54 units, 312 subtopics) via `node scripts/export-manifest.js`.
- The JEE Main **2027** bulletin had not been published at verification time. When NTA releases it, diff it against the manifest and update `lastVerified` per unit (see TASK_LEDGER).
- Deliberately excluded (deleted in the rationalised syllabus): Mathematical Reasoning, Mathematical Induction as a standalone unit, States of Matter, Surface Chemistry, s-Block and Hydrogen as standalone units, General Principles of Isolation of Metals, Environmental Chemistry, Polymers, Chemistry in Everyday Life, Communication Systems (Physics). Third-party “syllabus 2026” web pages disagreed with each other on several of these points — the NTA PDF was treated as the only authority.

## 3. Lecture research (partial — honesty note)

Verified by web search on 2026-12-28 and recorded in `js/lectures.js` (durations/dates left `null` where not confirmed — shown as “—”, never invented):

| Chapter | Lecture | Channel |
|---|---|---|
| Kinematics | One Shot Part 01 (1D & 2D motion) `eI_a8e18qmk` | Physics Wallah |
| Kinematics | One Shot Part 02 (relative motion & graphs) `UBh0Zi3eCBQ` | Physics Wallah |
| Rotational Motion | Part-1 MOI/Torque/equilibrium `O6j1mLp06XI` | Eduniti for Physics |

All other chapters intentionally show “lecture research pending”. Completing this per chapter (Hindi + English, full-chapter vs revision distinction, missing-topic notes) is a tracked pending task, not a silent gap.

## 4. Question sources

- All 30 published questions are **original**, written for this site, and labelled so in-app (`source: "Original JEE NOTES question — not a previous-year question"`, enforced by tests).
- No PYQ is reproduced in this milestone because no official paper/answer-key set was ingested and verified in this session. Adding genuine PYQs later requires recording paper, session/shift and answer-key source per question in this log first.

## 5. Reference-site review (pending)

The master prompt (§16) lists 25 reference resources. Design principles from §11/§14 (no fake stats/testimonials, no template slop, readability first) are applied in the current UI, but a structured per-site review (strengths/weaknesses/what to learn) has **not** yet been written. Tracked in TASK_LEDGER; do not claim otherwise.

## 6. Unresolved items

- NTA 2027 bulletin diff (pending publication).
- Lecture metadata completion (durations, publish dates, language confirmation on the video pages).
- PYQ ingestion with verified answer keys.
- Lighthouse run on the deployed URL (targets are goals, not claims — see QA_REPORT).

## 7. UI design research — Figma (2026-12-28)

- Figma connector: credentials validate, but `get_team_projects` was denied for the linked team (“Invalid scope”); per connector guidance the call was not retried. No Figma file was read or modified this milestone.
- UI v2 was therefore produced from a documented design-token system (`design/design-tokens.json`, `docs/FIGMA_UI_NOTES.md`): warm-paper surfaces, serif display type (system stack), subject colour-coding, amber formula panels, visible-but-ungamified progress. This is original design work in the spirit of mature learning products — no brand, layout or asset was copied from Figma or elsewhere.
- To continue in Figma itself: share a `figma.com/design/<key>/…` link; file-scoped reads (structure, styles, components, comments) can then be applied exactly.

## 8. Lecture additions (milestone 2)

- Thermodynamics (Physics), Physics Wallah one-shot notes video `yYkyM2sIqBc` (search-dated 2020-09-30) added **with an explicit age/scope caveat** in `js/lectures.js`. A PW Matrices candidate was rejected: results were Advanced-targeted PYQ sessions or aggregation pages without a verifiable Main-syllabus watch link.

## 9. Milestone 3 additions (2026-12-28)

- Completed deep notes for the final 29 units (Physics: properties of solids/liquids, thermodynamics, KTG, electrostatics, current, magnetic effects, EMI/AC, EM waves, optics, dual nature, atoms/nuclei, electronic devices, experimental skills; Chemistry: p/d/f-block, coordination, purification, GOC, hydrocarbons, halo-compounds, oxygen/nitrogen organics, biomolecules, practical chemistry; Mathematics: binomial, differential equations, 3D geometry, vectors, statistics/probability). All original, written against the manifest subtopics.
- Lectures added from search verification: Electrostatics (PW, C9XTw_YuRxc), Optics (PW, WUpqCGtZkBE), Chemical Equilibrium (um79w3u4DTw). Duration/language fields left unverified where the snippet did not confirm them.
