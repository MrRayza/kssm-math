import type { ExerciseLevel } from '../data/types';

const KEY = 'kssm-math-progress-v1';

export interface Attempt {
  form: number;
  chapterId?: string;
  level?: ExerciseLevel;
  score: number;
  total: number;
  date: string;
}

export interface Progress {
  xp: number;
  completedChapters: string[];
  solvedExercises: string[];
  missedExercises: string[];
  attempts: Attempt[];
  drafts: Record<string, string>;
  activeDays: string[];
}

export const emptyProgress = (): Progress => ({
  xp: 0,
  completedChapters: [],
  solvedExercises: [],
  missedExercises: [],
  attempts: [],
  drafts: {},
  activeDays: [],
});

export const todayKey = (): string => new Date().toISOString().slice(0, 10);

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return { ...emptyProgress(), ...parsed };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Storage may be unavailable; continue without persistence.
  }
}

export function withActiveDay(progress: Progress): Progress {
  const day = todayKey();
  return progress.activeDays.includes(day)
    ? progress
    : { ...progress, activeDays: [...progress.activeDays, day] };
}

export function recordAnswer(
  progress: Progress,
  exerciseId: string,
  correct: boolean,
): Progress {
  const gained = correct && !progress.solvedExercises.includes(exerciseId) ? 5 : 0;
  const missed = correct
    ? progress.missedExercises.filter((id) => id !== exerciseId)
    : Array.from(new Set([...progress.missedExercises, exerciseId]));
  return withActiveDay({
    ...progress,
    xp: progress.xp + gained,
    solvedExercises: correct
      ? Array.from(new Set([...progress.solvedExercises, exerciseId]))
      : progress.solvedExercises,
    missedExercises: missed,
  });
}

export function recordAttempt(progress: Progress, attempt: Attempt): Progress {
  const bonus = attempt.total > 0 && attempt.score === attempt.total ? 10 : 0;
  return withActiveDay({
    ...progress,
    xp: progress.xp + bonus,
    attempts: [attempt, ...progress.attempts].slice(0, 60),
  });
}

export function toggleChapterComplete(progress: Progress, chapterId: string): Progress {
  const done = progress.completedChapters.includes(chapterId);
  return withActiveDay({
    ...progress,
    completedChapters: done
      ? progress.completedChapters.filter((id) => id !== chapterId)
      : [...progress.completedChapters, chapterId],
    xp: Math.max(0, progress.xp + (done ? -10 : 10)),
  });
}

export function saveDraft(progress: Progress, exerciseId: string, text: string): Progress {
  return withActiveDay({ ...progress, drafts: { ...progress.drafts, [exerciseId]: text } });
}

export function resetProgress(): Progress {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
  return emptyProgress();
}

export function streakCount(activeDays: string[]): number {
  const set = new Set(activeDays);
  if (set.size === 0) return 0;
  const cursor = new Date();
  if (!set.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (set.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
