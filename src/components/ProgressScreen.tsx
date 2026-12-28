import { useState } from 'react';
import { FORM_INFO, getChapters, SYLLABUS } from '../data/syllabus';
import { ALL_EXERCISES } from '../data/exercises';
import { resetProgress, streakCount } from '../lib/storage';
import type { ScreenProps } from '../lib/appTypes';
import { Icon } from './Icons';

export function ProgressScreen({ progress, update, go, setExerciseChapter }: ScreenProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const totalChapters = SYLLABUS.length;
  const doneChapters = progress.completedChapters.length;
  const totalExercises = ALL_EXERCISES.length;

  return (
    <div className="screen">
      <h1>Progres Belajar</h1>
      <p className="subtitle">Semua progres disimpan secara tempatan di telefon ini — tiada log masuk diperlukan.</p>

      <div className="stats-grid">
        <div className="stat">
          <div className="val">{progress.xp}</div>
          <div className="lbl">Jumlah XP</div>
        </div>
        <div className="stat">
          <div className="val">{doneChapters}/{totalChapters}</div>
          <div className="lbl">Tajuk siap</div>
        </div>
        <div className="stat">
          <div className="val">{progress.solvedExercises.length}/{totalExercises}</div>
          <div className="lbl">Soalan betul</div>
        </div>
      </div>

      <div className="card card-tight" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span style={{ color: 'var(--red)' }}><Icon name="fire" size={20} filled /></span>
        <div>
          <strong style={{ fontSize: 14 }}>{streakCount(progress.activeDays)} hari berturut-turut</strong>
          <div className="note-small">{progress.activeDays.length} hari aktif keseluruhan</div>
        </div>
      </div>

      <div className="section-label">Pecahan Mengikut Tingkatan</div>
      {FORM_INFO.map((info) => {
        const chapters = getChapters(info.form);
        const done = chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
        const solved = progress.solvedExercises.filter((id) => id.startsWith(`e${info.form}c`)).length;
        const qs = ALL_EXERCISES.filter((e) => e.form === info.form).length;
        const pct = Math.round((done / chapters.length) * 100);
        return (
          <div className="card" key={info.form}>
            <div className="card-head" style={{ marginBottom: 4 }}>
              <strong style={{ fontSize: 14 }}>Form {info.form}</strong>
              <span className="pill pill-good">{done}/{chapters.length} tajuk</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="note-small">{solved}/{qs} soalan latihan selesai · {pct}% tajuk siap</div>
          </div>
        );
      })}

      <div className="section-label">Soalan Untuk Semakan ({progress.missedExercises.length})</div>
      {progress.missedExercises.length === 0 ? (
        <div className="card card-tight">
          <p className="note-small" style={{ margin: 0 }}>Tiada soalan tertinggal setakat ini. Teruskan berlatih!</p>
        </div>
      ) : (
        <button className="btn btn-red btn-block" onClick={() => { setExerciseChapter(undefined); go('exercises'); }}>
          <Icon name="refresh" size={16} /> Buka Buku Latihan untuk semakan
        </button>
      )}

      {progress.attempts.length > 0 && (
        <>
          <div className="section-label">Rekod Latihan Terkini</div>
          <div className="card">
            {progress.attempts.slice(0, 6).map((a, i) => (
              <div className="term-row" key={`${a.date}-${i}`}>
                <div>
                  <div className="term-en" style={{ fontSize: 12.5 }}>Form {a.form}{a.level ? ` · ${a.level}` : ''}</div>
                  <div className="note-small">{a.date}</div>
                </div>
                <span className="pill pill-good">{a.score}/{a.total}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="section-label">Tetapan</div>
      {!confirmReset ? (
        <button className="btn btn-outline btn-block" onClick={() => setConfirmReset(true)}>Padam semua progres</button>
      ) : (
        <div className="card" style={{ borderColor: 'var(--bad)' }}>
          <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Padam semua XP, tajuk siap dan jawapan? Tindakan ini tidak boleh diundur.</p>
          <div className="btn-row">
            <button className="btn btn-ghost" onClick={() => setConfirmReset(false)}>Batal</button>
            <button className="btn btn-red" onClick={() => { update(() => resetProgress()); setConfirmReset(false); }}>Ya, padam</button>
          </div>
        </div>
      )}

      <p className="note-small" style={{ marginTop: 16, textAlign: 'center' }}>
        Berdasarkan DSKP KSSM Matematik KPM · Bahan bantu belajar, bukan buku teks rasmi.
      </p>
    </div>
  );
}
