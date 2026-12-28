import type { Exercise, ExerciseLevel } from './types';

export const mcq = (
  id: string,
  chapterId: string,
  form: number,
  level: ExerciseLevel,
  question: string,
  options: string[],
  answerIndex: number,
  solution: string[],
  hint?: string,
): Exercise => ({ id, chapterId, form, level, question, options, answerIndex, solution, hint });

export const short = (
  id: string,
  chapterId: string,
  form: number,
  level: ExerciseLevel,
  question: string,
  answer: string,
  solution: string[],
  hint?: string,
): Exercise => ({ id, chapterId, form, level, question, answer, solution, hint });
