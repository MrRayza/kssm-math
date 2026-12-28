import type { Exercise } from '../data/types';

/** Normalise a typed short answer so harmless formatting differences are accepted. */
export function normaliseAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/−|–|—/g, '-')
    .replace(/×/g, 'x')
    .replace(/÷/g, '/')
    .replace(/π/g, 'pi')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/°/g, '')
    .replace(/\s+/g, '')
    .replace(/[.,;!?]/g, '')
    .replace(/^(answer|ans|jawapan)\s*[:=]?/g, '')
    .replace(/cm²|cm2|m²|m2|cm³|cm3|rm/g, '')
    .replace(/=+$/g, '');
}

export function isCorrect(exercise: Exercise, input: string): boolean {
  if (exercise.options && exercise.answerIndex !== undefined) {
    const trimmed = input.trim().toUpperCase();
    const letter = String.fromCharCode(65 + exercise.answerIndex);
    const optionText = normaliseAnswer(exercise.options[exercise.answerIndex]);
    return trimmed === letter || normaliseAnswer(input) === optionText;
  }
  const expected = normaliseAnswer(exercise.answer ?? '');
  const given = normaliseAnswer(input);
  if (!given) return false;
  if (given === expected) return true;
  // For descriptive answers, accept concise equivalent phrasings.
  if (expected.length >= 12 && (given.includes(expected) || (given.length >= 10 && expected.includes(given)))) return true;
  // Accept equivalent decimal form for simple fractions such as 1/4 = 0.25
  const frac = expected.match(/^(-?\d+)\/(\d+)$/);
  if (frac) {
    const value = Number(frac[1]) / Number(frac[2]);
    if (Number.isFinite(value) && Math.abs(Number(given) - value) < 1e-9) return true;
  }
  return false;
}
