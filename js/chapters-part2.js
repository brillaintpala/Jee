/* JEE NOTES — deep chapters batch 2 (Physics). Extends JEE_CHAPTERS from chapters.js.
   Original notes written for this site against the NTA syllabus manifest scope. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});

  C["work-energy-power"] = {
    intro: "Force tells you how motion changes moment by moment; energy tells you the net result without tracking every instant. This chapter is the accounting system that lets you solve problems where forces vary, paths are curved, or time is never asked for.",
    formulas: [
      ["Work by a variable force", "W=\\int_{\\vec{r}_1}^{\\vec{r}_2}\\vec{F}\\cdot d\\vec{r}"],
      ["Work–energy theorem", "W_{net}=\\Delta K=\\tfrac12 mv_f^{2}-\\tfrac12 mv_i^{2}"],
      ["Spring potential energy", "U=\\tfrac12 kx^{2}"],
      ["Power", "P=\\vec{F}\\cdot\\vec{v}=\\frac{W}{t}"]
    ],
    sections: [
      { h: "1. Work is force along displacement", body: [
        "For a constant force, W = <b>F</b>·<b>s</b> = Fs cosθ: only the component along the displacement does work. Perpendicular components (centripetal force in circular motion, normal reaction on a sliding block) do zero work. For variable forces, chop the path into tiny pieces and sum: W = ∫<b>F</b>·d<b>r</b>. On a force–displacement graph, work is the area under the curve — the same area-reading skill as velocity–time graphs, one level up."
      ], formula: "W=\\int \\vec{F}\\cdot d\\vec{r}" },
      { h: "2. The work–energy theorem, derived in two lines", body: [
        "Start from Newton's second law along the path: F = m dv/dt. Multiply by dx and use dx/dt = v: F dx = m v dv. Integrate from initial to final speed and the right side is exactly ½mv_f² − ½mv_i². So the net work equals the change in kinetic energy — always, for any force, conservative or not. This is not an extra law; it is Newton's second law integrated along the path, which is why it works when direct integration of acceleration over time would be painful."
      ]},
      { h: "3. Potential energy and when mechanical energy is conserved", body: [
        "A conservative force (gravity, spring) has work depending only on endpoints, so its work can be stored as potential energy: gravity PE = mgh (near Earth), spring PE = ½kx² measured from natural length. When only conservative forces do work, KE + PE is constant and you can equate states directly without knowing the path. Friction is non-conservative: it converts mechanical energy to heat, and the 'missing' amount equals f_k × distance slid — you must account for the path length, not just endpoints."
      ], bullets: [
        "Choose the zero of gravitational PE arbitrarily; only differences matter.",
        "Spring PE is zero at natural length and positive in both extension and compression.",
        "Normal reaction from a fixed surface does no work; from a moving wedge it can."
      ]},
      { h: "4. Vertical circles and collisions", body: [
        "In vertical circular motion, energy conservation links speeds at different heights, while Newton II radially gives the tension: at the top, for a string to stay taut you need tension ≥ 0, hence minimum speed at the top is √(gR) (using mg = mv²/R). At the bottom tension is T = mg + mv²/R. Collisions are classified by kinetic energy: elastic (KE conserved, e = 1), perfectly inelastic (bodies stick, maximum KE loss), with coefficient of restitution e = relative speed of separation / relative speed of approach. Momentum is conserved in all collisions when external impulse is negligible during the short impact."
      ], formula: "e=\\frac{v_{sep}}{v_{app}},\\qquad v_{min,top}=\\sqrt{gR}\\ \\text{(string)}" },
      { h: "5. Worked example — stopping distance", body: [
        "A 1000 kg car at 20 m/s brakes with kinetic friction coefficient 0.5 (g = 10 m/s²). Friction force = 0.5 × 1000 × 10 = 5000 N. Work–energy: ½(1000)(20²) = friction × distance ⇒ 200 000 = 5000 × d ⇒ d = 40 m. Notice speed enters squared: doubling speed quadruples stopping distance (at fixed friction). JEE Main loves this punchline — energy methods reveal scalings that force methods hide."
      ]}
    ],
    misconceptions: [
      "'Work is always force × distance' — only the displacement-parallel component counts; cosθ is not decoration.",
      "'Mechanical energy is always conserved' — friction and other non-conservative forces break it by exactly their work.",
      "'A string can push' — at the top of a vertical circle a string goes slack below √(gR); a rod can sustain compression, a string cannot."
    ],
    summary: ["W = ∫F·dr; perpendicular forces do no work.", "Net work = ΔKE, always — it is Newton II integrated along the path.", "Conservative ⇒ KE+PE constant; friction loss = f × path length.", "Vertical circle: tension from radial Newton II + energy for speeds."]
  };

  C["rotational-motion"] = {
    intro: "Rotation is translation's mirror image: angle for position, angular velocity for velocity, torque for force, moment of inertia for mass. Master the dictionary and every linear result you know — including energy and angular momentum conservation — transfers across.",
    formulas: [
      ["Centre of mass (discrete)", "\\vec{R}_{cm}=\\frac{\\sum m_i\\vec{r}_i}{\\sum m_i}"],
      ["Torque and rotational Newton II", "\\vec{\\tau}=\\vec{r}\\times\\vec{F},\\qquad \\vec{\\tau}_{net}=I\\vec{\\alpha}"],
      ["Angular momentum", "\\vec{L}=\\vec{r}\\times\\vec{p}=I\\vec{\\omega}"],
      ["Rolling kinetic energy", "K=\\tfrac12 Mv_{cm}^{2}+\\tfrac12 I\\omega^{2}"]
    ],
    sections: [
      { h: "1. Centre of mass: the body's representative point", body: [
        "For a system of particles, the centre of mass moves exactly as if all mass were concentrated there and all external forces applied there. Internal forces cannot move it. For a rigid body it is a distribution-weighted average of position — for uniform bodies, often the geometric centre. Explosions and collisions are safest analysed in the centre-of-mass frame, where total momentum is zero before and after."
      ], formula: "x_{cm}=\\frac{m_1x_1+m_2x_2+\\cdots}{m_1+m_2+\\cdots}" },
      { h: "2. Torque, moment of inertia, and their theorems", body: [
        "Torque τ = rF sinθ measures twisting effectiveness: it depends on force, lever arm, and angle. Moment of inertia I = Σmr² (continuous: ∫r²dm) measures mass distribution relative to the axis — the same body has different I about different axes. Two theorems shortcut calculations: the parallel-axis theorem I = I_cm + Md² for any axis parallel to one through the centre of mass, and the perpendicular-axis theorem I_z = I_x + I_y, valid only for planar laminas with x, y in the plane and z perpendicular."
      ], bullets: [
        "Ring about centre (⊥ plane): MR². Disc about centre: ½MR². Solid sphere about diameter: ⅔MR². Thin rod about centre ⊥: ML²/12; about end: ML²/3.",
        "Radius of gyration k: I = Mk² — a length characterising how far mass sits from the axis.",
        "Perpendicular-axis theorem fails for 3D bodies (it is a lamina theorem)."
      ]},
      { h: "3. Rotational dynamics and angular momentum", body: [
        "With torque about a fixed axis, τ = Iα mirrors F = ma. The deeper conservation law: if net external torque about a point (or the CM) is zero, angular momentum L about that point is conserved — even when kinetic energy is not, and even when the moment of inertia changes. A skater pulling arms in reduces I, so ω rises to keep L = Iω constant; a diver tucking spins faster. Central forces (gravity) exert no torque about the centre, which is why Kepler's second law holds."
      ], formula: "\\vec{\\tau}_{ext}=0\\ \\Longrightarrow\\ \\vec{L}=\\text{constant}" },
      { h: "4. Rolling without slipping", body: [
        "Pure rolling combines translation of the CM with rotation: v_cm = Rω, and the contact point is instantaneously at rest. Kinetic energy splits into translational ½Mv² plus rotational ½Iω². Rolling down an incline, friction acts (statically) to provide torque but does no work in pure rolling since the contact point does not move — energy conservation gives speeds directly: mgh = ½Mv²(1 + I/MR²). A ring (I = MR²) rolls slowest, a solid sphere fastest, because more of the energy is 'locked' in rotation for larger I/MR²."
      ]},
      { h: "5. Worked example — sphere vs ring down a ramp", body: [
        "A solid sphere and a ring (same M, R) roll without slipping from height h. Sphere: mgh = ½Mv² + ½(⅔MR²)(v²/R²) = ½Mv²(1 + ⅔) ⇒ v² = 6gh/5. Ring: mgh = ½Mv²(1 + 1) ⇒ v² = gh. The sphere arrives faster (1.20 gh vs 1.00 gh in v²). No force analysis needed — energy plus the rolling constraint is the whole solution, and it works for any ramp shape."
      ]}
    ],
    misconceptions: [
      "'Moment of inertia is a property of the body alone' — it also depends on the axis; always state the axis.",
      "'Angular momentum conservation needs no external force' — it needs no net external *torque* about the chosen point; forces through that point are fine.",
      "'Friction always opposes motion and reduces rolling speed' — in pure rolling static friction enables rotation and does no work."
    ],
    summary: ["CM moves under external forces only.", "τ = Iα; I depends on axis; use parallel/perpendicular theorems carefully.", "τ_ext = 0 ⇒ L conserved — I changes trade against ω.", "Pure rolling: v = Rω and KE splits translation + rotation."]
  };

  C["gravitation"] = {
    intro: "Gravity is the cleanest force in the syllabus: one inverse-square law explains falling apples, planetary orbits, and satellite engineering. This chapter derives the satellite toolkit from Newton's law plus circular-motion dynamics.",
    formulas: [
      ["Gravitation law and g", "F=\\frac{GMm}{r^{2}},\\qquad g=\\frac{GM}{R^{2}}"],
      ["Orbital speed and period", "v_o=\\sqrt{\\frac{GM}{r}},\\qquad T=2\\pi\\sqrt{\\frac{r^{3}}{GM}}"],
      ["Potential energy / potential", "U=-\\frac{GMm}{r},\\qquad V=-\\frac{GM}{r}"],
      ["Escape speed (surface)", "v_e=\\sqrt{\\frac{2GM}{R}}=\\sqrt{2gR}"]
    ],
    sections: [
      { h: "1. From Kepler's laws to Newton's law", body: [
        "Kepler's empirical laws — elliptical orbits with the Sun at a focus, equal areas in equal times, T² ∝ a³ — are consequences of an inverse-square central force F ∝ 1/r². Newton universalised it: every pair of masses attracts with F = GMm/r² along the joining line. The equal-areas law is angular momentum conservation in disguise (central force ⇒ no torque), and T² ∝ r³ is exactly the circular-orbit period law below."
      ]},
      { h: "2. Variation of g with altitude and depth", body: [
        "At height h above the surface, g_h = GM/(R+h)² = g(1 − 2h/R) approximately for h ≪ R. At depth d below the surface, only the sphere of radius (R−d) contributes (shell theorem), giving g_d = g(1 − d/R) — linear, reaching zero at Earth's centre. Shell theorem facts worth memorising: inside a uniform spherical shell gravity is zero; outside, the shell acts like its mass at the centre."
      ], bullets: [
        "g is maximum at the surface — altitude and depth both reduce it.",
        "Earth's rotation reduces apparent g further at the equator (small effect, conceptual in JEE Main)."
      ]},
      { h: "3. Potential, potential energy, and escape velocity", body: [
        "Gravitational potential energy with zero at infinity is negative, U = −GMm/r: bound systems have negative total energy. Escape speed from the surface makes total energy exactly zero: ½mv_e² − GMm/R = 0 ⇒ v_e = √(2GM/R) ≈ 11.2 km/s for Earth. Escape speed is independent of the projectile's mass and direction (for a spherical, non-rotating planet) — a favourite conceptual trap."
      ], formula: "U=-\\frac{GMm}{r},\\qquad v_e=\\sqrt{2gR}\\approx11.2\\ \\text{km/s}" },
      { h: "4. Satellites: speed, period, energy", body: [
        "For a circular orbit of radius r, gravity supplies the centripetal force: mv²/r = GMm/r², so v = √(GM/r) — higher orbits are slower. Period follows Kepler III, T = 2π√(r³/GM). Total energy is E = K + U = ½mv² − GMm/r = −GMm/(2r) = −K: bound orbits have negative energy, and raising an orbit (increasing r) makes E less negative — you must add energy to go higher, yet the satellite then moves slower. That inversion surprises everyone once."
      ]},
      { h: "5. Worked example — escape from orbit", body: [
        "A satellite in low orbit moves at v_o = √(GM/R) ≈ 7.9 km/s. To escape Earth's gravity from that orbit it needs v_e = √(2GM/R) = √2 · v_o ≈ 11.2 km/s — only about 41% more speed, because it already has kinetic energy and needs to reach zero total energy. Options claiming 'double the speed' confuse speed with energy, which scales as speed squared."
      ]}
    ],
    misconceptions: [
      "'Satellites are weightless because there is no gravity up there' — orbital gravity is ~90% of surface g in low orbit; astronauts float because they are in continuous free fall with their spacecraft.",
      "'Higher orbit = faster satellite' — v = √(GM/r) decreases with r.",
      "'Escape velocity depends on the object's mass' — it cancels; v_e depends only on the planet."
    ],
    summary: ["F = GMm/r²; g = GM/R² at the surface.", "g falls with altitude (1/r²) and linearly with depth.", "U = −GMm/r; escape needs total energy ≥ 0.", "Circular orbit: v = √(GM/r), E = −GMm/2r (negative)."]
  };

  C["oscillations-waves"] = {
    intro: "Oscillation is nature's favourite pattern: any system displaced slightly from stable equilibrium, with a restoring force proportional to displacement, sings at a characteristic frequency. Waves are oscillations handed from place to place — this chapter treats both, with the graphs that connect them.",
    formulas: [
      ["SHM equation", "x=A\\sin(\\omega t+\\phi),\\quad v=A\\omega\\cos(\\omega t+\\phi),\\quad a=-\\omega^{2}x"],
      ["Spring and pendulum periods", "T=2\\pi\\sqrt{\\frac{m}{k}},\\qquad T=2\\pi\\sqrt{\\frac{l}{g}}"],
      ["Wave speed", "v=f\\lambda=\\frac{\\omega}{k}"],
      ["String harmonics", "f_n=\\frac{nv}{2L}\\ (n=1,2,3,\\ldots)"]
    ],
    sections: [
      { h: "1. SHM: the equation and its energy", body: [
        "Simple harmonic motion is defined by a = −ω²x: acceleration proportional to displacement, directed back to equilibrium. Integrating gives x = A sin(ωt + φ), with amplitude A and phase φ encoding start conditions. Energy sloshes between KE and PE: U = ½kx², K = ½k(A² − x²), total E = ½kA² constant. Velocity is maximum at equilibrium (x = 0) and zero at extremes (x = ±A); acceleration is the reverse. The x–v graph is an ellipse — examiners love asking students to read A and vmax = Aω off it."
      ], formula: "a=-\\omega^{2}x,\\qquad E=\\tfrac12 kA^{2}" },
      { h: "2. Spring–mass and pendulum, derived", body: [
        "For a spring, Hooke's law F = −kx plus Newton II gives a = −(k/m)x, so ω = √(k/m) and T = 2π√(m/k). For a simple pendulum displaced by small angle θ, the tangential restoring force is −mg sinθ ≈ −mgθ (small-angle approximation), giving T = 2π√(l/g) — independent of bob mass and (for small angles) amplitude. Every 'period is independent of X' option in JEE Main targets exactly these cancellations."
      ], bullets: [
        "Doubling pendulum length multiplies T by √2, not 2.",
        "A pendulum on the Moon (g/6) has period √6 times longer.",
        "Spring period depends on mass: four times the mass ⇒ double the period."
      ]},
      { h: "3. Waves: transport without transport of matter", body: [
        "A travelling wave y(x,t) = A sin(ωt − kx) moves its pattern at speed v = ω/k = fλ while each particle merely oscillates about its position. Transverse waves displace perpendicular to travel (light, string waves); longitudinal waves displace along it (sound, pressure waves). Superposition: displacements add. Reflection from a fixed end flips phase by π; from a free end it does not — the boundary condition that quantises standing waves."
      ]},
      { h: "4. Standing waves, harmonics, beats", body: [
        "On a string fixed at both ends, standing waves fit whole half-wavelengths: L = nλ/2, so f_n = nv/2L with fundamental f₁ = v/2L. Organ pipes quantise differently: closed pipe admits only odd harmonics (λ/4, 3λ/4…), open pipe admits all (λ/2, λ…). Two close frequencies superpose to beats with frequency |f₁ − f₂| — the principle behind tuning instruments and measuring unknown frequencies with a known tuning fork."
      ], formula: "f_{beat}=|f_1-f_2|,\\qquad f_n^{\\text{closed pipe}}=(2n-1)\\frac{v}{4L}" },
      { h: "5. Worked example — beats and harmonics", body: [
        "A 256 Hz tuning fork sounded with an unknown fork gives 4 beats/s. The unknown is 252 Hz or 260 Hz — beats alone cannot tell which; loading the unknown fork with wax (lowering its frequency) and listening decides: if beats increase, the unknown was 260 Hz. Separately, a string of length 1 m with wave speed 100 m/s fixed at both ends has fundamental 50 Hz and harmonics 100, 150, 200 Hz… — spacing between harmonics always equals the fundamental."
      ]}
    ],
    misconceptions: [
      "'At maximum displacement, velocity is maximum' — reversed: v = 0 at extremes, maximum at equilibrium; acceleration does the opposite.",
      "'Pendulum period depends on amplitude' — only beyond the small-angle approximation (syllabus assumes small oscillations).",
      "'Particles travel with the wave' — the pattern travels; particles oscillate about fixed positions."
    ],
    summary: ["SHM ⇔ a = −ω²x; E = ½kA² constant, v_max = Aω at centre.", "T_spring = 2π√(m/k); T_pendulum = 2π√(l/g) (small angle).", "v = fλ; fixed-end reflection flips phase.", "String: f_n = nv/2L; closed pipe: odd harmonics only; beats = |f₁−f₂|."]
  };

  if (typeof module !== "undefined" && module.exports) module.exports = g.JEE_CHAPTERS;
})(typeof window !== "undefined" ? window : globalThis);
