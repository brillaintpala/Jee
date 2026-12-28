/* JEE NOTES — depth layer (Physics). Original enrichment sections appended to
   every Physics chapter: second-level methods, exception classes and multi-step
   archetypes of the kind the major JEE modules (Bansal, Resonance, VMC, Allen,
   HC Verma) drill at length. See docs/source-library-map.md. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});
  function add(slug, sections, misc, formulas) {
    var ch = C[slug]; if (!ch) return;
    ch.sections = ch.sections.concat(sections);
    if (misc) ch.misconceptions = (ch.misconceptions || []).concat(misc);
    if (formulas) ch.formulas = (ch.formulas || []).concat(formulas);
  }

  add("units-measurements", [
    { h: "Depth layer I — the methods modules actually drill", body: [
      "Coaching modules treat this chapter as four separate skills. (1) Dimensional *analysis as a construction tool*: assume a quantity depends on a guessed set of variables as a product of powers, equate dimensions, solve the linear system — this derives pendulum period, terminal velocity form and wave speed form up to a constant. (2) *Order-of-magnitude estimation*: every factor is rounded to a nearest power of ten and only the exponent is tracked; the skill is choosing which effects dominate and which to drop. (3) *Percentage-error propagation with powers*: for \\(Z=x^a y^b/z^c\\) the relative errors add with their exponents as weights — the classic trap is maximising error by choosing instruments so the *measured* quantity is large.",
      "Instrument reading is drilled as a sub-skill: vernier coincidence, screw-gauge zero error with sign, and the parallax rule (move the eye; object and scale move oppositely). Modules also drill *which formula cannot be dimensionally correct* among four options — a pure dimension-matching exercise done in 20 seconds."
    ], bullets: [
      "Method of dimensions gives form, never the dimensionless constant (2π, 4π/3…).",
      "Error rule: relative errors add for × and ÷, exponents multiply; absolute errors add for + and −.",
      "Maximum permissible error problems: pick the instrument/readings that minimise percentage error, e.g. measure a large length with multiple observations.",
      "Zero error sign: if the zero-error reading is positive, subtract it; if negative, add its magnitude."
    ], formula: "\\frac{\\Delta Z}{Z}=\\left|a\\right|\\frac{\\Delta x}{x}+\\left|b\\right|\\frac{\\Delta y}{y}+\\left|c\\right|\\frac{\\Delta z}{z}\\quad\\text{for }Z=\\frac{x^{a}y^{b}}{z^{c}}" },
    { h: "Depth layer II — worked level-2 example & edge cases", body: [
      "Density of a sphere from diameter d = 1.20 cm (±0.01) and mass m = 5.20 g (±0.05): ρ = 6m/(πd³). Relative error = Δm/m + 3Δd/d = 0.0096 + 3(0.0083) ≈ 0.0347, i.e. about 3.5 %. The diameter term dominates despite the smaller relative error — the exponent 3 is the whole lesson, and it is why such questions always hide the largest power on the least precise measurement.",
      "Edge cases modules love: a quantity whose dimension involves all of M, L, T with a guessed dependency that is *underdetermined* (more unknowns than equations — the method then honestly fails); torque vs energy (same dimension, different nature — dimension-matching can never separate them); and the radian as a dimensionless unit that still must be tracked in angular formulas."
    ], bullets: ["Exponent-weighted errors: find the largest |exponent| × relative-error term first.", "If dimension equations are fewer than unknowns, the formula is not derivable — say so."] }
  ], ["'Dimensions determine the formula' — they only constrain it; constants and even whole dimensionless groups (like Reynolds number) remain invisible.", "'Least count is the error' — least count is the resolution; error also includes zero error and estimation error in reading."],
  [["Power-law error propagation", "\\frac{\\Delta Z}{Z}=|a|\\frac{\\Delta x}{x}+|b|\\frac{\\Delta y}{y}+|c|\\frac{\\Delta z}{z}"]]);

  add("kinematics", [
    { h: "Depth layer I — relative motion & graph fluency", body: [
      "Modules upgrade this chapter in three moves. (1) *Relative velocity as a vector*: rain-man problems, river crossing (time to cross depends only on the perpendicular component; drift depends on the parallel one), and two-particle closest-approach (project the relative velocity on the line of separation; distance of closest approach = perpendicular component). (2) *Graph literacy*: slope of x–t is v, slope of v–t is a, area under v–t is displacement, area under a–t is Δv — and crucially, a smooth curve can never have a kink in x–t unless velocity jumps (impulse). (3) *Constraint of straight-line components*: equations of motion apply per axis independently; projectile problems are solved by choosing the axis along which motion is uniform."
    ], bullets: [
      "River: crossing time = width / (component ⟂ banks); shortest-path vs shortest-time are different optimisations.",
      "Closest approach: set d/dt|r_rel| = 0, i.e. relative velocity ⟂ separation.",
      "x–t graph concave up ⇒ a > 0 even if the body moves backwards; slope sign, not curvature, gives direction.",
      "Vertical throw with air drag neglected: same speed at same height on the way up and down."
    ], formula: "\\vec{v}_{AB}=\\vec{v}_{A}-\\vec{v}_{B},\\qquad t_{\\text{cross}}=\\frac{d}{u\\sin\\theta}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A river 400 m wide flows at 3 m/s. A swimmer swims at 5 m/s relative to water. Shortest time: head straight across (direction ⟂ banks relative to water); time = 400/5 = 80 s, drift = 3 × 80 = 240 m downstream. Shortest path: aim upstream so resultant is ⟂ banks: sinθ = 3/5 with the water velocity, resultant speed = 4 m/s, time = 100 s, drift zero. The two answers differ because they optimise different quantities — modules set both variants back-to-back.",
      "Graph trap: a body moves so that v–t is a triangle peaking at 10 m/s at t = 2 s and returning to zero at t = 5 s. Displacement = area = ½(5)(10) = 25 m, but distance travelled equals displacement only because v never changes sign; flipping the triangle below the axis makes distance ≠ displacement with the same drawing style."
    ], bullets: ["Always state the frame: velocities are meaningless until the reference body is named.", "Distance = total path = ∫|v|dt; displacement = ∫v dt — equal only without direction reversal."] }
  ], ["'Projectile range is maximum at 45°' — only for equal launch and landing heights; from a cliff the optimum is below 45°.", "'Acceleration zero means velocity zero' — at the top of a throw v = 0 but a = g ≠ 0."],
  [["Relative velocity & river crossing", "\\vec{v}_{AB}=\\vec{v}_A-\\vec{v}_B,\\qquad t_{\\text{cross}}=\\frac{d}{v_{\\perp}}"]]);

  add("laws-of-motion", [
    { h: "Depth layer I — constraints, friction regimes, pseudo-force", body: [
      "Modules drill three advanced patterns. (1) *Constraint equations*: for strings over pulleys and wedges, write every displacement from a single coordinate; differentiating twice gives acceleration relations such as a₁ = 2a₂ for a movable pulley. Skipping the constraint and guessing ratios is the classic source of sign errors. (2) *Friction is reactive*: static friction adjusts up to μₛN and opposes *impending* relative slip; applied-force problems go through three regimes (source says no motion / moves / slips) that must be checked in order. (3) *Pseudo-force in non-inertial frames*: in an accelerating lift or wedge frame add −m**a**₀ to every body; normal reactions and apparent g follow immediately, e.g. N = m(g + a₀) in a lift accelerating up."
    ], bullets: [
      "Write constraint first: Σ (string length) = const ⇒ differentiate twice.",
      "Check the no-slip assumption: is required f ≤ μₛN? If not, the body slips and kinetics take over.",
      "Friction direction opposes relative motion or its tendency at the contact — never simply 'opposite the velocity'.",
      "Pseudo-force works only in a frame with constant a₀; it is fictitious but its bookkeeping is exact."
    ], formula: "N=m(g+a_{0})\\ \\text{(lift up)},\\qquad f_{s}\\le\\mu_{s}N,\\qquad f_{k}=\\mu_{k}N" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A 2 kg block rests on a wedge of angle 37° accelerating horizontally at a₀ = 3 m/s² toward the block's uphill side. In the wedge frame the block feels gravity mg down and pseudo-force ma₀ away from acceleration. Component along the incline up-slope: mg sin37° + ma₀ cos37° = 2(10)(0.6) + 2(3)(0.8) = 12 + 4.8 = 16.8 N pulling it up-slope; normal N = mg cos37° − ma₀ sin37° = 16 − 3.6 = 12.4 N, so maximum static friction (μₛ = 0.5) is 6.2 N < 16.8 N — it slips up. Flip the acceleration direction and the same arithmetic can hold it: that check *is* the problem.",
      "Pulley constraint classic: block A hangs from a fixed pulley string whose other end attaches to a movable pulley carrying B, with B also tied to the ceiling. Length constraint gives 2y_B + y_A = const ⇒ a_A = −2a_B: A accelerates twice as fast, opposite in sign. Modules then ask for tension ratios — tension in A's string is uniform, but B's support sees 2T."
    ], bullets: ["Regime check order: assume rest → compute required f → compare with μₛN → only then use kinetics.", "Every pulley ratio comes from differentiating a length constraint, never from intuition."] }
  ], ["'f = μN always' — only kinetic friction (or limiting static) equals μN; below the limit static friction is whatever equilibrium demands.", "'Pseudo-force is a real force' — it has no source body and vanishes in an inertial frame."],
  [["Lift apparent weight & friction limits", "N=m(g\\pm a_{0}),\\qquad f_{s}\\le\\mu_{s}N"]]);

  add("work-energy-power", [
    { h: "Depth layer I — variable forces, power variants, centre of mass energy", body: [
      "Beyond F·d, modules drill: (1) *Work of a variable force* as the area under the F–x graph, including negative-area segments; (2) *power in three forms* — instantaneous P = **F**·**v**, average P = W/t, and P = τω for rotation — with the trap that a constant force at constant speed delivers power while doing zero *net* work against friction-balanced motion; (3) *work–energy applied to systems*: internal friction (a sliding block) converts KE to heat using relative displacement, while internal conservative forces (springs, gravity between two bodies) conserve mechanical energy of the system. The centre-of-mass theorem (P_ext = Ma_cm) is the bookkeeping tool that separates 'energy of the system' from 'energy about the CM'."
    ], bullets: [
      "Negative work is work *by* the force over the path, not 'negative energy'.",
      "Friction heat = f_k × relative slipping distance, not total distance travelled.",
      "Spring energy ½kx² is stored/quadratic: doubling extension quadruples energy.",
      "Power-limited machines: P = Fv with F ∝ 1/v at full power — acceleration paths are hyperbolas in v–t."
    ], formula: "P=\\vec{F}\\cdot\\vec{v}=\\tau\\omega,\\qquad W_{\\text{fric}}=-f_{k}\\,d_{\\text{rel}}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A 1 kg block slides at 10 m/s onto a rough plank (μk = 0.5) sitting on frictionless ice. Relative slipping stops when they move together. Momentum: shared speed = 10/3 m/s (plank mass 2 kg). Heat generated = initial KE − final KE = 50 − ½(3)(10/3)² ≈ 50 − 16.7 = 33.3 J. The distance slipped is *not* the block's ground distance — modules deliberately ask for heat, which needs only the energy drop, then separately ask for slipping distance via relative-motion kinematics. Mixing the two distances is the designed error.",
      "A force F(x) = 4x (N, x in m) acts from x = 1 to x = 3 m: W = ∫₁³ 4x dx = 16 J — equal to the trapezoid area under the line. Graph-area and integral are the same skill in two notations; modules alternate them."
    ], bullets: ["Heat from friction = ΔKE of the system in inelastic settling problems.", "Always ask: distance relative to what? Ground frame ≠ contact frame for friction work."] }
  ], ["'Work done by friction is always negative' — static friction can do positive work (driving wheel, walking).", "'Power zero ⇒ force zero' — force ⟂ velocity (circular motion) gives P_instantaneous = 0 with F ≠ 0."],
  [["Friction heat & variable-force work", "Q=f_{k}d_{\\text{rel}},\\qquad W=\\int \\vec{F}\\cdot d\\vec{r}"]]);

  add("rotational-motion", [
    { h: "Depth layer I — instantaneous axis, variable torque, combined motion", body: [
      "Modules push three ideas hard. (1) *Instantaneous axis of rotation*: for rolling without slipping the contact point is instantaneously at rest, so velocities are ω × r from that point — the fastest route to v of any point on a rolling wheel. (2) *Angular momentum conservation with changing inertia*: τ_ext = 0 ⇒ I₁ω₁ = I₂ω₂; the classic skater and the collapsing-star question, plus the energy paradox (KE rises because muscles/internal work do it — conservation of L does not conserve KE). (3) *Rolling energy partition*: KE = ½mv²(1 + β) with β = I/(mR²) (ring 1, disc ½, solid sphere 2/5, hollow sphere 2/3); down an incline a = g sinθ/(1+β) — race order is decided by β alone, mass and radius cancel."
    ], bullets: [
      "Pure rolling condition: v_cm = ωR; if a ≠ Rα there is slipping and friction does negative work.",
      "Torque about the instantaneous contact point is often friction-free — choose axes to kill unknowns.",
      "I changes ⇒ ω changes inversely; KE changes unless external torque does the adjusting work.",
      "Parallel-axis additions: I about any axis = I_cm + Md²."
    ], formula: "L=I\\omega=\\text{const}\\ (\\tau_{ext}=0),\\qquad KE_{roll}=\\tfrac12 mv^{2}\\left(1+\\frac{I}{mR^{2}}\\right)" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A disc (I = ½MR²) rolls without slipping down a 30° incline. a_cm = g sinθ/(1+β) = 10(0.5)/(1.5) = 3.33 m/s². A ring on the same incline: β = 1 ⇒ a = 2.5 m/s². Solid sphere: β = 0.4 ⇒ a = 3.57 m/s². Sphere wins the race regardless of mass — modules test exactly this mass/radius independence with differently sized balls.",
      "A skater with I = 6 kg·m² spinning at 2π rad/s pulls arms in to I = 2 kg·m²: ω₂ = 6(2π)/2 = 6π rad/s. KE goes from ½(6)(2π)² ≈ 118 J to ½(2)(6π)² ≈ 355 J. The extra energy is internal muscular work against centrifugal effect — angular momentum conservation *predicts* the KE increase; it does not forbid it."
    ], bullets: ["Race down incline ⇒ smallest β wins; check pure rolling before applying.", "τ about CM: I_cm α = τ_cm; about fixed axis: I_axis α = τ_axis — pick the axis you can compute torque about."] }
  ], ["'Angular momentum conserved ⇒ KE conserved' — false whenever I changes; only L and the work balance survive.", "'Rolling friction does the rolling' — static friction enables rolling without slipping but (rolling without slipping) does no work."],
  [["Rolling race & L-conservation", "a=\\frac{g\\sin\\theta}{1+I/(mR^{2})},\\qquad I_{1}\\omega_{1}=I_{2}\\omega_{2}"]]);

  add("gravitation", [
    { h: "Depth layer I — energy bookkeeping, areal law, weight variation", body: [
      "Modules upgrade gravitation into energy accounting. (1) *Orbital energy*: for a circular orbit KE = +GMm/2r, PE = −GMm/r, total E = −GMm/2r = −KE; hence *adding* energy to a satellite raises its orbit but *lowers* its speed — the most reliable paradox in the chapter. (2) *Kepler's second law as angular-momentum conservation*: equal areas ⇒ L constant ⇒ speed varies as 1/r around an ellipse; at perihelion the satellite is fastest. (3) *g variation*: below the surface g ∝ r (linear drop to zero at centre), above it g ∝ 1/r²; depth/height corrections are linearised for small h or d (Δg/g ≈ −2h/R, −2d/R… the second only to first order for depth). Escape speed √(2gR) ≈ 11.2 km/s is altitude-independent in the ideal model."
    ], bullets: [
      "E_total = −KE for circular orbits: more energy ⇐ higher orbit ⇐ slower satellite.",
      "Period from Kepler III: T² ∝ a³; geostationary r fixed by T = 1 day.",
      "Weightlessness is free-fall, not zero gravity: g at ISS altitude is ~90 % of surface g.",
      "Binding energy of an orbit = +GMm/2r (energy to free the satellite)."
    ], formula: "E_{\\text{orbit}}=-\\frac{GMm}{2r},\\qquad v_{e}=\\sqrt{\\frac{2GM}{R}},\\qquad g_{\\text{below}}\\propto r" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A satellite in circular orbit at r = 2R_E (R_E = Earth radius) has speed v = √(GM/2R_E) ≈ 11.2/√(2·2)… using v_e = 11.2 km/s = √(2GM/R_E): GM/R_E = 62.7 (km/s)²·… cleanest: v_orbit(2R) = √(GM/2R). Since v at surface orbit = √(GM/R) ≈ 7.9 km/s, at 2R it is 7.9/√2 ≈ 5.6 km/s, period T = 2π(2R)/v ≈ 2× the surface-orbit period × 2√2 ≈ 2.83 × 84 min ≈ 238 min (Kepler III: T ∝ r^1.5, 2^1.5 = 2.83 ✓).",
      "Height vs depth trap: at height h = R_E, g falls to g/4. At depth d = R_E/2, g = g(1 − d/R) = g/2 — not g/4. Modules place the two side by side because students apply 1/r² underground, where the correct law is linear."
    ], bullets: ["Underground: only the mass inside radius r gravitates — hence g ∝ r.", "Escape speed from any height h: v_e(h) = √(2GM/(R+h)), lower than surface value."] }
  ], ["'Satellites are weightless because there's no gravity up there' — gravity is ~90 % at ISS height; weightlessness is continuous free fall.", "'More fuel ⇒ faster orbit' — raising an orbit *reduces* orbital speed."],
  [["Orbital energy & g(r)", "E=-\\frac{GMm}{2r},\\qquad g(r)=\\frac{GM}{R^{3}}\\,r\\ (r<R),\\ \\frac{GM}{r^{2}}\\ (r>R)"]]);

  add("properties-of-solids-liquids", [
    { h: "Depth layer I — the four sub-chapters as one methods set", body: [
      "Modules treat this unit as four drills sharing one habit: *identify the deformation/flow mode first*. Elasticity: stress–strain curve regions (proportional limit, elastic limit, yield, fracture), and thermal stress in constrained rods (σ = YαΔT — no strain, yet full stress). Fluids: excess pressure (2T/R drop vs 4T/R bubble — the factor 2 from two surfaces is the perennial trap), capillary rise with contact angle sign, Stokes' law regime (small Reynolds number only), and Bernoulli with the Torricelli speed √(2gh) for efflux. Heat: calorimetry mixtures with phase change (ice + water temperature plateaus), and conduction through composite slabs where heat *current* matches at interfaces."
    ], bullets: [
      "Soap bubble has two surfaces — excess pressure double the drop's.",
      "Constrained thermal expansion: stress without strain, σ = YαΔT.",
      "Stokes' law only for laminar, small-sphere regime; measure η from terminal velocity fall times.",
      "Composite conduction: same heat current, temperature drops add where resistance (l/kA) is largest."
    ], formula: "\\Delta p_{\\text{drop}}=\\frac{2T}{R},\\quad \\Delta p_{\\text{bubble}}=\\frac{4T}{R},\\quad \\sigma_{\\text{thermal}}=Y\\alpha\\Delta T,\\quad v_{\\text{efflux}}=\\sqrt{2gh}" },
    { h: "Depth layer II — worked level-2 examples", body: [
      "A steel rod (Y = 2×10¹¹ Pa, α = 1.2×10⁻⁵/K) is clamped between rigid walls and heated by 50 K. It cannot expand, so stress σ = YαΔT = 2×10¹¹ × 1.2×10⁻⁵ × 50 = 1.2×10⁸ Pa = 120 MPa — comparable to structural loads, from temperature alone. No length appears: stress depends only on ΔT. That cancellation is the point modules test.",
      "Two soap bubbles of radii R and 2R coalesce isothermally into one. Volumes add: R'³ = R³ + (2R)³ = 9R³ ⇒ R' ≈ 2.08R. Total surface area (two surfaces per bubble, factor 2 throughout): before = 2·4π(R² + 4R²) = 40πR²; after = 8πR'² ≈ 8π(4.33R²) ≈ 34.6πR². Area *decreased*, so surface energy was released — coalescence is spontaneous, and the released energy appears as sound/kinetic jiggle of the merged film. The two-surface factor cancels in the ratio but must be stated when pressures are asked."
    ], bullets: ["Thermal stress: constrained ⇒ σ = YαΔT, independent of rod length.", "Coalescence: conserve volume (isothermal ⇒ gas moles too), recompute surface energy from area change."] }
  ], ["'A bubble and a drop of same radius have same excess pressure' — bubble has two surfaces: Δp is double.", "'Hydrostatic pressure depends on vessel shape' — p = ρgh depends on depth only (hydrostatic paradox)."],
  [["Thermal stress & excess pressure", "\\sigma=Y\\alpha\\Delta T,\\qquad \\Delta p=\\frac{2T}{R}\\text{ (drop)},\\ \\frac{4T}{R}\\text{ (bubble)}"]]);

  add("thermodynamics", [
    { h: "Depth layer I — process algebra & the P–V grammar", body: [
      "Modules drill thermodynamics as a *sign-and-cycle* discipline. (1) *Process algebra*: for ideal gas ΔU depends only on endpoints (nCvΔT); work is the P–V area with sign by direction; Q = ΔU + W distributes differently per process — isothermal (ΔU = 0), adiabatic (Q = 0, PV^γ = const), isobaric/isochoric (one term vanishes). (2) *Cycle grammar*: efficiency η = W_net/Q_in; Carnot η = 1 − T₂/T₁ is the ceiling for any engine between those reservoirs. Reversed (refrigerator) COP = Q₂/W, heat pump COP = Q₁/W — swapping these is the standard trap. (3) *Second law as impossibility statements*: Kelvin–Planck (no net work from a single reservoir) and Clausius (no heat flowing cold→hot unaided) are equivalent; entropy change of the universe ≥ 0 decides irreversibility questions."
    ], bullets: [
      "ΔU is a state function; Q and W are path functions — draw the path before computing.",
      "Adiabatic ≠ isothermal: PV^γ const vs PV const; slope of adiabat is γ× steeper on P–V.",
      "COP_refrigerator = T_cold/(T_hot − T_cold); COP_heatpump = COP_ref + 1.",
      "Free expansion into vacuum: W = 0, Q = 0 (insulated) ⇒ ΔT = 0 for ideal gas despite volume doubling."
    ], formula: "\\eta_{Carnot}=1-\\frac{T_{2}}{T_{1}},\\qquad COP_{R}=\\frac{T_{2}}{T_{1}-T_{2}},\\qquad PV^{\\gamma}=\\text{const (adiabatic)}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "One mole of ideal gas (Cv = 3R/2) expands adiabatically from 300 K to 200 K. ΔU = nCvΔT = (3/2)R(−100) = −150R ≈ −1247 J. Adiabatic ⇒ Q = 0 ⇒ W_by = −ΔU = +1247 J: the gas does work by cooling itself. Students who write W = 0 for 'adiabatic' confuse it with free expansion; modules pair the two back-to-back precisely to separate them.",
      "A Carnot engine between 600 K and 300 K has η = 0.5. If it absorbs 1000 J from the hot reservoir, W = 500 J and Q_rejected = 500 J. Run it backwards as a refrigerator with 500 J of work input: Q_cold extracted = COP_R × W = [300/(600−300)] × 500 = 500 J — numerically neat, and a check that COP and η are consistent inverses in the Carnot limit."
    ], bullets: ["Adiabatic expansion cools; adiabatic compression heats — work trades against internal energy.", "Carnot efficiency uses Kelvin, always; Celsius ratios are meaningless."] }
  ], ["'Adiabatic means no work' — adiabatic means no heat; work is exactly what changes U.", "'ΔU = 0 implies isothermal for any process' — true for ideal gas, but the converse reasoning must start from ΔU = nCvΔT."],
  [["First law per process", "\\Delta U=nC_{V}\\Delta T,\\qquad Q=\\Delta U+W,\\qquad \\eta=1-\\frac{T_{2}}{T_{1}}\\text{ (Carnot)}"]]);

  add("kinetic-theory-of-gases", [
    { h: "Depth layer I — distribution thinking & mean free path", body: [
      "Modules move past PV = nRT into *statistical* statements. (1) *Speed scales*: vrms = √(3RT/M), v_avg = √(8RT/πM), v_mp = √(2RT/M) — ratios fixed, all ∝ √T and ∝ 1/√M; Graham's law of effusion (rate ∝ 1/√M) is the same scaling. (2) *Degrees of freedom & γ = 1 + 2/f*: monoatomic f = 3 (γ = 5/3), diatomic f = 5 at room T (γ = 7/5), nonlinear polyatomic f = 6 (γ = 4/3); vibrational modes freeze/unfreeze with temperature, so γ is temperature-dependent in reality. (3) *Mean free path* λ = 1/(√2 πd²n): doubling pressure halves λ; collision frequency z = v_avg/λ. Van der Waals corrections (a: attraction, b: finite size) explain why real P–V isotherms dip below ideal at moderate pressure."
    ], bullets: [
      "vrms : v_avg : v_mp = √3 : √(8/π) : √2 ≈ 1.732 : 1.596 : 1.414.",
      "γ decreases as f increases (more places to hide energy); monoatomic γ = 5/3 is the max for ideal gases.",
      "λ ∝ T/P at fixed gas; mean free path shrinks as density rises.",
      "Real-gas isotherms: attraction lowers P (a-correction), finite size raises required V (b-correction)."
    ], formula: "v_{rms}=\\sqrt{\\frac{3RT}{M}},\\qquad \\gamma=1+\\frac{2}{f},\\qquad \\lambda=\\frac{1}{\\sqrt{2}\\pi d^{2}n}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Effusion: equal volumes of H₂ (M = 2) and O₂ (M = 32) at same T, P leak through a pinhole. Rate ratio = √(32/2) = 4 — hydrogen escapes four times faster. The same √M scaling separates isotopes in enrichment cascades; modules ask for the ratio, not the absolute rate, because the prefactor (area × density) cancels.",
      "A diatomic gas is heated so that vibrational modes activate, f rising 5 → 7. γ falls from 7/5 = 1.40 to 9/7 ≈ 1.29, and its adiabatic P–V curve slope (∝ γP) flattens. The qualitative prediction — hotter gas behaves *less* stiffly adiabatically per degree of freedom added — is a favourite conceptual check."
    ], bullets: ["All kinetic speeds ∝ √(T/M); only their numerical prefactors differ.", "Equipartition: ½RT per mole per translational/rotational quadratic mode (½RT per dof)."] }
  ], ["'γ is a gas constant' — γ depends on temperature through active degrees of freedom.", "'Mean free path grows with pressure' — λ ∝ 1/n ∝ 1/P; denser gas, shorter flights."],
  [["Speed scales & γ", "v_{rms}:v_{avg}:v_{mp}=\\sqrt{3}:\\sqrt{8/\\pi}:\\sqrt{2},\\qquad \\gamma=1+2/f"]]);

  add("oscillations-waves", [
    { h: "Depth layer I — energy exchange, resonance, Doppler systematics", body: [
      "Modules treat SHM as an *energy-exchange* system first and a formula second: at mean position KE max = ½mω²A², at extremes PE max is the same; at displacement x, KE = ½mω²(A² − x²). Resonance (amplitude peak when driving frequency matches natural frequency, phase lag 90°) and *damped* decay complete the picture. Waves add: intensity ∝ A², standing waves from superposition (nodes at λ/4 spacing for organ pipes; closed pipe only odd harmonics, open pipe all harmonics), and the Doppler systematics — source motion vs observer motion are *not* symmetric because the medium defines a preferred frame for sound (unlike light). Beats: beat frequency = |f₁ − f₂|."
    ], bullets: [
      "Closed pipe: only odd harmonics (λ/4 fundamental); open pipe: all harmonics (λ/2).",
      "Intensity quadruples when amplitude doubles (I ∝ A²).",
      "Doppler for sound with moving source: wavelength actually changes; moving observer: frequency changes.",
      "At resonance, velocity is in phase with driving force — maximum power transfer."
    ], formula: "KE=\\tfrac12 m\\omega^{2}(A^{2}-x^{2}),\\qquad f_{beat}=|f_{1}-f_{2}|,\\qquad I\\propto A^{2}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A harmonic oscillator (m = 0.5 kg, ω = 10 rad/s, A = 0.2 m) passes x = 0.1 m. Speed: v = ω√(A² − x²) = 10√(0.04 − 0.01) = 10(0.173) = 1.73 m/s. KE = ½(0.5)(1.73)² = 0.75 J; total E = ½mω²A² = ½(0.5)(100)(0.04) = 1.0 J; PE = 0.25 J ✓ (partition checks itself). Modules set exactly this triple to catch students who compute KE from v and PE from a wrong total.",
      "A closed organ pipe of length L = 0.5 m: fundamental f₁ = v/4L = 340/2 = 170 Hz, next resonance 3f₁ = 510 Hz (third harmonic). An open pipe of the same length has f₁ = v/2L = 340 Hz. Same tube length, factor-of-two different fundamental — the boundary condition (node vs antinode at the open end) is the entire difference."
    ], bullets: ["Energy partition at x: KE fraction = 1 − (x/A)².", "Boundary conditions decide harmonics: closed–closed and open–open give all n; closed–open gives odd n only."] }
  ], ["'At the extreme, acceleration is zero' — a = −ω²x is maximum at extremes; v is zero there.", "'Doppler shift is symmetric for source/observer motion' — for sound in a medium it is not."],
  [["SHM energy & pipe harmonics", "E=\\tfrac12 m\\omega^{2}A^{2},\\qquad f_{\\text{closed}}=(2n-1)\\frac{v}{4L},\\ f_{\\text{open}}=n\\frac{v}{2L}"]]);

  add("electrostatics", [
    { h: "Depth layer I — flux, conductors, capacitor combinations", body: [
      "The 97-page module treatment builds three habits. (1) *Flux before field*: Gauss's law ∮E·dA = q_enc/ε₀ solves E for spheres, cylinders, planes by symmetry choice — and the *conductor* corollaries (E = 0 inside material, σ = ε₀E just outside, charge resides on surfaces). (2) *Potential energy systems*: work to assemble charges pairwise (U = Σ kqᵢqⱼ/rᵢⱼ), and the field–potential relation E = −dV/dr read off V–r graphs (slope = −E). (3) *Capacitor networks*: series (1/C adds, charge common) vs parallel (C adds, voltage common), dielectrics (C multiplies by K with battery connected vs isolated — charge or voltage held constant decides whether energy doubles or halves), and energy ½CV² stored per capacitor."
    ], bullets: [
      "Gauss: choose the surface first (sphere/cylinder/plane by symmetry), then compute flux.",
      "Inside a conductor in electrostatic equilibrium E = 0; field lines meet the surface ⟂.",
      "Dielectric inserted, battery connected: V const, Q and U rise ×K. Isolated: Q const, V falls ÷K, U falls.",
      "Series capacitors share charge; parallel share voltage — opposite of resistors."
    ], formula: "\\oint \\vec{E}\\cdot d\\vec{A}=\\frac{q_{enc}}{\\varepsilon_{0}},\\qquad U=\\tfrac12 CV^{2},\\qquad E=-\\frac{dV}{dr}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Two capacitors 2 μF and 3 μF in series across 10 V: C_eq = 6/5 = 1.2 μF, common charge Q = 12 μC. Voltages split inversely with C: V₂ = Q/2μF = 6 V, V₃ = Q/3μF = 4 V (smaller capacitor takes the larger share — the opposite of resistor intuition and a perennial trap). Energies: ½(2μ)(36) = 36 μJ and ½(3μ)(16) = 24 μJ; sum 60 μJ = ½C_eqV² = ½(1.2μ)(100) ✓.",
      "A dielectric slab (K = 3) is inserted into an *isolated* charged capacitor. Q const ⇒ V → V/3, U = Q²/2C → U/3. The missing energy goes to mechanical work pulling the slab in — the slab is sucked in spontaneously, which is why dielectrics are drawn into partially filled capacitors. Connect the battery instead and U triples while the battery does the extra work. The held-constant quantity decides everything."
    ], bullets: ["Series C: charge common, voltage divides inversely with C.", "Dielectric + isolated: U falls by K; + battery: U rises by K."] }
  ], ["'Capacitors in series add like resistors' — capacitances in series reciprocate; charges share, voltages don't.", "'E inside a charged conductor is σ/ε₀' — inside the material E = 0; σ/ε₀ is just outside the surface."],
  [["Gauss law & capacitor rules", "\\oint\\vec{E}\\cdot d\\vec{A}=q_{enc}/\\varepsilon_{0},\\qquad \\frac{1}{C_{s}}=\\sum\\frac{1}{C_{i}},\\quad C_{p}=\\sum C_{i}"]]);

  add("current-electricity", [
    { h: "Depth layer I — Kirchhoff systems, drift, measurements", body: [
      "Modules drill current as *charge bookkeeping in a network*. (1) *Kirchhoff's laws as linear equations*: junction rule (ΣI = 0) then loop rule around each independent loop — sign conventions consistent per loop, battery emf sign by traversal direction. Wheatstone bridge balance (P/Q = R/S) and metre-bridge nulls are its applications. (2) *Drift model*: I = neAv_d with v_d ≈ mm/s — slow drift, fast signal (field propagates at ~c); resistivity ρ = m/(ne²τ) ties microscopic scattering time to macroscopic resistance. (3) *Internal resistance*: terminal voltage V = E − Ir under load; maximum power transfer when R_ext = r (efficiency then only 50 % — a designed follow-up trap). Potentiometer measures emf/PD without drawing current, hence no internal-resistance drop."
    ], bullets: [
      "Loop rule: traverse consistently; +E going − to + inside source, −Ir drop in traversal direction of current.",
      "Drift velocity is tiny; it is not the speed of the electric signal.",
      "V_terminal = E − Ir (discharging); rises to E on open circuit.",
      "Max power at R = r but max *efficiency* as R → ∞ — different optima."
    ], formula: "I=neAv_{d},\\qquad V=E-Ir,\\qquad P_{max}\\ \\text{at}\\ R_{ext}=r" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A cell of emf 6 V, internal resistance 1 Ω drives a 5 Ω load. I = 6/6 = 1 A; terminal voltage = 5 V; power in load = 5 W; power wasted inside = I²r = 1 W; efficiency 5/6 ≈ 83 %. Maximum-power load is R = r = 1 Ω: I = 3 A, P = 9 W delivered but efficiency 50 % (9 W wasted internally too). Modules ask both numbers because students conflate 'maximum power' with 'best design'.",
      "Drift speed scale: I = 1 A in a copper wire of area 1 mm², n ≈ 8.5×10²⁸ m⁻³. v_d = I/(neA) = 1/(8.5×10²⁸ × 1.6×10⁻¹⁹ × 10⁻⁶) ≈ 7.4×10⁻⁵ m/s ≈ 0.07 mm/s. Electrons crawl; the light switches on instantly because the *field* rearranges at near light speed. That two-speed picture resolves the usual confusion question."
    ], bullets: ["Always separate P_delivered, P_wasted = I²r, and efficiency = R/(R+r).", "v_d ∝ I/A: thinner wire carrying same current ⇒ faster drift, more heating per length."] }
  ], ["'Maximum power means maximum efficiency' — at R = r efficiency is exactly 50 %.", "'Electrons race through the wire at signal speed' — drift is ~10⁻⁴ m/s; the field signal is what is fast."],
  [["Kirchhoff & internal resistance", "\\sum I=0,\\ \\sum V=0,\\qquad V_{t}=E-Ir,\\qquad I=neAv_{d}"]]);

  add("magnetic-effects", [
    { h: "Depth layer I — Lorentz force geometry & instruments", body: [
      "Modules build magnetism as *geometry with a cross product*. (1) *Biot–Savart patterns*: straight wire B = μ₀I/2πa, centre of loop B = μ₀NI/2R, axis of loop B ∝ R²/(R²+x²)^{3/2}; superposition by symmetry (hole/arc segments via fractions of full-loop values). Ampere's law mirrors Gauss for solenoids/toroids. (2) *Lorentz force cases*: F = qv×B — no work done (speed constant), circular radius r = mv/(qB), helix pitch for velocity angled to B; cyclotron frequency independent of speed (non-relativistic). (3) *Instruments*: galvanometer conversion (shunt for ammeter in parallel, multiplier for voltmeter in series, sensitivities), and the velocity selector (E = vB) and mass spectrometer (r ∝ m/q at fixed q, v)."
    ], bullets: [
      "Magnetic force never changes kinetic energy — direction only.",
      "r = mv/(qB) (⟂ motion); helix pitch = v_∥T with T = 2πm/(qB).",
      "Ammeter: low-R shunt in parallel. Voltmeter: high-R in series.",
      "Force between parallel wires: attractive for same-direction currents, F/L = μ₀I₁I₂/2πd."
    ], formula: "r=\\frac{mv}{qB},\\qquad B_{\\text{loop,centre}}=\\frac{\\mu_{0}NI}{2R},\\qquad T=\\frac{2\\pi m}{qB}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "An electron (v = 3×10⁶ m/s) enters B = 0.1 T perpendicularly. r = mv/(eB) = (9.1×10⁻³¹ × 3×10⁶)/(1.6×10⁻¹⁹ × 0.1) ≈ 1.7×10⁻⁴ m = 0.17 mm — microscopic circles, hence fine curved tracks in bubble chambers. Period T = 2πr/v ≈ 3.6×10⁻¹⁰ s, independent of v: double the speed, double the radius, same period._modules ask 'what stays constant?' and the answer (T, not r) surprises.",
      "A galvanometer (R_G = 100 Ω, full-scale 1 mA) becomes a 1 A ammeter: shunt S = I_G R_G/(I − I_G) ≈ (10⁻³ × 100)/0.999 ≈ 0.1 Ω. The shunt must carry 999/1000 of the current — parallel division, not series. As a 10 V voltmeter instead, series R = V/I_G − R_G = 10⁴ × 10⁻³… = 10000 − 100 = 9900 Ω. Same meter, opposite circuit topology."
    ], bullets: ["Cyclotron T independent of v (non-relativistic): radius grows, period fixed.", "Shunt ∥ for ammeter (low R), multiplier in series for voltmeter (high R)."] }
  ], ["'Magnetic force speeds charges up' — F ⟂ v always, so KE is invariant (static B).", "'Ammeter in series with big resistance is fine' — ammeters are low-R parallel shunts by design."],
  [["Lorentz circle & instruments", "r=\\frac{mv}{qB},\\qquad T=\\frac{2\\pi m}{|q|B},\\qquad S=\\frac{I_{G}R_{G}}{I-I_{G}}"]]);

  add("electromagnetic-induction-ac", [
    { h: "Depth layer I — motional emf, L/R transients, resonance", body: [
      "Modules split induction into three drills. (1) *Motional emf vs transformer emf*: Bℓv for a moving rod (charges redistribute until E = vB) and −dΦ/dt for changing fields; Lenz's law is energy conservation in disguise — induced effects oppose the *change*, and the agent pushing the rod does the work that becomes I²R heat. Mutual/ self-inductance L with U = ½LI². (2) *RL/RC transients*: growth/decay with time constants τ_L = L/R, τ_C = RC; at t = τ the quantity reaches 63 % of its final swing (1 − 1/e). (3) *AC steady state*: impedances X_L = ωL (current lags V by 90°), X_C = 1/ωC (current leads), resonance ω₀ = 1/√(LC) where Z = R minimum and power factor = 1; average power = V_rms I_rms cosφ — reactive elements trade energy but do not consume it on average."
    ], bullets: [
      "Lenz = energy conservation: induced current's field opposes the flux *change*.",
      "Motional emf: ε = Bℓv only for the component ⟂ both v and ℓ.",
      "At series resonance: Z minimum (= R), I maximum, φ = 0.",
      "Average power uses rms values and cosφ; pure L or C alone consumes zero average power."
    ], formula: "\\varepsilon=-\\frac{d\\Phi}{dt},\\qquad \\omega_{0}=\\frac{1}{\\sqrt{LC}},\\qquad \\langle P\\rangle=V_{rms}I_{rms}\\cos\\phi,\\qquad \\tau_{L}=\\frac{L}{R}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A rod (ℓ = 0.5 m) slides at 2 m/s on rails in B = 0.4 T, circuit R = 4 Ω. ε = Bℓv = 0.4 J… = 0.4 V; I = 0.1 A. Magnetic braking force = BIℓ = 0.4 × 0.1 × 0.5 = 0.02 N, so the agent must push with 0.02 N at 2 m/s: mechanical power 0.04 W = electrical dissipation I²R = 0.04 W ✓. Modules always close this energy loop — if your numbers don't balance, the physics is wrong.",
      "Series RLC: R = 30 Ω, X_L = 60 Ω, X_C = 20 Ω across 220 V (rms). Z = √(30² + 40²) = 50 Ω, I = 4.4 A, cosφ = R/Z = 0.6 (inductive, current lags). Average power = 220 × 4.4 × 0.6 = 580.8 W = I²R = (4.4)²(30) ✓ — only R consumes, L and C merely exchange. At resonance X_L = X_C, Z = R, current peaks at V/R."
    ], bullets: ["Close the energy loop: mechanical input = I²R heat in motional-emf problems.", "Resonance: X_L = X_C; below ω₀ capacitive, above inductive."] }
  ], ["'Inductor consumes average power' — ⟨P⟩_L = 0 over a cycle; it stores and returns energy.", "'Lenz's law is a separate rule to memorise' — it is energy conservation applied to induction."],
  [["Resonance & average power", "\\omega_{0}=1/\\sqrt{LC},\\qquad Z=\\sqrt{R^{2}+(X_{L}-X_{C})^{2}},\\qquad \\langle P\\rangle=I_{rms}^{2}R"]]);

  add("electromagnetic-waves", [
    { h: "Depth layer I — spectrum literacy & wave energetics", body: [
      "Modules drill EM waves as *one family with a parameter table*: wavelength ranges and characteristic sources/applications per band (radio → microwave → IR → visible → UV → X-ray → gamma), with c = fλ unchanging in vacuum. Energy per photon E = hf ∝ 1/λ orders the spectra correctly — the most-tested ordering skill. Intensity I = (1/2)ε₀cE₀² (equivalently B₀ = E₀/c); Poynting vector **S** = **E**×**B**/μ₀ gives energy flux and radiation pressure p = I/c (×2 on perfect reflection). Displacement current (∂E/∂t term in Ampere–Maxwell) explains how waves self-propagate in vacuum with no charges present."
    ], bullets: [
      "E_γ = hf: gamma > X-ray > UV > visible … in energy; wavelength reverses.",
      "E₀/c = B₀ for every EM wave in vacuum.",
      "Radiation pressure: absorbed I/c, reflected 2I/c.",
      "Displacement current lets changing E sustain changing B in empty space."
    ], formula: "c=f\\lambda,\\qquad E_{\\gamma}=hf,\\qquad B_{0}=\\frac{E_{0}}{c},\\qquad I=\\tfrac12\\varepsilon_{0}cE_{0}^{2}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "An EM wave has E₀ = 100 V/m. B₀ = E₀/c = 3.3×10⁻⁷ T. Intensity I = ½ε₀cE₀² = ½(8.85×10⁻¹²)(3×10⁸)(10⁴) ≈ 13.3 W/m². On a perfectly reflecting 1 m² panel, force = 2IA/c = 2(13.3)/3×10⁸ ≈ 8.9×10⁻⁸ N — utterly feeble, which is why solar sails need huge areas and long times. The same arithmetic with sunlight (I ≈ 1360 W/m²) gives ~9 μN/m² absorbed.",
      "Spectrum-ordering drill in one line: increasing frequency — radio, microwave, infrared, visible, ultraviolet, X-rays, gamma rays. Photon energies span that order from ~10⁻⁹ eV (radio) to MeV (gamma): 15 orders of magnitude in a single formula E = hf with the same c. Modules test both directions of the ordering and the source/application pairing (radar–microwave, remote–IR, sterilisation–UV, imaging–X-ray)."
    ], bullets: ["State both orderings: λ up ⇒ f and E down.", "I from E₀ needs the ½ (time average of sin²)."] }
  ], ["'All EM waves travel at different speeds in vacuum' — c is universal in vacuum; media slow them via n.", "'B₀ = E₀' — units differ; B₀ = E₀/c in SI."],
  [["EM wave relations", "B_{0}=E_{0}/c,\\qquad I=\\tfrac12\\varepsilon_{0}cE_{0}^{2},\\qquad p_{rad}=I/c\\text{ (absorbed)}"]]);

  add("optics", [
    { h: "Depth layer I — sign conventions, instruments, wave-optics interference", body: [
      "The 95-page module treatment is organised around *one disciplined sign convention* (Cartesian: distances along incident light positive, heights above axis positive) applied without exception to mirrors, thin lenses, and combinations (image of image). Instruments follow: compound microscope and telescope magnifications as products of objective × eyepiece factors. Wave optics then rebuilds interference quantitatively: Young's double slit fringe width β = λD/d, single-slit diffraction minima at a sinθ = nλ with central maximum twice as wide, resolving power of telescopes ∝ 1/θ_min (θ_min = 1.22λ/a), and polarisation laws (Malus I = I₀cos²θ, Brewster tanθ_B = μ). Lens-maker's formula and TIR critical angle sin⁻¹(1/μ) bridge the two halves."
    ], bullets: [
      "Pick the Cartesian convention once; apply it to every element — including intermediate images.",
      "YDSE: fringe width β = λD/d — linear in λ and D, inverse in slit separation d.",
      "Single slit: first minimum at a sinθ = λ; central maximum width 2λD/a on screen.",
      "TIR needs denser→rarer and angle > critical angle sin⁻¹(1/μ)."
    ], formula: "\\frac{1}{f}=\\frac{1}{v}-\\frac{1}{u},\\qquad \\beta=\\frac{\\lambda D}{d},\\qquad \\sin\\theta_{c}=\\frac{1}{\\mu},\\qquad I=I_{0}\\cos^{2}\\theta" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Silvered plano-convex lens: light refracts through the lens, reflects off the silvered plane surface, refracts again — effective power doubles the lens part plus mirror part. With lensmaker power P_lens = (μ−1)(1/R) for plano-convex (R = 20 cm, μ = 1.5): P_lens = 0.5/0.2 = 2.5 D… effective focal length: 1/F_eff = 2(1/f_lens) + 1/f_mirror(plane ⇒ ∞) = 2/f_lens. f_lens = R/(μ−1) = 40 cm ⇒ F_eff = 20 cm. Modules set silvered-lens and liquid-lens variants back-to-back because the *structure* (count traversals and reflections) is the skill, not any single formula.",
      "YDSE with λ = 600 nm, d = 0.5 mm, D = 1 m: β = λD/d = 6×10⁻⁷ × 1/5×10⁻⁴ = 1.2×10⁻³ m = 1.2 mm. If a glass slab (μ = 1.5, thickness t = 10 μm) covers one slit, the pattern shifts by Δ = (μ−1)t/β fringes = (0.5 × 10⁻⁵)/(1.2×10⁻³) ≈ 0.004 — negligible; with t = 1 mm it would be ≈ 0.42 fringe. Shift in *fringes* = (μ−1)t/λ is the invariant form modules prefer."
    ], bullets: ["Silvered/combination optics: trace the ray path element by element, powers add per traversal.", "Fringe shift from a slab: ΔN = (μ−1)t/λ — independent of D and d."] }
  ], ["'Real image always forms on a screen side by sign alone' — sign conventions must be applied consistently; mixing conventions is the #1 error source.", "'Central diffraction maximum has same width as secondary maxima' — it is twice as wide."],
  [["Lens formula & YDSE", "\\frac{1}{v}-\\frac{1}{u}=\\frac{1}{f}\\ \\text{(Cartesian)},\\qquad \\beta=\\frac{\\lambda D}{d},\\qquad \\Delta N=\\frac{(\\mu-1)t}{\\lambda}"]]);

  add("dual-nature", [
    { h: "Depth layer I — Einstein equation as energy ledger & matter waves", body: [
      "Modules treat the photoelectric effect as strict energy accounting: hf = φ₀ + K_max. Consequences drilled until automatic: threshold frequency f₀ = φ₀/h, stopping potential eV₀ = K_max, linear V₀–f graph with slope h/e (4.14×10⁻¹⁵ V·s) independent of the metal — only the intercept (φ₀/e) changes. Intensity changes the *number* of photons (hence current), never K_max; frequency changes energy per photon. De Broglie λ = h/(mv) then connects: accelerated electron λ(Å) ≈ 12.27/√V(volts) — the Davisson–Germer bridge to diffraction. Photon momentum p = h/λ = E/c feeds radiation-pressure and Compton-style questions at Main level qualitatively."
    ], bullets: [
      "K_max depends on f only; saturation current depends on intensity only.",
      "V₀ vs f graph: slope h/e universal, intercept −φ₀/e metal-specific.",
      "λ_electron(Å) = 12.27/√V for electrons accelerated through V volts.",
      "Below threshold frequency: zero emission at any intensity, any exposure time."
    ], formula: "hf=\\phi_{0}+K_{max},\\qquad eV_{0}=K_{max},\\qquad \\lambda=\\frac{h}{mv},\\qquad \\lambda_{e}(\\text{Å})\\approx\\frac{12.27}{\\sqrt{V}}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Light of λ = 300 nm (E = 1240/300 ≈ 4.13 eV) falls on a metal of work function 2.3 eV. K_max = 4.13 − 2.3 = 1.83 eV ⇒ stopping potential 1.83 V regardless of how bright the source is. Double the intensity: same stopping potential, twice the saturation current. Halve the wavelength to 150 nm: E = 8.27 eV, K_max = 5.97 eV, V₀ = 5.97 V. Every variant is the same ledger with one entry changed — modules rotate exactly these knobs.",
      "Electron accelerated through 100 V: λ = 12.27/√100 = 1.227 Å — comparable to X-ray wavelengths and lattice spacings, which is *why* electron diffraction works. A 100 eV photon has λ = 1240/100 = 12.4 Å, ten times larger: at equal energy, the electron's de Broglie wavelength is shorter because its momentum √(2mE) exceeds the photon's E/c. Modules ask for this comparison explicitly."
    ], bullets: ["Ledger first: convert λ→eV with 1240/λ(nm), subtract φ₀, done.", "Intensity knob → current; frequency knob → K_max and V₀."] }
  ], ["'Brighter light ejects faster electrons' — brightness changes count, not per-electron energy.", "'Work function depends on intensity/material of light' — φ₀ is a property of the metal surface only."],
  [["Photoelectric ledger", "K_{max}=hf-\\phi_{0},\\qquad V_{0}\\text{-}f\\text{ slope}=h/e,\\qquad \\lambda_{e}\\approx 12.27/\\sqrt{V}\\ \\text{Å}"]]);

  add("atoms-nuclei", [
    { h: "Depth layer I — Bohr energetics & decay-law algebra", body: [
      "Modules drill atoms/nuclei as two ledgers. *Bohr ledger*: E_n = −13.6 Z²/n² eV, r_n ∝ n²/Z, spectra from ΔE = hf with series limits (Lyman, Balmer, Paschen…), and the ground-state total energy signs (bound ⇒ negative). Ionisation energy = 13.6 Z² eV from ground state. *Nuclear ledger*: decay law N = N₀e^(−λt), half-life T½ = ln2/λ, mean life 1/λ = T½/ln2 (mean > half-life by 1/ln2 ≈ 1.44 — a favourite ratio trap); activity A = λN; mass defect Δm and binding energy BE = Δm c², BE/A peaking near iron (⁵⁶Fe) — fission of heavy nuclei and fusion of light ones both climb toward that peak. Q-values from atomic mass tables decide spontaneity."
    ], bullets: [
      "E_n ∝ −Z²/n², r_n ∝ n²/Z — same n in both, opposite trends.",
      "Mean life τ = 1/λ = T½/0.693 ≈ 1.44 T½.",
      "Activity A = λN falls exponentially; after n half-lives N = N₀/2ⁿ.",
      "BE/A maximum near A ≈ 56: stars fuse up to iron, then cannot gain energy by fusion."
    ], formula: "E_{n}=-13.6\\frac{Z^{2}}{n^{2}}\\text{ eV},\\qquad T_{1/2}=\\frac{\\ln 2}{\\lambda},\\qquad \\tau=\\frac{1}{\\lambda},\\qquad BE=\\Delta m\\,c^{2}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Hydrogen Balmer series limit (n₂ = ∞ ← n₁ = 2): ΔE = 13.6(1/4 − 0) = 3.40 eV ⇒ λ_min = 1240/3.40 ≈ 365 nm (near-UV edge of Balmer). First Balmer line (3→2): ΔE = 13.6(1/4 − 1/9) = 13.6 × 0.139 ≈ 1.89 eV ⇒ λ = 656 nm (red Hα) ✓. Ionising He⁺ (Z = 2) from ground needs 13.6 × 4 = 54.4 eV — the Z² scaling is the fastest mark in the chapter.",
      "A sample starts with N₀ nuclei, T½ = 5 days. After 15 days (3 half-lives) N = N₀/8 remains. Mean life τ = 5/0.693 ≈ 7.21 days. If activity now is 800 Bq, λ = 0.693/(5 × 86400) ≈ 1.6×10⁻⁶ s⁻¹, so N ≈ 800/1.6×10⁻⁶ = 5×10⁸ nuclei — activity questions are one division once λ is in SI."
    ], bullets: ["Series limit uses n₂ = ∞; first line uses n₂ = n₁ + 1.", "Convert half-life to seconds before computing λ or A."] }
  ], ["'Mean life equals half-life' — τ = T½/ln2 ≈ 1.44 T½.", "'BE total peaks at iron' — BE/*A* peaks near iron; total BE keeps growing with A."],
  [["Bohr & decay algebra", "E_{n}=-13.6Z^{2}/n^{2},\\qquad N=N_{0}e^{-\\lambda t},\\qquad A=\\lambda N"]]);

  add("electronic-devices", [
    { h: "Depth layer I — junction physics to logic gates", body: [
      "Modules chain device → circuit → logic. *Junction*: forward bias lowers the barrier (current exponential in V), reverse bias widens depletion (tiny saturation current until breakdown — Zener/avalanche, distinguished by doping and temperature sign). *Diode circuits*: ideal-diode replacement (short when forward, open when reverse) then Kirchhoff on the surviving topology; half/full-wave rectifiers with ripple frequency doubling. *Transistor as amplifier/switch*: common-emitter current gain β = ΔI_C/ΔI_B, input/output characteristics, and cutoff vs saturation for digital use. *Gates*: truth tables built from switch analogies; NAND/NOR are universal (any function from NANDs alone), and De Morgan conversions (NOT-AND = OR of NOTs) are drilled as rewrites."
    ], bullets: [
      "Ideal diode method: assume state → solve → verify current/voltage sign consistent.",
      "Full-wave rectifier ripple freq = 2× supply; half-wave = 1×.",
      "β = ΔI_C/ΔI_B ≫ 1; I_E = I_B + I_C — base is the thin control layer.",
      "NAND alone (inputs tied = NOT) builds all logic: universality."
    ], formula: "\\beta=\\frac{\\Delta I_{C}}{\\Delta I_{B}},\\qquad I_{E}=I_{B}+I_{C},\\qquad \\overline{A\\cdot B}=\\bar{A}+\\bar{B}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A silicon diode (assume 0.7 V drop when on) in series with 1 kΩ across 5 V: I = (5 − 0.7)/1000 = 4.3 mA. Reverse the supply to −5 V: diode off, I = 0 — the assumed-state check (forward current would be negative) confirms 'off'. With an ideal (0 V) diode model the same numbers read 5 mA / 0 A; modules state the model or expect the 0.7 V convention for silicon — read the question stem.",
      "Build NOT from NAND: tie both inputs together: Y = ¬(A·A) = ¬A ✓. Build OR from NAND: OR = NOT(¬A · ¬B) — NAND of two NAND-NOTs (3 NAND gates total… two input NOTs + one NAND = 3, or De Morgan directly). Universality questions ask for gate counts; the tie-inputs trick is the standard saving."
    ], bullets: ["State the diode model used (ideal vs 0.7 V Si / 0.3 V Ge) before computing.", "NAND/NOR universality: NOT by tying inputs, AND/OR via De Morgan."] }
  ], ["'Diode resistance is constant' — dynamic resistance r_d = 26mV/I varies with operating point; static V/I is a different quantity.", "'Transistor amplifies voltage directly' — it amplifies power/current; voltage gain comes from the load resistor."],
  [["Diode & transistor basics", "\\beta=\\frac{\\Delta I_{C}}{\\Delta I_{B}},\\qquad r_{d}=\\frac{26\\text{ mV}}{I}\\text{ (at room T)}"]]);

  add("experimental-skills", [
    { h: "Depth layer I — instruments, graphs, and honest uncertainty", body: [
      "Modules convert this unit into bench skills tested as MCQs: vernier least count (1 MSD − 1 VSD) and screw-gauge pitch/least count; zero-error corrections with sign; significant figures in multiplication (limited by the least precise factor) vs addition (limited by decimal places); *graphical analysis* — slope from best-fit straight line, intercept meaning, and plotting on chosen scales to linearise (T² vs L for a pendulum ⇒ g from slope 4π²/g); and error minimisation by method choice (null methods, multiple readings, measuring swings instead of single periods, timing 20 oscillations). Combination formulas for effective resistance/capacitance of instruments and range extension (shunt/multiplier) also appear here."
    ], bullets: [
      "Multiplication/division: sig figs = least precise factor. Addition/subtraction: decimal places rule.",
      "Linearise before graphing: T²–L slope = 4π²/g; y–x² style plots expose constants as slopes.",
      "Time N oscillations and divide: relative error falls by N.",
      "Null/balance methods (metre bridge, potentiometer) eliminate meter calibration error."
    ], formula: "\\text{LC}_{vernier}=1\\text{ MSD}-1\\text{ VSD},\\qquad T^{2}=\\frac{4\\pi^{2}}{g}L\\ \\Rightarrow\\ g=\\frac{4\\pi^{2}}{\\text{slope}}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "A vernier has 50 divisions coinciding with 49 main-scale divisions of 1 mm. 1 VSD = 49/50 mm, LC = 1 − 0.98 = 0.02 mm. A screw gauge with pitch 0.5 mm and 50 circular divisions: LC = 0.5/50 = 0.01 mm. If the screw gauge reads +0.03 mm zero error (r-reading when jaws closed), every measurement is corrected by subtracting 0.03 mm — sign discipline is the entire question family.",
      "Pendulum data plotted as T² vs L gives a straight line through the origin with slope 2.6 s²/m. g = 4π²/slope = 39.48/2.6 ≈ 15.2… that would be wrong units-wise if slope were per cm; with slope in s²/m: g = 39.48/2.6 ≈ 15.2 m/s² signals a data/scale error — the sanity check modules train: a correct experiment must land near 9.8. (With slope 4.03 s²/m, g = 9.8 m/s² ✓.) Plotting T² (not T) is what makes the slope readable at all."
    ], bullets: ["Always sanity-check the final constant (g ≈ 9.8) before trusting a graph slope.", "Zero error: subtract signed zero error from every reading."] }
  ], ["'More decimal places = more significant figures' — trailing zeros after a decimal count; leading zeros never do.", "'Averaging removes systematic error' — averaging reduces random error only; zero error must be corrected, not averaged."],
  [["Least counts & linearised graphs", "\\text{LC}=\\frac{\\text{pitch}}{N_{\\text{div}}},\\qquad g=\\frac{4\\pi^{2}}{\\text{slope of }T^{2}\\text{-}L}"]]);

  add("thermodynamics", [
    { h: "Depth layer I — process algebra & the P–V grammar", body: [
      "Modules drill thermodynamics as a *sign-and-cycle* discipline. (1) *Process algebra*: for an ideal gas ΔU depends only on endpoints (nCvΔT); work is the P–V area, signed by direction; Q = ΔU + W distributes differently per process — isothermal (ΔU = 0), adiabatic (Q = 0, PV^γ = const), isobaric/isochoric (one term vanishes). (2) *Cycle grammar*: efficiency η = W_net/Q_in; Carnot η = 1 − T₂/T₁ caps every engine between those reservoirs. Reversed (refrigerator) COP = Q₂/W, heat pump COP = Q₁/W — swapping them is the standard trap. (3) *Second law as impossibility statements*: Kelvin–Planck (no net work from a single reservoir) and Clausius (no unaided cold→hot heat flow) are equivalent; ΔS_universe ≥ 0 decides irreversibility."
    ], bullets: [
      "ΔU is a state function; Q and W are path functions — draw the path (P–V diagram) before computing anything.",
      "Adiabatic ≠ isothermal: PV^γ const vs PV const; the adiabat is γ× steeper on P–V.",
      "COP_refrigerator = T_cold/(T_hot − T_cold); COP_heatpump = COP_ref + 1.",
      "Free expansion into vacuum: W = 0, Q = 0 (insulated) ⇒ ΔT = 0 for ideal gas despite volume doubling."
    ], formula: "\\eta_{Carnot}=1-\\frac{T_{2}}{T_{1}},\\qquad COP_{R}=\\frac{T_{2}}{T_{1}-T_{2}},\\qquad PV^{\\gamma}=\\text{const (adiabatic)}" },
    { h: "Depth layer II — worked level-2 example & cycle reading", body: [
      "One mole of ideal gas (Cv = 3R/2) expands adiabatically from 300 K to 200 K. ΔU = nCvΔT = (3/2)R(−100) = −150R ≈ −1247 J. Adiabatic ⇒ Q = 0 ⇒ W_by = −ΔU ≈ +1247 J: the gas does work by cooling itself. Students who write W = 0 for 'adiabatic' confuse it with free expansion; modules pair the two back-to-back precisely to separate them.",
      "Carnot engine between 600 K and 300 K: η = 0.5. Absorbing 1000 J from the hot reservoir gives W = 500 J, Q_rejected = 500 J. Run backwards as a refrigerator with 500 J input: Q₂ extracted = COP_R × W = [300/(600−300)] × 500 = 500 J. Read every cycle problem in this order: reservoirs → η or COP → energy ledger Q₁ = W + Q₂. For non-Carnot cycles (triangles, rectangles on P–V), W_net is the enclosed area and Q_in is the sum of positive heat legs only."
    ], bullets: ["Adiabatic expansion cools; adiabatic compression heats — work trades against internal energy.", "Carnot formulas need Kelvin; Celsius ratios are meaningless.", "W_net of any cycle = enclosed P–V area (clockwise positive for engines)."] }
  ], ["'Adiabatic means no work' — adiabatic means no heat; work is exactly what changes U.", "'ΔU = 0 for any isothermal process of any substance' — the ΔU = nCvΔT form is ideal-gas specific."],
  [["First law per process", "\\Delta U=nC_{V}\\Delta T,\\qquad Q=\\Delta U+W,\\qquad \\eta_{Carnot}=1-T_{2}/T_{1}"]]);

  g.JEE_PHYSICS_ENRICHED = true;
})(typeof window !== "undefined" ? window : globalThis);
