import { mcq, short } from './exerciseHelpers';

export const EXERCISES3 = [
  // Chapter 1: Indices
  mcq('e3c1a1', 'f3-c1', 3, 'Asas', 'Evaluate 2⁴ ÷ 2².', ['2', '4', '8', '16'], 1,
    ['2⁴ ÷ 2² = 2^(4 − 2) = 2² = 4']),
  short('e3c1a2', 'f3-c1', 3, 'Asas', 'Evaluate 5⁰ + 2⁻².', '5/4',
    ['5⁰ = 1 and 2⁻² = 1/4', '1 + 1/4 = 5/4'], 'Write 5/4'),
  mcq('e3c1b1', 'f3-c1', 3, 'Pertengahan', 'Evaluate 8^(2/3).', ['2', '4', '8', '16'], 1,
    ['8^(1/3) = 2, then 2² = 4']),
  mcq('e3c1k1', 'f3-c1', 3, 'KBAT', 'If 3ˣ = 81, find x.', ['2', '3', '4', '5'], 2,
    ['81 = 3⁴', 'So 3ˣ = 3⁴ → x = 4']),

  // Chapter 2: Standard Form
  mcq('e3c2a1', 'f3-c2', 3, 'Asas', 'Write 45 000 in standard form.', ['4.5 × 10³', '4.5 × 10⁴', '45 × 10³', '0.45 × 10⁵'], 1,
    ['Move decimal 4 places left: 4.5 × 10⁴']),
  short('e3c2a2', 'f3-c2', 3, 'Asas', 'Write 0.000 32 in standard form.', '3.2x10^-4',
    ['Move decimal 4 places right: 3.2 × 10⁻⁴'], 'Write 3.2x10^-4'),
  mcq('e3c2b1', 'f3-c2', 3, 'Pertengahan', 'Round 0.004 567 to 2 significant figures.', ['0.0045', '0.0046', '0.004 56', '0.005'], 1,
    ['First two significant digits are 4 and 5; next digit 7 rounds 5 up to 6', '0.0046']),
  mcq('e3c2k1', 'f3-c2', 3, 'KBAT', 'Evaluate (3 × 10⁵) × (2 × 10⁻³).', ['6 × 10²', '6 × 10⁸', '5 × 10²', '6 × 10⁻¹⁵'], 0,
    ['Multiply coefficients: 3 × 2 = 6', 'Add indices: 10^(5 + (−3)) = 10²', 'Result = 6 × 10²']),

  // Chapter 3: Consumer Mathematics
  mcq('e3c3a1', 'f3-c3', 3, 'Asas', 'Find the simple interest on RM1 000 at 6% per annum for 3 years.', ['RM60', 'RM120', 'RM180', 'RM1 180'], 2,
    ['I = Prt = 1000 × 0.06 × 3 = RM180']),
  short('e3c3a2', 'f3-c3', 3, 'Asas', 'Find the amount after RM500 is invested at 8% simple interest for 2 years.', '580',
    ['I = 500 × 0.08 × 2 = RM80', 'Amount = 500 + 80 = RM580']),
  mcq('e3c3b1', 'f3-c3', 3, 'Pertengahan', 'Find the compound amount of RM1 000 at 10% per annum for 2 years.', ['RM1 100', 'RM1 200', 'RM1 210', 'RM1 220'], 2,
    ['A = 1000(1.10)² = 1000 × 1.21 = RM1 210']),
  mcq('e3c3k1', 'f3-c3', 3, 'KBAT', 'A shop buys 200 shares at RM2.50 each and pays RM25 brokerage. If it sells all at RM3.00 each with RM25 brokerage, find the profit.', ['RM50', 'RM75', 'RM100', 'RM125'], 0,
    ['Buy cost = 200 × 2.50 + 25 = RM525', 'Sale proceeds = 200 × 3.00 − 25 = RM575', 'Profit = 575 − 525 = RM50']),

  // Chapter 4: Scale Drawings
  mcq('e3c4a1', 'f3-c4', 3, 'Asas', 'A map has scale 1 : 100. A road is 5 cm on the map. Find its actual length in metres.', ['5 m', '50 m', '500 m', '5 000 m'], 0,
    ['Actual = 5 × 100 = 500 cm', 'Convert to metres: 500 ÷ 100 = 5 m']),
  short('e3c4a2', 'f3-c4', 3, 'Asas', 'A scale drawing uses 1 cm : 4 m. Find the drawing length of an 18 m wall.', '4.5',
    ['18 m ÷ 4 m per cm = 4.5 cm']),
  mcq('e3c4b1', 'f3-c4', 3, 'Pertengahan', 'A map scale is 1 : 20 000. Two points are 6 cm apart. Find the actual distance in km.', ['0.12 km', '1.2 km', '12 km', '120 km'], 1,
    ['6 × 20 000 = 120 000 cm = 1 200 m = 1.2 km']),
  mcq('e3c4k1', 'f3-c4', 3, 'KBAT', 'A rectangular garden 12 m × 8 m is drawn to scale 1 : 200. Find its area on the drawing in cm².', ['12 cm²', '24 cm²', '48 cm²', '96 cm²'], 1,
    ['Drawing dimensions: 12 m = 1200 cm → 6 cm; 8 m = 800 cm → 4 cm', 'Area on drawing = 6 × 4 = 24 cm²']),

  // Chapter 5: Trigonometric Ratios
  mcq('e3c5a1', 'f3-c5', 3, 'Asas', 'In a right triangle, sin θ = 3/5. Which ratio is opposite/hypotenuse?', ['3/5', '4/5', '3/4', '5/3'], 0,
    ['By SOH: sin θ = Opposite/Hypotenuse = 3/5']),
  short('e3c5a2', 'f3-c5', 3, 'Asas', 'If tan θ = 5/12, write the ratio of opposite to adjacent.', '5/12',
    ['By TOA: tan θ = Opposite/Adjacent = 5/12']),
  mcq('e3c5b1', 'f3-c5', 3, 'Pertengahan', 'A ladder of length 10 m leans against a wall at 60° to the ground. How high up the wall does it reach?', ['5 m', '8.66 m', '10 m', '17.32 m'], 1,
    ['Height = 10 × sin 60° ≈ 10 × 0.8660 = 8.66 m']),
  mcq('e3c5k1', 'f3-c5', 3, 'KBAT', 'In a right triangle, the hypotenuse is 13 cm and one leg is 5 cm. Find tan θ where θ is opposite the 5 cm side.', ['5/13', '12/13', '5/12', '12/5'], 2,
    ['Other leg = √(13² − 5²) = √144 = 12 cm', 'Opposite θ = 5, adjacent = 12 → tan θ = 5/12']),

  // Chapter 6: Angles and Tangents of Circles
  mcq('e3c6a1', 'f3-c6', 3, 'Asas', 'An angle at the circumference subtended by an arc is 35°. Find the angle at the centre on the same arc.', ['35°', '55°', '70°', '140°'], 2,
    ['Angle at centre = 2 × angle at circumference = 2 × 35° = 70°']),
  short('e3c6a2', 'f3-c6', 3, 'Asas', 'Find the angle in a semicircle.', '90',
    ['An angle subtended by a diameter at the circumference is 90°']),
  mcq('e3c6b1', 'f3-c6', 3, 'Pertengahan', 'One angle of a cyclic quadrilateral is 108°. Find the opposite angle.', ['72°', '108°', '162°', '252°'], 0,
    ['Opposite angles of a cyclic quadrilateral sum to 180°', '180° − 108° = 72°']),
  mcq('e3c6k1', 'f3-c6', 3, 'KBAT', 'Two tangents are drawn from an external point P to a circle with centre O touching at A and B. If ∠APB = 70°, find ∠AOB.', ['70°', '90°', '110°', '140°'], 2,
    ['OA ⊥ PA and OB ⊥ PB → ∠OAP = ∠OBP = 90°', 'Angles in quadrilateral OAPB sum to 360°', '∠AOB = 360° − 90° − 90° − 70° = 110°']),

  // Chapter 7: Plans and Elevations
  mcq('e3c7a1', 'f3-c7', 3, 'Asas', 'Which view of a solid is seen from directly above?', ['Front elevation', 'Side elevation', 'Plan', 'Net'], 2,
    ['The plan is the orthogonal projection viewed from above']),
  short('e3c7a2', 'f3-c7', 3, 'Asas', 'How many unit cubes are needed to make a 3 × 2 × 2 rectangular solid?', '12',
    ['Volume in unit cubes = 3 × 2 × 2 = 12']),
  mcq('e3c7b1', 'f3-c7', 3, 'Pertengahan', 'A solid has a plan of 4 squares in a row and a front elevation 4 wide × 3 high. What is the minimum number of cubes?', ['6', '7', '8', '12'], 0,
    ['4 columns (each 1 cube deep); at least one column must be 3 high', 'Minimum = 1 + 1 + 1 + 3 = 6 cubes']),
  mcq('e3c7k1', 'f3-c7', 3, 'KBAT', 'In orthogonal projection, hidden edges are drawn using which type of line?', ['Solid thick line', 'Dashed line', 'Dotted arc', 'Double line'], 1,
    ['Hidden (not visible from that direction) edges are shown as dashed lines']),

  // Chapter 8: Loci in Two Dimensions
  mcq('e3c8a1', 'f3-c8', 3, 'Asas', 'What is the locus of points 4 cm from a fixed point P?', ['A straight line', 'A circle centre P radius 4 cm', 'Two parallel lines', 'A square'], 1,
    ['All points a fixed distance r from P form a circle centred at P']),
  short('e3c8a2', 'f3-c8', 3, 'Asas', 'What is the locus of points equidistant from two points A and B?', 'perpendicular bisector',
    ['The perpendicular bisector of AB'], 'Write: perpendicular bisector of AB'),
  mcq('e3c8b1', 'f3-c8', 3, 'Pertengahan', 'What is the locus of points 3 cm from a straight line?', ['One line parallel to it', 'Two lines parallel to it, 3 cm each side', 'A circle', 'Angle bisectors'], 1,
    ['Points 3 cm from the line occur on both sides → two parallel lines']),
  mcq('e3c8k1', 'f3-c8', 3, 'KBAT', 'The locus of points equidistant from two intersecting straight lines is:', ['A single angle bisector', 'Two angle bisectors', 'A circle', 'A perpendicular bisector'], 1,
    ['Internal and external angle bisectors are both equidistant from the two lines']),

  // Chapter 9: Straight Lines
  mcq('e3c9a1', 'f3-c9', 3, 'Asas', 'Find the gradient of y = 4x − 3.', ['−3', '3', '4', '−4'], 2,
    ['In y = mx + c, m = 4']),
  short('e3c9a2', 'f3-c9', 3, 'Asas', 'State the y-intercept of y = 2x + 9.', '9',
    ['c = 9, so the line crosses the y-axis at (0, 9)']),
  mcq('e3c9b1', 'f3-c9', 3, 'Pertengahan', 'Find the equation of the line with gradient −2 through (1, 5).', ['y = −2x + 3', 'y = −2x + 7', 'y = 2x + 3', 'y = −2x − 3'], 1,
    ['y − 5 = −2(x − 1) → y = −2x + 2 + 5 = −2x + 7']),
  mcq('e3c9k1', 'f3-c9', 3, 'KBAT', 'Find the point of intersection of y = 2x + 1 and y = −x + 7.', ['(2, 5)', '(3, 7)', '(2, 3)', '(4, 9)'], 0,
    ['Equate: 2x + 1 = −x + 7 → 3x = 6 → x = 2', 'y = 2(2) + 1 = 5 → (2, 5)']),
];
