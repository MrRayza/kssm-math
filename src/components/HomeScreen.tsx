import { getChapters, SYLLABUS } from '../data/syllabus';
import { getExercises } from '../data/exercises';
import { FORM_TEXT, formLabel, useI18n } from '../lib/i18n';
import { streakCount } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';
import { FormPicker } from './Pickers';

export function HomeScreen({ form, setForm, progress, go, setTextbookChapter, setExerciseChapter }: ScreenProps) {
  const { lang, t } = useI18n();
  const formText = FORM_TEXT[lang][form];
  const chapters = getChapters(form);
  const formExercises = getExercises(undefined, undefined, form);
  const completedHere = chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
  const solvedHere = progress.solvedExercises.filter((id) => id.startsWith(`e${form}c`)).length;
  const nextChapter = chapters.find((c) => !progress.completedChapters.includes(c.id)) ?? chapters[0];

  const openTextbook = (id?: string) => {
    setTextbookChapter(id);
    go('textbook');
  };
  const openExercises = (id?: string) => {
    setExerciseChapter(id);
    go('exercises');
  };

  return (
    <div className="screen">
      <div className="section-label" style={{ marginTop: 0 }}>{t('chooseForm')}</div>
      <FormPicker form={form} setForm={setForm} progress={progress} />

      <div className="hero">
        <div className="hero-top">
          <span className="pill-area">KSSM · {formLabel(form, lang)}</span>
          <span className="pill-gold" style={{ background: 'rgba(242,183,5,.22)', color: '#ffe082' }}>{formText.stage}</span>
        </div>
        <h2>{lang === 'bm' ? `Matematik ${formLabel(form, lang)}` : `KSSM Mathematics ${formLabel(form, lang)}`}</h2>
        <p>{formText.focus}. {t('heroSubtitle')}</p>
        <div className="hero-meta">{t('heroMeta', { chapters: chapters.length, questions: formExercises.length, exam: formText.exam })}</div>
      </div>

      <div className="stats-grid">
        <div className="stat">
          <div className="val">{progress.xp}</div>
          <div className="lbl">{t('statXp')}</div>
        </div>
        <div className="stat">
          <div className="val">{completedHere}/{chapters.length}</div>
          <div className="lbl">{t('statChapters', { form })}</div>
        </div>
        <div className="stat">
          <div className="val">{streakCount(progress.activeDays)}</div>
          <div className="lbl">{t('statStreak')}</div>
        </div>
      </div>

      <div className="section-label">{t('quickAccess')}</div>
      <div className="quick-grid">
        <button className="quick-btn q-book" onClick={() => openTextbook(nextChapter?.id)}>
          <span className="qi"><Icon name="book" size={18} /></span>
          <span>{t('quickTextbook')}<small>{t('quickTextbookSub', { done: completedHere, total: chapters.length })}</small></span>
        </button>
        <button className="quick-btn q-exercise" onClick={() => openExercises(nextChapter?.id)}>
          <span className="qi"><Icon name="pen" size={18} /></span>
          <span>{t('quickExercises')}<small>{t('quickExercisesSub', { count: solvedHere })}</small></span>
        </button>
        <button className="quick-btn q-formula" onClick={() => go('formulas')}>
          <span className="qi"><Icon name="formula" size={18} /></span>
          <span>{t('quickFormulas')}<small>{t('quickFormulasSub', { count: SYLLABUS.reduce((s, c) => s + c.formulas.length, 0) })}</small></span>
        </button>
        <button className="quick-btn q-progress" onClick={() => go('progress')}>
          <span className="qi"><Icon name="chart" size={18} /></span>
          <span>{t('quickProgress')}<small>{t('quickProgressSub')}</small></span>
        </button>
      </div>

      {nextChapter && (
        <>
          <div className="section-label">{t('continue')}</div>
          <div className="card">
            <span className="pill-area">{t('chapterLabel', { n: nextChapter.chapter, form })}</span>
            <h3 style={{ margin: '9px 0 3px', fontSize: 16 }}>{lang === 'bm' ? nextChapter.bm : nextChapter.title}</h3>
            <p className="unit-meta" style={{ marginBottom: 12 }}>{lang === 'bm' ? nextChapter.bm : nextChapter.title}</p>
            <div className="roadmap">
              {chapters.map((c) => (
                <div
                  key={c.id}
                  className={`road-step ${progress.completedChapters.includes(c.id) ? 'done' : c.id === nextChapter.id ? 'current' : ''}`}
                  title={`${c.chapter}. ${lang === 'bm' ? c.bm : c.title}`}
                >
                  {c.chapter}
                  <small>{progress.completedChapters.includes(c.id) ? '✓' : ''}</small>
                </div>
              ))}
            </div>
            <div className="btn-row" style={{ marginTop: 13 }}>
              <button className="btn btn-sm" onClick={() => openTextbook(nextChapter.id)}>{t('openText')}</button>
              <button className="btn btn-red btn-sm" onClick={() => openExercises(nextChapter.id)}>{t('doExercises')}</button>
            </div>
          </div>
        </>
      )}

      <div className="card card-tight" style={{ marginTop: 14 }}>
        <p className="note-small" style={{ margin: 0 }}>
          <strong>{t('disclaimerLabel')}</strong> {t('disclaimer')}
        </p>
      </div>
    </div>
  );
}
