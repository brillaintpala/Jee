/* Regenerates SYLLABUS_MANIFEST.json from js/syllabus-data.js.
   Run: node scripts/export-manifest.js */
const fs = require("fs");
const path = require("path");
const manifest = require("../js/syllabus-data.js");
const out = {
  exam: "JEE (Main) — Paper 1 (B.E./B.Tech.): Physics, Chemistry, Mathematics",
  targetYear: 2027,
  source: {
    title: "Syllabus for JEE (Main) - 2026 (Paper 1)",
    officialPage: "https://jeemain.nta.nic.in/document/syllabus-2026/",
    pdf: "https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2025/10/202510311323551056.pdf",
    verifiedOn: "2026-12-28",
    note: "Latest official bulletin available at verification time. When the 2027 bulletin is released, diff it against this file and flag affected units before changing coverage claims."
  },
  counts: {
    units: manifest.length,
    subtopics: manifest.reduce((a, u) => a + u.subtopics.length, 0),
    bySubject: manifest.reduce((a, u) => (a[u.subject] = (a[u.subject] || 0) + 1, a), {}),
    deepChapters: manifest.filter((u) => u.status === "deep").length
  },
  statusLegend: {
    deep: "Full textbook notes published in js/chapters.js",
    foundation: "Official scope, prerequisites, NCERT mapping and checklist published; deep notes pending. NOT counted as complete."
  },
  units: manifest
};
fs.writeFileSync(path.join(__dirname, "..", "SYLLABUS_MANIFEST.json"), JSON.stringify(out, null, 2) + "\n");
console.log("Wrote SYLLABUS_MANIFEST.json:", out.counts);
