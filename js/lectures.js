/* JEE NOTES — curated lecture links.
   POLICY: only links actually found and checked via search results on
   2026-12-28 are listed. Chapters without a verified lecture show
   "research pending" in the UI — never a fabricated link.
   Fields left null were not verified (duration/date) and are shown as "—". */
(function (g) {
  "use strict";
  g.JEE_LECTURES = [
    {
      chapter: "kinematics", title: "Kinematics | One Shot | Part 01 | 1D & 2D Motion | Class 11/12/JEE MAINS/NEET",
      teacher: "— (see video page)", channel: "Physics Wallah (from search result title/channel context)",
      language: "Hindi/Hinglish (typical for channel; confirm on video page)", durationMin: null,
      published: null, url: "https://www.youtube.com/watch?v=eI_a8e18qmk",
      scope: "1D and 2D motion introduction (one-shot series part 1)",
      level: "First learning / revision", verified: "2026-12-28 via web search result",
      notes: "Part 1 of a 2-part one-shot series; pair with Part 02 for relative motion and graphs."
    },
    {
      chapter: "kinematics", title: "Kinematics | One Shot | Part 02 | Relative Motion and Graphs | Class 11/12/JEE MAINS/NEET",
      teacher: "— (see video page)", channel: "Physics Wallah (from search result title/channel context)",
      language: "Hindi/Hinglish (typical for channel; confirm on video page)", durationMin: null,
      published: null, url: "https://www.youtube.com/watch?v=UBh0Zi3eCBQ",
      scope: "Relative motion and graphs (one-shot series part 2)",
      level: "First learning / revision", verified: "2026-12-28 via web search result",
      notes: "Completes the kinematics one-shot pair begun in Part 01."
    },
    {
      chapter: "rotational-motion", title: "Rotational Motion (Part-1) | MOI, Torque & Static Equilibrium | JEE Physics | Mohit Sir (IIT KGP)",
      teacher: "Mohit Goenka", channel: "Eduniti for Physics",
      language: "Hindi/Hinglish (confirm on video page)", durationMin: null,
      published: null, url: "https://www.youtube.com/watch?v=O6j1mLp06XI",
      scope: "Moment of inertia, torque, static equilibrium with PYQs (per title/description in search result)",
      level: "Concept learning", verified: "2026-12-28 via web search result",
      notes: "Part 1 of a rotational-motion series; parts 2–3 cover angular momentum conservation and rolling."
    },
    {
      chapter: "thermodynamics", title: "Thermodynamics (Physics) — OneShot Notes by Physics Wallah",
      teacher: "— (see video page)", channel: "Physics Wallah",
      language: "Hindi/Hinglish (typical for channel; confirm on video page)", durationMin: null,
      published: "2020-09-30 (per search result)", url: "https://www.youtube.com/watch?v=yYkyM2sIqBc",
      scope: "Physics thermodynamics one-shot/notes (per search-result title)",
      level: "Revision", verified: "2026-12-28 via web search result",
      notes: "Older (2020) video predating the rationalised syllabus — cross-check coverage against the current Thermodynamics + Kinetic Theory units in the manifest before relying on it; treat as revision support, not the sole source."
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
if (typeof module !== "undefined" && module.exports) module.exports = (typeof window !== "undefined" ? window.JEE_LECTURES : globalThis.JEE_LECTURES);
