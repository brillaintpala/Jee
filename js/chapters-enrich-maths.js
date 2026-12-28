/* JEE NOTES — depth layer (Mathematics). Original enrichment sections appended to
   every Mathematics chapter: Allen/Bansal/Resonance module patterns — multi-step
   archetypes, condition-checking, and the equality/edge cases coaching material
   drills at length. See docs/source-library-map.md. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});
  function add(slug, sections, misc, formulas) {
    var ch = C[slug]; if (!ch) return;
    ch.sections = ch.sections.concat(sections);
    if (misc) ch.misconceptions = (ch.misconceptions || []).concat(misc);
    if (formulas) ch.formulas = (ch.formulas || []).concat(formulas);
  }

  add("sets-relations-functions", [
    { h: "Depth layer I — relations taxonomy & function algebra", body: [
      "Modules drill this as classification speed: (1) *relations*: reflexive/symmetric/transitive checks done element-wise, equivalence relations (all three), equivalence classes partitioning a set, and counting relations on an n-element set (2^(n²) total, 2^(n(n+1)/2) reflexive…); (2) *functions*: one-one/many-one, onto via range = codomain, bijective ⟺ invertible, composites and inverses with domain tracking (f∘g domain = {x ∈ dom g : g(x) ∈ dom f}); (3) *graphs & transformations*: |f(x)|, f(|x|), shifts/reflections read off the parent graph; (4) *greatest/least traces*: floor/ceiling and fractional-part graphs, periodicities (lcm of periods reasoning). Set algebra (De Morgan, Venn counting with inclusion–exclusion) runs underneath."
    ], bullets: [
      "Equivalence = reflexive + symmetric + transitive (check all three, in that order).",
      "f bijective ⟺ f⁻¹ exists; solve y = f(x) for x and verify domain.",
      "Domain of composite: restrict by *both* functions; codomain of outer applies after inner.",
      "Inclusion–exclusion: |A∪B| = |A| + |B| − |A∩B| (extend carefully to three sets)."
    ], formula: "n(A\\times B)=|A|\\cdot|B|,\\qquad |A\\cup B|=|A|+|B|-|A\\cap B|,\\qquad \\text{dom}(f\\circ g)" },
    { h: "Depth layer II — worked level-2 example", body: [
      "On R = {(a,b) : a,b ∈ ℤ, a − b even} — wait, on ℤ: reflexive (a−a = 0 even ✓), symmetric (a−b even ⇒ b−a even ✓), transitive (sum of evens even ✓) ⇒ equivalence relation; classes are the evens and odds. Modules pick parity/mod relations because the three checks can be done by *parity algebra* in one line each. Contrast R = {(a,b) : a ≤ b} on a set: reflexive ✓, transitive ✓, symmetric ✗ (unless a = b) — a partial order, not equivalence.",
      "Function composite domain trap: f(x) = 1/√(x−1), g(x) = x². dom g = ℝ; f∘g needs x² − 1 > 0 ⇒ |x| > 1 (strict, √ denominator): domain (−∞, −1) ∪ (1, ∞). The inner function's output must lie in the outer's domain — modules set this exact nesting to catch students who compose formally and restrict never."
    ], bullets: ["Parity/mod arithmetic proves equivalence properties in one line each.", "Composite domain: inner first, then filter through outer's domain."] }
  ], ["'Reflexive + transitive implies symmetric' — no; all three are independent checks.", "'f∘g and g∘f have the same domain/range' — neither need match; composition is not commutative."],
  [["Equivalence checks", "\\text{refl.}+\\text{symm.}+\\text{trans.}=\\text{equivalence}"]]);

  add("complex-numbers-quadratics", [
    { h: "Depth layer I — roots technology & Argand geometry", body: [
      "Modules (Bansal: 54 pp Quadratics + 66 pp Complex) merge the two units into one toolkit. *Quadratic technology*: discriminant analysis for root nature/location (roots on same side of a number, in an interval, on opposite sides of 0 via sign of c/a), α+β and αβ transformations (α²+β², 1/α+1/β, new quadratic with roots α²,β² by resultant), AM–GM inequality forms, and higher-degree symmetric reductions. *Complex technology*: modulus/argument algebra, z + z̄ and z·z̄ as real conjugates, principal argument range care, rotation by multiplication (multiplying by e^{iθ} rotates; the Argand point (z−z₀)/(z₁−z₂) geometry — collinearity/equiangularity tests), De Moivre and nth roots, and the locus classics |z − z₁| ± |z − z₂| = const (ellipse/hyperbola via focal definition) plus |z − z₁| = |z − z₂| ⟺ perpendicular bisector (straight line)."
    ], bullets: [
      "Root location: sign of f at the point + discriminant + vertex position.",
      "α², β² as roots: new quadratic x² − (α²+β²)x + α²β² = 0 with sums from the old coefficients.",
      "(z − a)/(z − b) purely imaginary ⟺ points collinear with a, b on a line through them — argument difference = π/2.",
      "|z₁ − z|| + |z₂ − z| = 2a (> d) ⇒ ellipse with foci z₁, z₂ (foci distance d)."
    ], formula: "\\alpha+\\beta=-\\frac{b}{a},\\ \\alpha\\beta=\\frac{c}{a},\\qquad |z-z_1|+|z-z_2|=2a\\Rightarrow\\text{ellipse}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Roots of x² − 5x + 6 = 0 are 2, 3. Quadratic with roots α², β²: sum = 4 + 9 = 13, product = 36 ⇒ x² − 13x + 36 = 0. The transformation drill generalises (1/α, 1/β ⇒ reciprocal polynomial coefficients swap). Interval version: show both roots of x² − 2x − 3 = 0 lie outside (0, 2): f(0) = −3 < 0 and f(2) = −3 < 0 with vertex at x = 1 inside — both roots on opposite sides of the interval (product of roots −3 < 0 seals it).",
      "Locus: |z − 3| + |z + 3| = 10. Foci at (±3, 0), 2a = 10 ⇒ a = 5, c = 3, b² = a² − c² = 16 ⇒ x²/25 + y²/16 = 1. If instead |z − 3| − |z + 3| = ±10, hyperbola x²/25 − y²/16 = 1; if the constant were 6 (= focal distance), the locus degenerates to the rays beyond the foci — the boundary cases modules plant. And |z − 3| = |z + 3| gives the y-axis (perpendicular bisector), the straight-line member of the family."
    ], bullets: ["Sum/difference loci: ellipse / hyperbola / degenerate rays by comparing constant with focal distance.", "Pure-imaginary ratio tests collinearity; pure-real ratio tests equal-modulus geometry."] }
  ], ["'Roots lie in an interval iff D > 0 and f(ends) > 0' — also need the vertex inside the interval.", "'arg(z₁z₂) = arg z₁ + arg z₂ always' — only modulo 2π; principal values may differ by ±2π."],
  [["Root location & loci", "\\text{f}(x_0)\\text{ sign}+D+\\text{vertex},\\qquad |z-z_1|\\pm|z-z_2|=\\text{const}"]]);

  add("matrices-determinants", [
    { h: "Depth layer I — rank-of-thinking, adjugate, system consistency", body: [
      "The 69-page module treatment emphasises: (1) *determinant evaluation technology*: row/column operations to triangular, factor extraction, Vandermonde patterns, periodicity in trigonometric determinants, and properties (det(AB) = det A det B, det(Aᵀ) = det A, det(kA) = kⁿdet A for n×n); (2) *inverse/adjugate*: A⁻¹ = adj(A)/det A, AA⁻¹ = I checks, Cayley–Hamilton uses (verify a matrix satisfies its characteristic equation; compute powers/inverses), inverse of elementary shapes (reflection, rotation matrices); (3) *systems*: unique/no/infinite solutions via determinants and augmented-matrix consistency (D, Dx, Dy, Dz analysis with the D = 0 degenerate cases handled by rank comparison, never by division)."
    ], bullets: [
      "det(kA) = kⁿ det A (n = order) — the most-missed scaling fact.",
      "D ≠ 0 ⇒ unique solution (Cramer valid); D = 0 needs Dx, Dy, Dz + rank reasoning.",
      "Adjugate trick: (adj A) with cofactors transposed; A·adj(A) = det(A) I always.",
      "Singular ⟺ det = 0 ⟺ no inverse ⟺ rows linearly dependent."
    ], formula: "A^{-1}=\\frac{\\text{adj}(A)}{\\det A},\\qquad \\det(kA)=k^{n}\\det A,\\qquad A\\cdot\\text{adj}(A)=(\\det A)I" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Cayley–Hamilton in miniature: A = [[1,2],[3,4]] has det = −2, tr = 5, characteristic λ² − 5λ − 2 = 0, so A² − 5A − 2I = 0. Verify: A² = [[7,10],[15,22]] and 5A + 2I = [[7,10],[15,22]] ✓. Rearranged, A² − 5A = 2I ⇒ A(A − 5I) = 2I ⇒ A⁻¹ = (A − 5I)/2 = [[−2,1],[1.5,−0.5]]. Cross-check with adjugate: A⁻¹ = adj(A)/det(A) = (1/−2)[[4,−2],[−3,1]] = [[−2,1],[1.5,−0.5]] ✓. Modules use Cayley–Hamilton exactly this way to extract inverses and reduce higher powers without cofactor drudgery.",
      "System: x + y + z = 6, x − y + z = 2, 2x + y − z = 1. D = |1 1 1; 1 −1 1; 2 1 −1| = 1(1−1) − 1(−1−2) + 1(1+2) = 0 + 3 + 3 = 6 ≠ 0 ⇒ unique. Dx = |6 1 1; 2 −1 1; 1 1 −1| = 6(1−1) − 1(−2−1) + 1(2+1) = 0 + 3 + 3 = 6 ⇒ x = 1. Similarly y = 2, z = 3 (check: 1+2+3 = 6 ✓). The degenerate D = 0 branch (no vs infinite solutions) is where modules concentrate marks."
    ], bullets: ["Cayley–Hamilton converts matrix powers into linear combinations of I and A.", "Check solutions by substitution — 10 seconds that save the question."] }
  ], ["'det(A + B) = det A + det B' — determinants do not distribute over addition.", "'D = 0 ⇒ no solution' — could be infinitely many; compare augmented rank (Dx, Dy, Dz pattern)."],
  [["Inverse & consistency", "A^{-1}=\\text{adj}(A)/\\det A,\\qquad D\\ne0\\Rightarrow\\text{unique}"]]);

  add("permutations-combinations", [
    { h: "Depth layer I — counting frameworks & selection patterns", body: [
      "Modules drill *model selection* over formula recall: (1) *multiplication/addition principles* dissected by whether choices are independent or exclusive; (2) *circular permutations* (n−1)! with necklace/bracelet halving for reflections; (3) *selection with repetition* — stars and bars C(n+r−1, r) for identical objects, and the identical-vs-distinct object matrix (n objects → r places with repetition n^r; without, P(n,r)/C(n,r)); (4) *constrained counting*: gaps method for non-adjacent selection, block method for together, inclusion–exclusion for 'at least one', derangements !n = n!Σ(−1)^k/k!, and dictionary-rank of permutations (factorial number system) — a coaching favourite because it is algorithmic."
    ], bullets: [
      "Circular: (n−1)! (fix one person's seat); garland/necklace: (n−1)!/2.",
      "Stars and bars: solutions of x₁+…+x_r = n (non-negative integers) = C(n+r−1, r).",
      "Gaps method: select non-adjacent items by placing selected first, then choose gaps.",
      "Derangements: !n = n!(1 − 1 + 1/2! − 1/3! + …); !4 = 9, !5 = 44."
    ], formula: "(n-1)!,\\qquad \\binom{n+r-1}{r}\\text{ (stars-bars)},\\qquad !n=n!\\sum_{k=0}^{n}\\frac{(-1)^k}{k!}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Rank drill (distinct letters C, D, E, O): find the dictionary rank of EDCO among its 24 permutations. Count *smaller* words block by block. First letter: letters smaller than E are C and D — 2 blocks × 3! = 12 words start smaller. Second letter D (remaining C, D, O): smaller available letter is C — 1 block × 2! = 2 words. Third letter C (remaining C, O): no smaller available letter — 0. Fourth letter O: forced. Rank = 12 + 2 + 1 = 15 (the +1 is EDCO itself). Block sizes are factorials of remaining letters — the factorial number system in action; re-sum the blocks (12 + 2 + 1 + remaining 9 = 24 ✓) to self-check.",
      "Stars and bars in costume: number of non-negative integer solutions of x + y + z = 10 is C(12, 2) = 66 (12 positions choose 2 separators). Constrained version (x ≥ 1): substitute x′ = x − 1 ⇒ sum 9 over three variables = C(11, 2) = 55. The substitution-before-counting reflex is exactly what modules train."
    ], bullets: ["Rank: subtract whole blocks (factorials) letter by letter.", "Lower bounds on variables: shift variables first, then stars-and-bars."] }
  ], ["'Circular arrangements = n!' — fixing one seat removes the rotational symmetry: (n−1)!.", "'Identical objects permute like distinct ones' — divide by factorials of identical groups (or use stars-bars)."],
  [["Counting frameworks", "\\text{circular}=(n-1)!,\\quad \\text{stars-bars}=\\binom{n+r-1}{r},\\quad !n=\\text{derangements}"]]);

  add("binomial-theorem", [
    { h: "Depth layer I — general term, middle term, divisibility & sums", body: [
      "Modules (43 pp Bansal + Resonance sheets) drill: (1) *general term* T_{r+1} = C(n,r)x^(n−r)a^r as the universal extractor — 'term independent of x' problems set T_{r+1} exponent to zero; (2) *greatest term* via ratio T_{r+1}/T_r ≥ 1 (and the two-equal-terms edge case); (3) *divisibility & remainders* (rewrite base as multiple ± 1, expand, drop multiples); (4) *sum identities*: ΣC(n,r) = 2ⁿ, Σ(−1)^r C(n,r) = 0, coefficient extraction by substituting x = 1, −1, i; (5) *multinomial and (1+x)²ⁿ middle-term* results; (6) divisibility of 2ⁿ-type expressions using (1±1)ⁿ splits."
    ], bullets: [
      "Term independent of x: equate exponent of x in T_{r+1} to 0 and solve for r.",
      "Greatest term: T_{r+1}/T_r ≥ 1 ⟺ r ≤ (n+1)p/(p+q)-style bounds — solve the inequality, don't guess.",
      "Remainder via (kn ± 1)ⁿ expansion: keep only the constant term after binomial expansion.",
      "ΣC(n,r)(−1)^r = 0 (n ≥ 1) from (1−1)ⁿ."
    ], formula: "T_{r+1}=\\binom{n}{r}x^{n-r}a^{r},\\qquad \\sum\\binom{n}{r}=2^n,\\qquad \\sum(-1)^r\\binom{n}{r}=0" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Term independent of x in (x² + 1/(2x))¹⁰… take (2x − 1/(2x))⁸… clean canonical: (x + 1/x²)⁹: T_{r+1} = C(9,r)x^(9−r)·x^(−2r); exponent 9 − 3r = 0 ⇒ r = 3 ⇒ term = C(9,3) = 84. The exponent equation is the whole method — modules vary the powers to force writing T_{r+1} explicitly every time.",
      "Remainder: 2¹⁰⁰ mod 7. 2³ = 8 ≡ 1 (mod 7) ⇒ 2¹⁰⁰ = 2^(99+1) ≡ 2 ⇒ remainder 2. In expansion clothing: (7+1)³³·2 … the cycle method *is* binomial with (1+7) — modules teach both notations for the same trick. Coefficient extraction companion: coefficient of x² in (1+x)⁵(1−x)⁷ = coeff in (1+x)⁵ minus shifted — expand to second order using C(n,r) small cases rather than full products."
    ], bullets: ["Write T_{r+1} with exponent as linear function of r; set conditions on r.", "Cycles mod m are binomial expansions in disguise — use whichever is faster."] }
  ], ["'Middle term = greatest term always' — greatest term needs the ratio test; it is often not the middle term.", "'Coefficient of x^r in (1+x)ⁿ is r-th term' — indexing: coefficient of x^r is C(n,r), the (r+1)-th term."],
  [["General term & sums", "T_{r+1}=\\binom{n}{r}x^{n-r}a^r,\\qquad \\sum\\binom{n}{r}(-1)^r=0"]]);

  add("sequence-series", [
    { h: "Depth layer I — telescoping, AM-GM/HM bridges, sigma technology", body: [
      "Modules (50 pp) elevate this beyond AP/GP formulas: (1) *summation technology*: Σk, Σk², Σk³ closed forms *derived* by telescoping/polynomial fitting, and telescoping series recognition (1/(k(k+1)) = 1/k − 1/(k+1) collapses to n/(n+1)); (2) *AM ≥ GM ≥ HM* with equality conditions and the AM–HM harmonic-mean forms in AP (t_n = 2ad/(a+d) situations), plus inserting AMs/GMs/HMs between terms; (3) *AGP/GP infinite sums*: S∞ = a/(1−r) (|r| < 1), arithmetico-geometric subtraction trick (multiply by r and subtract); (4) *identities*: ΣC(n,r)² = C(2n,n) bridges to binomial; (5) inequality-flavoured progressions (t_n increasing conditions from differences)."
    ], bullets: [
      "Telescoping check: partial fractions must collapse neighbour terms — verify on k and k+1 explicitly.",
      "AGP sum: S − rS kills the geometric tail; the AP part remains finite.",
      "AM–GM equality only when all terms equal — state it when using the inequality direction.",
      "Infinite GP converges iff |r| < 1; S = a/(1−r) is meaningless otherwise."
    ], formula: "\\sum_{k=1}^{n}k=\\frac{n(n+1)}{2},\\quad \\sum\\frac{1}{k(k+1)}=\\frac{n}{n+1},\\quad S_{AGP}:\\ S-rS\\text{ trick}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Σ_{k=1}^{99} 1/(k(k+1)): partial fractions 1/k − 1/(k+1); sum telescopes to 1 − 1/100 = 99/100. The method generalises to 1/(k(k+2)) = ½(1/k − 1/(k+2)) leaving *two* surviving terms at each end: Σ_{k=1}^{n} = ½[1 + 1/2 − 1/(n+1) − 1/(n+2)] — modules test the two-tail variant because students trained only on single-step telescoping stall.",
      "AGP: S = 1 + 2x + 3x² + 4x³ + … (|x| < 1). S − xS = 1 + x + x² + … = 1/(1−x) ⇒ S = 1/(1−x)². At x = ½: S = 4 (check partial: 1 + 1 + 0.75 + 0.5 + … converging toward 4 ✓). The multiply-and-subtract move is the entire content — applied to (a + (n−1)d)r^(n−1) patterns generally."
    ], bullets: ["Telescoping with step 2 leaves two boundary terms — count them.", "AGP: S − rS reduces to a pure GP."] }
  ], ["'1/(k(k+1)) telescopes to zero' — boundary terms survive: 1 − 1/(n+1).", "'Infinite GP always sums to a/(1−r)' — diverges for |r| ≥ 1 (except the trivial a = 0)."],
  [["Telescoping & AGP", "\\sum\\frac{1}{k(k+1)}=1-\\frac{1}{n+1},\\qquad S_{\\infty}^{(AGP)}=\\frac{1}{(1-x)^2}\\text{-type}"]]);

  add("limits-continuity-differentiability", [
    { h: "Depth layer I — standard-limit systems & Rolle/Lagrange discipline", body: [
      "The twin 87 pp + 60 pp module set builds: (1) *standard limits as a closed system* — sinx/x → 1, (1−cosx)/x² → ½, (eˣ−1)/x → 1, ln(1+x)/x → 1, aˣ forms, (1+1/x)ˣ → e families, with the radian-only warning for sinx/x; (2) *L'Hôpital discipline*: 0/0 or ∞/∞ only, differentiate top/bottom *separately* (never quotient), re-check form after each application, and the rule's hypotheses (both differentiable near a, g′ ≠ 0); (3) *continuity/differentiability at joints*: |x|, floor, piecewise joins — check value, one-sided limits, and derivative matching separately (corner = continuous, not differentiable); (4) *Rolle & Lagrange* as hypothesis-checking exercises (continuity on [a,b], differentiability on (a,b), f(a) = f(b) for Rolle) — modules plant hypothesis failures as the trick; (5) *ROWE/Newton–Leibniz marginalia* at Main outline level: Leibniz rule for parameter integrals appears in advanced sheets."
    ], bullets: [
      "sinx/x → 1 requires x in radians; degrees change the limit by π/180 factors.",
      "L'Hôpital: differentiate numerator and denominator separately; verify indeterminate form persists.",
      "Differentiability at a joint: left and right derivatives must agree (compute both).",
      "Rolle needs f(a) = f(b) AND differentiability inside — a missing point kills the conclusion."
    ], formula: "\\lim_{x\\to0}\\frac{\\sin x}{x}=1,\\qquad \\lim\\frac{1-\\cos x}{x^2}=\\frac12,\\qquad \\lim\\frac{e^x-1}{x}=1,\\qquad \\frac{f'(c)}{1}=\\frac{f(b)-f(a)}{b-a}\\text{ (MVT)}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "lim_{x→0} (sin 3x)/x = 3·lim (sin3x)/(3x) = 3. lim (1−cosx)/x²: use 1−cosx = 2sin²(x/2): = 2·[sin(x/2)/(x/2)]²·¼ → 2·1·¼ = ½ ✓. lim (e^{2x}−1)/(e^{3x}−1) = 2/3 by dividing num/den by x-terms (each → its exponent coefficient). These three are the module's opening drill set; the skill is *rewriting to standard forms*, not applying L'Hôpital blindly.",
      "Joint check: f(x) = x² for x < 1, 2x − 1 for x ≥ 1. At x = 1: f = 1 both sides (continuous ✓); left derivative 2x → 2; right derivative 2 — differentiable ✓ (smooth join by construction). Change the second piece to 3x − 2: values still meet at 1 (continuous) but right derivative 3 ≠ 2 ⇒ corner, not differentiable. Modules draw both graphs because the picture (kink vs smooth) is the fastest diagnostic."
    ], bullets: ["Reduce to standard limits by substitution before any L'Hôpital.", "At joints: value, LHL/RHL, L-derivative/R-derivative — three separate checks."] }
  ], ["'sinx/x → 1 in degrees too' — the limit is a radian statement.", "'L'Hôpital differentiates the fraction' — it differentiates top and bottom separately, only for 0/0 or ∞/∞."],
  [["Standard limits & MVT", "\\sin x/x\\to1,\\ (e^x-1)/x\\to1,\\ \\ln(1+x)/x\\to1\\ (x\\to0)"]]);

  add("integral-calculus", [
    { h: "Depth layer I — technique selection & definite-integral properties", body: [
      "Modules (32 pp indefinite + 30 pp definite) teach integrals as *pattern recognition*: (1) *substitution triggers* — f(g(x))g′(x) shapes, √(a²−x²) → trig substitution, √(a²+x²) → tan/sec hyperitements, 1/(x²±a²) partial fractions; (2) *by-parts selection* — ILATE ordering (Inverse, Log, Algebraic, Trig, Exponential) for ∫u dv choices, tabular repetition for polynomial×exp; (3) *definite-integral properties*: ∫ₐᵇ f = ∫ₐᵇ f(a+b−x) (King's property) giving ∫₀^π sinⁿx dx evaluations and ∫ₐᵇ f(x)/(f(x)+f(a+b−x)) dx = (b−a)/2 forms; area between curves via intersections; (4) *improper/β-like* boundary cases at Main outline (convergence checks). Reduction formulas appear at awareness level."
    ], bullets: [
      "ILATE for by-parts: choose u from the earliest ILATE letter present.",
      "King's property: replace x by a+b−x; add the two forms to kill f.",
      "Area = ∫|_top − bottom| dx between intersection x-limits (sign discipline!).",
      "Partial fractions before substitution when denominator factorises over ℚ."
    ], formula: "\\int u\\,dv=uv-\\int v\\,du,\\qquad \\int_a^b f(x)dx=\\int_a^b f(a+b-x)dx\\text{ (King)}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "∫₀^{π/2} sinx/(sinx + cosx) dx: King's property with a+b = π/2 swaps sin↔cos; adding the two forms, 2I = ∫₀^{π/2} 1 dx = π/2 ⇒ I = π/4 — without evaluating either integral directly. This is the signature King's-property problem; modules vary the interval/function cosmetically. Companion: ∫₀^π x·sinx/(1+cos²x) dx uses x → π−x to get 2I = π∫₀^π sinx/(1+cos²x)dx, then u = cosx closes it.",
      "Area: y = x² and y = x intersect at 0, 1; area = ∫₀¹ (x − x²)dx = [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6. Modules insist on intersection-finding first (solve x² = x) — integrating between wrong limits is the designed error, ahead of any calculus."
    ], bullets: ["King's property when f(x)+f(a+b−x) simplifies — spot it before integrating.", "Areas: intersections first, then top−bottom with absolute care."] }
  ], ["'∫f/g = ∫f/∫g' — integrals do not distribute over division.", "'Area is always ∫(top−bottom) blindly' — limits are the intersection points; sign flips where curves cross."],
  [["By-parts & King's property", "\\int u\\,dv=uv-\\int v\\,du,\\qquad \\int_a^b\\!f=\\int_a^b\\!f(a{+}b{-}x)"]]);

  add("differential-equations", [
    { h: "Depth layer I — order/degree discipline & standard families", body: [
      "Modules drill: (1) *order vs degree* — degree is the power of the highest derivative *after* rationalising radicals/fractions (√(y″) must be squared away first; degree undefined if the equation can't be made polynomial in derivatives); (2) *variable-separable* and *homogeneous* (y = vx substitution) families with initial-condition selection of constants (singular solutions at envelope awareness level); (3) *linear first-order*: dy/dx + Py = Q with integrating factor e^{∫P dx} — the single most-tested Main family; (4) *exactness* check ∂M/∂y = ∂N/∂x as a recognition skill; (5) *formation of DEs* by eliminating arbitrary constants (differentiate enough times, eliminate) and geometric interpretations (subnormals, orthogonal trajectories at outline)."
    ], bullets: [
      "Degree: rationalise first; if derivatives remain under radicals after clearing, degree is undefined.",
      "Linear DE: IF = e^{∫Pdx}; solution y·IF = ∫Q·IF dx + C.",
      "Homogeneous: y = vx reduces to separable in v, x.",
      "Formation: n arbitrary constants ⇒ differentiate n times, eliminate."
    ], formula: "\\frac{dy}{dx}+Py=Q:\\ \\text{IF}=e^{\\int P\\,dx},\\qquad y\\cdot\\text{IF}=\\int Q\\cdot\\text{IF}\\,dx+C" },
    { h: "Depth layer II — worked level-2 example", body: [
      "dy/dx + y·tanx = secx: IF = e^{∫tanx dx} = e^{ln|secx|} = secx. Multiply: d/dx(y·secx) = sec²x ⇒ y·secx = tanx + C ⇒ y = sinx + C·cosx. Check by differentiation mentally: y′ = cosx − C sinx; y′ + y tanx = cosx − C sinx + sinx·(sinx/cosx) + C cosx·(sinx/cosx) = cosx + sin²x/cosx = (cos² + sin²)/cosx = secx ✓ — verification by substitution is the module habit.",
      "Degree trap: (d²y/dx²)^(2/3) = dy/dx ⇒ cube both sides: (y″)² = (y′)³ — polynomial now, degree 2 (power of highest derivative y″). Unsquared carelessness answers 2/3. Order is 2 regardless. Formation companion: family y = ax² (1 constant) ⇒ y′ = 2ax ⇒ eliminate a = y′/(2x) ⇒ y = x y′/2 ⇒ 2y = x dy/dx — one differentiation, one elimination."
    ], bullets: ["Rationalise radicals before reading degree.", "Always verify linear-DE solutions by substitution."] }
  ], ["'Degree of (y″)^(2/3) = y′ is 2/3' — square/cube to polynomial form first: degree 2.", "'IF multiplies only y′ term' — IF multiplies the whole equation; then LHS is an exact derivative."],
  [["Linear DE & degree", "\\text{IF}=e^{\\int Pdx},\\qquad \\text{degree after rationalisation}"]]);

  add("coordinate-geometry", [
    { h: "Depth layer I — conic unification & line/circle systems", body: [
      "The largest module footprint (87 pp straight lines + 123 pp conics across two files) reflects the union: (1) *straight lines*: slopes, special forms (normal, parametric, intercept), family of lines through intersection (L₁ + λL₂ = 0), angle/distance formulas with sign discipline (foot of perpendicular, image of a point), and the three-lines-concurrency conditioned determinant; (2) *circles*: general form, tangent/normal equations T = 0 and S₁ conditions, chord of contact, tangents from external points (pair of tangents via T² = SS₁), radical axis, orthodox/common tangents; (3) *conics unified*: parabola (focus-directrix, latus rectum 4a, focal chord), ellipse/hyperbola (a, b, e relations b² = a²(1−e²) / a²(e²−1), directrix, latus rectum), tangent conditions y = mx + c ⟹ c² = a²m² ± b² sign patterns, normal equations, and asymptotes of hyperbola. Parametric (θ) coordinates unify chord/focal computations."
    ], bullets: [
      "Family L₁ + λL₂ = 0 passes through L₁∩L₂ — impose one extra condition to fix λ.",
      "Tangent to circle x²+y²+2gx+2fy+c = 0 at (x₁,y₁): xx₁+yy₁+g(x+x₁)+f(y+y₁)+c = 0.",
      "Ellipse: b² = a²(1−e²); hyperbola: b² = a²(e²−1) — sign flip is the discriminator.",
      "Latus rectum: parabola 4a, ellipse 2b²/a, hyperbola 2b²/a."
    ], formula: "T=0\\text{ (tangent)},\\qquad b^2=a^2(1-e^2)\\text{ ellipse},\\quad b^2=a^2(e^2-1)\\text{ hyperbola}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Ellipse x²/25 + y²/9 = 1: a = 5, b = 3, e = √(1 − 9/25) = 4/5 = 0.8, foci (±ae, 0) = (±4, 0), latus rectum 2b²/a = 18/5. Tangent condition check: y = mx + c touches iff c² = a²m² + b² = 25m² + 9. For y = 2x + c touching ⇒ c² = 25(4) + 9 = 109 ⇒ c = ±√109. The c² = a²m² + b² identity is the fastest tangent test in the chapter — modules expect it memorised with the hyperbola sign (c² = a²m² − b²) beside it.",
      "Focal chord of parabola y² = 4ax: if one end is (at², 2at) parametrically, the other is (a/t², −2a/t) — product of parameters = −1. Modules ask for the length of the latus-rectum-adjacent focal chords or the point where the chord crosses the axis. Pair-of-tangents companion: from (x₁,y₁) to circle S = 0, T² = SS₁ gives the combined equation; the chord of contact is T = 0 — the two T-formulas are constantly confused by name."
    ], bullets: ["Ellipse vs hyperbola: b² relation sign decides everything downstream.", "T = 0 is the chord of contact from (x₁,y₁); T² = SS₁ is the pair of tangents — don't swap them."] }
  ], ["'Tangent and chord of contact are the same equation' — tangent at a point on the circle vs T = 0 joining touch-points from an external point.", "'e < 1 for hyperbola' — hyperbola has e > 1; ellipse e < 1; parabola e = 1."],
  [["Conic relations", "b^2=a^2(1-e^2)\\text{ (ell.)},\\ b^2=a^2(e^2-1)\\text{ (hyp.)},\\ \\text{latus}=2b^2/a"]]);

  add("three-dimensional-geometry", [
    { h: "Depth layer I — line/plane algebra & distances", body: [
      "Modules (Narayana chapter files in the library) concentrate on: (1) *direction cosines/ratios* with the identity l² + m² + n² = 1 and sign conventions for lines through two points; (2) *line equations* (vector and symmetric forms), angle between lines via direction dot products, and *skew-line distance* via the scalar triple product formula — the chapter's centrepiece computation; (3) *shortest distance* point-to-plane and plane-to-plane (parallel case), angle between planes/lines/line-plane; (4) *families*: plane through a line with extra condition, image of a point in a plane (foot-of-perpendicular method), and foot/locus problems that reduce to parameter solving."
    ], bullets: [
      "Direction ratios from two points: differences (x₂−x₁, y₂−y₁, z₂−z₁); normalise for cosines.",
      "Skew lines distance = |(b₁×b₂)·(a₂−a₁)|/|b₁×b₂| (triple product over |cross|).",
      "Parallel planes distance: |d₂−d₁|/√(A²+B²+C²) after normalising coefficients equal.",
      "Angle line–plane uses sin (complement of normal angle): sinφ = |b·n|/(|b||n|)."
    ], formula: "d_{skew}=\\frac{|(\\vec{b}_1\\times\\vec{b}_2)\\cdot(\\vec{a}_2-\\vec{a}_1)|}{|\\vec{b}_1\\times\\vec{b}_2|},\\qquad l^2+m^2+n^2=1" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Distance between skew lines r = (0,0,0) + t(1,2,2) and r = (1,0,1) + s(2,1,2): b₁×b₂ = (2·2−2·1, 2·2−1·2, 1·1−2·2) = (2, 2, −3), |…| = √17. a₂ − a₁ = (1,0,1). Triple product = 2(1) + 2(0) + (−3)(1) = −1 ⇒ d = 1/√17. Every step is mechanical once the formula's *structure* (component of separation along the common perpendicular) is understood — modules set exactly this arithmetic.",
      "Image of point P(1,2,3) in plane x + y + z = 9: foot of perpendicular = P − ((1+2+3−9)/3)(1,1,1) = P + (1,1,1)·(3/3)·… compute: (x₀+y₀+z₀−9)/3 = −1 ⇒ foot = (1,2,3) − (−1)(1,1,1) = (2,3,4); image = 2·foot − P = (3,4,5). Check (3,4,5): sum = 12, midpoint (2,3,4) sum 9 ✓ on plane. Foot-then-double is the algorithm; modules check both the midpoint-on-plane and perpendicularity conditions."
    ], bullets: ["Skew distance = triple product ÷ |b₁ × b₂| — the common-perpendicular component.", "Image = reflection through the foot: compute foot, then double."] }
  ], ["'Shortest distance between parallel lines/planes uses the skew formula' — parallel case degenerates; use point-to-line/plane distance directly.", "'Angle line–plane = angle with normal' — use the complement (sin of line–normal component)."],
  [["Skew distance & foot method", "d=\\frac{|(b_1\\times b_2)\\cdot(a_2-a_1)|}{|b_1\\times b_2|},\\qquad \\text{image}=2\\cdot\\text{foot}-P"]]);

  add("vector-algebra", [
    { h: "Depth layer I — triple products, applications, section formulas", body: [
      "Modules (72 pp in the library) build: (1) *product algebra*: dot = projection × length (work, angle), cross = area × normal (torque, magnetic force geometry), scalar triple product [a b c] = volume of parallelepiped (zero ⟺ coplanar — the coplanarity test in all its costumes); (2) *section/position*: internal/external division vectors, centroid of triangle/tetrahedron, midpoint and weighted averages; (3) *collinearity/coplanarity criteria* via cross/triple products; (4) *applications*: area of triangle = ½|a×b|, tetrahedron volume = [a b c]/6, distance point-to-plane via triple product, angle bisectors via unit-vector sums ((â + b̂) bisects the angle between a and b); (5) reciprocal vector systems and vector triple-product expansion (BAC–CAB) as identity drills."
    ], bullets: [
      "[a b c] = 0 ⟺ coplanar (one test, many costumes: points, lines, planes).",
      "Tetrahedron volume = |[a b c]|/6 with a, b, c from one vertex — factor 6 is the trap.",
      "Angle bisector direction = a/|a| + b/|b| (unit vectors).",
      "BAC–CAB: a×(b×c) = b(a·c) − c(a·b) — order matters."
    ], formula: "[\\vec{a}\\ \\vec{b}\\ \\vec{c}]=\\vec{a}\\cdot(\\vec{b}\\times\\vec{c}),\\qquad V_{tet}=\\frac{|\\,[\\vec{a}\\,\\vec{b}\\,\\vec{c}]\\,|}{6}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Coplanarity: points A(1,0,0), B(0,1,0), C(0,0,1), D(p,p,p) — coplanar iff [AB AC AD] = 0. AB = (−1,1,0), AC = (−1,0,1), AD = (p−1,p,p). Triple product = determinant |−1 1 0; −1 0 1; p−1 p p| = −1(0·p − 1·p) − 1(−p − (p−1)) + 0 = p − 1(−2p + 1)·… compute cleanly: −1(−p) − 1(−1·p − 1·(p−1)) = p − (−p − p + 1) = p + 2p − 1 = 3p − 1 = 0 ⇒ p = 1/3. (Equals the centroid parameter — D is the centroid of OAB… points (1,0,0),(0,1,0),(0,0,1) centroid has coordinates (1/3,1/3,1/3) ✓ geometric cross-check.)",
      "Area/volume pair: triangle with sides a = (1,2,3), b = (4,−1,2) from one vertex: a×b = (2·2−3·(−1), 3·4−1·2, 1·(−1)−2·4) = (7, 10, −9), area = ½√(49+100+81) = ½√230. Tetrahedron on a, b, c = (1,0,1): [a b c] = a·(b×c); b×c = (−1·1−2·0, 2·1−4·1, 0−(−1)) = (−1,−2,1); [a b c] = −1 −4 + 3 = −2 ⇒ V = 2/6 = 1/3. The ½ (triangle) vs ⅙ (tetrahedron) factors are the two numbers modules probe."
    ], bullets: ["Coplanarity ⟺ triple product zero — verify by determinant and by geometry when possible.", "½ for triangle area, ⅙ for tetrahedron volume."] }
  ], ["'Area of triangle = |a×b|' — half of it; the parallelogram is what |a×b| measures.", "'[a b c] sign is meaningful for volume' — volume uses |[a b c]|; sign encodes orientation only."],
  [["Triple product applications", "[a\\ b\\ c]=0\\iff\\text{coplanar},\\qquad V_{tet}=|[a\\ b\\ c]|/6"]]);

  add("statistics-probability", [
    { h: "Depth layer I — conditional frameworks & dispersion measures", body: [
      "Modules (60 pp probability file) split cleanly. *Probability*: multiplication rule and conditional probability P(A|B) = P(A∩B)/P(B), independence ⟺ P(A∩B) = P(A)P(B), total probability and Bayes' theorem (the posterior-reweighting computation), binomial distribution mean np/variance npq, and the 'at least one' complement reflex (1 − P(none)). *Statistics*: mean/median/mode relationships (incl. empirical mode = 3·median − 2·mean for moderately skewed data), variance/standard deviation with the shortcut σ² = Σx²/n − mean², coefficient of variation σ/mean, and mean deviation about median properties. Random-variable expectation E(X) = Σxᵢpᵢ with E(aX+b) = aE(X)+b linearity drills."
    ], bullets: [
      "Independence test: P(A∩B) = P(A)P(B) — inspect, don't assume.",
      "Bayes: posterior ∝ prior × likelihood; normalise by total probability.",
      "'At least one' → 1 − P(none): the complement is almost always faster.",
      "σ² shortcut: mean of squares − square of mean (watch for negative-wiggle arithmetic)."
    ], formula: "P(A|B)=\\frac{P(A\\cap B)}{P(B)},\\qquad \\sigma^2=\\frac{\\sum x_i^2}{n}-\\bar{x}^2,\\qquad \\text{Bin: }\\mu=np,\\ \\sigma^2=npq" },
    { h: "Depth layer II — worked level-2 example", body: [
      "Two coins tossed: P(exactly one head) by enumeration = 2/4 = ½; by complement/binomial C(2,1)(½)² = ½ ✓. Bayes template: a disease test with sensitivity 99 %, false-positive 1 %, prevalence 0.1 %: P(disease|+) = (0.99 × 0.001)/(0.99 × 0.001 + 0.01 × 0.999) = 0.00099/(0.00099 + 0.00999) ≈ 0.09 — only 9 %! Bayes problems punish base-rate neglect; modules set the medical-test numbers because intuition fails there and the formula doesn't.",
      "Variance drill: data 2,4,4,6,9 — mean = 5; Σx² = 4+16+16+36+81 = 153; Σx²/n = 30.6; σ² = 30.6 − 25 = 5.6, σ ≈ 2.37. Direct method: deviations −3,−1,−1,1,4 ⇒ squares 9+1+1+1+16 = 28/5 = 5.6 ✓. Both routes taught; the shortcut wins under time pressure, the direct method catches arithmetic slips."
    ], bullets: ["Bayes: write numerator (prior × likelihood) and denominator (total probability of the evidence) explicitly.", "Verify σ² by both routes when numbers are small."] }
  ], ["'P(A|B) = P(B|A)' — conditional probabilities are not symmetric; base rates break the equality.", "'Variance can be negative' — σ² ≥ 0 always (it is a mean of squares); a negative result signals an arithmetic error."],
  [["Bayes & variance", "P(A|B)=\\frac{P(B|A)P(A)}{P(B)},\\qquad \\sigma^2=\\overline{x^2}-\\bar{x}^2"]]);

  add("trigonometry", [
    { h: "Depth layer I — identities as a working system, inverse-trig ranges", body: [
      "Modules treat trig as an *identity engine*: (1) *compound/multiple-angle derivations* — sin2x, cos2x in all three forms, tan-halves, and product-to-sum/sum-to-product conversions as the universal simplifiers; (2) *general solutions* (sinθ = sinα ⇒ θ = nπ + (−1)ⁿα; cos and tan analogues) — the equation-solving backbone; (3) *inverse trig with principal ranges memorised cold*: sin⁻¹ ∈ [−π/2, π/2], cos⁻¹ ∈ [0, π], tan⁻¹ ∈ (−π/2, π/2), and the conversion formulas (sin⁻¹x + cos⁻¹x = π/2; 2tan⁻¹x = sin⁻¹(2x/(1+x²)) with *range conditions* |x| ≤ 1 etc. — the conditions are the trap); (4) *maximum/minimum of a sinθ + b cosθ* = ±√(a²+b²) (R-method); (5) triangle rules (sine/cosine laws, area = ½bc sinA) bridging to coordinate geometry."
    ], bullets: [
      "2tan⁻¹x = sin⁻¹(2x/(1+x²)) only for |x| ≤ 1; for x > 1 it equals π − sin⁻¹(…) — principal-range discipline.",
      "General solution sinθ = sinα: θ = nπ + (−1)ⁿα (all integers n).",
      "max(a sinθ + b cosθ) = √(a²+b²), min = −√(a²+b²).",
      "cos2x forms: 1−2sin²x = 2cos²x−1 = (1−tan²x)/(1+tan²x) — pick by what the problem gives."
    ], formula: "\\sin A+\\sin B=2\\sin\\tfrac{A+B}{2}\\cos\\tfrac{A-B}{2},\\qquad \\max(a\\sin\\theta+b\\cos\\theta)=\\sqrt{a^2+b^2}" },
    { h: "Depth layer II — worked level-2 example", body: [
      "2tan⁻¹(2) principal value: 2tan⁻¹2 ∈ (π/2, π). Formula sin⁻¹(2x/(1+x²)) = sin⁻¹(4/5) ∈ [−π/2, π/2] — wrong branch. Correct: 2tan⁻¹2 = π − sin⁻¹(4/5). Modules plant x > 1 precisely here; the fix is always 'check which quadrant 2·(principal value) lands in before applying the identity'.",
      "R-method: 3sinθ + 4cosθ = 5sin(θ + φ) form: max 5, min −5. Equation 3sinθ + 4cosθ = 3: write 5sin(θ+φ₀) = 3 with φ₀ = atan(4/3)… general solution θ = nπ + (−1)ⁿα + (−φ₀) with α = sin⁻¹(3/5) — combining the R-shift with the general-solution template is the two-skill composition modules expect, after which the answer is mechanical."
    ], bullets: ["Inverse-trig identities are conditional on ranges — state the quadrant check.", "R-method first, general solution second: max/min and solution set in one pass."] }
  ], ["'2tan⁻¹x = sin⁻¹(2x/(1+x²)) for all x' — fails for |x| > 1 (branch correction π − …).", "'sin²θ + cos²θ = 1 solves any trig equation' — it's an identity, not a solution method; isolate one function first."],
  [["General solutions & R-method", "\\sin\\theta=\\sin\\alpha\\Rightarrow\\theta=n\\pi+(-1)^n\\alpha,\\qquad \\max(a\\sin+b\\cos)=\\sqrt{a^2+b^2}"]]);

  g.JEE_MATHS_ENRICHED = true;
})(typeof window !== "undefined" ? window : globalThis);
