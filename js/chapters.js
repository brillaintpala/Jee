/* JEE NOTES — original textbook-style chapter notes.
   Written for this site from the official NTA syllabus scope; not copied from
   any book in the audited source repository (see docs/source-inventory-summary.md).
   Math strings are LaTeX for KaTeX (no $ delimiters). */
(function (g) {
  "use strict";
  g.JEE_CHAPTERS = {
    "units-measurements": {
      intro: "Every result in an examination paper is a claim about the physical world, made with a measuring instrument of finite quality. This chapter teaches you to say how much a number can be trusted, what kind of quantity it is, and which formula could possibly be right — before you ever substitute values.",
      formulas: [
        ["Percentage error in a product/quotient/power", "\\frac{\\Delta Z}{Z}=\\frac{\\Delta x}{x}+\\frac{\\Delta y}{y}+n\\frac{\\Delta T}{T}\\quad\\text{for }Z=\\frac{x\\,y}{T^{n}}"],
        ["Dimensional homogeneity", "[F]=[M L T^{-2}],\\qquad [E]=[M L^{2}T^{-2}]"],
        ["Least count of vernier", "\\text{LC}=1\\text{ MSD}-1\\text{ VSD}"]
      ],
      sections: [
        { h: "1. Units, dimensions, and why both matter", body: [
          "A <b>unit</b> is a chosen standard amount of a quantity (1 metre, 1 second). A <b>dimension</b> is the kind of quantity itself, written in terms of base dimensions such as length L, mass M and time T. Two quantities can share a dimension while having different units — torque and energy both have dimension [M L²T⁻²], yet neither is measured in the other's unit. Conversely, the right dimension never guarantees the right unit or a correct formula.",
          "In SI, seven base units (m, kg, s, A, K, mol, cd) cover everything. Derived units are products or quotients of these. When a formula is proposed, checking dimensions is a filter: a term added to another term must have the same dimension, and a transcendental function (sin, exp, ln) must act on a pure number. Dimensional analysis can also recover the form of a formula up to a dimensionless constant — for the period of a pendulum it yields T ∝ √(l/g) but cannot supply the 2π."
        ], bullets: [
          "Dimension ≠ unit: torque (N·m) is not energy (J), although dimensions match.",
          "Arguments of sin, cos, eˣ, ln must be dimensionless.",
          "Dimensional analysis fails for formulas involving constants with dimensions hidden inside (e.g. U = mgh vs U = -GMm/r) and cannot detect wrong dimensionless numbers."
        ]},
        { h: "2. Significant figures and least count", body: [
          "An instrument can only report to its <b>least count</b> — the smallest increment it resolves. A vernier callipers reading is main-scale reading plus matching vernier division × least count. The last digit of any measurement is estimated, and it is that digit that tells a reader how much to trust the value.",
          "Significant figures count every certain digit plus one estimated digit. In addition and subtraction the result keeps the same number of decimal places as the least precise term; in multiplication and division it keeps the same number of significant figures as the least precise factor. Trailing zeros after a decimal point are significant (2.50 has three), leading zeros are not (0.0042 has two)."
        ], formula: "\\text{Reading}=\\text{MSR}+(k\\times\\text{LC})" },
        { h: "3. Errors: absolute, relative, maximum", body: [
          "Systematic errors (a zero error, a mis-calibrated scale) bias every reading the same way; random errors scatter readings around the true value. For a single measurement the absolute error is the uncertainty we attach to it. For results built from several measurements, JEE Main expects the <b>worst-case</b> combination: relative errors add for products and quotients, and multiply by the power index for powers. Errors never 'cancel' in this worst-case accounting, because we do not know their signs.",
          "Example: g = 4π²l/T². Taking logs and differentiating, Δg/g = Δl/l + 2ΔT/T. The factor 2 on the time term is why timing a pendulum 20 oscillations and dividing by 20 is such a powerful laboratory trick — it shrinks ΔT/T twenty-fold before the squaring."
        ], formula: "\\frac{\\Delta g}{g}=\\frac{\\Delta l}{l}+2\\frac{\\Delta T}{T}" },
        { h: "4. Worked example — density with honest digits", body: [
          "A sphere has mass 52.4 g (Δm = 0.1 g) and diameter 4.2 cm measured with callipers of least count 0.1 cm (Δd = 0.1 cm). Density ρ = m/(4πr³/3) = 6m/(πd³). Relative errors: Δm/m = 0.1/52.4 ≈ 0.19%; Δd/d = 0.1/4.2 ≈ 2.38%, tripled by the cube to 7.1%. Total ≈ 7.3%.",
          "The lesson is strategic: the diameter dominates the error budget. Improving the balance would change nothing; a better diameter measurement (screw gauge, LC 0.01 cm) would cut the error almost ten-fold. In every error problem, first find which term dominates — that is where marks are won."
        ]}
      ],
      misconceptions: [
        "'More decimal places means more accurate' — accuracy is limited by least count, not by how you write the number.",
        "'Errors cancel out on average' — random errors may, but the JEE worst-case rule adds relative errors; systematic errors never cancel.",
        "'If dimensions match, the formula is correct' — dimensional homogeneity is necessary, not sufficient (2π and ½ are invisible to it)."
      ],
      summary: ["Dimension is kind; unit is amount.", "Relative errors add in products/quotients and scale with powers.", "Find the dominant error term first.", "Last digit is estimated; align decimals for ±, significant figures for × and ÷."]
    },

    "kinematics": {
      intro: "Kinematics is the grammar of motion: position, velocity and acceleration, and the discipline of turning a graph or a sentence into equations. Almost every mechanics problem later in the paper is kinematics wearing a disguise (a force, a field, a constraint).",
      formulas: [
        ["Uniform acceleration (1D)", "v=u+at,\\qquad s=ut+\\tfrac12 at^{2},\\qquad v^{2}=u^{2}+2as"],
        ["Projectile range and flight time", "R=\\frac{u^{2}\\sin 2\\theta}{g},\\qquad T=\\frac{2u\\sin\\theta}{g},\\qquad H=\\frac{u^{2}\\sin^{2}\\theta}{2g}"],
        ["Trajectory", "y=x\\tan\\theta-\\frac{gx^{2}}{2u^{2}\\cos^{2}\\theta}"],
        ["Relative velocity", "\\vec{v}_{AB}=\\vec{v}_{A}-\\vec{v}_{B}"]
      ],
      sections: [
        { h: "1. Position, velocity, acceleration — as derivatives", body: [
          "Choose an origin and axes; position is then a vector <b>r</b>(t). Velocity is its time derivative, acceleration the derivative of velocity. Average velocity over an interval is Δr/Δt; instantaneous velocity is the limit as the interval shrinks — geometrically, the slope of the tangent to the x–t graph. On a v–t graph, velocity is the slope (a = dv/dt) and displacement is the signed area under the curve. Most graph questions in JEE Main are exactly these two readings in disguise."
        ], formula: "\\vec{v}=\\frac{d\\vec{r}}{dt},\\qquad \\vec{a}=\\frac{d\\vec{v}}{dt},\\qquad \\Delta\\vec{r}=\\int \\vec{v}\\,dt" },
        { h: "2. Uniform acceleration, derived not memorised", body: [
          "If a is constant, integrating a = dv/dt gives v = u + at. Integrating once more gives s = ut + ½at². Eliminating t between them gives v² = u² + 2as — useful when time is neither asked nor given. The familiar 'area under v–t is a trapezium' picture is the same algebra drawn.",
          "Under gravity near Earth's surface, a = −g for every freely falling body (air resistance neglected). A ball thrown up and caught at launch height takes equal time up and down, and its speed is the same at the same height — a symmetry that kills many trap options which assume otherwise."
        ]},
        { h: "3. Projectile motion: two independent motions", body: [
          "Split the launch velocity: u_x = u cosθ stays constant (no horizontal force), u_y = u sinθ evolves under gravity. That independence is the whole subject. Time of flight T = 2u sinθ/g, maximum height H = u²sin²θ/2g, range R = u²sin2θ/g, and eliminating t gives the parabolic trajectory above. Range is maximum at 45° in vacuum, and complementary angles θ and 90°−θ give the same range — though not the same flight time or height."
        ], bullets: [
          "At the top of the trajectory velocity is horizontal but not zero (unless dropped vertically).",
          "Acceleration is g downward at every instant, including the top.",
          "Range formula assumes launch and landing at the same height; on an incline, resolve g along the plane instead."
        ]},
        { h: "4. Relative velocity and the rain problem", body: [
          "Velocities subtract as vectors: <b>v</b><sub>AB</sub> = <b>v</b><sub>A</sub> − <b>v</b><sub>B</sub> is the velocity of A as seen from B. 'Rain falls vertically at 10 m/s; a cyclist rides horizontally at 6 m/s' becomes: rain relative to cyclist = (0, −10) − (6, 0) = (−6, −10), so hold the umbrella tilted atan(6/10) ≈ 31° from vertical, leaning forward. Drawing the vector triangle first prevents nearly every sign error in this chapter."
        ]},
        { h: "5. Worked example — the two balls", body: [
          "Ball A is dropped from height h. Ball B is thrown downward from the same height with speed u. Which lands first, and by how much? A: t_A = √(2h/g). B: h = ut_B + ½gt_B², so t_B = (−u + √(u²+2gh))/g. For u → ∞, t_B → h/u (the fall is almost entirely at the thrown speed), while t_A stays fixed — infinitely fast throws always win, but a gentle throw only just improves on dropping. JEE Main loves this limiting-case check; run it on your answer before marking."
        ]}
      ],
      misconceptions: [
        "'At the highest point velocity is zero' — only the vertical component vanishes.",
        "'Distance = area of v–t graph' — signed area gives displacement; distance uses unsigned area when direction reverses.",
        "'Acceleration is zero at the top of projectile motion' — acceleration is g throughout the flight."
      ],
      summary: ["Slope of x–t is v; slope of v–t is a; area under v–t is displacement.", "Projectile = constant horizontal + free-fall vertical.", "Relative velocity is a vector subtraction — draw the triangle.", "Check limiting cases (θ=0°, 90°, u→∞) on every formula."]
    },

    "laws-of-motion": {
      intro: "Newton's three laws convert the kinematics of the previous chapter into causes. The skill being tested is not recall but bookkeeping: draw every force that acts on the body you chose, on no other body, and let the equations speak.",
      formulas: [
        ["Newton's second law", "\\vec{F}_{net}=\\frac{d\\vec{p}}{dt}=m\\vec{a}"],
        ["Friction bounds", "f_s\\le\\mu_s N,\\qquad f_k=\\mu_k N"],
        ["Banked road (no friction needed)", "\\tan\\theta=\\frac{v^{2}}{rg}"],
        ["Impulse", "\\vec{J}=\\vec{F}\\,\\Delta t=\\Delta\\vec{p}"]
      ],
      sections: [
        { h: "1. The three laws, precisely", body: [
          "First law: without net force, velocity is constant in an inertial frame — this defines which frames you may use the other laws in. Second law: net force equals the rate of change of momentum; for constant mass, F = ma. Third law: forces occur in pairs acting on different bodies — a book presses the table exactly as hard as the table presses the book, so pair forces never appear together in one free-body diagram."
        ]},
        { h: "2. Free-body diagrams and constraints", body: [
          "Isolate one body. Draw gravity (mg at the centre of mass), normal reaction (perpendicular to the surface — the surface can only push), tension (along the string, away from the body), and friction (opposing relative slip or its tendency, along the surface). Then choose axes along and perpendicular to the acceleration; the perpendicular equation usually just finds N. Strings and inextensible connectors transmit tension and enforce that connected parts share acceleration magnitudes along the string."
        ], bullets: [
          "Normal reaction is a response, not a fixed mg — it is whatever prevents penetration.",
          "Static friction adjusts up to μ_sN and matches the applied tangential force until slipping impends.",
          "Tension in a massless, frictionless pulley string is uniform throughout."
        ]},
        { h: "3. Friction, honestly", body: [
          "Kinetic friction has (approximately) constant magnitude μ_kN opposing motion. Static friction is a variable force with a ceiling μ_sN: it takes the value needed, up to that ceiling. A block pushed with force below μ_sN does not move and friction equals the push — writing f = μ_sN automatically is one of the most common lost marks at this level. The angle of friction φ satisfies tan φ = μ_s and tells you the direction of the resultant reaction."
        ]},
        { h: "4. Circular motion dynamics and banking", body: [
          "Uniform circular motion needs a net centripetal force mv²/r toward the centre; it is supplied by whatever forces are present (tension, gravity component, friction, normal reaction). On a banked road the horizontal component of the normal reaction supplies mv²/r = N sinθ while vertically N cosθ = mg, giving tanθ = v²/rg — the design speed at which no friction is required. With friction present there is a range of safe speeds; JEE Main frequently asks for the maximum safe speed, where friction acts down-slope."
        ], formula: "\\tan\\theta=\\frac{v^{2}}{rg}" },
        { h: "5. Worked example — block on a moving wedge pattern", body: [
          "A 2 kg block rests on a 30° incline (μ_s = 0.5). Along the plane, gravity pulls with mg sin30° = 9.8 N. Maximum static friction is μ_sN = 0.5 × mg cos30° ≈ 8.5 N < 9.8 N, so the block slips — deciding slip vs no-slip is the first step, before any equation. Once sliding, take a = g(sin30° − μ_k cos30°) down the plane. Every incline problem reduces to: resolve, compare with the friction ceiling, then write ΣF = ma along that direction."
        ]}
      ],
      misconceptions: [
        "'f = μN always' — only kinetic friction (and limiting static friction) equals μN.",
        "'Action–reaction forces cancel' — they act on different bodies, so they never cancel in one diagram.",
        "'Normal force always equals mg' — it equals whatever the perpendicular equation demands."
      ],
      summary: ["One body, all external forces, correct directions — then ΣF = ma.", "Static friction is need-based with ceiling μ_sN.", "Centripetal force is a requirement, not a new force.", "Third-law pairs act on different bodies."]
    },

    "some-basic-concepts": {
      intro: "Chemistry at JEE Main level is, at its foundation, careful accounting: atoms are conserved, moles convert counting to grams, and every percentage must say 'percent of what'. Master this chapter's bookkeeping and stoichiometry questions become arithmetic; neglect it and every later chapter leaks marks.",
      formulas: [
        ["Moles and molar mass", "n=\\frac{m}{M}=\\frac{N}{N_A},\\qquad N_A=6.022\\times10^{23}\\ \\text{mol}^{-1}"],
        ["Empirical formula route", "\\text{moles of each element}\\ \\longrightarrow\\ \\text{divide by smallest}\\ \\longrightarrow\\ \\text{integer ratio}"],
        ["Molarity and molality", "M=\\frac{\\text{mol solute}}{\\text{L solution}},\\qquad m=\\frac{\\text{mol solute}}{\\text{kg solvent}}"]
      ],
      sections: [
        { h: "1. Laws of chemical combination", body: [
          "Conservation of mass (Lavoisier): total mass is unchanged in a chemical reaction. Definite proportions (Proust): a pure compound always contains the same elements in the same mass ratio. Multiple proportions (Dalton): when two elements form several compounds, the masses of one combining with a fixed mass of the other stand in small whole-number ratios. Gay-Lussac's law extends this to gas volumes at fixed T and P. Dalton's atomic theory explained all four at once: reactions rearrange indivisible atoms."
        ], bullets: [
          "Average atomic mass (e.g. Cl ≈ 35.5 u) reflects isotopic abundances, not a fractional atom.",
          "Mole: exactly 6.022×10²³ particles — atoms, molecules, or ions; always specify which particle."
        ]},
        { h: "2. The mole as a conversion", body: [
          "The mole bridges the microscopic count and the macroscopic balance: n = m/M = N/N_A. One mole of any ideal gas at STP occupies 22.4 L — a volume statement, not a mass statement. Percentage composition is mass of element per mole of compound divided by molar mass; empirical formula is the simplest whole-number atom ratio, molecular formula is (empirical formula)ₙ with n = M_molecular/M_empirical."
        ]},
        { h: "3. Worked example — empirical formula", body: [
          "A compound is 40.0% C, 6.7% H, 53.3% O by mass (M = 180 g/mol). In 100 g: C = 40/12 = 3.33 mol, H = 6.7/1 = 6.7 mol, O = 53.3/16 = 3.33 mol. Divide by 3.33: C₁H₂O₁ — empirical formula CH₂O, empirical mass 30. n = 180/30 = 6, so the molecular formula is C₆H₁₂O₆. Notice the inversion: percentages → moles → ratio. Students who divide mass by mass directly get nonsense; the mole step is the whole point."
        ]},
        { h: "4. Stoichiometry and limiting reagent", body: [
          "Balance the equation, convert each reactant's mass to moles, divide by its stoichiometric coefficient, and the smallest quotient identifies the limiting reagent — the one that runs out. All product quantities are computed from the limiting reagent. 'Excess' reagent left over is a legitimate follow-up quantity in JEE Main questions, so the method above (not intuition) is worth its thirty seconds."
        ], formula: "\\text{limiting reagent}=\\min_i\\frac{n_i}{\\nu_i}" }
      ],
      misconceptions: [
        "'1 mole of H₂SO₄ weighs 98 g per litre' — mole-to-mass conversions need the amount taken; per-litre statements are molarity.",
        "'Empirical formula = molecular formula' — they coincide only when n = 1.",
        "'Percent by mass in a mixture refers to the compound' — always ask: percent of what, of which component?"
      ],
      summary: ["n = m/M = N/N_A is the master conversion.", "Percent → moles → ratio gives empirical formula.", "Limiting reagent: minimise n/ν, then compute from it.", "22.4 L/mol is an STP gas volume, nothing more."]
    },

    "atomic-structure": {
      intro: "The atom stopped being a tiny ball when experiments forced it to: radiation comes in packets, electrons jump between allowed energies, and position itself becomes probabilistic. This chapter builds that picture quantitatively — orbit radii, energy levels, quantum numbers and filling rules are all computable, and JEE Main computes them.",
      formulas: [
        ["Bohr energy levels (H-like)", "E_n=-\\frac{13.6\\,Z^{2}}{n^{2}}\\ \\text{eV},\\qquad r_n=0.529\\,\\frac{n^{2}}{Z}\\ \\text{Å}"],
        ["Photon energy", "E=h\\nu=\\frac{hc}{\\lambda}"],
        ["de Broglie wavelength", "\\lambda=\\frac{h}{mv}"],
        ["Uncertainty principle", "\\Delta x\\,\\Delta p\\ge\\frac{h}{4\\pi}"]
      ],
      sections: [
        { h: "1. Radiation, photons, and the photoelectric clue", body: [
          "Electromagnetic radiation has frequency ν and wavelength λ with c = νλ. Planck proposed energy travels in quanta E = hν; Einstein used photon energy to explain the photoelectric effect: an electron escapes only if hν exceeds the work function, and excess appears as kinetic energy hν − φ₀, independent of intensity (intensity changes only the number of electrons). This particle behaviour of light, against the wave behaviour in diffraction, is wave–particle duality — the seed of everything that follows."
        ], formula: "K_{max}=h\\nu-\\phi_0" },
        { h: "2. Bohr model: radii and energies", body: [
          "Bohr combined Rutherford's nuclear atom with quantized angular momentum: the electron occupies stationary orbits where mvr = nh/2π, moving without radiating. Equating Coulomb attraction to centripetal force then gives r_n ∝ n²/Z and E_n = −13.6 Z²/n² eV for hydrogen-like species. Energy differences between levels predict the hydrogen line spectrum — Lyman, Balmer, Paschen series — with satisfying accuracy.",
          "Bohr's failures are equally instructive: it cannot explain multi-electron spectra, fine spectral splitting, or chemical bonding, and it keeps the electron on an exact path, which the uncertainty principle forbids. JEE Main asks for these limitations as often as for the formulas."
        ], bullets: [
          "Ground state is the most negative energy (n = 1, −13.6 eV for H); ionisation energy is +13.6 eV.",
          "Transitions downward emit photons (energy released); upward absorb exactly the level difference."
        ]},
        { h: "3. Quantum numbers and orbital shapes", body: [
          "The quantum mechanical atom replaces orbits with orbitals — regions described by wavefunctions ψ whose square is probability density. Four quantum numbers label each orbital: principal n (shell, energy), azimuthal l = 0…n−1 (subshell shape: s, p, d, f), magnetic m_l = −l…+l (orientation), and spin m_s = ±½. An s orbital is spherical; p orbitals are dumbbells along an axis (p_x, p_y, p_z — equal energy, different orientation); d orbitals have cloverleaf/two-plane shapes with five orientations. Nodes: radial nodes = n − l − 1, angular nodes = l."
        ], formula: "\\text{nodes}=\\underbrace{(n-l-1)}_{\\text{radial}}+\\underbrace{l}_{\\text{angular}}=n-1" },
        { h: "4. Filling rules and their famous exceptions", body: [
          "Electrons fill by the Aufbau principle (increasing n + l), at most two per orbital with opposite spins (Pauli exclusion), and singly before pairing in degenerate orbitals (Hund's rule) — a consequence of minimising electron–electron repulsion. Half-filled and fully-filled subshells (d⁵, d¹⁰, p³, p⁶) gain extra stability from symmetric exchange energy, which is why Cr is [Ar]3d⁵4s¹ not 3d⁴4s², and Cu is 3d¹⁰4s¹. Transition-metal ions lose 4s electrons first — Fe²⁺ is 3d⁶, not 3d⁴4s²."
        ]},
        { h: "5. Worked example — a Bohr transition", body: [
          "An electron falls from n = 3 to n = 2 in hydrogen. ΔE = 13.6(1/2² − 1/3²) = 13.6 × (5/36) ≈ 1.89 eV, emitted as a Balmer photon. λ = hc/E ≈ 1240 eV·nm / 1.89 eV ≈ 656 nm — the red H-alpha line. Computing a wavelength from level numbers is a staple numerical; the 1240 eV·nm shortcut for hc is worth carrying."
        ]}
      ],
      misconceptions: [
        "'Electrons orbit like planets in the quantum model' — orbitals are probability distributions, not paths.",
        "'4s fills before 3d, so 4s electrons are more tightly bound' — filling order ≠ ionisation order.",
        "'Higher n means higher (less negative) energy and larger radius' — both true, and the energy spacings shrink as n grows."
      ],
      summary: ["E_n = −13.6Z²/n² eV; r_n ∝ n²/Z (Bohr).", "Quantum numbers (n, l, m_l, m_s) label orbitals; shapes are s/p/d geometry.", "Aufbau + Pauli + Hund, with half-filled d⁵ stability exceptions.", "hc ≈ 1240 eV·nm converts energy ↔ wavelength fast."]
    },

    "chemical-bonding": {
      intro: "Why atoms stick together, in what shapes, and how strongly, is the central question of chemistry. This chapter moves through four models — Lewis counting, VSEPR geometry, valence-bond hybridisation, and molecular orbitals — and shows where each earns its keep and where each fails.",
      formulas: [
        ["Bond order from MO theory", "\\text{BO}=\\frac{N_b-N_a}{2}"],
        ["Percent ionic character (Hannay–Smyth)", "\\%\\text{ ionic}=(0.16\\,\\Delta EN)+0.035(\\Delta EN)^{2}"],
        ["Dipole moment", "\\mu=q\\times d\\quad(\\text{Debye})"]
      ],
      sections: [
        { h: "1. Lewis structures: counting electrons", body: [
          "Draw the skeleton with single bonds, distribute remaining electrons as lone pairs, then form multiple bonds until octets are satisfied where possible. Formal charge = valence electrons − (non-bonding + ½ bonding) helps choose among Lewis structures: prefer small formal charges and negative charge on the more electronegative atom. Street exceptions matter: incomplete octets (BF₃), expanded octets (PCl₅, SF₆, feasible for period 3+ elements), and odd-electron molecules (NO)."
        ]},
        { h: "2. VSEPR: shapes from repulsion", body: [
          "Valence-shell electron pairs repel; the shape minimises repulsion. Lone pairs repel more strongly than bonding pairs, which explains the classic sequence: CH₄ tetrahedral (109.5°), NH₃ trigonal pyramidal (107°, one lone pair compresses the bonds), H₂O bent (104.5°, two lone pairs compress further). Steric number (bonding domains + lone pairs) predicts geometry: 2 linear, 3 trigonal planar, 4 tetrahedral, 5 trigonal bipyramidal, 6 octahedral."
        ], bullets: [
          "BF₃: steric number 3, trigonal planar, 120° — despite fluorine's electronegativity.",
          "NH₃ vs NF₃ bond angles differ because N–F bonding pairs are pulled away from N, repelling less.",
          "Double/triple bonds count as one domain for geometry but repel more strongly."
        ]},
        { h: "3. Hybridisation and valence bond theory", body: [
          "Mixing atomic orbitals on the same atom gives hybrid orbitals pointing in the geometries above: sp (linear), sp² (trigonal planar), sp³ (tetrahedral). In₂H₂, ethylene's carbons are sp² with a p orbital left for the π bond; acetylene's are sp with two p orbitals for two π bonds. σ bonds lie along the axis (head-on overlap, strong), π bonds lie above/below (sideways overlap, weaker) — which is why π bonds break first in addition reactions."
        ]},
        { h: "4. Molecular orbital theory and bond order", body: [
          "Atomic orbitals combine into molecular orbitals spanning the molecule (LCAO): bonding MOs lower in energy, antibonding (starred) MOs higher. Filling them with the molecule's electrons gives bond order = (N_b − N_a)/2, which tracks bond strength and length: O₂ has bond order 2 and — crucially — two unpaired electrons in degenerate π* orbitals, explaining its paramagnetism, something Lewis theory misses entirely. N₂ (BO 3) is stronger and shorter than O₂ (BO 2), stronger than F₂ (BO 1); He₂ (BO 0) does not exist."
        ], formula: "\\text{BO}=\\frac{N_b-N_a}{2}" },
        { h: "5. Polarity, Fajans, and hydrogen bonding", body: [
          "A polar covalent bond has dipole moment μ = qd (charge separation × distance). Electronegativity difference predicts bond polarity; molecular polarity also needs geometry (CO₂'s bonds cancel; H₂O's do not). Fajans' rules describe when covalent character invades an ionic lattice: small cation, large anion, high charges → polarising power and polarisability rise → more covalent. Hydrogen bonding — an unusually strong dipole attraction when H is bound to F, O or N — explains water's anomalous boiling point, ice's density anomaly, and base-pairing in DNA."
        ]}
      ],
      misconceptions: [
        "'Expanded octets break the octet rule' — period-3 elements genuinely exceed eight; the 'rule' is a trend, not a law.",
        "'Bond order 1.5 means 1.5 bonds' — benzene's C–C bonds are resonance hybrids of order 1.5, a single averaged reality.",
        "'Hybridisation causes geometry' — VSEPR geometry is the observable; hybridisation is a model fitted to it."
      ],
      summary: ["Lewis counts electrons; formal charge arbitrates.", "Lone pairs repel most: 109.5° → 107° → 104.5° series.", "sp/sp²/sp³ map to linear/trigonal/tetrahedral.", "MO bond order predicts existence, strength, and O₂'s paramagnetism."]
    },

    "sets-relations-functions": {
      intro: "Sets give you a language for collections; functions give you machines with inputs and outputs. This small chapter quietly underpins the entire calculus half of the syllabus — domain restrictions, composition and inverses appear everywhere, usually disguised.",
      formulas: [
        ["De Morgan's laws", "(A\\cup B)'=A'\\cap B',\\qquad (A\\cap B)'=A'\\cup B'"],
        ["Cardinality", "|A\\cup B|=|A|+|B|-|A\\cap B|"],
        ["Function types", "\\text{one-one: }f(a)=f(b)\\Rightarrow a=b;\\qquad \\text{onto: range}=\\text{codomain}"]
      ],
      sections: [
        { h: "1. Sets and their algebra", body: [
          "A set is defined by membership, not by listing order or repetition: {1,1,2} equals {2,1}. Union joins, intersection overlaps, complement depends on a universal set, and difference removes. The power set of an n-element set has 2ⁿ subsets including ∅ and itself. Venn diagrams are not decoration — for counting problems with two or three overlapping properties, |A∪B| = |A| + |B| − |A∩B| (extended by inclusion–exclusion for three) is the difference between a diagram and a guess."
        ]},
        { h: "2. Relations: reflexive, symmetric, transitive", body: [
          "A relation on a set is a subset of A × A. Reflexive: every (a,a) present. Symmetric: (a,b) ⇒ (b,a). Transitive: (a,b) and (b,c) ⇒ (a,c). All three together make an equivalence relation, which partitions the set into disjoint equivalence classes — the seed of modular arithmetic and of 'same remainder' groupings in number theory questions."
        ]},
        { h: "3. Functions: one-one, onto, bijective", body: [
          "A function assigns each input exactly one output. It is one-one (injective) if distinct inputs never collide; onto (surjective) if every codomain value is hit; bijective if both — precisely the condition for an inverse to exist. Horizontal line test on the graph reads injectivity; checking whether the range fills the codomain reads surjectivity. Domain is where the formula is defined (denominators ≠ 0, even roots ≥ 0, ln arguments > 0); range is what values actually occur."
        ], bullets: [
          "f(x) = x² on ℝ is neither one-one nor onto ℝ; restricted to [0,∞) → [0,∞) it becomes bijective.",
          "Inverse swaps domain and range and reflects the graph across y = x.",
          "A function can be bijective only between sets of equal cardinality (for finite sets)."
        ]},
        { h: "4. Composition and inverse — order matters", body: [
          "Composition (f ∘ g)(x) = f(g(x)) applies g first. Composition is associative but not commutative: f ∘ g ≠ g ∘ f in general. The inverse, when it exists, undoes the function: f⁻¹(f(x)) = x on the domain. To find an inverse algebraically: solve y = f(x) for x, then swap names — and the domain restriction you imposed to make f one-one becomes the inverse's range."
        ], formula: "(f\\circ g)(x)=f(g(x)),\\qquad f^{-1}: y\\mapsto x" },
        { h: "5. Worked example — building an inverse honestly", body: [
          "f(x) = 2x + 3 on ℝ. f is one-one (a line with nonzero slope always is) and onto ℝ, so an inverse exists on all of ℝ: y = 2x + 3 ⇒ x = (y − 3)/2, hence f⁻¹(x) = (x − 3)/2. Verify: f(f⁻¹(x)) = 2·(x−3)/2 + 3 = x. Contrast g(x) = x² on ℝ: squaring loses the sign, so no inverse exists until you restrict the domain to [0, ∞), giving g⁻¹(x) = √x with range [0, ∞)."
        ]}
      ],
      misconceptions: [
        "'x² is not invertible, full stop' — it is, once the domain is restricted.",
        "'(f ∘ g)(x) = (g ∘ f)(x)' — composition order matters; apply the inner function first.",
        "'Complement is absolute' — A' only makes sense relative to a universal set."
      ],
      summary: ["|A∪B| = |A| + |B| − |A∩B| powers counting problems.", "Equivalence = reflexive + symmetric + transitive.", "Bijective ⇔ inverse exists; graph tests: horizontal line, range vs codomain.", "Inverse: solve for x, swap, and carry the domain restriction with you."]
    },

    "complex-numbers-quadratics": {
      intro: "Complex numbers extend the real line to a plane, and the gain is enormous: every quadratic then has roots, polynomial equations factor completely, and multiplication becomes rotation plus scaling. This chapter develops the algebra, the geometry, and the root–coefficient machinery JEE Main tests relentlessly.",
      formulas: [
        ["Modulus and argument", "|z|=\\sqrt{a^{2}+b^{2}},\\quad z=re^{i\\theta},\\quad \\arg z=\\theta+i2k\\pi"],
        ["Euler form", "e^{i\\theta}=\\cos\\theta+i\\sin\\theta"],
        ["Roots of ax²+bx+c=0", "x=\\frac{-b\\pm\\sqrt{b^{2}-4ac}}{2a},\\qquad \\alpha+\\beta=-\\frac{b}{a},\\ \\alpha\\beta=\\frac{c}{a}"],
        ["Cube roots of unity", "\\omega=e^{2\\pi i/3},\\qquad \\omega^{2}+\\omega+1=0,\\qquad \\omega^{3}=1"]
      ],
      sections: [
        { h: "1. From ordered pairs to the Argand plane", body: [
          "Write z = a + ib with a, b real. Real part a, imaginary part b, conjugate z̄ = a − ib, modulus |z| = √(a²+b²) is the distance from the origin on the Argand plane, and argument is the angle from the positive real axis. Every complex number is then also a point and a vector — and arithmetic acquires geometry: addition is the parallelogram law, multiplication by e^{iθ} rotates by θ, multiplication by a positive real scales length. This geometric reading is the fastest way to solve locus and extremum problems."
        ], formula: "z=re^{i\\theta}=r(\\cos\\theta+i\\sin\\theta)" },
        { h: "2. Modulus and argument rules", body: [
          "Moduli multiply and divide: |z₁z₂| = |z₁||z₂|, |z₁/z₂| = |z₁|/|z₂|. Arguments add and subtract, modulo 2π — the source of the principal-value branch care JEE Main loves (arg(−1) is π, not −π, in the principal range (−π, π]). Conjugate facts: |z̄| = |z|, z + z̄ = 2Re z, z − z̄ = 2i Im z, and z z̄ = |z|². A number is real iff z = z̄, purely imaginary iff z = −z̄."
        ]},
        { h: "3. Quadratics: discriminant and nature of roots", body: [
          "For ax² + bx + c = 0 with real coefficients, D = b² − 4ac decides: D > 0 two distinct real roots; D = 0 a repeated real root; D < 0 a complex conjugate pair. Vieta's formulas α + β = −b/a and αβ = c/a let you evaluate symmetric expressions (α² + β², 1/α + 1/β, …) without solving, and reconstruct an equation from known roots: x² − (α+β)x + αβ = 0. Common-root problems subtract the two equations to eliminate x², reducing to a linear equation."
        ], bullets: [
          "Non-real roots of a real-coefficient equation always come in conjugate pairs.",
          "For real a, b, c: α, β both positive ⇔ a, c same sign family with −b/a > 0 and αβ > 0 — check D ≥ 0 for reality too."
        ]},
        { h: "4. Cube roots of unity", body: [
          "ω = e^{2πi/3} = (−1 + i√3)/2 and ω² = e^{4πi/3} satisfy ω³ = 1 and 1 + ω + ω² = 0. Powers simplify by cycling mod 3. The identity a³ + b³ + c³ − 3abc = (a + b + c)(a + ωb + ω²c)(a + ω²b + ωc) is a perennial JEE shortcut — when a + b + c = 0 the left side collapses to 3abc."
        ]},
        { h: "5. Worked example — symmetric sums without roots", body: [
          "Let α, β be roots of x² − 5x + 6 = 0. Find α³ + β³. Roots are 2 and 3, but use Vieta: s = α+β = 5, p = αβ = 6. α³+β³ = s³ − 3ps = 125 − 90 = 35. Check directly: 8 + 27 = 35. The identity (α+β)³ = α³ + β³ + 3αβ(α+β) is the engine; JEE Main will vary the power and the coefficients, but the method never changes."
        ]}
      ],
      misconceptions: [
        "'√(−1)² = −1 means √x² = x for all x' — square-root rules fail for negatives; i² = −1 is a definition, not a square-root manipulation.",
        "'arg(z₁z₂) = arg z₁ + arg z₂' — true only modulo 2π; principal values can differ by 2π.",
        "'D < 0 means no roots' — it means no real roots; complex roots exist and come in pairs."
      ],
      summary: ["z = a+ib; |z| distance; arg angle; multiply = rotate + scale.", "z z̄ = |z|²; real ⇔ z = z̄.", "D = b²−4ac classifies roots; Vieta avoids solving.", "1 + ω + ω² = 0 is the cube-roots workhorse."]
    },

    "limits-continuity-differentiability": {
      intro: "The derivative is the single most powerful idea in the JEE Main mathematics syllabus: it turns rates, tangents, slopes and extrema into one computation. This chapter builds it honestly — limits first, then continuity, then the rules of differentiation, with the exceptional points (corners, cusps) treated as first-class citizens.",
      formulas: [
        ["Standard limits", "\\lim_{x\\to0}\\frac{\\sin x}{x}=1,\\qquad \\lim_{x\\to0}\\frac{e^{x}-1}{x}=1,\\qquad \\lim_{x\\to0}\\frac{\\ln(1+x)}{x}=1"],
        ["Chain rule", "\\frac{d}{dx}f(g(x))=f'(g(x))\\,g'(x)"],
        ["Product and quotient", "(uv)'=u'v+uv',\\qquad \\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^{2}}"],
        ["Tangent line", "y-y_1=f'(x_1)(x-x_1)"]
      ],
      sections: [
        { h: "1. Limits: approaching, not arriving", body: [
          "lim<sub>x→a</sub> f(x) asks what value f approaches as x nears a, regardless of f(a) itself. Factorise, rationalise, or use standard limits after rewriting the expression into a template (e.g. sin 3x / x = 3·sin3x/3x → 3). One-sided limits must agree for a two-sided limit to exist. Indeterminate forms 0/0, ∞/∞, 0·∞, ∞−∞ are signals to manipulate, not answers. Note: L'Hôpital's rule is not in the current NTA syllabus — algebraic standard-limit methods are the expected toolkit."
        ], formula: "\\lim_{x\\to0}\\frac{\\sin x}{x}=1\\quad (x\\text{ in radians})" },
        { h: "2. Continuity: no jumps, no holes (that matter)", body: [
          "f is continuous at a if lim<sub>x→a</sub> f(x) = f(a): left limit, right limit and value all coincide. Removable discontinuities (holes) can be repaired by redefining one point; jump discontinuities cannot. Sums, products and compositions of continuous functions are continuous — which is why polynomial and exponential functions are continuous everywhere, and why rational functions are continuous wherever defined."
        ]},
        { h: "3. Differentiability: smoothness", body: [
          "f is differentiable at a if the derivative f′(a) = lim<sub>h→0</sub> [f(a+h) − f(a)]/h exists — geometrically, if the graph has a unique tangent there. Differentiability implies continuity, but not conversely: |x| is continuous at 0 yet has a corner, left derivative −1 and right derivative +1, so it is not differentiable there. That gap between the two concepts is a favourite JEE Main testing ground."
        ], bullets: [
          "f(x) = x|x| IS differentiable at 0 (derivative 0) despite the absolute value — check both one-sided derivatives before concluding.",
          "At a point where a graph crosses itself or forms a cusp, the tangent is not unique: not differentiable.",
          "If f is differentiable at a, it is continuous at a. The converse is false."
        ]},
        { h: "4. Rules and standard derivatives", body: [
          "Sum/difference, product and quotient rules handle combinations; the chain rule handles composition — differentiate outside-in, multiplying by the derivative of the inside. Key derivatives: sin → cos, cos → −sin, eˣ → eˣ, ln x → 1/x, xⁿ → nxⁿ⁻¹, and the inverse-trig family (sin⁻¹x → 1/√(1−x²), tan⁻¹x → 1/(1+x²)). Implicit differentiation (differentiate both sides, treat y as a function of x) covers curves like x² + y² = 25 without solving for y."
        ], formula: "\\frac{d}{dx}\\sin^{-1}x=\\frac{1}{\\sqrt{1-x^{2}}},\\qquad \\frac{d}{dx}\\tan^{-1}x=\\frac{1}{1+x^{2}}" },
        { h: "5. Applications: rates, monotonicity, extrema", body: [
          "f′(x) is the instantaneous rate of change. Where f′ > 0 the function increases; where f′ < 0 it decreases; interior extrema occur where f′ = 0 (necessary, not sufficient — check the sign change or second derivative). The tangent to y = f(x) at (x₁, y₁) is y − y₁ = f′(x₁)(x − x₁). Related-rates problems are chain rule in costume: differentiate the constraint with respect to time."
        ]},
        { h: "6. Worked example — a limit and a non-differentiable point", body: [
          "lim<sub>x→0</sub> (1 − cos x)/x²: use 1 − cos x = 2sin²(x/2), giving 2·[sin(x/2)/(x)]²·… = ½[sin(x/2)/(x/2)]² → ½. Two-step template rewriting beats memorised answers. Separately, f(x) = |x − 2|: continuous everywhere, differentiable everywhere except x = 2, where the graph corners. JEE Main answer keys hinge on exactly this distinction."
        ]}
      ],
      misconceptions: [
        "'Continuous ⇒ differentiable' — |x| at 0 is the standard counterexample.",
        "'f′(a) = 0 ⇒ extremum at a' — f(x) = x³ has f′(0) = 0 but no extremum; sign change decides.",
        "'sin x / x → 1 in degrees' — the standard limit is in radians only."
      ],
      summary: ["Limit = approach value; rewrite into standard templates.", "Differentiable ⇒ continuous, never conversely (|x|).", "Chain rule: outside-in, multiply through.", "f′ sign chart gives monotonicity and extrema."]
    },

    "trigonometry": {
      intro: "Trigonometry in JEE Main is two skills: fluency with identities (algebraic rearrangement under time pressure) and command of inverse functions with their principal-value ranges, where most marks are actually lost.",
      formulas: [
        ["Pythagorean identity family", "\\sin^{2}\\theta+\\cos^{2}\\theta=1,\\qquad 1+\\tan^{2}\\theta=\\sec^{2}\\theta,\\qquad 1+\\cot^{2}\\theta=\\csc^{2}\\theta"],
        ["Sum formulas", "\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B,\\qquad \\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B"],
        ["Double angle", "\\sin2A=2\\sin A\\cos A,\\qquad \\cos2A=\\cos^{2}A-\\sin^{2}A=1-2\\sin^{2}A"]
      ],
      sections: [
        { h: "1. The unit circle derives everything", body: [
          "On the unit circle, (cos θ, sin θ) is the point at angle θ, and tan θ = sin θ/cos θ is the slope to that point. The circle gives the Pythagorean identity immediately, signs by quadrant, and the sum formulas geometrically. Angles in calculus contexts are in radians (π rad = 180°); limit formulas such as sin x/x → 1 silently assume this — a degree-mode slip is a real source of lost marks."
        ], formula: "\\sin^{2}\\theta+\\cos^{2}\\theta=1" },
        { h: "2. Compound and multiple angles", body: [
          "sin(A ± B) and cos(A ± B) generate everything else: set B = A for double angles (sin2A = 2 sinA cosA; cos2A = cos²A − sin²A = 1 − 2sin²A = 2cos²A − 1), and add the two formulas to get product-to-sum conversions 2sinA cosB = sin(A+B) + sin(A−B). Half-angle forms follow by solving for sin²(A/2) and cos²(A/2) from cos A. In problems, 'convert to a single angle' is usually the winning first move."
        ]},
        { h: "3. Inverse trigonometric functions and principal values", body: [
          "sin⁻¹ (range [−π/2, π/2]), cos⁻¹ (range [0, π]) and tan⁻¹ (range (−π/2, π/2)) are defined by restricting the original functions to one-to-one branches. Every identity must respect these ranges: sin⁻¹(sin θ) = θ only inside the principal range, otherwise it folds back. Standard evaluations include sin⁻¹(1/2) = π/6, tan⁻¹(√3) = π/3 and cos⁻¹(−1/2) = 2π/3. Range discipline — not algebra — is where inverse-trig questions are won and lost."
        ], bullets: [
          "sin⁻¹ x + cos⁻¹ x = π/2 for all x in [−1, 1].",
          "tan⁻¹ x + tan⁻¹ y needs the π correction when xy > 1 (both positive): the sum exceeds π/2 and must be reduced by π.",
          "Convert other inverse functions to tan⁻¹ form using right triangles when expressions mix sin⁻¹, cos⁻¹, tan⁻¹."
        ]},
        { h: "4. Worked example — range decides", body: [
          "Evaluate sin⁻¹(sin(2π/3)). Naively 'cancel' to get 2π/3 — wrong: 2π/3 lies outside sin⁻¹'s principal range [−π/2, π/2]. Sin on the principal branch at x must equal sin(2π/3) = √3/2, so x = π/3. That one-step range check is the entire difficulty of a large family of JEE Main questions."
        ]}
      ],
      misconceptions: [
        "'sin⁻¹x = 1/sin x' — inverse function is not reciprocal; sin⁻¹ means arcsin.",
        "'sin⁻¹(sin θ) = θ always' — only within the principal range.",
        "'tan⁻¹ formula never needs correction' — the xy > 1 case folds by π."
      ],
      summary: ["Unit circle: cos, sin coordinates; tan is slope.", "Sum formulas generate double/half-angle and product-to-sum.", "Principal ranges: sin⁻¹ [−π/2, π/2], cos⁻¹ [0, π], tan⁻¹ (−π/2, π/2).", "Check the range before 'cancelling' any inverse."]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
if (typeof module !== "undefined" && module.exports) module.exports = (typeof window !== "undefined" ? window.JEE_CHAPTERS : globalThis.JEE_CHAPTERS);
