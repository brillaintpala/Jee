/* JEE NOTES — deep chapters batch 2 (Mathematics). Extends JEE_CHAPTERS. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});

  C["matrices-determinants"] = {
    intro: "Matrices are organised arrays that behave under addition and multiplication; determinants are single numbers that summarise them — invertibility, area, consistency. JEE Main tests both computational fluency and the properties that let you avoid brute-force expansion.",
    formulas: [
      ["Inverse via adjoint", "A^{-1}=\\frac{1}{|A|}\\,\\text{adj}(A),\\qquad A\\,\\text{adj}(A)=|A|I"],
      ["Determinant properties", "\\det(kA)=k^{n}\\det A,\\qquad \\det(AB)=\\det A\\cdot\\det B"],
      ["Area of triangle", "\\Delta=\\tfrac12\\left|\\det\\begin{pmatrix}x_1&y_1&1\\\\x_2&y_2&1\\\\x_3&y_3&1\\end{pmatrix}\\right|"]
    ],
    sections: [
      { h: "1. Matrix types and algebra", body: [
        "An m×n matrix has m rows, n columns. Square, diagonal, identity (I), null, symmetric (Aᵀ = A), skew-symmetric (Aᵀ = −A, zero diagonal), orthogonal (AAᵀ = I). Addition and scalar multiplication are entrywise; multiplication AB requires columns of A = rows of B, (AB)_{ij} = Σ_k a_{ik}b_{kj}, and is generally <b>not commutative</b>: AB ≠ BA even when both are defined. Zero divisors exist: AB = 0 with neither A nor B zero. Transpose rules: (AB)ᵀ = BᵀAᵀ (order reverses), (Aᵀ)ᵀ = A."
      ], bullets: [
        "trace(A) = sum of diagonal entries; trace(AB) = trace(BA) always.",
        "Symmetric + skew-symmetric parts: A = ½(A+Aᵀ) + ½(A−Aᵀ) — every square matrix decomposes uniquely.",
        "Identity: AI = IA = A, order 2 — powers like A² = A (idempotent) appear in pattern questions (I + A)ⁿ expansions."
      ]},
      { h: "2. Determinants: evaluation by properties", body: [
        "A determinant is a scalar built from a square matrix. Order 2: ad − bc. Order 3: expand by cofactors along any row/column (minors M_ij with sign (−1)^(i+j)). Brute expansion is slow and error-prone; properties are the real syllabus: swapping rows flips sign; a repeated row gives 0; adding a multiple of one row to another leaves the value unchanged; det(kA) = kⁿ det A (factor comes out of every row — k³ for 3×3, the most-missed factor). det(AB) = det A det B converts products into arithmetic."
      ], formula: "\\det(kA)=k^{3}\\det A\\ \\text{for }3\\times3\\ A,\\qquad \\det(A^{T})=\\det A" },
      { h: "3. Adjoint, inverse, singularity", body: [
        "The adjoint (adjugate for JEE) adj(A) is the transpose of the cofactor matrix. Key identity: A·adj(A) = |A|·I, giving A⁻¹ = adj(A)/|A| whenever |A| ≠ 0. If |A| = 0 the matrix is singular and no inverse exists — singularity is exactly the condition for homogeneous systems to have non-trivial solutions. For 2×2 matrices the inverse is quick: 1/(ad−bc) × [[d, −b], [−c, a]] (swap diagonal, negate off-diagonal). Always verify a computed inverse by multiplying back — thirty seconds that save the question."
      ], formula: "A^{-1}=\\frac{\\text{adj}(A)}{|A|},\\qquad |A|=0\\ \\Rightarrow\\ \\text{no inverse}" },
      { h: "4. Solving linear systems", body: [
        "AX = B with A invertible gives X = A⁻¹B uniquely. For 2–3 variables, Cramer's rule / determinant method expresses each variable as a ratio of determinants with the constant column substituted. Consistency: if |A| ≠ 0, unique solution; if |A| = 0, either no solution or infinitely many — decided by checking whether adjugate-based compatibility holds (equivalently whether the augmented determinants D_x, D_y, D_z vanish consistently). Homogeneous systems always have the trivial solution; non-trivial solutions exist iff det A = 0."
      ]},
      { h: "5. Worked example — inverse and a system", body: [
        "Solve 2x + y = 5, x + 3y = 10. A = [[2,1],[1,3]], |A| = 5, A⁻¹ = (1/5)[[3,−1],[−1,2]]. X = A⁻¹[5,10]ᵀ = (1/5)[15−10, −5+20] = (1/5)[5,15] = [1,3]. So x = 1, y = 3. Check in the originals: 2+3=5 ✓, 1+9=10 ✓. The 2×2 adjugate shortcut (swap–negate) is worth automating; JEE Main gives no marks for method, only for the verified answer."
      ]}
    ],
    misconceptions: [
      "'AB = BA' — matrix multiplication is order-sensitive; always check dimensions first.",
      "'det(kA) = k·det(A)' — the factor appears once per row: kⁿ for order n.",
      "'|A| = 0 behaves like division by zero is a small error' — singular means no inverse exists, categorically."
    ],
    summary: ["Multiplication: conformable orders, non-commutative, (AB)ᵀ = BᵀAᵀ.", "Determinant properties beat expansion; det(kA) = kⁿdetA.", "A⁻¹ = adj(A)/|A|; |A| = 0 ⇒ singular ⇒ homogeneous has non-trivial solutions.", "Systems: X = A⁻¹B or Cramer ratios; verify by substitution."]
  };

  C["permutations-combinations"] = {
    intro: "Counting sounds trivial until arrangements multiply: order matters or it doesn't, objects repeat or they don't, restrictions bite. This chapter installs the decision procedure — plus the group/circular patterns JEE Main recycles every year.",
    formulas: [
      ["Permutations & combinations", "{}^nP_r=\\frac{n!}{(n-r)!},\\qquad {}^nC_r=\\frac{n!}{r!(n-r)!}"],
      ["Identical objects", "\\text{arrangements}=\\frac{n!}{p!\\,q!\\cdots}"],
      ["Circular permutations", "(n-1)!\\ \\text{(clockwise vs anticlockwise distinct)},\\qquad \\tfrac12(n-1)!\\ \\text{(necklace, flip-identical)}"]
    ],
    sections: [
      { h: "1. Counting principles and the two questions", body: [
        "Multiplication principle: choices in sequence multiply (3 shirts × 4 trousers = 12 outfits). Addition principle: disjoint cases add. Every counting problem then asks two questions: does <b>order</b> matter (arrangement → permutation) or only <b>selection</b> (combination)? And are objects <b>distinct</b>? nPr counts ordered r-selections from n distinct objects; nCr counts unordered ones; nCr = nPr/r! because each selection of r objects admits r! orders. Pascal's rule nCr = (n−1)C(r−1) + (n−1)Cr and symmetry nCr = nC(n−r) are computational lifelines."
      ], formula: "{}^nC_r=\\frac{{{}^{n}P_r}}{r!},\\qquad {}^nC_r={}^nC_{n-r}" },
      { h: "2. Restrictions: at least, at most, together, apart", body: [
        "'At least one' → total minus none (complement counting). 'Always together' → glue the block, count the block as one unit, then multiply by internal arrangements. 'Never together' → total minus together, or gap method (arrange others, insert into gaps). 'Exactly/at most k' splits into cases and adds. Three-quarters of JEE Main counting difficulty is translating the English restriction into one of these four moves before touching factorials."
      ], bullets: [
        "Identical objects: arrangements = n!/(product of factorials of repeats) — e.g. BANANA: 6!/(3!·2!) = 60.",
        "Division into groups of sizes a, b, c…: divide by the factorial of the number of equal-sized indistinguishable groups.",
        "Circular arrangements fix one person's seat to kill rotational symmetry: (n−1)!."
      ]},
      { h: "3. Gaps, selections with repetition (stars and bars preview)", body: [
        "Selecting r objects from n types with unlimited repetition (combinations with repetition allowed) counts as C(n+r−1, r) via stars-and-bars — needed for coin/denomination and distributing identical items. JEE Main Paper 1 asks simpler selection-with-restriction problems, but the 'at least one of each type' variants reuse the same idea: count all, subtract missing-type cases. When objects are identical, think distributions; when distinct, think assignments (n^r functions)."
      ]},
      { h: "4. Worked example — committee with conditions", body: [
        "From 6 men and 4 women, choose a committee of 5 with at least 2 women. Casework on women k = 2, 3, 4: C(4,2)C(6,3) + C(4,3)C(6,2) + C(4,4)C(6,1) = 6·20 + 4·15 + 1·6 = 120 + 60 + 6 = 186. Complement check: total C(10,5) = 252; minus k=0: C(6,5)=6; minus k=1: 4·C(6,4)=60; 252−66 = 186 ✓. Both routes agree — running the complement as a check is cheap insurance."
      ]}
    ],
    misconceptions: [
      "'nPr and nCr are interchangeable' — order matters decides; selection problems answered with permutations overcount by r!.",
      "'At least one means add cases for 1, 2, 3…' — complement (total − none) is usually one subtraction.",
      "'Circular arrangements = n!' — rotations identified divide by n: (n−1)! (and by 2 more for flippable necklaces)."
    ],
    summary: ["Order? → P : C. Distinct? → factorials vs stars-and-bars.", "Restrictions: complement, glue-together, gap method, casework.", "Identical: divide by repeat factorials; circular: (n−1)!.", "Always sanity-check with the complement when cheap."]
  };

  C["sequence-series"] = {
    intro: "Sequences are functions on the naturals; series are their running totals. AP and GP are the two patterns that matter (everything else in the syllabus unit is built from them) — plus the AM–GM inequality that falls out of their means.",
    formulas: [
      ["AP", "a_n=a+(n-1)d,\\qquad S_n=\\frac{n}{2}\\big(2a+(n-1)d\\big)"],
      ["GP", "a_n=ar^{\\,n-1},\\qquad S_n=a\\frac{r^n-1}{r-1}\\ (r\\ne1),\\qquad S_\\infty=\\frac{a}{1-r}\\ (|r|<1)"],
      ["AM–GM", "\\frac{x+y}{2}\\ge\\sqrt{xy},\\qquad \\text{equality iff }x=y"]
    ],
    sections: [
      { h: "1. The patterns: constant difference, constant ratio", body: [
        "An arithmetic progression has successive difference d: a_n = a + (n−1)d. A geometric progression has successive ratio r: a_n = ar^(n−1) (with a_n meaning: n-th term, not a×n). Sums pair first-with-last for AP: S_n = n/2·(first + last); for GP, the multiply-by-r-and-subtract trick gives S_n = a(r^n − 1)/(r−1), and as n → ∞ with |r| < 1 the sum converges to a/(1 − r) — the geometric series behind recurring decimals like 0.999… = 1."
      ], formula: "S_n^{AP}=\\frac{n}{2}(a+l),\\qquad S_n^{GP}=a\\frac{r^n-1}{r-1}" },
      { h: "2. Means between two numbers, and AM–GM", body: [
        "Inserting k arithmetic means between A and B splits [A,B] into k+1 equal steps: d = (B−A)/(k+1). Geometric means insert multiplicatively: r = (B/A)^(1/(k+1)) (choose sign care with square roots). For two numbers, AM = (A+B)/2 ≥ GM = √(AB), equality iff A = B — with the immediate corollary that for fixed sum the product is maximised when numbers are equal, a perennial optimisation shortcut. (For 3+ numbers also AM ≥ GM; syllabus relation is between AM and GM of two numbers.)"
      ], bullets: [
        "Property check: in AP, term equidistant from ends averages to the ends' average (a_{n−k} + a_{n+k} = 2a_n).",
        "In GP, a_{n−k}·a_{n+k} = a_n² — products, not sums, are preserved.",
        "Infinite GP needs |r| < 1; |r| ≥ 1 diverges (except trivial cases)."
      ]},
      { h: "3. Worked example — AP/GP identification and sum", body: [
        "A sequence has 3rd term 12 and 6th term 39 (AP). Then a + 2d = 12, a + 5d = 39 ⇒ 3d = 27 ⇒ d = 9, a = −6. Sum of first 10: S₁₀ = 5·(2(−6) + 9·9) = 5·69 = 345. If instead the terms were GP with ratios, solve multiplicatively. First decide the pattern from the data (differences vs ratios) — committing to the wrong model is the only real error available here."
      ]},
      { h: "4. Special sums (revision ammunition)", body: [
        "Σk = n(n+1)/2; Σk² = n(n+1)(2n+1)/6; Σk³ = [n(n+1)/2]². These convert series problems into algebra and connect to binomial coefficients (Σk² from hockey-stick identities if needed). Sum-to-n-terms questions in JEE Main are usually: identify AP/GP pieces, or telescope — write partial fractions so consecutive terms cancel (1/(k(k+1)) = 1/k − 1/(k+1)). Telescoping is the third pattern beyond AP/GP; spot it by checking whether terms are differences of a simple function."
      ]}
    ],
    misconceptions: [
      "'S∞ = a/(1−r) for any r' — only |r| < 1; r = 2 diverges violently.",
      "'AM–GM equality always holds' — equality iff the numbers are equal; otherwise AM > GM strictly.",
      "'a_n in GP means a×n' — superscript is exponent: a·r^(n−1)."
    ],
    summary: ["AP: a_n = a+(n−1)d, S_n = n/2(first+last).", "GP: a_n = ar^(n−1), S_n = a(r^n−1)/(r−1), S∞ = a/(1−r) if |r|<1.", "Insert means by dividing the interval (additively or multiplicatively).", "Special sums Σk, Σk², Σk³ and telescoping finish the unit."]
  };

  C["integral-calculus"] = {
    intro: "Integration undoes differentiation — and, through the fundamental theorem, turns accumulation (area, distance, probability mass) into subtraction of endpoint values. This chapter covers the syllabus toolkit: standard forms, substitution, parts, partial fractions, definite-integral properties and areas.",
    formulas: [
      ["Fundamental theorem", "\\int_a^b f(x)\\,dx=F(b)-F(a),\\qquad \\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)"],
      ["By parts", "\\int u\\,dv=uv-\\int v\\,du"],
      ["King's property", "\\int_a^b f(x)\\,dx=\\int_a^b f(a+b-x)\\,dx"],
      ["Area between curves", "A=\\int_a^b\\big|f(x)-g(x)\\big|\\,dx"]
    ],
    sections: [
      { h: "1. Antiderivatives and the standard table", body: [
        "Integration reverses the derivative rules: ∫xⁿdx = x^(n+1)/(n+1) (n ≠ −1), ∫dx/x = ln|x|, ∫eˣdx = eˣ, ∫sin x dx = −cos x, ∫cos x dx = sin x, ∫dx/(x²+a²) = (1/a)tan⁻¹(x/a), ∫dx/√(a²−x²) = sin⁻¹(x/a), ∫dx/√(x²−a²), ∫dx/(a²−x²) log forms — the exact standard forms listed in the NTA syllabus unit. Every 'non-standard' integral is a disguised standard one after substitution or completion of the square."
      ], formula: "\\int\\frac{dx}{x^{2}+a^{2}}=\\frac1a\\tan^{-1}\\frac{x}{a}+C,\\qquad \\int\\frac{dx}{\\sqrt{a^{2}-x^{2}}}=\\sin^{-1}\\frac{x}{a}+C" },
      { h: "2. Substitution, parts, partial fractions", body: [
        "Substitution: spot f(g(x))·g′(x) patterns (e.g. ∫2x·e^(x²)dx with u = x²) — the derivative of the inside sitting next to a function of the inside. Parts: ∫u dv = uv − ∫v du for products (choose u by ILATE priority: Inverse, Log, Algebraic, Trig, Exponential — differentiate the log/inverse choice). Partial fractions: split rational functions into linear/quadratic pieces before integrating; factor the denominator completely first. Trigonometric integrals use identities (sin²+cos², double-angle) to reduce powers."
      ], bullets: [
        "∫(px+q)/(ax²+bx+c) dx: write numerator as A·(derivative of denominator) + B, split into log term + standard term.",
        "Complete the square to reach x²±a² / a²−x² forms: ax²+bx+c = a[(x+h)² ± k²].",
        "Definite integrals: change limits with substitution — never substitute back into x-limits."
      ]},
      { h: "3. Definite integrals and King's property", body: [
        "By the fundamental theorem, definite integrals are endpoint differences F(b) − F(a); the +C cancels. Properties: linearity, splitting intervals, and King's property ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx — adding the two forms gives 2I = ∫ₐᵇ [f(x)+f(a+b−x)]dx, collapsing integrands like sin/(sin+cos) over [0, π/2] to (π/2)/2. Odd functions integrate to 0 over symmetric intervals; even functions double the half-interval. These symmetry reads are often the entire solution."
      ], formula: "\\int_0^{\\pi/2}\\frac{\\sin x}{\\sin x+\\cos x}dx=\\frac{\\pi}{4}\\quad\\text{(King: }I=\\tfrac{\\pi}{2}-I\\text{)}" },
      { h: "4. Area under and between curves", body: [
        "Definite integral of a positive function is area beneath it; with sign changes, split at zeros or use |f|. Area between curves = ∫(top − bottom)dx between intersection x-coords (find intersections first!). Standard JEE areas: parabola y² = 4ax with its latus rectum, circle quadrants (πr²/4), triangle via lines, region bounded by y = x² and y = x (area 1/6). Draw the region before integrating — most area errors are wrong-region errors, not calculus errors."
      ]},
      { h: "5. Worked example — area and a King integral", body: [
        "Area between y = x² and y = x: intersections at 0, 1; top is y = x on [0,1]. A = ∫₀¹ (x − x²)dx = [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6. And ∫₀^(π/2) sin x/(sin x + cos x) dx: by King, I = ∫₀^(π/2) cos x/(cos x + sin x) dx; adding, 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4 (≈0.785). Two syllabus workhorses in six lines — symmetry and endpoints."
      ]}
    ],
    misconceptions: [
      "'∫dx/x = 1 (power rule with n = −1)' — the power rule excludes n = −1; the answer is ln|x|.",
      "'Definite integral results need +C' — constants cancel in F(b) − F(a).",
      "'Area = ∫f dx even when f goes negative' — that gives signed area; geometric area needs |f| and splitting at zeros."
    ],
    summary: ["Standard forms + complete-the-square for quadratics.", "Substitution (inside-derivative), parts (ILATE), partial fractions.", "FTC: definite = F(b)−F(a); King property for symmetric limits.", "Area: intersections first, top−bottom, split at zeros."]
  };

  C["coordinate-geometry"] = {
    intro: "Coordinate geometry turns geometric questions into algebra with coordinates: distances, slopes and equations replace pictures — provided you choose the right form of each equation. This chapter covers lines, circles and the standard conics exactly as the NTA unit lists them.",
    formulas: [
      ["Distance & section", "d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\\qquad \\left(\\frac{mx_2+nx_1}{m+n},\\frac{my_2+ny_1}{m+n}\\right)"],
      ["Point–line distance", "d=\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}"],
      ["Circle (general)", "x^2+y^2+2gx+2fy+c=0:\\ \\text{centre }(-g,-f),\\ r=\\sqrt{g^2+f^2-c}"],
      ["Conics (standard)", "y^2=4ax,\\quad \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1,\\quad \\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1"]
    ],
    sections: [
      { h: "1. Distance, section formula, locus", body: [
        "Distance formula is Pythagoras in coordinates. Section formula: point dividing AB internally in ratio m:n is ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)) — note the cross-weighting (closer to the heavier weight). External division flips a sign. Midpoint is m = n. A locus is the set of points satisfying a condition; its equation comes from replacing the moving point by (h, k), applying the condition, then h → x, k → y. Collinearity: area determinant zero, or equal slopes."
      ], bullets: [
        "Centroid of triangle = average of vertices: ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).",
        "Circumcentre: equidistant from all vertices (perpendicular bisectors); orthocentre: altitudes concurrent — coordinates via slopes.",
        "Slope m = (y₂−y₁)/(x₂−x₁); parallel ⇒ equal slopes, perpendicular ⇒ m₁m₂ = −1 (watch vertical/horizontal edge cases)."
      ]},
      { h: "2. Straight lines in all their forms", body: [
        "Slope–intercept y = mx + c; point–slope y − y₁ = m(x − x₁); two-point form; intercept form x/a + y/b = 1; normal form x cosα + y sinα = p; general Ax + By + C = 0. Angle between lines uses tanθ = |(m₂−m₁)/(1+m₁m₂)|; concurrence of three lines: solve two, test the third (or determinant zero). Distance from point to line: |Ax₀+By₀+C|/√(A²+B²) — memorise with the pattern 'substitute, absolute, divide by √(A²+B²) with the line in standard form'."
      ], formula: "d_{(x_0,y_0)\\to Ax+By+C=0}=\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}},\\qquad \\tan\\theta=\\left|\\frac{m_2-m_1}{1+m_1m_2}\\right|" },
      { h: "3. Circles", body: [
        "Standard form (x−h)² + (y−k)² = r². General x²+y²+2gx+2fy+c = 0 has centre (−g,−f) and radius √(g²+f²−c) (imaginary if g²+f² < c — no real circle). Diameter-endpoint form for points (x₁,y₁), (x₂,y₂): (x−x₁)(x−x₂) + (y−y₁)(y−y₂) = 0. Line–circle intersection: substitute and read the discriminant (tangent ⇔ D = 0); chord length from the quadratic's roots via distance formula. Centre-at-origin case (x² + y² = r²) is the syllabus's named special case."
      ]},
      { h: "4. Conic sections (standard forms)", body: [
        "A conic is points with PF = e·PM (focus–directrix, eccentricity e). Parabola e = 1: y² = 4ax (focus (a,0), directrix x = −a, latus rectum 4a). Ellipse e < 1: x²/a² + y²/b² = 1 with c = ae, b² = a²(1−e²), latus rectum 2b²/a; a > b stretches horizontally. Hyperbola e > 1: x²/a² − y²/b² = 1 with b² = a²(e²−1), asymptotes y = ±(b/a)x. Identifying a, b, e from the equation — and the sign pattern (+/+ ellipse, +/− hyperbola, squared single variable parabola) — is the core skill."
      ], bullets: [
        "Parabola y² = 4ax opens right; x² = 4ay opens up (focus swaps axes).",
        "Ellipse: larger denominator sits under the major axis variable.",
        "Hyperbola asymptotes never touch the curve; they diagnose its shape."
      ]},
      { h: "5. Worked example — line, distance, circle centre", body: [
        "Distance from (2, 3) to 3x + 4y − 10 = 0: |6 + 12 − 10|/√(9+16) = 8/5 = 1.6. Circle x² + y² − 4x + 6y − 3 = 0: centre (−g, −f) = (2, −3), radius √(4 + 9 + 3) = √16 = 4 (watch the sign: r = √(g² + f² − c) with c = −3 adds 3). One substitution each — the unit rewards clean standard-form reading over cleverness."
      ]}
    ],
    misconceptions: [
      "'Slope product −1 always detects perpendicularity' — vertical/horizontal pairs have undefined/zero slope; handle separately.",
      "'g²+f²−c < 0 gives a small circle' — it gives no (real) circle at all.",
      "'Ellipse a is always the x-denominator's root' — a is the semi-major axis; if b > a the major axis is vertical."
    ],
    summary: ["Section formula cross-weights; locus replaces (h,k) → (x,y) last.", "Lines: pick the form matching given data; point–line distance pattern.", "Circles: centre (−g,−f), r = √(g²+f²−c); diameter form via endpoints.", "Conics: sign pattern + e identify parabola/ellipse/hyperbola instantly."]
  };

  if (typeof module !== "undefined" && module.exports) module.exports = g.JEE_CHAPTERS;
})(typeof window !== "undefined" ? window : globalThis);
