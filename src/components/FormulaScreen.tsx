import { useMemo, useState } from 'react';
import { getChapters } from '../data/syllabus';
import { formLabel, formulaName, noteText, useI18n } from '../lib/i18n';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';
import { FormPicker } from './Pickers';

export function FormulaScreen({ form, setForm, progress, setTextbookChapter, go }: ScreenProps) {
  const { lang, t } = useI18n();
  const [query, setQuery] = useState('');
  const [allForms, setAllForms] = useState(false);

  const rows = useMemo(() => {
    const forms = allForms ? [1, 2, 3, 4, 5] : [form];
    const q = query.trim().toLowerCase();
    return forms.flatMap((f) =>
      getChapters(f).flatMap((c) =>
        c.formulas
          .filter(
            (fm) =>
              !q ||
              fm.name.toLowerCase().includes(q) ||
              formulaName(fm.name, 'bm').toLowerCase().includes(q) ||
              fm.expr.toLowerCase().includes(q) ||
              (fm.note ?? '').toLowerCase().includes(q) ||
              c.title.toLowerCase().includes(q) ||
              c.bm.toLowerCase().includes(q),
          )
          .map((fm) => ({ chapter: c, formula: fm })),
      ),
    );
  }, [form, allForms, query]);

  return (
    <div className="screen">
      <h1>{t('formulasTitle')}</h1>
      <p className="subtitle">{t('formulasSubtitle')}</p>

      {!allForms && <FormPicker form={form} setForm={setForm} progress={progress} />}

      <div style={{ position: 'relative', marginBottom: 10 }}>
        <span style={{ position: 'absolute', left: 12, top: 11, color: 'var(--muted)' }}><Icon name="search" size={17} /></span>
        <input
          className="search-input"
          style={{ paddingLeft: 38, marginBottom: 0 }}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('searchPlaceholder')}
          aria-label={t('searchAria')}
        />
      </div>

      <button className={`chip ${allForms ? 'active' : ''}`} style={{ marginBottom: 12 }} onClick={() => setAllForms((a) => !a)}>
        {allForms ? t('allFormsOn') : t('allFormsOff', { form: formLabel(form, lang) })}
      </button>

      <div className="section-label">{t('formulaCount', { count: rows.length })}</div>
      {rows.length === 0 && <div className="empty">{t('noFormulae')}</div>}
      {rows.map(({ chapter, formula }, i) => (
        <div className="formula-box" key={`${chapter.id}-${formula.name}-${i}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="formula-name">{formulaName(formula.name, lang)}</span>
            <button
              style={{ border: 'none', background: 'none', color: 'var(--teal)', fontSize: 11, fontWeight: 800, padding: 0 }}
              onClick={() => { setTextbookChapter(chapter.id); go('textbook'); }}
            >
              {t('chapterLink', { form: chapter.form, n: chapter.chapter })}
            </button>
          </div>
          <div className="formula-expr">{formula.expr}</div>
          {noteText(formula.note, lang) && <div className="formula-note">{noteText(formula.note, lang)}</div>}
        </div>
      ))}
    </div>
  );
}
