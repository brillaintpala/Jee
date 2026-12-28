/* JEE NOTES — deep chapters batch 2 (Chemistry). Extends JEE_CHAPTERS.
   Original notes written for this site against the NTA syllabus manifest scope. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});

  C["chemical-thermodynamics"] = {
    intro: "Thermodynamics answers two questions: how much energy does a reaction exchange (enthalpy), and will it actually go (Gibbs energy)? Confusing the two is the classic beginner error — exothermic reactions can still refuse to happen, and this chapter teaches you to predict both.",
    formulas: [
      ["First law (chemistry sign convention)", "\\Delta U=q+w,\\qquad w=-P_{ext}\\Delta V"],
      ["Gibbs energy", "\\Delta G=\\Delta H-T\\Delta S,\\qquad \\Delta G^{\\circ}=-RT\\ln K"],
      ["Enthalpy", "H=U+PV,\\qquad \\Delta H=q_p"]
    ],
    sections: [
      { h: "1. Systems, state functions, and the first law", body: [
        "A thermodynamic system exchanges heat q and work w with surroundings. Internal energy U is a state function (depends only on current state), while q and w depend on path — which is why ΔU = q + w is meaningful but q alone is not a property. Chemistry convention: w is work done <b>on</b> the system, so expansion work is w = −P_extΔV (negative when the system expands). At constant pressure, heat absorbed equals the enthalpy change ΔH = ΔU + PΔV, and H = U + PV is itself a state function."
      ], formula: "\\Delta U=q+w,\\qquad \\Delta H=\\Delta U+P\\Delta V\\ \\text{(const. }P\\text{)}" },
      { h: "2. Hess's law and the enthalpy zoo", body: [
        "Because ΔH is a state-function difference, reaction enthalpies add along any cycle (Hess's law) — the licence to use easy reactions to get hard ones: formation enthalpy (from elements, standard state), combustion enthalpy, bond enthalpy (average, gas phase), lattice/solution/hydration enthalpies. Bond enthalpy estimates reactions as (bonds broken) − (bonds formed): breaking costs (+), forming pays (−). Sign discipline — endothermic positive — decides half the marks in this chapter."
      ], bullets: [
        "ΔH_f° of an element in standard state is zero by definition.",
        "Combustion enthalpies are almost always negative.",
        "Hess cycles: draw the triangle, assign signs, solve — never eyeball."
      ]},
      { h: "3. Entropy and the second law", body: [
        "Entropy S measures dispersal of energy/matter; spontaneous processes increase total entropy of universe (system + surroundings). ΔS_universe > 0 is the true spontaneity criterion, but ΔS of the system alone can be negative (e.g. freezing water below 0°C) when surroundings gain more. Entropy increases with temperature, with moles of gas produced, and with mixing/disorder — qualitative predictions JEE Main tests constantly."
      ]},
      { h: "4. Gibbs energy: enthalpy and entropy negotiate", body: [
        "Combining both laws at constant T, P gives ΔG = ΔH − TΔS. Sign table: ΔH < 0 and ΔS > 0 ⇒ always spontaneous; ΔH > 0 and ΔS < 0 ⇒ never; the other two combinations have a crossover temperature T = ΔH/ΔS. ΔG < 0 means spontaneous <b>now attainable</b> (not necessarily fast — kinetics decides speed). ΔG° links to equilibrium: ΔG° = −RT ln K, so large K (product-favoured) means large negative ΔG°."
      ], formula: "\\Delta G=\\Delta H-T\\Delta S,\\qquad \\Delta G^{\\circ}=-2.303\\,RT\\log_{10}K" },
      { h: "5. Worked example — crossover temperature", body: [
        "For a reaction with ΔH = +60 kJ/mol and ΔS = +200 J/(mol·K), spontaneity needs ΔG < 0 ⇒ T > ΔH/ΔS = 60 000/200 = 300 K. Below 300 K the process is non-spontaneous; above, entropy wins. Unit discipline (J vs kJ) is the only real trap — convert ΔS to kJ (0.200 kJ/K) before dividing: 60/0.2 = 300 K."
      ]}
    ],
    misconceptions: [
      "'Exothermic ⇒ spontaneous' — false; ΔG sign decides, and endothermic entropy-driven processes (e.g. NH₄Cl dissolving) are spontaneous.",
      "'Spontaneous = fast' — diamond → graphite is spontaneous but imperceptible; kinetics and thermodynamics answer different questions.",
      "'ΔH and ΔU are interchangeable' — they differ by PΔV; ΔH = q_p, ΔU = q_V."
    ],
    summary: ["ΔU = q + w (w on system); ΔH = q_p at constant pressure.", "Hess: enthalpies add along cycles; formation/combustion/bond forms.", "Spontaneity: ΔS_universe > 0 ⇔ ΔG < 0 at const T,P.", "ΔG° = −RT ln K ties energy to equilibrium."]
  };

  C["solutions"] = {
    intro: "Solutions are where idealised chemistry meets reality: concentrations must be defined precisely, vapour pressures deviate from Raoult's law in both directions, and dissolved particles — not molecules — collude to shift freezing points. The van't Hoff factor is the bridge between counting formulas and counting particles.",
    formulas: [
      ["Colligative effects (dilute, i = van't Hoff factor)", "\\Delta T_f=iK_f m,\\qquad \\Delta T_b=iK_b m,\\qquad \\Pi=iCRT"],
      ["Raoult's law", "p_A=x_A p_A^{\\circ},\\qquad p_{total}=p_A+p_B"],
      ["van't Hoff factor", "i=\\frac{\\text{particles in solution}}{\\text{formula units dissolved}}"]
    ],
    sections: [
      { h: "1. Concentration units — say which, every time", body: [
        "Molarity (mol/L solution) changes with temperature; molality (mol/kg solvent) does not — colligative formulas use molality for exactly this reason. Mole fraction x is unit-free and temperature-independent. Percentage by mass/volume needs its basis stated. Most numerical traps in this chapter are unit-basis traps: convert everything to moles of solute per kg solvent before touching K_f or K_b."
      ]},
      { h: "2. Vapour pressure and Raoult's law", body: [
        "For an ideal solution, each component's vapour pressure is its mole fraction times pure vapour pressure (Raoult's law), and total pressure lies linearly between the pure values. Positive deviation (total pressure above the Raoult line, weaker A–B attractions) gives a maximum-pressure azeotrope — a minimum-boiling mixture that cannot be separated by distillation (e.g. ethanol–water, ~95%). Negative deviation gives the mirror image (e.g. HNO₃–water). Deviation sign is about intermolecular forces, not about 'ideality' as a moral judgement."
      ], bullets: [
        "Ideal: ΔH_mix = 0, ΔV_mix = 0 (e.g. benzene + toluene).",
        "Positive deviation: ΔH_mix > 0. Negative deviation: ΔH_mix < 0 (stronger A–B forces, e.g. acetone + chloroform hydrogen bonding)."
      ]},
      { h: "3. Colligative properties: count particles, not formula units", body: [
        "Relative lowering of vapour pressure, elevation of boiling point, depression of freezing point, and osmotic pressure all depend only on the number of dissolved particles per kg solvent — hence 'colligative'. ΔT_f = K_f·m and ΔT_b = K_b·m for non-electrolytes. Osmotic pressure Π = CRT (molarity form) is uniquely measurable for macromolecules and is the only colligative property that is a direct pressure."
      ], formula: "\\Delta T_f=K_f\\,m,\\qquad \\Pi=CRT" },
      { h: "4. Abnormal molar mass and the van't Hoff factor", body: [
        "Electrolytes dissociate (NaCl → i ≈ 2) and some solutes associate (acetic acid dimerises in benzene → i ≈ 0.5), so colligative measurements give an apparent molar mass M_app = M_normal / i. The van't Hoff factor i = observed colligative effect ÷ calculated-for-undissociated effect repairs every formula: ΔT_f = iK_f m. Degree of dissociation α follows from i = 1 + (ν−1)α for an electrolyte yielding ν ions; association uses the analogous form. Determining i from data, or α from i, is a perennial JEE Main numerical."
      ]},
      { h: "5. Worked example — molar mass from freezing point", body: [
        "0.52 g of a non-electrolyte depresses the freezing point of 100 g water by 0.52 K (K_f = 1.86 K·kg/mol). ΔT_f = K_f × (w/M)/(W_kg) ⇒ 0.52 = 1.86 × (0.52/M)/0.100 ⇒ M = 1.86 × 0.52/(0.52 × 0.100)… carefully: moles = ΔT_f × W_kg/K_f = 0.52 × 0.100/1.86 = 0.02796 mol; M = 0.52 g/0.02796 = 18.6 g/mol. (Numbers chosen round: answer 18.6 g/mol.) Always convert solvent to kg first — the single most common slip."
      ]}
    ],
    misconceptions: [
      "'Molality and molarity are interchangeable' — molarity is temperature-dependent; colligative formulas need molality.",
      "'Colligative properties depend on the solute's identity' — only on particle count (nature matters only through dissociation/association, i.e. i).",
      "'Azeotropes can be separated by careful distillation' — at the azeotropic composition vapour and liquid have identical composition; ordinary distillation stalls there."
    ],
    summary: ["Molality for colligatives; molarity for osmotic (via CRT).", "Raoult ideal; ± deviations ↔ azeotropes (max/min boiling).", "ΔT_f = iK_f m, ΔT_b = iK_b m, Π = iCRT.", "i > 1 dissociation, i < 1 association; M_app = M/i."]
  };

  C["equilibrium"] = {
    intro: "Equilibrium is not stagnation but balance: forward and reverse reactions proceeding at equal rates. This chapter builds the quantitative machinery — equilibrium constants, reaction quotient, pH, solubility products and buffers — that turns 'which way will it shift?' into arithmetic.",
    formulas: [
      ["Kp–Kc relation", "K_p=K_c(RT)^{\\Delta n_g}"],
      ["pH", "\\text{pH}=-\\log_{10}[H^+],\\qquad K_w=[H^+][OH^-]=10^{-14}\\ (298\\text{ K})"],
      ["Weak acid/base", "\\text{pH}=\\tfrac12\\,\\text{p}K_a-\\tfrac12\\log C\\ \\text{(weak acid, approx.)}"],
      ["Henderson–Hasselbalch", "\\text{pH}=\\text{p}K_a+\\log\\frac{[\\text{salt}]}{[\\text{acid}]}"]
    ],
    sections: [
      { h: "1. Chemical equilibrium and the constants K_c, K_p", body: [
        "At equilibrium the reaction quotient Q equals K. Writing Q with current concentrations tells you the direction instantly: Q < K ⇒ forward shift; Q > K ⇒ reverse. K_c uses concentrations, K_p partial pressures, related by K_p = K_c(RT)^Δn_g where Δn_g counts only gaseous molecules. Solids and pure liquids never appear in K expressions (activity ≈ 1). ΔG° = −RT ln K anchors magnitude: K ≫ 1 product-favoured, K ≪ 1 reactant-favoured."
      ], formula: "K_p=K_c(RT)^{\\Delta n_g},\\qquad \\Delta G^{\\circ}=-RT\\ln K" },
      { h: "2. Le Chatelier's principle — with its limits", body: [
        "A system at equilibrium responds to stress (concentration, pressure, temperature) by shifting to partially undo it. Temperature is special: heat is a reactant in endothermic direction, so heating favours endothermic shift. A catalyst speeds arrival at equilibrium but never changes K or position. Pressure shifts favour fewer gas moles — only when Δn_g ≠ 0 and only via volume change. Inert gas at constant volume changes nothing (partial pressures unchanged)."
      ], bullets: [
        "Adding inert gas at constant pressure: equilibrium shifts toward more gas moles (volume rises).",
        "Removing product always pulls forward — the basis of industrial ammonia/esterification optimisation.",
        "Equal moles both sides ⇒ pressure has no effect."
      ]},
      { h: "3. Ionic equilibrium: acids, bases, pH", body: [
        "Arrhenius (H⁺/OH⁻ donors), Brønsted–Lowry (proton transfer; conjugate pairs), and Lewis (electron-pair acceptance; widest) definitions nest inside each other. Ionisation constants K_a/K_b quantify weak electrolytes; water autoionises with K_w = 10⁻¹⁴ at 298 K, so pH + pOH = 14. pH of a strong acid is −log C directly; for a weak acid, [H⁺] ≈ √(K_a·C) (then pH = ½pK_a − ½log C) provided ionisation is small. Polyprotic acids ionise stepwise with K_a1 ≫ K_a2 ≫ …"
      ]},
      { h: "4. Common ion effect, hydrolysis, buffers, solubility", body: [
        "Adding a common ion suppresses weak-electrolyte ionisation (and shifts solubility equilibria): acetic acid + acetate, or AgCl solubility in NaCl solution. Salt hydrolysis: salts of weak acid/strong base are basic, strong acid/weak base acidic, both-weak near-neutral-ish (compute from K_a, K_b). Buffer solutions (weak acid + conjugate salt) resist pH change; Henderson–Hasselbalch gives pH from the ratio — maximum capacity near pH = pK_a. Sparingly soluble salts obey K_sp = product of ion concentrations raised to stoichiometric powers; precipitation occurs when Q > K_sp. The common-ion effect is the quantitative tool behind selective precipitation."
      ], formula: "K_{sp}=[A^+]^m[B^-]^n\\ \\text{for }A_mB_n,\\qquad \\text{ppt. if }Q>K_{sp}" },
      { h: "5. Worked example — pH of a weak acid and a buffer", body: [
        "0.10 M acetic acid, K_a = 1.8×10⁻⁵: [H⁺] ≈ √(1.8×10⁻⁵ × 0.10) = √(1.8×10⁻⁶) ≈ 1.34×10⁻³ M, pH ≈ 2.87. Check assumption: ionisation ≈ 1.3% — small, approximation valid. Now buffer it: 0.10 M acid + 0.10 M acetate ⇒ pH = pK_a + log(1) = 4.74. Same acid, pH leapt by ~1.9 units: the ratio term is doing all the work, which is why buffer calculations are fast once pK_a is known."
      ]}
    ],
    misconceptions: [
      "'Equilibrium means equal concentrations' — it means equal rates; K usually makes amounts very unequal.",
      "'Catalyst shifts equilibrium toward products' — it only reaches the same equilibrium faster.",
      "'pH + pOH = 14 always' — only at 298 K (K_w is temperature-dependent); neutrality (pH 7) is also a 298 K statement."
    ],
    summary: ["Compare Q with K for direction; K_p = K_c(RT)^Δn.", "Le Chatelier for T/P/concentration; catalyst changes rate only.", "pH from −log[H⁺]; weak acid [H⁺] ≈ √(K_a C).", "Common ion effect, hydrolysis, K_sp and Henderson–Hasselbalch complete the toolkit."]
  };

  C["redox-electrochemistry"] = {
    intro: "Redox chemistry is electron bookkeeping: oxidation is loss, reduction is gain, and if you count electrons carefully you can balance any reaction and predict whether a cell will run, electrolyse, or corrode. Electrochemistry turns those counts into volts and coulombs.",
    formulas: [
      ["Nernst equation (298 K)", "E_{cell}=E^{\\circ}_{cell}-\\frac{0.0591}{n}\\log Q"],
      ["Gibbs energy from EMF", "\\Delta G=-nFE_{cell}"],
      ["Kohlrausch's law", "\\Lambda^{\\circ}_m=\\nu_+\\lambda^{\\circ}_+ + \\nu_-\\lambda^{\\circ}_-"],
      ["Faraday's laws", "W=\\frac{E\\,I\\,t}{96500}\\quad\\text{(E = equivalent mass)}"]
    ],
    sections: [
      { h: "1. Oxidation numbers and balancing", body: [
        "Oxidation number is a bookkeeping charge assuming ionic extremes: free element 0, monoatomic ion = its charge, oxygen usually −2 (peroxides −1), hydrogen +1 with non-metals, sums fixed by overall charge. Increase = oxidation (OIL: Oxidation Is Loss of electrons; RIG: Reduction Is Gain). Balancing uses the ion–electron method: split into half-reactions, balance atoms with H₂O/H⁺/OH⁻, balance charge with electrons, equalise electrons, add. Oxidation-number method works too, but half-reactions expose the electron count n that electrochemistry needs."
      ]},
      { h: "2. Conductance and Kohlrausch's law", body: [
        "Electrolytic conduction carries charge by migrating ions (metals by electrons). Molar conductivity Λ_m rises toward a limiting value Λ° on dilution (weak electrolytes sharply, as ionisation completes). Kohlrausch's law of independent migration: Λ°_m = ν₊λ°₊ + ν₋λ°₋ — ion contributions add independently at infinite dilution, letting you compute Λ° for weak electrolytes that can never be measured directly (e.g. acetic acid from strong-electrolyte data)."
      ], formula: "\\Lambda^{\\circ}_{CH_3COOH}=\\lambda^{\\circ}_{H^+}+\\lambda^{\\circ}_{CH_3COO^-}" },
      { h: "3. Galvanic cells, EMF and the Nernst equation", body: [
        "In a galvanic cell, spontaneous redox drives electrons through the external circuit: anode = oxidation (negative terminal), cathode = reduction. Standard EMF E°cell = E°red(cathode) − E°red(anode); positive E° means spontaneous as written. Away from standard conditions, the Nernst equation E = E° − (0.0591/n) log Q at 298 K adjusts for concentrations — Q, never K. ΔG = −nFE converts volts to the Gibbs energy currency of the thermodynamics chapter, and log K = nE°/0.0591 at equilibrium (E = 0)."
      ], bullets: [
        "Higher E°red (less negative) = stronger oxidising agent, harder to oxidise.",
        "Anode is negative in galvanic cells, positive in electrolytic cells — oxidation always at anode regardless.",
        "Salt bridge completes the circuit ionically and keeps solutions neutral; without it, the cell dies within seconds."
      ]},
      { h: "4. Electrolysis and practical cells", body: [
        "Electrolysis forces non-spontaneous chemistry with external EMF; Faraday's laws quantify it: mass deposited W = (E·I·t)/F with F = 96 500 C/mol, so the same charge deposits equivalent masses of different species — the basis of electroplating calculations. Preferential discharge (overpotential, concentration) decides products when water competes (e.g. Na⁺ vs H₂O at cathode). Dry cells (Zn–MnO₂), lead accumulator (rechargeable, Pb/PbO₂ in H₂SO₄) and fuel cells (H₂/O₂, high efficiency, water as only product) are the named applications in the syllabus."
      ], formula: "W=\\frac{EIt}{F},\\qquad F=96500\\ \\text{C mol}^{-1}" },
      { h: "5. Worked example — EMF and equilibrium constant", body: [
        "Zn + Cu²⁺ → Zn²⁺ + Cu has E° = +1.10 V (n = 2). ΔG° = −nFE° = −2 × 96500 × 1.10 ≈ −212 kJ/mol (spontaneous as written — Zn displaces Cu). log K = nE°/0.0591 = 2 × 1.10/0.0591 ≈ 37.2, so K ≈ 10³⁷ — effectively complete. One EMF reading thus predicts both energy and the position of equilibrium; that unity is why Nernst problems reward fluency."
      ]}
    ],
    misconceptions: [
      "'Oxidation number is the actual charge on the atom' — it is a formalism; in covalent bonds charge is shared, not seized.",
      "'Cathode is always negative' — true only for galvanic cells; electrolysis cathodes are driven positive.",
      "'E°cell changes with concentration' — E° is standard-state only; use Nernst for real concentrations."
    ],
    summary: ["Oxidation = loss (number ↑); balance via half-reactions.", "Kohlrausch: Λ° splits into independent ion contributions.", "E = E° − (0.0591/n) log Q; ΔG = −nFE; log K = nE°/0.0591.", "Faraday: W = EIt/F; anode = oxidation in every cell."]
  };

  C["chemical-kinetics"] = {
    intro: "Thermodynamics says where a reaction is going; kinetics says how fast — and whether you will live long enough to see it. Rate laws, half-lives and the Arrhenius equation turn 'faster/slower' into computable predictions.",
    formulas: [
      ["First-order integrated law", "\\ln\\frac{[R]_0}{[R]}=kt,\\qquad t_{1/2}=\\frac{0.693}{k}"],
      ["Zero-order half-life", "t_{1/2}=\\frac{[R]_0}{2k}"],
      ["Arrhenius equation", "k=Ae^{-E_a/RT},\\qquad \\log\\frac{k_2}{k_1}=\\frac{E_a}{2.303R}\\left(\\frac{1}{T_1}-\\frac{1}{T_2}\\right)"]
    ],
    sections: [
      { h: "1. Rate law, order, molecularity", body: [
        "Rate = −Δ[R]/Δt for reactants. The experimental rate law, rate = k[A]^m[B]^n, defines order m in A (m + n overall); k (rate constant) carries units that reveal order. Molecularity is different: the number of reactant entities in the <em>elementary step</em> (1 or 2, rarely 3) — a mechanism property, not an experimental one. A reaction can be first-order overall yet bimolecular in mechanism via a pre-equilibrium, and zero-order reactions (surface-saturated catalysis) have rates independent of concentration entirely."
      ], bullets: [
        "Order: experimental, can be fractional/zero. Molecularity: theoretical, whole number, per elementary step.",
        "Units of k: zero order mol L⁻¹s⁻¹; first order s⁻¹; second order L mol⁻¹s⁻¹.",
        "Rate constant changes only with temperature (and catalyst) — never with concentration."
      ]},
      { h: "2. Integrated laws and half-lives", body: [
        "Zero order ([R] = [R]₀ − kt): straight line in [R] vs t, t½ = [R]₀/2k — depends on initial concentration. First order ([R] = [R]₀e^(−kt)): straight line in ln[R] vs t, t½ = 0.693/k — independent of [R]₀, the signature that identifies first-order decay (radioactivity, many decompositions). Useful corollaries: 75% completion takes 2 × t½, 87.5% takes 3 × t½, 99% takes ~6.6 × t½ for first order. Pseudo-first-order arises when one reactant is in large excess so its concentration is effectively constant."
      ], formula: "t_{1/2}^{\\text{1st}}=\\frac{\\ln 2}{k}=\\frac{0.693}{k}\\quad\\text{(independent of }[R]_0\\text{)}" },
      { h: "3. Temperature, catalysts and Arrhenius", body: [
        "Rates roughly double per 10 K rise near room temperature — Arrhenius explains why: k = Ae^(−Ea/RT), where Ea (activation energy) is the barrier height and A a frequency/pre-exponential factor. A plot of ln k vs 1/T is linear with slope −Ea/R. Catalysts lower Ea (new pathway) without changing ΔG or equilibrium position — they speed forward and reverse equally. Collision theory adds orientation and energy criteria: effective collisions need both sufficient energy (≥ Ea) and proper orientation."
      ]},
      { h: "4. Worked example — half-life arithmetic", body: [
        "A first-order reaction has t½ = 30 min. Time for 75% completion: each half-life halves what remains — after 30 min 50% left, after 60 min 25% left ⇒ 60 min (2 × t½). For 99% completion: remaining fraction 0.01 = (½)^n ⇒ n = log(100)/log 2 ≈ 6.64 half-lives ≈ 199 min. If instead the reaction were zero order with the same initial t½, half-life would lengthen/shorten as concentration falls — checking whether t½ depends on [R]₀ is the fastest experimental discriminator between orders."
      ]}
    ],
    misconceptions: [
      "'Order = molecularity = stoichiometric coefficient' — three different concepts that coincide only for elementary reactions.",
      "'k changes with concentration' — k is constant at fixed T; concentration changes rate, not k.",
      "'Catalyst shifts equilibrium' — it lowers Ea both ways; ΔG and K are untouched."
    ],
    summary: ["rate = k[A]^m[B]^n; order experimental, molecularity mechanistic.", "First order: t½ = 0.693/k, independent of [R]₀.", "Arrhenius k = Ae^(−Ea/RT); catalysts lower Ea only.", "75% = 2 t½, 87.5% = 3 t½ (first order)."]
  };

  C["periodicity"] = {
    intro: "The periodic table is a compression algorithm for 118 elements: position predicts size, ionisation energy, electronegativity and reactivity trends — plus a handful of famous exceptions that JEE Main asks about by name.",
    formulas: [
      ["Ionisation enthalpy (trend)", "\\text{IE increases across a period, generally decreases down a group}"],
      ["Effective nuclear charge logic", "Across a period: same shell, rising Z → stronger pull → smaller atoms"]
    ],
    sections: [
      { h: "1. Modern periodic law and blocks", body: [
        "Properties are periodic functions of atomic number (modern law, replacing Mendeleev's atomic-mass ordering — which cobalt/nickel and tellurium/iodine pairs had forced). s-block (groups 1–2), p-block (13–18), d-block (transition, groups 3–12), f-block (lanthanoids/actinoids below). Block membership follows the differentiating orbital: the subshell receiving the last electron. Period lengths (2, 8, 8, 18, 18, 32) count orbitals in filling order."
      ]},
      { h: "2. Atomic and ionic radii", body: [
        "Across a period, nuclear charge rises within the same shell while shielding barely changes, so atoms shrink: Li → F steadily decreases. Down a group, new shells are added, so atoms grow. Cations are smaller than parent atoms (same nucleus, fewer electrons), anions larger. Isoelectronic series (e.g. N³⁻, O²⁻, F⁻, Ne, Na⁺, Mg²⁺, Al³⁺ — all 10 electrons) shrink as nuclear charge rises: radius order reverses the Z order."
      ], bullets: [
        "Cation < atom < anion for the same element.",
        "Isoelectronic radii decrease with increasing atomic number.",
        "Down a group radius increases despite rising Z — new shells beat nuclear pull."
      ]},
      { h: "3. Ionisation enthalpy and its exceptions", body: [
        "IE₁ generally rises across a period (higher Z_eff, smaller radius) and falls down a group (outer electron farther, better shielded). The named exceptions: Be > B (full 2s² subshell resists removal; B's 2p electron is easier) and N > O (half-filled 2p³ stability + exchange; O's paired 2p electron is easier to remove). Similarly Mg > Al. Second ionisation can spike: removing from a noble-gas core (Na → Na²⁺ crosses into the neon core) costs enormously more."
      ], formula: "\\text{IE}_1:\\ B<Be,\\ O<N\\quad\\text{(subshell stability exceptions)}" },
      { h: "4. Electron gain enthalpy, oxidation states, reactivity", body: [
        "Electron gain enthalpy (energy released on adding an electron) is most negative for chlorine — fluorine's small 2p subshell suffers strong electron–electron repulsion that chlorine's larger 3p avoids; hence EA(Cl) > EA(F) despite fluorine's higher electronegativity. Oxidation states follow valence electrons: group 1 always +1, group 2 +2, halogens −1 (except with F/O), oxygen usually −2. Down groups, heavier elements favour lower oxidation states (inert-pair effect, explained in p/d-block chapters); across periods, maximum oxidation state rises then falls."
      ]},
      { h: "5. Worked example — ordering by reasoning", body: [
        "Order IE₁: Na, Mg, Al, Si, P. All period 3: expect monotonic rise Na < Mg < Al < Si < P — except Mg (3s² full) > Al (3s²3p¹), the Be/B pattern shifted one shell. Correct order: Na < Al < Mg < Si < P. JEE Main periodicity questions are won by spotting the subshell exceptions, not by reciting the general trend."
      ]}
    ],
    misconceptions: [
      "'Ionisation enthalpy always increases across a period' — Be>B, N>O, Mg>Al breaks the monotonic line.",
      "'Fluorine has the highest electron affinity' — chlorine does (size/repulsion in compact 2p).",
      "'Cations are larger than atoms' — removing electrons shrinks the cloud under the same nucleus."
    ],
    summary: ["Periodicity follows atomic number; blocks follow the differentiating orbital.", "Radius: falls across (rising Z_eff), rises down (new shells).", "IE exceptions: full s² (Be, Mg) and half-filled p³ (N, P) sit high.", "EA: Cl > F; oxidation states track valence electrons, inert-pair lowers group maxima down a group."]
  };

  if (typeof module !== "undefined" && module.exports) module.exports = g.JEE_CHAPTERS;
})(typeof window !== "undefined" ? window : globalThis);
