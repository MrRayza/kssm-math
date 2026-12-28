import { getChapters, getFormInfo, SYLLABUS } from '../data/syllabus';
import { getExercises } from '../data/exercises';
import { streakCount } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';
import { FormPicker } from './Pickers';

export function HomeScreen({ form, setForm, progress, go, setTextbookChapter, setExerciseChapter }: ScreenProps) {
  const info = getFormInfo(form);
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
      <div className="section-label" style={{ marginTop: 0 }}>Pilih Tingkatan / Choose Form</div>
      <FormPicker form={form} setForm={setForm} progress={progress} />

      <div className="hero">
        <div className="hero-top">
          <span className="pill-area">KSSM · {info.label}</span>
          <span className="pill-gold" style={{ background: 'rgba(242,183,5,.22)', color: '#ffe082' }}>{info.stage}</span>
        </div>
        <h2>Matematik {info.label}</h2>
        <p>{info.focus}. Buku teks dan buku latihan bersama dalam satu aplikasi — belajar tanpa internet.</p>
        <div className="hero-meta">{chapters.length} tajuk rasmi · {formExercises.length} soalan latihan · {info.exam}</div>
      </div>

      <div className="stats-grid">
        <div className="stat">
          <div className="val">{progress.xp}</div>
          <div className="lbl">XP terkumpul</div>
        </div>
        <div className="stat">
          <div className="val">{completedHere}/{chapters.length}</div>
          <div className="lbl">Tajuk siap (F{form})</div>
        </div>
        <div className="stat">
          <div className="val">{streakCount(progress.activeDays)}</div>
          <div className="lbl">Hari berturut</div>
        </div>
      </div>

      <div className="section-label">Akses Pantas / Quick Access</div>
      <div className="quick-grid">
        <button className="quick-btn q-book" onClick={() => openTextbook(nextChapter?.id)}>
          <span className="qi"><Icon name="book" size={18} /></span>
          <span>Buku Teks<small>{completedHere} daripada {chapters.length} tajuk</small></span>
        </button>
        <button className="quick-btn q-exercise" onClick={() => openExercises(nextChapter?.id)}>
          <span className="qi"><Icon name="pen" size={18} /></span>
          <span>Buku Latihan<small>{solvedHere} soalan selesai</small></span>
        </button>
        <button className="quick-btn q-formula" onClick={() => go('formulas')}>
          <span className="qi"><Icon name="formula" size={18} /></span>
          <span>Senarai Rumus<small>{SYLLABUS.reduce((s, c) => s + c.formulas.length, 0)} rumus</small></span>
        </button>
        <button className="quick-btn q-progress" onClick={() => go('progress')}>
          <span className="qi"><Icon name="chart" size={18} /></span>
          <span>Progres<small>Review & pencapaian</small></span>
        </button>
      </div>

      {nextChapter && (
        <>
          <div className="section-label">Sambung Belajar / Continue</div>
          <div className="card">
            <span className="pill-area">Tajuk {nextChapter.chapter} · Form {form}</span>
            <h3 style={{ margin: '9px 0 3px', fontSize: 16 }}>{nextChapter.title}</h3>
            <p className="unit-meta" style={{ marginBottom: 12 }}>{nextChapter.bm}</p>
            <div className="roadmap">
              {chapters.map((c) => (
                <div
                  key={c.id}
                  className={`road-step ${progress.completedChapters.includes(c.id) ? 'done' : c.id === nextChapter.id ? 'current' : ''}`}
                  title={`${c.chapter}. ${c.title}`}
                >
                  {c.chapter}
                  <small>{progress.completedChapters.includes(c.id) ? '✓' : ''}</small>
                </div>
              ))}
            </div>
            <div className="btn-row" style={{ marginTop: 13 }}>
              <button className="btn btn-sm" onClick={() => openTextbook(nextChapter.id)}>Buka teks</button>
              <button className="btn btn-red btn-sm" onClick={() => openExercises(nextChapter.id)}>Buat latihan</button>
            </div>
          </div>
        </>
      )}

      <div className="card card-tight" style={{ marginTop: 14 }}>
        <p className="note-small" style={{ margin: 0 }}>
          <strong>Nota:</strong> Aplikasi ini ialah bahan bantu belajar berdasarkan sukatan DSKP KSSM Matematik (F1–F5), bukan buku teks rasmi KPM. Semak spesifikasi peperiksaan terkini dengan sekolah / MPM.
        </p>
      </div>
    </div>
  );
}
