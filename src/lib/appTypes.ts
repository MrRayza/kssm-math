import type { Progress } from './storage';

export type Tab = 'home' | 'textbook' | 'exercises' | 'formulas' | 'progress';

export interface ScreenProps {
  form: number;
  setForm: (form: number) => void;
  progress: Progress;
  update: (fn: (p: Progress) => Progress) => void;
  go: (tab: Tab) => void;
  textbookChapter?: string;
  setTextbookChapter: (id: string | undefined) => void;
  exerciseChapter?: string;
  setExerciseChapter: (id: string | undefined) => void;
}
