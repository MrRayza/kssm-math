import { FORM1 } from './form1';
import { FORM2 } from './form2';
import { FORM3 } from './form3';
import { FORM4 } from './form4';
import { FORM5 } from './form5';
import type { Chapter } from './types';

export type { Chapter, Formula, WorkedExample, Term, Exercise, ExerciseLevel } from './types';

export const SYLLABUS: Chapter[] = [...FORM1, ...FORM2, ...FORM3, ...FORM4, ...FORM5];

export interface FormInfo {
  form: number;
  label: string;
  stage: string;
  chapters: number;
  focus: string;
  exam: string;
}

export const FORM_INFO: FormInfo[] = [
  { form: 1, label: 'Form 1', stage: 'Lower Secondary', chapters: 13, focus: 'Number foundations, algebra, basic geometry, sets & data', exam: 'UASA / School assessment' },
  { form: 2, label: 'Form 2', stage: 'Lower Secondary', chapters: 13, focus: 'Factorisation, formulae, polygons, circles, coordinates & graphs', exam: 'UASA / School assessment' },
  { form: 3, label: 'Form 3', stage: 'Lower Secondary', chapters: 9, focus: 'Indices, standard form, consumer math, trigonometry & straight lines', exam: 'MPTg3 / School assessment' },
  { form: 4, label: 'Form 4', stage: 'Upper Secondary', chapters: 10, focus: 'Quadratics, number bases, logic, sets, graphs, statistics & probability', exam: 'SPM 1449 foundation' },
  { form: 5, label: 'Form 5', stage: 'Upper Secondary', chapters: 8, focus: 'Variation, matrices, consumer math, transformations & modelling', exam: 'SPM 1449 exam focus' },
];

export const getFormInfo = (form: number) => FORM_INFO.find((f) => f.form === form) ?? FORM_INFO[0];
export const getChapters = (form: number) => SYLLABUS.filter((c) => c.form === form);
export const getChapter = (id: string) => SYLLABUS.find((c) => c.id === id);
