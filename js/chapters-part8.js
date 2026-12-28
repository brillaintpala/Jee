/* JEE NOTES — deep chapters batch 3 (Organic I). Extends JEE_CHAPTERS. Original notes. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});

  C["purification-characterisation"] = {
    intro: "Before reactions, organic chemistry purifies and identifies: separation techniques exploit volatility/solubility differences, Lassaigne tests reveal hidden elements, and combustion analysis converts percentages into formulas. These are the laboratory foundations examiners return to yearly.",
    formulas: [
      ["Liebig carbon/hydrogen", "\\%C=\\frac{12}{44}\\times\\frac{m_{CO_2}}{m_{sample}}\\times100,\\qquad \\%H=\\frac{2}{18}\\times\\frac{m_{H_2O}}{m_{sample}}\\times100"],
      ["Carius halogen/sulphur", "\\%X=\\frac{\\text{at.mass}}{\\text{molar mass of ppt.}}\\,\\frac{m_{AgX}}{m_{sample}}\\times100"]
    ],
    sections: [
      { h: "1. Purification methods and their physical basis", body: [
        "Crystallisation: dissolve in hot solvent, cool — pure crystals separate, impurities stay in mother liquor (repeated for purity). Sublimation: directly volatile solids (camphor, naphthalene, iodine) vaporise/deposit, leaving non-volatile residue. Distillation: simple (different b.p.), fractional (close b.p., fractionating column — petroleum), steam (water-immiscible, heat-sensitive, b.p. sensitive liquids like aniline/bromobenzene — total pressure = p°_water + p°_liquid). Differential extraction: shake between immiscible solvents, compound partitions to the solvent it prefers (ether extraction of organics from water). Chromatography: components distribute between stationary/mobile phases at different rates — column (separation by adsorption), paper/thin-layer (partition), GC/HPLC modern variants; R_f = distance_moved/distance_solvent_front identifies components."
      ], bullets: [
        "Choose by property gap: b.p. (distillation), solubility curve (crystallisation), volatility (sublimation), partition (extraction/chromatography).",
        "Steam distillation works below the liquid's own b.p. because pressures add — protects heat-sensitive oils.",
        "Chromatography separates even near-identical mixtures (isotopes, enantiomers on chiral phases)."
      ]},
      { h: "2. Qualitative detection: Lassaigne's test", body: [
        "Sodium fusion extract (S.E.) converts covalently bound N, S, halogens to ionic NaCN, Na₂S, NaX detectable in solution. Nitrogen: add FeSO₄, boil, acidify → Prussian blue Fe₄[Fe(CN)₆]₃ if N present. Sulphur: sodium nitroprusside → violet [Fe(CN)₅NOS]⁴⁻; or lead acetate → black PbS. Halogens: AgNO₃ → precipitate (Cl white soluble in NH₄OH, Br cream sparingly, I yellow insoluble) after acidifying. Phosphorus is detected separately (oxidise to phosphate, ammonium molybdate → yellow). Joint N+S caution: if both present, Na₂S masks the Fe test unless boiled with FeSO₄ longer (FeS formation) — a classic interference question."
      ], formula: "6Na+ C\\text{-compound} \\xrightarrow{\\Delta} NaCN+Na_2S+NaX\\ \\text{(S.E., Lassaigne)}" },
      { h: "3. Quantitative estimation (basic principles)", body: [
        "Carbon/hydrogen by Liebig combustion: burn sample in O₂, weigh CO₂ and H₂O absorbed (formulas above). Nitrogen by Duma's method (volumetric N₂ gas over KOH) or Kjeldahl (NH₃ distilled into standard acid, back-titrated — fails for nitro/azo N). Halogens/sulphur/phosphorus by Carius: seal with fuming HNO₃/AgNO₃ → weigh AgX/Ag₂SO₄/BaSO₄ or molybdate precipitate. Oxygen by difference (100 − sum of others). Each method weighs a stoichiometric derivative — the pattern JEE Main tests is choosing/applying the right gravimetric factor."
      ]},
      { h: "4. Worked example — formula from analysis", body: [
        "0.30 g compound gives 0.44 g CO₂ and 0.18 g H₂O. %C = (12/44)(0.44/0.30)×100 = 40%; %H = (2/18)(0.18/0.30)×100 = 6.7%; %O by difference = 53.3%. Moles per 100 g: C 3.33, H 6.7, O 3.33 → ratio 1:2:1 → empirical CH₂O; with molar mass 180 (from vapour density/colligative data) molecular formula C₆H₁₂O₆. Same mole-conversion spine as Physical Chemistry's first chapter — qualitative tests tell you which elements exist, quantitative data tell you their ratio."
      ]}
    ],
    misconceptions: [
      "'Distillation separates any liquids' — azeotropes (ethanol–water) boil constant-composition; special methods needed.",
      "'Prussian blue always means nitrogen present' — S interference can mask it (FeS) unless excess FeSO₄/boiling protocol followed.",
      "'Kjeldahl estimates all nitrogen' — nitro, azo and pyridine-ring N are not converted to NH₃ (Duma's covers them)."
    ],
    summary: ["Purify by exploiting property differences: b.p., solubility, volatility, partition.", "Lassaigne S.E.: N→Prussian blue, S→violet/black, X→AgX colours.", "Quantitative: Liebig (C,H), Duma/Kjeldahl (N), Carius (X,S,P).", "Analysis → % → moles → ratio → empirical → molecular (with M)."]
  };

  C["organic-basics-goc"] = {
    intro: "General Organic Chemistry is the operating system of the organic syllabus: shapes from hybridisation, structures from nomenclature, reactivity from electron displacement and intermediate stability. Every later unit speaks this language.",
    formulas: [
      ["Carbocation stability", "3°>2°>1°>CH_3^+\\ \\text{(inductive + hyperconjugation)}"],
      ["Free-radical stability", "benzylic/allylic>3°>2°>1°>CH_3^{\\bullet}"],
      ["Acidity order (carboxylic)", "electron-withdrawing groups\\ \\uparrow\\ K_a\\ (ClCH_2COOH>CH_3COOH)"]
    ],
    sections: [
      { h: "1. Carbon shapes, classification, isomerism", body: [
        "Tetravalent carbon: sp³ tetrahedral (109.5°, alkanes), sp² trigonal planar (120°, alkenes/aromatics, p orbital for π), sp linear (alkynes, two p for two π). Classification by functional group (halo-, hydroxy-, carbonyl, carboxyl, amino…) and carbon skeleton (aliphatic/aromatic/cyclic). Homologous series: same functional group, CH₂ increment, similar chemistry. Isomers share formula, differ structure: structural (chain, position, functional — e.g. butane/isobutane; ethanol/dimethyl ether) vs stereoisomers (same connections: geometrical cis/trans about C=C, optical enantiomers at chiral centres; conformers are rotational, usually interconvertible)."
      ], bullets: [
        "Functional isomerism is the sharpest structural split: alcohol vs ether (C₂H₆O pair).",
        "Chiral centre (≈ four different groups) ⇒ non-superimposable mirror images (enantiomers), optical activity.",
        "Cis/trans needs two different groups on EACH alkene carbon."
      ]},
      { h: "2. Nomenclature essentials", body: [
        "IUPAC: choose principal functional group for suffix priority (carboxylic acid > anhydride > ester > acid halide > amide > nitrile > aldehyde > ketone > alcohol/thiol > amine > alkene > alkyne > halo/alkoxy prefixes). Number to give principal group lowest locant, then multiple bonds, then substituents alphabetically. Parent chain = longest containing the principal group. Trivial names (formic/acetic acid, acetone) persist in NCERT reactions — learn both vocabularies. Condensed/line-angle structures must be readable at sight: vertices = carbons, ends = CH₃."
      ]},
      { h: "3. Bond fission, intermediates, stability", body: [
        "Homolysis (one electron each → radicals, neutral, odd electron) vs heterolysis (pair goes to one atom → carbocation/carbanion). Stability follows electron supply: carbocations and radicals stabilise by +I alkyl donation and hyperconjugation (α C–H σ→empty p overlap): 3° > 2° > 1° > methyl, with allylic/benzylic systems resonance-stabilised on top. Carbanions are stabilised by electron-withdrawing groups and resonance (enolates). Electrophiles (electron-poor: H⁺, Br⁺, carbocations) attack electron-rich sites; nucleophiles (electron-rich: OH⁻, CN⁻, lone pairs) attack electron-poor carbons. Every mechanism arrow is one of these two characters moving."
      ], formula: "3°>2°>1°\\text{ for }R^+,R^{\\bullet};\\qquad \\text{EWG stabilises }R^-\\text{, EDG stabilises }R^+" },
      { h: "4. Electronic effects", body: [
        "Inductive effect: permanent σ polarisation through bonds (+I alkyl, −I halogens/NO₂), decays with distance. Electromeric: π electrons shift on demand of attacking reagent (temporary, addition reactions). Resonance/mesomeric: π/lone-pair delocalisation over conjugated systems (permanent, stronger than inductive; draw all contributors — charges separated where unavoidable, octets preferred). Hyperconjugation: σ(C–H)→p/π* donation explains alkene stability (more substituted alkenes stabler), carbocation order, and Bredt-type effects. Reaction archetypes: substitution (replace), addition (π→σ), elimination (β-H leaves, forms π), rearrangement (hydride/alkyl shifts to stabler cation)."
      ], bullets: [
        "Resonance structures differ only in electron placement — atoms fixed; hybrids are averages, not equilibria.",
        "−I strength: NO₂ > CN > F > Cl > Br > I > OR > alkyl (H reference).",
        "Hyperconjugation needs α-H: (CH₃)₃C⁺ has 9 α-H vs CH₃⁺ none — counting α-H ranks stabilities fast."
      ]},
      { h: "5. Worked example — ranking intermediates", body: [
        "Rank: CH₃⁺, (CH₃)₂CH⁺, (CH₃)₃C⁺, benzylic PhCH₂⁺. Inductive+hyperconjugation: tertiary (9 α-H) > secondary (6) > methyl (0) for alkyls. Benzylic cation delocalises + charge into the ring (4 resonance contributors) and sits above simple tertiary in most rankings. Most-stable-first: PhCH₂⁺ ≳ (CH₃)₃C⁺ > (CH₃)₂CH⁺ > CH₃⁺. The same α-H count rationalises alkene hydrogenation heats (more substituted = stabler = less heat out)."
      ]}
    ],
    misconceptions: [
      "'Carbocations are always unstable' — tertiary/benzylic/allylic cations are routine intermediates; only methyl/vinyl are desperate.",
      "'Resonance contributors interconvert rapidly' — the hybrid is one averaged structure; contributors are bookkeeping, not species.",
      "'Inductive effect outruns resonance' — resonance (π delocalisation) dominates where conjugation exists."
    ],
    summary: ["sp³/sp²/sp geometry; isomers: structural (3 kinds) vs stereo (geometrical/optical).", "IUPAC suffix priority decides parent & numbering; learn line-angle fluently.", "Homolysis→radicals, heterolysis→ions; stability by +I, hyperconjugation, resonance.", "Effects: inductive (σ), electromeric (on demand), resonance (π), hyperconjugation (σ→p)."]
  };

  C["hydrocarbons"] = {
    intro: "Alkanes burn and substitute by radicals; alkenes and alkynes add across π bonds with regiochemistry rules; benzene substitutes by electrophilic aromatic substitution. The Markovnikov/peroxide fork and aromatic directing effects are the marks.",
    formulas: [
      ["Alkene electrophilic addition", "\\pi\\text{-bond attacks }E^+\\ \\Rightarrow\\ \\text{stabler carbocation decides regiochemistry}"],
      ["Markovnikov vs peroxide", "HX\\text{: }H\\text{ to C with more H; } HBr/\\text{peroxide: anti-Markovnikov (radical)}"],
      ["Benzene resonance energy", "\\approx150\\ \\text{kJ/mol stabilisation (aromaticity)}"]
    ],
    sections: [
      { h: "1. Alkanes: conformations and radical reactions", body: [
        "Ethane conformations: staggered (most stable) vs eclipsed (torsional strain), Newman/sawhorse projections; butane adds gauche/anti. Free-radical halogenation: initiation (Cl₂ → 2Cl•, light/heat), propagation (Cl• abstracts H → HCl + alkyl radical; radical + Cl₂ → RCl + Cl• — tertiary H abstracted fastest: 3°>2°>1°), termination (radical coupling). Product ratios follow H count × reactivity. Combustion, pyrolysis (cracking), aromatisation and isomerisation are the named industrial reactions; alkanes otherwise inert (no π, no polarity)."
      ], bullets: [
        "Bromination is more selective than chlorination (later, more stable radical TS).",
        "Markovnikov language does not apply to alkanes — radical stability (3°>2°>1°) rules instead."
      ]},
      { h: "2. Alkenes: addition mechanisms and regiochemistry", body: [
        "π bond attacks electrophile E⁺ (e.g. H⁺ from HX) forming the <b>more stable carbocation</b> — proton adds to the carbon with more hydrogens. Then X⁻ captures: Markovnikov product (X on more substituted carbon). With HBr + peroxide, radical mechanism reverses regiochemistry: Br• adds first making stabler carbon radical, H• delivery puts Br on the <i>less</i> substituted carbon (anti-Markovnikov/Kharasch effect; only HBr/peroxide works). Additions: H₂ (Ni/Pt), X₂ (vicinal dihalides, Br₂ decolourisation test), H₂O/acid (alcohol, Markovnikov), hydration variants, ozonolysis (O₃ then Zn/H₂O cleaves C=C to carbonyls — structure proof), polymerisation (polyethylene etc.). Geometrical isomerism (cis/trans, E/Z) needs restricted C=C rotation."
      ], formula: "CH_3CH{=}CH_2+HBr\\xrightarrow{\\text{peroxide}}CH_3CH_2CH_2Br\\ \\text{(anti-Mark)}" },
      { h: "3. Alkynes: acidic additions", body: [
        "Terminal alkynes are weakly acidic (pKa ≈ 25: sp carbon holds lone pair in high-s orbital, stabilising acetylide) — NaNH₂/Na deprotonate; Ag(NH₃)₂⁺ test distinguishes terminal alkynes (white ppt). Additions mirror alkenes but twice: HX (Markovnikov; excess → gem-dihalide), X₂, H₂ (Lindlar catalyst stops at cis-alkene; Na/liquid NH₃ gives trans), hydration HgSO₄/H₂SO₄ → ketone (Methyl ketone from propyne; aldehyde from ethyne). Polymerisation (cyclic trimers from ethyne: benzene under hot Fe tube)."
      ]},
      { h: "4. Aromatics: benzene and electrophilic substitution", body: [
        "Benzene: planar hexagon, C–C 139 pm (between single/double), π sextet delocalised (Hückel 4n+2, n=1) giving ~150 kJ/mol resonance stabilisation — hence substitution preserves aromaticity while addition would destroy it. Mechanism (nitration/halogenation/Friedel–Crafts): E⁺ attacks ring → arenium ion (resonance-stabilised, aromaticity paused) → base removes H⁺ restoring ring. Directive influence: −OH/−NH₂/NH₃-type activators are <b>ortho/para-directing</b> (lone-pair donation stabilises arenium at o/p); −NO₂/−CHO/−COOH/CF₃ deactivators are <b>meta-directing</b>; halogens deactivate but direct o/p. Friedel–Crafts fails with strongly deactivated rings/aniline-type (NH₂ complexes AlCl₃) — named limitations."
      ], bullets: [
        "Activating o/p directors: –NH₂, –OH, –OR, –NHCOR, alkyl. Deactivating m directors: –NO₂, –CN, –CHO, –COR, –COOH, –SO₃H.",
        "Halogens: deactivating yet o/p-directing (lone-pair resonance vs −I withdrawal).",
        "Sulphonation is reversible (steam removes –SO₃H) — a blocking/protecting trick."
      ]},
      { h: "5. Worked example — directing + regiochemistry", body: [
        "Nitration of toluene gives mainly o/p-nitro toluene (CH₃ activator, o/p-directing) with p predominating sterically at scale; nitration of nitrobenzene gives m-dinitrobenzene (NO₂ meta-director, doubly deactivated — needs forcing conditions). For propene + HBr/peroxide the product is 1-bromopropane (anti-Markovnikov radical path) vs 2-bromopropane without peroxide (ionic Markovnikov) — same reagents, opposite products, mechanism decides."
      ]}
    ],
    misconceptions: [
      "'Peroxide effect works for HCl/HI too' — only HBr: H–Cl too strong, H–I chemistry diverges; HCl gives Markovnikov even with peroxide.",
      "'Benzene undergoes addition like alkenes' — it substitutes; addition (hydrogenation) needs forcing conditions and destroys aromaticity.",
      "'Alkynes hydrogenate fully always' — Lindlar stops at cis-alkene (poisoned catalyst); Na/NH₃ gives trans."
    ],
    summary: ["Alkanes: radical substitution (3°>2°>1° H), staggered vs eclipsed conformations.", "Alkenes: E⁺ addition via stabler cation (Markovnikov); HBr/peroxide reverses (radical).", "Alkynes: acidic terminal C–H, double additions, ozonolysis/hydration structure proofs.", "Benzene: SEAr via arenium ion; directors o/p (activators, halogens) vs meta (deactivators)."]
  };

  C["haloalkanes-haloarenes"] = {
    intro: "The C–X bond's polarity powers substitution chemistry — SN1 through carbocations, SN2 backside inversion — while aryl halides resist both. Environment and uses (freons, DDT, chloroform, iodoform) are the NCERT facts examiners attach.",
    formulas: [
      ["SN2 kinetics", "\\text{rate}=k[RX][Nu^-]\\ \\text{(bimolecular, inversion)}"],
      ["SN1 kinetics", "\\text{rate}=k[RX]\\ \\text{(unimolecular, racemisation)}"],
      ["Reactivity (SN)", "RI>RBr>RCl\\ (\\text{leaving-group order, I}^-\\text{ best})"]
    ],
    sections: [
      { h: "1. The C–X bond and preparations", body: [
        "C–X is polar (χ difference) with carbon electrophilic; bond strength falls C–F > C–Cl > C–Br > C–I, so reactivity to substitution rises RI > RBr > RCl ≫ RF. Preparations: alcohols + HX/ZnCl₂ (Lucas), PCl₅/PBr₃ or SOCl₂ (clean conversion, SOCl₂ gaseous byproducts — Darzens/pyridine method), alkenes + HX/X₂ (addition), free-radical halogenation (alkanes), Sandmeyer/Gattermann (diazonium → haloarene), chlorobenzene from benzene + Cl₂/FeCl₃. Haloarenes: C–Cl shorter/stronger (partial double-bond character via ring resonance), resistant to nucleophilic substitution (needs harsh Dow conditions NaOH/623 K or benzyne/SNAr with o/p-NO₂ activation)."
      ], bullets: [
        "Lucas test: 1° slow/cloudy minutes, 2° minutes, 3° instant (rising HCl, ZnCl₂ catalysis) — alcohol class ID.",
        "SOCl₂ (thionyl chloride) is the preparative choice: SO₂+HCl escape as gases, pure haloalkane.",
        "Haloarene resonance: lone pair of Cl conjugates ring ⇒ C–Cl acquires double-bond character, inert to SN."
      ]},
      { h: "2. SN1 vs SN2 — the decision table", body: [
        "<b>SN2:</b> nucleophile attacks backside (180° from C–X) as leaving group departs — concerted, second-order, <b>inversion</b> of configuration (Walden), favoured by methyl/1° substrates, strong nucleophiles, polar aprotic solvents (faster rates). <b>SN1:</b> ionisation first to planar carbocation (rate-determining, first-order, solvent-assisted), then Nu attacks either face ⇒ <b>racemisation</b> (with net inversion-leaning mixtures); favoured by 3°/allylic/benzylic substrates, weak nucleophiles, polar protic solvents. Rearrangements (hydride/alkyl shifts) betray SN1 carbocations. Elimination competes for 3° substrates with strong bulky bases (E2)."
      ], formula: "3°:S_N1>E2;\\quad 1°:S_N2;\\quad \\text{benzylic/allylic: both fast}" },
      { h: "3. Elimination and reactivity patterns", body: [
        "Dehydrohalogenation (alcoholic KOH, heat) gives alkenes (Saytzeff: more substituted alkene predominates — β-H on more substituted carbon removed preferentially). Vicinal/geminal dihalides, Grignard formation (RX + Mg/ether → RMgX, must be dry — links forward to carbonyl chemistry), and Wurtz coupling (2RX + 2Na/dry ether → R–R) are the named transformations. Reactivity in SN: benzylic/allylic ≈ 3° > 2° > 1° (SN1 order) vs reverse steric order for SN2 — substrate class × mechanism must be matched before predicting rate or stereochemistry."
      ]},
      { h: "4. Uses and environmental effects (NCERT)", body: [
        "Chloroform CHCl₃: anaesthetic historically, solvent; oxidises in air/light to toxic phosgene (stored dark, with ethanol stabiliser). Iodoform CHI₃: antiseptic, yellow ppt in haloform test (with –COCH₃). Freons (CFCs, e.g. CF₂Cl₂): refrigerants/aerosol propellants — stratospheric chlorine radicals destroy ozone (catalytic O₃ depletion; Montreal Protocol phased them out). DDT: persistent insecticide, bioconcentrates up food chains (biomagnification), banned/restricted widely. Vinyl chloride → PVC; chlorobenzene → phenol/picric intermediates. JEE Main asks mechanism-free factual lines: 'which destroys ozone?', 'iodoform is yellow precipitate of…?' — learn the four named compounds cold."
      ]},
      { h: "5. Worked example — SN1 racemisation", body: [
        "Optically pure (R)-2-bromobutane solvolysed in aqueous ethanol (SN1 conditions): carbocation at C2 is planar sp²; water attacks both faces ⇒ ~50:50 (R)/(S) 2-butanol (racemic, optically inactive), usually slight excess inversion from ion-pair shielding. The same substrate with NaCN (strong nucleophile, SN2) gives clean inversion to (S)-2-cyanobutane. Stereochemistry is the fingerprint distinguishing the mechanisms — product configuration questions are mechanism questions."
      ]}
    ],
    misconceptions: [
      "'SN1 is faster for primary halides' — 1° cations are too unstable; 1° reacts by SN2 or not at all.",
      "'Chlorobenzene reacts like benzyl chloride' — aryl C–Cl is resonance-strengthened and inert; benzylic C–Cl is extra reactive.",
      "'Freons are toxic refrigerants' — their harm is stratospheric ozone catalysis, not direct toxicity at use."
    ],
    summary: ["C–X polarity + bond strength order RI>RBr>RCl≫RF govern reactivity.", "SN2: bimolecular, backside inversion (1°). SN1: carbocation, racemisation (3°).", "Haloarenes inert (resonance); harsh Dow/SNAr/benzyne routes only.", "Named facts: CHCl₃→phosgene risk, CHI₃ test, CFC ozone loss, DDT persistence."]
  };

  if (typeof module !== "undefined" && module.exports) module.exports = g.JEE_CHAPTERS;
})(typeof window !== "undefined" ? window : globalThis);
