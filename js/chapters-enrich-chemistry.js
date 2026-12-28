/* JEE NOTES — depth layer (Chemistry). Original enrichment sections appended to
   every Chemistry chapter: exception classes, multi-step archetypes and
   NCERT-backed facts the major modules (Bansal, Resonance, Allen, Narayana,
   OP Tandon, MS Chouhan, VK Jaiswal) drill at length. See docs/source-library-map.md. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});
  function add(slug, sections, misc, formulas) {
    var ch = C[slug]; if (!ch) return;
    ch.sections = ch.sections.concat(sections);
    if (misc) ch.misconceptions = (ch.misconceptions || []).concat(misc);
    if (formulas) ch.formulas = (ch.formulas || []).concat(formulas);
  }

  add("some-basic-concepts", [
    { h: "Depth layer I — mole bookkeeping drills", body: [
      "Modules turn mole concept into pure bookkeeping speed: (1) *converting between particles, moles, grams, litres* (STP molar volume 22.4 L for ideal gases) until automatic, including electron/proton counting from atomic numbers; (2) *empirical vs molecular formula*: % composition → mole ratio → empirical formula, then ×n fixed by molar mass; (3) *limiting reagent and % yield* as a two-reaction table — consume the limiting reagent fully, carry the excess over; (4) *concentration conversions*: molarity, molality, mole fraction, ppm — factor-label chains where units cancel visibly."
    ], bullets: [
      "At STP (273.15 K, 1 bar modern / 1 atm in many texts) 1 mol ideal gas = 22.4 L — check which STP definition the question uses.",
      "Limiting reagent: divide available moles by stoichiometric coefficient; smallest quotient limits.",
      "Molality is temperature-independent; molarity is not (volume expands).",
      "Empirical formula from %: assume 100 g, convert % → moles, divide by smallest, round to integers (multiply through if .5/.33 appear)."
    ], formula: "M=\\frac{n}{V(L)},\\qquad m=\\frac{n}{\\text{kg solvent}},\\qquad \\%\\text{ yield}=\\frac{\\text{actual}}{\\text{theoretical}}\\times100" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Combustion: 2.4 g Mg burns in O₂ forming MgO. Moles Mg = 2.4/24 = 0.1 mol; reaction 2Mg + O₂ → 2MgO needs 0.05 mol O₂; MgO formed = 0.1 mol = 4.0 g. Oxygen consumed = 1.6 g. Mass check: 2.4 + 1.6 = 4.0 ✓ — modules always close with a mass-balance check.",
      "Empirical formula: a compound is 40 % C, 6.7 % H, 53.3 % O (by mass). Per 100 g: C 40/12 = 3.33, H 6.7/1 = 6.7, O 53.3/16 = 3.33 → ratio 1 : 2 : 1 → CH₂O. If molar mass is 180, molecular formula = (CH₂O)₆ = C₆H₁₂O₆. The .33/.67 ratios are the signal to multiply through — never round 3.33/3.33 prematurely."
    ], bullets: ["Close every stoichiometry with a mass check.", "Ratios like 1 : 2.5 : 1 must be doubled, not rounded."] }
  ], ["'22.4 L is always the molar volume' — only at STP for ideal gases; the STP definition (1 atm vs 1 bar) shifts it slightly.", "'Empirical formula = molecular formula' — they differ by an integer factor n = M_molecular/M_empirical."],
  [["Concentration conversions", "x_{A}=\\frac{n_{A}}{\\sum n},\\qquad \\text{ppm}=\\frac{\\text{mass solute}}{\\text{mass solution}}\\times10^{6}"]]);

  add("atomic-structure", [
    { h: "Depth layer I — spectra, nodes, uncertainty — the NCERT-plus set", body: [
      "Coaching modules extend the basics with: (1) *hydrogen spectrum arithmetic*: Rydberg 1/λ = R_H(1/n₁² − 1/n₂²), series regions (Lyman UV, Balmer visible, Paschen/Brackett/Pfund IR), and the longest/shortest wavelength questions from series limits; (2) *nodes counting*: radial nodes = n − l − 1, angular nodes = l, total = n − 1 — asked for specific orbitals like 4d (radial = 1, angular = 2); (3) *Heisenberg*: Δx·Δp ≥ h/4π used quantitatively (given Δv, find Δx minimum); (4) photoelectric threshold and dual behaviour as the historical thread (already in Physics Dual Nature). Shapes of s/p/d orbitals (dumbbell, cloverleaf) appear as NCERT diagrams to reproduce."
    ], bullets: [
      "Radial nodes = n − l − 1; angular = l; total = n − 1.",
      "Balmer = only visible series of hydrogen; Lyman is UV, Paschen onward IR.",
      "Ground-state energy −13.6 eV: ionisation energy is +13.6 eV (sign trap).",
      "Δx ≥ h/(4πΔp): compute Δp from Δv first (Δp = mΔv)."
    ], formula: "\\frac{1}{\\lambda}=R_{H}\\left(\\frac{1}{n_{1}^{2}}-\\frac{1}{n_{2}^{2}}\\right),\\qquad \\Delta x\\,\\Delta p\\ge\\frac{h}{4\\pi}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "For a 4d orbital (n = 4, l = 2): radial nodes = 4 − 2 − 1 = 1, angular nodes = 2, total = 3 = n − 1 ✓. For 1s: radial 0, angular 0. Modules ask this in combined form ('total nodes and their types') — the three numbers must agree with n − 1 or an arithmetic slip is flagged.",
      "An electron's velocity is known to Δv = 1% of 10⁶ m/s = 10⁴ m/s. Δp = mΔv = 9.1×10⁻³¹ × 10⁴ = 9.1×10⁻²⁷ kg·m/s. Minimum Δx = h/(4πΔp) = 6.626×10⁻³⁴/(4π × 9.1×10⁻²⁷) ≈ 5.8×10⁻⁹ m ≈ 5.8 nm — about 100 atomic diameters. Uncertainty questions are one formula with unit discipline; the striking size of Δx (≫ atom) is the conceptual punchline."
    ], bullets: ["Nodes check: radial + angular must equal n − 1.", "Uncertainty: convert Δv to Δp before applying the principle (mass matters)."] }
  ], ["'Nodes = n' — total nodes = n − 1 (for hydrogenic orbitals).", "'Balmer series lies in UV' — Balmer is visible; Lyman (to n = 1) is UV."],
  [["Nodes & Rydberg", "\\text{radial}=n-l-1,\\ \\text{angular}=l,\\qquad \\frac{1}{\\lambda}=R_{H}\\left(\\frac{1}{n_{1}^{2}}-\\frac{1}{n_{2}^{2}}\\right)"]]);

  add("chemical-bonding", [
    { h: "Depth layer I — the exception catalogue modules drill", body: [
      "The 73-page module treatment is famously exception-first. *Lewis/octet exceptions in three classes*: electron-deficient (BF₃, BeCl₂, AlCl₃ — incomplete octet), expanded octet (PCl₅, SF₆, IF₇ — d-orbital/hypervalent), and odd-electron molecules (NO, NO₂, ClO₂). *VSEPR geometry with lone-pair compression*: NH₃ (107°) < H₂O (104.5°) < CH₄ (109.5°); shapes SF₄ (see-saw), ClF₃ (T-shaped), XeF₂ (linear), BrF₅ (square pyramidal). *Bond-order and magnetism from MO*: O₂ bond order 2 *and paramagnetic* (two unpaired π* electrons — the fact valence bond theory cannot explain); N₂ order 3 diamagnetic; C₂ order 2 (with reversed ordering below/above N₂ due to s–p mixing). Bond enthalpy order vs bond length vs force constant correlations."
    ], bullets: [
      "O₂ paramagnetism is the MO model's trophy fact — unpaired π* electrons.",
      "Lone pair–bond pair > bond pair–bond pair repulsion: H₂O 104.5° < NH₃ 107° < CH₄ 109.5°.",
      "Bond order ↑ ⇒ bond length ↓, enthalpy ↑, stretching frequency ↑.",
      "Fajans' rules: small cation + large anion + high charge ⇒ covalent character (AlCl₃ covalent vs NaCl ionic)."
    ], formula: "\\text{BO}=\\frac{N_{b}-N_{a}}{2},\\qquad O_{2}:\\ BO=2\\ (\\text{paramagnetic}),\\quad N_{2}:\\ BO=3" },
    { h: "Depth layer II — worked level-2 example", body: [
      "MO counts: O₂ (8 + 8 = 16 e⁻): (σ1s)²(σ*1s)²(σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)² — bond order = (10 − 6)/2 = 2, with the two π* electrons unpaired (Hund) ⇒ paramagnetic ✓, attracted to magnets, and bond weaker than N₂. N₂ (14 e⁻) fills to (π2p)⁴ with no antibonding population beyond σ*2s: BO = (10 − 4)/2 = 3, diamagnetic. Superoxide O₂⁻ (17 e⁻, BO 1.5, paramagnetic) and peroxide O₂²⁻ (18 e⁻, BO 1, diamagnetic) complete the ladder modules ask about.",
      "Dipole moment test for geometry: BF₃ has polar B–F bonds but μ = 0 (trigonal planar, dipoles cancel); NH₃ μ ≠ 0 (pyramidal). Zero dipole ⟺ symmetric charge distribution — the fastest geometry discriminator in multiple-choice land, applied to CO₂ (linear, μ = 0) vs SO₂ (angular, μ ≠ 0), CCl₄ (μ = 0) vs CHCl₃ (μ ≠ 0)."
    ], bullets: ["Count MO electrons → BO → magnetism in one pass.", "μ = 0 is a symmetry statement: use it to confirm shapes."] }
  ], ["'O₂ should be diamagnetic like Lewis structure suggests' — experiment says paramagnetic; MO theory explains it.", "'BF₃ obeys the octet' — boron has only 6 electrons; AlCl₃ dimerises to complete octets."],
  [["Bond order & VSEPR order", "\\text{BO}=\\frac{N_{bonding}-N_{antibonding}}{2},\\qquad lp\\text{-}lp>lp\\text{-}bp>bp\\text{-}bp"]]);

  add("chemical-thermodynamics", [
    { h: "Depth layer I — Hess cycles, spontaneity, Kirchhoff", body: [
      "Modules (the 57-page treatment) organise thermo-chemistry into: (1) *Hess-law cycles*: enthalpy is a state function, so ΔH computed along any convenient path — bond-enthalpy estimates, formation-enthalpy sums ΔH°_rxn = ΣΔH°f(products) − ΣΔH°f(reactants), and combustion cycles; (2) *spontaneity criteria*: ΔG = ΔH − TΔS with the four sign quadrants (±ΔH, ±ΔS) giving always/never/temperature-dependent spontaneity, crossover T = ΔH/ΔS; (3) *Kirchhoff's law* for ΔH(T) and ΔCp problems; (4) ΔG° = −RT ln K linking thermo to equilibrium (bridge to the Equilibrium unit); (5) entropy estimation rules (gas moles increase ⇒ ΔS > 0 typically) and standard-state conventions."
    ], bullets: [
      "ΔH°_rxn = ΣνΔH°f(products) − ΣνΔH°f(reactants) — coefficients matter.",
      "ΔG < 0 ⇒ spontaneous (at const T,P); ΔG° = −RT ln K converts to K at equilibrium.",
      "Bond enthalpy method: ΔH ≈ Σ(bonds broken) − Σ(bonds formed) — approximate, gas-phase.",
      "ΔS > 0 when moles of gas increase or disorder increases (melting, dissolving, mixing)."
    ], formula: "\\Delta G=\\Delta H-T\\Delta S,\\qquad \\Delta G^{\\circ}=-RT\\ln K,\\qquad \\Delta H^{\\circ}=\\sum\\nu\\Delta H_{f}^{\\circ}(\\text{prod})-\\sum\\nu\\Delta H_{f}^{\\circ}(\\text{react})" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Estimate ΔH for CH₄ + 2O₂ → CO₂ + 2H₂O from bond enthalpies (kJ/mol): C–H 413, O=O 498, C=O 799, O–H 463. Broken: 4(C–H) + 2(O=O) = 1652 + 996 = 2648. Formed: 2(C=O) + 4(O–H) = 1598 + 1852 = 3450. ΔH ≈ 2648 − 3450 = −802 kJ/mol (experimental ≈ −890 for liquid water product). The sign logic — forming strong C=O and O–H bonds pays for breaking — is the entire method.",
      "Spontaneity crossover: for a reaction with ΔH = +90 kJ/mol, ΔS = +200 J/mol·K, spontaneous when T > ΔH/ΔS = 90000/200 = 450 K. Below 450 K ΔG > 0 (non-spontaneous forward), above it ΔG < 0. Modules ask for this threshold and for the quadrant reasoning behind it — endothermic + entropy-increasing reactions are the temperature-dependent class."
    ], bullets: ["Bond-enthalpy ΔH is an estimate (±30–50 kJ typical); formation sums are exact data.", "Crossover temperature T = ΔH/ΔS only makes sense when ΔH and ΔS share sign."] }
  ], ["'Exothermic ⇒ spontaneous' — spontaneity is ΔG < 0; entropy can veto (e.g. endothermic dissolution can still be spontaneous).", "'ΔH of reaction depends on path' — state function; Hess cycles are precisely the freedom to choose paths."],
  [["Spontaneity & Hess", "\\Delta G=\\Delta H-T\\Delta S,\\qquad \\Delta G^{\\circ}=-RT\\ln K"]]);

  add("solutions", [
    { h: "Depth layer I — colligative algebra & concentration traps", body: [
      "Modules drill solutions as *four colligative formulas with van't Hoff factors*: ΔTf = i·Kf·m, ΔTb = i·Kb·m, π = iCRT, relative lowering (p°−p)/p° = i·x_solute. The factor i (1 for nonelectrolytes like glucose, = actual particle count for electrolytes — NaCl ideally 2, Al₂(SO₄)₃ ideally 5) is where most marks hide: abnormal molar masses from dissociation/association (acetic acid dimerising in benzene ⇒ i ≈ 0.5). Concentration-unit conversions (the %w/w ↔ molarity ↔ molality triangle, density bridges via ppm) and Raoult's law for ideal vs positive/negative deviation mixtures (azeotropes: minimum-boiling maximum-pressure etc.) complete the set."
    ], bullets: [
      "i > 1 dissociation (NaCl → 2), i < 1 association (CH₃COOH dimer), i = 1 nonelectrolyte.",
      "Apparent molar mass M_app = M_normal/i — association inflates, dissociation deflates it.",
      "Positive deviation: A–B attractions weaker ⇒ vapour pressure above Raoult, ΔH_mix > 0, min-boiling azeotrope.",
      "Molality-based ΔT formulas need no density; molarity ones do (volume ↔ mass)."
    ], formula: "\\Delta T_{f}=iK_{f}m,\\qquad \\pi=iCRT,\\qquad \\frac{p^{\\circ}-p}{p^{\\circ}}=i\\,x_{solute}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Freezing point of 0.1 m NaCl (ideal i = 2, Kf = 1.86): ΔTf = 2 × 1.86 × 0.1 = 0.372 °C ⇒ Tf = −0.372 °C. Same molality of glucose (i = 1): −0.186 °C. Doubling the particles doubles the depression — salt on icy roads is exactly this, plus the practical limit that NaCl–water has a eutectic near −21 °C.",
      "Osmotic pressure: 0.1 M glucose gives π = CRT = 0.1 × 0.0821 × 298 ≈ 2.45 atm — enormous for a dilute solution, which is why osmosis drives water uptake in plants and why reverse osmosis needs > 2.45 atm to desalinate seawater-level feeds. Colligative properties are *particle-counting* properties: identity matters only through i."
    ], bullets: ["Always multiply by i before other algebra; apparent molar mass signals association/dissociation.", "π is the most sensitive colligative property — used for macromolecule molar masses."] }
  ], ["'Colligative properties depend on solute identity' — only on particle number (times i).", "'i for NaCl is exactly 2 in real data' — ion pairing makes real i slightly less; exam idealisations use integers."],
  [["Colligative with van't Hoff", "\\Delta T_{f}=iK_{f}m,\\ \\Delta T_{b}=iK_{b}m,\\ \\pi=iCRT"]]);

  add("equilibrium", [
    { h: "Depth layer I — pH algebra, buffers, Ksp systems", body: [
      "The two Bansal files (39 pp chemical + 57 pp ionic equilibrium) together define the drill set: (1) *Kp–Kc conversion* Kp = Kc(RT)^Δn — sign of Δn decides direction; (2) *pH of everything*: strong/weak acids and bases, polyprotic stepwise, salts by hydrolysis (Na₂CO₃ basic, NH₄Cl acidic, CH₃COONH₄ ~neutral), mixing/dilution extreme cases (10⁻⁸ M HCl ⇒ pH ≈ 6.98, not 8 — water auto-ionisation matters); (3) *buffers*: Henderson–Hasselbalch pH = pKa + log([salt]/[acid]), buffer capacity maximised at ratio 1:1; (4) *Ksp with common-ion effect*: solubility suppression, selective precipitation order by Q vs Ksp, and dissolution in acid (carbonate/hydroxide salts)."
    ], bullets: [
      "Kp = Kc(RT)^Δn_gas; Δn = 0 ⇒ Kp = Kc.",
      "10⁻⁸ M HCl: pH ≈ 6.98 (solve quadratic with Kw) — never alkaline by dilution with acid.",
      "Buffer: pH = pKa (§) for 1:1 salt:acid; capacity best within ±1 of pKa.",
      "Precipitation begins when Qsp exceeds Ksp — shares the common-ion suppression logic."
    ], formula: "K_{p}=K_{c}(RT)^{\\Delta n},\\qquad \\text{pH}=\\text{p}K_{a}+\\log\\frac{[\\text{salt}]}{[\\text{acid}]},\\qquad Q_{sp}\\ \\text{vs}\\ K_{sp}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "pH of 10⁻⁸ M HCl at 298 K: [H⁺] from HCl + water: x² + 10⁻⁸x − 10⁻¹⁴ = 0 ⇒ x ≈ (−10⁻⁸ + √(10⁻¹⁶ + 4×10⁻¹⁴))/2 ≈ 1.05×10⁻⁷ ⇒ pH ≈ 6.98. The naive −log(10⁻⁸) = 8 is the designed wrong answer — modules plant this exact case every year.",
      "Buffer check: 0.1 M acetic acid (pKa 4.74) + 0.1 M sodium acetate ⇒ pH = 4.74. Add 0.01 mol HCl to a litre: acid 0.11, salt 0.09 ⇒ pH = 4.74 + log(0.09/0.11) = 4.74 − 0.087 ≈ 4.65 — barely moved, versus pure water jumping to pH 2. That resilience computation is the buffer concept in one line. Ksp companion: AgCl (Ksp 1.8×10⁻¹⁰) solubility in 0.1 M Cl⁻: s = Ksp/0.1 = 1.8×10⁻⁹ M vs √Ksp = 1.34×10⁻⁵ M in pure water — common-ion suppression by ~10⁴."
    ], bullets: ["Dilute strong acid near 10⁻⁷ M: include water.", "Buffer pH changes are logarithmic — small ratio changes, small pH changes."] }
  ], ["'Diluting acid always lowers pH towards 7 from below' — it approaches 7 (6.98 case) but never crosses with acid present.", "'Ksp = solubility' — Ksp is a product of ion concentrations raised to stoichiometric powers; solubility s follows by algebra."],
  [["Buffers & Ksp", "\\text{pH}=\\text{p}K_a+\\log\\frac{[A^-]}{[HA]},\\qquad s_{AgCl}=\\frac{K_{sp}}{[Cl^-]}\\text{ (common ion)}"]]);

  add("redox-electrochemistry", [
    { h: "Depth layer I — Nernst, cells, electrolysis bookkeeping", body: [
      "Modules combine redox identification with cell arithmetic: (1) *oxidation-number drilling* including fractional/average cases (Fe₃O₄, S₂O₃²⁻) and the disproportionation test; (2) *galvanic cell EMF*: E°cell = E°cathode − E°anode (reduction potentials), spontaneity E°cell > 0; (3) *Nernst equation* E = E° − (0.0591/n)logQ at 298 K — concentration cells (E° = 0 but E ≠ 0 from the log term), pH dependence of potentials; (4) *electrolysis*: Faraday's laws W ∝ Q ∝ It/(nF), preferential discharge order (halide ease I⁻ > Br⁻ > Cl⁻ > F⁻; concentration and overpotential caveats, e.g. conc. Cl⁻ gives Cl₂ not O₂); (5) *conductance*: molar conductivity Λm and Kohlrausch extrapolation for weak electrolytes, Arrhenius-style dissociation degree α = Λm/Λ°m."
    ], bullets: [
      "E°cell = E°red(cathode) − E°red(anode); positive ⇒ spontaneous galvanic.",
      "Nernst at 298 K: 0.0591/n per decade of Q.",
      "Faraday: mass = (mol e⁻)×M/(nF) electrons transferred logic — count electrons, not just amps.",
      "Halide discharge ease I⁻ > Br⁻ > Cl⁻ > F⁻; concentrated NaCl → Cl₂ at anode."
    ], formula: "E^{\\circ}_{cell}=E^{\\circ}_{cath}-E^{\\circ}_{an},\\qquad E=E^{\\circ}-\\frac{0.0591}{n}\\log Q,\\qquad W=\\frac{It\\,M}{nF}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Daniell cell Zn|Zn²⁺(1 M)||Cu²⁺(1 M)|Cu: E° = 0.34 − (−0.76) = 1.10 V. With [Zn²⁺] = 0.1, [Cu²⁺] = 0.01: Q = 0.1/0.01 = 10, E = 1.10 − (0.0591/2)log10 = 1.10 − 0.0296 ≈ 1.07 V. The cell dies (E → 0) when Q = 10^(1.10×2/0.0591) ≈ 10^37 — practically when reactants exhaust, not at any moderate ratio.",
      "Electrolysis: pass 96500 C (1 F) through acidified water: 2H₂O → 2H₂ + O₂ needs 2 e⁻ per H₂ ⇒ 0.5 mol H₂ = 11.2 L at STP and 0.25 mol O₂ = 5.6 L — the 2:1 volume ratio falls straight out of electron counting. Series electrolytic cells deposit gram-equivalents in the ratio of equivalent weights — the classic combined question."
    ], bullets: ["Nernst: Q uses reaction quotient with solids/liquids omitted.", "Faraday problems: convert charge → moles of electrons → moles of product."] }
  ], ["'E°cell = 0 means no reaction' — concentration cells have E° = 0 but E ≠ 0.", "'Oxidation number is always an integer' — averages like Fe +8/3 in Fe₃O₄ exist formally."],
  [["Nernst & Faraday", "E=E^{\\circ}-\\frac{RT}{nF}\\ln Q,\\qquad W=\\frac{Q\\,M}{nF}\\text{ (}Q=It\\text{)}"]]);

  add("chemical-kinetics", [
    { h: "Depth layer I — rate-law extraction & Arrhenius plots", body: [
      "The 43-page module goes well beyond −Δ[R]/Δt: (1) *order/half-life signatures* — first order t½ independent of [A]₀ (t½ = 0.693/k), zero order t½ ∝ [A]₀, second order 1/[A] vs t linear; integrated-rate graph identification is a standard MCQ family; (2) *pseudo-first-order* (isolation method with one reactant in excess) and *initial-rates method* for order from data tables; (3) *Arrhenius*: k = Ae^(−Ea/RT), ln k vs 1/T slope = −Ea/R — numerically extract Ea from two temperatures; catalyst lowers Ea (same ΔH, faster both directions); (4) *molecularity vs order* distinction (molecularity is stoichiometric/integer for elementary steps, order is empirical), rate-determining step logic in mechanisms."
    ], bullets: [
      "First order: t½ const ⇒ k = 0.693/t½ from any single half-life.",
      "ln k vs 1/T linear with slope −Ea/R (Arrhenius plot).",
      "Catalyst: lowers Ea, ΔH and K unchanged, speeds forward and reverse equally.",
      "Molecularity ≤ 3 practically; order can be fractional/zero from mechanism."
    ], formula: "k=Ae^{-E_a/RT},\\qquad t_{1/2}^{(1)}=\\frac{0.693}{k},\\qquad \\text{rate}=k[A]^{a}[B]^{b}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A reaction's half-life is 69.3 min at some concentration and 69.3 min again after concentration doubles — t½ independent of [A]₀ ⇒ first order, k = 0.693/69.3 min = 0.01 min⁻¹. If instead t½ halves when [A]₀ doubles, second order. Modules give t½ data *because it identifies order without concentrations* — the diagnostic, not the arithmetic, is the point.",
      "Arrhenius two-point: k doubles from 300 K to 310 K. ln2 = (Ea/R)(1/300 − 1/310) = (Ea/R)(1.075×10⁻⁴) ⇒ Ea = 0.693 × 8.314/1.075×10⁻⁴ ≈ 53.6 kJ/mol. The popular rule 'rate doubles per 10 K' corresponds to Ea ≈ 50 kJ/mol near room temperature — modules ask students to *derive* that rule, not quote it."
    ], bullets: ["t½ behaviour diagnoses order: const ⇒ 1st; ∝[A]₀ ⇒ 0th; ∝1/[A]₀ ⇒ 2nd.", "ln(k₂/k₁) = (Ea/R)(1/T₁ − 1/T₂) — the two-temperature form."] }
  ], ["'Order equals molecularity' — order is empirical (from experiment); molecularity belongs to elementary steps.", "'Catalyst shifts equilibrium' — it speeds attainment of the same equilibrium."],
  [["Arrhenius & half-life signatures", "k=Ae^{-E_a/RT},\\qquad t_{1/2}:\\ \\text{0th}\\propto[A]_0,\\ \\text{1st const},\\ \\text{2nd}\\propto1/[A]_0"]]);

  add("periodicity", [
    { h: "Depth layer I — trend exceptions are the syllabus", body: [
      "Modules teach periodicity as *trends plus named exceptions*: ionisation enthalpy anomalies (Be > B, N > O — half-filled/full subshell stability), electron-gain enthalpy sign surprises (Cl > F in magnitude — small F⁻ suffers repulsion; noble gases positive), atomic/ionic radii orderings (isoelectronic series by nuclear charge: N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺), electronegativity scales (Pauling F 4.0 top; Cs/Fr bottom), and diagonal relationships (Li–Mg, Be–Al, B–Si). NCERT's periodic-trends tables are asked verbatim in Main — values like IE order N(1402) > O(1314) kJ/mol are one-mark facts."
    ], bullets: [
      "IE: Be > B and N > O — filled/half-filled subshell stability beats Zeff trend.",
      "EA magnitude: Cl > F (F's compact 2p repels the incoming electron).",
      "Isoelectronic radii shrink as nuclear charge rises.",
      "Diagonal pairs share chemistry: Li~Mg, Be~Al, B~Si (NCERT-explicit)."
    ], formula: "\\text{IE: }N>O\\ \\text{and}\\ B e>B,\\qquad |\\Delta_{eg}H|:Cl>F,\\qquad r\\downarrow\\ \\text{as }Z\\uparrow\\text{ (isoelectronic)}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Rank IE₁: C (1086), B (801), Be (899), N (1402), O (1314) kJ/mol. Naive increasing-Z says B < Be < C < N < O. Reality: B (2p¹, easy to remove) < Be (full 2s²) < C < O (2p⁴, paired electron repulsion eases removal) < N (half-filled 2p³). The two inversions (Be > B, N > O) are the whole question — modules revolve around spotting exactly those.",
      "Radius ordering for the Na⁺…N³⁻ isoelectronic set (all 10 e⁻): nuclear charges 7→13 shrink the cloud: N³⁻ (146 pm) > O²⁻ (140) > F⁻ (133) > Ne (—) > Na⁺ (102) > Mg²⁺ (72) > Al³⁺ (54). Same electrons, more protons, tighter hold — one principle, six species ordered."
    ], bullets: ["Exceptions: half-filled/full-filled stability (Be>B, N>O).", "Isoelectronic: radius is a pure function of nuclear charge."] }
  ], ["'IE increases monotonically across a period' — Be>B and N>O inversions are guaranteed marks.", "'F has the most negative electron-gain enthalpy' — Cl does; F's small size causes extra repulsion."],
  [["Named exceptions", "\\text{IE}_1: B<Be,\\ O<N;\\qquad |\\Delta_{eg}H|: Cl>F"]]);

  add("p-block", [
    { h: "Depth layer I — group-wise fact networks (NCERT verbatim territory)", body: [
      "P-block is examined largely as NCERT fact networks per group. *Group 15*: NH₃ vs PH₃ basicity (down-group decrease), oxides acidic order, HNO₃ manufacture (Ostwald), phosphorus allotropes and structures (P₄), oxoacids of P. *Group 16*: O₂/O₃ (ozone layer chemistry, allotropy), sulphur allotropes, SO₂ (reducing agent, manufacture — Contact process), H₂SO₄ (chamber/contact, dehydrating oxidant), oxoacids of S. *Group 17*: halogen reactivity F₂ > Cl₂ > Br₂ > I₂ (as oxidants — the reverse of acid strength HX and reducing power), interhalogens, oxyacids of Cl (HClO < HClO₂ < HClO₃ < HClO₄ acidity/oxidation), bleaching action of Cl₂-water. *Group 13/14*: borax/boric acid, Al structures, carbon allotropes (diamond/graphite/fullerene — properties), silicones and silicates basics, anomalous C and N behaviours (pπ–pπ ability, H-bonding in NH₃, catenation)."
    ], bullets: [
      "Oxidising power: F₂ > Cl₂ > Br₂ > I₂; reducing power of HX reverses: HI > HBr > HCl > HF.",
      "NH₃ > PH₃ > AsH₃ basicity (lone-pair availability down the group).",
      "H₂SO₄: Contact process (V₂O₅ catalyst); concentrated acid is dehydrating + oxidising.",
      "Cl₂ + H₂O → HCl + HOCl bleaches via nascent oxygen from HOCl."
    ], formula: "\\text{Oxidising: }F_2>Cl_2>Br_2>I_2,\\qquad \\text{Basicity: }NH_3>PH_3>AsH_3,\\qquad \\text{HClO}_4>\\text{HClO}_3>\\text{HClO}_2>\\text{HClO}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Why is HF a weak acid while HCl is strong, yet F₂ the strongest oxidant? F–H bond is very strong (565 kJ/mol) and F⁻ is small/hydrated strongly — but the F–F bond is weak (158 kJ/mol, lone-pair repulsion in tiny F₂) making F₂ eager to accept electrons. Bond-strength bookkeeping explains both directions: modules ask the pair together because one fact (weak F–F, strong H–F) drives both answers.",
      "Oxidation-number ladders asked as sequences: Cl in HClO (−1→ +1? no: Cl is +1 in HClO, +3 in HClO₂, +5 in HClO₃, +7 in HClO₄) — acidity rises with oxidation state (more O pulls electron density, stabilises the anion). H₂SO₄ vs H₂SO₃: sulphur +6 vs +4 — same ladder logic. The pattern 'higher oxoacid oxidation state ⇒ stronger acid' repeats across groups 15–17 and is the organising principle of the unit."
    ], bullets: ["Weak F–F + strong H–F explains F₂ oxidising strength and HF weakness together.", "Oxoacid strength rises with central-atom oxidation number (more =O groups)."] }
  ], ["'HF is strong because F is most electronegative' — bond strength and hydration make HF weak in water.", "'Phosphorus basicity rises down group 15' — NH₃ is the strongest base; lone pair becomes diffuse/s-rich down the group."],
  [["Group ladders", "F_2>Cl_2>Br_2>I_2\\text{ (oxidising)},\\quad HI>HBr>HCl>HF\\text{ (reducing)}"]]);

  add("d-f-block", [
    { h: "Depth layer I — colour, magnetism, catalysis, lanthanide contraction", body: [
      "Modules organise d/f-block around electronic configuration consequences: (1) *colour*: d–d transitions in partially filled d shells (Ti³⁺ violet, Cu²⁺ blue, MnO₄⁻ purple — charge transfer caveat: MnO₄⁻ is d⁰ yet coloured); colourless Zn²⁺/Sc³⁺ (d¹⁰/d⁰). (2) *magnetism*: spin-only μ = √(n(n+2)) BM from unpaired count — Fe³⁺ (d⁵, 5.92 BM) maximum. (3) *variable oxidation states*: Mn shows +2…+7 (KMnO₄, K₂MnO₄ derived from 3d⁵4s² inventory); Cr(VI) dichromate/chromate pH switch. (4) *catalytic activity* (surface/adsorption + variable OS: Fe in Haber, V₂O₅ in Contact, Pt in hydrogenation). (5) *lanthanide (and actinide) contraction* — 4f shields poorly, so Zr ≈ Hf radii; actinides radioactive,An^III dominance, actinide contraction smaller. *Silvery facts*: Zn/Cd/Hg are d-block but atypical (full d¹⁰, volatile Hg)."
    ], bullets: [
      "μ_spin-only = √(n(n+2)) BM; count unpaired d electrons first.",
      "KMnO₄ colour is charge transfer (LMCT), not d–d — Mn(VII) is d⁰.",
      "Lanthanide contraction ⇒ Zr/Hf nearly identical radii (hard to separate).",
      "Mn oxidation states in inventory: +2 to +7 (exceptional range)."
    ], formula: "\\mu_s=\\sqrt{n(n+2)}\\ \\text{BM},\\qquad \\text{Mn: }+2\\ldots+7,\\qquad \\text{CrO}_4^{2-}\\xrightarrow{H^+}\\text{Cr}_2\\text{O}_7^{2-}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Spin-only moment ranking: Zn²⁺ (d¹⁰, n = 0 ⇒ 0 BM, colourless), Fe²⁺ (d⁶ high-spin, n = 4 ⇒ √24 = 4.90 BM), Fe³⁺ (d⁵, n = 5 ⇒ √35 = 5.92 BM), Mn²⁺ (d⁵ ⇒ 5.92 BM). Modules ask 'which is most magnetic?' — d⁵ half-filled wins. Cu²⁺ (d⁹, n = 1 ⇒ 1.73 BM) is blue and paramagnetic; Zn²⁺ salts colourless diamagnetic — same period, opposite corner cases.",
      "Chromate–dichromate switch: 2CrO₄²⁻ (yellow) + 2H⁺ ⇌ Cr₂O₇²⁻ (orange) + H₂O. Add acid ⇒ orange; add alkali ⇒ yellow. This reversible condensation of oxoanions is asked with the Devanagari-free equation and both colours; note Cr is +6 (d⁰) in both — colour here is charge-transfer again, defying the naive d–d rule."
    ], bullets: ["Colour needs either partial d filling (d–d) or charge transfer (d⁰ oxoanions like MnO₄⁻, Cr₂O₇²⁻).", "μ ranking follows unpaired electrons n only."] }
  ], ["'All transition-metal compounds are coloured' — d⁰/d¹⁰ (Sc³⁺, Zn²⁺, MnO₄⁻ caveat) break the rule in both directions.", "'Magnetic moment counts total electrons' — only the *unpaired* electrons count, via √(n(n+2))."],
  [["Spin-only moment & colour exceptions", "\\mu_s=\\sqrt{n(n+2)}\\text{ BM},\\qquad \\text{MnO}_4^-\\text{ coloured despite }d^0\\text{ (CT)}"]]);

  add("coordination-compounds", [
    { h: "Depth layer I — CFT orderings, isomerism, EAN, spectrochemical facts", body: [
      "Modules drill coordination as applied ligand-field logic: (1) *Werner formulation*: primary valence (oxidation state) vs secondary (coordination number) — ionisation vs coordination sphere tested by AgNO₃ precipitation counts (e.g. [Co(NH₃)₆]Cl₃ gives 3 AgCl, [Co(NH₃)₅Cl]Cl₂ gives 2). (2) *Isomerism*: ionisation, linkage (NO₂/ONO), coordination, geometrical (cis/trans square planar [Pt(NH₃)₂Cl₂]; fac/mer octahedral), optical ([Co(en)₃]³⁺ chiral). (3) *CFT*: Δ₀ ordering by spectrochemical series, strong-field pairing (low spin, [Fe(CN)₆]⁴⁻ diamagnetic) vs weak-field high spin ([FeF₆]³⁻ paramagnetic, 5 unpaired). (4) *EAN/Sidgwick* and *IUPAC naming* order (anionic ligands alphabetical, metal last with -ate for anions). Colour correlates with Δ₀ spacing (complementary colour wheel facts in NCERT)."
    ], bullets: [
      "Ionisation isomers swap ligands inside/outside the sphere — conductivity differs.",
      "Strong field (CN⁻, CO) pairs spins: low-spin d⁶ [Fe(CN)₆]⁴⁻ diamagnetic.",
      "Spectrochemical: I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < NH₃ < en < NO₂⁻ < CN⁻ < CO (Δ₀ increasing).",
      "Bis/tetrakis prefixes omitted from alphabetical ligand order in naming."
    ], formula: "\\Delta_0:\\ I^-<Br^-<Cl^-<F^-<OH^-<NH_3<en<NO_2^-<CN^-<CO,\\qquad \\mu_s=\\sqrt{n(n+2)}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "[Co(NH₃)₅Cl]Cl₂ + excess AgNO₃ precipitates 2 mol AgCl per mol complex — two Cl⁻ are ionisable (outside sphere), one is coordinated (primary valence of Co = +3: sphere charge = 3 − 1(Cl) = +2 ⇒ 2 Cl⁻ counter-ions). The same count for [Co(NH₃)₆]Cl₃ gives 3. Modules invert this: *given* precipitation count, *deduce* the formula — Werner's original experimental proof, still asked verbatim.",
      "Magnetic comparison: [Fe(CN)₆]⁴⁻ — Fe(II) d⁶ with strong-field CN⁻ ⇒ t₂g⁶eg⁰, n = 0, diamagnetic, low-spin. [FeF₆]³⁻ — Fe(III) d⁵ weak-field ⇒ t₂g³eg², n = 5, μ = 5.92 BM, paramagnetic. Same metal family, opposite magnetism — decided entirely by Δ₀ vs pairing energy, the chapter's central computation."
    ], bullets: ["Precipitation count = ionisable counter-ions = primary valence − coordinated anions.", "Low vs high spin is decided by ligand strength vs pairing energy."] }
  ], ["'Coordination number equals oxidation state' — CN counts ligands (6 for octahedral), oxidation state is the charge bookkeeping (+3 for Co in [Co(NH₃)₆]Cl₃).", "'Strong field always means coloured the same' — colour follows Δ₀ magnitude; strong field shifts absorption, it doesn't remove it."],
  [["Werner & CFT", "\\text{precipitated Cl}^- = \\text{counter-ions},\\qquad \\Delta_0(\\text{strong})>P>\\Delta_0(\\text{weak})"]]);

  add("purification-characterisation", [
    { h: "Depth layer I — separation logic & Lassaigne/estimation chemistry", body: [
      "Modules structure this unit as method selection: (1) *purification by property*: distillation (simple/fractional/steam for immiscible, vacuum for thermally labile), crystallisation, sublimation, chromatography (adsorption/partition — Rf = distance travelled by solute/solvent front), extraction (separating funnel, differential solubility), differential extraction; (2) *qualitative elemental analysis*: Lassaigne sodium fusion → extract tests (Prussian blue for N with Fe²⁺/Fe³⁺ sequence; blood-red [Fe(SCN)]²⁺ for S with sodium nitroprusside; AgNO₃ turbidity for halogens with the acidification caveat); (3) *quantitative*: Carius (halogen as AgX), Duma (N as N₂ gas volume), Kjeldahl (N → NH₃ → titration; fails for nitro/pyridine N — the named exception), Liebig (C & H as CO₂/H₂O), estimation of O by difference, gravimetric/volumetric basics."
    ], bullets: [
      "Duma works for all N; Kjeldahl fails for nitro, azo and ring N (not converted to NH₃).",
      "Lassaigne: Na fusion converts covalent N/S/X to NaCN/Na₂S/NaX ions — tests target those ions.",
      "Prussian blue sequence: FeSO₄ → Fe(OH)₂ → oxidise to Fe(OH)₃ → HCl (HCN odour discarded, never…) — protocol order matters.",
      "Rf ∈ (0,1); identical Rf under one condition proves little — change the solvent system."
    ], formula: "R_f=\\frac{\\text{distance by solute}}{\\text{distance by solvent}},\\qquad \\%N_{\\text{Duma}}=\\frac{1.4\\times V_{N_2}(\\text{mL at STP})}{\\text{sample (g)}}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Kjeldahl number: 0.5 g organic sample's nitrogen (as NH₃) needs 20 mL of 0.1 N acid. Milliequivalents acid = 2 ⇒ N mass = 2 × 14 mg-meq… per meq of N = 14 mg ⇒ 28 mg N ⇒ %N = 28/500 × 100 = 5.6 %. The Duma alternative measures N₂ volume directly — modules ask *which method applies* (nitro compound ⇒ Duma only) before any arithmetic.",
      "Separation-choice drill: aniline + water (steam-volatile, immiscible) ⇒ steam distillation; ethanol + water (close boiling) ⇒ fractional; glycerol (decomposes at bp) ⇒ vacuum distillation; benzoic acid + sand ⇒ sublimation/extraction. Each pairing is property-matching: volatility, miscibility, thermal stability — state the property, name the method."
    ], bullets: ["Method validity first (Kjeldahl exception), arithmetic second.", "Lassaigne tests detect *ions from fusion*, not the element directly."] }
  ], ["'Kjeldahl estimates all nitrogen' — nitro/azo/pyridine nitrogen is not recovered as ammonia.", "'One Rf value confirms purity' — Rf is condition-dependent; confirm in a second system."],
  [["Quantitative estimation anchors", "\\%N_{\\text{Kjeldahl}}=\\frac{1.4\\times V\\times N}{W},\\qquad R_f=\\frac{d_{solute}}{d_{solvent}}"]]);

  add("organic-basics-goc", [
    { h: "Depth layer I — electronic effects as one system", body: [
      "GOC modules (Bansal has separate Nomenclature 45 pp and Isomerism 32 pp files; Resonance runs GOC-I/II) build one causal system: *electron displacement effects* — inductive (+I/−I permanent σ drift), electromeric (temporary π shift under reagent demand), mesomeric/resonance (lone pair or π delocalisation: +M donors O/N lone pairs, −M acceptors C=O, NO₂), hyperconjugation (α C–H σ→p overlap stabilising carbocations/alkenes: tertiary > secondary > primary), and field effects. From these flow: carbocation/carbanion stability orders, acidity/basicity rankings (phenol vs cyclohexanol vs carboxylic acid; aniline vs ammonia basicity), directing effects in EAS (o/p vs meta), and reaction intermediates. Isomerism drills run parallel: structural (chain/position/function/metamerism), geometrical (cis/trans, E/Z with CIP priorities), optical (chirality, meso, enantiomers/diastereomers, racemic resolution)."
    ], bullets: [
      "Carbocation stability: 3° > 2° > 1° > methyl (hyperconjugation + inductive); resonance benzyl/allyl jump the queue.",
      "+M: −NH₂, −OH, −OR (o/p directors); −M: −NO₂, −CHO, −COR (meta directors).",
      "Acidity: phenol (resonance-stabilised phenoxide) ≫ cyclohexanol; aniline is a weaker base than NH₃ (+M ties up the lone pair).",
      "E/Z by CIP priorities; cis/trans only when identical groups reference — modules test the boundary."
    ], formula: "3^{\\circ}>2^{\\circ}>1^{\\circ}\\text{ carbocation},\\qquad E/Z\\text{ by CIP priority},\\qquad +M\\text{ donors: }-NH_2,-OH,-OR" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Acid strength ladder: CH₃COOH (pKa 4.76) < phenol (10) < cyclohexanol (~16) < H₂O (15.7-side) — order phenol > cyclohexanol because phenoxide delocalises the charge into the ring. Basicity ladder reverses the intuition: pyrrole ≪ aniline (pKaH 5.1) < NH₃ (9.25) < ethylamine (10.7), because resonance availability of the lone pair decreases in that sequence. Both ladders are one principle (charge/lone-pair delocalisation) read in two directions — modules always present them as a pair.",
      "CIP drill: 2-butene isomers — cis-2-butene (Z, both CH₃ same side) vs trans (E). For 2-chloro-2-butene, priorities Cl > CH₃ on C2 and CH₃ > H on C3 decide E/Z when substituents differ — the moment groups differ, cis/trans vocabulary fails and E/Z is mandatory. Optical companion: 2-butanol has one stereocentre (chiral, enantiomer pair); 2,3-butanediol's meso form has two centres yet is achiral (internal mirror) — the standard meso trap."
    ], bullets: ["Stability orders are delocalisation orders — draw the resonance forms to justify.", "Meso = stereocentres + internal symmetry ⇒ achiral overall."] }
  ], ["'Inductive effect explains phenol acidity' — full resonance delocalisation of phenoxide, not a σ effect, does the heavy lifting.", "'Cis/trans works for any alkene' — only E/Z (CIP) generalises to unsymmetrical alkenes."],
  [["GOC stability & descriptors", "3^{\\circ}>2^{\\circ}>1^{\\circ},\\qquad E/Z\\text{ (CIP)},\\qquad \\text{meso: achiral despite centres}"]]);

  add("hydrocarbons", [
    { h: "Depth layer I — addition/allylic/EAS reaction maps", body: [
      "Modules organise hydrocarbons by *reaction families*: alkanes (free-radical halogenation with reactivity F₂ > Cl₂ > Br₂ > I₂ and selectivity 3° > 2° > 1° H; combustion; pyrolysis; aromatisation n-hexane→benzene over Cr₂O₃/Al₂O₃, 773 K); alkenes (electrophilic addition Markovnikov — peroxide effect only for HBr (Kharasch), oxymercuration–demercuration (Markovnikov, no rearrangement), hydroboration–oxidation (anti-Markovnikov hydration), ozonolysis cleavage patterns, catalytic hydrogenation); alkynes (acidic terminal-H tests — ammoniacal AgNO₃ white ppt; hydration Hg²⁺/H₂SO₄ → carbonyls, terminal → methyl ketone; hydroboration → aldehyde); benzene/EAS (SEAr mechanism via arenium ion, directing effects, Friedel–Crafts limits — fails on aniline/nitrobenzene, polyalkylation/rearrangement caveats) with the Hückel 4n+2 aromaticity criterion."
    ], bullets: [
      "Peroxide (anti-Markovnikov) works for HBr only — not HCl/HI (bond energetics).",
      "Oxymercuration: Markovnikov alcohol without carbocation rearrangement.",
      "Terminal alkyne + ammoniacal AgNO₃ → white ppt (acidic ≡C–H test); internal alkyne: no reaction.",
      "EAS: −NO₂ deactivates/meta; −NH₂ activates/o,p (aniline needs protection in Friedel–Crafts)."
    ], formula: "\\text{Markovnikov (H}^{+}\\text{ to C with more H)},\\qquad \\text{peroxide: HBr anti-Markovnikov only}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Propene + HBr: without peroxide → 2-bromopropane (Br ends on the more substituted carbon, proton adds to terminal C generating the stabler 2° carbocation); with ROOR → 1-bromopropane (Br· radical adds first, anti-Markovnikov). Propene + HCl/peroxide still gives 2-chloropropane — the peroxide effect is HBr-specific because only for HBr are both propagation steps exothermic.",
      "Ozonolysis reading: an alkene C₅H₁₀ gives propanone + ethanal on O₃ then Zn/H₂O. Reconstruct: join the carbonyl carbons with a double bond — (CH₃)₂C=O + OHC–CH₃ ⇒ 2-methyl-2-butene. Ozonolysis is run *backwards* as a structure-proof in modules: cleave mentally, identify fragments, rejoin. Hydration companion: that alkene + Hg²⁺/H₃PO₄ (or oxymercuration) gives 2-methyl-2-butanol (Markovnikov OH on the more substituted C)."
    ], bullets: ["Electrophile adds to give stabler carbocation; Br adds to less substituted C in peroxide case.", "Ozonolysis: carbonyl C's were the double-bond carbons — rejoin for structure."] }
  ], ["'Peroxide effect applies to HCl and HI too' — only HBr (both chain steps must be exothermic).", "'Friedel–Crafts works on any arene' — strongly deactivated rings (nitrobenzene) and free aniline (Lewis-acid complex) fail."],
  [["Alkene/alkyne signatures", "\\text{HBr/ROOR: anti-Markovnikov},\\qquad \\text{oxymercuration: Markovnikov, no rearr.},\\qquad \\text{4n+2 aromatic}"]]);

  add("haloalkanes-haloarenes", [
    { h: "Depth layer I — SN1/SN2/E1/E2 decision system", body: [
      "Modules teach halo-compounds as a *decision tree*: substrate (3°→SN1/E1 favoured, 1°→SN2, 2°→competition; vinyl/aryl halides inert to SN due to partial double-bond character and sp² C–X strength), nucleophile strength/concentration, solvent (polar protic favours SN1, polar aprotic SN2), leaving-group order I > Br > Cl > F. Mechanisms with stereochemistry: SN2 inversion (Walden), SN1 racemisation via planar carbocation; E2 anti-periplanar requirement and Saytzeff vs Hofmann orientation (bulky base → Hofmann). Aryl halides: nucleophilic substitution needs −NO₂ activation (2,4,6-trinitrochlorobenzene + aq. NaOH → picric acid), Dow process phenol from chlorobenzene, Finkelstein (NaI/acetone) and Swarts (AgF/Hg₂F₂) exchanges, Grignard formation limits (RX + Mg/dry ether; fails with protic partners)."
    ], bullets: [
      "SN2: inversion, fastest methyl > 1° > 2°; hindered nucleophiles slow it.",
      "SN1: racemisation, carbocation rearrangements possible; polar protic solvent accelerates.",
      "Aryl/vinyl halides: no SN under normal conditions (resonance + sp² C–X).",
      "E2 needs anti-periplanar H; bulky base (t-BuOK) gives Hofmann (less substituted) alkene."
    ], formula: "\\text{SN2: inversion},\\quad \\text{SN1: racemisation},\\quad \\text{reactivity }I>Br>Cl>F,\\quad \\text{aryl-X inert to SN}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Rate-order drill: (CH₃)₃CBr solvolysis in aqueous ethanol is fast (3° SN1 via stable carbocation); CH₃CH₂Br with OH⁻ is SN2 (inversion at carbon); chlorobenzene with aq. NaOH does nothing without extreme conditions (C–Cl has partial double-bond character, phenyl cation too unstable) — yet 1-chloro-2,4-dinitrobenzene reacts readily (−NO₂ groups enable addition–elimination SNAr). One substrate class, three regimes — modules rotate all three.",
      "Stereochemistry pair: (R)-2-bromobutane + OH⁻ (SN2) → (S)-2-butanol with inversion (Walden flip, configuration label inverts because OH and Br priorities compare alike here). Same substrate under SN1 conditions (Ag₂O/H₂O) → racemic (±)-2-butanol via planar carbocation attacked from either face. The mechanism is read off the product's optical activity — a favourite two-mark deduction."
    ], bullets: ["Aryl SN needs nitro activation (addition–elimination).", "Product chirality diagnoses mechanism: inversion = SN2, racemate = SN1."] }
  ], ["'Tertiary halides always give substitution' — with strong/bulky bases they eliminate (E1/E2) instead.", "'Chlorobenzene hydrolyses like alkyl chlorides' — resonance + sp² carbon make it inert without −NO₂ activation."],
  [["Substitution decision tree", "\\text{SN2: inv.},\\ \\text{SN1: rac.},\\ \\text{LG: }I>Br>Cl>F,\\ \\text{ArX inert}"]]);

  add("organic-oxygen", [
    { h: "Depth layer I — name reactions & oxidation ladders", body: [
      "Modules organise oxygen organics as *functional-group ladders with the named reactions that move between rungs*: alcohols (dehydration Saytzeff; oxidation 1°→aldehyde→acid, 2°→ketone, 3° resistant; Lucas test ZnCl₂/HCl turbidity order 3° < 2° < 1° ready-times); phenol (acidity from phenoxide resonance, bromination → 2,4,6-tribromophenol instantly, Reimer–Tiemann → salicylaldehyde, Kolbe → salicylic acid); ethers (Williamson synthesis, HBr/HI cleavage toward the smaller alkyl halide, cannot be made 3°-halide route); aldehydes/ketones (nucleophilic addition reactivity aldehyde > ketone, Tollens/Fehling tests — Fehling fails aromatic aldehydes, aldol/condensation, Clemmensen Zn-Hg/HCl and Wolff–Kishner reductions to alkanes, haloform for methyl ketones); carboxylic acids & derivatives (acidity order, HVZ α-bromination, esterification, acid chloride > anhydride > ester > amide reactivity toward nucleophiles, decarboxylation of sodium salts with sodalime)."
    ], bullets: [
      "Lucas: 3° immediate turbidity, 2° ~5 min, 1° needs heat — carbocation stability in a test tube.",
      "Fehling's fails for benzaldehyde (aromatic aldehyde); Tollens' works for both classes.",
      "Clemmensen (acidic) vs Wolff–Kishner (basic): choose by acid/base sensitivity of substrate.",
      "Derivative reactivity: acid chloride > anhydride > ester ≈ acid > amide (leaving-group basicity)."
    ], formula: "\\text{Lucas: }3^{\\circ}\\text{ fastest},\\qquad \\text{tolens/Fehling aldehyde tests},\\qquad RCOCl>R_2O>RCOOR'>RCONH_2" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Unknown C₃H₆O: (a) gives silver mirror with Tollens' ⇒ aldehyde (propanal, CH₃CH₂CHO); (b) the isomer acetone gives iodoform with I₂/NaOH (yellow CHI₃) — the methyl-ketone/ethanol-specific haloform test distinguishes them. Cold KMnO₄ or CrO₃/H₂SO₄ on propan-1-ol stops at propanoic acid after passing propanal — oxidation ladder in action: 1° alcohol → aldehyde → acid needs controlled conditions (PCC stops at aldehyde).",
      "Phenol vs ethanol acidity: phenol pKa ≈ 10, ethanol ≈ 16. Phenoxide delocalises (−) into the ring (three resonance structures put charge on o/p carbons); ethoxide localises charge on O and is destabilised by +I ethyl. Conversely phenol nitrates/brominates far faster than benzene (+M −OH activates the ring): ring activation and O–H acidity are the same lone-pair delocalisation read from two ends."
    ], bullets: ["Tollens' (both aldehyde classes) vs Fehling's (aliphatic only) — the distinguishing pair.", "PCC: 1° alcohol → aldehyde, stops there; strong oxidants continue to acid."] }
  ], ["'Fehling's detects all aldehydes' — aromatic aldehydes do not reduce Fehling's solution.", "'Phenol is an alcohol' — phenolic −OH conjugates with the ring; chemistry (acidity, EAS activation) is its own class."],
  [["Oxygen ladders & tests", "\\text{1° alc.}\\to\\text{aldehyde}\\to\\text{acid},\\qquad \\text{CHI}_3\\text{ haloform for CH}_3\\text{CO-}"]]);

  add("organic-nitrogen", [
    { h: "Depth layer I — basicity ladders & diazonium chemistry", body: [
      "Modules revolve around two systems. *Amines*: preparation (reduction of nitro compounds, Gabriel phthalimide — 1° amines only, ammonolysis with over-alkylation control via Gabriel/excess NH₃), basicity orders in gas vs aqueous phase (the famous inversion: gas phase 3° > 2° > 1° > NH₃ by +I; aqueous solution 2° > 1° ≈ 3° > NH₃ by solvation+sterics combined — NCERT-stated order Et₂NH > EtNH₂ > Et₃N > NH₃), Hinsberg test distinction (benzenesulphonyl chloride: 1° gives alkali-soluble sulphonamide with N–H, 2° gives insoluble, 3° no reaction), diazotisation reactions of aniline, carbylamine test for 1° amines (foul isocyanide smell), nitrous-acid tests (1° → N₂ effervescence, 2° → yellow nitrosamine, 3° → salt). *Diazonium salts*: Sandmeyer (CuCl/HCl → ArCl; CuBr → ArBr; CuCN/KCN → ArCN), azo coupling (diazonium + phenol/aniline → azo dyes, coupling para to −OH/−NH₂). Nitro compounds: reduction ladder (Sn/HCl, catalytic H₂, LiAlH₄ → amines (not with… notes); nitroalkane acidity (α-H) and Nef-type chemistry at outline level."
    ], bullets: [
      "Gas-phase basicity: 3° > 2° > 1° > NH₃ (+I only). Aqueous: Et₂NH > EtNH₂ > Et₃N > NH₃ (H-bond solvation of RNH₃⁺).",
      "Hinsberg separates 1°/2°/3°; carbylamine detects only 1° amines.",
      "Diazonium + CuCl/HCl (Sandmeyer) replaces −N₂⁺ with Cl; coupling makes azo dyes.",
      "Gabriel synthesis: phthalimide alkylation gives *primary* amines only (no 2°/3° contamination)."
    ], formula: "\\text{Aq. basicity: }Et_2NH>EtNH_2>Et_3N>NH_3,\\qquad ArN_2^+ + CuCl \\to ArCl + N_2\\text{ (Sandmeyer)}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Distinguish ethylamine, diethylamine, triethylamine: HNO₂ test — 1° effervesces N₂ (diazonium → alcohol + N₂); 2° gives yellow oily nitrosamine (no reaction to N₂ at rt); 3° simply dissolves as nitrite salt in cold dilute acid. Cross-check with Hinsberg or carbylamine (only the 1° smells of isocyanide). Modules chain two tests because single tests have overlaps (e.g. 2° vs 3° in Hinsberg both 'no soluble sulphonamide'—separated by reactivity with sulphonyl chloride itself).",
      "Benzene → chlorobenzene path discipline: benzene nitrates (HNO₃/H₂SO₄) → nitrobenzene → Sn/HCl reduces → aniline → NaNO₂/HCl at 273–278 K diazotises (must stay cold; diazonium hydrolyses warm) → CuCl/HCl Sandmeyer → chlorobenzene. Every arrow is a named condition; the cold diazotisation is the step students forget and the one examiners target."
    ], bullets: ["HNO₂ behaviour fingerprints amine class in one test-tube sequence.", "Diazotisation at 273–278 K only — warm diazonium decomposes to phenol."] }
  ], ["'Basicity always increases with alkyl substitution' — aqueous solvation reshuffles the order (Et₃N drops below EtNH₂).", "'Gabriel synthesis gives any amine' — primary amines only, by construction."],
  [["Amine tests & Sandmeyer", "\\text{HNO}_2: 1^{\\circ}\\,N_2\\uparrow,\\ 2^{\\circ}\\,\\text{yellow nitrosamine},\\ 3^{\\circ}\\,\\text{salt}"]]);

  add("biomolecules", [
    { h: "Depth layer I — structure→function facts (NCERT core)", body: [
      "Modules treat biomolecules as NCERT-structure recall with functional consequences: carbohydrates (mono/di/polysaccharides; glucose open-chain vs cyclic glucopyranose, α/β anomers; reducing vs non-reducing sugars — maltose/lactose reduce, sucrose doesn't since both anomeric carbons are locked; starch vs cellulose linkage α-1,4/α-1,6 vs β-1,4 and digestibility consequence; invert sugar), proteins (α-amino acids, zwitterions, peptide bond, primary→quaternary structure levels, denaturation by heat/acid/proteases, fibrous vs globular examples), enzymes (specificity, lock-and-key vs induced fit at outline), vitamins (fat- vs water-soluble sets, deficiency diseases: scurvy C, beriberi B₁, rickets D, night blindness A), nucleic acids (DNA double helix — antiparallel strands, A≡T (2 H-bonds) vs G≡C (3 H-bonds) pairing, RNA types and uracil-for-thymine), hormones at name-recognition level. Tests: Tollens/Fehling for reducing sugars, Molisch's, biuret for proteins, ninhydrin for α-amino acids."
    ], bullets: [
      "Reducing sugars have a free anomeric carbon (glucose, maltose); sucrose has none.",
      "α-1,4 linkages (starch, digestible) vs β-1,4 (cellulose, indigestible fibre).",
      "DNA pairing: A=T (2 H-bonds), G≡C (3) — melting stability follows GC content.",
      "Protein 1°→4° hierarchy; denaturation destroys 2°–4°, not the peptide 1° sequence."
    ], formula: "\\text{A=T (2 H-bonds)},\\ \\text{G≡C (3 H-bonds)},\\qquad \\alpha\\text{-1,4 starch vs }\\beta\\text{-1,4 cellulose}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Sucrose hydrolysis gives glucose + fructose (invert sugar, laevorotatory mixture because fructose's rotation dominates) — yet sucrose itself gives *no* Tollens' test (both anomeric carbons engaged in the glycosidic bond). After hydrolysis the same solution reduces Tollens' reagent. The before/after test pair is the module-standard way to ask 'is it reducing?' — the answer flips on hydrolysis.",
      "Insulin is the two-chain protein example (A chain 21 residues, B chain 30, joined by disulphide bridges) whose recombinant production (Humulin) is NCERT-flagged; denaturation irreversibility (boiled egg white) vs renaturation depends on conditions — heat destroys conformation, not covalent sequence. Vitamin C (ascorbic acid) deficiency scurvy and its water solubility (excess excreted, no storage) vs vitamin D (fat-soluble, stored, rickets) round out the classification drill."
    ], bullets: ["Free anomeric carbon ⟺ reducing sugar — check hydrolysis state.", "Denaturation ≠ hydrolysis: conformation lost, peptide bonds intact."] }
  ], ["'All sugars reduce Tollens' reagent' — sucrose (no free anomeric carbon) does not until hydrolysed.", "'Denaturation breaks peptide bonds' — it disrupts secondary–quaternary structure; hydrolysis breaks the covalent chain."],
  [["Biomolecule discriminators", "\\text{reducing}\\iff\\text{free anomeric C},\\qquad \\alpha1{,}4\\text{ vs }\\beta1{,}4,\\qquad A{=}T,\\ G{\\equiv}C"]]);

  add("practical-chemistry", [
    { h: "Depth layer I — salt analysis & detection protocols", body: [
      "Modules drill practical chemistry as *decision protocols*: (1) *anion detection* — dilute H₂SO₄ tests (CO₃²⁻ effervescence with limewater turbidity; SO₃²⁻ SO₂ smell; NO₂⁻ brown fumes; Cl⁻ white AgCl with AgNO₃ after acidifying with HNO₃; Br⁻ pale-yellow AgBr soluble in NH₄OH partially pattern; I⁻ yellow AgI; SO₄²⁻ white BaSO₄ with BaCl₂/HCl; NO₃⁻ brown-ring with FeSO₄ + conc. H₂SO₄ layering); (2) *cation detection* — borax bead colours (Cr green, Co blue, Cu blue-green, Fe yellow-brown) and flame tests (Na yellow, K lilac through cobalt glass, Ca brick-red, Sr crimson, Ba apple-green, Cu blue-green), then confirmatory precipitations in NH₄OH/NaOH sequences (Fe³⁺ reddish-brown Fe(OH)₃, Al³⁺ white gelatinous amphoteric, Zn²⁺ white amphoteric, Cu²⁺ blue Cu(OH)₂ → deep blue [Cu(NH₃)₄]²⁺, Pb²⁺/Bi³⁺/Cd²⁺ group separation logic of H₂S in HCl vs ammoniacal medium); (3) *functional-group spot tests* — unsaturation (Br₂ water decolourisation, Baeyer), alcohol (ceric ammonium nitrate orange-red), phenol (FeCl₃ violet), aldehyde (Tollens/Fehling), carboxylic acid (NaHCO₃ effervescence), amine (carbylamine, HNO₂), ketone distinction via iodoform/2,4-DNP orange ppt."
    ], bullets: [
      "Brown-ring test needs a salt solution + FeSO₄ + conc. H₂SO₄ poured down the side (density layering); NO from NO complex [Fe(H₂O)₅(NO)]²⁺ is brown.",
      "Flame: Na⁺ masks K⁺ — view K through cobalt glass (lilac).",
      "Amphoteric hydroxides (Al³⁺, Zn²⁺) dissolve in excess NaOH — the confirmatory distinction.",
      "2,4-DNP orange/red precipitate confirms carbonyl (aldehyde or ketone), not which one."
    ], formula: "\\text{NO}_3^-:\\text{ brown ring }[Fe(H_2O)_5(NO)]^{2+},\\qquad \\text{Al}^{3+}/\\text{Zn}^{2+}:\\text{ amphoteric }M(OH)_n" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Unknown salt: with conc. H₂SO₄ it gives brown fumes ⇒ NO₂⁻/NO₃⁻ suspect; aqueous extract + FeSO₄, then conc. H₂SO₄ down the wall gives a brown ring at the junction ⇒ nitrate confirmed (nitrite would also brown-fume but the ring protocol with FeSO₄/H₂SO₄ distinguishes by conditions — excess dilution destroys nitrite response patterns; modules pair the two tests). Cation side: flame brick-red ⇒ Ca²⁺; with (NH₄)₂CO₃ in NH₄OH/NH₄Cl buffer, white CaCO₃ ppt confirms. Anion+cation logs must be mutually consistent (no NH₄⁺ with alkaline tests etc.) — the cross-check is part of the protocol.",
      "Organic spot-test chain: compound decolourises Br₂ water (unsaturated or phenol — distinguish: phenol also gives violet FeCl₃ and white 2,4,6-tribromo ppt instantly in excess Br₂ water); NaHCO₃ effervescence separates carboxylic acids from phenols (phenol too weak to decompose bicarbonate); iodoform yellow ppt flags CH₃CO– or CH₃CH(OH)– groups. Test *sequences* with a distinguishing second test are what modules grade, not single observations."
    ], bullets: ["Every presumptive observation needs a confirmatory test (ring, ppt colour, flame colour).", "NaHCO₃ effervescence: acids yes, phenols no — a clean binary split."] }
  ], ["'Brown fumes alone prove nitrate' — nitrite also fumes brown; the brown-ring confirmatory test (with protocol) decides.", "'Flame colour is looked at directly for K⁺' — sodium's yellow masks it; cobalt glass is mandatory."],
  [["Protocol anchors", "\\text{brown ring: }FeSO_4+\\text{conc. }H_2SO_4,\\qquad \\text{Co glass for }K^+,\\qquad \\text{NaHCO}_3\\text{ acid split}"]]);

  g.JEE_CHEMISTRY_ENRICHED = true;
})(typeof window !== "undefined" ? window : globalThis);
