import { getChapter, getChapters, getFormInfo } from '../data/syllabus';
import { getExercises } from '../data/exercises';
import { toggleChapterComplete } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';
import { ChapterList, FormPicker } from './Pickers';

export function TextbookScreen({ form, setForm, progress, update, setTextbookChapter, textbookChapter, setExerciseChapter, go }: ScreenProps) {
  const chapter = textbookChapter ? getChapter(textbookChapter) : undefined;
  const chapters = getChapters(form);

  if (chapter) {
    const done = progress.completedChapters.includes(chapter.id);
    const exercises = getExercises(chapter.id);
    return (
      <div className="screen">
        <div className="back-bar">
          <button className="back-btn" onClick={() => setTextbookChapter(undefined)} aria-label="Back to chapters"><Icon name="back" size={18} /></button>
          <h2>Buku Teks · Form {chapter.form}</h2>
        </div>

        <div className="chapter-hero">
          <div className="eyebrow">Tajuk {chapter.chapter} · {chapter.area}</div>
          <h1>{chapter.title}</h1>
          <p className="bm">{chapter.bm}</p>
          <span className="pill-area"><Icon name="target" size={12} /> {chapter.objectives.length} objektif pembelajaran</span>
        </div>

        <div className="btn-row" style={{ marginBottom: 14 }}>
          <button className={`btn btn-sm ${done ? 'btn-teal' : ''}`} onClick={() => update((p) => toggleChapterComplete(p, chapter.id))}>
            <Icon name="check" size={15} /> {done ? 'Tajuk siap ✓' : 'Tandakan siap'}
          </button>
          <button
            className="btn btn-red btn-sm"
            onClick={() => { setExerciseChapter(chapter.id); go('exercises'); }}
          >
            <Icon name="pen" size={15} /> Latihan ({exercises.length})
          </button>
        </div>

        <div className="note-block">
          <h3>Objektif Pembelajaran / Learning Standards</h3>
          <ul className="bullets">
            {chapter.objectives.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </div>

        <div className="section-label">Konsep Utama / Key Concepts</div>
        <div className="card">
          <ul className="bullets" style={{ marginBottom: 0 }}>
            {chapter.concept.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>

        <div className="section-label">Rumus / Formulae</div>
        {chapter.formulas.map((f) => (
          <div className="formula-box" key={f.name}>
            <div className="formula-name">{f.name}</div>
            <div className="formula-expr">{f.expr}</div>
            {f.note && <div className="formula-note">{f.note}</div>}
          </div>
        ))}

        <div className="section-label">Contoh Kerja / Worked Examples</div>
        {chapter.examples.map((ex) => (
          <div className="example-box" key={ex.title}>
            <div className="example-tag">{ex.title}</div>
            <div className="example-q">{ex.problem}</div>
            <ol className="steps">
              {ex.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
            <div className="example-ans">Jawapan: {ex.answer}</div>
          </div>
        ))}

        {chapter.tips.length > 0 && (
          <>
            <div className="section-label">Kesilapan Biasa & Petua / Common Mistakes</div>
            <div className="card">
              {chapter.tips.map((t) => <div className="tip" key={t}>{t}</div>)}
            </div>
          </>
        )}

        <div className="section-label">Glosari BM / EN</div>
        <div className="card">
          {chapter.terms.map((t) => (
            <div className="term-row" key={t.en}>
              <span className="term-en">{t.en}</span>
              <span className="term-bm">{t.bm}</span>
            </div>
          ))}
        </div>

        <button
          className="btn btn-red btn-block"
          onClick={() => { setExerciseChapter(chapter.id); go('exercises'); }}
        >
          <Icon name="pen" size={16} /> Terus ke Buku Latihan
        </button>
      </div>
    );
  }

  const info = getFormInfo(form);
  return (
    <div className="screen">
      <h1>Buku Teks</h1>
      <p className="subtitle">Nota, rumus, contoh kerja dan glosari lengkap mengikut DSKP KSSM Matematik {info.label}.</p>
      <FormPicker form={form} setForm={setForm} progress={progress} />
      <div className="section-label">{info.label} · {chapters.length} Tajuk</div>
      <ChapterList chapters={chapters} progress={progress} onSelect={setTextbookChapter} />
    </div>
  );
}
