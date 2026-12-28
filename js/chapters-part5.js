/* JEE NOTES — deep chapters batch 3 (Physics A). Extends JEE_CHAPTERS. Original notes. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});

  C["properties-of-solids-liquids"] = {
    intro: "Solids resist shape change elastically, fluids transmit pressure and flow — and a thin surface skin makes drops round and water climb tubes. This wide unit is really four mini-chapters: elasticity, fluid statics/dynamics, surface tension, and heat.",
    formulas: [
      ["Young's modulus & Stokes terminal velocity", "Y=\\frac{F/A}{\\Delta L/L},\\qquad v_t=\\frac{2r^{2}(\\rho-\\sigma)g}{9\\eta}"],
      ["Bernoulli (streamline, incompressible)", "p+\\tfrac12\\rho v^{2}+\\rho gy=\\text{constant}"],
      ["Capillary rise", "h=\\frac{2T\\cos\\theta}{r\\rho g}"],
      ["Excess pressure", "\\Delta p=\\frac{2T}{R}\\ \\text{(drop)},\\qquad \\frac{4T}{R}\\ \\text{(soap bubble)}"]
    ],
    sections: [
      { h: "1. Elasticity: stress, strain, moduli", body: [
        "Stress (restoring force/area, N/m²) versus strain (fractional deformation, dimensionless): in the Hookean region stress ∝ strain. Young's modulus Y (extension), bulk modulus B (volume change under pressure), rigidity modulus G (shape shear) each quantify stiffness for a deformation mode. Strain energy is stored elastically and recovered on unloading within the elastic limit; beyond yield, deformation becomes permanent (plastic)."
      ], formula: "Y=\\frac{\\text{stress}}{\\text{longitudinal strain}}=\\frac{FL}{A\\,\\Delta L}" },
      { h: "2. Fluid pressure, Pascal, viscosity, Bernoulli", body: [
        "Hydrostatic pressure rises with depth: p = p₀ + ρgh. Pascal's law — pressure applied to an enclosed fluid transmits undiminished — powers hydraulic lifts (force multiplied by area ratio, distance divided correspondingly). Viscosity (internal friction η) drags flow; a small sphere falls at Stokes terminal velocity balancing weight, buoyancy and 6πηrv. Laminar (streamline) flow preserves Bernoulli's constant along a streamline: faster flow means lower pressure — the aerofoil/venturimeter principle. Turbulence breaks the smooth-streamline assumption."
      ], bullets: [
        "Hydraulics multiply force, never energy: work in = work out (ideal).",
        "Terminal velocity ∝ r²: doubling drop radius quadruples fall speed.",
        "Bernoulli needs steady, incompressible, inviscid flow along a streamline — check assumptions before applying."
      ]},
      { h: "3. Surface tension and capillarity", body: [
        "Surface tension T (force per length, equivalently surface energy per area) makes liquid surfaces contract. Angle of contact reflects adhesion vs cohesion: water on clean glass θ ≈ 0° (climbs), mercury on glass θ ≈ 140° (depresses). Excess pressure inside a curved surface scales as T/R (drop, one surface) or 2T/R per… soap bubble has two surfaces ⇒ 4T/R. Capillary rise h = 2Tcosθ/(rρg): narrower tube, higher rise; detergents lower T and wetting improves spreading."
      ], formula: "\\Delta p=\\frac{2T}{R}\\text{ (drop)},\ \\frac{4T}{R}\\text{ (bubble)},\qquad h=\\frac{2T\\cos\\theta}{r\\rho g}" },
      { h: "4. Heat: expansion, calorimetry, transfer", body: [
        "Thermal expansion: ΔL = αLΔT (linear α; area/volume coefficients ≈ 2α, 3α). Calorimetry via mixtures: heat lost = heat gained (no losses, insulated) with Q = msΔT and latent heats Q = mL at phase change (temperature constant while state changes). Heat transfers by conduction (solids, Fourier law ∝ area·ΔT/thickness), convection (fluid motion) and radiation (Stefan–Boltzmann P ∝ T⁴, Wien peak shifts with T). Good absorbers are good emitters (Kirchhoff's law idea)."
      ]},
      { h: "5. Worked example — capillary and drop pressure", body: [
        "Water (T = 0.07 N/m, θ ≈ 0°, ρ = 1000 kg/m³) in a tube of radius 0.1 mm: h = 2(0.07)(1)/(10⁻⁴ × 1000 × 10) = 0.14/1 = 0.14 m = 14 cm. Halving the radius doubles the rise. A water drop of radius 1 mm has excess pressure 2T/R = 2(0.07)/0.001 = 140 Pa — small but decisive at droplet scales, which is why small drops evaporate faster (higher internal pressure raises equilibrium vapour pressure)."
      ]}
    ],
    misconceptions: [
      "'Surface tension and surface energy are different quantities' — numerically equal (N/m = J/m²); same T, two readings.",
      "'Bernoulli applies in turbulent/viscous pipes' — it assumes inviscid streamline flow; real pressure drops include viscous losses.",
      "'Pressure in a liquid depends on container shape' — hydrostatic paradox: p = ρgh depends on depth only, not vessel shape."
    ],
    summary: ["Moduli = stress/strain per deformation mode; Hooke region only.", "Pascal → hydraulics; Stokes v_t ∝ r²/η; Bernoulli trades p for v² along streamlines.", "Excess pressure ∝ T/R; capillarity ∝ T/(rρg).", "Q = msΔT, phase changes mL; conduction/convection/radiation mechanisms distinct."]
  };

  C["thermodynamics"] = {
    intro: "Physics thermodynamics tracks energy as heat and work between gas states drawn on P–V diagrams. The first law is bookkeeping; the second law is the arrow of time for heat engines. Sign conventions are half this chapter.",
    formulas: [
      ["First law (physics convention)", "\\Delta Q=\\Delta U+\\Delta W_{by}"],
      ["Isothermal work", "W=nRT\\ln\\frac{V_2}{V_1}"],
      ["Adiabatic relations", "PV^{\\gamma}=\\text{const},\\qquad W=\\frac{P_1V_1-P_2V_2}{\\gamma-1}"],
      ["Carnot efficiency (ideal reversible engine)", "\\eta=1-\\frac{T_2}{T_1}"]
    ],
    sections: [
      { h: "1. Zeroth law, temperature, and state variables", body: [
        "If A is in thermal equilibrium with B and B with C, then A is with C (zeroth law) — this transitivity is what makes temperature a well-defined state variable and thermometers possible. For a fixed amount of gas, (P, V, T) are state variables linked by the equation of state; heat Q and work W are path functions (process quantities), while internal energy U is a state function of T only (ideal gas)."
      ]},
      { h: "2. First law and sign discipline", body: [
        "First law (physics convention): ΔQ = ΔU + ΔW, where ΔW is work done <b>by</b> the system (W = ∫P dV, positive in expansion, area under the P–V curve). Heat absorbed is positive. Chemistry texts use the opposite work sign — in this chapter, always ΔQ = ΔU + ΔW_by. Cyclic processes return ΔU = 0, so net heat in equals net work out (loop area)."
      ], formula: "\\Delta Q=\\Delta U+\\Delta W,\\qquad W=\\int P\\,dV" },
      { h: "3. Isothermal and adiabatic processes", body: [
        "Isothermal (ΔT = 0): ΔU = 0 for ideal gas, so all absorbed heat becomes work: W = nRT ln(V₂/V₁) (hyperbola PV = const on the diagram). Adiabatic (ΔQ = 0): PV^γ = const with γ = Cp/Cv > 1, steeper than isothermal; work comes entirely from ΔU: W_by = (P₁V₁ − P₂V₂)/(γ−1). Between the two, polytropic generalisations interpolate. Reading slope/area on P–V graphs identifies the process faster than algebra."
      ], bullets: [
        "Adiabatic compression heats the gas (diesel principle); adiabatic expansion cools it.",
        "Free expansion into vacuum: W = 0, Q = 0, ΔU = 0 — temperature unchanged for ideal gas despite volume doubling.",
        "Isotherms never cross; adiabats cross isotherms and are steeper by factor γ."
      ]},
      { h: "4. Second law: reversible, irreversible, engines", body: [
        "No process converts heat fully to work cyclically (Kelvin–Planck), and heat does not spontaneously flow cold→hot (Clausius). Reversible processes (quasi-static, no friction/dissipation) are the ideal limits; real processes are irreversible and universe entropy grows. A heat engine takes Q₁ from hot, dumps Q₂ to cold, outputs W = Q₁ − Q₂ with efficiency η = W/Q₁; the Carnot (reversible) engine maximises η = 1 − T₂/T₁ (absolute temperatures!) between the same reservoirs."
      ]},
      { h: "5. Worked example — adiabatic work", body: [
        "One mole of diatomic gas (γ = 1.4) compressed adiabatically from 2 L to 1 L at pressures 1 atm → (compute final pressure) P₂ = P₁(V₁/V₂)^γ = 1×2^1.4 ≈ 2.64 atm. Work done by the gas: W = (P₁V₁ − P₂V₂)/(γ−1) = (2 − 2.64) atm·L / 0.4 ≈ −0.64 × 101 J / 0.4 ≈ −162 J. Negative means work is done <b>on</b> the gas (adiabatic ⇒ ΔQ = 0), so ΔU = −W ≈ +162 J: internal energy and temperature rise. (Unit discipline: 1 atm·L ≈ 101 J — convert before computing.)"
      ]}
    ],
    misconceptions: [
      "'Q and W are stored in the gas' — they are transfers during a process; only U is stored (state function).",
      "'Adiabatic means temperature constant' — adiabatic means no heat exchange; temperature changes as work converts to/from U.",
      "'Carnot efficiency uses Celsius' — always Kelvin; η < 1 strictly for finite T₂."
    ],
    summary: ["Zeroth law legitimises temperature as a state variable.", "ΔQ = ΔU + ΔW_by (physics sign); W = P–V area.", "Isothermal: ΔU=0, W=nRT ln(V₂/V₁). Adiabatic: PV^γ const, W from ΔU.", "Second law caps engines: η_Carnot = 1 − T₂/T₁."]
  };

  C["kinetic-theory-of-gases"] = {
    intro: "Kinetic theory explains gas laws by molecular collisions: pressure is bombardment, temperature is average kinetic energy. From assumptions about invisible particles, it derives PV = nRT and predicts specific heats — a model-building masterclass.",
    formulas: [
      ["Pressure from motion", "P=\\tfrac13\\,nm\\overline{v^{2}}=\\frac13\\rho\\,\\overline{v^{2}}"],
      ["Temperature = average KE", "\\tfrac12 m\\overline{v^{2}}=\\tfrac32 k_BT,\\qquad K_{avg}=\\tfrac32 RT\\ \\text{per mol}"],
      ["RMS speed", "v_{rms}=\\sqrt{\\frac{3RT}{M}}=\\sqrt{\\frac{3k_BT}{m}}"],
      ["Mayer relation & γ", "C_P-C_V=R,\\qquad \\gamma=\\frac{C_P}{C_V}=1+\\frac{2}{f}"]
    ],
    sections: [
      { h: "1. Assumptions and the pressure derivation", body: [
        "Model: huge numbers of tiny elastic particles, negligible volume, no intermolecular forces except instantaneous collisions, random motion. Each wall collision transfers momentum 2mv_x; summing over molecules in a box gives P = ⅓nm⟨v²⟩. Comparing with the empirical PV = nRT yields ½m⟨v²⟩ = (3/2)k_BT: temperature <i>is</i> average translational kinetic energy (per molecule), so rms speed grows as √T and falls as √M — light gases move fast at the same temperature."
      ], formula: "PV=nRT,\\qquad \\tfrac12 m v_{rms}^{2}=\\tfrac32 k_BT" },
      { h: "2. Degrees of freedom and equipartition", body: [
        "Each quadratic degree of freedom (translation, rotation, vibration) carries average energy ½k_BT per molecule (½RT per mole) — the equipartition law. Monatomic gas: f = 3 (translation) ⇒ Cv = (3/2)R, γ = 5/3. Diatomic rigid rotor: f = 5 (3 trans + 2 rot) ⇒ Cv = (5/2)R, γ = 7/5. Vibrational modes add 2×½RT each (kinetic+potential) but are usually frozen at room temperature, which is why measured γ sits near rigid-rotor values."
      ], bullets: [
        "Internal energy U = (f/2)nRT for ideal gas with f active degrees.",
        "γ = 1 + 2/f: monoatomic 1.67, diatomic 1.40, polyatomic ≈1.33.",
        "Equipartition fails quantum-mechanically at low T (modes freeze out) — classical model limits."
      ]},
      { h: "3. Specific heats: Cp, Cv and Mayer", body: [
        "Cv is heat per mole per kelvin at constant volume (all heat → ΔU); Cp at constant pressure additionally pays expansion work against the atmosphere: at constant P, ΔH = ΔU + PΔV = ΔU + RT per mole, giving Mayer's relation Cp − Cv = R (per mole). Hence γ = Cp/Cv = 1 + R/Cv. For an ideal gas U depends only on T, so ΔU = nCvΔT in every process — the workhorse equation linking the thermodynamics chapter to this one."
      ], formula: "C_P-C_V=R,\\qquad \\Delta U=nC_V\\Delta T,\\qquad \\gamma=1+\\frac{2}{f}" },
      { h: "4. Mean free path and Avogadro's number (conceptual)", body: [
        "Molecules collide after travelling a mean free path λ ≈ 1/(√2 π d² n) (d = molecular diameter, n = number density): dense gases have short λ, high vacuum long λ. Avogadro's number N_A ≈ 6.022×10²³ is the mole-to-molecules bridge (Loschmidt's estimate made it measurable); combined with k_B = R/N_A it converts per-mole energies (RT) to per-molecule (k_BT) — the constant that kept appearing above."
      ]},
      { h: "5. Worked example — rms speeds compared", body: [
        "At 300 K, v_rms(O₂) = √(3×8.31×300/0.032) ≈ √(233 700) ≈ 483 m/s. H₂ (M = 0.002) is √16 = 4 times faster: ≈1930 m/s. Same temperature ⇒ same average KE per molecule ⇒ speed ∝ 1/√M. This is also why molecular speeds in a gas span a Maxwell distribution around v_rms — the rms is a statistic, not every molecule's speed."
      ]}
    ],
    misconceptions: [
      "'Temperature measures total kinetic energy of the gas' — per molecule average; doubling molecules at same T doubles total KE without changing T.",
      "'Cp = Cv for gases' — at constant pressure expansion work makes Cp larger by exactly R per mole.",
      "'All molecules move at v_rms' — speeds follow a distribution; v_rms is the root-mean-square summary."
    ],
    summary: ["P = ⅓nm⟨v²⟩ ⇒ ½m⟨v²⟩ = ³⁄₂k_BT and PV = nRT.", "Equipartition: ½RT per mole per degree; γ = 1 + 2/f.", "Cp − Cv = R; ΔU = nCvΔT always (ideal gas).", "v_rms = √(3RT/M); mean free path ∝ 1/(density × cross-section)."]
  };

  C["electrostatics"] = {
    intro: "Electrostatics is the physics of charge at rest: Coulomb forces, fields, flux through Gauss's law, potentials and capacitors. Two ideas organise everything — field (force per unit charge) and potential (energy per unit charge) — and capacitors store energy in the field itself.",
    formulas: [
      ["Coulomb & point-charge field", "F=\\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r^{2}},\\qquad E=\\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^{2}}"],
      ["Gauss's law", "\\oint\\vec{E}\\cdot d\\vec{A}=\\frac{Q_{enc}}{\\varepsilon_0}"],
      ["Parallel-plate capacitor", "C=\\frac{\\varepsilon_0 A}{d}\\ (\\times K\\text{ with dielectric}),\\qquad U=\\tfrac12 CV^{2}"],
      ["Dipole field & torque", "E_{axial}=\\frac{2kp}{r^{3}},\\ E_{eq}=\\frac{kp}{r^{3}},\\ \\tau=pE\\sin\\theta"]
    ],
    sections: [
      { h: "1. Charge, Coulomb's law, superposition", body: [
        "Charge is quantised (multiples of e = 1.6×10⁻¹⁹ C), conserved, and comes in two signs whose forces obey Coulomb's inverse-square law (k = 1/4πε₀ ≈ 9×10⁹ N·m²/C²). The field E at a point is force per unit test charge — a vector field existing independently of any test charge. Superposition: total field/force is the vector sum over all sources, the licence for integrating continuous distributions (rings, lines, sheets) piece by piece."
      ]},
      { h: "2. Dipole: field and torque", body: [
        "An electric dipole (charges ±q separated by 2a) has dipole moment p = 2aq directed from − to +. On its axis: E = 2kp/r³; on its perpendicular bisector (equator): E = kp/r³ opposite to p. In a uniform field it experiences torque τ = pE sinθ (aligning, no net force) and potential energy U = −pE cosθ — minimised aligned, maximised anti-aligned. Dipoles model water molecules and dielectric polarisation."
      ], formula: "\\vec{\\tau}=\\vec{p}\\times\\vec{E},\\qquad U=-\\vec{p}\\cdot\\vec{E}" },
      { h: "3. Gauss's law and the three standard fields", body: [
        "Electric flux Φ = ∫E·dA through a closed surface equals enclosed charge/ε₀ — independent of surface shape and outside charges. Choose a symmetric Gaussian surface: infinite line charge λ gives E = λ/(2πε₀r) (cylindrical surface); infinite sheet σ gives E = σ/(2ε₀) (pillbox, constant, direction flips across the sheet); spherical shell Q gives E = kQ/r² outside and <b>exactly zero</b> inside (spherical surface). Symmetry first, Gauss second, algebra last."
      ], bullets: [
        "Conducting sphere surface field = kQ/R²; inside a conductor in electrostatic equilibrium E = 0.",
        "Flux through a closed surface depends only on enclosed charge — surface shape is decoration.",
        "Field lines start on +, end on −, never cross, density ∝ |E|."
      ]},
      { h: "4. Potential, equipotentials, potential energy", body: [
        "Potential V (scalar, easier than vector E) satisfies E = −∇V and for a point charge V = kq/r (zero at ∞). Potential difference ΔV is work per unit charge by the field; equipotential surfaces are perpendicular to field lines, closely spaced where E is strong. Assembly energy of charge systems: U = kq₁q₂/r for a pair (signs included — like charges positive energy cost), summed pairwise for many. Dipole in field: U = −pE cosθ as above."
      ], formula: "V=\\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r},\\qquad U_{pair}=\\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1q_2}{r}" },
      { h: "5. Dielectrics and capacitors", body: [
        "In an insulator, the field polarises bound charges (dipoles align slightly), creating bound surface charge that weakens the internal field by factor K (dielectric constant): C = Kε₀A/d for a parallel plate fully filled. Capacitance C = Q/V depends only on geometry/material, not on Q or V. Series: reciprocals add (charge same on each); parallel: capacitances add (voltage same). Stored energy U = ½CV² = ½QV = Q²/2C lives in the electric field between plates — use whichever form matches given data."
      ], bullets: [
        "With dielectric slab inserted (battery disconnected, Q fixed): C↑, V↓, U↓. Connected (V fixed): Q↑, U↑.",
        "Breakdown field limits V_max = E_break·d — thinner plates store less per area at breakdown.",
        "Isolated charged conductor: excess charge resides on the surface (E=0 inside)."
      ]},
      { h: "6. Worked example — Gauss without integration", body: [
        "Field near an infinite charged plane (σ = 2×10⁻⁶ C/m²): pillbox straddling the sheet gives 2EA = σA/ε₀ (flux exits both faces) ⇒ E = σ/(2ε₀) = 2×10⁻⁶/(2×8.85×10⁻¹²) ≈ 1.13×10⁵ N/C, independent of distance. No r-dependence to integrate — symmetry did the physics, Gauss did the arithmetic."
      ]}
    ],
    misconceptions: [
      "'Field exists only where a test charge is' — E is defined everywhere; test charges merely reveal it.",
      "'Inside a charged shell the field is small' — for a spherical shell it is exactly zero (symmetry), for a conducting cavity too.",
      "'Capacitor energy ½CV² means energy depends on geometry only' — C is geometric, but U also needs the charge/voltage state."
    ],
    summary: ["Coulomb + superposition ⇒ E everywhere, F = qE on charges.", "Gauss: flux = Q_enc/ε₀; line λ/2πε₀r, sheet σ/2ε₀, shell kQ/r² or 0.", "V = kq/r scalar potential; U_pair = kq₁q₂/r; dipole U = −pEcosθ.", "C = ε₀A/d (×K filled); series reciprocal, parallel additive; U = ½CV²."]
  };

  C["current-electricity"] = {
    intro: "Current electricity is electrostatics set in motion: charges drift through conductors, resistance converts electrical energy to heat, and Kirchhoff's laws turn circuit diagrams into solvable linear equations.",
    formulas: [
      ["Drift current", "I=neA\\,v_d,\\qquad J=\\sigma E,\\qquad V=IR"],
      ["Resistance & resistivity", "R=\\rho\\frac{l}{A},\\qquad \\frac{1}{R_s}=\\sum\\frac{1}{R_i}\\ \\text{(parallel)}"],
      ["Cell terminal voltage", "V=\\varepsilon-Ir"],
      ["Power", "P=VI=I^{2}R=\\frac{V^{2}}{R}"]
    ],
    sections: [
      { h: "1. Drift, mobility, Ohm's law", body: [
        "In a conductor, free electrons drift slowly (v_d ~ mm/s) opposite the field while the signal (field) establishes near light speed. Current I = neAv_d links microscopic drift to macroscopic amperes. Ohm's law V = IR holds for ohmic materials (metallic conductors at fixed temperature): resistance R = ρl/A with material resistivity ρ (Ω·m) and conductivity σ = 1/ρ; current density J = σE is its local form. Mobility μ = v_d/E measures how easily carriers move."
      ], formula: "I=neAv_d,\\qquad R=\\rho\\frac{l}{A},\\qquad \\vec{J}=\\sigma\\vec{E}" },
      { h: "2. Heating, I–V characteristics, temperature", body: [
        "Electrical power converts to Joule heat: P = VI = I²R = V²/R (choose by what's constant). Non-ohmic devices (diodes, electrolytes, filaments at varying T) show curved I–V graphs — resistance is then local slope dV/dI, constant only instantaneously. Metal resistivity rises with temperature (ρ ≈ ρ₀(1+αΔT)); semiconductors fall (more carriers) — opposite trends, both JEE favourites. Series resistors share current (voltages add), parallel share voltage (currents add)."
      ], bullets: [
        "Fuse/heater design uses I²R heating; transmission prefers high V, low I to cut I²R losses.",
        "Bulbs in series dim because total R rises; in parallel each keeps full V.",
        "Temperature coefficient α: positive for metals, negative for semiconductors/electrolytes."
      ]},
      { h: "3. EMF, internal resistance, cells", body: [
        "An ideal source maintains EMF ε (work per unit charge around the circuit); real cells have internal resistance r, so terminal voltage V = ε − Ir drops under load (charging reverses the sign). Cells in series: ε_total = Σε, r_total = Σr (buys voltage). In parallel (identical cells): ε same, r/n (buys current capability and lower droop). Short-circuit current is ε/r — why internal resistance matters for safety and ratings."
      ], formula: "V_{terminal}=\\varepsilon-Ir,\\qquad I_{short}=\\frac{\\varepsilon}{r}" },
      { h: "4. Kirchhoff's laws, bridges", body: [
        "Junction rule: ΣI_in = ΣI_out (charge conservation). Loop rule: Σemf = ΣIR around any closed loop (energy conservation). Together they solve any network — usually reducing to 2–3 linear equations. The Wheatstone bridge balances when P/Q = R/S (no current through the galvanometer arm); the metre bridge realise this with a 100 cm wire, unknown resistance from null length ratio Xs = R(100−l)/l. Bridges measure precisely because balance is a null (zero) observation."
      ], formula: "\\frac{P}{Q}=\\frac{R}{S}\\ \\text{(balanced bridge)},\\qquad \\frac{X}{S}=\\frac{l}{100-l}\\ \\text{(metre bridge)}" },
      { h: "5. Worked example — terminal voltage sag", body: [
        "A 12 V battery (r = 1 Ω) drives a 5 Ω load. Current I = ε/(R+r) = 12/6 = 2 A. Terminal voltage V = ε − Ir = 12 − 2 = 10 V (= IR = 2×5 ✓). Half the missing 2 V is dropped inside the battery as heat (I²r = 4 W of the 24 W chemical power). Raising load R toward ∞ sends V → ε (open circuit reads EMF)."
      ]}
    ],
    misconceptions: [
      "'Current is used up by the bulb' — charge circulates; energy is delivered, current is same through series elements.",
      "'EMF is a force' — EMF is work per unit charge (volts), named historically.",
      "'Resistance of a wire is fixed by material' — geometry (l/A) matters as much as ρ; doubling length doubles R."
    ],
    summary: ["I = neAv_d; ohmic V = IR with R = ρl/A; J = σE locally.", "P = VI = I²R = V²/R; metals ρ↑ with T, semiconductors ↓.", "Real cell: V = ε − Ir; series adds both, parallel (identical) divides r.", "Kirchhoff: junction (charge) + loop (energy); bridge balance = ratio equality."]
  };

  C["magnetic-effects"] = {
    intro: "Moving charges make magnetic fields, and magnetic fields push moving charges sideways. Biot–Savart and Ampère compute the fields; the Lorentz force and torque on loops explain motors and measuring instruments.",
    formulas: [
      ["Biot–Savart (loop centre)", "B=\\frac{\\mu_0 NI}{2R}"],
      ["Ampère: wire & solenoid", "B_{wire}=\\frac{\\mu_0 I}{2\\pi r},\\qquad B_{sol}=\\mu_0 nI"],
      ["Lorentz force", "\\vec{F}=q(\\vec{v}\\times\\vec{B}),\\qquad r=\\frac{mv}{|q|B}"],
      ["Parallel wires", "\\frac{F}{L}=\\frac{\\mu_0 I_1 I_2}{2\\pi d}"]
    ],
    sections: [
      { h: "1. Biot–Savart and Ampère: computing B", body: [
        "Biot–Savart: each current element I dl contributes dB = (μ₀/4π) I dl sinθ/r², direction by right-hand rule. For a circular loop centre the integrals add coherently: B = μ₀NI/(2R). Ampère's law ∮B·dl = μ₀I_enclosed trades integration for symmetry: long straight wire B = μ₀I/(2πr) (circles around it), solenoid interior B = μ₀nI (uniform, ends negligible), toroid similar. Choose the Amperian loop to match the symmetry or Ampère is useless."
      ], formula: "dB=\\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin\\theta}{r^{2}},\\qquad \\oint\\vec{B}\\cdot d\\vec{l}=\\mu_0 I_{enc}" },
      { h: "2. Forces: charges, wires, torque", body: [
        "A charge in only magnetic field feels qvB sinθ perpendicular to both v and B — it curves without speeding up (magnetic forces do no work): circular radius r = mv/(|q|B), cyclotron frequency ω = qB/m independent of speed. A current element feels I(l×B); two parallel wires attract (same direction currents) with F/L = μ₀I₁I₂/(2πd) — this <i>defines</i> the ampere. A current loop has dipole moment M = NIA and experiences torque τ = MB sinθ in a uniform field (no net force)."
      ], bullets: [
        "Magnetic force does zero work — speeds unchanged, directions bend (helix in combined E∥B).",
        "Anti-parallel currents repel; the ampere is defined via this force at set separation.",
        "Torque aligns loop normal with B (minimum energy U = −M·B)."
      ]},
      { h: "3. Galvanometer, ammeter, voltmeter", body: [
        "A moving-coil galvanometer converts torque (NIAB sinθ balanced by spring torsion) into current measurement; its sensitivity rises with N, A, B and falls with torsion constant. Conversion: ammeter = galvanometer + small shunt S in <b>parallel</b> (most current bypasses the coil); voltmeter = galvanometer + large series resistor R (draws little current). Ideal ammeter resistance → 0, ideal voltmeter → ∞ — connection choices follow directly."
      ]},
      { h: "4. Bar magnets and materials", body: [
        "A current loop behaves as a magnetic dipole; a bar magnet likewise: axial field at distance r = (μ₀/4π)(2M/r³), equatorial half that. Materials by susceptibility χ: diamagnetic (χ < 0 small, repelled — Bi, Cu), paramagnetic (χ > 0 small, attracted — Al, O₂), ferromagnetic (χ ≫ 1, domains align — Fe, Ni, Co). Ferromagnetism vanishes above the Curie temperature; paramagnetic susceptibility falls as 1/T (Curie's law). Temperature effects are the named syllabus point examiners probe."
      ]},
      { h: "5. Worked example — wire pair force", body: [
        "Two wires carrying 5 A each, 10 cm apart (same direction): F/L = μ₀(25)/(2π×0.10) = (4π×10⁻⁷×25)/(0.628) ≈ 5×10⁻⁵ N/m, attractive. Halve the separation doubles the force (1/d); reverse one current and attraction becomes repulsion with same magnitude — sign lives in the geometry, magnitude in the product I₁I₂."
      ]}
    ],
    misconceptions: [
      "'Magnetic field does work on charges' — F ⊥ v always does zero work; only electric fields change KE.",
      "'Ampère's law gives B at every point of the loop' — it gives the line integral; symmetry must promote it to B itself.",
      "'Galvanometer-to-ammeter adds series resistance' — shunt goes in parallel; series R makes a voltmeter."
    ],
    summary: ["Biot–Savart for elements/loops; Ampère for symmetric geometries.", "Lorentz: circles r = mv/qB, no work done; wires attract F/L ∝ I₁I₂/d.", "Loop dipole M = NIA, torque MB sinθ; galvanometer + shunt = ammeter, + series = voltmeter.", "Dia χ<0, para χ>0 small, ferro χ≫1 until Curie point."]
  };

  C["electromagnetic-induction-ac"] = {
    intro: "Changing magnetic flux creates EMF (Faraday), and nature opposes the change (Lenz) — the principle behind generators and transformers. Alternating current extends this to circuits where inductors and capacitors react frequency-dependently.",
    formulas: [
      ["Faraday & Lenz", "\\varepsilon=-N\\frac{d\\Phi}{dt},\\qquad \\varepsilon_{mot}=Blv"],
      ["Reactances & impedance", "X_L=\\omega L,\\ X_C=\\frac{1}{\\omega C},\\ Z=\\sqrt{R^{2}+(X_L-X_C)^{2}}"],
      ["Series resonance", "\\omega_0=\\frac{1}{\\sqrt{LC}},\\qquad f_0=\\frac{1}{2\\pi\\sqrt{LC}}"],
      ["Average AC power", "P_{avg}=V_{rms}I_{rms}\\cos\\phi,\\qquad \\cos\\phi=\\frac{R}{Z}"]
    ],
    sections: [
      { h: "1. Faraday's law and Lenz's law", body: [
        "Induced EMF around a loop equals minus the rate of change of magnetic flux Φ = BA cosθ through it (×N turns). Motional EMF Bℓv is the same law for a moving rod. The minus sign is Lenz's law: induced effects oppose the <i>change</i> that causes them — energy conservation in disguise (pushing a magnet into a coil requires mechanical work against the repulsion, which becomes electrical energy). Eddy currents are induced loops within bulk metal; lamination suppresses them in transformers/cores."
      ], formula: "\\varepsilon=-\\frac{d\\Phi_B}{dt},\\qquad \\Phi_B=BA\\cos\\theta" },
      { h: "2. Self and mutual inductance", body: [
        "A changing current in a coil induces EMF in itself: ε = −L di/dt, where L (henry) measures flux linkage per ampere and opposes current changes — the magnetic inertia of a circuit. Mutual inductance M links two coils: ε₂ = −M di₁/dt. Energy stored in an inductor: U = ½Li². RL transients follow τ = L/R; inductors resist rapid current change (open circuit to sudden DC steps, short to steady DC)."
      ], bullets: [
        "Inductor: current lags voltage by 90° (pure L); capacitor: current leads by 90°.",
        "Eddy currents heat metal (induction furnaces) or oppose motion (magnetic braking) — same Lenz physics.",
        "Back-EMF in motors is self-induction fighting the applied voltage."
      ]},
      { h: "3. AC basics: rms, reactance, impedance", body: [
        "Sinusoidal V = V₀ sinωt has rms V_rms = V₀/√2 ≈ 0.707V₀ — defined so heating (I_rms²R) matches DC equivalents; household '230 V' is rms. Resistor: V,I in phase. Inductor reactance X_L = ωL (opposes more at higher frequency), capacitor X_C = 1/(ωC) (opposes less). Series LCR impedance Z = √(R² + (X_L − X_C)²), phase tanφ = (X_L − X_C)/R."
      ], formula: "V_{rms}=\\frac{V_0}{\\sqrt2},\\qquad Z=\\sqrt{R^{2}+\\left(\\omega L-\\frac{1}{\\omega C}\\right)^{2}}" },
      { h: "4. Resonance, power, wattless current", body: [
        "At series resonance ω₀ = 1/√(LC), X_L = X_C cancel: Z = R (minimum), current maximum, voltage across L and C can exceed supply (Q magnification). Average power P = V_rms I_rms cosφ with cosφ = R/Z (power factor): pure L or C gives cosφ = ±… φ = ±90°, cosφ = 0 — current flows but average power is zero ('wattless' current, energy sloshes in/out twice per cycle). AC generator rotates coils in B; transformer transfers AC via mutual induction: V_s/V_p = N_s/N_p, stepping voltage while (ideal) conserving power."
      ]},
      { h: "5. Worked example — resonance numbers", body: [
        "L = 0.1 H, C = 10 μF: f₀ = 1/(2π√(0.1×10⁻⁵)) = 1/(2π×10⁻³) ≈ 159 Hz. With R = 10 Ω at resonance, Z = 10 Ω; a 10 V rms supply drives 1 A rms, all dissipated in R (P = 10 W), while V_L = V_C = I·X_L = 1×(2π·159·0.1) ≈ 100 V each — ten times the supply, cancelling each other. Resonance magnification is real voltage, not an error."
      ]}
    ],
    misconceptions: [
      "'Lenz's law opposes flux' — it opposes <i>change</i> in flux; steady flux induces nothing.",
      "'Inductor blocks AC' — it impedes by frequency (X_L grows with ω); DC steady-state passes freely (ideal).",
      "'RMS is average value' — average of sin over a cycle is 0; rms is the heating-equivalent (V₀/√2)."
    ],
    summary: ["ε = −dΦ/dt; Lenz = opposition to change = energy conservation.", "L: ε=−Ldi/dt, U=½Li²; M couples coils; eddy currents = bulk Lenz loops.", "X_L=ωL, X_C=1/ωC, Z=√(R²+(X_L−X_C)²); rms = peak/√2.", "Resonance ω₀=1/√LC (Z=R); P=V_rmsI_rmscosφ; transformer ratio = turns ratio."]
  };

  if (typeof module !== "undefined" && module.exports) module.exports = g.JEE_CHAPTERS;
})(typeof window !== "undefined" ? window : globalThis);
