import { EXERCISES1 } from './exercises1';
import { EXERCISES2 } from './exercises2';
import { EXERCISES3 } from './exercises3';
import { EXERCISES4 } from './exercises4';
import { EXERCISES5 } from './exercises5';
import type { Exercise, ExerciseLevel } from './types';

export const ALL_EXERCISES: Exercise[] = [
  ...EXERCISES1,
  ...EXERCISES2,
  ...EXERCISES3,
  ...EXERCISES4,
  ...EXERCISES5,
];

export const LEVELS: ExerciseLevel[] = ['Asas', 'Pertengahan', 'KBAT'];

export const getExercises = (chapterId?: string, level?: ExerciseLevel, form?: number): Exercise[] =>
  ALL_EXERCISES.filter(
    (e) =>
      (chapterId === undefined || e.chapterId === chapterId) &&
      (level === undefined || e.level === level) &&
      (form === undefined || e.form === form),
  );

export const correctAnswerText = (e: Exercise): string =>
  e.options && e.answerIndex !== undefined ? e.options[e.answerIndex] : (e.answer ?? '');
