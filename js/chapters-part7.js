/* JEE NOTES — deep chapters batch 3 (Inorganic Chemistry). Extends JEE_CHAPTERS. Original notes. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});

  C["p-block"] = {
    intro: "Groups 13–18 hold most of the descriptive chemistry in the syllabus — and most of its traps. Trends (inert pair, first-element anomalies, oxidation-state drift) organise the facts; the NCERT compound-by-compound details must still be studied, and this chapter flags exactly which facts carry marks.",
    formulas: [
      ["Group oxidation-state arc", "\\text{max OS}=\\text{group valence};\\ \\text{down-group: lower (inert-pair) states stabilise}"],
      ["Oxidising power (halogens)", "F_2>Cl_2>Br_2>I_2\\quad\\text{(E° falls down group 17)}"]
    ],
    sections: [
      { h: "1. The two master trends", body: [
        "<b>Inert-pair effect:</b> down a group, the ns² pair increasingly resists bonding, so the (group − 2) oxidation state stabilises: Tl⁺ > Tl³⁺, Pb²⁺ > Pb⁴⁺, Bi³⁺ only, Sn²⁺ (reducing) vs Sn⁴⁺ (stable). <b>First-element anomaly:</b> B, C, N, O, F are small, highly electronegative, lack d-orbitals — they form pπ–pπ multiple bonds (C=O, N≡N), show maximum covalency limits (N ≤ 4 bonds, no d-orbital expansion), H-bond (HF, H₂O, NH₃ high b.p.) and high bond/hydration enthalpies. Across a period metal→metalloid→nonmetal character increases."
      ], bullets: [
        "Maximum covalency: period 2 ≤ 4 (no d-orbitals); period 3+ expands (PCl₅, SF₆).",
        "Oxide acidity across a period: basic → amphoteric → acidic; down a group: acidic → basic.",
        "Catenation (self-linking) peaks at carbon: C–C chains vs weak Si–Si, S–S moderate (S₈ rings)."
      ]},
      { h: "2. Groups 13–14: boron family & carbon family", body: [
        "<b>Group 13:</b> B is a metalloid, covalent chemistry (electron-deficient, max covalency 4 in BF₄⁻); Al (amphoteric oxide Al₂O₃, protective), Ga/In/Tl metallic with growing +1 stability. Borax Na₂B₄O₇·10H₂O and boric acid facts are NCERT staples. <b>Group 14:</b> carbon's catenation + pπ–pπ bonding underpins organic chemistry; CO (strong C≡O, poisonous ligand), CO₂ inert linear; SiO₂ quartz/sand network solid; Sn/Pb metallic, +2 state increasingly stable (Pb²⁺ inert-pair endpoint), PbO/PbO₂ redox pair."
      ]},
      { h: "3. Groups 15–16: nitrogen & oxygen families", body: [
        "<b>Group 15:</b> N≡N triple bond ⇒ N₂ inert (air mostly N₂); NH₃ basic, H-bonded; oxides N₂O neutral, NO neutral, NO₂ acidic brown, N₂O₅ acidic — acidity rises with oxidation state. Down: P₄ tetrahedral molecules, phosphine PH₃ weaker base than NH₃ (bond-pair availability); Bi essentially +3 only (inert pair complete). <b>Group 16:</b> O₂ (paramagnetic, diradical), O₃ ozone (absorbs UV, smells), H₂O anomalies (ice floats — open H-bond lattice); S₈ crown allotrope; SO₂ acidic reducing agent, SO₃ → H₂SO₄ (contact process chemistry per NCERT); oxidation states −2 → +6 peak mid-group, H₂S weak acid/reducing."
      ], bullets: [
        "Oxoacid strength rises with oxidation number and electronegativity of central atom: HNO₃ > H₃PO₄ trends, HClO₄ > HClO₃ > HClO₂ > HClO."
      ]},
      { h: "4. Groups 17–18: halogens & noble gases", body: [
        "<b>Group 17:</b> F₂ strongest oxidising agent (highest E°, extreme electronegativity, weak F–F bond); displacement order F₂>Cl₂>Br₂>I₂ (each displaces heavier halide from solution). HF is anomalous: H-bonded liquid, weak acid (strong H–F bond), etches glass (SiF₄/SiO₂ reaction). HClOₓ acid strength: HClO₄ > HClO₃ > HClO₂ > HClO. Interhalogens and chlorine oxoacids (bleaching Cl₂O) are NCERT facts. <b>Group 18:</b> complete octets ⇒ inert, but Xe forms fluorides XeF₂ (linear), XeF₄ (square planar), XeF₆ (distorted octahedral) — Bartlett's insight (Xe ionisation energy ≈ O₂'s, PtF₆ oxidised O₂); KrF₂ rare. Hydrates (clathrates) trap atoms physically. Melting points rise down group (London forces)."
      ]},
      { h: "5. How to revise this unit", body: [
        "Build a one-row-per-group table from NCERT: configuration, first-element anomaly, oxidation states stable, key hydride/oxide/halide facts, anomalous compound. JEE Main fills the table with single-fact MCQs (e.g. 'which oxide is neutral?' NO/N₂O; 'XeF₄ shape?' square planar). The trends in §1 let you <i>derive</i> half the table under pressure — but the named compounds (borax, ozone reactions, XeF₆ hydrolysis to XeO₃) are pure NCERT recall."
      ]}
    ],
    misconceptions: [
      "'S +6 is the stable state everywhere down group 16' — inert pair: Te/Po favour +4/+2 lower states increasingly.",
      "'Fluorine expands its octet like chlorine' — period-2 elements cannot (no d-orbitals): NCl₅ nonexistent, PCl₅ exists.",
      "'Noble gases form no compounds' — Xe fluorides exist since 1962; 'inert' means unusually unreactive, not absolutely."
    ],
    summary: ["Inert pair stabilises (group−2) state down groups 13–16.", "Period-2 anomaly: small, electronegative, pπ–pπ bonds, max covalency 4, H-bonding.", "Halogen oxidising order F₂>Cl₂>Br₂>I₂; HF unique (weak acid, etches glass).", "XeF₂ linear, XeF₄ square planar, XeF₆ distorted octahedral — NCERT shapes by VSEPR."]
  };

  C["d-f-block"] = {
    intro: "Transition metals share (n−1)d¹⁻¹⁰ns¹⁻² configurations and the consequences: variable oxidation states, coloured paramagnetic ions, catalysis and complexes. The f-block adds lanthanoid contraction and actinoid variability. KMnO₄/K₂Cr₂O₇ chemistry anchors the named-compound questions.",
    formulas: [
      ["Magnetic moment (spin-only)", "\\mu=\\sqrt{n(n+2)}\\ \\text{BM}\\quad(n=\\text{unpaired }e^-)"],
      ["Permanganate half-reaction (acid)", "\\text{MnO}_4^-+8H^++5e^-\\rightarrow Mn^{2+}+4H_2O"],
      ["Dichromate half-reaction (acid)", "\\text{Cr}_2O_7^{2-}+14H^++6e^-\\rightarrow 2Cr^{3+}+7H_2O"]
    ],
    sections: [
      { h: "1. Configurations and first-row trends", body: [
        "General (n−1)d¹⁻¹⁰ns⁰⁻². Exceptions Cr (3d⁵4s¹) and Cu (3d¹⁰4s¹) from half/full stability. Across the 3d series radii are roughly constant then rise slightly (poor d-shielding offsets rising Z); ionisation enthalpies elevated vs s/p metals (higher Z_eff) with Zn anomalously high (3d¹⁰4s²). Melting points rise then fall (max near Cr/V, falling to Zn) as d-electrons bond the lattice. Transition-metal ions lose ns electrons first: Fe²⁺ = 3d⁶."
      ], bullets: [
        "Atomic radii: 3d series ≈ constant (Sc→Zn contraction offset by d-d repulsion).",
        "Densities high (small radii + heavy nuclei); alloys common (steel Fe–C, brass Cu–Zn).",
        "Interstitial compounds: C/N/H small atoms in lattice holes (Fe₃C cementite, TiH) — hard, high-melting, metallic."
      ]},
      { h: "2. Oxidation states, colour, magnetism, catalysis", body: [
        "Variable oxidation states (+2 common through the series; maximum rises mid-series) because (n−1)d and ns energies are close — successive ionisations cost similar energy. Colour: partially filled d shells permit d–d transitions absorbing visible light (Ti³⁺ violet, Cu²⁺ blue, MnO₄⁻ purple charge-transfer); d⁰ (Sc³⁺, Ti⁴⁺) and d¹⁰ (Zn²⁺, Cu⁺) are colourless. Magnetism tracks unpaired electrons: μ = √(n(n+2)) BM (spin-only). Catalysis: variable states + surface adsorption (Fe in Haber, V₂O₅ in Contact, Ni hydrogenation, Ziegler–Natta Ti). Complex formation (small size, high charge, available d-orbitals) is developed in Coordination Compounds."
      ], formula: "\\mu_s=\\sqrt{n(n+2)}\\ \\text{BM},\\qquad \\text{colour} \\Leftrightarrow 0<n<10\\ (d\\text{-}d\\text{ transitions})" },
      { h: "3. K₂Cr₂O₇ and KMnO₄", body: [
        "<b>Dichromate:</b> from chromite ore (Na₂CrO₄ → acidify → Na₂Cr₂O₇ → KCl salt). Cr(VI) orange; equilibrium 2CrO₄²⁻ (yellow, base) ⇌ Cr₂O₇²⁻ (orange, acid) + H₂O — pH-switchable. Strong oxidant in acid (breathalyser, iodometry). <b>Permanganate:</b> pyrolusite MnO₂ fused with KOH/O₂ → manganate (green), disproportionates in acid/neutral to MnO₄⁻ purple; oxidising power pH-dependent: acid → Mn²⁺ (5e⁻), neutral/alkaline → MnO₂ (3e⁻). Titration stoichiometry (oxalic acid/Mohr's salt vs KMnO₄) belongs to Practical Chemistry — the electron counts 5 and 6 are the numbers to carry."
      ], bullets: [
        "MnO₄⁻ oxidises Fe²⁺, C₂O₄²⁻, SO₃²⁻, I⁻ quantitatively — self-indicating (purple endpoint).",
        "Cr₂O₇²⁻ oxidises I⁻ → I₂ (iodometric estimation) in acid.",
        "Both anions are tetrahedral (Cr₂O₇²⁻ two tetrahedra sharing an oxygen corner)."
      ]},
      { h: "4. Lanthanoids and actinoids", body: [
        "Lanthanoids (58–71): typical (n−2)f¹⁻¹⁴(n−1)d⁰⁻¹ns². Dominant oxidation state +3 (loss of 5d/6s plus one 4f); +2/+4 appear when f⁷/f⁰/f¹⁴ stability beckons (Eu²⁺, Ce⁴⁺). <b>Lanthanoid contraction:</b> 4f electrons shield poorly, so radii shrink steadily La→Lu (≈ 0.1 Å total per… cumulatively ~20 pm+) — causing Zr/Nb, Y/Ho near-twin chemistry and the 4d/5d resemblance. Actinoids (89–103): 5f/6d/7s close in energy ⇒ oxidation states +3 to +7 (U, Pu, Np show many); more radioactive, stronger contraction, under-explored chemistry — NCERT emphasises configurations and oxidation-state ranges."
      ]},
      { h: "5. Worked example — colour/magnetism prediction", body: [
        "Predict colour and μ for Zn²⁺, Cu²⁺, Mn²⁺ (high-spin octahedral). Zn²⁺ d¹⁰: no d–d transition ⇒ colourless, n = 0, μ = 0. Cu²⁺ d⁹: one unpaired ⇒ blue (absorbs orange-red), μ ≈ 1.73 BM. Mn²⁺ d⁵ high-spin: five unpaired ⇒ μ ≈ 5.92 BM; its d–d transitions are spin-forbidden so solutions are very pale pink — a nuance NCERT examiners exploit."
      ]}
    ],
    misconceptions: [
      "'All transition-metal compounds are coloured' — d⁰/d¹⁰ ions (Sc³⁺, Ti⁴⁺, Zn²⁺) are colourless; high-spin d⁵ is nearly so.",
      "'Transition metals have fixed oxidation states like sodium' — the close (n−1)d/ns energies give ranges (+2 to +7).",
      "'Lanthanoid contraction is a radius anomaly' — it is systematic poor 4f shielding felt across the series."
    ],
    summary: ["(n−1)d ns configs; Cr/Cu exceptions; ions lose ns first.", "Variable OS, d–d colour (not d⁰/d¹⁰), μ=√n(n+2), catalysis, interstitials/alloys.", "MnO₄⁻ 5e⁻ (acid), Cr₂O₇²⁻ 6e⁻ (acid); chromate⇌dichromate pH switch.", "Lanthanoids +3 dominant + contraction; actinoids +3…+7 variable, radioactive."]
  };

  C["coordination-compounds"] = {
    intro: "Coordination compounds bind ligands to a metal centre with coordinate bonds — the chemistry of haemoglobin, EDTA water softeners, cisplatin chemotherapy and half the colour/magnetism questions in JEE Main. Werner's rules, naming, isomerism and crystal-field theory are the four pillars.",
    formulas: [
      ["CFT octahedral splitting", "t_{2g}\\ \\text{(lower, }-0.4\\Delta_o\\text{) below }e_g\\ \\text{(upper, }+0.6\\Delta_o\\text{)}"],
      ["Magnetic moment", "\\mu=\\sqrt{n(n+2)}\\ \\text{BM}"],
      ["Spectrochemical series (weak→strong field)", "I^-<Br^-<S^{2-}<Cl^-<F^-<H_2O<NH_3<en<bipy<phen<CN^-<CO"]
    ],
    sections: [
      { h: "1. Werner theory, ligands, nomenclature", body: [
        "Werner (1893): metal has <b>primary valence</b> (oxidation state, satisfied by anions, ionisable) and <b>secondary valence</b> (coordination number, fixed spatial arrangement, ligands bound non-ionisably inside the sphere [ ]). Coordination entity: [Co(NH₃)₆]Cl₃ — Cl⁻ outside. Ligands donate lone pairs: monodentate (NH₃, Cl⁻), bidentate chelating (en, oxalate — ring formation = chelation, extra stability), polydentate (EDTA hexadentate). Ambidentate ligands (NO₂⁻, SCN⁻) bind through either atom. IUPAC for [CoCl(NH₃)₅]²⁺: 'pentaamminechloridocobalt(III) ion' — ligands alphabetical (am*, chlorido before…), prefixes di/tri ignored alphabetically, anionic ligands end -o (chlorido is the systematic exception), metal oxidation state in Roman numerals, cation/anion suffixes (-ate for anionic complexes)."
      ], bullets: [
        "Coordination number = donor atoms count: [Ni(edta)]²⁻ EDTA counts 6, not 1.",
        "Chelate effect: ring complexes (en, EDTA) vastly out-stabilise monodentate analogues (entropy).",
        "Bridging ligands (μ-Cl) in polynuclear complexes appear in advanced NCERT examples."
      ]},
      { h: "2. Isomerism", body: [
        "Ionisation isomerism: [Co(NH₃)₅SO₄]Br vs [Co(NH₃)₅Br]SO₄ (different ions on dissolution). Linkage: NO₂ bound via N (nitro) or O (nitrito). Coordination: ligands redistribute between cation/anion ([Co(NH₃)₆][Cr(CN)₆] vs swapped). Geometrical: square planar cis/trans (chemically distinct, e.g. cisplatin active vs transplatin); octahedral MA₄B₂ cis/trans, MA₃B₃ fac/mer (facial vs meridional). Optical: chiral octahedral [Co(en)₃]³⁺ exists as non-superimposable mirror images (Δ/Λ) — resolvable, unlike tetrahedral MA₂B₂ achiral cases. JEE Main asks counting isomers of [Pt(NH₃)₂Cl₂] (2), [Co(NH₃)₃Cl₃] fac/mer (2), and optical activity of tris-chelate types."
      ]},
      { h: "3. Bonding: VBT vs crystal field theory", body: [
        "Valence bond theory pairs electrons into hybrid orbitals: [Co(NH₃)₆]³⁺ d²sp³ inner-orbital (diamagnetic, low-spin), [CoF₆]³⁻ sp³d³ outer-orbital (paramagnetic, high-spin); square planar [Ni(CN)₄]²⁻ dsp². VBT rationalises magnetism/shapes but cannot explain colour/absorption spectra or why NH₃ pairs Co³⁺ electrons while F⁻ does not. <b>Crystal field theory</b> fixes that: ligands split d-orbitals (octahedral: t₂g lower feeding on π/σ symmetry, e_g upper pointing at ligands) by Δ_o; if Δ_o > pairing energy P, electrons pair (low-spin, strong-field ligands right of the spectrochemical series); else high-spin. Tetrahedral splitting inverts order and is always high-spin (Δ_t ≈ 4/9 Δ_o, small)."
      ], formula: "\\Delta_o>P:\\ \\text{low-spin (paired)};\\qquad \\Delta_o<P:\\ \\text{high-spin}" },
      { h: "4. Colour and magnetism from CFT", body: [
        "Absorption of a photon promoting a t₂g→e_g electron needs energy Δ_o; Δ_o falls in visible range for most complexes (10 Dq ≈ 8 000–30 000 cm⁻¹), so absorbed colour is complementary to observed (e.g. absorb orange → appear blue for Cu²⁺ aqua). Larger Δ_o (CN⁻, CO) pushes absorption to UV → colourless/pale (but charge-transfer can still colour, MnO₄⁻). Magnetism counts unpaired electrons after the Δ_o vs P decision — the standard two-step: configure d-count, choose spin by ligand position in spectrochemical series, count. Square-planar d⁸ (Ni²⁺, Pt²⁺) is always low-spin diamagnetic (dsp²)."
      ]},
      { h: "5. Importance and worked example", body: [
        "Importance: qualitative analysis (complex precipitation/dissolution — Tollens' [Ag(NH₃)₂]⁺), metal extraction (Cyanide gold leaching, Bayer aluminium chemistry), biology (haemoglobin Fe–O₂, chlorophyll Mg), medicine (cisplatin anticancer, EDTA chelation therapy), water softening (EDTA sequesters Ca²⁺/Mg²⁺). <b>Worked example:</b> [Fe(CN)₆]⁴⁻ — Fe²⁺ d⁶, CN⁻ strong field ⇒ Δ_o > P ⇒ t₂g⁶e_g⁰, n = 0, diamagnetic, inner-orbital d²sp³. Contrast [FeF₆]³⁻ — Fe³⁺ d⁵, F⁻ weak ⇒ t₂g³e_g², n = 5, μ = 5.92 BM, outer-orbital sp³d³. Same metal family, opposite magnetism — decided entirely by the spectrochemical position."
      ]}
    ],
    misconceptions: [
      "'Coordination number counts ligand molecules' — it counts donor atoms (EDTA = 6 from one ligand).",
      "'Colour proves d–d transitions always' — charge transfer (MnO₄⁻, CrO₄²⁻) colours even d⁰ systems intensely.",
      "'Strong field always means octahedral low-spin' — tetrahedral complexes are essentially always high-spin (small Δ_t)."
    ],
    summary: ["Werner: primary (ionisable) vs secondary (coordination number, spatial) valence.", "Nomenclature alphabetical ligands + oxidation numeral; chelation stabilises.", "Isomerism: ionisation, linkage, coordination, cis/trans, fac/mer, optical (Δ/Λ).", "CFT: Δ_o vs pairing energy decides spin, colour (complementary) and μ=√n(n+2)."]
  };

  if (typeof module !== "undefined" && module.exports) module.exports = g.JEE_CHAPTERS;
})(typeof window !== "undefined" ? window : globalThis);
