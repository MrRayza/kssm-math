export interface Formula {
  name: string;
  expr: string;
  note?: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface Term {
  en: string;
  bm: string;
}

export interface Chapter {
  id: string;
  form: number;
  chapter: number;
  title: string;
  bm: string;
  area: string;
  objectives: string[];
  concept: string[];
  formulas: Formula[];
  examples: WorkedExample[];
  tips: string[];
  terms: Term[];
}

export type ExerciseLevel = 'Asas' | 'Pertengahan' | 'KBAT';

export interface Exercise {
  id: string;
  chapterId: string;
  form: number;
  level: ExerciseLevel;
  question: string;
  options?: string[];
  answerIndex?: number;
  answer?: string;
  hint?: string;
  solution: string[];
}
