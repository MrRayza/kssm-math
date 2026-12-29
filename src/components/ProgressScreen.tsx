import { useState } from 'react';
import { FORM_INFO, getChapters, SYLLABUS } from '../data/syllabus';
import { ALL_EXERCISES } from '../data/exercises';
import { formLabel, levelName, useI18n } from '../lib/i18n';
import { resetProgress, streakCount } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';

export function ProgressScreen({ progress, update, go, setExerciseChapter }: ScreenProps) {
  const { lang, t } = useI18n();
  const [confirmReset, setConfirmReset] = useState(false);
  const totalChapters = SYLLABUS.length;
  const doneChapters = progress.completedChapters.length;
  const totalExercises = ALL_EXERCISES.length;

  return (
    <div className="screen">
      <h1>{t('progressTitle')}</h1>
      <p className="subtitle">{t('progressSubtitle')}</p>

      <div className="stats-grid">
        <div className="stat">
          <div className="val">{progress.xp}</div>
          <div className="lbl">{t('statTotalXp')}</div>
        </div>
        <div className="stat">
          <div className="val">{doneChapters}/{totalChapters}</div>
          <div className="lbl">{t('statChaptersDone')}</div>
        </div>
        <div className="stat">
          <div className="val">{progress.solvedExercises.length}/{totalExercises}</div>
          <div className="lbl">{t('statQuestionsCorrect')}</div>
        </div>
      </div>

      <div className="card card-tight" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span style={{ color: 'var(--red)' }}><Icon name="fire" size={20} filled /></span>
        <div>
          <strong style={{ fontSize: 14 }}>{t('streakDays', { count: streakCount(progress.activeDays) })}</strong>
          <div className="note-small">{t('activeDays', { count: progress.activeDays.length })}</div>
        </div>
      </div>

      <div className="section-label">{t('breakdown')}</div>
      {FORM_INFO.map((info) => {
        const chapters = getChapters(info.form);
        const done = chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
        const solved = progress.solvedExercises.filter((id) => id.startsWith(`e${info.form}c`)).length;
        const qs = ALL_EXERCISES.filter((e) => e.form === info.form).length;
        const pct = Math.round((done / chapters.length) * 100);
        return (
          <div className="card" key={info.form}>
            <div className="card-head" style={{ marginBottom: 4 }}>
              <strong style={{ fontSize: 14 }}>{formLabel(info.form, lang)}</strong>
              <span className="pill pill-good">{t('chaptersShort', { done, total: chapters.length })}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="note-small">{t('solvedSummary', { solved, total: qs, pct })}</div>
          </div>
        );
      })}

      <div className="section-label">{t('reviewSection')} ({progress.missedExercises.length})</div>
      {progress.missedExercises.length === 0 ? (
        <div className="card card-tight">
          <p className="note-small" style={{ margin: 0 }}>{t('noMissed')}</p>
        </div>
      ) : (
        <button className="btn btn-red btn-block" onClick={() => { setExerciseChapter(undefined); go('exercises'); }}>
          <Icon name="refresh" size={16} /> {t('openReview')}
        </button>
      )}

      {progress.attempts.length > 0 && (
        <>
          <div className="section-label">{t('recentAttempts')}</div>
          <div className="card">
            {progress.attempts.slice(0, 6).map((a, i) => (
              <div className="term-row" key={`${a.date}-${i}`}>
                <div>
                  <div className="term-en" style={{ fontSize: 12.5 }}>{t('formShort')} {a.form}{a.level ? ` · ${levelName(a.level, lang)}` : ''}</div>
                  <div className="note-small">{a.date}</div>
                </div>
                <span className="pill pill-good">{a.score}/{a.total}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="section-label">{t('settings')}</div>
      {!confirmReset ? (
        <button className="btn btn-outline btn-block" onClick={() => setConfirmReset(true)}>{t('resetProgress')}</button>
      ) : (
        <div className="card" style={{ borderColor: 'var(--bad)' }}>
          <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>{t('resetConfirm')}</p>
          <div className="btn-row">
            <button className="btn btn-ghost" onClick={() => setConfirmReset(false)}>{t('cancel')}</button>
            <button className="btn btn-red" onClick={() => { update(() => resetProgress()); setConfirmReset(false); }}>{t('yesDelete')}</button>
          </div>
        </div>
      )}

      <p className="note-small" style={{ marginTop: 16, textAlign: 'center' }}>
        {t('footerNote')}
      </p>
    </div>
  );
}
