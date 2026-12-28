import { mcq, short } from './exerciseHelpers';

export const EXERCISES2 = [
  // Chapter 1: Patterns and Sequences
  mcq('e2c1a1', 'f2-c1', 2, 'Asas', 'Find the next term of the sequence 3, 7, 11, 15, …', ['17', '18', '19', '20'], 2,
    ['Common difference d = 4', 'Next term = 15 + 4 = 19']),
  short('e2c1a2', 'f2-c1', 2, 'Asas', 'Find the 10th term of the arithmetic sequence 2, 5, 8, …', '29',
    ['a = 2, d = 3', 'T₁₀ = 2 + (10 − 1) × 3 = 2 + 27 = 29']),
  mcq('e2c1b1', 'f2-c1', 2, 'Pertengahan', 'Find the 5th term of the geometric sequence 2, 6, 18, …', ['54', '108', '162', '486'], 2,
    ['a = 2, r = 3', 'T₅ = 2 × 3⁴ = 2 × 81 = 162']),
  mcq('e2c1k1', 'f2-c1', 2, 'KBAT', 'In an arithmetic sequence, T₅ = 22 and T₉ = 38. Find T₁₂.', ['46', '50', '54', '58'], 1,
    ['4d = 38 − 22 = 16 → d = 4', 'a = T₅ − 4d = 22 − 16 = 6', 'T₁₂ = 6 + 11(4) = 50']),

  // Chapter 2: Factorisation and Algebraic Fractions
  mcq('e2c2a1', 'f2-c2', 2, 'Asas', 'Factorise 6x + 9.', ['2(3x + 3)', '3(2x + 3)', '3(2x + 9)', '6(x + 9)'], 1,
    ['HCF of 6 and 9 is 3', '6x + 9 = 3(2x + 3)']),
  short('e2c2a2', 'f2-c2', 2, 'Asas', 'Factorise x² − 16.', '(x-4)(x+4)',
    ['Difference of two squares: x² − 4² = (x − 4)(x + 4)']),
  mcq('e2c2b1', 'f2-c2', 2, 'Pertengahan', 'Factorise x² + 5x + 6.', ['(x + 1)(x + 6)', '(x + 2)(x + 3)', '(x − 2)(x − 3)', '(x + 2)(x − 3)'], 1,
    ['Numbers with product 6 and sum 5 are 2 and 3', 'x² + 5x + 6 = (x + 2)(x + 3)']),
  mcq('e2c2k1', 'f2-c2', 2, 'KBAT', 'Simplify (x² − 4)/(x² + 2x).', ['(x − 2)/x', '(x + 2)/x', '(x − 2)/(x + 2)', 'x − 2'], 0,
    ['Factorise: (x − 2)(x + 2) / [x(x + 2)]', 'Cancel (x + 2), x ≠ 0, −2 → (x − 2)/x']),

  // Chapter 3: Algebraic Formulae
  mcq('e2c3a1', 'f2-c3', 2, 'Asas', 'Make x the subject of y = x + 5.', ['y + 5', 'y − 5', '5y', 'y/5'], 1,
    ['Subtract 5 from both sides: x = y − 5']),
  short('e2c3a2', 'f2-c3', 2, 'Asas', 'If A = lw, find A when l = 8 and w = 5.', '40',
    ['A = 8 × 5 = 40']),
  mcq('e2c3b1', 'f2-c3', 2, 'Pertengahan', 'Make h the subject of A = ½bh.', ['A/(2b)', '2A/b', '2Ab', 'Ab/2'], 1,
    ['Multiply by 2: 2A = bh', 'Divide by b: h = 2A/b']),
  mcq('e2c3k1', 'f2-c3', 2, 'KBAT', 'Make x the subject of y = mx + c.', ['(y + c)/m', '(y − c)/m', 'y/m − c', '(c − y)/m'], 1,
    ['Subtract c: y − c = mx', 'Divide by m (m ≠ 0): x = (y − c)/m']),

  // Chapter 4: Polygons
  mcq('e2c4a1', 'f2-c4', 2, 'Asas', 'Find the sum of interior angles of a pentagon.', ['360°', '450°', '540°', '720°'], 2,
    ['n = 5 → (5 − 2) × 180° = 3 × 180° = 540°']),
  short('e2c4a2', 'f2-c4', 2, 'Asas', 'Find each exterior angle of a regular hexagon.', '60',
    ['Exterior angle = 360° ÷ 6 = 60°']),
  mcq('e2c4b1', 'f2-c4', 2, 'Pertengahan', 'Find each interior angle of a regular octagon.', ['120°', '135°', '140°', '150°'], 1,
    ['Exterior angle = 360° ÷ 8 = 45°', 'Interior angle = 180° − 45° = 135°']),
  mcq('e2c4k1', 'f2-c4', 2, 'KBAT', 'A polygon has an interior angle sum of 1080°. How many sides does it have?', ['6', '7', '8', '9'], 2,
    ['(n − 2) × 180° = 1080° → n − 2 = 6', 'n = 8 sides']),

  // Chapter 5: Circles
  mcq('e2c5a1', 'f2-c5', 2, 'Asas', 'Find the circumference of a circle of radius 7 cm. (Use π = 22/7)', ['22 cm', '44 cm', '49 cm', '154 cm'], 1,
    ['C = 2πr = 2 × (22/7) × 7 = 44 cm']),
  short('e2c5a2', 'f2-c5', 2, 'Asas', 'Find the area of a circle of radius 5 cm in terms of π.', '25pi',
    ['A = πr² = π × 5² = 25π cm²'], 'Write 25pi'),
  mcq('e2c5b1', 'f2-c5', 2, 'Pertengahan', 'A chord of length 12 cm lies in a circle of radius 10 cm. Find its distance from the centre.', ['6 cm', '10 cm', '8 cm', '16 cm'], 2,
    ['Perpendicular from centre bisects chord: half-chord = 6 cm', 'd² + 6² = 10² → d = √(100 − 36) = 8 cm']),
  mcq('e2c5k1', 'f2-c5', 2, 'KBAT', 'A tangent from point P has length 12 cm and OP = 13 cm, where O is the centre. Find the radius.', ['5 cm', '7 cm', '11 cm', '12 cm'], 0,
    ['Radius ⊥ tangent → r² + 12² = 13²', 'r² = 169 − 144 = 25 → r = 5 cm']),

  // Chapter 6: 3D Geometric Shapes
  mcq('e2c6a1', 'f2-c6', 2, 'Asas', 'Find the volume of a cube of side 4 cm.', ['16 cm³', '48 cm³', '64 cm³', '96 cm³'], 2,
    ['V = 4³ = 64 cm³']),
  short('e2c6a2', 'f2-c6', 2, 'Asas', 'Find the volume of a cylinder of radius 3 cm and height 10 cm in terms of π.', '90pi',
    ['V = πr²h = π × 3² × 10 = 90π cm³'], 'Write 90pi'),
  mcq('e2c6b1', 'f2-c6', 2, 'Pertengahan', 'Find the total surface area of a cylinder with r = 7 cm and h = 10 cm. (Use π = 22/7)', ['440 cm²', '616 cm²', '748 cm²', '968 cm²'], 2,
    ['2πr² = 2 × (22/7) × 49 = 308', '2πrh = 2 × (22/7) × 7 × 10 = 440', 'Total = 308 + 440 = 748 cm²']),
  mcq('e2c6k1', 'f2-c6', 2, 'KBAT', 'A cone has radius 6 cm and perpendicular height 8 cm. Find its curved surface area in terms of π.', ['48π cm²', '60π cm²', '80π cm²', '96π cm²'], 1,
    ['Slant height l = √(6² + 8²) = √100 = 10 cm', 'Curved SA = πrl = π × 6 × 10 = 60π cm²']),

  // Chapter 7: Coordinates
  mcq('e2c7a1', 'f2-c7', 2, 'Asas', 'Find the midpoint of (0, 0) and (8, 6).', ['(4, 3)', '(4, 6)', '(8, 3)', '(3, 4)'], 0,
    ['M = ((0 + 8)/2, (0 + 6)/2) = (4, 3)']),
  short('e2c7a2', 'f2-c7', 2, 'Asas', 'Find the distance between (1, 2) and (4, 6).', '5',
    ['d = √[(4 − 1)² + (6 − 2)²] = √(9 + 16) = √25 = 5']),
  mcq('e2c7b1', 'f2-c7', 2, 'Pertengahan', 'Find the midpoint of A(−2, 5) and B(6, −3).', ['(4, 1)', '(2, −1)', '(−4, 4)', '(2, 1)'], 3,
    ['M = ((−2 + 6)/2, (5 + (−3))/2) = (2, 1)']),
  mcq('e2c7k1', 'f2-c7', 2, 'KBAT', 'P(3, 4), Q(3, −2) and R(−5, 4) are vertices of a triangle. Find its perimeter.', ['18 units', '20 units', '22 units', '24 units'], 3,
    ['PQ = 6, PR = 8, and PQ ⊥ PR so QR = √(6² + 8²) = 10', 'Perimeter = 6 + 8 + 10 = 24 units']),

  // Chapter 8: Graphs of Functions
  mcq('e2c8a1', 'f2-c8', 2, 'Asas', 'If y = 2x + 1, find y when x = 3.', ['5', '6', '7', '8'], 2,
    ['y = 2(3) + 1 = 7']),
  short('e2c8a2', 'f2-c8', 2, 'Asas', 'If y = x² − 3, find y when x = −2.', '1',
    ['y = (−2)² − 3 = 4 − 3 = 1']),
  mcq('e2c8b1', 'f2-c8', 2, 'Pertengahan', 'Find the y-intercept of the graph y = −3x + 4.', ['−3', '3', '4', '−4'], 2,
    ['In y = mx + c, c = 4 → y-intercept is 4 (at (0, 4))']),
  mcq('e2c8k1', 'f2-c8', 2, 'KBAT', 'Find the minimum point of y = x² − 4x + 1.', ['(−2, −3)', '(2, −3)', '(2, 1)', '(4, 1)'], 1,
    ['Axis of symmetry x = −b/(2a) = 4/2 = 2', 'y = 2² − 4(2) + 1 = −3 → minimum point (2, −3)']),

  // Chapter 9: Speed and Acceleration
  mcq('e2c9a1', 'f2-c9', 2, 'Asas', 'A car travels 120 km in 2 hours. Find its average speed.', ['50 km/h', '60 km/h', '80 km/h', '120 km/h'], 1,
    ['Speed = distance ÷ time = 120 ÷ 2 = 60 km/h']),
  short('e2c9a2', 'f2-c9', 2, 'Asas', 'Convert 36 km/h to m/s.', '10',
    ['36 × 1000/3600 = 36 × 5/18 = 10 m/s']),
  mcq('e2c9b1', 'f2-c9', 2, 'Pertengahan', 'A bus travels 90 km in 1.5 hours and then 60 km in 1 hour. Find its average speed.', ['55 km/h', '75 km/h', '60 km/h', '150 km/h'], 2,
    ['Total distance = 90 + 60 = 150 km; total time = 1.5 + 1 = 2.5 h', 'Average speed = 150 ÷ 2.5 = 60 km/h'], 'Always use total distance ÷ total time.'),
  mcq('e2c9k1', 'f2-c9', 2, 'KBAT', 'A motorcycle accelerates uniformly from 10 m/s to 30 m/s in 8 s. Find its acceleration.', ['2 m/s²', '2.5 m/s²', '3 m/s²', '4 m/s²'], 1,
    ['a = (v − u)/t = (30 − 10)/8 = 20/8 = 2.5 m/s²']),

  // Chapter 10: Gradient of a Straight Line
  mcq('e2c10a1', 'f2-c10', 2, 'Asas', 'Find the gradient of the line through (0, 1) and (4, 9).', ['½', '1', '2', '4'], 2,
    ['m = (9 − 1)/(4 − 0) = 8/4 = 2']),
  short('e2c10a2', 'f2-c10', 2, 'Asas', 'State the gradient of y = −3x + 7.', '-3',
    ['In y = mx + c, m = −3']),
  mcq('e2c10b1', 'f2-c10', 2, 'Pertengahan', 'Find the gradient of the line joining (2, 3) and (6, −5).', ['2', '−2', '½', '−½'], 1,
    ['m = (−5 − 3)/(6 − 2) = −8/4 = −2']),
  mcq('e2c10k1', 'f2-c10', 2, 'KBAT', 'A line is perpendicular to y = 2x + 1. Find its gradient.', ['2', '−2', '½', '−½'], 3,
    ['Perpendicular gradient = negative reciprocal of 2 = −1/2']),

  // Chapter 11: Isometric Transformations
  mcq('e2c11a1', 'f2-c11', 2, 'Asas', 'Point (2, 3) is translated by (3, −1). Find its image.', ['(5, 2)', '(5, 4)', '(−1, 2)', '(−1, 4)'], 0,
    ['(2 + 3, 3 − 1) = (5, 2)']),
  short('e2c11a2', 'f2-c11', 2, 'Asas', 'Find the image of (−4, 7) under reflection in the x-axis.', '(-4,-7)',
    ['Reflection in x-axis: (x, y) → (x, −y) → (−4, −7)']),
  mcq('e2c11b1', 'f2-c11', 2, 'Pertengahan', 'Rotate (3, −2) by 90° anticlockwise about the origin.', ['(−3, −2)', '(2, 3)', '(−2, −3)', '(3, 2)'], 1,
    ['90° ACW: (x, y) → (−y, x)', '(3, −2) → (2, 3)']),
  mcq('e2c11k1', 'f2-c11', 2, 'KBAT', 'Under a translation, A(1, 2) maps to A′(5, 6). Find the image of B(−3, 4).', ['(1, 8)', '(1, 0)', '(−7, 0)', '(7, 8)'], 0,
    ['Translation vector = (5 − 1, 6 − 2) = (4, 4)', 'B′ = (−3 + 4, 4 + 4) = (1, 8)']),

  // Chapter 12: Measures of Central Tendency
  mcq('e2c12a1', 'f2-c12', 2, 'Asas', 'Find the mean of 4, 6, 8 and 10.', ['6', '7', '8', '9'], 1,
    ['Mean = (4 + 6 + 8 + 10)/4 = 28/4 = 7']),
  short('e2c12a2', 'f2-c12', 2, 'Asas', 'Find the median of 9, 3, 7, 5, 11.', '7',
    ['Order: 3, 5, 7, 9, 11 → middle (3rd) value = 7'], 'Sort the numbers first.'),
  mcq('e2c12b1', 'f2-c12', 2, 'Pertengahan', 'The mean of 5 numbers is 12. Four of them are 9, 11, 14 and 15. Find the fifth number.', ['10', '11', '12', '13'], 1,
    ['Total = 5 × 12 = 60', 'Sum of four = 9 + 11 + 14 + 15 = 49', 'Fifth = 60 − 49 = 11']),
  mcq('e2c12k1', 'f2-c12', 2, 'KBAT', 'Find the mean of the grouped data x = 2 (f = 3), 4 (f = 5), 6 (f = 2).', ['3.6', '3.8', '4.0', '4.2'], 1,
    ['Σfx = 2(3) + 4(5) + 6(2) = 6 + 20 + 12 = 38', 'Σf = 10 → mean = 38/10 = 3.8']),

  // Chapter 13: Simple Probability
  mcq('e2c13a1', 'f2-c13', 2, 'Asas', 'A fair dice is rolled. Find P(getting a 6).', ['1/3', '1/6', '1/2', '5/6'], 1,
    ['6 equally likely outcomes; one favourable → 1/6']),
  short('e2c13a2', 'f2-c13', 2, 'Asas', 'A bag has 3 red and 7 blue balls. Find P(blue).', '7/10',
    ['Total balls = 10; blue = 7 → P(blue) = 7/10']),
  mcq('e2c13b1', 'f2-c13', 2, 'Pertengahan', 'A fair dice is rolled. Find P(not getting a prime number).', ['1/3', '1/2', '2/3', '1/6'], 1,
    ['Non-primes on a dice: {1, 4, 6} → 3 outcomes', 'P = 3/6 = 1/2'], 'Remember 1 is not prime.'),
  mcq('e2c13k1', 'f2-c13', 2, 'KBAT', 'In 200 trials, an event occurred 46 times. Find its experimental probability.', ['0.23', '0.46', '0.54', '0.77'], 0,
    ['Experimental P = 46/200 = 23/100 = 0.23']),
];
