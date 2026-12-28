import type { Chapter } from './types';

export const FORM3: Chapter[] = [
  {
    id: 'f3-c1', form: 3, chapter: 1,
    title: 'Indices', bm: 'Indeks', area: 'Numbers & Operations',
    objectives: ['Use index notation and laws of indices', 'Evaluate fractional indices', 'Solve simple exponential equations'],
    concept: [
      'In aⁿ, a is the base and n is the index (exponent): aⁿ = a × a × … × a (n factors).',
      'The laws of indices work for all rational exponents when bases are positive and non-zero.',
      'A fractional index a^(m/n) = (ⁿ√a)ᵐ; in particular a^(1/2) = √a and a^(1/3) = ∛a.',
      'Zero index: a⁰ = 1 (a ≠ 0). Negative index: a⁻ⁿ = 1/aⁿ.',
    ],
    formulas: [
      { name: 'Product / Quotient', expr: 'aᵐ × aⁿ = aᵐ⁺ⁿ ;  aᵐ ÷ aⁿ = aᵐ⁻ⁿ' },
      { name: 'Power of power', expr: '(aᵐ)ⁿ = aᵐⁿ ;  (ab)ⁿ = aⁿbⁿ' },
      { name: 'Negative & zero', expr: 'a⁻ⁿ = 1/aⁿ ;  a⁰ = 1' },
      { name: 'Fractional index', expr: 'a^(m/n) = (ⁿ√a)ᵐ' },
    ],
    examples: [
      {
        title: 'Contoh 1: Simplify indices',
        problem: 'Evaluate 2³ × 2⁻⁵ ÷ 2⁻².',
        steps: ['2³ × 2⁻⁵ = 2^(3 − 5) = 2⁻²', '2⁻² ÷ 2⁻² = 2^(-2 − (−2)) = 2⁰', '2⁰ = 1'],
        answer: '1',
      },
      {
        title: 'Contoh 2: Fractional index',
        problem: 'Evaluate 27^(2/3).',
        steps: ['27^(1/3) = ∛27 = 3', 'Then 3² = 9'],
        answer: '9',
      },
    ],
    tips: ['Only combine powers with the SAME base: 2³ × 3² cannot be simplified by adding indices.', 'a⁻² is NOT −a²: the negative index means reciprocal.'],
    terms: [{ en: 'Index / Exponent', bm: 'Indeks' }, { en: 'Base', bm: 'Asas' }, { en: 'Reciprocal', bm: 'Salungan / Resiprokal' }],
  },
  {
    id: 'f3-c2', form: 3, chapter: 2,
    title: 'Standard Form', bm: 'Bentuk Piawai', area: 'Numbers & Operations',
    objectives: ['Write numbers in standard form A × 10ⁿ', 'Round off numbers to a given number of significant figures', 'Perform operations in standard form'],
    concept: [
      'Standard form is A × 10ⁿ where 1 ≤ A < 10 and n is an integer.',
      'For large numbers (≥ 10), n is positive; for small numbers (0 < x < 1), n is negative.',
      'Significant figures: start counting from the first non-zero digit; zeros between non-zero digits and trailing zeros after a decimal point are significant.',
      'When adding/subtracting in standard form, first make the powers of 10 the same.',
    ],
    formulas: [
      { name: 'Standard form', expr: 'A × 10ⁿ ,  1 ≤ A < 10' },
      { name: 'Moving decimal left k places', expr: 'n = +k', note: 'Large number' },
      { name: 'Moving decimal right k places', expr: 'n = −k', note: 'Small number' },
    ],
    examples: [
      {
        title: 'Contoh 1: Convert',
        problem: 'Write 0.000 45 and 3 200 000 in standard form.',
        steps: ['0.000 45 = 4.5 × 10⁻⁴ (decimal moved 4 places right)', '3 200 000 = 3.2 × 10⁶ (decimal moved 6 places left)'],
        answer: '4.5 × 10⁻⁴ and 3.2 × 10⁶',
      },
    ],
    tips: ['A must be at least 1 but strictly less than 10 — 12 × 10³ is NOT standard form.', 'Round only at the end of multi-step calculations.'],
    terms: [{ en: 'Standard form', bm: 'Bentuk piawai' }, { en: 'Significant figures', bm: 'Angka bererti' }, { en: 'Scientific notation', bm: 'Tatatanda saintifik' }],
  },
  {
    id: 'f3-c3', form: 3, chapter: 3,
    title: 'Consumer Mathematics: Savings, Investment, Credit & Debt', bm: 'Matematik Pengguna: Simpanan dan Pelaburan, Kredit dan Hutang', area: 'Numbers & Operations',
    objectives: ['Calculate simple and compound interest', 'Compute returns, risk and average cost per share', 'Calculate credit card interest and loan instalments'],
    concept: [
      'Simple interest is calculated only on the original principal every year.',
      'Compound interest is calculated on principal plus accumulated interest (interest earns interest).',
      'For shares, total cost = number of shares × price per share + brokerage/fees; average cost = total cost ÷ number of shares.',
      'Credit card interest is usually charged daily on the outstanding balance; late payments increase total debt.',
    ],
    formulas: [
      { name: 'Simple interest', expr: 'I = P r t ;  A = P + I', note: 'r as a decimal per year' },
      { name: 'Compound amount', expr: 'A = P(1 + r)ⁿ', note: 'Compounded once per period for n periods' },
      { name: 'Average cost per share', expr: 'Average cost = total cost / number of shares' },
    ],
    examples: [
      {
        title: 'Contoh 1: Simple vs compound',
        problem: 'RM2 000 is invested at 5% per annum for 2 years. Find the total amount under (a) simple and (b) compound interest.',
        steps: ['(a) Simple: I = 2000 × 0.05 × 2 = RM200 → A = RM2 200', '(b) Compound: A = 2000(1.05)² = 2000 × 1.1025 = RM2 205', 'Compound earns RM5 more over 2 years'],
        answer: '(a) RM2 200  (b) RM2 205',
      },
    ],
    tips: ['Convert percentages to decimals before substituting (5% = 0.05).', 'For compound interest with n compounding periods per year use A = P(1 + r/n)^(nt).'],
    terms: [{ en: 'Principal', bm: 'Modal / Prinsipal' }, { en: 'Simple / Compound interest', bm: 'Faedah mudah / kompaun' }, { en: 'Dividend', bm: 'Dividen' }, { en: 'Instalment', bm: 'Ansuran' }],
  },
  {
    id: 'f3-c4', form: 3, chapter: 4,
    title: 'Scale Drawings', bm: 'Lukisan Berskala', area: 'Measurement & Geometry',
    objectives: ['Interpret scales in ratios and representative fractions', 'Find drawing length and actual length', 'Construct scale drawings of plans and maps'],
    concept: [
      'Scale = drawing length : actual length, in the SAME units.',
      'A representative fraction 1 : 500 means 1 cm on the drawing represents 500 cm (= 5 m) in reality.',
      'Area scale is the square of the length scale: if length scale is 1 : k, area scale is 1 : k².',
    ],
    formulas: [
      { name: 'Scale', expr: 'Scale = drawing length / actual length' },
      { name: 'Actual length', expr: 'Actual = drawing × scale factor' },
      { name: 'Area scale', expr: '(1 : k)² = 1 : k²' },
    ],
    examples: [
      {
        title: 'Contoh 1: Map distance',
        problem: 'A map has scale 1 : 25 000. Two towns are 8 cm apart on the map. Find the actual distance in km.',
        steps: ['Actual = 8 × 25 000 = 200 000 cm', 'Convert to metres: 200 000 ÷ 100 = 2 000 m', 'Convert to km: 2 000 ÷ 1 000 = 2 km'],
        answer: '2 km',
      },
    ],
    tips: ['Convert cm → m (÷100) → km (÷1000) carefully.', 'If a scale has different units (e.g. 1 cm : 2 m), convert first before simplifying.'],
    terms: [{ en: 'Scale', bm: 'Skala' }, { en: 'Representative fraction', bm: 'Pecahan wakilan' }, { en: 'Actual length', bm: 'Ukuran sebenar' }],
  },
  {
    id: 'f3-c5', form: 3, chapter: 5,
    title: 'Trigonometric Ratios', bm: 'Nisbah Trigonometri', area: 'Measurement & Geometry',
    objectives: ['Define sine, cosine and tangent in right-angled triangles', 'Find sides and acute angles using trigonometric ratios', 'Solve applied trigonometry problems'],
    concept: [
      'Relative to a chosen acute angle θ: opposite (opposite θ), adjacent (next to θ, not hypotenuse), hypotenuse (longest side).',
      'SOH-CAH-TOA: sin θ = Opp/Hyp, cos θ = Adj/Hyp, tan θ = Opp/Adj.',
      'Use sin⁻¹, cos⁻¹, tan⁻¹ to find an angle when the ratio is known; ensure calculator is in DEGREE mode.',
    ],
    formulas: [
      { name: 'SOH', expr: 'sin θ = Opposite / Hypotenuse' },
      { name: 'CAH', expr: 'cos θ = Adjacent / Hypotenuse' },
      { name: 'TOA', expr: 'tan θ = Opposite / Adjacent' },
      { name: 'Pythagorean identity', expr: 'sin²θ + cos²θ = 1' },
    ],
    examples: [
      {
        title: 'Contoh 1: Finding a side',
        problem: 'In a right triangle, ∠A = 35° and hypotenuse AB = 12 cm. Find the side opposite ∠A.',
        steps: ['Opp = sin 35° × Hyp', 'Opp = sin 35° × 12 ≈ 0.5736 × 12', 'Opp ≈ 6.88 cm'],
        answer: '6.88 cm (2 d.p.)',
      },
    ],
    tips: ['Check your calculator is in DEG (not RAD) mode before using trig keys.', 'Label Opp, Adj, Hyp on the diagram before selecting sin, cos or tan.'],
    terms: [{ en: 'Sine / Cosine / Tangent', bm: 'Sinus / Kosinus / Tangen' }, { en: 'Hypotenuse', bm: 'Hipotenus' }, { en: 'Adjacent / Opposite', bm: 'Bersebelahan / Bertentangan' }],
  },
  {
    id: 'f3-c6', form: 3, chapter: 6,
    title: 'Angles and Tangents of Circles', bm: 'Sudut dan Tangen bagi Bulatan', area: 'Measurement & Geometry',
    objectives: ['Apply angle-at-centre and angle-at-circumference theorems', 'Use properties of cyclic quadrilaterals', 'Solve tangent and secant angle problems'],
    concept: [
      'The angle subtended by an arc at the centre is twice the angle subtended at the circumference (on the same arc).',
      'Angles in the same segment are equal. An angle in a semicircle is 90°.',
      'Opposite angles of a cyclic quadrilateral sum to 180°; an exterior angle equals the opposite interior angle.',
      'A tangent is perpendicular to the radius at the point of contact; two tangents from an external point are equal. Tangent-chord angle equals the angle in the alternate segment.',
    ],
    formulas: [
      { name: 'Centre vs circumference', expr: 'Angle at centre = 2 × angle at circumference', note: 'Same arc' },
      { name: 'Angle in semicircle', expr: 'θ = 90°', note: 'Diameter subtends right angle' },
      { name: 'Cyclic quadrilateral', expr: 'Opposite angles sum to 180°' },
    ],
    examples: [
      {
        title: 'Contoh 1: Angle at centre',
        problem: 'An arc subtends an angle of 65° at the circumference. Find the angle it subtends at the centre.',
        steps: ['Use the theorem: angle at centre = 2 × angle at circumference', '= 2 × 65° = 130°'],
        answer: '130°',
      },
    ],
    tips: ['Identify the arc first — the theorem applies only when both angles stand on the SAME arc.', 'Add the radius to the point of tangency to create a 90° angle or an isosceles triangle.'],
    terms: [{ en: 'Circumference angle', bm: 'Sudut pada lilitan' }, { en: 'Central angle', bm: 'Sudut pusat' }, { en: 'Cyclic quadrilateral', bm: 'Sisi empat kitaran' }, { en: 'Tangent', bm: 'Tangen' }],
  },
  {
    id: 'f3-c7', form: 3, chapter: 7,
    title: 'Plans and Elevations', bm: 'Pelan dan Dongakan', area: 'Measurement & Geometry',
    objectives: ['Understand orthogonal projection', 'Draw plan (top) and front/side elevations of solids', 'Interpret 3D objects from 2D views'],
    concept: [
      'Orthogonal projection shows a 3D object from perpendicular directions using parallel projectors.',
      'A plan is the view from directly above; a front elevation is the view from the front; a side elevation is from the side.',
      'Hidden edges are drawn with dashed lines; visible edges are solid lines.',
    ],
    formulas: [
      { name: 'Views', expr: 'Plan = top view ; Front elevation = view from front ; Side = view from side' },
      { name: 'Projection rule', expr: 'Width of front = width of plan ; height of side = height of front' },
    ],
    examples: [
      {
        title: 'Contoh 1: Interpreting views',
        problem: 'A solid built from unit cubes has a plan showing 3 squares in a row and a front elevation 3 wide × 2 high. What is the minimum number of cubes?',
        steps: ['Plan shows 3 columns of cubes, each 1 deep', 'Front elevation height 2 means at least one column is 2 cubes high', 'Minimum = 1 + 1 + 2 = 4 cubes'],
        answer: '4 cubes',
      },
    ],
    tips: ['Align the plan directly below the front elevation: their widths must match.', 'Use a grid and count squares carefully — do not sketch freehand.'],
    terms: [{ en: 'Orthogonal projection', bm: 'Unjuran ortogon' }, { en: 'Plan', bm: 'Pelan' }, { en: 'Elevation', bm: 'Dongakan' }, { en: 'Hidden line', bm: 'Garis tersembunyi' }],
  },
  {
    id: 'f3-c8', form: 3, chapter: 8,
    title: 'Loci in Two Dimensions', bm: 'Lokus dalam Dua Dimensi', area: 'Measurement & Geometry',
    objectives: ['Describe loci of points satisfying a distance condition', 'Construct standard 2D loci', 'Find intersection of two loci'],
    concept: [
      'A locus is the set of all points satisfying a given condition.',
      'Equidistant from a fixed point P → circle centred at P; equidistant from two points A and B → perpendicular bisector of AB.',
      'Fixed distance from a line → pair of parallel lines; equidistant from two intersecting lines → pair of angle bisectors.',
    ],
    formulas: [
      { name: 'Circle locus', expr: 'Distance from P = r  →  circle(P, r)' },
      { name: 'Perpendicular bisector', expr: 'PA = PB  →  perpendicular bisector of AB' },
      { name: 'Angle bisectors', expr: 'Equal distance from two lines → internal & external bisectors' },
    ],
    examples: [
      {
        title: 'Contoh 1: Two conditions',
        problem: 'Describe the locus of points 3 cm from point A and equidistant from A and B.',
        steps: ['3 cm from A → circle centre A radius 3 cm', 'Equidistant from A and B → perpendicular bisector of AB', 'The required locus is the point(s) where the circle meets the bisector'],
        answer: 'Intersection of circle(A, 3 cm) and perpendicular bisector of AB',
      },
    ],
    tips: ['Use compass and ruler construction marks — do not erase them.', '"At most r cm from P" gives a disc (circle and its interior), not just the circumference.'],
    terms: [{ en: 'Locus', bm: 'Lokus' }, { en: 'Equidistant', bm: 'Sama jarak' }, { en: 'Perpendicular bisector', bm: 'Pembahagi dua serenjang' }, { en: 'Angle bisector', bm: 'Pembahagi dua sudut' }],
  },
  {
    id: 'f3-c9', form: 3, chapter: 9,
    title: 'Straight Lines', bm: 'Garis Lurus', area: 'Relationship & Algebra',
    objectives: ['Find gradient and intercepts of a straight line', 'Determine equations of lines through a point with a given gradient', 'Solve problems involving parallel and perpendicular lines and intersections'],
    concept: [
      'The standard equation y = mx + c gives gradient m and y-intercept c directly.',
      'Parallel lines have the same gradient (m₁ = m₂); perpendicular lines satisfy m₁m₂ = −1.',
      'To find a point of intersection, solve the two line equations simultaneously.',
    ],
    formulas: [
      { name: 'Gradient-intercept', expr: 'y = mx + c' },
      { name: 'Through a point', expr: 'y − y₁ = m(x − x₁)' },
      { name: 'Parallel / Perpendicular', expr: 'Parallel: m₂ = m₁ ;  Perpendicular: m₂ = −1/m₁' },
    ],
    examples: [
      {
        title: 'Contoh 1: Equation of a line',
        problem: 'Find the equation of the line with gradient 3 passing through (2, 7).',
        steps: ['Use y − y₁ = m(x − x₁): y − 7 = 3(x − 2)', 'Expand: y − 7 = 3x − 6', 'y = 3x + 1'],
        answer: 'y = 3x + 1',
      },
    ],
    tips: ['Rearrange equations such as 2x + 3y = 6 into y = mx + c before reading off the gradient.', 'Vertical lines have equation x = k (undefined gradient); horizontal lines y = k (m = 0).'],
    terms: [{ en: 'Straight line', bm: 'Garis lurus' }, { en: 'Gradient', bm: 'Kecerunan' }, { en: 'Intercept', bm: 'Pintasan' }, { en: 'Point of intersection', bm: 'Titik persilangan' }],
  },
];
