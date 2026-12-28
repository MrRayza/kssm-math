import type { Chapter } from './types';

export const FORM5: Chapter[] = [
  {
    id: 'f5-c1', form: 5, chapter: 1,
    title: 'Variation', bm: 'Ubahan', area: 'Relationship & Algebra',
    objectives: ['Identify direct, inverse and joint variation', 'Find the constant of variation k', 'Solve variation problems including combined variation'],
    concept: [
      'Direct variation: y increases proportionally with x, y = kx; graph is a straight line through the origin.',
      'Inverse variation: y = k/x; as x increases, y decreases and xy = k is constant.',
      'Joint variation combines variables, e.g. z = kxy or A = kr² (direct with square of r).',
      'Always find k from one complete pair of values before substituting new values.',
    ],
    formulas: [
      { name: 'Direct variation', expr: 'y ∝ x  ⇒  y = kx' },
      { name: 'Inverse variation', expr: 'y ∝ 1/x  ⇒  y = k/x  (xy = k)' },
      { name: 'Direct with square', expr: 'y ∝ x²  ⇒  y = kx²' },
      { name: 'Joint variation', expr: 'z ∝ xy  ⇒  z = kxy' },
    ],
    examples: [
      {
        title: 'Contoh 1: Inverse variation',
        problem: 'y varies inversely as x. When x = 4, y = 9. Find y when x = 6.',
        steps: ['y = k/x → k = xy = 4 × 9 = 36', 'When x = 6: y = 36/6 = 6'],
        answer: 'y = 6',
      },
    ],
    tips: ['Read the wording carefully: "varies directly as the square of" means y = kx², not kx.', 'Check that k stays constant for every given pair.'],
    terms: [{ en: 'Direct variation', bm: 'Ubahan langsung' }, { en: 'Inverse variation', bm: 'Ubahan songsang' }, { en: 'Constant of variation', bm: 'Pemalar ubahan' }, { en: 'Joint variation', bm: 'Ubahan bergabung' }],
  },
  {
    id: 'f5-c2', form: 5, chapter: 2,
    title: 'Matrices', bm: 'Matriks', area: 'Relationship & Algebra',
    objectives: ['Identify order and elements of a matrix', 'Perform matrix addition, subtraction and scalar multiplication', 'Multiply two matrices and solve matrix equations'],
    concept: [
      'A matrix of order m × n has m rows and n columns; element aᵢⱼ is in row i, column j.',
      'Matrices can be added or subtracted only if they have the SAME order; add/subtract corresponding elements.',
      'Scalar multiplication multiplies every element by the scalar.',
      'For AB, the number of columns of A must equal the number of rows of B; the result has order (rows of A) × (columns of B). Matrix multiplication is NOT commutative (AB ≠ BA in general).',
    ],
    formulas: [
      { name: 'Matrix product', expr: '(AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ', note: 'Row × column' },
      { name: 'Identity matrix', expr: 'AI = IA = A', note: 'I has 1s on diagonal, 0s elsewhere' },
      { name: '2×2 determinant', expr: 'det A = ad − bc', note: 'For A = [[a, b], [c, d]]' },
      { name: '2×2 inverse', expr: 'A⁻¹ = 1/(ad − bc) [[d, −b], [−c, a]]', note: 'Exists when ad − bc ≠ 0' },
    ],
    examples: [
      {
        title: 'Contoh 1: Matrix multiplication',
        problem: 'Find AB if A = [[2, 1], [3, 4]] and B = [[1, 0], [2, 5]].',
        steps: ['Row 1 × Col 1: 2×1 + 1×2 = 4 ; Row 1 × Col 2: 2×0 + 1×5 = 5', 'Row 2 × Col 1: 3×1 + 4×2 = 11 ; Row 2 × Col 2: 3×0 + 4×5 = 20'],
        answer: 'AB = [[4, 5], [11, 20]]',
      },
    ],
    tips: ['Check orders before multiplying: (2×3)(3×2) → (2×2) is valid; (2×3)(2×3) is impossible.', 'If A is singular (det = 0), A⁻¹ does not exist.'],
    terms: [{ en: 'Matrix', bm: 'Matriks' }, { en: 'Order', bm: 'Peringkat' }, { en: 'Identity matrix', bm: 'Matriks identiti' }, { en: 'Determinant / Inverse', bm: 'Penentu / Songsangan' }],
  },
  {
    id: 'f5-c3', form: 5, chapter: 3,
    title: 'Consumer Mathematics: Insurance', bm: 'Matematik Pengguna: Insurans', area: 'Numbers & Operations',
    objectives: ['Explain risk, premium and cover/indemnity', 'Calculate annual and monthly premiums', 'Compute claim amounts and co-insurance contributions'],
    concept: [
      'Insurance transfers financial risk from an individual to an insurer in exchange for a premium.',
      'Sum insured is the maximum liability; premium depends on risk factors such as age, sum insured and deductible.',
      'In co-insurance (e.g. 80/20), the insurer pays the stated percentage of an eligible claim and the policyholder pays the rest.',
      'No-claim discount (NCD) reduces the renewal premium after claim-free years.',
    ],
    formulas: [
      { name: 'Premium total', expr: 'Annual premium = monthly premium × 12' },
      { name: 'Insurer share', expr: 'Insurer pays = (co-insurance %) × eligible claim', note: 'Subject to sum insured' },
      { name: 'Policyholder share', expr: 'Own contribution = claim − insurer pays' },
    ],
    examples: [
      {
        title: 'Contoh 1: Co-insurance',
        problem: 'A medical bill of RM4 000 is covered by an 80/20 co-insurance plan. How much does the insurer pay?',
        steps: ['Insurer pays 80% of RM4 000 = 0.8 × 4000 = RM3 200', 'Policyholder pays 20% = RM800'],
        answer: 'Insurer RM3 200; policyholder RM800',
      },
    ],
    tips: ['Check the deductible (excess) and policy limits before computing a claim.', 'NCD applies to the premium, not to the claim amount.'],
    terms: [{ en: 'Premium', bm: 'Premium' }, { en: 'Sum insured / Cover', bm: 'Jumlah diinsuranskan / Perlindungan' }, { en: 'Claim', bm: 'Tuntutan' }, { en: 'Deductible', bm: 'Potongan sendiri' }],
  },
  {
    id: 'f5-c4', form: 5, chapter: 4,
    title: 'Consumer Mathematics: Taxation', bm: 'Matematik Pengguna: Percukaian', area: 'Numbers & Operations',
    objectives: ['Compute income tax using tax brackets and rebates', 'Calculate GST/SST and service tax', 'Interpret payslips and tax statements'],
    concept: [
      'Taxable income = gross income − allowable deductions − special reliefs; tax charged is based on chargeable income brackets.',
      'Progressive tax: different rates apply to successive bands of chargeable income, NOT to the whole income.',
      'Sales and Service Tax (SST): sales tax on taxable goods, service tax on taxable services; compute tax = rate × taxable amount.',
      'Always check the current year\'s LHDN rates and reliefs for official calculations.',
    ],
    formulas: [
      { name: 'Chargeable income', expr: 'Chargeable = Gross income − Reliefs − Deductions' },
      { name: 'Tax on amount', expr: 'Tax = rate × taxable amount' },
      { name: 'Price including tax', expr: 'Total = price × (1 + tax rate)' },
    ],
    examples: [
      {
        title: 'Contoh 1: Service tax',
        problem: 'A restaurant bill is RM120 plus 6% service tax. Find the total bill.',
        steps: ['Tax = 6% × RM120 = 0.06 × 120 = RM7.20', 'Total = RM120 + RM7.20 = RM127.20'],
        answer: 'RM127.20',
      },
    ],
    tips: ['In progressive tax, only the income within each band is taxed at that band\'s rate.', 'Tax rates and reliefs change by year — verify with LHDN / MPM for exams.'],
    terms: [{ en: 'Taxable income', bm: 'Pendapatan bercukai' }, { en: 'Relief / Rebate', bm: 'Pelepasan / Rebat' }, { en: 'SST', bm: 'Cukai Jualan dan Perkhidmatan' }, { en: 'Progressive tax', bm: 'Cukai progresif' }],
  },
  {
    id: 'f5-c5', form: 5, chapter: 5,
    title: 'Congruency, Enlargement & Combined Transformations', bm: 'Kekongruenan, Pembesaran dan Gabungan Transformasi', area: 'Measurement & Geometry',
    objectives: ['Verify congruency using SSS, SAS, ASA, AAS, RHS', 'Perform enlargement with scale factor k about a centre', 'Describe combined transformations and tessellations'],
    concept: [
      'Congruent shapes have identical size and shape (matching sides and angles); tests: SSS, SAS, ASA, AAS, RHS (hypotenuse–side for right triangles).',
      'Enlargement with scale factor k and centre O maps P to P′ where OP′ = k·OP; area scale factor = k² and volume scale factor = k³.',
      'k > 0: same side of centre; k < 0: image on opposite side (equivalent to 180° rotation plus enlargement).',
      'A combined transformation is described in order: e.g. "translation T followed by reflection R" means apply T first.',
    ],
    formulas: [
      { name: 'Enlargement', expr: 'OP′ = k × OP', note: 'k = scale factor' },
      { name: 'Area scale', expr: 'Area(image) = k² × Area(object)' },
      { name: 'Volume scale', expr: 'Volume(image) = k³ × Volume(object)' },
    ],
    examples: [
      {
        title: 'Contoh 1: Enlargement area',
        problem: 'A triangle of area 12 cm² is enlarged with scale factor 3. Find the image area.',
        steps: ['Area scale factor = k² = 3² = 9', 'Image area = 9 × 12 = 108 cm²'],
        answer: '108 cm²',
      },
    ],
    tips: ['Read combined transformations from left to right — the order changes the final image.', 'A negative scale factor places the image on the opposite side of the centre.'],
    terms: [{ en: 'Congruent', bm: 'Kongruen' }, { en: 'Enlargement / Scale factor', bm: 'Pembesaran / Faktor skala' }, { en: 'Centre of enlargement', bm: 'Pusat pembesaran' }, { en: 'Tessellation', bm: 'Teselasi' }],
  },
  {
    id: 'f5-c6', form: 5, chapter: 6,
    title: 'Ratios and Graphs of Trigonometric Functions', bm: 'Nisbah dan Graf Fungsi Trigonometri', area: 'Measurement & Geometry',
    objectives: ['Find sine, cosine and tangent for angles 0° ≤ θ ≤ 360°', 'Use the ASTC quadrant rule', 'Sketch y = sin x, y = cos x and y = tan x graphs'],
    concept: [
      'On a unit circle, for angle θ measured anticlockwise from the positive x-axis: x = cos θ, y = sin θ, tan θ = sin θ/cos θ.',
      'ASTC: Quadrant I (0°–90°) all positive; II (90°–180°) sin positive; III (180°–270°) tan positive; IV (270°–360°) cos positive.',
      'Reference angle = acute angle to the nearest x-axis: use 180° − θ (QII), θ − 180° (QIII), 360° − θ (QIV).',
      'sin and cos have period 360° and amplitude 1; tan has period 180° with asymptotes where cos θ = 0 (90°, 270°).',
    ],
    formulas: [
      { name: 'Pythagorean identity', expr: 'sin²θ + cos²θ = 1' },
      { name: 'Tangent identity', expr: 'tan θ = sin θ / cos θ' },
      { name: 'Special angles', expr: 'sin 30° = ½, cos 60° = ½, tan 45° = 1' },
      { name: 'Periods', expr: 'sin, cos: 360° ;  tan: 180°' },
    ],
    examples: [
      {
        title: 'Contoh 1: Quadrant II',
        problem: 'Given sin θ = 0.5 and θ is obtuse, find θ.',
        steps: ['Reference angle = sin⁻¹(0.5) = 30°', 'Obtuse means Quadrant II: θ = 180° − 30°', 'θ = 150° (sin 150° = 0.5 ✓)'],
        answer: 'θ = 150°',
      },
    ],
    tips: ['There are usually TWO angles in 0° ≤ θ ≤ 360° for a given sine or cosine value — always check the stated quadrant or range.', 'cos θ = 0 at 90° and 270°, so tan θ is undefined there.'],
    terms: [{ en: 'Quadrant', bm: 'Sukuan' }, { en: 'Reference angle', bm: 'Sudut rujukan' }, { en: 'Amplitude', bm: 'Amplitud' }, { en: 'Period', bm: 'Tempoh' }, { en: 'Asymptote', bm: 'Asimptot' }],
  },
  {
    id: 'f5-c7', form: 5, chapter: 7,
    title: 'Measures of Dispersion for Grouped Data', bm: 'Sukatan Serakan Data Terkumpul', area: 'Statistics & Probability',
    objectives: ['Construct cumulative frequency tables and ogives', 'Estimate median, quartiles and interquartile range from grouped data', 'Calculate variance and standard deviation from grouped data'],
    concept: [
      'For grouped data, use the class midpoint x to represent all values in a class.',
      'Mean = Σ(fx)/Σf; variance = Σ(fx²)/Σf − x̄²; standard deviation = √variance.',
      'An ogive (cumulative frequency curve) estimates the median at cumulative frequency N/2, Q₁ at N/4 and Q₃ at 3N/4.',
    ],
    formulas: [
      { name: 'Grouped mean', expr: 'x̄ = Σ(fx) / Σf', note: 'x = class midpoint' },
      { name: 'Grouped variance', expr: 'σ² = Σ(fx²)/Σf − x̄²' },
      { name: 'Ogive reading', expr: 'Median at F = N/2 ; Q₁ at N/4 ; Q₃ at 3N/4' },
      { name: 'Interquartile range', expr: 'IQR = Q₃ − Q₁' },
    ],
    examples: [
      {
        title: 'Contoh 1: Grouped mean',
        problem: 'Find the estimated mean of marks grouped as 10–19 (f = 3), 20–29 (f = 7), 30–39 (f = 5).',
        steps: ['Midpoints x = 14.5, 24.5, 34.5', 'Σfx = 3(14.5) + 7(24.5) + 5(34.5) = 43.5 + 171.5 + 172.5 = 387.5', 'Σf = 15 → x̄ = 387.5/15 ≈ 25.83'],
        answer: '≈ 25.83 marks',
      },
    ],
    tips: ['Class midpoint = (lower boundary + upper boundary)/2 — use class BOUNDARIES if there is a gap between classes.', 'Read ogives horizontally at the required cumulative frequency, then vertically down to the x-axis.'],
    terms: [{ en: 'Grouped data', bm: 'Data terkumpul' }, { en: 'Class interval / Midpoint', bm: 'Selang kelas / Titik tengah kelas' }, { en: 'Cumulative frequency', bm: 'Frekuensi longgokan' }, { en: 'Ogive', bm: 'Ogif' }],
  },
  {
    id: 'f5-c8', form: 5, chapter: 8,
    title: 'Mathematical Modeling', bm: 'Pemodelan Matematik', area: 'Relationship & Algebra',
    objectives: ['Translate real-life situations into mathematical models', 'Choose and apply appropriate models (linear, quadratic, proportionality)', 'Interpret, validate and refine results'],
    concept: [
      'A mathematical model simplifies a real situation using variables, equations, graphs or inequalities to make predictions.',
      'Common steps: understand the problem → define variables → form a model → solve → interpret and check reasonableness → refine.',
      'Linear models suit constant rates; quadratic models suit trajectories and area optimisation; variation models suit proportional relationships.',
      'Always check whether the answer makes sense in context (e.g. negative length or non-integer number of people is invalid).',
    ],
    formulas: [
      { name: 'Linear model', expr: 'y = mx + c', note: 'Constant rate m, starting value c' },
      { name: 'Quadratic model', expr: 'h(t) = −4.9t² + ut + h₀', note: 'Projectile height under gravity (m/s)' },
      { name: 'Optimisation', expr: 'Vertex at t = −b/(2a)', note: 'Maximum when a < 0' },
    ],
    examples: [
      {
        title: 'Contoh 1: Cost model',
        problem: 'A taxi charges a fixed RM4 plus RM2.50 per km. Write a model for cost C for d km and find the cost of 12 km.',
        steps: ['Fixed charge = 4, rate = 2.5 per km → C = 4 + 2.5d', 'For d = 12: C = 4 + 2.5(12) = 4 + 30 = RM34'],
        answer: 'C = 4 + 2.5d ; C(12) = RM34',
      },
    ],
    tips: ['State the valid domain of your model (e.g. d ≥ 0).', 'Compare your model\'s prediction with known data to check whether it is reasonable.'],
    terms: [{ en: 'Model', bm: 'Model' }, { en: 'Variable', bm: 'Pemboleh ubah' }, { en: 'Assumption', bm: 'Andaian' }, { en: 'Validation', bm: 'Pengesahan' }],
  },
];
