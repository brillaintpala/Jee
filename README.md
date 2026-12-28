# JEE NOTES

A JEE Main (Paper 1) learning platform for Physics, Chemistry and Mathematics — textbook-style notes with derivations, interactive animations, original practice questions, verified video lectures, and offline progress tracking. Built around a machine-readable syllabus manifest mapped unit-by-unit to the **official NTA syllabus**.

> **Status (2026-12-28):** syllabus coverage complete — all **54 units (312 subtopics)** have deep notes, formula sheets, misconceptions and 3 original practice questions each (162 total), measured against the official NTA manifest. Lecture curation (7 verified links) and deployment verification are ongoing; see `CONTENT_AUDIT.md` and `TASK_LEDGER.md`.

## What's inside

- **Syllabus manifest** — `SYLLABUS_MANIFEST.json` (generated from `js/syllabus-data.js`): every NTA Paper 1 unit with subtopics, prerequisites, NCERT mapping, sources and verification dates. This file is the project's definition of "done".
- **Deep chapters** — `js/chapters.js`: concept-first notes with derivations, worked examples, graphs interpreted in words, common misconceptions and revision summaries.
- **Animations** — `js/animations.js`: canvas labs (projectile, SHM, Argand plane, tangent explorer, integral-as-area) with sliders, play/pause/reset and live values. Reduced-motion safe.
- **Practice** — `js/questions.js`: original questions only (never labelled PYQs), each with hint, full solution and an explanation of why tempting wrong routes fail. Wrong answers auto-save to a mistake notebook.
- **Lectures** — `js/lectures.js`: only search-verified YouTube links, with unknown metadata shown as "—". Chapters without verified lectures say so.
- **Personalisation** — subtopic checklists, bookmarks, personal notes, formula flashcards, mistake notebook. Everything persists in `localStorage` on the device; no account, no tracking.
- **Legacy tracker** — the previous 30-Day Sprint lives on at `sprint.html`.

## Content & licensing policy

All notes, questions and animations here are **original work written for this site**. The study-materials repository that motivated the project contains coaching/publisher PDFs with their licence pages stripped for compression; no licence for redistributing them can be established, so **none of that material is copied, hosted or linked** — it was audited only to map resources to chapters. Details: `RESEARCH_LOG.md` §1 and `docs/source-inventory-summary.md`.

## Run locally

No build step. Either open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Maths is rendered with KaTeX from a CDN (falls back to plain text offline). Everything else is self-contained vanilla HTML/CSS/JS — deliberately light for low-end phones and slow connections.

## Validate the data

```bash
node scripts/export-manifest.js   # regenerate SYLLABUS_MANIFEST.json
node tests/validate-data.js       # 19 integrity checks (manifest, chapters, questions, lectures)
```

## Publish with GitHub Pages

1. Merge the working branch into `main` (or set Pages to this branch).
2. Repo **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Select branch `main`, folder `/(root)`, and save.
4. When the production URL is confirmed, generate a sitemap with that real base URL and submit it in Google Search Console. (No sitemap with a guessed domain is shipped.)

## Updating for a new NTA bulletin

1. Download the new official syllabus PDF from jeemain.nta.nic.in.
2. Diff it against `SYLLABUS_MANIFEST.json`; update affected units in `js/syllabus-data.js` (scope, prerequisites, `lastVerified`).
3. Run the exporter + tests; flag changed chapters in `CONTENT_AUDIT.md` until their notes are re-verified.

## Project records

`design/design-tokens.json` + `docs/FIGMA_UI_NOTES.md` (UI v2 design tokens/components — Figma hand-off) · `MASTER_SPEC.md` (the full specification) · `RESEARCH_LOG.md` (sources & licensing) · `TASK_LEDGER.md` (roadmap) · `CONTENT_AUDIT.md` (coverage) · `QA_REPORT.md` (test results) · `docs/source-inventory-summary.md` (source-repo audit).

JEE NOTES is an independent study resource and is not affiliated with NTA, NCERT or any coaching institute.
