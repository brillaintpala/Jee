/* JEE NOTES — deep chapters batch 3 (Mathematics, final). Extends JEE_CHAPTERS. */
(function (g) {
  "use strict";
  var C = g.JEE_CHAPTERS || (g.JEE_CHAPTERS = {});

  C["binomial-theorem"] = {
    intro: "The binomial theorem expands (a+b)ⁿ into n+1 terms with Pascal coefficients — and JEE Main mines it for coefficient extraction, middle terms, remainders and divisibility. The general term is the only formula you truly need; everything else is reading it carefully.",
    formulas: [
      ["General term", "T_{r+1}={}^nC_r\\,a^{\\,n-r}b^{r}"],
      ["Middle term(s)", "n\\ \\text{even: }T_{n/2+1}=\\binom{n}{n/2}a^{n/2}b^{n/2};\\ \\text{odd: two middles}"],
      ["Coefficient trick", "\\text{coeff. of }x^k\\text{ in }(ax^p+bx^{-q})^n:\\ \\text{solve exponent}=k"]
    ],
    sections: [
      { h: "1. Expansion and the general term", body: [
        "(a+b)ⁿ = Σ_{r=0}^{n} C(n,r) a^(n−r) b^r for positive integral n. The (r+1)-th term T_{r+1} = C(n,r)a^(n−r)b^r carries b's power as its index — the indexing that examiners exploit. Coefficients symmetric (C(n,r) = C(n,n−r)), largest near r = n/2, row sums 2ⁿ, alternating sums 0 (set a=1,b=−1). (a−b)ⁿ flips signs on odd r. Approximations for small b/a (first two terms) answer remainder/estimation questions."
      ], formula: "T_{r+1}={}^nC_r a^{n-r}b^r,\\qquad \\sum {}^nC_r=2^n" },
      { h: "2. Middle terms and coefficient extraction", body: [
        "n even: one middle term T_{n/2+1}. n odd: two middle terms T_{(n+1)/2} and T_{(n+3)/2}, equal coefficients. Coefficient of x^k in trinomial-style expansions (ax^p + bx^(−q))ⁿ: write general term, set exponent of x equal to k, solve for r (must be a valid integer 0≤r≤n — if not, coefficient is zero). 'Term independent of x' is k = 0. 'Coefficient of x^k in (1+x+x²)ⁿ' type problems expand via (1−x^(n+1))/(1−x) tricks or multinomial counting — syllabus says 'simple applications', so expect direct general-term work."
      ], bullets: [
        "Greatest coefficient: r ≈ n/2; ratio T_{r+1}/T_r locates it exactly when needed.",
        "Constant term in (x + a/x)ⁿ: set n−2r = 0 (for (x + a/x) forms) ⇒ r = n/2, needs n even."
      ]},
      { h: "3. Applications: divisibility, remainders, identities", body: [
        "Divisibility: expand (1+10)^n = 1 + 10n + 100·(…) ⇒ 11^n − 1 divisible by 10 (in fact relate to 11). Remainder problems: 2^100 mod 7 style via binomial grouping, or (102)^5 = (100+2)^5 ≡ 2^5 (mod 100) = 32 (mod 100) — drop terms with 100²+. Identities: ΣC(n,r)² = C(2n,n) (coefficient of x^n in (1+x)^(2n) via (1+x²)^n(1+x)^(2n) rearrangement) is the classic 'simple application' JEE recycles."
      ]},
      { h: "4. Worked example — coefficient and independence", body: [
        "Coefficient of x^5 in (x² + 1/x)^10: general term T_{r+1} = C(10,r)(x²)^(10−r)(1/x)^r = C(10,r) x^(20−3r). Set 20−3r = 5 ⇒ r = 5 ⇒ coefficient C(10,5) = 252. Term independent of x in (2x − 1/x²)^12: exponent 12 − 3r = 0 ⇒ r = 4 ⇒ C(12,4)·2⁸·(−1)⁴ = 495×256 — exponent-solving first, arithmetic second, always."
      ]}
    ],
    misconceptions: [
      "'T_r = C(n,r)a^(n−r)b^r' — off-by-one: that formula gives T_{r+1}. Index discipline decides middle-term questions.",
      "'Middle term is always single' — odd n gives two middle terms.",
      "'Coefficient of x^k can be read without setting exponent' — in negative-power expansions the exponent equation is the whole method."
    ],
    summary: ["T_{r+1} = C(n,r)a^(n−r)b^r; symmetric coefficients, sum 2ⁿ.", "Middle: one (n even) or two (n odd) central terms.", "x^k coefficient / x-independent term: set exponent, solve r.", "Apps: divisibility (10^k drops), remainders, ΣC²=C(2n,n)."]
  };

  C["differential-equations"] = {
    intro: "Differential equations reverse the derivative chapter: given a rate relation, recover the function. The NTA unit lists exactly three solvable families — separable, homogeneous and linear first-order — plus order/degree vocabulary. Master the recognisers and integrating factor.",
    formulas: [
      ["Order & degree", "\\text{order}=\\text{highest derivative};\\ \\text{degree}=\\text{power of highest derivative (after rationalising)}"],
      ["Linear DE solution", "\\frac{dy}{dx}+P(x)y=Q(x):\\quad y\\cdot IF=\\int Q\\cdot IF\\,dx+C,\\ \\ IF=e^{\\int P\\,dx}"],
      ["Homogeneous substitution", "y=vx,\\ \\frac{dy}{dx}=v+x\\frac{dv}{dx}\\ \\Rightarrow\\ \\text{separable in }v,x"]
    ],
    sections: [
      { h: "1. Order, degree, general & particular solutions", body: [
        "Order = order of highest derivative present. Degree = power of that highest derivative <b>after</b> rationalising radicals/fractions (if a derivative sits inside sin/log/root irreducibly, degree is undefined — a favourite MCQ). A first-order equation's general solution carries one arbitrary constant; fixing it from an initial condition gives the particular solution. Formation: eliminate constants by differentiating (n constants ⇒ n-th order equation) — vocabulary-level in this syllabus."
      ], bullets: [
        "3y''' + (y'')² = 0 style: degree 2 (square on highest derivative after rearrangement).",
        "Equations mixing y with transcendental functions of derivatives have no degree."
      ]},
      { h: "2. Separation of variables", body: [
        "If the equation rearranges to f(x)dx = g(y)dy, integrate both sides (+C). Includes exponential-growth/decay (dy/y = k dx → y = Ae^(kx)), Newton cooling flavour, and all disguised forms: first gather x-terms one side, y-terms other (factorise algebraic expressions to expose the split). Watch for lost solutions when dividing by things that might be zero (e.g. y = 0 may be a genuine singular solution)."
      ], formula: "\\frac{dy}{dx}=f(x)g(y)\\ \\Longrightarrow\\ \\int\\frac{dy}{g(y)}=\\int f(x)\\,dx+C" },
      { h: "3. Homogeneous equations dy/dx = f(y/x)", body: [
        "If RHS depends only on y/x (every term same total degree), substitute y = vx: dy/dx = v + x dv/dx, equation becomes separable in v and x, then back-substitute v = y/x. Recogniser: numerator and denominator each homogeneous of same degree. The method fails safe — if after substitution it does not separate, it was not homogeneous (recheck algebra)."
      ]},
      { h: "4. Linear equations and integrating factor", body: [
        "Standard form dy/dx + P(x)y = Q(x) (divide through first!). Integrating factor IF = e^(∫P dx); solution y·IF = ∫Q·IF dx + C. Bernoulli's equation (dy/dx + Py = Qyⁿ) linearises with u = y^(1−n) — beyond the named syllabus types but a natural extension examiners rarely require; focus on the three families. Exactness check matters: dy/dx + Py = Q with Q depending on y is not linear in this sense (Py must be product of function-of-x times y only)."
      ], formula: "IF=e^{\\int P(x)dx},\\qquad y\\cdot IF=\\int Q(x)\\cdot IF\\,dx+C" },
      { h: "5. Worked example — integrating factor end to end", body: [
        "Solve dy/dx + (1/x)y = x², y(1) = 2. IF = e^(∫dx/x) = e^(ln x) = x. Multiply: x·dy/dx + y = x³ ⇒ d(xy)/dx = x³ ⇒ xy = x⁴/4 + C ⇒ y = x³/4 + C/x. y(1)=2 ⇒ C = 7/4. Particular solution y = x³/4 + 7/(4x). Notice the left side becoming an exact derivative d(xy)/dx — that recognition is the integrating factor's entire purpose."
      ]}
    ],
    misconceptions: [
      "'Degree is just the power you see' — radicalise first: √y'' must be squared away (both sides) before reading degree.",
      "'Separation always works' — only when x and y factors separate (after homogeneous substitution if needed).",
      "'IF = e^P' — IF = e^(∫P dx); missing the integral is the most common computational slip."
    ],
    summary: ["Order = highest derivative; degree = its power after rationalising (else undefined).", "Separable: f(x)dx = g(y)dy integrate; mind lost zero solutions.", "Homogeneous f(y/x): y=vx reduces to separable.", "Linear dy/dx+Py=Q: IF=e^(∫Pdx), y·IF=∫Q·IFdx+C."]
  };

  C["three-dimensional-geometry"] = {
    intro: "3D geometry extends the coordinate plane into space: direction cosines replace slope, skew lines replace intersections, and shortest distance replaces point–line distance. The algebra is the same patterns with one more coordinate.",
    formulas: [
      ["Direction cosines", "l^{2}+m^{2}+n^{2}=1,\\qquad \\cos\\theta=l_1l_2+m_1m_2+n_1n_2\\ \\text{(angle between lines)}"],
      ["Line (symmetric form)", "\\frac{x-x_1}{a}=\\frac{y-y_1}{b}=\\frac{z-z_1}{c}=\\lambda"],
      ["Distance (2 points)", "d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}"]
    ],
    sections: [
      { h: "1. Coordinates, distance, section formula", body: [
        "Point P(x,y,z) in space; distance formula adds the third squared difference. Section formula as in 2D with three coordinates: internal division m:n gives ((mx₂+nx₁)/(m+n), …), midpoint averages all three; external division flips signs. Centroid of a tetrahedron = average of four vertices. These are mechanical — errors come from ratio cross-weighting, same caution as 2D."
      ]},
      { h: "2. Direction ratios and cosines", body: [
        "For line through (x₁,y₁,z₁),(x₂,y₂,z₂), direction ratios are differences (a,b,c) = (x₂−x₁, y₂−y₁, z₂−z₁) (any proportional triple works). Direction cosines (l,m,n) = (a,b,c)/√(a²+b²+c²) satisfy l²+m²+n² = 1 — the 3D echo of sin²+cos². Angle between lines: cosθ = |l₁l₂+m₁m₂+n₁m₂…| precisely |a₁a₂+b₁b₂+c₁c₂|/(√(a₁²+b₁²+c₁²)√(a₂²+b₂²+c₂²)) (absolute value for acute angle). Parallel ⇔ ratios proportional; perpendicular ⇔ dot sum zero."
      ], formula: "l^{2}+m^{2}+n^{2}=1,\\qquad \\cos\\theta=\\frac{|a_1a_2+b_1b_2+c_1c_2|}{\\sqrt{\\sum a_1^{2}}\\,\\sqrt{\\sum a_2^{2}}}" },
      { h: "3. Equation of a line; intersecting vs skew", body: [
        "Symmetric form (x−x₁)/a = (y−y₁)/b = (z−z₁)/c = λ: λ parametrises points (x₁+aλ, …); given two points, ratios are their differences. Two lines in space generally do <b>not</b> intersect and are not parallel — they are <b>skew</b>. Intersecting lines are coplanar: the determinant |x₂−x₁ y₂−y₁ z₂−z₁; a₁ b₁ c₁; a₂ b₂ c₂| = 0 is the coplanarity/intersection test. Parametric/vector form r = a + λb (Vector Algebra chapter) is equivalent and often faster."
      ], bullets: [
        "Line through (1,2,3) direction (2,−1,4): (x−1)/2 = (y−2)/(−1) = (z−3)/4.",
        "Foot-of-… style problems: set λ, impose the second condition, solve λ."
      ]},
      { h: "4. Shortest distance between skew lines", body: [
        "Skew lines L₁: r = a₁ + λb₁, L₂: r = a₂ + μb₂. The shortest connector is perpendicular to both, along b₁×b₂. Distance = |(a₂−a₁)·(b₁×b₂)|/|b₁×b₂| (scalar triple product over cross magnitude — Vector Algebra machinery). Its equation: the pair of planes through each line perpendicular to the common direction; foot points come from solving λ, μ so the joining vector ∥ b₁×b₂. Parallel lines: distance = |(a₂−a₁)×b̂₁| (magnitude of component perpendicular to direction)."
      ], formula: "d_{skew}=\\frac{\\big|(\\vec{a}_2-\\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)\\big|}{|\\vec{b}_1\\times\\vec{b}_2|}" },
      { h: "5. Worked example — angle and a line", body: [
        "Angle between lines with directions (1,2,2) and (2,1,−2): dot = 2+2−4 = 0 ⇒ perpendicular (θ = 90°) — zero computation beyond the dot product. Line through (2,1,−1) with direction ratios (1,2,−2): (x−2)/1 = (y−1)/2 = (z+1)/(−2); at λ = 3 point is (5,7,−7). Direction cosines of that line: magnitudes √(1+4+4)=3 ⇒ (1/3, 2/3, −2/3), checking 1/9+4/9+4/9 = 1 ✓."
      ]}
    ],
    misconceptions: [
      "'Any two non-parallel lines intersect' — in 3D they are usually skew; intersection needs the coplanarity test.",
      "'Direction ratios must satisfy sum of squares = 1' — only cosines do; ratios are proportional triples.",
      "'Shortest distance between skew lines is zero if extended' — extensions live in parallel planes (offset fixed) unless coplanar."
    ],
    summary: ["Distance/section gain a z-coordinate; ratios cross-weight as in 2D.", "Cosines: l²+m²+n²=1; angle via dot product of directions.", "Symmetric line form with parameter λ; intersecting ⇔ coplanar (determinant 0).", "Skew distance = |(a₂−a₁)·(b₁×b₂)|/|b₁×b₂|."]
  };

  C["vector-algebra"] = {
    intro: "Vectors carry magnitude <i>and</i> direction: dot products measure angles and projections, cross products measure areas and perpendiculars. This unit is the engine under 3D geometry and much of Physics — learn the two products as geometry, not just formulas.",
    formulas: [
      ["Dot product", "\\vec{a}\\cdot\\vec{b}=|a||b|\\cos\\theta=\\sum a_ib_i,\\qquad \\text{projection}=\\frac{\\vec{a}\\cdot\\hat{b}}{}"],
      ["Cross product", "|\\vec{a}\\times\\vec{b}|=|a||b|\\sin\\theta=\\text{area of parallelogram on }\\vec{a},\\vec{b}"],
      ["Section (position vectors)", "\\vec{r}=\\frac{m\\vec{b}+n\\vec{a}}{m+n}\\ \\text{(internal }m{:}n\\text{ from }a\\text{ to }b\\text{)}"]
    ],
    sections: [
      { h: "1. Vectors, position vectors, addition", body: [
        "A vector is specified by magnitude and direction (free vector); position vector of P(x,y,z) from origin is xi+yj+zk. Equality, zero vector, unit vector â = a/|a|, collinearity (λ multiples). Addition: triangle law (head-to-tail) and parallelogram law (diagonal = sum, magnitude |a+b| = √(a²+b²+2abcosθ)). Components in 3D: a = a₁î+a₂ĵ+a₃k̂, |a| = √(a₁²+a₂²+a₃²). Displacement AB⃗ = b − a (position vectors). Section formula in vector form mirrors coordinates."
      ], bullets: [
        "Triangle inequality: |a+b| ≤ |a|+|b|, equality iff same direction.",
        "Vector AB from A(a) to B(b) is b−a — the workhorse of 3D geometry."
      ]},
      { h: "2. Scalar (dot) product: angle and projection", body: [
        "a·b = |a||b|cosθ = a₁b₁+a₂b₂+a₃b₃ (components): commutative, distributive, <b>not</b> cancellative. Uses: angle between vectors (cosθ from the formula), perpendicularity test (a·b = 0), projection of a on b = (a·b)/|b| (scalar) with vector projection ((a·b)/|b|²)b, component of force along displacement (work = F·s in Physics). Self-dot: a·a = |a|²."
      ], formula: "\\vec{a}\\cdot\\vec{b}=|a||b|\\cos\\theta,\\qquad \\text{proj of }\\vec{a}\\text{ on }\\vec{b}=\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}" },
      { h: "3. Vector (cross) product: area and perpendicular", body: [
        "a×b is perpendicular to both (right-hand rule), magnitude |a||b|sinθ = parallelogram area (triangle = half). Component form via determinant |î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃|. Anti-commutative: a×b = −(b×a), and a×a = 0. Uses: area of triangle ½|AB×AC|, normal to a plane, torque τ = r×F, direction for skew-line distance (next door in 3D Geometry). Unit vectors: î×ĵ = k̂ cyclic."
      ], formula: "\\vec{a}\\times\\vec{b}=\\begin{vmatrix}\\hat{i}&\\hat{j}&\\hat{k}\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix},\\qquad |\\vec{a}\\times\\vec{b}|=|a||b|\\sin\\theta" },
      { h: "4. Worked example — angle, area, perpendicular", body: [
        "Let a = î+2ĵ+2k̂ (|a|=3), b = 3î−2ĵ+6k̂ (|b|=7). Dot = 3−4+12 = 11 ⇒ cosθ = 11/21 ⇒ θ ≈ 58°. Cross a×b = |î ĵ k̂; 1 2 2; 3 −2 6| = î(12+4) − ĵ(6−6) + k̂(−2−6) = 16î + 0ĵ − 8k̂, |a×b| = √(256+64) = √320 ≈ 17.9 (= parallelogram area; triangle half ≈ 8.9). Check: |a||b|sinθ = 21×sin58° ≈ 17.8 ✓ — dot and cross agree, a built-in verification for every such problem."
      ]}
    ],
    misconceptions: [
      "'a·b = 0 means one vector is zero' — it means perpendicular (for non-zero vectors).",
      "'Cross product is like dot product with signs' — cross is anti-commutative and returns a vector; dot returns a scalar. Never swap roles.",
      "'|a×b| = |a||b| always' — equality only at θ=90°; the sinθ factor is the point."
    ],
    summary: ["Position vector r=xî+yĵ+zk̂; AB⃗=b−a; section formula weighted oppositely.", "Dot: |a||b|cosθ = Σaᵢbᵢ → angle, ⟂ test, projection, work.", "Cross: determinant form, |a×b|=|a||b|sinθ → area, normals, torque.", "Cross-check: |a|²|b|² = (a·b)² + |a×b|²."]
  };

  C["statistics-probability"] = {
    intro: "Statistics summarises data (centre and spread); probability quantifies chance. The syllabus pairs them: grouped-data formulas for mean/median/mode and dispersion, then the addition/multiplication theorems, conditional probability with Bayes, and random-variable distributions.",
    formulas: [
      ["Grouped median & mode", "\\text{Med}=l+\\left(\\frac{n/2-cf}{f}\\right)h,\\qquad \\text{Mode}=l+\\frac{f_1-f_0}{2f_1-f_0-f_2}\\,h"],
      ["Variance (grouped)", "\\sigma^{2}=\\frac{\\sum f_ix_i^{2}}{\\sum f_i}-\\bar{x}^{2},\\qquad \\sigma=\\sqrt{\\sigma^{2}}"],
      ["Bayes' theorem", "P(A_i|E)=\\frac{P(E|A_i)P(A_i)}{\\sum_j P(E|A_j)P(A_j)}"],
      ["Conditional probability", "P(A|B)=\\frac{P(A\\cap B)}{P(B)},\\qquad P(A\\cap B)=P(A)P(B)\\ \\text{if independent}"]
    ],
    sections: [
      { h: "1. Central tendency: mean, median, mode", body: [
        "Mean x̄ = Σfx/Σf (grouped: class marks as x_i); step-deviation coding u_i = (x_i − A)/h shrinks arithmetic. Median: middle value (for grouped data, interpolate inside the median class containing the n/2-th observation with the formula above). Mode: most frequent class/value (formula above for grouped; direct for ungrouped). Empirical relation for moderately skewed data: Mode ≈ 3Median − 2Mean — a recognised shortcut, not a definition."
      ], bullets: [
        "Mean is outlier-sensitive; median is robust — choose by data shape in interpretation questions.",
        "Grouped formulas need continuous classes; adjust inclusive classes to true limits first."
      ]},
      { h: "2. Dispersion: mean deviation, variance, SD", body: [
        "Mean deviation = average absolute deviation about mean (or median — median minimises it; about mean is the syllabus default). Variance σ² = Σf(x−x̄)²/Σf, computed stably as Σfx²/Σf − x̄²; standard deviation σ = √σ² in original units (variance is squared — never compare SD of one dataset to variance of another). Step deviation: with u_i coded, σ = h√(Σfu²/Σf − (Σfu/Σf)²). Combined-sample mean/variance formulas appear in NCERT extensions."
      ], formula: "\\sigma^{2}=\\frac{\\sum f_ix_i^{2}}{N}-\\bar{x}^{2},\\qquad \\text{MD}=\\frac{\\sum f_i|x_i-\\bar{x}|}{N}" },
      { h: "3. Probability: addition, multiplication, independence", body: [
        "Classical P(E) = favourable/total (equally likely outcomes). Addition theorem: P(A∪B) = P(A)+P(B)−P(A∩B) (mutually exclusive ⇒ last term 0). Multiplication: P(A∩B) = P(A)P(B|A); independent events (one's outcome doesn't affect other) give P(A∩B) = P(A)P(B). Conditional P(A|B) restricts the sample space to B. 'At least one' complements dominate (1 − P(none)) — same complement reflex as counting."
      ], bullets: [
        "Mutually exclusive ≠ independent (exclusive events with positive probability are dependent).",
        "Independent repetition: coin/dice trials multiply straight."
      ]},
      { h: "4. Bayes' theorem and total probability", body: [
        "For a partition (A₁…Aₙ) of the sample space: P(E) = ΣP(E|Aᵢ)P(Aᵢ) (total probability), and posterior P(Aᵢ|E) = P(E|Aᵢ)P(Aᵢ)/P(E) (Bayes). The canonical setup: two factories/bags/tests with known defect/error rates — priors P(Aᵢ), likelihoods P(E|Aᵢ), flip to posterior. Most JEE errors are prior/likelihood swaps: label which is given before computing."
      ], formula: "P(A_i|E)=\\frac{P(E\\mid A_i)P(A_i)}{\\sum_kP(E\\mid A_k)P(A_k)}" },
      { h: "5. Random variables and distributions", body: [
        "A random variable X assigns numbers to outcomes with probability distribution P(X = x_i), Σp_i = 1. Mean E(X) = Σx_ip_i; variance Var(X) = Σ(x_i−μ)²p_i = E(X²) − μ². Bernoulli trials (n repetitions, success prob p): number of successes is Binomial(n,p) with P(X=k) = C(n,k)p^k(1−p)^(n−k), mean np, variance npq (q = 1−p) — a named sub-case in NCERT's probability chapter. Worked check: fair die — mean 3.5, E(X²) = (1+4+9+16+25+36)/6 = 91/6, Var = 91/6 − 12.25 = 35/12 ≈ 2.92, SD ≈ 1.71."
      ]}
    ],
    misconceptions: [
      "'P(A|B) = P(A)P(B)' — that's independence; conditional divides by P(B).",
      "'Variance and SD are interchangeable' — SD is the root (original units); rankings can differ when comparing variance to SD.",
      "'Bayes needs equal priors' — priors P(Aᵢ) are given weights; ignoring them is base-rate neglect."
    ],
    summary: ["Grouped median/mode interpolate in their class; mean via step-coding.", "σ² = Σfx²/N − x̄²; MD about median is minimal.", "P(A∪B) inclusion–exclusion; independent ⇒ multiply; conditional divides.", "Bayes flips likelihood×prior; random X: μ=Σxp, Var=E(X²)−μ²; Binomial mean np, var npq."]
  };

  if (typeof module !== "undefined" && module.exports) module.exports = g.JEE_CHAPTERS;
})(typeof window !== "undefined" ? window : globalThis);
