/* JEE NOTES — deep chapters batch 3 (Organic II + Biomolecules + Practical). Extends JEE_CHAPTERS. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});

  C["organic-oxygen"] = {
    intro: "Oxygen functional groups dominate carbonyl chemistry: acids/bases (alcohols, phenols, carboxylic acids) and the nucleophilic-addition world of aldehydes and ketones. Reactivity orders and named reactions (aldol, Cannizzaro, haloform) are the syllabus core.",
    formulas: [
      ["Acidity ladder", "carboxylic\\ acid(pK_a\\sim5)>phenol(\\sim10)>water(\\sim16)>alcohol(\\sim18)"],
      ["Nucleophilic addition site", "\\delta^+C=O\\ \\text{attacked by }Nu^-\\text{; aldehyde}>ketone\\text{ (steric}+I)"],
      ["Haloform test", "CH_3CO-R\\xrightarrow{I_2/NaOH}CHI_3\\downarrow\\text{ (yellow)}+RCOO^-"]
    ],
    sections: [
      { h: "1. Alcohols: classes, dehydration, acidity order", body: [
        "1°/2°/3° by α-carbon substitution (Lucas/Hinsberg-style tests distinguish). Dehydration (conc. H₂SO₄, heat / Al₂O₃ 350°C): E1 via carbocation (rearrangements possible), rules by Saytzeff (more substituted alkene). Acidity: phenols ≫ water > alcohols because phenoxide/carboxylate anions are resonance-stabilised while alkoxides are destabilised by +I alkyl groups — hence NaOH dissolves phenols/carboxylic acids but not alcohols (Na metal reacts with all, evolving H₂). Alcohols are weakly basic too (protonate at O in conc. acid)."
      ], bullets: [
        "Oxidation: 1° alcohol → aldehyde → carboxylic acid; 2° → ketone; 3° resists (no α-H on carbinol C).",
        "Reimer–Tiemann is phenol chemistry (below); Lucas reagent classifies alcohols by turbidity onset speed."
      ]},
      { h: "2. Phenols and ethers", body: [
        "Phenol acidity (pK_a ≈ 10) from phenoxide resonance delocalising − charge into ring; −NO₂ groups strengthen acidity (o/p effects strongest), −CH₃ weakens. Ring is strongly activated o/p-directing: bromine water gives 2,4,6-tribromophenol white ppt (test + synthesis); dil. HNO₃ gives o/p-nitrophenols (steam-volatile o-isomer, intramolecular H-bond); sulphonation reversible (o low T, p high T). Reimer–Tiemann: phenol + CHCl₃/NaOH → salicylaldehyde (o-hydroxybenzaldehyde) via dichlorocarbene :CCl₂. FeCl₃ gives violet colour (test). <b>Ethers:</b> R–O–R′, Williamson synthesis (alkoxide + 1° alkyl halide, SN2 — 3° halides eliminate instead), near-inert (no acidic H, weak base) but cleaved by conc. HBr/HI (SN2 at less hindered C; excess → alkyl halides)."
      ], formula: "PhOH+CHCl_3\\xrightarrow{NaOH}:CCl_2\\ \\text{insertion}\\rightarrow o\\text{-HOC}_6H_4CHO\\ \\text{(Reimer–Tiemann)}" },
      { h: "3. Aldehydes & ketones: addition chemistry", body: [
        "Carbonyl C is electrophilic (polarised Cδ⁺=Oδ⁻), O nucleophilic/basic. Nucleophilic addition: Nu⁻ (CN⁻, HSO₃⁻, RMgX, H⁻) attacks carbon, π electrons move to O, protonation gives alcohol product (Grignard addition → alcohols after workup: formaldehyde→1°, other aldehydes→2°, ketones→3°). Derivatives with NH₃-family (NH₂OH oxime, PhNHNH₂ phenylhydrazone, semicarbazide, 2,4-DNP orange ppt — carbonyl identification test) proceed by addition–elimination. Reactivity: formaldehyde > aldehydes > ketones (alkyl +I donation + steric hindrance in ketones); among aldehydes aliphatic > aromatic (benzaldehyde resonance-stabilised carbonyl)."
      ], bullets: [
        "α-H acidity (pK_a ≈ 20) enables enolate chemistry (aldol). No α-H (benzaldehyde, formaldehyde, pivaldehyde) blocks aldol.",
        "Distinguish aldehyde/ketone: Tollens' [Ag(NH₃)₂]⁺ silver mirror & Fehling's (Cu₂O red ppt) positive only for aldehydes (aromatic aldehydes: Tollens yes, Fehling no).",
        "Reduction full: Wolff–Kishner (NH₂NH₂/KOH/Δ, basic) & Clemmensen (Zn–Hg/HCl) convert C=O → CH₂."
      ]},
      { h: "4. Aldol, Cannizzaro, haloform — the named trio", body: [
        "<b>Aldol condensation:</b> dilute base removes α-H → enolate attacks another molecule's carbonyl → β-hydroxy aldehyde/ketone (aldol), dehydrates on heating to α,β-unsaturated carbonyl (crotonaldehyde pattern). Needs α-H. <b>Cannizzaro:</b> no α-H aldehydes with conc. KOH disproportionate: one molecule oxidised (carboxylate), one reduced (alcohol) — crossed version with formaldehyde oxidises the partner preferentially (formaldehyde reduces others). <b>Haloform:</b> methyl ketones (and ethanol/acetaldehyde oxidised in situ) with I₂/NaOH give yellow CHI₃ ppt + carboxylate (successive α-iodination then C–C cleavage) — both a test and a degradation route."
      ], formula: "2CH_3CHO\\xrightarrow{\\text{dil. }OH^-}CH_3CH(OH)CH_2CHO\\xrightarrow{-H_2O}CH_3CH{=}CHCHO" },
      { h: "5. Carboxylic acids: strength factors", body: [
        "Acidity (pK_a acetic 4.74) from carboxylate resonance (charge over two O atoms). Electron-withdrawing α-substituents raise K_a (ClCH₂COOH pK_a 2.87 > CH₃COOH > CH₃CH₂COOH slightly) by −I stabilising the anion; effect decays with distance (Cl₃C > Cl₂CH > ClCH₂ acetic). Unsaturation α to COOH (acrylic) also withdraws. Reactions: salts with bases, esterification with alcohols (acid catalyst, equilibrium — Fischer), decarboxylation (soda lime Δ → alkane with one C less), HVZ α-halogenation via acid halide (enol bromination). Acid chlorides/anhydrides/esters/amides form the derivative ladder of reactivity (acid chloride most reactive to nucleophiles)."
      ], bullets: [
        "Benzoic acid (pK_a 4.20) > acetic acid: phenyl −I/ring stabilises benzoate vs alkyl +I destabilising acetate.",
        "p-Nitrobenzoic > benzoic > p-methylbenzoic: substituent effects transmit through ring resonance/induction."
      ]}
    ],
    misconceptions: [
      "'Phenol is an alcohol like ethanol' — phenoxide resonance makes it ~10⁶× more acidic and ring-activating; Lucas test doesn't apply.",
      "'All carbonyls give Tollens' test' — ketones are negative; even aromatic aldehydes fail Fehling's though pass Tollens'.",
      "'Aldol works for benzaldehyde' — no α-H; it undergoes Cannizzaro instead."
    ],
    summary: ["Acidities: RCOOH > PhOH > H₂O > ROH (anion resonance vs +I).", "Phenol: o/p activated, Br₂→tribromo, Reimer–Tiemann→salicylaldehyde.", "Carbonyl Nu-addition: aldehyde>ketone; derivatives identify; WK/Clemmensen reduce to CH₂.", "α-H chemistry: aldol (needs α-H); Cannizzaro (no α-H); haloform (CH₃CO–)."]
  };

  C["organic-nitrogen"] = {
    intro: "Amines bring nitrogen's lone pair into organic reactions: basicity patterns inverted by solvation, clean class-distinguishing tests, and diazonium salts — the synthetic Swiss-army intermediates of aromatic chemistry.",
    formulas: [
      ["Aqueous basicity (alkyl)", "(C_2H_5)_2NH>(C_2H_5)_3N>C_2H_5NH_2>NH_3"],
      ["Diazonium formation", "ArNH_2\\xrightarrow{NaNO_2/HCl,\\ 273-278K}ArN_2^+Cl^-+2H_2O"],
      ["Hinsberg distinction", "1°:KOH-soluble sulphonamide;\\ 2°:insoluble;\\ 3°:no reaction"]
    ],
    sections: [
      { h: "1. Classes, preparation, structure", body: [
        "1°/2°/3° by N-substitution (plus quaternary ammonium salts). Pyramidal N with lone pair (rapid inversion racemises chiral amines). Preparations: nitro reduction (Sn/HCl, Fe/HCl, H₂/Pt — aniline-industry route), ammonolysis of alkyl halides (over-alkylation mixture problem: excess NH₃ favours 1°), Gabriel phthalimide synthesis (pure 1° aliphatic amines only — phthalimide N-alkylation then hydrolysis; fails for aryl halides), amide reduction (LiAlH₄), reductive amination of carbonyls. Aromatic amines mainly from nitro-arene reduction."
      ]},
      { h: "2. Basic character — the three-way tug", body: [
        "Availability of the lone pair (inductive donation raises, conjugation lowers), solvation of the conjugate ammonium ion (more N–H bonds = better H-bond stabilisation in water), and steric hindrance oppose each other. In water (JEE Main's frame): secondary > tertiary > primary > NH₃ for ethyl series; methyl series: (CH₃)₂NH > (CH₃)₃N > CH₃NH₂ > NH₃. Gas phase (no solvent): 3° > 2° > 1° > NH₃ (pure inductive). Aniline is far weaker (pK_b ≈ 9.4 vs ~3.5 alkyl): lone pair delocalised into ring (resonance), and anilinium ion loses that stabilisation. Substituent effects: p-NO₂ weakens, p-CH₃ strengthens aniline basicity."
      ], formula: "\\text{aniline }pK_b\\approx9.4\\ \\ll\\ \\text{alkyl amines }pK_b\\approx3\\text{–}4" },
      { h: "3. Distinguishing 1°, 2°, 3° amines", body: [
        "<b>Hinsberg</b> (PhSO₂Cl/KOH): 1° → sulphonamide with acidic N–H, dissolves in KOH; 2° → sulphonamide without N–H, KOH-insoluble; 3° → no reaction. <b>Nitrous acid</b> (273 K): 1° → diazonium salt (effervescence of N₂ on warming; couples with alkaline β-naphthol); 2° → yellow oily N-nitrosoamine (insoluble); 3° → clear solution (ammonium salt formation, no reaction). <b>Carbylamine</b> (CHCl₃/KOH): 1° amines only give foul isocyanide smell. These three tests together identify any amine class — JEE Main favourites."
      ], bullets: [
        "Primary aromatic + HNO₂ at 273–278 K = diazotisation (ice-cold, excess acid controls temperature).",
        "2° amine + HNO₂ yellow oil that turns green with phenol/H₂SO₄ (Liebermann nitroso test)."
      ]},
      { h: "4. Diazonium salts: the synthetic hub", body: [
        "Benzenediazonium chloride replaces −NH₂ by almost anything: Cl (Sandmeyer, CuCl/HCl), Br (CuBr/HBr), CN (CuCN/KCN → nitrile → acid chain extension), F (Balz–Schiemann via BF₄⁻ pyrolysis — the practical aryl-F route), OH (warm water → phenol), H (hypophosphorous acid/ethanol — deamination trick), I (KI directly). Coupling: diazonium + phenol/aniline (alkaline/mildly acidic) → azo dyes (methyl orange, Congo red — NCERT structures) with −N=N− chromophore, electrophilic substitution at activated ring. Diazonium stability: only aromatic diazonium salts are isolable (resonance with ring); aliphatic diazonium loses N₂ instantly to carbocations."
      ], formula: "ArN_2^+\\xrightarrow{CuCN/KCN}ArCN\\xrightarrow{H_3O^+}ArCOOH\\ \\text{(one-carbon homologation)}" },
      { h: "5. Worked example — plan a synthesis", body: [
        "make chlorobenzene from benzene? Direct Cl₂/FeCl₃ works. Make bromobenzene from aniline? Diazotise (NaNO₂/HCl, 0–5 °C) then Sandmeyer CuBr/HBr. Make benzoic acid from aniline? Diazotise → CuCN/KCN → ArCN → hydrolysis. The pattern to memorise: <b>aniline → diazonium → CN → COOH</b> lengthens by one carbon; <b>aniline → diazonium → H</b> erases NH₂ after it directed a substitution (blocking-group strategy)."
      ]}
    ],
    misconceptions: [
      "'More alkyl groups always = stronger base (aqueous)' — solvation reverses tertiary below secondary in water; only gas phase is monotonic.",
      "'Aniline is a strong base like ethylamine' — ring conjugation drops pK_b by ~6 units.",
      "'Diazonium salts are stable reagents' — keep at 273–278 K in solution; warm = phenol + N₂."
    ],
    summary: ["1°/2°/3° by substitution; Gabriel gives pure 1° aliphatic; nitro reduction is aromatic route.", "Aqueous basicity 2°>3°>1°>NH₃ (solvation); aniline feeble (resonance).", "Class tests: Hinsberg solubility, HNO₂ behaviour, carbylamine (1° only).", "Diazonium (273 K) → Sandmeyer replacements & azo coupling; ArCN→ArCOOH homologation."]
  };

  C["biomolecules"] = {
    intro: "Carbohydrates, proteins, vitamins and nucleic acids are NCERT's descriptive-biology chemistry: structures of glucose/fructose and DNA, protein hierarchy, and deficiency facts. Mostly precise recall — learn the named structures and linkages.",
    formulas: [
      ["Disaccharide linkages", "\\text{sucrose: Glc}(\\alpha1\\!\\leftrightarrow\\!2\\beta)\\text{Fru; lactose: Gal}(\\beta1\\!\\to\\!4)\\text{Glc; maltose: Glc}(\\alpha1\\!\\to\\!4)\\text{Glc}"],
      ["DNA base pairing", "A{=}T\\ (2\\ H\\text{-bonds}),\\quad G{\\equiv}C\\ (3\\ H\\text{-bonds})"]
    ],
    sections: [
      { h: "1. Carbohydrates", body: [
        "Polyhydroxy aldehydes (aldoses) or ketones (ketoses). Monosaccharides: glucose (aldose; open-chain Fischer CHO→CH₂OH with 4 chiral centres; cyclic hemiacetal pyranose form predominates, α/β anomers at C1), fructose (ketose at C2, sweetest natural sugar, furanose ring in sucrose). Reducing sugars (free anomeric carbon: glucose, fructose, maltose, lactose) reduce Tollens'/Fehling's; sucrose is non-reducing (both anomeric carbons locked in the glycosidic bond). Oligosaccharides covered: sucrose (Glc α1↔β2 Fru — from cane), lactose (Gal β1→4 Glc — milk sugar), maltose (Glc α1→4 Glc — starch degradation). Polysaccharides: starch = amylose (α1→4 helical, iodine blue-black) + amylopectin (α1→6 branches); cellulose = β1→4 straight chains H-bonded into fibres (wood/cotton, indigestible to humans — no cellulase)."
      ], bullets: [
        "Glucose reactions (NCERT): HI/red P → n-hexane (straight chain proof), HNO₃ → saccharic acid (both ends oxidised: aldehyde at C1, 1° alcohol at C6), Br₂ water → gluconic acid (aldehyde only).",
        "Invert sugar: sucrose hydrolysis (Glc+Fru) rotates opposite — name origin."
      ]},
      { h: "2. Proteins and enzymes", body: [
        "α-Amino acids (NH₂–CHR–COOH; glycine achiral, others L-configured in nature) exist as zwitterions ⁺H₃N–CHR–COO⁻. Peptide (amide) bond links carboxyl to amino with partial double-bond character (planar, trans). Structure levels: 1° sequence; 2° α-helix/β-pleated sheet (backbone H-bonds); 3° overall fold (disulfide bridges, hydrophobic core, ionic/H-bonds — insulin, myoglobin); 4° subunit assembly (haemoglobin α₂β₂). Denaturation (heat, pH extremes, alcohol) destroys 2°–4° structure (activity lost, 1° intact — boiled egg white). Enzymes are globular protein catalysts: active-site specificity (lock-and-key model NCERT), lowered E_a, biological catalysts of extreme selectivity (invertase, pepsin — pH optima)."
      ], bullets: [
        "Essential amino acids (not synthesised: leucine, lysine… mnemonic lists) must come from diet; fibrous (keratin, collagen) vs globular (enzymes, albumin soluble/coagulable).",
        "Denaturation ≠ hydrolysis: peptide bonds survive boiling; digestion hydrolyses them chemically."
      ]},
      { h: "3. Vitamins and hormones (general)", body: [
        "Water-soluble (B-complex, C — excess excreted, deficiency common: B₁ beriberi, B₃ pellagra, C scurvy) vs fat-soluble (A, D, E, K — stored in liver/fat, toxicity possible: A night blindness, D rickets/osteomalacia, K clotting). Hormones as chemical messengers: peptide (insulin — regulates blood glucose, from pancreas β-cells; deficiency → diabetes), amine-derived (adrenaline/epinephrine, thyroxine — iodine-containing, metabolic rate), steroid (testosterone, oestradiol, cortisol — lipid-derived, nuclear receptors). JEE Main asks identity↔function/deficiency matching — build that table."
      ]},
      { h: "4. Nucleic acids: DNA & RNA", body: [
        "Nucleotides = nucleoside (sugar + base) + phosphate. Bases: purines A, G; pyrimidines C, T (DNA) / U (RNA). DNA: two antiparallel strands, sugar–phosphate backbone outside, bases inside paired A=T (2 H-bonds), G≡C (3 H-bonds), right-handed double helix (Watson–Crick) — genetic blueprint stored in nucleus, stable (T not U; 2′-OH absent). RNA: single-stranded, ribose (2′-OH), uracil for thymine; functions: mRNA (message), tRNA (adaptor), rRNA (ribosome scaffold/catalyst). Primary vs secondary distinction: DNA stores information; RNA expresses it via transcription→translation."
      ]},
      { h: "5. Worked example — reducing or not?", body: [
        "Sucrose + Tollens' reagent: no reaction (non-reducing — anomeric carbons of both units are engaged/glucosidic-locked). Hydrolyse first (dil. acid/invertase) → glucose + fructose: now positive (free aldehyde/hemiacetal equilibria). Maltose and lactose stay positive untreated (one anomeric carbon free). Question pattern: 'which disaccharide does NOT reduce Fehling's?' — sucrose, every time, for the locked-anomeric reason."
      ]}
    ],
    misconceptions: [
      "'Fructose is non-reducing because it's a ketone' — in alkaline test conditions it isomerises (Lobry de Bruyn) and reduces; ketoses still answer Tollens'/Fehling's.",
      "'Denatured protein is digested protein' — denaturation unfolds (structure loss); digestion hydrolyses peptide bonds.",
      "'DNA and RNA differ only in sugar' — base (T/U), strandedness, location and function all differ too."
    ],
    summary: ["Glucose aldose (pyranose), fructose ketose (furanose in sucrose); sucrose non-reducing (locked anomers).", "Starch α-linkages (digestible), cellulose β1→4 fibres (not).", "Protein 1°→4° hierarchy; denaturation loses 2°–4° only; enzymes = specific globular catalysts.", "DNA double helix A=T, G≡C (2′deoxy, T); RNA single (ribose, U) — store vs express."]
  };

  C["practical-chemistry"] = {
    intro: "Practical Chemistry is the lab counterpart of the theory syllabus: detect elements and functional groups, prepare named compounds, titrate with permanganate, analyse salts by group reagents, and measure two enthalpies plus two named investigations (colloids, iodide kinetics).",
    formulas: [
      ["Oxalic–permanganate", "2MnO_4^-+5C_2O_4^{2-}+16H^+\\rightarrow2Mn^{2+}+10CO_2+8H_2O\\ (60\\text{–}70^\\circ C)"],
      ["Mohr's salt titration", "MnO_4^-+5Fe^{2+}+8H^+\\rightarrow Mn^{2+}+5Fe^{3+}+4H_2O"],
      ["Neutralisation enthalpy", "\\Delta H_{neut}^{strong}\\approx-57.1\\ \\text{kJ mol}^{-1}\\ \\text{per equivalent}"]
    ],
    sections: [
      { h: "1. Detection: extra elements & functional groups", body: [
        "Extra elements (N, S, halogens) by Lassaigne extract — see Purification chapter §2 for test chemistry. Functional groups: <b>alcohols</b> — Na metal effervescence (H₂), Lucas turbidity timing by class; <b>phenols</b> — FeCl₃ violet, bromine water white ppt; <b>aldehydes</b> — Tollens' silver mirror, Fehling's red Cu₂O (aliphatic), 2,4-DNP orange ppt (both carbonyl types); <b>ketones</b> — 2,4-DNP positive, Tollens'/Fehling negative; <b>carboxyl</b> — NaHCO₃ brisk CO₂, litmus red; <b>amines</b> — HCl salt formation (water-soluble), HNO₂ class behaviour, carbylamine for 1°. Unsaturation: Br₂/CCl₄ decolourisation, Baeyer dilute alkaline KMnO₄ purple→brown MnO₂."
      ], bullets: [
        "Carbonyl (2,4-DNP) first narrows to aldehyde/ketone; Tollens'/Fehling split them.",
        "Phenolic –OH vs alcoholic –OH: FeCl₃ violet + NaOH solubility (phenol) vs Na-metal only (both) separates."
      ]},
      { h: "2. Named preparations — chemistry involved", body: [
        "<b>Mohr's salt</b> FeSO₄·(NH₄)₂SO₄·6H₂O: dissolve FeSO₄ + (NH₄)₂SO₄ equimolar in hot water, crystallise on cooling (double salt — definite composition, purer/more stable in air than FeSO₄ alone). <b>Potash alum</b> K₂SO₄·Al₂(SO₄)₃·24H₂O: hot saturated mixed solution crystallisation (double salt, octahedral crystals). <b>Acetanilide:</b> aniline + acetic anhydride (acetylation protects –NH₂, moderating ring activation). <b>p-Nitroacetanilide:</b> nitration of acetanilide (o/p-director → para mainly, sterics) then hydrolysis if p-nitroaniline wanted. <b>Aniline yellow:</b> diazotise aniline (0–5 °C) + couple with aniline (acidic) → p-aminoazobenzene (azo dye formation). <b>Iodoform:</b> ethanol/methyl ketone + I₂/NaOH → CHI₃ yellow ppt (haloform cleavage, §Organic Oxygen)."
      ]},
      { h: "3. Titrimetry: indicators & permanganate", body: [
        "Indicators by pH range: methyl orange (3.1–4.4, strong acid–weak base), phenolphthalein (8.2–10, weak acid–strong base), methyl red intermediate. <b>Oxalic acid vs KMnO₄</b> (warm 60–70 °C; Mn²⁺ autocatalyst; endpoint first permanent pink ~30 s): 2:5 stoichiometry above — hot titration prevents MnO₂ side-reaction. <b>Mohr's salt vs KMnO₄</b> (acidified with dil. H₂SO₄, never HCl — Cl⁻ would be oxidised): 1:5, endpoint faint pink persists."
      ], formula: "\\text{eq. wt. KMnO}_4=\\frac{M}{5}\\ (\\text{acid medium}),\\qquad \\text{oxalic acid}=\frac{M}{2}" },
      { h: "4. Salt analysis: cations & anions", body: [
        "Systematic qualitative analysis (soluble salts; insoluble excluded per syllabus). <b>Cations:</b> Pb²⁺ (white PbCl₂ with dil. HCl, dissolves hot), Cu²⁺ (blue solution; excess NH₄OH deep blue), Al³⁺/Fe³⁺ (group III: NH₄OH ppt — Al white gelatinous, Fe³⁺ reddish-brown), Ni²⁺ (group IV ammoniacal H₂S black NiS; dimethylglyoxime red in tests), Zn²⁺ (group IV/V white Zn(OH)₂ soluble excess), Ca²⁺/Mg²⁺ (group VI: (NH₄)₂CO₃ white ppt; Mg flame/Na₂HPO₄ white), NH₄⁺ (warm with NaOH → pungent NH₃, turns moist red litmus blue). <b>Anions:</b> CO₃²⁻ (dil. acid effervescence, limewater milky), S²⁻ (rotten-egg H₂S; lead acetate paper black), SO₄²⁻ (BaCl₂/HCl white BaSO₄ insoluble), NO₃⁻/NO₂⁻ (brown-ring Fe²⁺/conc. H₂SO₄; iodide–starch distinguishes), Cl⁻ (AgNO₃ white, NH₃-soluble), Br⁻ (cream, sparingly soluble), I⁻ (yellow AgI, NH₃-insoluble). Group logic (H₂S in acid vs ammoniacal) is the organising principle — learn reagent→group→colour, not isolated facts."
      ], bullets: [
        "NH₄⁺ test caveat: warm gently with NaOH — smell NH₃ before adding group reagents that contain NH₄⁺.",
        "Fe³⁺ vs Al³⁺ (group III): NaOH excess — Al dissolves (amphoteric), Fe(OH)₃ stays reddish-brown."
      ]},
      { h: "5. Enthalpy & kinetics/colloid experiments", body: [
        "<b>Enthalpy of solution of CuSO₄:</b> dissolve known mass in calorimeter water, record ΔT, ΔH_sol = −mcΔT/n (exothermic, ΔT rises; sign by system convention in report). <b>Enthalpy of neutralisation</b> strong acid–strong base: mixing equimolar HCl/NaOH in insulated cup gives ≈ −57.1 kJ per mole of water formed (H⁺+OH⁻→H₂O essentially — nearly constant for strong–strong pairs). <b>Sols:</b> lyophilic (starch/gelatin in water: reversible, solvent-loving, stable) vs lyophobic (As₂S₃/Au sol: irreversible, coagulated by electrolytes per Hardy–Schulze valence rule). <b>Iodide–peroxide kinetics:</b> 2I⁻ + H₂O₂ + 2H⁺ → I₂ + 2H₂O run at room T, rate followed by thiosulfate titration of liberated I₂ at intervals (or starch-clock timing) — vary [I⁻]/[H₂O₂] to extract order in each."
      ]}
    ],
    misconceptions: [
      "'Phenolphthalein works for HCl–NaOH and CH₃COOH–NaOH equally' — weak-acid titrations need phenolphthalein (basic endpoint); methyl orange endpoint would come early.",
      "'KMnO₄ titration can use HCl acidification' — chloride is oxidised to Cl₂; always dil. H₂SO₄.",
      "'Lyophilic sols coagulate with a pinch of salt' — they need large electrolyte amounts/alcohol; lyophobic sols coagulate readily."
    ],
    summary: ["Detect: Lassaigne (N/S/X), functional-group spot tests (FeCl₃, Tollens, 2,4-DNP, NaHCO₃…).", "Preparations: Mohr salt & potash alum (double salts), acetanilide→p-nitro, aniline yellow (azo), iodoform.", "KMnO₄ titrations: oxalic (2:5, warm), Mohr's salt (1:5, H₂SO₄ only).", "Salt analysis by groups (cation ppt colours, anion ppt/effervescence/rings); ΔH_neut ≈ −57.1 kJ/eq; sols & I⁻/H₂O₂ kinetics."]
  };

  if (typeof module !== "undefined" && module.exports) module.exports = g.JEE_CHAPTERS;
})(typeof window !== "undefined" ? window : globalThis);
