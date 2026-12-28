import { useEffect, useState } from 'react';
import { getChapter, getChapters } from '../data/syllabus';
import { ALL_EXERCISES, correctAnswerText, getExercises } from '../data/exercises';
import { isCorrect } from '../lib/answer';
import { recordAnswer, recordAttempt, saveDraft, todayKey } from '../lib/storage';
import type { Exercise, ExerciseLevel } from '../data/types';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';
import { ChapterList, FormPicker } from './Pickers';

type Stage = 'setup' | 'active' | 'result';

export function ExerciseScreen({ form, setForm, progress, update, exerciseChapter, setExerciseChapter }: ScreenProps) {
  const chapter = exerciseChapter ? getChapter(exerciseChapter) : undefined;
  const [level, setLevel] = useState<ExerciseLevel | 'Semua'>('Asas');
  const [stage, setStage] = useState<Stage>('setup');
  const [questions, setQuestions] = useState<Exercise[]>([]);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<Exercise[]>([]);

  useEffect(() => {
    setStage('setup');
    setIdx(0);
    setChecked(false);
    setInput('');
    setShowHint(false);
  }, [exerciseChapter, form]);

  // Chapter browser for a chosen form
  if (!chapter) {
    const chapters = getChapters(form);
    return (
      <div className="screen">
        <h1>Buku Latihan</h1>
        <p className="subtitle">Soalan Asas, Pertengahan & KBAT dengan ruang kerja dan penyelesaian langkah demi langkah.</p>
        <FormPicker form={form} setForm={(f) => { setLevel('Asas'); setForm(f); }} progress={progress} />
        <div className="section-label">Pilih Tajuk / Choose Chapter</div>
        <ChapterList
          chapters={chapters}
          progress={progress}
          onSelect={(id) => { setLevel('Asas'); setExerciseChapter(id); }}
          actionLabel={(id) => `${getExercises(id).length} soalan`}
        />
      </div>
    );
  }

  const question = questions[idx];
  const pool = getExercises(chapter.id, level === 'Semua' ? undefined : level);

  const start = () => {
    const qs = getExercises(chapter.id, level === 'Semua' ? undefined : level);
    if (qs.length === 0) return;
    setQuestions(qs);
    setIdx(0);
    setScore(0);
    setMissed([]);
    setChecked(false);
    setWasCorrect(false);
    setShowHint(false);
    const draft = progress.drafts[qs[0].id] ?? '';
    setInput(draft);
    setStage('active');
  };

  const chooseOption = (option: number) => {
    if (checked || !question) return;
    setInput(String.fromCharCode(65 + option));
  };

  const check = () => {
    if (checked || !question) return;
    const ok = isCorrect(question, input);
    setWasCorrect(ok);
    setChecked(true);
    setScore((s) => s + (ok ? 1 : 0));
    if (!ok) setMissed((m) => [...m, question]);
    update((p) => recordAnswer(p, question.id, ok));
  };

  const next = () => {
    if (idx + 1 < questions.length) {
      const nextQ = questions[idx + 1];
      setIdx(idx + 1);
      setChecked(false);
      setWasCorrect(false);
      setShowHint(false);
      setInput(progress.drafts[nextQ.id] ?? '');
    } else {
      update((p) => recordAttempt(p, { form: chapter.form, chapterId: chapter.id, level: level === 'Semua' ? undefined : level, score, total: questions.length, date: todayKey() }));
      setStage('result');
    }
  };

  const backToChapters = () => { setLevel('Asas'); setExerciseChapter(undefined); };

  if (stage === 'setup') {
    return (
      <div className="screen">
        <div className="back-bar">
          <button className="back-btn" onClick={backToChapters} aria-label="Back to chapters"><Icon name="back" size={18} /></button>
          <h2>Buku Latihan · F{chapter.form}</h2>
        </div>
        <div className="chapter-hero">
          <div className="eyebrow">Tajuk {chapter.chapter} · {chapter.area}</div>
          <h1>{chapter.title}</h1>
          <p className="bm">{chapter.bm}</p>
        </div>

        <div className="section-label">Pilih Tahap / Difficulty</div>
        <div className="chip-row">
          {(['Asas', 'Pertengahan', 'KBAT', 'Semua'] as const).map((lv) => {
            const count = getExercises(chapter.id, lv === 'Semua' ? undefined : lv).length;
            return (
              <button
                key={lv}
                className={`chip ${level === lv ? 'active' : ''}`}
                onClick={() => setLevel(lv)}
              >
                {lv} ({count})
              </button>
            );
          })}
        </div>

        <div className="card">
          <h3>{level} · {pool.length} soalan</h3>
          <p className="subtitle" style={{ marginBottom: 12 }}>
            Tulis jawapan atau pilih A/B/C/D, guna ruang kerja untuk kiraan, then semak setiap soalan untuk melihat <strong>Penyelesaian</strong> langkah demi langkah. +5 XP bagi setiap jawapan betul, +10 XP bonus jika sempurna.
          </p>
          <button className="btn btn-red btn-block" disabled={pool.length === 0} onClick={start}>
            <Icon name="pen" size={16} /> Mula latihan
          </button>
        </div>

        {progress.missedExercises.length > 0 && (
          <>
            <div className="section-label">Soalan Perlu Semakan / Review Queue ({progress.missedExercises.length})</div>
            <div className="card card-tight">
              {progress.missedExercises.slice(0, 8).map((id) => {
                const ex = ALL_EXERCISES.find((e) => e.id === id);
                if (!ex) return null;
                const ch = getChapter(ex.chapterId);
                return (
                  <button
                    key={id}
                    style={{ display: 'block', width: '100%', textAlign: 'left', border: 'none', background: 'none', padding: '7px 0', borderBottom: '1px solid var(--line)', color: 'var(--ink)' }}
                    onClick={() => { setExerciseChapter(ex.chapterId); setLevel(ex.level); }}
                  >
                    <span className="pill pill-bad" style={{ marginRight: 6 }}>{ex.level}</span>
                    <span style={{ fontSize: 12.5, fontWeight: 700 }}>F{ex.form} · {ch?.title}: {ex.question.slice(0, 62)}…</span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    );
  }

  if (stage === 'result') {
    const pct = Math.round((score / Math.max(1, questions.length)) * 100);
    return (
      <div className="screen">
        <div className="back-bar">
          <button className="back-btn" onClick={backToChapters} aria-label="Back to chapters"><Icon name="back" size={18} /></button>
          <h2>Hasil Latihan</h2>
        </div>
        <div className="card result-score">
          <div className="big">{pct}%</div>
          <div className="lbl">{score} / {questions.length} betul · {chapter.title} ({level})</div>
          <p style={{ fontSize: 13, margin: '12px 0 0', color: pct >= 80 ? 'var(--good)' : 'var(--muted)' }}>
            {pct === 100 ? 'Cemerlang! Semua soalan betul.' : pct >= 70 ? 'Bagus! Semak soalan yang tertinggal di bawah.' : 'Teruskan berlatih — semak penyelesaian untuk faham langkahnya.'}
          </p>
        </div>
        <div className="btn-row" style={{ marginBottom: 14 }}>
          <button className="btn btn-ghost" onClick={() => setStage('setup')}>Tahap lain</button>
          <button className="btn btn-red" onClick={start}><Icon name="refresh" size={16} /> Ulang</button>
        </div>
        {missed.length > 0 && (
          <>
            <div className="section-label">Semakan Soalan Tertinggal</div>
            {missed.map((q) => (
              <div className="card" key={q.id}>
                <span className="pill pill-bad">{q.level}</span>
                <p style={{ fontWeight: 800, fontSize: 14, margin: '9px 0 6px' }}>{q.question}</p>
                <p className="note-small" style={{ marginBottom: 6 }}>
                  Jawapan betul: <strong style={{ color: 'var(--good)' }}>{correctAnswerText(q)}</strong>
                </p>
                <div className="solution-box" style={{ marginBottom: 0 }}>
                  <h4>Penyelesaian</h4>
                  <ol className="steps" style={{ marginBottom: 0 }}>
                    {q.solution.map((s, i) => <li key={i}>{s}</li>)}
                  </ol>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    );
  }

  if (!question) return null;
  const draft = progress.drafts[question.id] ?? '';

  return (
    <div className="screen">
      <div className="back-bar">
        <button className="back-btn" onClick={() => setStage('setup')} aria-label="Back to setup"><Icon name="back" size={18} /></button>
        <h2 style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{chapter.title}</h2>
      </div>

      <div className="ex-bar">
        <span>Soalan {idx + 1} / {questions.length} · {level}</span>
        <span>Skor: {score}</span>
      </div>
      <div className="progress-bar" style={{ marginBottom: 14 }}>
        <div className="progress-fill" style={{ width: `${((idx + (checked ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>

      <div className="card">
        <div className="card-head">
          <span className={`pill ${question.level === 'KBAT' ? 'pill-bad' : question.level === 'Asas' ? 'pill-good' : 'pill-gold'}`}>{question.level}</span>
          <span className="pill pill-muted">{question.options ? 'Objektif' : 'Jawapan pendek'}</span>
        </div>

        <div className="ex-question">{question.question}</div>

        {question.options ? (
          <>
            {question.options.map((opt, i) => {
              const letter = String.fromCharCode(65 + i);
              const isCorrectOpt = i === question.answerIndex;
              const isPicked = input === letter;
              let cls = 'option';
              if (checked) {
                if (isCorrectOpt) cls += ' correct';
                else if (isPicked) cls += ' wrong';
              }
              return (
                <button key={opt} className={cls} disabled={checked} onClick={() => chooseOption(i)}>
                  <span className="letter">{letter}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </>
        ) : (
          <input
            className="answer-input"
            value={input}
            disabled={checked}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Taip jawapan anda…"
            aria-label="Jawapan"
          />
        )}

        {!checked && question.hint && (
          <>
            <button className="btn btn-ghost btn-sm btn-block" style={{ marginTop: 6 }} onClick={() => setShowHint((h) => !h)}>
              <Icon name="bulb" size={14} /> {showHint ? 'Sembunyikan petunjuk' : 'Petunjuk'}
            </button>
            {showHint && <div className="hint-box" style={{ marginTop: 8, marginBottom: 0 }}>{question.hint}</div>}
          </>
        )}

        <div className="scratch-label">Ruang Kerja / Working Space (disimpan automatik)</div>
        <textarea
          className="scratch"
          value={draft}
          onChange={(e) => update((p) => saveDraft(p, question.id, e.target.value))}
          placeholder="Tulis kiraan, rumus atau lakaran di sini…"
          aria-label="Ruang kerja"
        />

        {!checked ? (
          <button className="btn btn-red btn-block" style={{ marginTop: 12 }} disabled={!input.trim()} onClick={check}>
            <Icon name="check" size={16} /> Semak jawapan
          </button>
        ) : (
          <>
            <div className={`feedback ${wasCorrect ? 'good' : 'bad'}`}>
              <strong>{wasCorrect ? '✓ Betul! +5 XP' : `✗ Jawapan betul: ${correctAnswerText(question)}`}</strong>
              {wasCorrect ? 'Langkah kerja anda konsisten dengan penyelesaian di bawah.' : 'Bandingkan kiraan anda dengan langkah di bawah.'}
            </div>
            <div className="solution-box">
              <h4>Penyelesaian Langkah demi Langkah</h4>
              <ol className="steps" style={{ marginBottom: 0 }}>
                {question.solution.map((s, i) => <li key={i}>{s}</li>)}
              </ol>
            </div>
            <button className="btn btn-block" onClick={next}>
              {idx + 1 === questions.length ? 'Lihat hasil' : 'Soalan seterusnya'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
