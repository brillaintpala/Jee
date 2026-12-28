/* JEE NOTES — deep chapters batch 3 (Physics B). Extends JEE_CHAPTERS. Original notes. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});

  C["electromagnetic-waves"] = {
    intro: "Maxwell unified electricity, magnetism and light: oscillating electric and magnetic fields sustain each other and travel through vacuum at c. One chapter, one spectrum — from radio to gamma rays — with speed fixed by two lab constants.",
    formulas: [
      ["Speed of light from ε₀, μ₀", "c=\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}\\approx3\\times10^{8}\\ \\text{m/s}"],
      ["Energy density & intensity", "u=\\varepsilon_0E^{2},\\qquad I=c\\,u=\\frac{E_{rms}^{2}}{\\mu_0 c}"],
      ["Photon energy by band", "E=h\\nu=\\frac{hc}{\\lambda}"]
    ],
    sections: [
      { h: "1. Displacement current: Maxwell's completion", body: [
        "Ampère's law failed for charging capacitors: between plates there is no conduction current, yet B exists around them and grows as charge accumulates. Maxwell added displacement current I_d = ε₀ dΦ_E/dt — a changing electric field acts like a current for producing B. With that term, a changing B creates E (Faraday) and a changing E creates B (Ampère–Maxwell): the two sustain each other in free space with no charges present — a self-propagating wave."
      ]},
      { h: "2. Wave properties", body: [
        "EM waves are transverse: E, B and propagation direction mutually perpendicular (right-hand rule: E × B along travel), in phase, with E/B = c. Speed c = 1/√(μ₀ε₀) ≈ 3×10⁸ m/s in vacuum — computed from purely electrical/magnetic lab constants before light's nature was settled, the famous hint that light is electromagnetic. Intensity (Poynting vector) ∝ E_rms² (double the field, quadruple the power). They carry energy and momentum (radiation pressure = I/c on absorption)."
      ], formula: "\\frac{E}{B}=c=\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}},\\qquad \\vec{S}=\\frac{1}{\\mu_0}\\vec{E}\\times\\vec{B}" },
      { h: "3. The electromagnetic spectrum", body: [
        "Ordered by frequency (ascending) / wavelength (descending): radio → microwave → infrared → visible → ultraviolet → X-rays → gamma rays. Sources and uses ascend with photon energy: radio (broadcast, NMR), microwaves (radar, ovens — resonant with water rotation), infrared (night vision, remote controls, molecular vibrations), visible (the only band eyes evolved for), ultraviolet (sterilisation, fluorescence; sunburn risk), X-rays (crystallography, imaging; inner-shell transitions), gamma (nuclear transitions, cancer therapy, sterilisation). Wavelength bands and typical generators (oscillators, Gunn devices, hot bodies, atomic transitions, tubes, nuclei) are the NCERT table JEE Main quotes."
      ], bullets: [
        "Photon energy rises with frequency: E = hf — gamma photons are individually energetic, radio photons collectively so.",
        "All bands travel at c in vacuum; matter refracts/reflects them differently (dispersion, absorption).",
        "Microwaves vs radio differ by apparatus and wavelength regime, not by physics."
      ]},
      { h: "4. Why it matters at JEE Main", body: [
        "Expect: c from ε₀μ₀ computation, E/B ratio, intensity scaling with amplitude, spectrum ordering/source/use matching, and transverse-nature statements. The chapter is short; the marks are in precise recall plus one or two plug-in computations — learn the table by frequency order with one source and one use per band."
      ]}
    ],
    misconceptions: [
      "'EM waves need a medium like sound' — they propagate through vacuum; that is their defining advantage.",
      "'E and B peaks are offset' — in a travelling EM wave E and B oscillate in phase.",
      "'Higher frequency means faster in vacuum' — all bands share c in vacuum; speed differences appear only in media."
    ],
    summary: ["Displacement current completes Ampère: ∂E/∂t → B.", "Transverse, E⊥B⊥k, in phase, E/B = c = 1/√(μ₀ε₀).", "Spectrum by frequency: radio→gamma; sources/uses rise with photon energy.", "Intensity ∝ E_rms²; carries momentum I/c."]
  };

  C["optics"] = {
    intro: "Optics is two theories that both work: rays for instruments (mirrors, lenses, microscopes) and waves for interference, diffraction and polarisation. This is the biggest Physics unit — and among the highest-yield — so the chapter is organised as ray optics first, wave optics second.",
    formulas: [
      ["Mirror & lens formulas", "\\frac{1}{v}+\\frac{1}{u}=\\frac{1}{f}\\ \\text{(mirror)},\\qquad \\frac{1}{v}-\\frac{1}{u}=\\frac{1}{f}\\ \\text{(lens)}"],
      ["Lensmaker & power", "\\frac{1}{f}=(\\mu-1)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right),\\qquad P=\\frac{1}{f(\\text{m})}\\ \\text{(dioptre)}"],
      ["Prism (minimum deviation)", "\\mu=\\frac{\\sin\\left(\\frac{A+\\delta_m}{2}\\right)}{\\sin(A/2)}"],
      ["Young fringe width & single-slit central max", "\\beta=\\frac{\\lambda D}{d},\\qquad \\text{width}=\\frac{2\\lambda D}{a}"]
    ],
    sections: [
      { h: "1. Mirrors and lenses: formulas with sign discipline", body: [
        "Use the Cartesian sign convention: light travels left→right, distances to the left of the pole/centre are negative. Mirror: 1/v + 1/u = 1/f, magnification m = −v/u. Lens: 1/v − 1/u = 1/f, m = v/u. Concave mirror/convex lens: f (mirror) negative / f (lens) positive in this convention — pick one convention and never mix. Spherical surface refraction (single surface) underlies lensmaker's formula: lens power P = 1/f(m) in dioptres; lenses in contact: powers add (1/F = Σ1/fᵢ). Magnification sign encodes orientation (negative = inverted)."
      ], formula: "\\frac{1}{f}=\\sum_i\\frac{1}{f_i}\\ \\text{(thin lenses in contact)},\\qquad P_{total}=P_1+P_2+\\cdots" },
      { h: "2. Refraction phenomena: TIR, prism, instruments", body: [
        "Snell's law μ₁sinθ₁ = μ₂sinθ₂; apparent depth = real depth/μ for near-normal viewing. Total internal reflection (dense→rarer, beyond critical angle sinθ_c = 1/μ) powers optical fibres (clad core guides by repeated TIR) and prism periscopes. Through a prism, deviation δ varies with incidence, minimising at symmetric passage: μ = sin((A+δ_m)/2)/sin(A/2). Compound microscope: objective (short f, near specimen, high magnification) + eyepiece magnifier; astronomical telescope (refracting: objective long f, angles subtended; reflecting: parabolic mirror avoids chromatic aberration) — magnifying powers are ratios of focal lengths with the normal-accommodation corrections NCERT states."
      ], bullets: [
        "Critical angle exists only going rarer; diamond (μ≈2.4) sparkles via low θ_c ≈ 24.6° and cutting.",
        "Power in dioptres: convex +, concave −. A −2 D lens has f = −0.5 m.",
        "Refracting telescope length ≈ f_o + f_e (normal adjustment); microscope ≈ L·f_e/(f_o·u) forms — learn NCERT expressions, not derivations."
      ]},
      { h: "3. Wave optics: Huygens, interference, diffraction", body: [
        "Huygens' principle: every point on a wavefront is a secondary source; the envelope is the new wavefront — it derives reflection/refraction geometry and explains interference naturally. Young's double slit: bright fringes at β = λD/d spacing (coherent sources from one slit split in two), intensity pattern with maxima where path difference is whole wavelengths. Single-slit diffraction spreads light into a central maximum of width 2λD/a (a = slit width) flanked by weaker minima — narrower slit, wider pattern: wave spreading, the opposite of ray intuition."
      ], formula: "\\beta=\\frac{\\lambda D}{d},\\qquad \\Delta y_{central}=\\frac{2\\lambda D}{a},\\qquad a\\sin\\theta=\\lambda\\ \\text{(first minimum)}" },
      { h: "4. Polarisation", body: [
        "Unpolarised light vibrates in all planes; polarisation selects one. Brewster's law: at polarising angle tanθ_B = μ₂/μ₁, reflected light is fully polarised (perpendicular to refracted). A Polaroid transmits one vibrational component (Malus' law I = I₀cos²θ for crossed rotation); uses include sunglasses (cut reflected glare), LCDs, stress analysis and 3D glasses. Polarisation proves light is transverse — longitudinal waves cannot polarise."
      ]},
      { h: "5. Worked example — lens combination and fringes", body: [
        "A convex lens f₁ = +20 cm in contact with concave f₂ = −30 cm: 1/F = 1/20 − 1/30 = (3−2)/60 = 1/60 ⇒ F = +60 cm, P = +1.67 D — net converging, weakly. In YDSE with λ = 600 nm, D = 1 m, d = 1 mm: β = λD/d = 6×10⁻⁷×1/10⁻³ = 0.6 mm per fringe. Both computations are one-formula applications — optics marks reward correct sign/formula selection over long reasoning."
      ]}
    ],
    misconceptions: [
      "'Mirror and lens formulas share signs' — mirrors use + (1/v+1/u), lenses − (1/v−1/u) in Cartesian convention; mixing them flips answers.",
      "'TIR can happen entering a denser medium' — never; it requires denser→rarer beyond critical angle.",
      "'Diffraction means light disappears' — it redistributes intensity (energy conserved, pattern spreads)."
    ],
    summary: ["One sign convention, always: mirror 1/v+1/u=1/f, lens 1/v−1/u=1/f; powers add in contact.", "TIR (sinθ_c=1/μ), prism δ_m formula, microscope/telescope magnifications per NCERT.", "Huygens ⇒ YDSE β=λD/d (coherent), single-slit central width 2λD/a.", "Polarisation (Brewster tanθ_B=μ, Malus cos²) proves transversality."]
  };

  C["dual-nature"] = {
    intro: "Light sometimes behaves as a wave (fringes), sometimes as a particle stream (photoelectric clicks). Einstein's photon reconciled both, and de Broglie mirrored the idea for matter. This short unit carries heavy conceptual weight per page.",
    formulas: [
      ["Einstein photoelectric equation", "K_{max}=h\\nu-\\phi_0,\\qquad eV_0=h\\nu-\\phi_0"],
      ["Photon momentum/energy", "E=h\\nu,\\qquad p=\\frac{h}{\\lambda}=\\frac{E}{c}"],
      ["de Broglie wavelength", "\\lambda=\\frac{h}{mv}=\\frac{h}{p}"]
    ],
    sections: [
      { h: "1. The photoelectric effect and its laws", body: [
        "Hertz noticed UV light eased sparking; Lenard quantified: (a) no emission below a threshold frequency ν₀ however bright the source or long the wait; (b) maximum photoelectron KE grows linearly with ν, independent of intensity; (c) emission is instantaneous; (d) count of electrons ∝ intensity. Wave theory predicts KE ∝ intensity and delay at low intensity — both falsified. Photons fix all four: one photon ↔ one electron, energy hν spent paying the work function φ₀, remainder as KE."
      ], formula: "K_{max}=h\\nu-\\phi_0\\quad\\Rightarrow\\quad eV_0=h(\\nu-\\nu_0)" },
      { h: "2. Einstein's equation and stopping potential", body: [
        "Stopping potential V₀ (retarding voltage stopping even the fastest electrons) measures K_max = eV₀. Graph V₀ vs ν is a straight line: slope h/e (universal constant — measuring it measures Planck's constant), intercept −φ₀/e (material property), x-intercept ν₀ = φ₀/h (threshold). Intensity changes only photocurrent (slope of I–V), never V₀. This trio — slope, intercept, threshold — is the standard JEE Main graph question."
      ], bullets: [
        "Below ν₀: zero emission at any intensity — photons arrive underfunded individually.",
        "Brighter light (same ν): more electrons, same K_max, same V₀.",
        "Work function φ₀ depends on material/surface: Cs ≈ 2.1 eV (visible-sensitive), Pt ≈ 5.6 eV (deep UV needed)."
      ]},
      { h: "3. Matter waves", body: [
        "De Broglie (1924): every moving particle has wavelength λ = h/p = h/mv — electrons, and in principle baseballs (λ ~ 10⁻³⁴ m, undetectable). Davisson–Germer electron diffraction (1927) confirmed it: electrons diffract like waves through crystal lattices, explaining electron microscopes (λ ~ picometres, resolution ≪ optical). Dual nature is symmetric: light waves carry particle quanta; matter particles carry wave phases."
      ]},
      { h: "4. Worked example — threshold and stopping potential", body: [
        "Light of 400 nm (E = hc/λ ≈ 1240/400 = 3.1 eV) ejects electrons from a metal with φ₀ = 2.2 eV: K_max = 0.9 eV, stopping potential 0.9 V. Halving intensity (same colour) keeps V₀ = 0.9 V but halves current; switching to 500 nm (2.48 eV) cuts K_max to 0.28 eV; 600 nm (2.07 eV < φ₀) gives no emission at all. All four observations are one equation applied four ways."
      ]}
    ],
    misconceptions: [
      "'Brighter light ejects faster electrons' — brightness buys quantity, frequency buys energy per electron.",
      "'Electrons accumulate energy over time then escape' — emission is instantaneous, one photon at a time.",
      "'de Broglie waves are only for electrons' — universal; microscopic wavelengths are just unobservably small."
    ],
    summary: ["Photoelectric laws: threshold ν₀, K_max ∝ ν, rate ∝ intensity, instantaneous.", "K_max = hν − φ₀ = eV₀; V₀–ν graph slope h/e.", "Photon: E = hν, p = h/λ.", "Matter waves λ = h/mv, confirmed by electron diffraction."]
  };

  C["atoms-nuclei"] = {
    intro: "Rutherford's scattering revealed a tiny dense nucleus; Bohr quantised the electron's allowed orbits; nuclear physics then measured the nucleus itself — its size, mass defect and binding energy curve that governs stars and reactors.",
    formulas: [
      ["Bohr radius & energy (H)", "r_n=0.529\\,n^{2}/Z\\ \\text{Å},\\qquad E_n=-13.6\\,Z^{2}/n^{2}\\ \\text{eV}"],
      ["Mass–energy & binding", "E=\\Delta mc^{2},\\qquad BE=\\big(Zm_p+Nm_n-M_{nucleus}\\big)c^{2}"],
      ["Hydrogen spectrum (Rydberg)", "\\tilde{\\nu}=R_H\\left(\\frac{1}{n_1^{2}}-\\frac{1}{n_2^{2}}\\right)"]
    ],
    sections: [
      { h: "1. Rutherford scattering and the nuclear atom", body: [
        "Alpha particles (⁴He²⁺) fired at gold foil mostly passed through, but ~1 in 8000 rebounded — impossible for Thomson's diffuse pudding atom, inevitable if mass/charge concentrate in a nucleus of size ~10⁻¹⁴ m (atom ~10⁻¹⁰ m). Scattering angle distribution follows the Rutherford 1/sin⁴(θ/2) formula (impact parameter ↔ closest approach). The model explained stability problems none: orbiting electrons should radiate and collapse — Bohr's quantisation answered that."
      ]},
      { h: "2. Bohr model and hydrogen spectrum", body: [
        "Postulates: electrons occupy stationary orbits with angular momentum mvr = nh/2π without radiating; radiation occurs only in jumps, energy hf = Eᵢ − E_f. For hydrogen-like species radius scales n²/Z and energy −13.6Z²/n² eV, predicting Lyman (UV, →n=1), Balmer (visible, →2), Paschen series. Limitations: multi-electron atoms, fine structure, molecular bonding, intensities — the quantum-mechanical model (Chemistry, Atomic Structure) supersedes it, but Bohr numbers remain JEE Main staples."
      ], formula: "E_n=-\\frac{13.6Z^{2}}{n^{2}}\\ \\text{eV},\\qquad r_n\\propto\\frac{n^{2}}{Z}" },
      { h: "3. Nucleus: composition, size, binding energy", body: [
        "Nucleus = Z protons + N neutrons (mass number A = Z+N), radius R ≈ R₀A^(1/3) with R₀ ≈ 1.2 fm — volume ∝ A (constant nuclear density). Atomic masses reflect isotopic mixtures; nuclear mass is <i>less</i> than constituent nucleons by mass defect Δm, whose c² equivalent is the binding energy. BE per nucleon peaks near A ≈ 56 (iron/nickel): lighter nuclei gain by fusion, heavier by fission — both release energy by climbing toward the peak."
      ], bullets: [
        "Density of nuclear matter is roughly constant across the table (~10¹⁷ kg/m³).",
        "BE/A ≈ 8.8 MeV maximum near iron; falls to ~7.6 MeV for uranium.",
        "Fission: U-235 + n → fragments + 2–3n + ~200 MeV (chain reaction); fusion: D+T → He-4 + n + 17.6 MeV (stellar/sDC reactor)."
      ]},
      { h: "4. Worked example — mass defect energy", body: [
        "Helium-4: 2 protons (1.00728 u each) + 2 neutrons (1.00867 u) = 4.03230 u; actual He-4 nucleus mass ≈ 4.00151 u (atomic mass 4.00260 minus 2 electron masses ≈ 0.00109 u). Δm ≈ 0.0308 u × 931.5 MeV/u ≈ 28.7 MeV binding energy (≈7.2 MeV/nucleon). The conversion 1 u = 931.5 MeV/c² turns tiny mass bookkeeping into MeV-scale answers — the unit's signature computation."
      ]}
    ],
    misconceptions: [
      "'Rutherford shot electrons at atoms' — alpha particles were projectiles; electrons were probed indirectly.",
      "'Binding energy is energy holding nucleus together that fission releases by breaking' — BE is released when nucleons assemble; fission releases because products bind tighter (peak curve).",
      "'Nucleus fills the atom' — atom is ~10⁴–10⁵ times larger in radius (mostly empty space)."
    ],
    summary: ["Rutherford α-scattering ⇒ tiny massive nucleus ~10⁻¹⁴ m.", "Bohr: mvr=nh/2π, E_n=−13.6Z²/n² eV; series = jumps to fixed n.", "R ∝ A^(1/3); BE = Δmc²; BE/A peaks at Fe (~56).", "Fusion (light) and fission (heavy) both climb the BE/A curve."]
  };

  C["electronic-devices"] = {
    intro: "Semiconductors conduct between metals and insulators — and precisely because doping tunes them, a pn junction rectifies, emits, senses light and regulates voltage. Logic gates complete the digital picture. Small unit, concept-dense.",
    formulas: [
      ["Diode equation (qualitative)", "I=I_0\\left(e^{eV/k_BT}-1\\right)"],
      ["Rectifier average (half-wave)", "V_{avg}=\\frac{V_m}{\\pi}"],
      ["Truth-table anchors", "AND: out=1 iff all 1;\\quad OR: out=0 iff all 0;\\quad NAND = NOT(AND)"]
    ],
    sections: [
      { h: "1. Semiconductors and doping", body: [
        "Pure Si/Ge (intrinsic) conduct weakly via thermally created electron–hole pairs. Pentavalent doping (P, As) adds free electrons → n-type; trivalent (B, Al) adds holes → p-type. Majority carriers carry current in bulk doped material; minority carriers matter at junctions. Resistivity falls sharply with temperature (more carriers activated) — opposite to metals, a reliable discriminator question."
      ]},
      { h: "2. pn junction diode: bias, rectification, devices", body: [
        "At a pn junction, diffusion creates a depletion region with built-in barrier (~0.7 V Si). Forward bias (p positive) narrows it: exponential current rise, low resistance. Reverse bias widens it: tiny saturation current until breakdown. As rectifier, the diode passes one half-cycle (half-wave: V_avg = V_m/π) — full-wave uses two/four diodes. LED emits when forward; photodiode generates current in reverse under illumination; solar cell is a pn junction delivering power (photovoltaic) — similar structures, opposite energy flow directions."
      ], bullets: [
        "Forward: depletion shrinks, majority carriers cross. Reverse: barrier grows, only minority drift.",
        "Zener diode works in reverse breakdown: voltage stays ~constant — the regulator application (with series resistor).",
        "Knee voltage: Si ≈ 0.7 V, Ge ≈ 0.3 V in forward I–V curves."
      ]},
      { h: "3. Logic gates", body: [
        "Digital abstraction: voltages map to 0/1. OR (out 1 if any in 1), AND (out 1 iff all in 1), NOT (invert), NAND (AND then NOT — universal: NOT, AND, OR all buildable from NAND alone), NOR (OR then NOT — also universal). XOR is 1 iff inputs differ. JEE Main asks truth tables, universal-gate constructions, and identifying gates from bulb/switch circuits — draw the table row by row, never guess."
      ], formula: "\\text{NAND}:\\ Y=\\overline{A\\cdot B},\\qquad \\text{NOR}:\\ Y=\\overline{A+B}" },
      { h: "4. Worked example — reading a truth table", body: [
        "A black box with inputs A, B outputs 1 only when A = B (table 00→0, 01→0, 10→0, 11→1): that's AND. If outputs were 0 only at 11, it's NAND. Universal-gate trick: tie NAND inputs together (A = B) ⇒ Y = NOT A; wire three NANDs (NOT, AND, NOT stages) to rebuild OR via De Morgan. Systematic table-reading beats memorising symbols under time pressure."
      ]}
    ],
    misconceptions: [
      "'Diodes conduct equally both ways below breakdown' — reverse current is ~zero until breakdown; forward is exponential.",
      "'LED and photodiode are the same direction of conversion' — LED: electricity→light (forward); photodiode/solar: light→electricity (reverse/photovoltaic).",
      "'NAND and NOR are just gates' — they are universal: any logic function reduces to either alone."
    ],
    summary: ["Doping sets carrier type; Si/Ge junctions rectify via depletion barrier.", "Forward exponential, reverse blocking; Zener breakdown regulates.", "LED/photodiode/solar cell: same junction, three energy directions.", "Gates: AND/OR/NOT basics; NAND & NOR universal."]
  };

  C["experimental-skills"] = {
    intro: "The NTA's Experimental Skills unit tests whether you know what instruments actually measure: least counts, precautions, graph shapes and formula rearrangements for 18 named activities. This page organises all 18 by instrument family with the exact relations examiners use.",
    formulas: [
      ["Screw gauge & vernier", "\\text{LC}_{screw}=\\frac{\\text{pitch}}{N},\\qquad \\text{LC}_{vernier}=1\\text{ MSD}-1\\text{ VSD}"],
      ["Young's modulus (wire)", "Y=\\frac{MgL}{A\\,\\Delta L},\\qquad \\eta=\\frac{2r^{2}(\\rho-\\sigma)g}{9v_t}\\ \\text{(Stokes viscosity)}"],
      ["Galvanometer half-deflection", "R_g=\\frac{\\varepsilon R}{R+R_g}\\text{-method:}\\ S=\\frac{\\varepsilon R}{R_g+R}-R,\\ \\text{FOM}=\\frac{\\theta}{I}"]
    ],
    sections: [
      { h: "1. Length instruments: vernier & screw gauge", body: [
        "Vernier callipers (LC = 1 MSD − 1 VSD, typically 0.01 cm): main-scale reading + coinciding division × LC gives external diameter; inside jaws give internal diameter; depth rod gives depth. Zero error (positive/negative) is subtracted/added accordingly — always record it. Screw gauge (LC = pitch/divisions, typically 0.001 cm) measures thin sheet/wire diameter: reading = pitch × full rotations + circular divisions × LC, minus zero error. Ratchet stop avoids over-tightening (elastic deformation biases readings)."
      ]},
      { h: "2. Mechanics experiments", body: [
        "Simple pendulum dissipation: plot amplitude² vs time — exponential decay whose straightness on log scale tests damping; A² ∝ energy, decaying linearly-ish for viscous damping. Principle of moments (metre scale): unknown mass × its arm = known mass × arm at balance (counterpoise method). Young's modulus: extension ΔL of wire under load M via vernier/spectrometer arrangement, Y = MgL/(AΔL); diameter from screw gauge dominates error (A ∝ d²). Surface tension by capillary rise: T = hrρg/2cosθ; detergent lowers h by lowering T (and changes θ). Viscosity by terminal velocity of a sphere in glycerine/oil through Stokes' law rearranged η = 2r²(ρ−σ)g/9v_t."
      ], bullets: [
        "Sound speed by resonance tube: first resonance length L₁ ≈ λ/4 (with end correction), v = 4fL₁.",
        "Specific heat by mixtures principle: m₁s₁(T−t₁) balances m₂s₂(t₂−T) — calorimeter water equivalent handled in NCERT method.",
        "Precautions examiners name: avoid parallax, zero-error correction, oscillation amplitude small (pendulum), clean capillary (detergent-free for water investigations)."
      ]},
      { h: "3. Electricity experiments", body: [
        "Resistivity by metre bridge: R_x/R_s = l/(100−l) at null point l (balance like Wheatstone); resistance by Ohm's law from V–I slope (graph beats single-point to average errors). Galvanometer: half-deflection method — shunt S halves deflection ⇒ I_g = I_total/2 ⇒ R_g from circuit relations; figure of merit k = θ/I (deflection per unit current). I–V of a diode plotted forward (exponential rise after knee) and reverse (saturation then breakdown); Zener curve flat in breakdown gives reverse breakdown voltage for regulation. Identification: LED glows on forward battery test, diode one-way conduction, resistor symmetric/colour-code, capacitor blocks DC steady current (brief charge kick on analog multimeter)."
      ]},
      { h: "4. Optics experiments", body: [
        "Focal length: convex/concave mirror by u–v method (plot 1/v vs 1/u or u vs v intercepts; concave mirror also f = R/2 via distant object); convex lens by parallax method (real image coincides with object, no parallax on adjustment — u = v = 2f at the symmetric position gives f = (u+v)/4). Prism plot: angle of deviation δ vs incidence i is U-shaped with minimum δ_m at symmetric passage; μ from δ_m and prism angle A. Glass slab refractive index by travelling microscope: μ = real depth/apparent depth (focus on object through slab vs on slab surface)."
      ]},
      { h: "5. How JEE Main asks it", body: [
        "Questions are one-step applications: given LC/pitch/divisions compute a reading; given graph shape identify the experiment; given null length compute resistance; pick the precaution that reduces the dominant error. Strategy: memorise per-experiment (a) formula, (b) graph shape, (c) top precaution, (d) error source. The checklist below is your revision list — tick subtopics only when you can state all four."
      ]}
    ],
    misconceptions: [
      "'Least count is the smallest division you can estimate' — it is the instrument's resolution (1 MSD−1 VSD, or pitch/N); estimation is within it via vernier coincidence.",
      "'Metre bridge null at 50 cm is luck' — choose standard resistance so null lands mid-scale where ratio errors minimise.",
      "'Parallax method works for any lens position' — only the u=v=2f symmetric conjugate is parallax-free by the equal-size criterion."
    ],
    summary: ["Vernier LC = 1MSD−1VSD; screw LC = pitch/N; zero-error correction always.", "Mechanics: moments balance, Y from extension, Stokes η from v_t, resonance v=4fL₁, capillary T.", "Electricity: metre-bridge ratio l/(100−l), half-deflection R_g & FOM, diode/Zener curves.", "Optics: u–v focal length, parallax at 2f, prism δ_m U-curve, slab μ = real/apparent depth."]
  };

  if (typeof module !== "undefined" && module.exports) module.exports = g.JEE_CHAPTERS;
})(typeof window !== "undefined" ? window : globalThis);
