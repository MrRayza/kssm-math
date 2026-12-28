import { mcq, short } from './exerciseHelpers';

export const EXERCISES1 = [
  // Chapter 1: Rational Numbers
  mcq('e1c1a1', 'f1-c1', 1, 'Asas', 'Evaluate (−18) ÷ 3 + (−4).', ['−10', '−2', '2', '10'], 0,
    ['(−18) ÷ 3 = −6', '−6 + (−4) = −10']),
  short('e1c1a2', 'f1-c1', 1, 'Asas', 'Calculate ¾ + (−½). Give your answer in lowest terms.', '1/4',
    ['Common denominator 4: ¾ − 2/4', '= 1/4'], 'Use denominator 4 for both fractions.'),
  mcq('e1c1b1', 'f1-c1', 1, 'Pertengahan', 'Evaluate (−2)³ + (−12) ÷ 4.', ['−11', '−5', '5', '11'], 0,
    ['(−2)³ = −8', '(−12) ÷ 4 = −3', '−8 + (−3) = −11']),
  mcq('e1c1k1', 'f1-c1', 1, 'KBAT', 'The temperature at 5 a.m. was 5 °C. It fell by 12 °C by noon, then rose by 4 °C in the evening. What was the evening temperature?', ['−11 °C', '−3 °C', '3 °C', '11 °C'], 1,
    ['5 − 12 = −7 °C at noon', '−7 + 4 = −3 °C in the evening']),

  // Chapter 2: Factors and Multiples
  mcq('e1c2a1', 'f1-c2', 1, 'Asas', 'Find the highest common factor (HCF) of 18 and 24.', ['4', '6', '8', '12'], 1,
    ['18 = 2 × 3² ; 24 = 2³ × 3', 'HCF = 2 × 3 = 6']),
  short('e1c2a2', 'f1-c2', 1, 'Asas', 'Find the lowest common multiple (LCM) of 4 and 6.', '12',
    ['4 = 2², 6 = 2 × 3', 'LCM = 2² × 3 = 12']),
  mcq('e1c2b1', 'f1-c2', 1, 'Pertengahan', 'Which is the prime factorisation of 84?', ['2 × 3 × 7', '2² × 3 × 7', '2 × 3² × 7', '2² × 3² × 7'], 1,
    ['84 ÷ 2 = 42, 42 ÷ 2 = 21, 21 ÷ 3 = 7', '84 = 2² × 3 × 7']),
  mcq('e1c2k1', 'f1-c2', 1, 'KBAT', 'Two bells ring together at 7:00 a.m. One rings every 12 minutes and the other every 18 minutes. When will they next ring together?', ['7:30 a.m.', '7:36 a.m.', '7:42 a.m.', '7:48 a.m.'], 1,
    ['Find LCM(12, 18): 12 = 2²×3, 18 = 2×3² → LCM = 2²×3² = 36 min', '7:00 a.m. + 36 min = 7:36 a.m.']),

  // Chapter 3: Squares, Square Roots, Cubes & Cube Roots
  mcq('e1c3a1', 'f1-c3', 1, 'Asas', 'Evaluate √169.', ['11', '12', '13', '14'], 2,
    ['13 × 13 = 169', 'So √169 = 13 (principal root is positive)']),
  short('e1c3a2', 'f1-c3', 1, 'Asas', 'Evaluate ∛(−125).', '−5',
    ['(−5)³ = −125', 'So ∛(−125) = −5']),
  mcq('e1c3b1', 'f1-c3', 1, 'Pertengahan', 'Evaluate √225 − ∛64.', ['9', '11', '13', '19'], 1,
    ['√225 = 15 and ∛64 = 4', '15 − 4 = 11']),
  mcq('e1c3k1', 'f1-c3', 1, 'KBAT', 'A square tile has an area of 289 cm². Find its perimeter.', ['34 cm', '51 cm', '68 cm', '72 cm'], 2,
    ['Side = √289 = 17 cm', 'Perimeter = 4 × 17 = 68 cm']),

  // Chapter 4: Ratio, Rate and Proportion
  mcq('e1c4a1', 'f1-c4', 1, 'Asas', 'Simplify the ratio 24 : 36.', ['3 : 4', '2 : 3', '3 : 2', '4 : 3'], 1,
    ['HCF of 24 and 36 is 12', '24 ÷ 12 : 36 ÷ 12 = 2 : 3']),
  short('e1c4a2', 'f1-c4', 1, 'Asas', 'Express 3 kg : 750 g in its simplest form.', '4:1',
    ['Convert to same unit: 3 kg = 3000 g', '3000 : 750 = 4 : 1'], 'Convert kg to g first.'),
  mcq('e1c4b1', 'f1-c4', 1, 'Pertengahan', 'RM360 is shared between Ali and Bala in the ratio 2 : 7. How much does Ali receive?', ['RM40', 'RM80', 'RM120', 'RM280'], 1,
    ['Total parts = 2 + 7 = 9', 'Ali = (2/9) × 360 = RM80']),
  mcq('e1c4k1', 'f1-c4', 1, 'KBAT', 'If 5 pens cost RM12.50, how much do 8 identical pens cost?', ['RM18.00', 'RM22.00', 'RM20.00', 'RM25.00'], 2,
    ['Cost per pen = RM12.50 ÷ 5 = RM2.50', '8 pens = 8 × RM2.50 = RM20.00']),

  // Chapter 5: Algebraic Expressions
  mcq('e1c5a1', 'f1-c5', 1, 'Asas', 'Simplify 5x + 3y − 2x + y.', ['3x + 2y', '3x + 4y', '7x + 4y', '3x + 3y'], 1,
    ['Group like terms: (5x − 2x) + (3y + y)', '= 3x + 4y']),
  short('e1c5a2', 'f1-c5', 1, 'Asas', 'Expand 3(2a − 5).', '6a-15',
    ['3 × 2a = 6a ; 3 × (−5) = −15', '= 6a − 15']),
  mcq('e1c5b1', 'f1-c5', 1, 'Pertengahan', 'Simplify 2(x + 3) − (x − 4).', ['x + 2', 'x + 10', '3x + 2', '3x + 10'], 1,
    ['Expand: 2x + 6 − x + 4', 'Collect terms: x + 10'], 'Remember to change both signs inside the subtracted bracket.'),
  mcq('e1c5k1', 'f1-c5', 1, 'KBAT', 'A rectangle has length (3x + 2) cm and width (x − 1) cm. Write its perimeter.', ['4x + 1 cm', '8x + 2 cm', '8x + 1 cm', '4x + 2 cm'], 1,
    ['P = 2[(3x + 2) + (x − 1)]', '= 2(4x + 1) = 8x + 2 cm']),

  // Chapter 6: Linear Equations
  mcq('e1c6a1', 'f1-c6', 1, 'Asas', 'Solve x + 7 = 15.', ['6', '7', '8', '22'], 2,
    ['Subtract 7 from both sides: x = 15 − 7 = 8']),
  short('e1c6a2', 'f1-c6', 1, 'Asas', 'Solve 4x = 28.', '7',
    ['Divide both sides by 4: x = 28 ÷ 4 = 7']),
  mcq('e1c6b1', 'f1-c6', 1, 'Pertengahan', 'Solve 3(x − 2) = 2x + 5.', ['7', '9', '11', '13'], 2,
    ['3x − 6 = 2x + 5', 'x = 11', 'Check: 3(11 − 2) = 27 and 2(11) + 5 = 27 ✓']),
  mcq('e1c6k1', 'f1-c6', 1, 'KBAT', 'Solve the simultaneous equations x + y = 15 and x − y = 3.', ['x = 9, y = 6', 'x = 10, y = 5', 'x = 8, y = 7', 'x = 12, y = 3'], 0,
    ['Add the equations: 2x = 18 → x = 9', 'Substitute: 9 + y = 15 → y = 6']),

  // Chapter 7: Linear Inequalities
  mcq('e1c7a1', 'f1-c7', 1, 'Asas', 'Solve x + 4 > 9.', ['x > 5', 'x < 5', 'x > 13', 'x < 13'], 0,
    ['Subtract 4 from both sides (sign unchanged): x > 5']),
  short('e1c7a2', 'f1-c7', 1, 'Asas', 'Solve 2x ≤ 10.', 'x<=5',
    ['Divide by positive 2: x ≤ 5'], 'Write x <= 5'),
  mcq('e1c7b1', 'f1-c7', 1, 'Pertengahan', 'Solve 5 − 2x ≥ 1.', ['x ≥ 2', 'x ≤ 2', 'x ≥ 3', 'x ≤ 3'], 1,
    ['−2x ≥ 1 − 5 = −4', 'Divide by −2 and REVERSE the sign: x ≤ 2']),
  mcq('e1c7k1', 'f1-c7', 1, 'KBAT', 'How many integers x satisfy −3 ≤ 2x + 1 < 7?', ['4', '5', '6', '7'], 1,
    ['Subtract 1: −4 ≤ 2x < 6', 'Divide by 2: −2 ≤ x < 3', 'Integers: −2, −1, 0, 1, 2 → 5 integers']),

  // Chapter 8: Lines and Angles
  mcq('e1c8a1', 'f1-c8', 1, 'Asas', 'Two adjacent angles on a straight line are 65° and x°. Find x.', ['115°', '125°', '105°', '25°'], 0,
    ['Angles on a straight line sum to 180°', 'x = 180° − 65° = 115°']),
  short('e1c8a2', 'f1-c8', 1, 'Asas', 'Two lines intersect and one angle is 48°. Find the vertically opposite angle.', '48',
    ['Vertically opposite angles are equal: 48°']),
  mcq('e1c8b1', 'f1-c8', 1, 'Pertengahan', 'Two parallel lines are cut by a transversal. If one co-interior angle is 123°, find the other.', ['67°', '123°', '57°', '237°'], 2,
    ['Co-interior angles sum to 180°', '180° − 123° = 57°']),
  mcq('e1c8k1', 'f1-c8', 1, 'KBAT', 'Three angles at a point are 3x°, 4x° and 5x°. Find the largest angle.', ['30°', '90°', '120°', '150°'], 3,
    ['Angles at a point sum to 360°: 3x + 4x + 5x = 12x = 360° → x = 30°', 'Largest = 5x = 150°']),

  // Chapter 9: Basic Polygons
  mcq('e1c9a1', 'f1-c9', 1, 'Asas', 'Two angles of a triangle are 55° and 68°. Find the third angle.', ['57°', '58°', '67°', '68°'], 0,
    ['Sum of angles in a triangle = 180°', 'Third angle = 180° − 55° − 68° = 57°']),
  short('e1c9a2', 'f1-c9', 1, 'Asas', 'Three angles of a quadrilateral are 90°, 110° and 85°. Find the fourth angle.', '75',
    ['Angles in a quadrilateral sum to 360°', 'Fourth = 360° − (90° + 110° + 85°) = 360° − 285° = 75°']),
  mcq('e1c9b1', 'f1-c9', 1, 'Pertengahan', 'An isosceles triangle has apex angle 40°. Find each base angle.', ['40°', '60°', '70°', '80°'], 2,
    ['Base angles are equal: (180° − 40°) ÷ 2 = 140° ÷ 2 = 70°']),
  mcq('e1c9k1', 'f1-c9', 1, 'KBAT', 'An exterior angle of a triangle is 120° and one opposite interior angle is 45°. Find the other opposite interior angle.', ['35°', '45°', '60°', '75°'], 3,
    ['Exterior angle = sum of two opposite interior angles', 'Other angle = 120° − 45° = 75°']),

  // Chapter 10: Perimeter and Area
  mcq('e1c10a1', 'f1-c10', 1, 'Asas', 'Find the area of a triangle with base 12 cm and perpendicular height 7 cm.', ['42 cm²', '64 cm²', '84 cm²', '19 cm²'], 0,
    ['A = ½ × 12 × 7 = 42 cm²']),
  short('e1c10a2', 'f1-c10', 1, 'Asas', 'Find the area of a parallelogram with base 15 cm and height 6 cm.', '90',
    ['A = base × height = 15 × 6 = 90 cm²']),
  mcq('e1c10b1', 'f1-c10', 1, 'Pertengahan', 'A trapezium has parallel sides 9 cm and 15 cm and height 8 cm. Find its area.', ['48 cm²', '96 cm²', '120 cm²', '192 cm²'], 1,
    ['A = ½(9 + 15) × 8 = ½ × 24 × 8 = 96 cm²']),
  mcq('e1c10k1', 'f1-c10', 1, 'KBAT', 'A square of side 12 cm has the same area as a rectangle of width 8 cm. Find the perimeter of the rectangle.', ['40 cm', '44 cm', '52 cm', '72 cm'], 2,
    ['Square area = 12² = 144 cm²', 'Rectangle length = 144 ÷ 8 = 18 cm', 'Perimeter = 2(18 + 8) = 52 cm']),

  // Chapter 11: Introduction to Sets
  mcq('e1c11a1', 'f1-c11', 1, 'Asas', 'Given A = {2, 4, 6, 8}, find n(A).', ['3', '4', '5', '8'], 1,
    ['A has 4 elements: 2, 4, 6, 8 → n(A) = 4']),
  short('e1c11a2', 'f1-c11', 1, 'Asas', 'Given ξ = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10} and A = {1, 3, 5, 7, 9}, list A′.', '{2,4,6,8,10}',
    ['A′ = elements in ξ not in A = {2, 4, 6, 8, 10}']),
  mcq('e1c11b1', 'f1-c11', 1, 'Pertengahan', 'If n(ξ) = 30 and n(A) = 17, find n(A′).', ['13', '17', '30', '47'], 0,
    ['n(A′) = n(ξ) − n(A) = 30 − 17 = 13']),
  mcq('e1c11k1', 'f1-c11', 1, 'KBAT', 'Which set is a subset of {1, 2, 3, 4}?', ['{2, 4}', '{0, 1}', '{1, 5}', '{3, 4, 5}'], 0,
    ['Every element of {2, 4} is in {1, 2, 3, 4}', 'The other options contain 0 or 5, which are not in the set']),

  // Chapter 12: Data Handling
  mcq('e1c12a1', 'f1-c12', 1, 'Asas', 'In a pie chart, a category represents ¼ of the data. What is its sector angle?', ['45°', '60°', '90°', '120°'], 2,
    ['Angle = ¼ × 360° = 90°']),
  short('e1c12a2', 'f1-c12', 1, 'Asas', 'A frequency table shows frequencies 4, 7, 5 and 4. Find the total frequency.', '20',
    ['Total = 4 + 7 + 5 + 4 = 20']),
  mcq('e1c12b1', 'f1-c12', 1, 'Pertengahan', 'Out of 30 students, 12 chose football. Find the pie chart angle for football.', ['120°', '132°', '144°', '150°'], 2,
    ['Angle = (12/30) × 360° = 0.4 × 360° = 144°']),
  mcq('e1c12k1', 'f1-c12', 1, 'KBAT', 'A bar chart shows the values 18, 24, 15 and 27. Find the range.', ['9', '15', '12', '27'], 2,
    ['Range = maximum − minimum = 27 − 15 = 12']),

  // Chapter 13: Pythagoras' Theorem
  mcq('e1c13a1', 'f1-c13', 1, 'Asas', 'A right-angled triangle has shorter sides 6 cm and 8 cm. Find the hypotenuse.', ['9 cm', '10 cm', '12 cm', '14 cm'], 1,
    ['c² = 6² + 8² = 36 + 64 = 100', 'c = √100 = 10 cm']),
  short('e1c13a2', 'f1-c13', 1, 'Asas', 'The hypotenuse is 13 cm and one shorter side is 5 cm. Find the other shorter side.', '12',
    ['a² = 13² − 5² = 169 − 25 = 144', 'a = √144 = 12 cm']),
  mcq('e1c13b1', 'f1-c13', 1, 'Pertengahan', 'Find the missing shorter side of a right triangle with hypotenuse 25 cm and one side 15 cm.', ['16 cm', '18 cm', '20 cm', '24 cm'], 2,
    ['b² = 25² − 15² = 625 − 225 = 400', 'b = √400 = 20 cm']),
  mcq('e1c13k1', 'f1-c13', 1, 'KBAT', 'A triangle has sides 7 cm, 24 cm and 25 cm. Which statement is correct?', ['It is right-angled', 'It is acute-angled', 'It is obtuse-angled', 'It cannot exist'], 0,
    ['7² + 24² = 49 + 576 = 625 = 25²', 'By the converse of Pythagoras\' theorem, it is right-angled']),
];
