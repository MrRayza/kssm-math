import { mcq, short } from './exerciseHelpers';

export const EXERCISES4 = [
  // Chapter 1: Quadratic Functions and Equations
  mcq('e4c1a1', 'f4-c1', 4, 'Asas', 'Solve x² − 9 = 0.', ['x = 3 only', 'x = −3 only', 'x = 3 or x = −3', 'x = 9 or x = −9'], 2,
    ['(x − 3)(x + 3) = 0', 'x = 3 or x = −3']),
  short('e4c1a2', 'f4-c1', 4, 'Asas', 'Solve x² − 5x + 6 = 0.', '2,3',
    ['(x − 2)(x − 3) = 0', 'x = 2 or x = 3'], 'Write 2,3'),
  mcq('e4c1b1', 'f4-c1', 4, 'Pertengahan', 'Find the axis of symmetry of y = x² − 4x + 7.', ['x = −2', 'x = 2', 'x = 4', 'x = 7'], 1,
    ['x = −b/(2a) = −(−4)/(2 × 1) = 2']),
  mcq('e4c1k1', 'f4-c1', 4, 'KBAT', 'For what range of k does kx² − 4x + 2 = 0 have two distinct real roots?', ['k < 2', 'k > 2', 'k < 2 and k ≠ 0', 'k ≤ 2'], 2,
    ['D = b² − 4ac = 16 − 8k > 0 → k < 2', 'Also k ≠ 0, otherwise the equation is not quadratic', 'So k < 2 and k ≠ 0']),

  // Chapter 2: Number Bases
  mcq('e4c2a1', 'f4-c2', 4, 'Asas', 'Convert 1011₂ to base 10.', ['9', '10', '11', '13'], 2,
    ['1011₂ = 8 + 0 + 2 + 1 = 11₁₀']),
  short('e4c2a2', 'f4-c2', 4, 'Asas', 'Convert 23₁₀ to base 5.', '43',
    ['23 ÷ 5 = 4 rem 3; 4 ÷ 5 = 0 rem 4', 'Read upwards: 43₅']),
  mcq('e4c2b1', 'f4-c2', 4, 'Pertengahan', 'Evaluate 1101₂ + 1011₂.', ['10000₂', '10100₂', '11000₂', '11110₂'], 2,
    ['1101₂ = 13, 1011₂ = 11', '13 + 11 = 24₁₀ = 16 + 8 = 11000₂']),
  mcq('e4c2k1', 'f4-c2', 4, 'KBAT', 'Which digit makes 2_3₅ a valid number in base 5?', ['5', '4', '6', '7'], 1,
    ['In base 5 only digits 0–4 are allowed', 'So the missing digit must be 4']),

  // Chapter 3: Logical Reasoning
  mcq('e4c3a1', 'f4-c3', 4, 'Asas', 'Which of the following is a statement?', ['Close the door.', 'Is it raining?', 'Penang is in Malaysia.', 'x + 2'], 2,
    ['\"Penang is in Malaysia\" is a sentence that is definitely true → a statement']),
  short('e4c3a2', 'f4-c3', 4, 'Asas', 'Write the negation of \"9 is an odd number\".', '9 is not an odd number',
    ['Negation reverses the truth value: \"9 is not an odd number\" (false)']),
  mcq('e4c3b1', 'f4-c3', 4, 'Pertengahan', 'Given p: 3 + 4 = 7 (true), q: 5 > 8 (false), find the truth value of p ∨ q.', ['True', 'False', 'Cannot be determined', 'Both true and false'], 0,
    ['Disjunction p ∨ q is true when at least one is true', 'p is true → p ∨ q is true']),
  mcq('e4c3k1', 'f4-c3', 4, 'KBAT', 'The contrapositive of \"If it rains, then the ground is wet\" is:', ['If the ground is wet, then it rains', 'If it does not rain, then the ground is not wet', 'If the ground is not wet, then it does not rain', 'If the ground is wet, then it does not rain'], 2,
    ['p ⇒ q has contrapositive ∼q ⇒ ∼p', 'So: \"If the ground is not wet, then it does not rain\"']),

  // Chapter 4: Operations on Sets
  mcq('e4c4a1', 'f4-c4', 4, 'Asas', 'Given A = {1, 2, 3} and B = {3, 4}, find A ∩ B.', ['{1, 2}', '{3}', '{1, 2, 3, 4}', '∅'], 1,
    ['Intersection contains elements common to both sets: {3}']),
  short('e4c4a2', 'f4-c4', 4, 'Asas', 'Given A = {1, 2} and B = {2, 3}, list A ∪ B.', '{1,2,3}',
    ['Union contains all elements in either set: {1, 2, 3}']),
  mcq('e4c4b1', 'f4-c4', 4, 'Pertengahan', 'If n(A) = 18, n(B) = 14 and n(A ∩ B) = 6, find n(A ∪ B).', ['24', '26', '32', '38'], 1,
    ['n(A ∪ B) = 18 + 14 − 6 = 26']),
  mcq('e4c4k1', 'f4-c4', 4, 'KBAT', 'In a class of 45, 28 study Physics, 25 study Chemistry and 20 study both. How many study neither?', ['8', '12', '15', '33'], 1,
    ['n(P ∪ C) = 28 + 25 − 20 = 33', 'Neither = 45 − 33 = 12']),

  // Chapter 5: Network in Graph Theory
  mcq('e4c5a1', 'f4-c5', 4, 'Asas', 'A graph has 5 edges. What is the sum of all vertex degrees?', ['5', '8', '10', '15'], 2,
    ['Handshaking lemma: Σ deg = 2 × edges = 2 × 5 = 10']),
  short('e4c5a2', 'f4-c5', 4, 'Asas', 'How many edges does a tree with 6 vertices have?', '5',
    ['A tree with n vertices has n − 1 edges = 5']),
  mcq('e4c5b1', 'f4-c5', 4, 'Pertengahan', 'Four vertices have degrees 2, 3, 3 and 4. How many edges are in the graph?', ['4', '5', '6', '12'], 2,
    ['Sum = 2 + 3 + 3 + 4 = 12', 'Edges = 12 ÷ 2 = 6']),
  mcq('e4c5k1', 'f4-c5', 4, 'KBAT', 'A connected graph has exactly two vertices of odd degree. Which statement is true?', ['It has an Euler circuit only', 'It has an Euler trail but no Euler circuit', 'It has neither', 'Every vertex has even degree'], 1,
    ['Exactly 0 or 2 odd vertices → Euler trail exists', 'Since there are 2 odd vertices, no Euler circuit']),

  // Chapter 6: Linear Inequalities in Two Variables
  mcq('e4c6a1', 'f4-c6', 4, 'Asas', 'Which boundary line is drawn dashed?', ['x + y ≤ 3', 'y ≥ 2x', 'y > x + 1', '2x − y ≤ 4'], 2,
    ['Strict inequalities < and > use a dashed boundary line']),
  short('e4c6a2', 'f4-c6', 4, 'Asas', 'Test whether (0, 0) satisfies y < x + 2.', 'yes',
    ['0 < 0 + 2 → 0 < 2 is true', 'So (0, 0) satisfies the inequality'], 'Write yes or no'),
  mcq('e4c6b1', 'f4-c6', 4, 'Pertengahan', 'Rearrange 2x + y ≤ 6 for y.', ['y ≤ 6 − 2x', 'y ≥ 6 − 2x', 'y ≤ 2x − 6', 'y ≥ 2x + 6'], 0,
    ['Subtract 2x from both sides (no sign change): y ≤ 6 − 2x']),
  mcq('e4c6k1', 'f4-c6', 4, 'KBAT', 'Which point satisfies both x + y ≤ 5 and y ≥ x?', ['(4, 1)', '(1, 4)', '(3, 1)', '(0, −1)'], 1,
    ['(1, 4): 1 + 4 = 5 ≤ 5 ✓ and 4 ≥ 1 ✓', 'Other options fail at least one condition']),

  // Chapter 7: Graphs of Motion
  mcq('e4c7a1', 'f4-c7', 4, 'Asas', 'On a distance–time graph, a horizontal line means the object is:', ['Moving at constant speed', 'Stationary', 'Accelerating', 'Returning'], 1,
    ['Distance stays constant as time passes → stationary']),
  short('e4c7a2', 'f4-c7', 4, 'Asas', 'A cyclist travels 60 km in 3 hours. Find the gradient of the distance–time graph.', '20',
    ['Gradient = speed = 60 ÷ 3 = 20 km/h']),
  mcq('e4c7b1', 'f4-c7', 4, 'Pertengahan', 'A speed–time graph shows 10 m/s for 6 s followed by a steady decrease to 0 in 4 s. Find the total distance.', ['40 m', '60 m', '80 m', '100 m'], 2,
    ['Rectangle = 10 × 6 = 60 m', 'Triangle = ½ × 4 × 10 = 20 m', 'Total = 60 + 20 = 80 m']),
  mcq('e4c7k1', 'f4-c7', 4, 'KBAT', 'A car travels 30 km in 1 hour, stops 30 minutes, then travels 20 km in 1 hour. Find its average speed.', ['20 km/h', '25 km/h', '30 km/h', '50 km/h'], 0,
    ['Total distance = 30 + 20 = 50 km', 'Total time = 1 + 0.5 + 1 = 2.5 h (include the stop)', 'Average speed = 50 ÷ 2.5 = 20 km/h']),

  // Chapter 8: Measures of Dispersion for Ungrouped Data
  mcq('e4c8a1', 'f4-c8', 4, 'Asas', 'Find the range of 3, 8, 5, 12, 7.', ['5', '7', '9', '12'], 2,
    ['Range = max − min = 12 − 3 = 9']),
  short('e4c8a2', 'f4-c8', 4, 'Asas', 'Find the mean of 4, 6, 8, 10, 12.', '8',
    ['Mean = (4 + 6 + 8 + 10 + 12)/5 = 40/5 = 8']),
  mcq('e4c8b1', 'f4-c8', 4, 'Pertengahan', 'Find the variance of 2, 4, 6, 8, 10.', ['4', '6', '8', '10'], 2,
    ['Mean = 6', 'Σ(x − x̄)² = 16 + 4 + 0 + 4 + 16 = 40', 'Variance = 40/5 = 8']),
  mcq('e4c8k1', 'f4-c8', 4, 'KBAT', 'Set A has standard deviation 3 and Set B has standard deviation 7. Which is more consistent?', ['Set A', 'Set B', 'Both equally consistent', 'Cannot tell'], 0,
    ['A smaller standard deviation means values are closer to the mean', 'So Set A (σ = 3) is more consistent']),

  // Chapter 9: Probability of Combined Events
  mcq('e4c9a1', 'f4-c9', 4, 'Asas', 'Two fair coins are tossed. Find P(both heads).', ['1/4', '1/3', '1/2', '3/4'], 0,
    ['S = {HH, HT, TH, TT}; only HH is favourable', 'P = 1/4']),
  short('e4c9a2', 'f4-c9', 4, 'Asas', 'If P(A) = 0.4 and P(B) = 0.3 with A, B mutually exclusive, find P(A ∪ B).', '0.7',
    ['Mutually exclusive: P(A ∪ B) = P(A) + P(B) = 0.4 + 0.3 = 0.7']),
  mcq('e4c9b1', 'f4-c9', 4, 'Pertengahan', 'A bag has 4 red and 6 blue balls. Two are drawn WITHOUT replacement. Find P(both red).', ['2/15', '4/25', '3/10', '1/5'], 0,
    ['P(first red) = 4/10; P(second red) = 3/9', 'P = (4/10)(3/9) = 12/90 = 2/15']),
  mcq('e4c9k1', 'f4-c9', 4, 'KBAT', 'If P(A) = 0.6, P(B) = 0.5 and P(A ∩ B) = 0.3, are A and B independent?', ['Yes', 'No', 'Only if mutually exclusive', 'Cannot be determined'], 0,
    ['P(A) × P(B) = 0.6 × 0.5 = 0.3 = P(A ∩ B)', 'Since they are equal, A and B are independent']),

  // Chapter 10: Consumer Mathematics: Financial Management
  mcq('e4c10a1', 'f4-c10', 4, 'Asas', 'A laptop costs RM2 400. A 15% discount is given. Find the sale price.', ['RM360', 'RM2 040', 'RM2 100', 'RM2 760'], 1,
    ['Discount = 15% × 2400 = RM360', 'Sale price = 2400 − 360 = RM2 040']),
  short('e4c10a2', 'f4-c10', 4, 'Asas', 'A loan of RM3 000 is paid back in 12 monthly instalments of RM270. Find the total interest.', '240',
    ['Total paid = 12 × 270 = RM3 240', 'Interest = 3240 − 3000 = RM240']),
  mcq('e4c10b1', 'f4-c10', 4, 'Pertengahan', 'A salary is RM3 200 with expenses RM2 450. What fraction of the salary is saved?', ['3/32', '15/64', '1/4', '15/32'], 1,
    ['Savings = 3200 − 2450 = RM750', 'Fraction = 750/3200 = 15/64']),
  mcq('e4c10k1', 'f4-c10', 4, 'KBAT', 'Plan A: RM1 000 at 6% simple interest for 3 years. Plan B: RM1 000 at 5% compound interest for 3 years. Which gives a larger amount?', ['Plan A (RM1 180)', 'Plan B (RM1 157.63)', 'Both equal', 'Plan A (RM1 150)'], 0,
    ['Plan A = 1000 + 1000(0.06)(3) = RM1 180', 'Plan B = 1000(1.05)³ = RM1 157.63', 'Plan A is larger']),
];
