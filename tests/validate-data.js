/* Data integrity tests for JEE NOTES. Run: node tests/validate-data.js */
const assert = require("assert");
const fs = require("fs");
const manifest = require("../js/syllabus-data.js");
const chapters = require("../js/chapters.js");
require("../js/chapters-part2.js");
require("../js/chapters-part3.js");
require("../js/chapters-part4.js");
require("../js/chapters-part5.js");
require("../js/chapters-part6.js");
require("../js/chapters-part7.js");
require("../js/chapters-part8.js");
require("../js/chapters-part9.js");
require("../js/chapters-part10.js");
require("../js/chapters-enrich-physics.js");
require("../js/chapters-enrich-chemistry.js");
require("../js/chapters-enrich-maths.js");
const questions = require("../js/questions.js");
require("../js/questions-part2.js");
require("../js/questions-part3.js");
require("../js/questions-part4.js");
const lectures = require("../js/lectures.js");

let passed = 0;
function ok(cond, msg) { assert(cond, msg); passed++; console.log("PASS", msg); }

/* Manifest structure */
ok(Array.isArray(manifest) && manifest.length === 54, "manifest has 54 units (20P + 20C + 14M)");
const bySubject = {};
manifest.forEach((u) => { bySubject[u.subject] = (bySubject[u.subject] || 0) + 1; });
assert.deepStrictEqual(bySubject, { Physics: 20, Chemistry: 20, Mathematics: 14 });
passed++; console.log("PASS subject counts are 20 / 20 / 14");

const slugs = new Set(manifest.map((u) => u.slug));
ok(slugs.size === manifest.length, "chapter slugs are unique");

const totalSubs = manifest.reduce((a, u) => a + u.subtopics.length, 0);
ok(totalSubs >= 300, `manifest lists ${totalSubs} subtopics (checklist granularity)`);
ok(manifest.every((u) => u.subtopics.length >= 2 && u.title && u.sources && u.sources.length), "every unit has title, >=2 subtopics and sources");

/* Prerequisites exist and are acyclic */
ok(manifest.every((u) => u.prerequisites.every((p) => slugs.has(p))), "all prerequisites resolve to manifest slugs");
const WHITE = 0, GREY = 1, BLACK = 2, color = new Map(manifest.map((u) => [u.slug, WHITE]));
function visit(slug) {
  color.set(slug, GREY);
  const u = manifest.find((x) => x.slug === slug);
  for (const p of u.prerequisites) {
    if (color.get(p) === GREY) throw new Error("prerequisite cycle at " + p);
    if (color.get(p) === WHITE) visit(p);
  }
  color.set(slug, BLACK);
}
manifest.forEach((u) => { if (color.get(u.slug) === WHITE) visit(u.slug); });
passed++; console.log("PASS prerequisite graph is acyclic");

/* Deep chapters consistency */
const deepSlugs = manifest.filter((u) => u.status === "deep").map((u) => u.slug);
ok(deepSlugs.every((s) => chapters[s]), `every deep unit (${deepSlugs.length}) has notes in chapters.js`);
ok(Object.keys(chapters).every((s) => slugs.has(s) && chapters[s].intro && chapters[s].sections.length >= 3),
  "every chapter entry maps to the manifest and has >=3 sections");

function balancedBraces(tex) {
  let d = 0;
  for (const ch of tex) { if (ch === "{") d++; if (ch === "}") d--; if (d < 0) return false; }
  return d === 0;
}
const allTex = [];
Object.values(chapters).forEach((c) => {
  (c.formulas || []).forEach((f) => allTex.push(f[1]));
  (c.sections || []).forEach((s) => { if (s.formula) allTex.push(s.formula); });
});
ok(allTex.length >= 20 && allTex.every(balancedBraces), `${allTex.length} chapter formulas have balanced braces (KaTeX sanity)`);

/* Questions: original, answerable, explained */
ok(questions.length >= 20, `${questions.length} original questions present`);
ok(questions.every((q) => slugs.has(q.chapter)), "every question maps to a manifest chapter");
ok(questions.every((q) => q.options.length >= 4 && q.answer >= 0 && q.answer < q.options.length),
  "every question has >=4 options and an in-range answer");
ok(questions.every((q) => q.hint && q.solution && q.whyOthersFail), "every question has hint, solution and wrong-route explanation");
ok(questions.every((q) => /not a previous-year/i.test(q.source)), "every question is explicitly labelled NOT a PYQ");
ok(new Set(questions.map((q) => q.prompt)).size === questions.length, "question prompts are unique");

/* Lectures: verified-shaped links only, mapped chapters */
ok(lectures.every((l) => slugs.has(l.chapter)), "every lecture maps to a manifest chapter");
ok(lectures.every((l) => /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{6,}$/.test(l.url)),
  "every lecture URL is a well-formed youtube.com watch link");
ok(lectures.every((l) => l.verified), "every lecture carries a verification stamp");

/* Unverified-content warnings must stay visible (user requirement, 2026-12-28) */
const appSrc = fs.readFileSync("js/app.js", "utf8");
const idxSrc = fs.readFileSync("index.html", "utf8");
const cssSrc = fs.readFileSync("css/styles.css", "utf8");
/* Depth layer: every chapter must carry the enrichment sections (source-library pass, 2026-12-28) */
ok(manifest.every((u) => chapters[u.slug] && chapters[u.slug].sections.length >= 6 &&
   chapters[u.slug].sections.some((s) => /Depth layer/.test(s.h))),
  "every chapter has Depth-layer enrichment sections");
ok(manifest.every((u) => chapters[u.slug] && chapters[u.slug].misconceptions.length >= 5),
  "every chapter lists at least 5 misconceptions");
ok(idxSrc.includes('id="verifyBanner"') && appSrc.includes("Unverified details") &&
   appSrc.includes("Verification status") && appSrc.includes("not a verified PYQ") &&
   cssSrc.includes(".verify-warning") && cssSrc.includes(".badge.unverified"),
  "unverified-content warnings present (banner, lecture, chapter, question, styles)");

console.log(`\nAll ${passed} checks passed.`);
