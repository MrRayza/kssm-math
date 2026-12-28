import type { Chapter } from './types';

export const FORM4: Chapter[] = [
  {
    id: 'f4-c1', form: 4, chapter: 1,
    title: 'Quadratic Functions and Equations in One Variable', bm: 'Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah', area: 'Relationship & Algebra',
    objectives: ['Identify quadratic expressions and roots', 'Solve quadratics by factorisation, completing the square and quadratic formula', 'Sketch quadratic graphs and determine maximum/minimum points'],
    concept: [
      'A quadratic function has form f(x) = ax² + bx + c with a ≠ 0; its graph is a parabola symmetric about x = −b/(2a).',
      'If a > 0 the parabola opens up and has a minimum turning point; if a < 0 it opens down and has a maximum.',
      'The discriminant b² − 4ac determines the number of roots: > 0 two distinct real roots, = 0 one repeated root, < 0 no real roots.',
      'Completing the square writes ax² + bx + c = a(x + b/2a)² + (c − b²/4a), revealing the turning point directly.',
    ],
    formulas: [
      { name: 'Quadratic formula', expr: 'x = (−b ± √(b² − 4ac)) / (2a)' },
      { name: 'Axis of symmetry', expr: 'x = −b / (2a)' },
      { name: 'Discriminant', expr: 'D = b² − 4ac', note: 'D > 0: 2 roots; D = 0: 1 root; D < 0: none' },
      { name: 'Completing the square', expr: 'x² + bx = (x + b/2)² − (b/2)²' },
    ],
    examples: [
      {
        title: 'Contoh 1: Solve by formula',
        problem: 'Solve 2x² − 5x − 3 = 0.',
        steps: ['a = 2, b = −5, c = −3; D = 25 − 4(2)(−3) = 49', 'x = (5 ± √49)/4 = (5 ± 7)/4', 'x = 3 or x = −½'],
        answer: 'x = 3 or x = −½',
      },
      {
        title: 'Contoh 2: Turning point',
        problem: 'Find the minimum point of f(x) = x² − 6x + 5.',
        steps: ['Complete the square: (x − 3)² − 9 + 5 = (x − 3)² − 4', 'Minimum occurs when x − 3 = 0 → x = 3', 'Minimum value = −4 → point (3, −4)'],
        answer: 'Minimum point (3, −4)',
      },
    ],
    tips: ['Always write the equation in the form ax² + bx + c = 0 before using the formula.', 'Check whether the question asks for roots (x-values) or the turning point (coordinates).'],
    terms: [{ en: 'Quadratic equation', bm: 'Persamaan kuadratik' }, { en: 'Root', bm: 'Punca' }, { en: 'Turning point', bm: 'Titik pusingan' }, { en: 'Discriminant', bm: 'Pembeza' }],
  },
  {
    id: 'f4-c2', form: 4, chapter: 2,
    title: 'Number Bases', bm: 'Asas Nombor', area: 'Numbers & Operations',
    objectives: ['Understand place value in bases 2, 5, 8 and beyond', 'Convert between bases and base 10', 'Perform addition and subtraction in binary and other bases'],
    concept: [
      'In base b, the digits allowed are 0, 1, …, b − 1 and place values are …, b³, b², b¹, b⁰.',
      'To convert from base b to base 10, expand in powers of b; from base 10 to base b, repeatedly divide by b and read remainders backwards.',
      'In base-2 (binary) addition: 1 + 1 = 10₂; subtraction may require borrowing a power of 2.',
    ],
    formulas: [
      { name: 'Base b expansion', expr: '(d₃d₂d₁d₀)ᵦ = d₃b³ + d₂b² + d₁b + d₀' },
      { name: 'Binary place values', expr: '… 16, 8, 4, 2, 1' },
    ],
    examples: [
      {
        title: 'Contoh 1: Base conversion',
        problem: 'Convert 1101₂ to base 10 and 47₁₀ to base 5.',
        steps: ['1101₂ = 1×8 + 1×4 + 0×2 + 1×1 = 13₁₀', '47 ÷ 5 = 9 rem 2; 9 ÷ 5 = 1 rem 4; 1 ÷ 5 = 0 rem 1', 'Read remainders upwards → 142₅'],
        answer: '13₁₀ and 142₅',
      },
    ],
    tips: ['Digit b (e.g. digit 2 in binary, 5 in base 5) is never allowed — check for "invalid digit" questions.', 'When converting repeatedly, read remainders from bottom to top.'],
    terms: [{ en: 'Base', bm: 'Asas' }, { en: 'Binary', bm: 'Perduaan' }, { en: 'Place value', bm: 'Nilai tempat' }, { en: 'Digit', bm: 'Digit' }],
  },
  {
    id: 'f4-c3', form: 4, chapter: 3,
    title: 'Logical Reasoning', bm: 'Penaakulan Logik', area: 'Discrete Mathematics',
    objectives: ['Identify statements and their truth values', 'Formulate negations, conjunctions and disjunctions', 'Construct implications, converse, inverse and contrapositive', 'Use deductive reasoning'],
    concept: [
      'A statement is a sentence that is either true or false, but not both. A negation "not p" (∼p) reverses its truth value.',
      'Conjunction p ∧ q ("p and q") is true only when BOTH are true; disjunction p ∨ q ("p or q") is true when at least one is true.',
      'Implication p ⇒ q ("if p then q") is false only when p is true and q is false.',
      'Converse: q ⇒ p; inverse: ∼p ⇒ ∼q; contrapositive: ∼q ⇒ ∼p. An implication and its contrapositive have the same truth value.',
    ],
    formulas: [
      { name: 'Implication', expr: 'p ⇒ q  ("if p, then q")' },
      { name: 'Contrapositive', expr: '∼q ⇒ ∼p  ≡  p ⇒ q' },
      { name: 'Converse', expr: 'q ⇒ p' },
      { name: 'De Morgan\'s law', expr: '∼(p ∧ q) ≡ ∼p ∨ ∼q' },
    ],
    examples: [
      {
        title: 'Contoh 1: Converse and contrapositive',
        problem: 'For the statement "If a number is divisible by 4, then it is even", write its converse and contrapositive.',
        steps: ['p: divisible by 4; q: even', 'Converse (q ⇒ p): "If a number is even, then it is divisible by 4" (false, e.g. 6)', 'Contrapositive (∼q ⇒ ∼p): "If a number is not even, then it is not divisible by 4" (true)'],
        answer: 'See steps above',
      },
    ],
    tips: ['Do not confuse converse with contrapositive — only the contrapositive is logically equivalent to the original implication.', 'A single counterexample disproves a universal statement.'],
    terms: [{ en: 'Statement', bm: 'Pernyataan' }, { en: 'Implication', bm: 'Implikasi' }, { en: 'Converse', bm: 'Akas' }, { en: 'Contrapositive', bm: 'Kontrapositif' }, { en: 'Truth table', bm: 'Jadual kebenaran' }],
  },
  {
    id: 'f4-c4', form: 4, chapter: 4,
    title: 'Operations on Sets', bm: 'Operasi Set', area: 'Discrete Mathematics',
    objectives: ['Find intersection, union and complement of sets', 'Draw shaded Venn diagrams for set operations', 'Solve word problems with two or three sets'],
    concept: [
      'Intersection A ∩ B contains elements in BOTH A and B; union A ∪ B contains elements in A OR B (or both).',
      'A and B are disjoint if A ∩ B = ∅; A ⊆ B if every element of A lies in B.',
      'Inclusion–exclusion avoids double counting in intersections.',
    ],
    formulas: [
      { name: 'Union', expr: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)' },
      { name: 'Three sets', expr: 'n(A ∪ B ∪ C) = Σn(A) − Σn(A∩B) + n(A∩B∩C)' },
      { name: 'Complement of union', expr: 'n((A ∪ B)′) = n(ξ) − n(A ∪ B)' },
    ],
    examples: [
      {
        title: 'Contoh 1: Venn diagram',
        problem: 'In a class of 40, 25 like Mathematics, 22 like Science and 15 like both. How many like at least one subject?',
        steps: ['n(M ∪ S) = 25 + 22 − 15 = 32', 'So 32 students like at least one subject', 'Neither = 40 − 32 = 8'],
        answer: '32 (and 8 like neither)',
      },
    ],
    tips: ['Draw a labelled Venn diagram with the universal set rectangle before calculating.', 'The "both" region is included inside each individual set total — subtract it once in a union.'],
    terms: [{ en: 'Intersection', bm: 'Persilangan' }, { en: 'Union', bm: 'Kesatuan' }, { en: 'Complement', bm: 'Pelengkap' }, { en: 'Disjoint sets', bm: 'Set tak bersilang' }],
  },
  {
    id: 'f4-c5', form: 4, chapter: 5,
    title: 'Network in Graph Theory', bm: 'Rangkaian dalam Teori Graf', area: 'Discrete Mathematics',
    objectives: ['Represent networks with vertices and edges', 'Interpret degree of a vertex and walks/trails/circuits', 'Solve route and shortest-path problems'],
    concept: [
      'A graph consists of vertices (nodes) joined by edges; an edge joining a vertex to itself is a loop.',
      'The degree (valency) of a vertex counts incident edges; a loop contributes 2 to the degree.',
      'Handshaking lemma: the sum of all degrees equals twice the number of edges (even).',
      'A trail uses each edge at most once; an Euler trail exists when exactly 0 or 2 vertices have odd degree; Euler circuit when all degrees are even.',
    ],
    formulas: [
      { name: 'Handshaking lemma', expr: 'Σ deg(v) = 2 × number of edges' },
      { name: 'Euler circuit', expr: 'All vertices have even degree' },
      { name: 'Euler trail', expr: 'Exactly 0 or 2 odd-degree vertices' },
    ],
    examples: [
      {
        title: 'Contoh 1: Handshaking lemma',
        problem: 'A network has 4 vertices with degrees 3, 3, 2 and 2. How many edges does it have?',
        steps: ['Sum of degrees = 3 + 3 + 2 + 2 = 10', 'Number of edges = 10 ÷ 2 = 5', 'Two vertices are odd → an Euler trail exists but no Euler circuit'],
        answer: '5 edges',
      },
    ],
    tips: ['Count a loop twice when finding the degree of its vertex.', 'Total degree must be even — use this to find a missing degree.'],
    terms: [{ en: 'Vertex / Edge', bm: 'Bucu / Tepi' }, { en: 'Degree', bm: 'Darjah' }, { en: 'Loop', bm: 'Gelung' }, { en: 'Trail / Circuit', bm: 'Laluan / Kitaran' }],
  },
  {
    id: 'f4-c6', form: 4, chapter: 6,
    title: 'Linear Inequalities in Two Variables', bm: 'Ketaksamaan Linear dalam Dua Pemboleh Ubah', area: 'Relationship & Algebra',
    objectives: ['Represent inequalities in two variables on the Cartesian plane', 'Determine the solution region', 'Solve systems of linear inequalities'],
    concept: [
      'First draw the boundary line ax + by = c: solid line for ≤ or ≥, dashed line for < or >.',
      'Test a point not on the line (usually (0, 0) when possible); shade the side that satisfies the inequality.',
      'For a system of inequalities, the solution is the overlapping shaded region.',
    ],
    formulas: [
      { name: 'Boundary line', expr: 'ax + by = c', note: 'Solid for ≤, ≥ ; dashed for <, >' },
      { name: 'Test point rule', expr: 'Substitute (x₀, y₀) into inequality; shade side containing it if true' },
    ],
    examples: [
      {
        title: 'Contoh 1: Shading the region',
        problem: 'For y > 2x − 1, describe the boundary and which region to shade.',
        steps: ['Boundary: dashed line y = 2x − 1 (strict inequality)', 'Test (0, 0): 0 > −1 is true', 'Shade the side containing (0, 0), i.e. above the line'],
        answer: 'Dashed line; shade above it (side containing (0, 0))',
      },
    ],
    tips: ['Divide by a negative coefficient when isolating y → remember to reverse the inequality sign.', 'If (0, 0) lies ON the boundary, choose another test point such as (1, 0).'],
    terms: [{ en: 'Boundary line', bm: 'Garis sempadan' }, { en: 'Solution region', bm: 'Rantau penyelesaian' }, { en: 'System of inequalities', bm: 'Sistem ketaksamaan' }],
  },
  {
    id: 'f4-c7', form: 4, chapter: 7,
    title: 'Graphs of Motion', bm: 'Graf Gerakan', area: 'Relationship & Algebra',
    objectives: ['Interpret distance–time and speed–time graphs', 'Find speed from gradient and distance from area', 'Describe motion in each segment'],
    concept: [
      'On a distance–time graph, gradient = speed; a horizontal line means the object is stationary; a downward line means returning.',
      'On a speed–time graph, gradient = acceleration; area under the graph = distance travelled.',
      'Average speed = total distance ÷ total time (including any stationary periods).',
    ],
    formulas: [
      { name: 'Distance–time gradient', expr: 'Speed = Δdistance / Δtime' },
      { name: 'Speed–time gradient', expr: 'Acceleration = Δspeed / Δtime' },
      { name: 'Speed–time area', expr: 'Distance = area under graph' },
    ],
    examples: [
      {
        title: 'Contoh 1: Speed–time area',
        problem: 'A van moves at 20 m/s for 30 s, then slows uniformly to rest in 10 s. Find the total distance.',
        steps: ['Rectangle area = 20 × 30 = 600 m', 'Triangle area = ½ × 10 × 20 = 100 m', 'Total distance = 600 + 100 = 700 m'],
        answer: '700 m',
      },
    ],
    tips: ['Check the axes labels first — distance–time and speed–time gradients mean different things.', 'Area under a speed–time graph gives distance, NOT speed.'],
    terms: [{ en: 'Distance–time graph', bm: 'Graf jarak–masa' }, { en: 'Speed–time graph', bm: 'Graf laju–masa' }, { en: 'Acceleration', bm: 'Pecutan' }],
  },
  {
    id: 'f4-c8', form: 4, chapter: 8,
    title: 'Measures of Dispersion for Ungrouped Data', bm: 'Sukatan Serakan Data Tak Terkumpul', area: 'Statistics & Probability',
    objectives: ['Find range, interquartile range, variance and standard deviation', 'Interpret dispersion in context', 'Compare consistency of two data sets'],
    concept: [
      'Dispersion measures how spread out data are. Range = largest − smallest; it is affected by extreme outliers.',
      'Quartiles Q₁, Q₂ (median), Q₃ divide ordered data into four equal parts; interquartile range IQR = Q₃ − Q₁.',
      'Variance σ² = Σ(x − x̄)²/n and standard deviation σ = √variance; a smaller σ means more consistent data.',
    ],
    formulas: [
      { name: 'Range', expr: 'Max − Min' },
      { name: 'Interquartile range', expr: 'IQR = Q₃ − Q₁' },
      { name: 'Variance', expr: 'σ² = Σ(x − x̄)² / n  =  Σx²/n − x̄²' },
      { name: 'Standard deviation', expr: 'σ = √σ²' },
    ],
    examples: [
      {
        title: 'Contoh 1: Variance',
        problem: 'Find the variance and standard deviation of 2, 4, 6, 8, 10.',
        steps: ['Mean x̄ = 30/5 = 6', 'Σ(x − x̄)² = 16 + 4 + 0 + 4 + 16 = 40', 'σ² = 40/5 = 8 ; σ = √8 ≈ 2.83'],
        answer: 'σ² = 8, σ ≈ 2.83',
      },
    ],
    tips: ['Sort the data before locating quartiles; methods for quartile position should match your textbook/teacher.', 'Standard deviation has the same unit as the data; variance has the unit squared.'],
    terms: [{ en: 'Dispersion', bm: 'Serakan' }, { en: 'Range', bm: 'Julat' }, { en: 'Interquartile range', bm: 'Julat antara kuartil' }, { en: 'Variance / Standard deviation', bm: 'Varians / Sisihan piawai' }],
  },
  {
    id: 'f4-c9', form: 4, chapter: 9,
    title: 'Probability of Combined Events', bm: 'Kebarangkalian Peristiwa Bergabung', area: 'Statistics & Probability',
    objectives: ['Distinguish mutually exclusive and independent events', 'Use addition and multiplication rules', 'Solve tree diagram and conditional probability problems'],
    concept: [
      'Mutually exclusive events cannot happen together: P(A ∩ B) = 0 and P(A ∪ B) = P(A) + P(B).',
      'Independent events do not affect each other: P(A ∩ B) = P(A) × P(B).',
      'Conditional probability P(A | B) = P(A ∩ B)/P(B) (with P(B) > 0); for independent events P(A | B) = P(A).',
      'With replacement the probabilities stay the same; without replacement they change for the second draw.',
    ],
    formulas: [
      { name: 'General addition', expr: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)' },
      { name: 'Independent events', expr: 'P(A ∩ B) = P(A) × P(B)' },
      { name: 'Conditional probability', expr: 'P(A | B) = P(A ∩ B) / P(B)' },
    ],
    examples: [
      {
        title: 'Contoh 1: Without replacement',
        problem: 'A bag has 4 red and 6 blue balls. Two balls are drawn without replacement. Find P(both red).',
        steps: ['P(first red) = 4/10', 'After removing 1 red: 3 red left out of 9 total → P(second red) = 3/9', 'P(both red) = (4/10) × (3/9) = 12/90 = 2/15'],
        answer: '2/15',
      },
    ],
    tips: ['"And" usually means multiply; "or" usually means add (watch for overlap).', 'Draw a tree diagram and write the changed totals on each branch for "without replacement".'],
    terms: [{ en: 'Combined events', bm: 'Peristiwa bergabung' }, { en: 'Mutually exclusive', bm: 'Saling eksklusif' }, { en: 'Independent', bm: 'Tak bersandar' }, { en: 'Conditional probability', bm: 'Kebarangkalian bersyarat' }],
  },
  {
    id: 'f4-c10', form: 4, chapter: 10,
    title: 'Consumer Mathematics: Financial Management', bm: 'Matematik Pengguna: Pengurusan Kewangan', area: 'Numbers & Operations',
    objectives: ['Compare savings and investment options', 'Interpret loan schedules and credit charges', 'Make informed financial decisions using calculations'],
    concept: [
      'A budget compares income with planned expenses; surplus = income − expenses.',
      'Simple and compound interest, dividends and returns determine investment growth; always compare effective annual returns.',
      'Instalment tables show principal, interest and balance for each period; total repayment = instalment × number of periods.',
    ],
    formulas: [
      { name: 'Budget balance', expr: 'Surplus = Income − Total expenses' },
      { name: 'Total repayment', expr: 'Total = Monthly instalment × number of months' },
      { name: 'Interest charged', expr: 'Total repayment − Principal' },
    ],
    examples: [
      {
        title: 'Contoh 1: Loan cost',
        problem: 'A loan of RM6 000 is repaid in 24 monthly instalments of RM275. Find the total interest paid.',
        steps: ['Total repayment = 24 × RM275 = RM6 600', 'Interest = RM6 600 − RM6 000 = RM600'],
        answer: 'RM600',
      },
    ],
    tips: ['Compare offers using the TOTAL cost, not just the monthly instalment.', 'Read the fine print for fees, late charges and compounding frequency.'],
    terms: [{ en: 'Budget', bm: 'Bajet' }, { en: 'Instalment', bm: 'Ansuran' }, { en: 'Return', bm: 'Pulangan' }, { en: 'Credit', bm: 'Kredit' }],
  },
];
