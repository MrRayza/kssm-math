import { FORM_INFO, getChapters, type Chapter } from '../data/syllabus';
import { areaName, useI18n } from '../lib/i18n';
import type { Progress } from '../lib/storage';
import { Icon } from './Icons';

const solvedInChapter = (progress: Progress, form: number, chapter: number): number => {
  const re = new RegExp(`^e${form}c${chapter}[a-z]`);
  return progress.solvedExercises.filter((id) => re.test(id)).length;
};

export function FormPicker({ form, setForm, progress }: { form: number; setForm: (f: number) => void; progress: Progress }) {
  const { t } = useI18n();
  return (
    <div className="form-grid" role="tablist" aria-label={t('selectForm')}>
      {FORM_INFO.map((info) => {
        const chapters = getChapters(info.form);
        const hasActivity = chapters.some(
          (c) => progress.completedChapters.includes(c.id) || solvedInChapter(progress, info.form, c.chapter) > 0,
        );
        return (
          <button
            key={info.form}
            role="tab"
            aria-selected={form === info.form}
            className={`form-btn ${form === info.form ? 'active' : ''}`}
            onClick={() => setForm(info.form)}
          >
            <span className="num">{info.form}</span>
            <span className="lvl">{t('formShort')}</span>
            {hasActivity && <span className="dot" aria-label={t('hasProgress')} />}
          </button>
        );
      })}
    </div>
  );
}

export function ChapterList({
  chapters,
  progress,
  onSelect,
  actionLabel,
}: {
  chapters: Chapter[];
  progress: Progress;
  onSelect: (id: string) => void;
  actionLabel?: (chapterId: string) => string;
}) {
  const { lang, t } = useI18n();
  return (
    <>
      {chapters.map((c) => {
        const done = progress.completedChapters.includes(c.id);
        const solved = solvedInChapter(progress, c.form, c.chapter);
        return (
          <button key={c.id} className="card unit-card" onClick={() => onSelect(c.id)}>
            <div className="unit-top">
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span className="chap-no">{c.chapter}</span>
                <div>
                  <h3 className="unit-title">{lang === 'bm' ? c.bm : c.title}</h3>
                  <div className="unit-meta">{lang === 'bm' ? c.title : c.bm}</div>
                </div>
              </div>
              {done && <span className="done-check"><Icon name="check" size={14} /> {t('doneTag')}</span>}
            </div>
            <div className="unit-tags">
              <span className="tag">{areaName(c.area, lang)}</span>
              <span className="tag">{t('formulaeTag', { count: c.formulas.length })}</span>
              <span className="tag">{t('examplesTag', { count: c.examples.length })}</span>
              {actionLabel && <span className="tag">{actionLabel(c.id)}</span>}
              {solved > 0 && <span className="tag" style={{ background: '#e2f6ee', color: '#0e8a5f' }}>{t('solvedTag', { count: solved })}</span>}
            </div>
          </button>
        );
      })}
    </>
  );
}
