import { useMemo, useState } from 'react';
import { getChapters, getFormInfo } from '../data/syllabus';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';
import { FormPicker } from './Pickers';

export function FormulaScreen({ form, setForm, progress, setTextbookChapter, go }: ScreenProps) {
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
      <h1>Senarai Rumus</h1>
      <p className="subtitle">Semua rumus KSSM Matematik F1–F5 dalam satu tempat. Cari mengikut nama, simbol atau tajuk.</p>

      {!allForms && <FormPicker form={form} setForm={setForm} progress={progress} />}

      <div style={{ position: 'relative', marginBottom: 10 }}>
        <span style={{ position: 'absolute', left: 12, top: 11, color: 'var(--muted)' }}><Icon name="search" size={17} /></span>
        <input
          className="search-input"
          style={{ paddingLeft: 38, marginBottom: 0 }}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari rumus… cth: pythagoras, kuadratik, sin"
          aria-label="Cari rumus"
        />
      </div>

      <button className={`chip ${allForms ? 'active' : ''}`} style={{ marginBottom: 12 }} onClick={() => setAllForms((a) => !a)}>
        {allForms ? 'Semua Tingkatan (F1–F5) ✓' : `Paparkan semua tingkatan · kini ${getFormInfo(form).label}`}
      </button>

      <div className="section-label">{rows.length} rumus</div>
      {rows.length === 0 && <div className="empty">Tiada rumus yang sepadan dengan carian anda.</div>}
      {rows.map(({ chapter, formula }, i) => (
        <div className="formula-box" key={`${chapter.id}-${formula.name}-${i}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="formula-name">{formula.name}</span>
            <button
              style={{ border: 'none', background: 'none', color: 'var(--teal)', fontSize: 11, fontWeight: 800, padding: 0 }}
              onClick={() => { setTextbookChapter(chapter.id); go('textbook'); }}
            >
              F{chapter.form} · Tajuk {chapter.chapter} →
            </button>
          </div>
          <div className="formula-expr">{formula.expr}</div>
          {formula.note && <div className="formula-note">{formula.note}</div>}
        </div>
      ))}
    </div>
  );
}
