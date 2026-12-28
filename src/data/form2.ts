import type { Chapter } from './types';

export const FORM2: Chapter[] = [
  {
    id: 'f2-c1', form: 2, chapter: 1,
    title: 'Patterns and Sequences', bm: 'Pola dan Jujukan', area: 'Numbers & Operations',
    objectives: ['Recognise number patterns', 'Find the nth term of arithmetic and geometric sequences', 'Continue and describe sequences'],
    concept: [
      'A sequence is an ordered list of numbers following a rule; each number is a term.',
      'Arithmetic sequence: constant difference d between consecutive terms; Tₙ = a + (n − 1)d.',
      'Geometric sequence: constant ratio r between consecutive terms; Tₙ = a·rⁿ⁻¹.',
      'Pascal\'s triangle gives triangular and other number patterns.',
    ],
    formulas: [
      { name: 'Arithmetic sequence', expr: 'Tₙ = a + (n − 1)d', note: 'a = first term, d = common difference' },
      { name: 'Geometric sequence', expr: 'Tₙ = a rⁿ⁻¹', note: 'r = common ratio' },
      { name: 'Common difference', expr: 'd = T₂ − T₁', note: 'Check T₃ − T₂ = d too' },
    ],
    examples: [
      {
        title: 'Contoh 1: Arithmetic nth term',
        problem: 'Find the 12th term of the sequence 5, 9, 13, 17, …',
        steps: ['a = 5, d = 9 − 5 = 4', 'T₁₂ = 5 + (12 − 1) × 4', 'T₁₂ = 5 + 44 = 49'],
        answer: 'T₁₂ = 49',
      },
    ],
    tips: ['Check whether the difference or the ratio is constant before choosing a formula.', 'n − 1, not n, counts the number of steps from the first term.'],
    terms: [{ en: 'Sequence', bm: 'Jujukan' }, { en: 'Pattern', bm: 'Pola' }, { en: 'Common difference', bm: 'Beza sepunya' }, { en: 'Common ratio', bm: 'Nisbah sepunya' }],
  },
  {
    id: 'f2-c2', form: 2, chapter: 2,
    title: 'Factorisation and Algebraic Fractions', bm: 'Pemfaktoran dan Pecahan Algebra', area: 'Relationship & Algebra',
    objectives: ['Factorise expressions using common factors and difference of two squares', 'Factorise quadratic expressions', 'Simplify and perform operations on algebraic fractions'],
    concept: [
      'Factorisation reverses expansion: ab + ac = a(b + c). Always take out the greatest common factor first.',
      'Difference of two squares: a² − b² = (a − b)(a + b).',
      'Quadratic x² + (p + q)x + pq = (x + p)(x + q): find two numbers with sum (p + q) and product pq.',
      'For algebraic fractions, factorise numerator and denominator first, then cancel common factors; never cancel terms that are added.',
    ],
    formulas: [
      { name: 'Common factor', expr: 'ma + mb = m(a + b)' },
      { name: 'Difference of two squares', expr: 'a² − b² = (a − b)(a + b)' },
      { name: 'Quadratic', expr: 'x² + (p + q)x + pq = (x + p)(x + q)' },
    ],
    examples: [
      {
        title: 'Contoh 1: Quadratic factorisation',
        problem: 'Factorise x² − x − 12.',
        steps: ['Find two integers with product −12 and sum −1', 'The pair is −4 and +3', 'So x² − x − 12 = (x − 4)(x + 3)'],
        answer: '(x − 4)(x + 3)',
      },
      {
        title: 'Contoh 2: Algebraic fraction',
        problem: 'Simplify (x² − 9)/(x + 3).',
        steps: ['Factorise numerator: x² − 9 = (x − 3)(x + 3)', 'Cancel common factor (x + 3), with x ≠ −3', 'Result = x − 3'],
        answer: 'x − 3 (x ≠ −3)',
      },
    ],
    tips: ['Check your factorisation by expanding back.', 'You may only cancel FACTORS, never individual terms in a sum.'],
    terms: [{ en: 'Factorise', bm: 'Pemfaktoran' }, { en: 'Common factor', bm: 'Faktor sepunya' }, { en: 'Algebraic fraction', bm: 'Pecahan algebra' }, { en: 'Difference of two squares', bm: 'Beza dua kuasa dua' }],
  },
  {
    id: 'f2-c3', form: 2, chapter: 3,
    title: 'Algebraic Formulae', bm: 'Rumus Algebra', area: 'Relationship & Algebra',
    objectives: ['Change the subject of a formula', 'Find the value of a variable given a formula', 'Form formulae from word problems'],
    concept: [
      'The subject of a formula is the variable alone on one side, e.g. A in A = ½bh.',
      'To change the subject, use inverse operations in reverse order (undo addition/subtraction, then multiplication/division, then powers/roots).',
      'Treat formula manipulation exactly like solving an equation: balance both sides.',
    ],
    formulas: [
      { name: 'Rectangle', expr: 'A = lw  ⇒  l = A/w' },
      { name: 'Speed', expr: 'v = s/t  ⇒  t = s/v' },
      { name: 'Subject change', expr: 'y = mx + c  ⇒  x = (y − c)/m', note: 'm ≠ 0' },
    ],
    examples: [
      {
        title: 'Contoh 1: Change the subject',
        problem: 'Make r the subject of A = πr².',
        steps: ['Divide both sides by π: r² = A/π', 'Take the square root: r = √(A/π) (r > 0)'],
        answer: 'r = √(A/π)',
      },
    ],
    tips: ['If the variable appears under a square root, square both sides first.', 'State any restriction such as denominator ≠ 0.'],
    terms: [{ en: 'Formula', bm: 'Rumus' }, { en: 'Subject', bm: 'Perkara' }, { en: 'Substitute', bm: 'Gantikan' }],
  },
  {
    id: 'f2-c4', form: 2, chapter: 4,
    title: 'Polygons', bm: 'Poligon', area: 'Measurement & Geometry',
    objectives: ['Derive interior and exterior angle sums of polygons', 'Find the number of sides from an angle', 'Solve regular polygon problems'],
    concept: [
      'Dividing an n-sided polygon from one vertex into (n − 2) triangles gives the interior angle sum (n − 2) × 180°.',
      'The sum of exterior angles (one at each vertex) of ANY polygon is 360°.',
      'In a regular polygon all sides and angles are equal: each interior angle = (n − 2) × 180°/n and each exterior angle = 360°/n.',
    ],
    formulas: [
      { name: 'Interior angle sum', expr: '(n − 2) × 180°' },
      { name: 'Exterior angle sum', expr: '360°' },
      { name: 'Regular polygon', expr: 'Interior + Exterior = 180°;  n = 360°/Exterior' },
    ],
    examples: [
      {
        title: 'Contoh 1: Regular polygon',
        problem: 'Each exterior angle of a regular polygon is 40°. Find the number of sides and each interior angle.',
        steps: ['n = 360° ÷ 40° = 9 sides', 'Interior angle = 180° − 40° = 140°'],
        answer: '9 sides; interior angle 140°',
      },
    ],
    tips: ['Use the exterior-angle formula 360°/n whenever you need to find n — it is much faster.', 'Sum of exterior angles is 360° even for irregular polygons.'],
    terms: [{ en: 'Regular polygon', bm: 'Poligon sekata' }, { en: 'Interior angle sum', bm: 'Hasil tambah sudut pedalaman' }, { en: 'Exterior angle', bm: 'Sudut peluaran' }],
  },
  {
    id: 'f2-c5', form: 2, chapter: 5,
    title: 'Circles', bm: 'Bulatan', area: 'Measurement & Geometry',
    objectives: ['Identify parts and symmetry properties of a circle', 'Apply perpendicular bisector of chord and tangent properties', 'Calculate circumference and area'],
    concept: [
      'A radius is perpendicular to a tangent at the point of contact.',
      'A perpendicular from the centre to a chord bisects the chord; conversely, the perpendicular bisector of a chord passes through the centre.',
      'Equal chords are equidistant from the centre; tangents drawn from an external point have equal length.',
    ],
    formulas: [
      { name: 'Circumference', expr: 'C = 2πr = πd' },
      { name: 'Area', expr: 'A = πr²' },
      { name: 'Chord length', expr: 'Half-chord = √(r² − d²)', note: 'd = distance from centre to chord' },
    ],
    examples: [
      {
        title: 'Contoh 1: Chord',
        problem: 'A chord of length 16 cm is in a circle of radius 10 cm. Find its distance from the centre.',
        steps: ['Perpendicular from centre bisects chord → half-chord = 8 cm', 'd² + 8² = 10² → d² = 100 − 64 = 36', 'd = 6 cm'],
        answer: '6 cm',
      },
    ],
    tips: ['Draw the radius to the endpoint of the chord to form a right-angled triangle.', 'Use π = 22/7 only when instructed; otherwise use the π key.'],
    terms: [{ en: 'Radius / Diameter', bm: 'Jejari / Diameter' }, { en: 'Chord', bm: 'Perentas' }, { en: 'Tangent', bm: 'Tangen' }, { en: 'Circumference', bm: 'Lilitan' }],
  },
  {
    id: 'f2-c6', form: 2, chapter: 6,
    title: '3D Geometric Shapes', bm: 'Bentuk Geometri Tiga Dimensi', area: 'Measurement & Geometry',
    objectives: ['Identify properties and nets of 3D solids', 'Calculate surface area of prisms, cylinders, pyramids and cones', 'Calculate volume of solids'],
    concept: [
      'A net is a 2D layout that folds into a 3D solid; surface area is the total area of all faces of the net.',
      'Volume measures the space occupied (cm³, m³); 1 ℓ = 1000 cm³.',
      'For prisms and cylinders: Volume = cross-sectional area × length/height.',
      'Pyramids and cones have volume = ⅓ × base area × height (perpendicular height, not slant height).',
    ],
    formulas: [
      { name: 'Cylinder', expr: 'V = πr²h ;  SA = 2πr² + 2πrh' },
      { name: 'Cone', expr: 'V = ⅓πr²h ;  curved SA = πrl', note: 'l = slant height' },
      { name: 'Sphere', expr: 'V = 4/3 πr³ ;  SA = 4πr²' },
      { name: 'Prism', expr: 'V = A × h', note: 'A = cross-section area' },
    ],
    examples: [
      {
        title: 'Contoh 1: Cylinder volume',
        problem: 'Find the volume of a cylinder of radius 7 cm and height 10 cm. (Use π = 22/7)',
        steps: ['V = πr²h = (22/7) × 7² × 10', '= (22/7) × 49 × 10 = 22 × 7 × 10', '= 1540 cm³'],
        answer: '1540 cm³',
      },
    ],
    tips: ['Distinguish slant height l from perpendicular height h in cones and pyramids.', 'Check unit conversions: 1 m³ = 1 000 000 cm³.'],
    terms: [{ en: 'Surface area', bm: 'Luas permukaan' }, { en: 'Volume', bm: 'Isi padu' }, { en: 'Net', bm: 'Bentangan' }, { en: 'Slant height', bm: 'Tinggi condong' }],
  },
  {
    id: 'f2-c7', form: 2, chapter: 7,
    title: 'Coordinates', bm: 'Koordinat', area: 'Relationship & Algebra',
    objectives: ['Find distance between two points', 'Find the midpoint of a line segment', 'Solve coordinate geometry problems'],
    concept: [
      'In the Cartesian plane, a point is written (x, y): x-axis horizontal, y-axis vertical.',
      'Distance is found from the Pythagoras\' theorem applied to horizontal and vertical differences.',
      'Midpoint averages the x-coordinates and the y-coordinates.',
    ],
    formulas: [
      { name: 'Distance', expr: 'd = √[(x₂ − x₁)² + (y₂ − y₁)²]' },
      { name: 'Midpoint', expr: 'M = ((x₁ + x₂)/2, (y₁ + y₂)/2)' },
    ],
    examples: [
      {
        title: 'Contoh 1: Distance and midpoint',
        problem: 'Find the distance and midpoint of A(1, 2) and B(7, 10).',
        steps: ['Distance = √[(7 − 1)² + (10 − 2)²] = √(36 + 64) = √100 = 10', 'Midpoint = ((1 + 7)/2, (2 + 10)/2) = (4, 6)'],
        answer: 'Distance = 10 units; midpoint = (4, 6)',
      },
    ],
    tips: ['The order of subtraction in the distance formula does not matter because everything is squared.', 'Midpoint coordinates can be fractions or negatives.'],
    terms: [{ en: 'Cartesian plane', bm: 'Sistem Koordinat Cartes' }, { en: 'Distance', bm: 'Jarak' }, { en: 'Midpoint', bm: 'Titik tengah' }],
  },
  {
    id: 'f2-c8', form: 2, chapter: 8,
    title: 'Graphs of Functions', bm: 'Graf Fungsi', area: 'Relationship & Algebra',
    objectives: ['Construct tables of values for linear and quadratic functions', 'Plot and interpret straight-line and parabolic graphs', 'Identify maximum/minimum points and axes of symmetry'],
    concept: [
      'A function f(x) assigns exactly one output y for each input x.',
      'Linear functions y = mx + c give straight lines; quadratic functions y = ax² + bx + c give parabolas.',
      'For y = ax² + c with a > 0 the parabola opens upward (minimum); with a < 0 it opens downward (maximum).',
    ],
    formulas: [
      { name: 'Linear function', expr: 'y = mx + c', note: 'm = gradient, c = y-intercept' },
      { name: 'Quadratic function', expr: 'y = ax² + bx + c', note: 'a ≠ 0; axis of symmetry x = −b/(2a)' },
    ],
    examples: [
      {
        title: 'Contoh 1: Table of values',
        problem: 'For y = x² − 2, find y when x = −2, −1, 0, 1, 2 and state the minimum point.',
        steps: ['x = −2 → y = 2; x = −1 → y = −1; x = 0 → y = −2; x = 1 → y = −1; x = 2 → y = 2', 'The smallest y is −2 at x = 0', 'Minimum point = (0, −2), axis of symmetry x = 0'],
        answer: '2, −1, −2, −1, 2; minimum (0, −2)',
      },
    ],
    tips: ['Plot at least 5 points for a parabola and join them with a smooth curve, not straight segments.', 'Label axes with a scale and the equation of the graph.'],
    terms: [{ en: 'Function', bm: 'Fungsi' }, { en: 'Gradient', bm: 'Kecerunan' }, { en: 'Parabola', bm: 'Parabola' }, { en: 'Axis of symmetry', bm: 'Paksi simetri' }],
  },
  {
    id: 'f2-c9', form: 2, chapter: 9,
    title: 'Speed and Acceleration', bm: 'Laju dan Pecutan', area: 'Relationship & Algebra',
    objectives: ['Calculate average speed', 'Distinguish uniform speed from average speed', 'Calculate acceleration'],
    concept: [
      'Average speed = total distance ÷ total time. Do NOT average the two individual speeds.',
      'Uniform speed means constant speed; acceleration is the rate of change of velocity/speed.',
      'A negative acceleration is deceleration (slowing down).',
    ],
    formulas: [
      { name: 'Average speed', expr: 'v = distance / time', note: 'Common units: km/h, m/s' },
      { name: 'Acceleration', expr: 'a = (v − u) / t', note: 'u = initial, v = final speed' },
      { name: 'Conversion', expr: 'km/h × 5/18 = m/s', note: '1 km/h = 1000/3600 m/s' },
    ],
    examples: [
      {
        title: 'Contoh 1: Average speed',
        problem: 'A car travels 60 km in 1½ hours and then 40 km in ½ hour. Find the average speed.',
        steps: ['Total distance = 60 + 40 = 100 km', 'Total time = 1.5 + 0.5 = 2 hours', 'Average speed = 100 ÷ 2 = 50 km/h'],
        answer: '50 km/h',
      },
    ],
    tips: ['Total time includes any stops made during the journey.', 'Convert minutes to hours before dividing (30 min = 0.5 h).'],
    terms: [{ en: 'Speed', bm: 'Laju' }, { en: 'Average speed', bm: 'Laju purata' }, { en: 'Acceleration', bm: 'Pecutan' }, { en: 'Deceleration', bm: 'Nyahpecutan' }],
  },
  {
    id: 'f2-c10', form: 2, chapter: 10,
    title: 'Gradient of a Straight Line', bm: 'Kecerunan Garis Lurus', area: 'Relationship & Algebra',
    objectives: ['Calculate gradient from two points or from an equation', 'Identify intercepts', 'Interpret gradient as a rate of change'],
    concept: [
      'Gradient m measures steepness: vertical change ÷ horizontal change.',
      'A line rising from left to right has positive gradient; falling has negative gradient; horizontal line has m = 0; vertical line is undefined.',
      'In y = mx + c, m is the gradient and c is the y-intercept.',
    ],
    formulas: [
      { name: 'Gradient', expr: 'm = (y₂ − y₁) / (x₂ − x₁)', note: 'x₁ ≠ x₂' },
      { name: 'Gradient-intercept form', expr: 'y = mx + c', note: 'c = where line crosses y-axis' },
      { name: 'Perpendicular lines', expr: 'm₁ × m₂ = −1', note: 'Negative reciprocal' },
    ],
    examples: [
      {
        title: 'Contoh 1: Gradient from two points',
        problem: 'Find the gradient of the line through P(2, 3) and Q(6, 11).',
        steps: ['m = (11 − 3)/(6 − 2)', '= 8/4 = 2', 'Positive gradient → line rises to the right'],
        answer: 'm = 2',
      },
    ],
    tips: ['Keep the order consistent: if you start with Q for y, also start with Q for x.', 'Parallel lines have equal gradients.'],
    terms: [{ en: 'Gradient', bm: 'Kecerunan' }, { en: 'Intercept', bm: 'Pintasan' }, { en: 'Parallel lines', bm: 'Garis selari' }],
  },
  {
    id: 'f2-c11', form: 2, chapter: 11,
    title: 'Isometric Transformations', bm: 'Transformasi Isometri', area: 'Measurement & Geometry',
    objectives: ['Perform translation, reflection and rotation on the Cartesian plane', 'Describe transformations using coordinates', 'Identify rotational symmetry'],
    concept: [
      'Isometry preserves shape and size (distance and angles). Translation, reflection and rotation are isometric.',
      'Translation by (a, b): (x, y) → (x + a, y + b).',
      'Reflection in x-axis: (x, y) → (x, −y); in y-axis: (−x, y); in y = x: (y, x).',
      'Rotation 90° anticlockwise about origin: (x, y) → (−y, x); 180°: (−x, −y).',
    ],
    formulas: [
      { name: 'Translation', expr: '(x, y) → (x + a, y + b)' },
      { name: 'Reflection in x-axis', expr: '(x, y) → (x, −y)' },
      { name: 'Rotation 90° ACW', expr: '(x, y) → (−y, x)', note: 'About the origin O' },
    ],
    examples: [
      {
        title: 'Contoh 1: Composite description',
        problem: 'Point A(3, −2) is translated by (−4, 5). Find the image A′.',
        steps: ['x′ = 3 + (−4) = −1', 'y′ = −2 + 5 = 3', 'A′ = (−1, 3)'],
        answer: 'A′(−1, 3)',
      },
    ],
    tips: ['Rotation direction matters: clockwise vs anticlockwise give different images.', 'Always state the centre of rotation or the axis of reflection in your answer.'],
    terms: [{ en: 'Translation', bm: 'Translasi' }, { en: 'Reflection', bm: 'Pantulan' }, { en: 'Rotation', bm: 'Putaran' }, { en: 'Isometry', bm: 'Isometri' }],
  },
  {
    id: 'f2-c12', form: 2, chapter: 12,
    title: 'Measures of Central Tendency', bm: 'Sukatan Kecenderungan Memusat', area: 'Statistics & Probability',
    objectives: ['Calculate mean, median and mode', 'Choose the most appropriate measure', 'Find a missing value given the mean'],
    concept: [
      'Mean = total of all values ÷ number of values. It uses every value but is affected by extreme outliers.',
      'Median is the middle value after sorting in order; for an even count, average the two middle values.',
      'Mode is the value with the highest frequency; a data set can have one mode, more than one, or no mode.',
    ],
    formulas: [
      { name: 'Mean', expr: 'x̄ = Σx / n' },
      { name: 'Mean from frequency', expr: 'x̄ = Σ(fx) / Σf' },
      { name: 'Missing value', expr: 'Missing = (mean × n) − (sum of known values)' },
    ],
    examples: [
      {
        title: 'Contoh 1: Median and mean',
        problem: 'Find the mean and median of 4, 7, 7, 9, 13.',
        steps: ['Mean = (4 + 7 + 7 + 9 + 13)/5 = 40/5 = 8', 'Already ordered; middle (3rd) value = 7', 'Mode = 7 (appears twice)'],
        answer: 'Mean = 8, median = 7, mode = 7',
      },
    ],
    tips: ['Always sort the data before finding the median — this is the most common exam error.', 'Mode has a unit of the data, not a frequency.'],
    terms: [{ en: 'Mean', bm: 'Min' }, { en: 'Median', bm: 'Median' }, { en: 'Mode', bm: 'Mod' }, { en: 'Outlier', bm: 'Nilai luar biasa' }],
  },
  {
    id: 'f2-c13', form: 2, chapter: 13,
    title: 'Simple Probability', bm: 'Kebarangkalian Mudah', area: 'Statistics & Probability',
    objectives: ['Find probability of equally likely outcomes', 'Use P(A′) = 1 − P(A)', 'Distinguish experimental from theoretical probability'],
    concept: [
      'Probability is a number from 0 (impossible) to 1 (certain), often written as a fraction, decimal or percentage.',
      'For equally likely outcomes: P(A) = number of favourable outcomes ÷ total number of outcomes.',
      'Complement: P(not A) = 1 − P(A). Experimental probability = frequency of event ÷ number of trials.',
    ],
    formulas: [
      { name: 'Theoretical probability', expr: 'P(A) = n(A) / n(S)', note: 'Equally likely outcomes' },
      { name: 'Complement', expr: 'P(A′) = 1 − P(A)' },
      { name: 'Experimental probability', expr: 'P(A) = trials with A / total trials' },
    ],
    examples: [
      {
        title: 'Contoh 1: Dice',
        problem: 'A fair dice is rolled once. Find P(not getting a prime number).',
        steps: ['S = {1, 2, 3, 4, 5, 6}, n(S) = 6', 'Primes = {2, 3, 5}, so non-primes = {1, 4, 6} (3 outcomes)', 'P(not prime) = 3/6 = ½'],
        answer: '½',
      },
    ],
    tips: ['1 is NOT a prime number.', 'Probabilities must always be simplified and lie between 0 and 1.'],
    terms: [{ en: 'Probability', bm: 'Kebarangkalian' }, { en: 'Outcome', bm: 'Kesudahan' }, { en: 'Sample space', bm: 'Ruang sampel' }, { en: 'Complement event', bm: 'Peristiwa pelengkap' }],
  },
];
