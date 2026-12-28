/* JEE NOTES — application shell.
   Data flow: syllabus-data.js (manifest) -> chapters.js (deep notes)
   -> questions.js (original practice) -> lectures.js (verified links only).
   Personal state (progress, bookmarks, notes, mistakes) lives in
   localStorage under one versioned key; nothing leaves the browser. */
(function () {
  "use strict";
  var MANIFEST = window.JEE_MANIFEST || [];
  var CHAPTERS = window.JEE_CHAPTERS || {};
  var QUESTIONS = window.JEE_QUESTIONS || [];
  var LECTURES = window.JEE_LECTURES || [];
  var bySlug = {};
  MANIFEST.forEach(function (u) { bySlug[u.slug] = u; });
  var ANIM_FOR = {
    "kinematics": "projectile", "oscillations-waves": "shm",
    "complex-numbers-quadratics": "argand", "limits-continuity-differentiability": "tangent",
    "integral-calculus": "area", "optics": "lens", "vector-algebra": "vectors"
  };
  var ANIM_LABEL = {
    projectile: "Projectile motion lab", shm: "SHM lab",
    argand: "Argand plane lab", tangent: "Tangent explorer", area: "Integral-as-area lab",
    lens: "Convex lens lab", vectors: "Dot & cross explorer"
  };

  /* ---------- persistent personal state ---------- */
  var KEY = "jeeNotes.v1";
  var state = { done: {}, bookmarks: [], notes: {}, mistakes: [], solved: {} };
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { var p = JSON.parse(raw); if (p && typeof p === "object") state = Object.assign(state, p); }
  } catch (e) { /* private mode etc. — app still works in-memory */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function mathify(text) {
    /* manifest subtopics use $...$ LaTeX fragments; turn them into KaTeX spans */
    return esc(text).replace(/\$([^$]+)\$/g, '<span class="inline-math" data-tex="$1"></span>');
  }
  function renderMath(root) {
    (root || document).querySelectorAll("[data-tex]").forEach(function (el) {
      var tex = el.getAttribute("data-tex");
      if (window.katex) {
        try { window.katex.render(tex, el, { throwOnError: false, displayMode: el.classList.contains("math-block") }); return; }
        catch (e) { /* fall through to plain text */ }
      }
      el.textContent = tex; /* offline fallback if the KaTeX CDN is unreachable */
    });
  }
  function progressOf(slug) {
    var u = bySlug[slug]; if (!u) return { done: 0, total: 0, pct: 0 };
    var d = 0;
    u.subtopics.forEach(function (_, i) { if (state.done[slug + "::" + i]) d++; });
    return { done: d, total: u.subtopics.length, pct: u.subtopics.length ? Math.round(100 * d / u.subtopics.length) : 0 };
  }
  function totalProgress() {
    var d = 0, t = 0;
    MANIFEST.forEach(function (u) { var p = progressOf(u.slug); d += p.done; t += p.total; });
    return { done: d, total: t, pct: t ? Math.round(100 * d / t) : 0 };
  }
  function subjectColor(s) { return s === "Physics" ? "var(--phys)" : s === "Chemistry" ? "var(--chem)" : "var(--math)"; }
  function statusBadge(u) {
    return u.status === "deep"
      ? '<span class="badge deep">Deep notes published</span>'
      : '<span class="badge">Foundation scope — deep notes in progress</span>';
  }
  function finishRender() {
    renderMath($("#main"));
    if (window.JEE_INIT_ANIMS) window.JEE_INIT_ANIMS($("#main"));
    updateSidebarActive();
  }

  /* ---------- sidebar ---------- */
  function renderSidebar() {
    var counts = {};
    MANIFEST.forEach(function (u) { counts[u.subject] = (counts[u.subject] || 0) + 1; });
    var html = "<h3>Subjects</h3>";
    ["Physics", "Chemistry", "Mathematics"].forEach(function (s) {
      var d = 0, t = 0;
      MANIFEST.filter(function (u) { return u.subject === s; }).forEach(function (u) { var pp = progressOf(u.slug); d += pp.done; t += pp.total; });
      var pct = t ? Math.round(100 * d / t) : 0;
      html += '<a href="#subject/' + encodeURIComponent(s) + '" data-nav="subject/' + s + '">' +
        '<span class="subject-dot" style="background:' + subjectColor(s) + '"></span>' + s +
        ' <span class="badge">' + counts[s] + " units</span></a>" +
        '<div class="side-mini"><div class="bar"><i style="width:' + pct + '%"></i></div><span>' + d + "/" + t + " subtopics · " + pct + "%</span></div>";
    });
    html += "<h3 style='margin-top:14px'>Study tools</h3>" +
      '<a href="#practice" data-nav="practice">Practice questions</a>' +
      '<a href="#revise" data-nav="revise">Formula flashcards &amp; mistakes</a>' +
      '<a href="#syllabus" data-nav="syllabus">Full syllabus manifest</a>' +
      '<a href="sprint.html">30-Day Sprint (legacy tracker)</a>';
    var tpSide = totalProgress();
    var deepSide = MANIFEST.filter(function (u) { return u.status === "deep"; }).length;
    html += '<div class="coverage-card"><strong>Coverage against NTA manifest</strong>' +
      deepSide + "/" + MANIFEST.length + " deep chapters · " + tpSide.done + "/" + tpSide.total + " subtopics checked (" + tpSide.pct + "%)" +
      '<div class="bar"><i style="width:' + tpSide.pct + '%"></i></div>' +
      '<a href="#syllabus" data-nav="syllabus" style="display:inline;padding:0;color:var(--accent-ink);font-weight:700">Open manifest →</a></div>';
    if (state.bookmarks.length) {
      html += "<h3 style='margin-top:14px'>Bookmarks</h3>";
      state.bookmarks.forEach(function (slug) {
        if (bySlug[slug]) html += '<a href="#chapter/' + slug + '">' + esc(bySlug[slug].title) + "</a>";
      });
    }
    $("#sidebar").innerHTML = html;
  }
  function updateSidebarActive() {
    var route = (location.hash || "#/").replace(/^#\/?/, "");
    document.querySelectorAll("#sidebar a[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === route);
    });
  }

  /* ---------- views ---------- */
  function viewHome() {
    var tp = totalProgress();
    var deep = MANIFEST.filter(function (u) { return u.status === "deep"; }).length;
    var solvedCount = Object.keys(state.solved).length;
    var subjCards = ["Physics", "Chemistry", "Mathematics"].map(function (s) {
      var units = MANIFEST.filter(function (u) { return u.subject === s; });
      var d = 0, t = 0;
      units.forEach(function (u) { var p = progressOf(u.slug); d += p.done; t += p.total; });
      var pct = t ? Math.round(100 * d / t) : 0;
      var deepN = units.filter(function (u) { return u.status === "deep"; }).length;
      return '<a class="subject-card" href="#subject/' + encodeURIComponent(s) + '">' +
        '<span class="subject-tile" style="background:' + subjectColor(s) + '" aria-hidden="true">' + s.charAt(0) + "</span>" +
        '<div class="eyebrow" style="color:' + subjectColor(s) + '">' + s + "</div>" +
        "<h3 style='margin-top:4px'>" + units.length + " syllabus units · " + deepN + " deep chapters</h3>" +
        '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '<span class="kbd-hint">' + d + "/" + t + " subtopics checked (" + pct + "%)</span></a>";
    }).join("");

    var recent = "";
    if (state.bookmarks.length) {
      recent = "<h2>Your bookmarks</h2><div class='chapter-list'>" + state.bookmarks.filter(function (s) { return bySlug[s]; }).map(function (slug) {
        var u = bySlug[slug], p = progressOf(slug);
        return '<a class="chapter-row" href="#chapter/' + slug + '"><span><strong>' + esc(u.title) + "</strong> · " + esc(u.subject) + '</span><span class="badge">' + p.done + "/" + p.total + " subtopics</span></a>";
      }).join("") + "</div>";
    }

    $("#main").innerHTML =
      '<section class="hero"><div class="eyebrow">JEE Main 2027 · Paper 1 · built against the official NTA syllabus</div>' +
      "<h1>Learn it from the fundamentals,<br>then prove it under pressure.</h1>" +
      '<p class="lede">Every chapter here maps to a unit of the official NTA syllabus manifest. Deep chapters carry full textbook notes — derivations, graphs, worked examples, common traps — interactive animations where seeing helps, verified video lectures, and original practice with hints and complete solutions. Foundation pages publish the honest official scope and a study checklist while their deep notes are being written; nothing unfinished is dressed up as finished.</p>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + MANIFEST.length + '</b><span>syllabus units mapped (20 P · 20 C · 14 M)</span></div>' +
      '<div class="stat"><b>' + deep + '</b><span>deep-note chapters published of ' + MANIFEST.length + '</span></div>' +
      '<div class="stat"><b>' + tp.done + "/" + tp.total + " (" + tp.pct + '%)</b><span>subtopics you have checked off</span></div>' +
      '<div class="stat"><b>' + solvedCount + '</b><span>practice questions answered correctly · ' + state.mistakes.length + " in mistake notebook</span></div>" +
      "</div></section>" +
      '<div class="subject-grid">' + subjCards + "</div>" +
      recent +
      "<h2>How to use JEE NOTES</h2>" +
      '<div class="card"><p><strong>1. Read the deep notes</strong> and check off subtopics as you genuinely understand them — the checklist is the syllabus manifest, so ticking everything means you have covered the official scope.</p>' +
      "<p><strong>2. Play with the animation</strong> in the chapter (projectile, SHM, Argand plane, tangent explorer). Change a parameter and predict the result before it moves.</p>" +
      "<p><strong>3. Attempt the chapter questions.</strong> Use the hint first; wrong answers are saved automatically to your mistake notebook for spaced revision.</p>" +
      "<p><strong>4. Revise with flashcards</strong> (formula → meaning) and re-attempt mistakes until they stick. Progress never leaves this browser — no account needed.</p></div>" +
      '<div class="callout"><strong>Coverage honesty</strong>' +
      "The manifest currently has " + deep + " deep chapters and " + (MANIFEST.length - deep) + " foundation pages. <strong>Unverified displays are warned, not hidden:</strong> lecture cards list exactly which details (duration, language, date, channel) were <strong>not confirmed</strong> — those links were found by search on 2026-12-28 and not watched end-to-end, so confirm them on YouTube. Chapters carry a verification-status note (NTA 2026 syllabus, pending the 2027 bulletin). No previous-year question is ever fabricated — every practice item here is original and labelled as such.</div>";
    finishRender();
  }

  function viewSubject(subject) {
    var units = MANIFEST.filter(function (u) { return u.subject === subject; });
    var rows = units.map(function (u) {
      var p = progressOf(u.slug);
      return '<a class="chapter-row" href="#chapter/' + u.slug + '"><span><strong>Unit ' + u.unit + ": " + esc(u.title) + "</strong>" +
        (u.branch ? ' <span class="badge">' + esc(u.branch) + "</span>" : "") +
        '<br><span class="kbd-hint">' + u.subtopics.length + " subtopics · " + p.done + "/" + p.total + " checked</span></span>" +
        statusBadge(u) + "</a>";
    }).join("");
    $("#main").innerHTML =
      '<div class="eyebrow" style="color:' + subjectColor(subject) + '">' + esc(subject) + " · JEE Main Paper 1</div>" +
      "<h1>" + esc(subject) + " — " + units.length + " units in the official syllabus</h1>" +
      '<p class="lede">Open any unit for its official scope, prerequisites, checklist and — where published — full notes, animation, lectures and practice.</p>' +
      "<div class='chapter-list'>" + rows + "</div>";
    finishRender();
  }

  function questionHTML(q, withControls) {
    var letters = ["A", "B", "C", "D"];
    var opts = q.options.map(function (o, i) {
      return '<button type="button" class="quiz-opt" data-answer-q="' + q.id + '" data-idx="' + i + '">' + letters[i] + ". " + esc(o) + "</button>";
    }).join("");
    return '<div class="card quiz-card" data-qid="' + q.id + '">' +
      '<div class="eyebrow">' + esc(bySlug[q.chapter] ? bySlug[q.chapter].title : q.chapter) + " · " + esc(q.topic) + " · " + esc(q.difficulty) + " · " + esc(q.type) + "</div>" +
      '<p style="font-size:17.5px"><strong>Q.</strong> ' + esc(q.prompt) + "</p>" +
      '<p class="kbd-hint"><span class="badge unverified">Original — not a verified PYQ</span> This is a JEE NOTES practice question with the site\'s own solution, not an official previous-year question.</p>' + opts +
      (withControls ? '<div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn" data-hint-q="' + q.id + '">Show hint</button></div>' : "") +
      '<div class="feedback" data-feedback="' + q.id + '"></div></div>';
  }

  function viewChapter(slug) {
    var u = bySlug[slug];
    if (!u) { $("#main").innerHTML = "<h1>Chapter not found</h1><p>That slug is not in the syllabus manifest.</p>"; return; }
    var ch = CHAPTERS[slug];
    var p = progressOf(slug);
    var prereqs = (u.prerequisites || []).map(function (ps) {
      return bySlug[ps] ? '<a class="chip" href="#chapter/' + ps + '">Prerequisite: ' + esc(bySlug[ps].title) + "</a>" : "";
    }).join("");
    var ncert = (u.ncert || []).map(function (n) { return '<span class="chip">' + esc(n) + "</span>"; }).join("");
    var checklist = u.subtopics.map(function (st, i) {
      var done = !!state.done[slug + "::" + i];
      return "<li><input type='checkbox' data-done-slug='" + slug + "' data-done-idx='" + i + "'" + (done ? " checked" : "") + " id='sub-" + slug + "-" + i + "'>" +
        "<label for='sub-" + slug + "-" + i + "'" + (done ? " class='done-text'" : "") + ">" + mathify(st) + "</label></li>";
    }).join("");
    var bookmarked = state.bookmarks.indexOf(slug) >= 0;

    var body = "";
    if (ch) {
      body += '<div class="card prose"><p class="lede" style="font-size:17px">' + ch.intro + "</p>";
      (ch.sections || []).forEach(function (sec) {
        body += "<h2>" + sec.h + "</h2>";
        (sec.body || []).forEach(function (para) { body += "<p>" + para + "</p>"; });
        if (sec.formula) body += '<span class="math-block" data-tex="' + esc(sec.formula) + '"></span>';
        if (sec.bullets) body += "<ul>" + sec.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>";
        var animKey = ANIM_FOR[slug];
        if (animKey && sec.h.indexOf("Projectile") === 0) body += "";
      });
      body += "</div>";
      if (ANIM_FOR[slug]) {
        body += '<div class="anim" data-anim="' + ANIM_FOR[slug] + '" aria-label="' + ANIM_LABEL[ANIM_FOR[slug]] + '"></div>' +
          '<p class="kbd-hint">Interactive: ' + ANIM_LABEL[ANIM_FOR[slug]] + " — use the sliders, pause and reset. On reduced-motion settings it starts paused.</p>";
      }
      if (ch.formulas && ch.formulas.length) {
        body += "<h2>Formula sheet for this chapter</h2><div class='card'>" + ch.formulas.map(function (f) {
          return "<p><strong>" + esc(f[0]) + "</strong></p><span class='math-block' data-tex='" + esc(f[1]) + "'></span>";
        }).join("") + "</div>";
      }
      if (ch.misconceptions && ch.misconceptions.length) {
        body += "<div class='callout'><strong>Common misconceptions — unlearn these</strong><ul>" +
          ch.misconceptions.map(function (m) { return "<li>" + m + "</li>"; }).join("") + "</ul></div>";
      }
      if (ch.summary) {
        body += "<h2>Chapter summary</h2><div class='card prose'><ul>" + ch.summary.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ul></div>";
      }
    } else {
      body += '<div class="callout"><strong>Foundation page — deep notes in progress</strong>' +
        "This unit is fully mapped in the official syllabus manifest below (scope, prerequisites, NCERT mapping and a checkable subtopic list), but its textbook notes have not been published yet. It is <b>not</b> counted as complete in the coverage statistics. Use the checklist to study from NCERT/your material, and check back — deep chapters are added unit by unit.</div>";
    }

    var lectures = LECTURES.filter(function (l) { return l.chapter === slug; });
    var lectureHTML;
    if (lectures.length) {
      lectureHTML = "<h2>Video lectures — links found by search, details unverified</h2>" + lectures.map(function (l) {
        var missing = [];
        if (!l.durationMin) missing.push("duration");
        if (!l.published) missing.push("publish date");
        if ((l.language || "").indexOf("confirm") >= 0) missing.push("language");
        if (!l.channel || l.channel.indexOf("see video") >= 0) missing.push("channel");
        var warn = '<div class="verify-warning" role="note"><strong>⚠ Unverified details: ' + esc(missing.length ? missing.join(", ") : "some details") + ' not confirmed.</strong> This link was found by web search on 2026-12-28 and was <strong>not watched end-to-end</strong> — please confirm duration, language, teacher and syllabus coverage on YouTube before relying on this recommendation.</div>';
        return '<div class="card"><p><strong><a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.title) + '</a></strong> <span class="badge unverified">Unverified — check on YouTube</span></p>' + warn +
          "<p class='kbd-hint'>" + esc(l.channel || "") + " · " + esc(l.language || "") + " · Level: " + esc(l.level || "—") + " · Duration: " + (l.durationMin ? l.durationMin + " min" : "— unverified (see video page)") + "<br>Scope: " + esc(l.scope || "—") + "<br>" + esc(l.notes || "") + "<br>Link found (search): " + esc(l.verified || "—") + "</p></div>";
      }).join("");
    } else {
      lectureHTML = "<h2>Video lectures</h2><div class='verify-warning' role='note'><strong>⚠ Not yet verified:</strong> no lecture for this chapter has been verified yet, so nothing is recommended here. JEE NOTES does not list invented or unchecked links.</div><div class='card'><p>Lecture research for this chapter is pending. Once a lecture is found by search and its details are recorded, it will appear above <em>with an unverified-details warning</em> until its duration, language and coverage are confirmed on the video page.</p></div>";
    }

    var qs = QUESTIONS.filter(function (q) { return q.chapter === slug; });
    var practiceHTML = qs.length
      ? "<h2>Practice — original questions with hints and full solutions</h2>" + qs.map(function (q) { return questionHTML(q, true); }).join("")
      : "<h2>Practice</h2><div class='card'><p>No original practice set published for this chapter yet. Questions are added with the deep notes.</p></div>";

    $("#main").innerHTML =
      '<p class="kbd-hint"><a href="#subject/' + encodeURIComponent(u.subject) + '">' + esc(u.subject) + "</a> · Unit " + u.unit + (u.branch ? " · " + esc(u.branch) : "") + "</p>" +
      "<h1>" + esc(u.title) + "</h1>" +
      '<div class="chips">' + statusBadge(u) +
      '<span class="badge">' + p.done + "/" + p.total + " subtopics checked</span>" +
      '<button type="button" class="btn small" id="bookmarkBtn" data-action="bookmark" data-slug="' + slug + '">' + (bookmarked ? "★ Bookmarked" : "☆ Bookmark") + "</button></div>" +
      '<div class="bar chapter-progress" role="progressbar" aria-valuenow="' + p.pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Chapter checklist progress"><i style="width:' + p.pct + '%"></i></div>' +
      '<p class="kbd-hint" style="margin:2px 0 8px">' + p.done + "/" + p.total + " subtopics checked in this chapter (" + p.pct + "%) — tick them off in the official-scope checklist below as you master each one.</p>" +
      (prereqs ? '<div class="chips">' + prereqs + "</div>" : "") +
      '<div class="verify-warning" role="note"><strong>⚠ Verification status:</strong> this chapter\'s scope was checked against the official NTA JEE Main <strong>2026</strong> syllabus on 2026-12-28. The 2027 bulletin was not yet published then — if NTA changes this unit, treat this page as <strong>unverified until re-checked</strong> and cross-check against the official PDF on jeemain.nta.nic.in and your NCERT textbook.</div>' +
      body +
      "<h2>Official syllabus scope — your checklist</h2>" +
      '<div class="card"><p class="kbd-hint">Source: NTA JEE Main syllabus (Paper 1), official PDF via jeemain.nta.nic.in · last verified ' + esc(u.lastVerified || "—") + ". Tick a subtopic only when you can explain and apply it without looking.</p>" +
      "<ul class='checklist'>" + checklist + "</ul>" +
      (ncert ? '<h3>NCERT mapping</h3><div class="chips">' + ncert + "</div>" : "") +
      "</div>" +
      lectureHTML +
      practiceHTML +
      "<h2>Your notes for this chapter</h2><div class='card'>" +
      '<textarea class="note" id="personalNote" data-note-slug="' + slug + '" placeholder="Write formulas in your own words, mistakes you made, questions to ask… Saved automatically in this browser.">' + esc(state.notes[slug] || "") + "</textarea>" +
      '<p class="kbd-hint" id="noteStatus">Stored only on this device.</p></div>';
    finishRender();
  }

  /* practice engine (module-level so re-renders keep place) */
  var practicePool = [], practiceIdx = 0;
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function viewPractice() {
    var opts = '<option value="mixed">Mixed — all published chapters</option>' +
      ["Physics", "Chemistry", "Mathematics"].map(function (s) {
        return '<option value="subject:' + s + '">' + s + " only</option>";
      }).join("") +
      MANIFEST.filter(function (u) { return CHAPTERS[u.slug]; }).map(function (u) {
        return '<option value="chapter:' + u.slug + '">' + esc(u.subject) + " — " + esc(u.title) + "</option>";
      }).join("");
    $("#main").innerHTML =
      '<div class="eyebrow">Retrieval practice</div><h1>Practice questions</h1>' +
      '<p class="lede">Original JEE NOTES questions — labelled as such, never dressed up as previous-year papers. Try before you peek: use the hint, commit to an answer, then read the full solution. Wrong answers go to your mistake notebook automatically.</p>' +
      '<div class="card"><label>Question set <select class="field" id="practiceSet">' + opts + '</select></label> ' +
      '<button type="button" class="btn primary" id="practiceStart" data-action="practice-start">Start practice</button> ' +
      '<span class="kbd-hint">' + QUESTIONS.length + " original questions published · mistakes saved: " + state.mistakes.length + "</span></div>" +
      '<div id="practiceArea"></div>';
    finishRender();
  }
  function startPractice(setVal) {
    var pool = QUESTIONS.slice();
    if (setVal.indexOf("subject:") === 0) {
      var s = setVal.slice(8);
      pool = pool.filter(function (q) { return bySlug[q.chapter] && bySlug[q.chapter].subject === s; });
    } else if (setVal.indexOf("chapter:") === 0) {
      var c = setVal.slice(8);
      pool = pool.filter(function (q) { return q.chapter === c; });
    }
    practicePool = shuffle(pool); practiceIdx = 0;
    renderPracticeQuestion();
  }
  function renderPracticeQuestion() {
    var area = $("#practiceArea"); if (!area) return;
    if (!practicePool.length) { area.innerHTML = '<div class="card"><p>No questions in this set yet.</p></div>'; return; }
    if (practiceIdx >= practicePool.length) {
      area.innerHTML = '<div class="card"><h2>Set complete</h2><p>You attempted ' + practicePool.length + ' questions. Mistakes are in the <a href="#revise">mistake notebook</a> — re-attempt them after a gap for spaced revision.</p></div>';
      return;
    }
    area.innerHTML = '<p class="kbd-hint">Question ' + (practiceIdx + 1) + " of " + practicePool.length + '</p>' +
      questionHTML(practicePool[practiceIdx], true) +
      '<button type="button" class="btn" data-action="practice-next">Next question →</button>';
    renderMath(area);
  }

  function viewRevise() {
    var deck = [];
    Object.keys(CHAPTERS).forEach(function (slug) {
      (CHAPTERS[slug].formulas || []).forEach(function (f) { deck.push({ slug: slug, label: f[0], tex: f[1] }); });
    });
    var mistakeQs = state.mistakes.map(function (id) { return QUESTIONS.filter(function (q) { return q.id === id; })[0]; }).filter(Boolean);
    $("#main").innerHTML =
      '<div class="eyebrow">Active recall · spaced repetition</div><h1>Formula flashcards &amp; mistake notebook</h1>' +
      '<p class="lede">Say the formula and what it means out loud <em>before</em> flipping the card. Retrieval practice — struggling to recall — is what builds durable memory; re-reading does not.</p>' +
      '<div class="flashcard" id="flashcard" data-action="flash-flip" role="button" tabindex="0" aria-label="Flashcard, activate to flip">' +
      '<span class="front" id="flashFront"></span><span class="hint" id="flashBack" style="display:none"></span>' +
      '<span class="kbd-hint" id="flashMeta"></span></div>' +
      '<div style="display:flex;gap:9px;margin:12px 0 26px;flex-wrap:wrap"><button class="btn" data-action="flash-prev">← Previous</button>' +
      '<button class="btn" data-action="flash-next">Next →</button><button class="btn" data-action="flash-shuffle">Shuffle deck</button></div>' +
      "<h2>Mistake notebook (" + mistakeQs.length + ")</h2>" +
      (mistakeQs.length ? mistakeQs.map(function (q) {
        return '<div class="card"><p><strong>' + esc(bySlug[q.chapter].title) + " · " + esc(q.topic) + "</strong></p><p>" + esc(q.prompt) + "</p>" +
          '<p class="kbd-hint">Correct answer: <strong>' + esc("ABCD"[q.answer] + ". " + q.options[q.answer]) + "</strong></p>" +
          '<button type="button" class="btn small" data-reveal="' + q.id + '">Show full solution</button> ' +
          '<button type="button" class="btn small" data-clear-mistake="' + q.id + '">Mark as fixed</button>' +
          '<div class="feedback" id="sol-' + q.id + '"><p>' + esc(q.solution) + "</p><p><em>" + esc(q.whyOthersFail) + "</em></p></div></div>";
      }).join("") : "<div class='card'><p>No mistakes recorded yet. Answer practice questions — anything you get wrong lands here for spaced revision.</p></div>");
    window.__deck = shuffle(deck.slice()); window.__deckIdx = 0; window.__flashFlipped = false;
    showFlash();
    finishRender();
  }
  function showFlash() {
    var deck = window.__deck || []; if (!deck.length) return;
    var card = deck[window.__deckIdx % deck.length];
    var front = $("#flashFront"), back = $("#flashBack"), meta = $("#flashMeta");
    if (!front) return;
    front.textContent = card.label;
    back.innerHTML = '<span class="math-block" data-tex="' + esc(card.tex) + '"></span>';
    back.style.display = window.__flashFlipped ? "block" : "none";
    meta.textContent = bySlug[card.slug].title + " · card " + (window.__deckIdx + 1) + "/" + deck.length + (window.__flashFlipped ? "" : " · click card to reveal");
    renderMath($("#main"));
  }

  function viewSyllabus() {
    var rows = MANIFEST.map(function (u) {
      var p = progressOf(u.slug);
      return "<tr><td>" + esc(u.subject) + (u.branch ? "<br><small>" + esc(u.branch) + "</small>" : "") + "</td><td>" + u.unit + "</td>" +
        '<td><a href="#chapter/' + u.slug + '">' + esc(u.title) + "</a></td><td>" + u.subtopics.length + "</td><td>" + p.done + "/" + p.total + "</td><td>" + statusBadge(u) + "</td></tr>";
    }).join("");
    $("#main").innerHTML =
      '<div class="eyebrow">Master checklist</div><h1>Syllabus manifest</h1>' +
      '<p class="lede">This table <em>is</em> the project\'s definition of done: every official Paper 1 unit, its subtopics, prerequisites and publication status. Coverage is measured against this manifest — never against page counts.</p>' +
      '<div class="card"><p>Authority: <strong>NTA “Syllabus for JEE (Main) — 2026”, Paper 1</strong> (official PDF linked from <a href="https://jeemain.nta.nic.in/document/syllabus-2026/" target="_blank" rel="noopener">jeemain.nta.nic.in</a>), verified unit-by-unit on 2026-12-28. The 2027 bulletin had not been published at verification time; when NTA releases it, this manifest will be diffed against it and affected pages flagged. Deleted topics from the rationalised syllabus (e.g. Mathematical Reasoning, s-Block/Hydrogen as standalone units, States of Matter, Surface Chemistry, Polymers, Chemistry in Everyday Life) are deliberately excluded.</p>' +
      '<div class="verify-warning" role="note"><strong>⚠ Unverified against 2027:</strong> this manifest reflects the NTA 2026 syllabus (verified 2026-12-28). Until the 2027 bulletin is published and diffed, treat syllabus-dependent claims — deletions, inclusions, chapter scope — as <strong>provisional</strong> and confirm on jeemain.nta.nic.in.</div>' +
      '<div style="overflow-x:auto"><table class="manifest"><thead><tr><th>Subject</th><th>Unit</th><th>Chapter</th><th>Subtopics</th><th>Your progress</th><th>Status</th></tr></thead><tbody>' + rows + "</tbody></table></div></div>";
    finishRender();
  }

  /* ---------- question answering (shared) ---------- */
  function onAnswer(btn) {
    var qid = btn.getAttribute("data-answer-q"), idx = +btn.getAttribute("data-idx");
    var q = QUESTIONS.filter(function (x) { return x.id === qid; })[0];
    if (!q) return;
    var card = btn.closest(".quiz-card");
    card.querySelectorAll(".quiz-opt").forEach(function (b, i) {
      b.disabled = true;
      if (i === q.answer) b.classList.add("correct");
      else if (i === idx) b.classList.add("wrong");
    });
    var fb = card.querySelector("[data-feedback]");
    var ok = idx === q.answer;
    if (ok) {
      state.solved[qid] = true;
      state.mistakes = state.mistakes.filter(function (m) { return m !== qid; });
    } else if (state.mistakes.indexOf(qid) < 0) {
      state.mistakes.push(qid);
    }
    save(); renderSidebar();
    fb.className = "feedback show " + (ok ? "ok" : "bad");
    fb.innerHTML = "<strong>" + (ok ? "Correct." : "Not quite — the correct answer is " + "ABCD"[q.answer] + ".") + "</strong>" +
      "<p>" + esc(q.solution) + "</p><p><em>Why the tempting wrong routes fail: " + esc(q.whyOthersFail) + "</em></p>" +
      '<p class="kbd-hint">Source: ' + esc(q.source) + "</p>";
  }

  /* ---------- routing ---------- */
  function route() {
    var h = (location.hash || "#/").replace(/^#\/?/, "");
    var parts = h.split("/").map(decodeURIComponent);
    if (parts[0] === "subject" && bySlug && MANIFEST.some(function (u) { return u.subject === parts[1]; })) viewSubject(parts[1]);
    else if (parts[0] === "chapter" && parts[1]) viewChapter(parts[1]);
    else if (parts[0] === "practice") viewPractice();
    else if (parts[0] === "revise") viewRevise();
    else if (parts[0] === "syllabus") viewSyllabus();
    else viewHome();
    window.scrollTo(0, 0);
  }

  /* ---------- global events ---------- */
  document.addEventListener("click", function (e) {
    var ans = e.target.closest("[data-answer-q]");
    if (ans) { onAnswer(ans); return; }
    var hint = e.target.closest("[data-hint-q]");
    if (hint) {
      var qid = hint.getAttribute("data-hint-q");
      var q = QUESTIONS.filter(function (x) { return x.id === qid; })[0];
      var card = hint.closest(".quiz-card"), fb = card.querySelector("[data-feedback]");
      fb.className = "feedback show ok";
      fb.innerHTML = "<strong>Hint.</strong><p>" + esc(q.hint) + "</p>";
      hint.disabled = true; hint.textContent = "Hint shown";
      return;
    }
    var act = e.target.closest("[data-action]");
    if (act) {
      var a = act.getAttribute("data-action");
      if (a === "bookmark") {
        var slug = act.getAttribute("data-slug"), i = state.bookmarks.indexOf(slug);
        if (i >= 0) state.bookmarks.splice(i, 1); else state.bookmarks.push(slug);
        save(); renderSidebar();
        act.textContent = i >= 0 ? "☆ Bookmark" : "★ Bookmarked";
      } else if (a === "practice-start") {
        startPractice($("#practiceSet").value);
      } else if (a === "practice-next") {
        practiceIdx++; renderPracticeQuestion();
      } else if (a === "flash-flip") {
        window.__flashFlipped = !window.__flashFlipped; showFlash();
      } else if (a === "flash-next") {
        window.__deckIdx++; window.__flashFlipped = false; showFlash();
      } else if (a === "flash-prev") {
        window.__deckIdx = Math.max(0, window.__deckIdx - 1); window.__flashFlipped = false; showFlash();
      } else if (a === "flash-shuffle") {
        window.__deck = shuffle(window.__deck.slice()); window.__deckIdx = 0; window.__flashFlipped = false; showFlash();
      }
      return;
    }
    var reveal = e.target.closest("[data-reveal]");
    if (reveal) {
      var sol = document.getElementById("sol-" + reveal.getAttribute("data-reveal"));
      if (sol) sol.classList.toggle("show");
      return;
    }
    var clearM = e.target.closest("[data-clear-mistake]");
    if (clearM) {
      var id = clearM.getAttribute("data-clear-mistake");
      state.mistakes = state.mistakes.filter(function (m) { return m !== id; });
      save(); viewRevise();
      return;
    }
    if (!e.target.closest(".searchbox")) $("#searchResults").classList.remove("open");
  });

  document.addEventListener("change", function (e) {
    var cb = e.target.closest("[data-done-slug]");
    if (cb) {
      var key = cb.getAttribute("data-done-slug") + "::" + cb.getAttribute("data-done-idx");
      if (cb.checked) state.done[key] = true; else delete state.done[key];
      save();
      var label = cb.nextElementSibling;
      if (label) label.classList.toggle("done-text", cb.checked);
      return;
    }
    if (e.target.id === "personalNote") {
      state.notes[e.target.getAttribute("data-note-slug")] = e.target.value;
      save();
      var st = $("#noteStatus"); if (st) st.textContent = "Saved on this device ✓";
    }
  });

  /* search */
  var searchInput = $("#search"), searchBox = $("#searchResults");
  searchInput.addEventListener("input", function () {
    var q = searchInput.value.trim().toLowerCase();
    if (q.length < 2) { searchBox.classList.remove("open"); return; }
    var hits = MANIFEST.filter(function (u) {
      return u.title.toLowerCase().indexOf(q) >= 0 || u.subject.toLowerCase().indexOf(q) >= 0 ||
        u.subtopics.some(function (s) { return s.toLowerCase().indexOf(q) >= 0; });
    }).slice(0, 8);
    searchBox.innerHTML = hits.length ? hits.map(function (u) {
      return '<a href="#chapter/' + u.slug + '"><strong>' + esc(u.title) + "</strong><small>" + esc(u.subject) + " · Unit " + u.unit + "</small></a>";
    }).join("") : '<a href="#syllabus">No chapter matched — see the full manifest</a>';
    searchBox.classList.add("open");
  });
  searchInput.addEventListener("keydown", function (e) { if (e.key === "Escape") searchBox.classList.remove("open"); });
  searchBox.addEventListener("click", function () { searchBox.classList.remove("open"); searchInput.value = ""; });

  /* theme + reading mode */
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    $("#themeBtn").textContent = t === "dark" ? "Light mode" : "Dark mode";
    try { localStorage.setItem("jeeTheme", t); } catch (e) {}
  }
  var savedTheme = "light";
  try { savedTheme = localStorage.getItem("jeeTheme") || "light"; } catch (e) {}
  applyTheme(savedTheme === "dark" ? "dark" : "light");
  $("#themeBtn").addEventListener("click", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
  try { if (localStorage.getItem("jeeReading") === "1") { document.body.classList.add("reading"); $("#readingBtn").setAttribute("aria-pressed", "true"); } } catch (e) {}
  $("#readingBtn").addEventListener("click", function () {
    var on = document.body.classList.toggle("reading");
    this.setAttribute("aria-pressed", on ? "true" : "false");
    try { localStorage.setItem("jeeReading", on ? "1" : "0"); } catch (e) {}
  });

  /* unverified-content banner: dismissible for this browser session only */
  try {
    if (sessionStorage.getItem("jeeVerifyBannerDismissed") === "1") {
      var b0 = document.getElementById("verifyBanner"); if (b0) b0.style.display = "none";
    }
  } catch (e) {}
  var verifyClose = document.getElementById("verifyClose");
  if (verifyClose) verifyClose.addEventListener("click", function () {
    var b = document.getElementById("verifyBanner"); if (b) b.style.display = "none";
    try { sessionStorage.setItem("jeeVerifyBannerDismissed", "1"); } catch (e) {}
  });

  renderSidebar();
  window.addEventListener("hashchange", route);
  route();
})();
