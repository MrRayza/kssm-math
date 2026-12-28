import { mcq, short } from './exerciseHelpers';

export const EXERCISES5 = [
  // Chapter 1: Variation
  mcq('e5c1a1', 'f5-c1', 5, 'Asas', 'y varies directly as x. If y = 12 when x = 4, find y when x = 7.', ['12', '16', '21', '28'], 2,
    ['y = kx → k = 12/4 = 3', 'y = 3 × 7 = 21']),
  short('e5c1a2', 'f5-c1', 5, 'Asas', 'y varies inversely as x. If y = 6 when x = 5, find k.', '30',
    ['y = k/x → k = xy = 5 × 6 = 30']),
  mcq('e5c1b1', 'f5-c1', 5, 'Pertengahan', 'A varies directly as r². If A = 50 when r = 5, find A when r = 7.', ['70', '98', '100', '147'], 1,
    ['A = kr² → k = 50/25 = 2', 'A = 2 × 7² = 2 × 49 = 98']),
  mcq('e5c1k1', 'f5-c1', 5, 'KBAT', 'The time t to complete a job varies inversely as the number of workers n. If 6 workers finish in 10 days, how long do 15 workers take?', ['4 days', '6 days', '8 days', '25 days'], 0,
    ['t = k/n → k = tn = 6 × 10 = 60', 't = 60/15 = 4 days']),

  // Chapter 2: Matrices
  mcq('e5c2a1', 'f5-c2', 5, 'Asas', 'State the order of matrix [[1, 2, 3], [4, 5, 6]].', ['3 × 2', '2 × 3', '2 × 2', '6 × 1'], 1,
    ['2 rows and 3 columns → order 2 × 3']),
  short('e5c2a2', 'f5-c2', 5, 'Asas', 'Find the determinant of [[3, 2], [1, 4]].', '10',
    ['det = ad − bc = 3(4) − 2(1) = 12 − 2 = 10']),
  mcq('e5c2b1', 'f5-c2', 5, 'Pertengahan', 'Find [[1, 2], [3, 4]] + [[5, 0], [−1, 2]].', ['[[6, 2], [2, 6]]', '[[6, 2], [4, 6]]', '[[4, 2], [2, 2]]', '[[6, 0], [2, 8]]'], 0,
    ['Add corresponding elements: 1+5=6, 2+0=2, 3+(−1)=2, 4+2=6']),
  mcq('e5c2k1', 'f5-c2', 5, 'KBAT', 'A is 2 × 3 and B is 3 × 2. What is the order of AB?', ['2 × 2', '3 × 3', '2 × 3', 'Undefined'], 0,
    ['Inner dimensions match (3 = 3), so AB exists', 'Outer dimensions give 2 × 2']),

  // Chapter 3: Insurance
  mcq('e5c3a1', 'f5-c3', 5, 'Asas', 'A monthly insurance premium is RM45. Find the annual premium.', ['RM45', 'RM450', 'RM540', 'RM5 400'], 2,
    ['Annual = 12 × RM45 = RM540']),
  short('e5c3a2', 'f5-c3', 5, 'Asas', 'An 80/20 co-insurance plan covers a RM2 000 bill. How much does the insurer pay?', '1600',
    ['80% × RM2 000 = RM1 600']),
  mcq('e5c3b1', 'f5-c3', 5, 'Pertengahan', 'A policy has a RM500 deductible and 90% coverage on a RM3 000 claim. After the deductible, how much does the insurer pay?', ['RM2 250', 'RM2 500', 'RM2 700', 'RM3 000'], 0,
    ['Eligible amount = 3000 − 500 = RM2 500', 'Insurer pays 90% × 2500 = RM2 250']),
  mcq('e5c3k1', 'f5-c3', 5, 'KBAT', 'A car policy premium is RM1 200. With a 25% no-claim discount, what is the renewal premium?', ['RM300', 'RM900', 'RM1 050', 'RM1 500'], 1,
    ['Discount = 25% × 1200 = RM300', 'Renewal premium = 1200 − 300 = RM900']),

  // Chapter 4: Taxation
  mcq('e5c4a1', 'f5-c4', 5, 'Asas', 'A meal costs RM80 with 6% service tax. Find the total bill.', ['RM4.80', 'RM84.80', 'RM86.00', 'RM128.00'], 1,
    ['Tax = 0.06 × 80 = RM4.80', 'Total = 80 + 4.80 = RM84.80']),
  short('e5c4a2', 'f5-c4', 5, 'Asas', 'A taxable item costs RM200 at 10% sales tax. Find the tax amount.', '20',
    ['Tax = 10% × RM200 = RM20']),
  mcq('e5c4b1', 'f5-c4', 5, 'Pertengahan', 'Gross income is RM4 000 and total reliefs are RM1 200. Find the chargeable income.', ['RM1 200', 'RM2 800', 'RM4 000', 'RM5 200'], 1,
    ['Chargeable income = 4000 − 1200 = RM2 800']),
  mcq('e5c4k1', 'f5-c4', 5, 'KBAT', 'A shop sells a RM500 item and collects 10% sales tax on it, then gives a 10% discount on the marked price before tax. What is the total paid?', ['RM495', 'RM500', 'RM505', 'RM550'], 0,
    ['Discounted price = 90% × 500 = RM450', 'Tax = 10% × 450 = RM45', 'Total = 450 + 45 = RM495']),

  // Chapter 5: Congruency, Enlargement & Combined Transformations
  mcq('e5c5a1', 'f5-c5', 5, 'Asas', 'A shape of area 20 cm² is enlarged by scale factor 3. Find the image area.', ['23 cm²', '60 cm²', '120 cm²', '180 cm²'], 3,
    ['Area scale factor = k² = 9', 'Image area = 9 × 20 = 180 cm²']),
  short('e5c5a2', 'f5-c5', 5, 'Asas', 'A cube of volume 8 cm³ is enlarged with scale factor 2. Find the new volume.', '64',
    ['Volume scale factor = k³ = 8', 'New volume = 8 × 8 = 64 cm³']),
  mcq('e5c5b1', 'f5-c5', 5, 'Pertengahan', 'Which condition proves two right-angled triangles are congruent given equal hypotenuse and one equal leg?', ['AAA', 'RHS', 'SSA', 'AA'], 1,
    ['RHS (Right angle–Hypotenuse–Side) is a valid congruency test']),
  mcq('e5c5k1', 'f5-c5', 5, 'KBAT', 'Point A(2, 1) is enlarged about the origin with scale factor −3. Find A′.', ['(6, 3)', '(−6, −3)', '(−6, 3)', '(6, −3)'], 1,
    ['Negative scale factor about O: (x, y) → (−3x, −3y)', '(2, 1) → (−6, −3)']),

  // Chapter 6: Ratios and Graphs of Trigonometric Functions
  mcq('e5c6a1', 'f5-c6', 5, 'Asas', 'Find sin 150°.', ['−½', '½', '√3/2', '−√3/2'], 1,
    ['150° is in Quadrant II where sine is positive', 'Reference angle = 180° − 150° = 30° → sin 150° = sin 30° = ½']),
  short('e5c6a2', 'f5-c6', 5, 'Asas', 'Find cos 180°.', '-1',
    ['At 180°, the point on the unit circle is (−1, 0), so cos 180° = −1']),
  mcq('e5c6b1', 'f5-c6', 5, 'Pertengahan', 'Given cos θ = −½ and 180° < θ < 270°, find θ.', ['210°', '240°', '300°', '120°'], 1,
    ['Reference angle = cos⁻¹(0.5) = 60°', 'Quadrant III: θ = 180° + 60° = 240°']),
  mcq('e5c6k1', 'f5-c6', 5, 'KBAT', 'At which angles in 0° ≤ x ≤ 360° is tan x undefined?', ['0°, 180°, 360°', '90°, 270°', '45°, 225°', '180° only'], 1,
    ['tan x = sin x/cos x is undefined when cos x = 0', 'cos x = 0 at x = 90° and x = 270°']),

  // Chapter 7: Measures of Dispersion for Grouped Data
  mcq('e5c7a1', 'f5-c7', 5, 'Asas', 'Find the midpoint of the class interval 20–29.', ['20', '24', '24.5', '25'], 2,
    ['Midpoint = (20 + 29)/2 = 49/2 = 24.5']),
  short('e5c7a2', 'f5-c7', 5, 'Asas', 'The cumulative frequency at the last class is 48. At what cumulative frequency do you read the median from an ogive?', '24',
    ['Median is at N/2 = 48/2 = 24']),
  mcq('e5c7b1', 'f5-c7', 5, 'Pertengahan', 'Estimate the mean for classes 0–9 (f = 2), 10–19 (f = 6), 20–29 (f = 2).', ['13', '14', '14.5', '15'], 2,
    ['Midpoints: 4.5, 14.5, 24.5', 'Σfx = 2(4.5) + 6(14.5) + 2(24.5) = 9 + 87 + 49 = 145', 'Σf = 10 → mean = 145/10 = 14.5']),
  mcq('e5c7k1', 'f5-c7', 5, 'KBAT', 'On an ogive with N = 40, Q₁ is read at cumulative frequency:', ['10', '20', '30', '40'], 0,
    ['Q₁ corresponds to N/4 = 40/4 = 10']),

  // Chapter 8: Mathematical Modeling
  mcq('e5c8a1', 'f5-c8', 5, 'Asas', 'A taxi charges RM5 plus RM3 per km. Which model gives cost C for d km?', ['C = 3 + 5d', 'C = 5 + 3d', 'C = 8d', 'C = 5d + 3'], 1,
    ['Fixed charge 5 + rate 3 per km → C = 5 + 3d']),
  short('e5c8a2', 'f5-c8', 5, 'Asas', 'Using C = 5 + 3d, find C when d = 10.', '35',
    ['C = 5 + 3(10) = 5 + 30 = RM35']),
  mcq('e5c8b1', 'f5-c8', 5, 'Pertengahan', 'A ball is thrown up with h(t) = −5t² + 20t. At what time does it reach maximum height?', ['1 s', '2 s', '4 s', '5 s'], 1,
    ['Vertex at t = −b/(2a) = −20/(2(−5)) = 2 s']),
  mcq('e5c8k1', 'f5-c8', 5, 'KBAT', 'A rectangle has perimeter 40 cm. Which quadratic model gives its area A in terms of width x?', ['A = x(40 − x)', 'A = x(20 − x)', 'A = x(40 − 2x)', 'A = 20x + x²'], 1,
    ['2(length + width) = 40 → length + width = 20 → length = 20 − x', 'A = x(20 − x) = 20x − x²']),
];
