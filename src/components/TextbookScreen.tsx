import { getChapter, getChapters } from '../data/syllabus';
import { getExercises } from '../data/exercises';
import { areaName, exampleTitle, formLabel, formulaName, localizeText, noteText, useI18n } from '../lib/i18n';
import { toggleChapterComplete } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';
import { ChapterList, FormPicker } from './Pickers';

export function TextbookScreen({ form, setForm, progress, update, setTextbookChapter, textbookChapter, setExerciseChapter, go }: ScreenProps) {
  const { lang, t } = useI18n();
  const chapter = textbookChapter ? getChapter(textbookChapter) : undefined;
  const chapters = getChapters(form);

  if (chapter) {
    const done = progress.completedChapters.includes(chapter.id);
    const exercises = getExercises(chapter.id);
    return (
      <div className="screen">
        <div className="back-bar">
          <button className="back-btn" onClick={() => setTextbookChapter(undefined)} aria-label={t('backToChapters')}><Icon name="back" size={18} /></button>
          <h2>{t('textbookForm', { form: chapter.form })}</h2>
        </div>

        <div className="chapter-hero">
          <div className="eyebrow">{t('chapterEyebrow', { n: chapter.chapter, area: areaName(chapter.area, lang) })}</div>
          <h1>{lang === 'bm' ? chapter.bm : chapter.title}</h1>
          <p className="bm">{lang === 'bm' ? chapter.title : chapter.bm}</p>
          <span className="pill-area"><Icon name="target" size={12} /> {t('objectivesCount', { count: chapter.objectives.length })}</span>
        </div>

        <div className="btn-row" style={{ marginBottom: 14 }}>
          <button className={`btn btn-sm ${done ? 'btn-teal' : ''}`} onClick={() => update((p) => toggleChapterComplete(p, chapter.id))}>
            <Icon name="check" size={15} /> {done ? t('done') : t('markDone')}
          </button>
          <button
            className="btn btn-red btn-sm"
            onClick={() => { setExerciseChapter(chapter.id); go('exercises'); }}
          >
            <Icon name="pen" size={15} /> {t('exercisesCount', { count: exercises.length })}
          </button>
        </div>

        <div className="note-block">
          <h3>{t('learningStandards')}</h3>
          <ul className="bullets">
            {chapter.objectives.map((o) => <li key={o}>{localizeText(o, lang)}</li>)}
          </ul>
        </div>

        <div className="section-label">{t('keyConcepts')}</div>
        <div className="card">
          <ul className="bullets" style={{ marginBottom: 0 }}>
            {chapter.concept.map((c) => <li key={c}>{localizeText(c, lang)}</li>)}
          </ul>
        </div>

        <div className="section-label">{t('formulae')}</div>
        {chapter.formulas.map((f) => (
          <div className="formula-box" key={f.name}>
            <div className="formula-name">{formulaName(f.name, lang)}</div>
            <div className="formula-expr">{f.expr}</div>
            {noteText(f.note, lang) && <div className="formula-note">{noteText(f.note, lang)}</div>}
          </div>
        ))}

        <div className="section-label">{t('workedExamples')}</div>
        {chapter.examples.map((ex) => (
          <div className="example-box" key={ex.title}>
            <div className="example-tag">{exampleTitle(ex.title, lang)}</div>
            <div className="example-q">{localizeText(ex.problem, lang)}</div>
            <ol className="steps">
              {ex.steps.map((s, i) => <li key={i}>{localizeText(s, lang)}</li>)}
            </ol>
            <div className="example-ans">{t('answerPrefix')} {localizeText(ex.answer, lang)}</div>
          </div>
        ))}

        {chapter.tips.length > 0 && (
          <>
            <div className="section-label">{t('commonMistakes')}</div>
            <div className="card">
              {chapter.tips.map((tip) => <div className="tip" key={tip}>{localizeText(tip, lang)}</div>)}
            </div>
          </>
        )}

        <div className="section-label">{t('glossary')}</div>
        <div className="card">
          {chapter.terms.map((term) => (
            <div className="term-row" key={term.en}>
              <span className="term-en">{lang === 'bm' ? term.bm : term.en}</span>
              <span className="term-bm">{lang === 'bm' ? term.en : term.bm}</span>
            </div>
          ))}
        </div>

        <button
          className="btn btn-red btn-block"
          onClick={() => { setExerciseChapter(chapter.id); go('exercises'); }}
        >
          <Icon name="pen" size={16} /> {t('goToExercises')}
        </button>
      </div>
    );
  }

  return (
    <div className="screen">
      <h1>{t('textbookTitle')}</h1>
      <p className="subtitle">{t('textbookSubtitle', { form: formLabel(form, lang) })}</p>
      <FormPicker form={form} setForm={setForm} progress={progress} />
      <div className="section-label">{formLabel(form, lang)} · {t('chaptersCount', { count: chapters.length })}</div>
      <ChapterList chapters={chapters} progress={progress} onSelect={setTextbookChapter} />
    </div>
  );
}
