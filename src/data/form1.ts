import type { Chapter } from './types';

export const FORM1: Chapter[] = [
  {
    id: 'f1-c1', form: 1, chapter: 1,
    title: 'Rational Numbers', bm: 'Nombor Nisbah', area: 'Numbers & Operations',
    objectives: ['Perform basic operations on integers, fractions and decimals', 'Recognise and write rational numbers in fraction form', 'Solve problems involving rational numbers'],
    concept: [
      'Integers are whole numbers and their negatives: …, −3, −2, −1, 0, 1, 2, 3, …',
      'A rational number is any number that can be written as a/b where a and b are integers and b ≠ 0. Terminating and recurring decimals are rational.',
      'For addition of integers with different signs, subtract the absolute values and keep the sign of the number with the larger absolute value.',
      'Multiplying or dividing two numbers with the same sign gives a positive result; different signs give a negative result.',
    ],
    formulas: [
      { name: 'Same-sign division', expr: '(−a) ÷ (−b) = a ÷ b', note: 'Negative ÷ negative = positive' },
      { name: 'Different-sign division', expr: '(−a) ÷ b = −(a ÷ b)', note: 'Negative ÷ positive = negative' },
      { name: 'Fraction addition', expr: 'a/b + c/d = (ad + bc)/bd', note: 'Find a common denominator first' },
    ],
    examples: [
      {
        title: 'Contoh 1: Operations on integers',
        problem: 'Evaluate (−24) ÷ 6 + (−3) × (−4).',
        steps: ['Division first: (−24) ÷ 6 = −4', 'Multiplication next: (−3) × (−4) = +12', 'Add: −4 + 12 = 8'],
        answer: '8',
      },
      {
        title: 'Contoh 2: Fractions',
        problem: 'Calculate ½ + (−2/3).',
        steps: ['Common denominator of 2 and 3 is 6', '½ = 3/6 and −2/3 = −4/6', '3/6 + (−4/6) = −1/6'],
        answer: '−1/6',
      },
    ],
    tips: ['Follow BODMAS: Brackets, Orders (powers), Division, Multiplication, Addition, Subtraction.', 'A negative sign in front of brackets changes every sign inside: −(a − b) = −a + b.'],
    terms: [{ en: 'Integer', bm: 'Integer / Nombor bulat' }, { en: 'Rational number', bm: 'Nombor nisbah' }, { en: 'Absolute value', bm: 'Nilai mutlak' }, { en: 'Numerator / Denominator', bm: 'Pengangka / Penyebut' }],
  },
  {
    id: 'f1-c2', form: 1, chapter: 2,
    title: 'Factors and Multiples', bm: 'Faktor dan Gandaan', area: 'Numbers & Operations',
    objectives: ['Find factors, prime factors and common factors', 'Determine HCF (FSTB) and LCM (GSTK)', 'Solve problems involving factors and multiples'],
    concept: [
      'A factor of n divides n exactly with no remainder. A prime number has exactly two factors: 1 and itself.',
      'Prime factorisation writes a number as a product of prime numbers, e.g. 60 = 2² × 3 × 5.',
      'HCF (FSTB) is the greatest common factor; LCM (GSTK) is the smallest common multiple.',
      'Using prime factorisation: HCF takes the smallest power of each common prime; LCM takes the largest power of every prime present.',
    ],
    formulas: [
      { name: 'HCF × LCM', expr: 'HCF(a, b) × LCM(a, b) = a × b', note: 'For any two positive integers' },
      { name: 'Prime factor form', expr: '60 = 2² × 3 × 5', note: 'Use repeated division by primes' },
    ],
    examples: [
      {
        title: 'Contoh 1: HCF & LCM',
        problem: 'Find the HCF and LCM of 24 and 36.',
        steps: ['24 = 2³ × 3; 36 = 2² × 3²', 'HCF = 2² × 3 = 12 (smallest powers)', 'LCM = 2³ × 3² = 72 (largest powers)'],
        answer: 'HCF = 12, LCM = 72',
      },
    ],
    tips: ['1 is a factor of every integer but is NOT a prime number.', 'Check: HCF × LCM = 12 × 72 = 864 = 24 × 36 ✓'],
    terms: [{ en: 'Factor', bm: 'Faktor' }, { en: 'Multiple', bm: 'Gandaan' }, { en: 'Prime factor', bm: 'Faktor perdana' }, { en: 'HCF / LCM', bm: 'FSTB / GSTK' }],
  },
  {
    id: 'f1-c3', form: 1, chapter: 3,
    title: 'Squares, Square Roots, Cubes & Cube Roots', bm: 'Kuasa Dua, Punca Kuasa Dua, Kuasa Tiga dan Punca Kuasa Tiga', area: 'Numbers & Operations',
    objectives: ['Find squares and square roots of integers and fractions', 'Find cubes and cube roots', 'Solve problems involving squares and cubes'],
    concept: [
      'The square of n is n × n = n²; the cube of n is n × n × n = n³.',
      '√a is the non-negative number whose square is a. Both 5 and −5 are square roots of 25, but √25 = 5.',
      '∛a is the number whose cube is a. Cube roots may be negative: ∛(−27) = −3.',
      'Use prime factorisation to find roots: group prime factors in twos (square root) or threes (cube root).',
    ],
    formulas: [
      { name: 'Square root', expr: '√(a²) = |a|', note: 'Principal square root is non-negative' },
      { name: 'Cube root', expr: '∛(a³) = a', note: 'Works for negative a too' },
      { name: 'Perfect squares', expr: '1, 4, 9, 16, 25, 36, 49, 64, 81, 100', note: 'Memorise up to 20² = 400' },
    ],
    examples: [
      {
        title: 'Contoh 1: Prime factorisation',
        problem: 'Find √324 and ∛(−216).',
        steps: ['324 = 2² × 3⁴ → √324 = 2 × 3² = 18', '216 = 2³ × 3³ → ∛216 = 2 × 3 = 6', 'So ∛(−216) = −6'],
        answer: '18 and −6',
      },
    ],
    tips: ['√(a + b) ≠ √a + √b. For example √(9 + 16) = 5, but √9 + √16 = 7.', 'Only non-negative numbers have real square roots.'],
    terms: [{ en: 'Square', bm: 'Kuasa dua' }, { en: 'Square root', bm: 'Punca kuasa dua' }, { en: 'Cube', bm: 'Kuasa tiga' }, { en: 'Perfect square', bm: 'Kuasa dua sempurna' }],
  },
  {
    id: 'f1-c4', form: 1, chapter: 4,
    title: 'Ratio, Rate and Proportion', bm: 'Nisbah, Kadar dan Kadaran', area: 'Relationship & Algebra',
    objectives: ['Write and simplify ratios', 'Distinguish ratio from rate', 'Solve proportion and rate problems including unit conversion'],
    concept: [
      'A ratio compares two quantities of the same kind in the same unit: a : b = a/b.',
      'A rate compares two different quantities, e.g. speed = distance/time, price per kilogram.',
      'If a : b = c : d, then a/b = c/d (proportion); cross-multiply to find an unknown.',
      'Always convert to the same unit before forming a ratio (e.g. RM and sen, cm and m).',
    ],
    formulas: [
      { name: 'Proportion', expr: 'a/b = c/d  ⇒  ad = bc', note: 'Cross multiplication' },
      { name: 'Unit rate', expr: 'Rate = quantity ÷ number of units', note: 'e.g. RM per item, km per hour' },
      { name: 'Ratio split', expr: 'Total × a/(a + b)', note: 'Share in the ratio a : b' },
    ],
    examples: [
      {
        title: 'Contoh 1: Sharing in a ratio',
        problem: 'Share RM480 between Aina and Ben in the ratio 3 : 5.',
        steps: ['Total parts = 3 + 5 = 8', 'One part = RM480 ÷ 8 = RM60', 'Aina = 3 × 60 = RM180; Ben = 5 × 60 = RM300'],
        answer: 'Aina RM180, Ben RM300',
      },
    ],
    tips: ['Write units in every line of working to catch conversion mistakes.', 'Ratio has no unit after simplification; rate always carries a unit such as km/h.'],
    terms: [{ en: 'Ratio', bm: 'Nisbah' }, { en: 'Rate', bm: 'Kadar' }, { en: 'Proportion', bm: 'Kadaran' }, { en: 'Unit rate', bm: 'Kadar unit' }],
  },
  {
    id: 'f1-c5', form: 1, chapter: 5,
    title: 'Algebraic Expressions', bm: 'Ungkapan Algebra', area: 'Relationship & Algebra',
    objectives: ['Use variables to represent unknown values', 'Simplify expressions by collecting like terms', 'Perform operations on algebraic expressions'],
    concept: [
      'A variable (pemboleh ubah) is a symbol such as x, y or t representing an unknown number.',
      'Like terms have the same variable raised to the same power, e.g. 3x and −7x; 2x and 2x² are unlike.',
      'Expand brackets by multiplying every term inside: a(b + c) = ab + ac.',
      'When subtracting a bracket, change the sign of every term inside.',
    ],
    formulas: [
      { name: 'Distributive law', expr: 'a(b + c) = ab + ac', note: 'Expand brackets' },
      { name: 'Collect like terms', expr: '3x + 2y − x + 5y = 2x + 7y', note: 'Combine coefficients only' },
    ],
    examples: [
      {
        title: 'Contoh 1: Simplify',
        problem: 'Simplify 4(2x − 3) − 2(x − 5).',
        steps: ['Expand: 8x − 12 − 2x + 10', 'Group like terms: (8x − 2x) + (−12 + 10)', 'Simplify: 6x − 2'],
        answer: '6x − 2',
      },
    ],
    tips: ['−2(x − 5) = −2x + 10, not −2x − 10. A common exam trap!', 'Write 1x as x and −1x as −x.'],
    terms: [{ en: 'Variable', bm: 'Pemboleh ubah' }, { en: 'Coefficient', bm: 'Pekali' }, { en: 'Constant', bm: 'Pemalar' }, { en: 'Like terms', bm: 'Sebutan serupa' }],
  },
  {
    id: 'f1-c6', form: 1, chapter: 6,
    title: 'Linear Equations', bm: 'Persamaan Linear', area: 'Relationship & Algebra',
    objectives: ['Solve linear equations in one variable', 'Form linear equations from real-life situations', 'Solve simultaneous linear equations in two variables'],
    concept: [
      'A linear equation in one variable has the form ax + b = c (a ≠ 0); its graph is a straight line.',
      'Whatever you do to one side of the equation, do the same to the other side to keep it balanced.',
      'For simultaneous equations, eliminate one variable by addition/subtraction or substitute one equation into the other.',
    ],
    formulas: [
      { name: 'One variable', expr: 'ax + b = c  ⇒  x = (c − b)/a', note: 'a ≠ 0' },
      { name: 'Elimination', expr: 'Add or subtract equations to remove one variable', note: 'Check in both original equations' },
    ],
    examples: [
      {
        title: 'Contoh 1: One variable',
        problem: 'Solve 3(x − 2) = 2x + 5.',
        steps: ['Expand: 3x − 6 = 2x + 5', 'Subtract 2x: x − 6 = 5', 'Add 6: x = 11'],
        answer: 'x = 11',
      },
      {
        title: 'Contoh 2: Simultaneous equations',
        problem: 'Solve x + y = 12 and x − y = 4.',
        steps: ['Add the two equations: 2x = 16 → x = 8', 'Substitute into x + y = 12: 8 + y = 12 → y = 4', 'Check: 8 − 4 = 4 ✓'],
        answer: 'x = 8, y = 4',
      },
    ],
    tips: ['Always substitute your answer back into the original equation.', 'In word problems, define the variables clearly before writing the equation.'],
    terms: [{ en: 'Equation', bm: 'Persamaan' }, { en: 'Solve', bm: 'Selesaikan' }, { en: 'Simultaneous equations', bm: 'Persamaan linear serentak' }, { en: 'Elimination', bm: 'Penolakan / Penghapusan' }],
  },
  {
    id: 'f1-c7', form: 1, chapter: 7,
    title: 'Linear Inequalities', bm: 'Ketaksamaan Linear', area: 'Relationship & Algebra',
    objectives: ['Understand inequality symbols', 'Solve linear inequalities in one variable', 'Represent solutions on a number line'],
    concept: [
      'Inequalities use <, >, ≤, ≥. An open circle ○ on a number line excludes the endpoint; a closed circle ● includes it.',
      'Adding or subtracting any number keeps the inequality sign unchanged.',
      'Multiplying or dividing by a POSITIVE number keeps the sign; by a NEGATIVE number REVERSES the sign.',
    ],
    formulas: [
      { name: 'Negative multiplier', expr: 'If −ax < b (a > 0), then x > −b/a', note: 'Reverse the inequality sign!' },
      { name: 'Interval notation', expr: '−2 < x ≤ 5', note: 'x greater than −2, up to and including 5' },
    ],
    examples: [
      {
        title: 'Contoh 1: Reversing the sign',
        problem: 'Solve 5 − 2x ≥ 11.',
        steps: ['Subtract 5: −2x ≥ 6', 'Divide by −2 and reverse the sign: x ≤ −3', 'Check with x = −4: 5 − 2(−4) = 13 ≥ 11 ✓'],
        answer: 'x ≤ −3',
      },
    ],
    tips: ['The most common mistake is forgetting to flip < to > (or ≤ to ≥) when dividing by a negative.', 'Shade the number line in the direction the inequality "points".'],
    terms: [{ en: 'Inequality', bm: 'Ketaksamaan' }, { en: 'Number line', bm: 'Garis nombor' }, { en: 'Solution set', bm: 'Set penyelesaian' }],
  },
  {
    id: 'f1-c8', form: 1, chapter: 8,
    title: 'Lines and Angles', bm: 'Garis dan Sudut', area: 'Measurement & Geometry',
    objectives: ['Identify angles formed by intersecting lines', 'Apply corresponding, alternate and interior angles of parallel lines', 'Solve angle problems with reasoning'],
    concept: [
      'Angles at a point add up to 360°; angles on a straight line add up to 180°; vertically opposite angles are equal.',
      'When a transversal cuts two parallel lines: corresponding angles are equal, alternate angles are equal, and co-interior angles sum to 180°.',
      'Always give a geometric reason with every answer (e.g. "corresponding angles, AB ∥ CD").',
    ],
    formulas: [
      { name: 'Angles on a straight line', expr: 'a + b + c = 180°', note: 'Linear pair' },
      { name: 'Vertically opposite', expr: 'a = c', note: 'Equal angles at an intersection' },
      { name: 'Co-interior angles', expr: 'a + b = 180°', note: 'Parallel lines cut by transversal' },
    ],
    examples: [
      {
        title: 'Contoh 1: Parallel lines',
        problem: 'Two parallel lines are cut by a transversal. One angle is 115°. Find the co-interior angle on the same side.',
        steps: ['Co-interior angles are supplementary (sum to 180°)', 'Unknown angle = 180° − 115° = 65°', 'Reason: co-interior angles, lines parallel'],
        answer: '65°',
      },
    ],
    tips: ['Draw arrows on the parallel lines and label the transversal before calculating.', 'Do not assume a diagram is drawn to scale — use angle properties.'],
    terms: [{ en: 'Vertically opposite angles', bm: 'Sudut bertentangan bucu' }, { en: 'Corresponding angles', bm: 'Sudut sepadan' }, { en: 'Alternate angles', bm: 'Sudut berselang-seli' }, { en: 'Transversal', bm: 'Garis rentas lintang' }],
  },
  {
    id: 'f1-c9', form: 1, chapter: 9,
    title: 'Basic Polygons', bm: 'Poligon Asas', area: 'Measurement & Geometry',
    objectives: ['Identify properties of triangles and quadrilaterals', 'Calculate interior and exterior angles', 'Apply angle sums of polygons'],
    concept: [
      'A triangle has 3 sides and interior angles summing to 180°. An exterior angle equals the sum of the two opposite interior angles.',
      'A quadrilateral has 4 sides and interior angles summing to 360°.',
      'Special quadrilaterals: square (4 equal sides, 4 right angles), rectangle, parallelogram (opposite sides parallel & equal), rhombus (4 equal sides), kite, trapezium (one pair of parallel sides).',
    ],
    formulas: [
      { name: 'Triangle angle sum', expr: 'A + B + C = 180°', note: 'All triangles' },
      { name: 'Exterior angle of triangle', expr: 'Ext = opposite interior A + B', note: 'Exterior + adjacent interior = 180°' },
      { name: 'Quadrilateral angle sum', expr: 'A + B + C + D = 360°', note: 'Split into two triangles' },
    ],
    examples: [
      {
        title: 'Contoh 1: Isosceles triangle',
        problem: 'In isosceles triangle ABC, AB = AC and ∠B = 68°. Find ∠A.',
        steps: ['Base angles of an isosceles triangle are equal: ∠C = ∠B = 68°', '∠A + 68° + 68° = 180°', '∠A = 180° − 136° = 44°'],
        answer: '∠A = 44°',
      },
    ],
    tips: ['Mark equal sides with the same tick marks to spot isosceles triangles.', 'For any polygon with n sides: interior sum = (n − 2) × 180°.'],
    terms: [{ en: 'Polygon', bm: 'Poligon' }, { en: 'Interior / Exterior angle', bm: 'Sudut pedalaman / peluaran' }, { en: 'Isosceles triangle', bm: 'Segi tiga sama kaki' }, { en: 'Trapezium', bm: 'Trapezium' }],
  },
  {
    id: 'f1-c10', form: 1, chapter: 10,
    title: 'Perimeter and Area', bm: 'Perimeter dan Luas', area: 'Measurement & Geometry',
    objectives: ['Calculate perimeter and area of triangles and quadrilaterals', 'Find dimensions given perimeter or area', 'Solve composite shape problems'],
    concept: [
      'Perimeter is the total distance around a closed shape; area is the space inside it (in cm², m²).',
      'The height of a triangle or parallelogram is perpendicular to its base — not necessarily a side.',
      'For a trapezium with parallel sides a and b, the average of the parallel sides is multiplied by the height.',
    ],
    formulas: [
      { name: 'Triangle', expr: 'A = ½ × base × height', note: 'Perimeter = sum of 3 sides' },
      { name: 'Parallelogram', expr: 'A = base × height', note: 'Height ⊥ base' },
      { name: 'Trapezium', expr: 'A = ½(a + b) × h', note: 'a, b = parallel sides' },
      { name: 'Kite', expr: 'A = ½ × d₁ × d₂', note: 'Product of diagonals ÷ 2' },
    ],
    examples: [
      {
        title: 'Contoh 1: Trapezium',
        problem: 'A trapezium has parallel sides 14 cm and 8 cm and height 5 cm. Find its area.',
        steps: ['A = ½(a + b) × h', 'A = ½(14 + 8) × 5 = ½ × 22 × 5', 'A = 11 × 5 = 55 cm²'],
        answer: '55 cm²',
      },
    ],
    tips: ['Write the unit squared (cm², m²) for area and a single unit (cm, m) for perimeter.', 'Convert all lengths to the same unit before substituting into a formula.'],
    terms: [{ en: 'Perimeter', bm: 'Perimeter' }, { en: 'Area', bm: 'Luas' }, { en: 'Base / Height', bm: 'Tapak / Tinggi' }, { en: 'Diagonal', bm: 'Pepatuk' }],
  },
  {
    id: 'f1-c11', form: 1, chapter: 11,
    title: 'Introduction to Sets', bm: 'Pengenalan Set', area: 'Discrete Mathematics',
    objectives: ['Describe sets using set notation and Venn diagrams', 'Identify universal set, complement and subsets', 'Use ∈, ∉, ⊆ and n(A) correctly'],
    concept: [
      'A set is a collection of distinct objects; {2, 4, 6} is written in braces and n(A) is the number of elements.',
      'The universal set ξ contains all elements under discussion; A′ (or Aᶜ) is the complement of A in ξ.',
      'A ⊆ B means every element of A is in B; ∅ or {} is the empty set with n(∅) = 0.',
    ],
    formulas: [
      { name: 'Complement', expr: 'n(A′) = n(ξ) − n(A)', note: 'Elements not in A' },
      { name: 'Element notation', expr: 'x ∈ A  /  x ∉ A', note: 'x is / is not in A' },
    ],
    examples: [
      {
        title: 'Contoh 1: Complement',
        problem: 'Given ξ = {1, 2, 3, 4, 5, 6, 7, 8} and A = {2, 4, 6, 8}, find A′ and n(A′).',
        steps: ['A′ contains every element of ξ not in A', 'A′ = {1, 3, 5, 7}', 'n(A′) = 4 (check: 8 − 4 = 4)'],
        answer: 'A′ = {1, 3, 5, 7}; n(A′) = 4',
      },
    ],
    tips: ['Do not repeat elements in a set: {1, 1, 2} = {1, 2}.', '∅ and {∅} are different: the first has 0 elements, the second has 1 element.'],
    terms: [{ en: 'Set', bm: 'Set' }, { en: 'Universal set', bm: 'Set semesta' }, { en: 'Complement', bm: 'Pelengkap' }, { en: 'Subset', bm: 'Subset' }, { en: 'Empty set', bm: 'Set kosong' }],
  },
  {
    id: 'f1-c12', form: 1, chapter: 12,
    title: 'Data Handling', bm: 'Pengendalian Data', area: 'Statistics & Probability',
    objectives: ['Collect, organise and represent data', 'Interpret pictograms, bar charts, line graphs and pie charts', 'Construct frequency tables'],
    concept: [
      'Data can be categorical (e.g. favourite colour) or numerical (e.g. height).',
      'A frequency table tallies how often each value or category occurs.',
      'In a pie chart, the angle for a category = (frequency ÷ total frequency) × 360°.',
      'A line graph is best for showing change over time; a bar chart compares categories.',
    ],
    formulas: [
      { name: 'Pie chart angle', expr: 'Angle = (frequency / total) × 360°', note: 'All angles sum to 360°' },
      { name: 'Tally total', expr: 'Total frequency = Σ f', note: 'Σ means "sum of"' },
    ],
    examples: [
      {
        title: 'Contoh 1: Pie chart angle',
        problem: 'Out of 60 students, 15 chose green. Find the sector angle for green.',
        steps: ['Fraction choosing green = 15/60 = ¼', 'Angle = ¼ × 360° = 90°'],
        answer: '90°',
      },
    ],
    tips: ['Check that all sector angles add up to 360° before finishing.', 'Label axes and give a scale and title for every graph.'],
    terms: [{ en: 'Frequency', bm: 'Frekuensi' }, { en: 'Pictogram', bm: 'Piktogram' }, { en: 'Pie chart', bm: 'Carta pai' }, { en: 'Bar chart', bm: 'Carta palang' }],
  },
  {
    id: 'f1-c13', form: 1, chapter: 13,
    title: "Pythagoras' Theorem", bm: 'Teorem Pythagoras', area: 'Measurement & Geometry',
    objectives: ["State and apply Pythagoras' theorem", 'Find a missing side in a right-angled triangle', "Use the converse of Pythagoras' theorem"],
    concept: [
      "In a right-angled triangle, the square of the hypotenuse (longest side, opposite 90°) equals the sum of the squares of the two shorter sides.",
      'To find the hypotenuse, add the squares and take the square root; to find a shorter side, subtract the squares.',
      'Converse: if c² = a² + b², the triangle is right-angled with c as the hypotenuse.',
    ],
    formulas: [
      { name: "Pythagoras' theorem", expr: 'c² = a² + b²', note: 'c = hypotenuse' },
      { name: 'Shorter side', expr: 'a = √(c² − b²)', note: 'Subtract then square root' },
      { name: 'Pythagorean triples', expr: '3, 4, 5  |  5, 12, 13  |  8, 15, 17', note: 'Useful common triples' },
    ],
    examples: [
      {
        title: 'Contoh 1: Find the hypotenuse',
        problem: 'A right-angled triangle has shorter sides 9 cm and 12 cm. Find the hypotenuse.',
        steps: ['c² = 9² + 12² = 81 + 144 = 225', 'c = √225 = 15 cm'],
        answer: '15 cm',
      },
    ],
    tips: ['The hypotenuse is always opposite the right angle and is the longest side.', 'Round only at the final step if the square root is not exact.'],
    terms: [{ en: 'Hypotenuse', bm: 'Hipotenus' }, { en: 'Right-angled triangle', bm: 'Segi tiga bersudut tegak' }, { en: 'Converse', bm: 'Akas' }],
  },
];
