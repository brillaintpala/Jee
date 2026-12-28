/* JEE NOTES — interactive teaching animations (Canvas 2D, no dependencies).
   Each animation is bound to one concept, has play/pause/reset and live
   values, and respects prefers-reduced-motion (starts paused). */
(function (g) {
  "use strict";
  var reduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setup(box, title, controlsHTML, readoutHTML) {
    box.innerHTML =
      '<div class="anim-head"><strong>' + title + '</strong>' +
      '<span><button type="button" class="btn small play">Pause</button> <button type="button" class="btn small reset">Reset</button></span></div>' +
      '<canvas width="640" height="280" aria-label="' + title + ' animation canvas"></canvas>' +
      '<div class="anim-controls">' + controlsHTML + '</div>' +
      '<div class="anim-readout" aria-live="polite">' + readoutHTML + '</div>';
    var cv = box.querySelector("canvas");
    var ctx = cv.getContext("2d");
    function fit() {
      var w = Math.min(box.clientWidth || 640, 900);
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = w * dpr; cv.height = 280 * dpr;
      cv.style.width = w + "px"; cv.style.height = "280px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return w;
    }
    return { box: box, cv: cv, ctx: ctx, fit: fit,
             readout: box.querySelector(".anim-readout"),
             playBtn: box.querySelector(".play"), resetBtn: box.querySelector(".reset"),
             q: function (s) { return box.querySelector(s); } };
  }
  function loop(state, step) {
    var playing = !reduced, last = performance.now(), t = 0;
    state.playBtn.textContent = playing ? "Pause" : "Play";
    state.playBtn.addEventListener("click", function () {
      playing = !playing;
      state.playBtn.textContent = playing ? "Pause" : "Play";
      if (playing) last = performance.now();
    });
    state.resetBtn.addEventListener("click", function () { t = 0; state.draw(0); });
    function frame(now) {
      if (!document.contains(state.cv)) return; /* navigated away — stop, don't leak loops */
      var dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (playing) t += dt;
      state.draw(t);
      requestAnimationFrame(frame);
    }
    state.draw(0);
    requestAnimationFrame(frame);
    window.addEventListener("resize", function () { state.width = state.fit(); state.draw(t); });
  }
  function slider(parent, id, label, min, max, val, step) {
    return '<label>' + label + ' <input id="' + id + '" type="range" min="' + min + '" max="' + max + '" step="' + (step || 1) + '" value="' + val + '"> <span class="val"></span></label>';
  }
  function bindVal(state, id) {
    var el = state.q("#" + id), out = el.parentElement.querySelector(".val");
    function upd() { out.textContent = el.value; }
    el.addEventListener("input", upd); upd();
    return el;
  }

  /* Projectile: independent x (uniform) and y (free fall) motions. */
  function projectile(box) {
    var s = setup(box, "Projectile motion — vary u and θ, watch R, H, T change live",
      slider(s, "pu", "u (m/s)", 5, 40, 20) + slider(s, "pa", "θ (°)", 5, 85, 45),
      "Drag the sliders. Complementary angles give the same range but different flight times.");
    s.width = s.fit();
    var uEl = bindVal(s, "pu"), aEl = bindVal(s, "pa");
    var G = 10;
    s.draw = function (t) {
      var u = +uEl.value, th = +aEl.value * Math.PI / 180;
      var T = 2 * u * Math.sin(th) / G, R = u * u * Math.sin(2 * th) / G, H = u * u * Math.sin(th) ** 2 / (2 * G);
      var tt = T === 0 ? 0 : (t % (T * 1.35)) ;
      if (tt > T) tt = T;
      var x = u * Math.cos(th) * tt, y = u * Math.sin(th) * tt - 0.5 * G * tt * tt;
      var W = s.width, Hh = 280, pad = 34;
      var scale = Math.min((W - pad * 2) / Math.max(R, 1), (Hh - pad * 2) / Math.max(H * 1.25, 1));
      var ctx = s.ctx; ctx.clearRect(0, 0, W, Hh);
      ctx.strokeStyle = "#94a3b8"; ctx.beginPath(); ctx.moveTo(pad, Hh - pad); ctx.lineTo(W - pad, Hh - pad); ctx.stroke();
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2; ctx.beginPath();
      for (var i = 0; i <= 60; i++) { var ti = T * i / 60; var xi = u * Math.cos(th) * ti, yi = u * Math.sin(th) * ti - 0.5 * G * ti * ti;
        var px = pad + xi * scale, py = Hh - pad - yi * scale; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(pad + x * scale, Hh - pad - y * scale, 6, 0, 7); ctx.fill();
      ctx.fillStyle = "#334155"; ctx.font = "12px system-ui";
      ctx.fillText("R = " + R.toFixed(1) + " m", pad + 6, Hh - 8);
      s.readout.textContent = "u = " + u + " m/s, θ = " + aEl.value + "° → R = " + R.toFixed(1) + " m, H = " + H.toFixed(1) + " m, T = " + T.toFixed(2) + " s. Try θ and 90°−θ: same R, different H and T.";
    };
    loop(s, null);
  }

  /* SHM: mass position synced with x(t) graph. */
  function shm(box) {
    var s = setup(box, "Simple harmonic motion — position, velocity and the x–t graph stay in sync",
      slider(s, "sa", "Amplitude A", 1, 5, 3) + slider(s, "sf", "Frequency (Hz)", 0.2, 2, 0.8, 0.1),
      "x = A sin(ωt). Velocity is greatest at equilibrium, zero at the extremes.");
    s.width = s.fit();
    var aEl = bindVal(s, "sa"), fEl = bindVal(s, "sf");
    s.draw = function (t) {
      var A = +aEl.value, w = 2 * Math.PI * (+fEl.value);
      var x = A * Math.sin(w * t), v = A * w * Math.cos(w * t);
      var W = s.width, ctx = s.ctx; ctx.clearRect(0, 0, W, 280);
      var midX = W / 2, midY = 70, unit = 42;
      ctx.strokeStyle = "#94a3b8"; ctx.beginPath(); ctx.moveTo(20, midY); ctx.lineTo(W - 20, midY); ctx.stroke();
      /* spring */
      ctx.strokeStyle = "#64748b"; ctx.beginPath(); ctx.moveTo(20, midY);
      var x0 = midX - 70 + x * unit;
      for (var i = 1; i < 10; i++) ctx.lineTo(20 + i * ((x0 - 20) / 10), midY + (i % 2 ? -10 : 10));
      ctx.lineTo(x0, midY); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.fillRect(x0, midY - 14, 26, 28);
      /* graph */
      var gy = 205, gamp = 52, tscale = 62;
      ctx.strokeStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(20, gy); ctx.lineTo(W - 20, gy); ctx.stroke();
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2; ctx.beginPath();
      for (var px = 0; px <= W - 40; px += 3) { var gx = A * Math.sin(w * (px / tscale)); var py = gy - gx * (gamp / 5);
        px ? ctx.lineTo(20 + px, py) : ctx.moveTo(20 + px, py); }
      ctx.stroke(); ctx.lineWidth = 1;
      var curPx = 20 + (t * tscale) % (W - 40);
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(curPx, gy - x * (gamp / 5), 5, 0, 7); ctx.fill();
      ctx.fillStyle = "#334155"; ctx.font = "12px system-ui";
      ctx.fillText("mass position x", 20, 130); ctx.fillText("x(t) graph →", 20, gy - gamp - 8);
      s.readout.textContent = "x = " + x.toFixed(2) + ", v = " + v.toFixed(2) + " (ω = " + w.toFixed(2) + " rad/s). At x = 0 speed is maximum; at the extremes x = ±A, v = 0 and acceleration is maximum.";
    };
    loop(s, null);
  }

  /* Argand plane: z and z² — multiplication rotates and scales. */
  function argand(box) {
    var s = setup(box, "Argand plane — plot z = a + ib, then watch z² rotate and scale",
      slider(s, "za", "a (real)", -4, 4, 2) + slider(s, "zb", "b (imag)", -4, 4, 1),
      "z² = (a² − b²) + 2abi: its argument is twice arg(z), its modulus is |z|².");
    s.width = s.fit();
    var aEl = bindVal(s, "za"), bEl = bindVal(s, "zb");
    s.draw = function () {
      var a = +aEl.value, b = +bEl.value;
      var W = s.width, ctx = s.ctx; ctx.clearRect(0, 0, W, 280);
      var unit = 26, ox = W / 2 - 90, oy = 140;
      ctx.strokeStyle = "#cbd5e1"; ctx.beginPath();
      ctx.moveTo(ox - 5 * unit, oy); ctx.lineTo(ox + 6 * unit, oy);
      ctx.moveTo(ox, oy - 5 * unit); ctx.lineTo(ox, oy + 5 * unit); ctx.stroke();
      function pt(zr, zi, col, label) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(ox + zr * unit, oy - zi * unit, 6, 0, 7); ctx.fill();
        ctx.font = "12px system-ui"; ctx.fillText(label, ox + zr * unit + 10, oy - zi * unit - 6);
      }
      pt(-a * b * 2, 0, "transparent", ""); /* keeps scale honest if z² goes off-chart */
      var c = a * a - b * b, d = 2 * a * b;
      ctx.strokeStyle = "#2563eb"; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + a * unit, oy - b * unit); ctx.stroke();
      ctx.strokeStyle = "#dc2626"; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + c * unit, oy - d * unit); ctx.stroke();
      pt(a, b, "#2563eb", "z = " + a + (b >= 0 ? "+" : "") + b + "i");
      pt(c, d, "#dc2626", "z² = " + c + (d >= 0 ? "+" : "") + d + "i");
      var mod = Math.hypot(a, b), arg = Math.atan2(b, a) * 180 / Math.PI;
      s.readout.textContent = "|z| = " + mod.toFixed(2) + ", arg z = " + arg.toFixed(0) + "°. Then |z²| = " + (mod * mod).toFixed(2) + " and arg(z²) = " + (2 * arg).toFixed(0) + "° (mod 360°).";
    };
    loop(s, null);
  }

  /* Tangent explorer: slope of y = x²/10 at a movable point. */
  function tangent(box) {
    var s = setup(box, "Derivative as slope — slide x₀ and watch the tangent line",
      slider(s, "tx", "x₀", -30, 30, 12),
      "Slope at x₀ is f′(x₀) = x₀/5 here. Where the slope is 0, the graph levels off.");
    s.width = s.fit();
    var xEl = bindVal(s, "tx");
    s.draw = function () {
      var x0 = +xEl.value, f = function (x) { return x * x / 10; }, fp = x0 / 5;
      var W = s.width, ctx = s.ctx; ctx.clearRect(0, 0, W, 280);
      var ox = W / 2, oy = 235, unit = 4.6;
      ctx.strokeStyle = "#cbd5e1"; ctx.beginPath();
      ctx.moveTo(16, oy); ctx.lineTo(W - 16, oy); ctx.moveTo(ox, 12); ctx.lineTo(ox, oy + 8); ctx.stroke();
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2; ctx.beginPath();
      for (var px = 16; px <= W - 16; px += 3) { var x = (px - ox) / unit, py = oy - f(x) * unit * 2.2; px === 16 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); }
      ctx.stroke();
      ctx.strokeStyle = "#dc2626"; ctx.beginPath();
      var tx1 = x0 - 26, tx2 = x0 + 26;
      ctx.moveTo(ox + tx1 * unit, oy - (f(x0) + fp * (tx1 - x0)) * unit * 2.2);
      ctx.lineTo(ox + tx2 * unit, oy - (f(x0) + fp * (tx2 - x0)) * unit * 2.2); ctx.stroke(); ctx.lineWidth = 1;
      ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(ox + x0 * unit, oy - f(x0) * unit * 2.2, 6, 0, 7); ctx.fill();
      s.readout.textContent = "At x₀ = " + x0 + ": f(x₀) = " + f(x0).toFixed(1) + ", slope f′(x₀) = " + fp.toFixed(2) + ". Slope is negative left of 0, zero at the vertex, positive right of it.";
    };
    loop(s, null);
  }

  /* Integral as area: rectangles under y = x² from 0 to b approach b³/3. */
  function area(box) {
    var s = setup(box, "Integration as area — area under y = x² from 0 to b is b³/3",
      slider(s, "ab", "Right endpoint b", 0.5, 2.5, 1.5, 0.1) + slider(s, "an", "Rectangles n", 4, 80, 24, 4),
      "More rectangles → the staircase hugs the curve and the estimate tends to the exact integral.");
    s.width = s.fit();
    var bEl = bindVal(s, "ab"), nEl = bindVal(s, "an");
    s.draw = function () {
      var b = +bEl.value, n = Math.round(+nEl.value);
      var W = s.width, ctx = s.ctx; ctx.clearRect(0, 0, W, 280);
      var pad = 44, ox = pad, oy = 238, unit = Math.min((W - pad - 16) / 2.6, 150);
      var yscale = unit / (2.6 * 2.6) * 2.2;
      ctx.strokeStyle = "#94a3b8"; ctx.beginPath(); ctx.moveTo(ox, 12); ctx.lineTo(ox, oy); ctx.lineTo(W - 14, oy); ctx.stroke();
      var dx = b / n, approx = 0;
      for (var i = 0; i < n; i++) {
        var x0 = i * dx, h = x0 * x0; approx += h * dx;
        ctx.fillStyle = "rgba(37,99,235,.28)"; ctx.strokeStyle = "#2563eb";
        ctx.fillRect(ox + x0 * unit, oy - h * yscale, dx * unit, h * yscale);
        ctx.strokeRect(ox + x0 * unit, oy - h * yscale, dx * unit, h * yscale);
      }
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2; ctx.beginPath();
      for (var px = 0; px <= 2.6 * unit; px += 3) { var x = px / unit, py = oy - x * x * yscale; px ? ctx.lineTo(ox + px, py) : ctx.moveTo(ox + px, py); }
      ctx.stroke(); ctx.lineWidth = 1;
      ctx.fillStyle = "#334155"; ctx.font = "12px system-ui";
      ctx.fillText("y = x²", ox + 2.3 * unit, oy - 2.3 * 2.3 * yscale - 6);
      ctx.fillText("b = " + b.toFixed(1), ox + b * unit - 12, oy + 16);
      var exact = b * b * b / 3;
      s.readout.textContent = "n = " + n + " rectangles (left endpoints): estimate = " + approx.toFixed(3) + ". Exact ∫₀^b x²dx = b³/3 = " + exact.toFixed(3) + " (error " + Math.abs(exact - approx).toFixed(3) + "). Slide n up and watch the error shrink — that limit IS the integral.";
    };
    loop(s, null);
  }

  /* Convex lens: object distance slider, principal rays, real image (u > f). */
  function lens(box) {
    var s = setup(box, "Convex lens lab — move the object, watch the real image move and resize",
      slider(s, "lu", "Object distance u (cm)", 22, 60, 35) + slider(s, "lf", "Focal length f (cm)", 12, 24, 18),
      "Ray through centre goes straight; ray parallel to axis bends through the far focal point.");
    s.width = s.fit();
    var uEl = bindVal(s, "lu"), fEl = bindVal(s, "lf");
    s.draw = function () {
      var u = +uEl.value, f = +fEl.value;
      if (u <= f) u = f + 1;
      var v = 1 / (1 / f - 1 / u); // lens formula, real-positive convention
      var m = v / u;
      var W = s.width, ctx = s.ctx; ctx.clearRect(0, 0, W, 280);
      var scale = Math.min((W - 90) / Math.max(u + v, 1), 150 / 24);
      var cx = 70 + u * scale, axisY = 150, hObj = 64, hImg = hObj * m;
      if (hImg > 105) hImg = 105;
      ctx.strokeStyle = "#94a3b8"; ctx.beginPath(); ctx.moveTo(16, axisY); ctx.lineTo(W - 16, axisY); ctx.stroke();
      /* lens */
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(cx, axisY - 105); ctx.lineTo(cx, axisY + 105); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 7, axisY - 105); ctx.lineTo(cx, axisY - 118); ctx.lineTo(cx + 7, axisY - 105); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 7, axisY + 105); ctx.lineTo(cx, axisY + 118); ctx.lineTo(cx + 7, axisY + 105); ctx.stroke(); ctx.lineWidth = 1;
      /* focal points */
      ctx.fillStyle = "#64748b"; ctx.font = "11px system-ui";
      [cx - f * scale, cx + f * scale].forEach(function (fx) { ctx.beginPath(); ctx.arc(fx, axisY, 3, 0, 7); ctx.fill(); });
      ctx.fillText("F", cx - f * scale - 3, axisY - 8); ctx.fillText("F", cx + f * scale - 3, axisY - 8);
      var ox = cx - u * scale, ix = cx + v * scale;
      /* rays from object tip */
      ctx.strokeStyle = "#dc2626";
      ctx.beginPath(); ctx.moveTo(ox, axisY - hObj); ctx.lineTo(cx, axisY - hObj); ctx.lineTo(ix, axisY - hImg); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, axisY - hObj); ctx.lineTo(cx, axisY); ctx.lineTo(ix, axisY - hImg); ctx.stroke();
      /* arrows */
      ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ox, axisY); ctx.lineTo(ox, axisY - hObj); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ix, axisY); ctx.lineTo(ix, axisY - hImg); ctx.stroke(); ctx.lineWidth = 1;
      ctx.fillStyle = "#334155";
      ctx.fillText("object", ox - 12, axisY - hObj - 8); ctx.fillText("image (inverted)", ix - 24, axisY - hImg - 8);
      s.readout.textContent = "u = " + u + " cm, f = " + f + " cm → 1/f = 1/v + 1/u gives v = " + v.toFixed(1) + " cm, magnification m = −v/u = " + (-m).toFixed(2) + " (inverted, " + (m > 1 ? "enlarged" : m < 1 ? "diminished" : "same size") + "). At u = 2f the image is same-size at v = 2f; u → f sends v → ∞.";
    };
    loop(s, null);
  }

  /* Vector dot/cross explorer: angle slider, projections and areas live. */
  function vectors(box) {
    var s = setup(box, "Dot & cross products — one angle controls both",
      slider(s, "va", "Angle θ between a and b (°)", 0, 180, 55),
      "a·b = |a||b|cosθ (projection × length); |a×b| = |a||b|sinθ (parallelogram area).");
    s.width = s.fit();
    var aEl = bindVal(s, "va");
    s.draw = function () {
      var th = +aEl.value * Math.PI / 180, A = 3, B = 4;
      var W = s.width, ctx = s.ctx; ctx.clearRect(0, 0, W, 280);
      var ox = 90, oy = 190, unit = 34;
      var ax = ox + A * unit, ay = oy;
      var bx = ox + B * unit * Math.cos(th), by = oy - B * unit * Math.sin(th);
      /* parallelogram */
      ctx.fillStyle = "rgba(37,99,235,.12)";
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ax, ay); ctx.lineTo(ax + bx - ox, ay + by - oy); ctx.lineTo(bx, by); ctx.closePath(); ctx.fill();
      /* projection of b on a */
      var proj = B * Math.cos(th);
      ctx.strokeStyle = "#94a3b8"; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ox + proj * unit, oy); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ax, ay); ctx.stroke();
      ctx.strokeStyle = "#dc2626";
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, by); ctx.stroke(); ctx.lineWidth = 1;
      /* angle arc */
      ctx.strokeStyle = "#64748b"; ctx.beginPath(); ctx.arc(ox, oy, 26, 0, -th, true); ctx.stroke();
      ctx.fillStyle = "#334155"; ctx.font = "13px system-ui";
      ctx.fillText("a (|a|=3)", ax - 30, oy + 20); ctx.fillText("b (|b|=4)", bx - 10, by - 10);
      ctx.fillText("θ", ox + 32, oy - 6);
      var dot = A * B * Math.cos(th), cross = A * B * Math.sin(th);
      s.readout.textContent = "θ = " + aEl.value + "° → a·b = 3·4·cosθ = " + dot.toFixed(2) + " (negative past 90°: obtuse), |a×b| = 3·4·sinθ = " + cross.toFixed(2) + " (parallelogram area; zero at 0°/180°, max at 90°). Check: (a·b)² + |a×b|² = " + (dot * dot + cross * cross).toFixed(1) + " = (|a||b|)² = 144.";
    };
    loop(s, null);
  }

  var REG = { projectile: projectile, shm: shm, argand: argand, tangent: tangent, area: area, lens: lens, vectors: vectors };
  g.JEE_ANIMATIONS = REG;
  g.JEE_INIT_ANIMS = function (root) {
    (root || document).querySelectorAll("[data-anim]").forEach(function (box) {
      if (box.dataset.done) return; box.dataset.done = "1";
      var fn = REG[box.dataset.anim];
      if (fn) fn(box);
    });
  };
})(typeof window !== "undefined" ? window : globalThis);
