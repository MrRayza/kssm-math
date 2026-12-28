import { useEffect, useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { TextbookScreen } from './components/TextbookScreen';
import { ExerciseScreen } from './components/ExerciseScreen';
import { FormulaScreen } from './components/FormulaScreen';
import { ProgressScreen } from './components/ProgressScreen';
import { Icon, type IconName } from './components/Icons';
import { loadProgress, saveProgress, type Progress } from './lib/storage';
import type { ScreenProps, Tab } from './lib/appTypes';

const NAV: { tab: Tab; label: string; icon: IconName }[] = [
  { tab: 'home', label: 'Home', icon: 'home' },
  { tab: 'textbook', label: 'Buku Teks', icon: 'book' },
  { tab: 'exercises', label: 'Latihan', icon: 'pen' },
  { tab: 'formulas', label: 'Rumus', icon: 'formula' },
  { tab: 'progress', label: 'Progres', icon: 'chart' },
];

const FORM_KEY = 'kssm-math-form';

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [form, setFormState] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(FORM_KEY));
      return saved >= 1 && saved <= 5 ? saved : 1;
    } catch {
      return 1;
    }
  });
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [textbookChapter, setTextbookChapter] = useState<string | undefined>(undefined);
  const [exerciseChapter, setExerciseChapter] = useState<string | undefined>(undefined);

  const setForm = (next: number) => {
    setFormState(next);
    setTextbookChapter(undefined);
    setExerciseChapter(undefined);
    try { localStorage.setItem(FORM_KEY, String(next)); } catch { /* ignore */ }
  };

  const update = (fn: (p: Progress) => Progress) => {
    setProgress((prev) => {
      const next = fn(prev);
      saveProgress(next);
      return next;
    });
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [tab, form, textbookChapter, exerciseChapter]);

  useEffect(() => {
    if (import.meta.env.PROD && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline caching optional */ });
    }
  }, []);

  const props: ScreenProps = {
    form, setForm, progress, update, go: setTab,
    textbookChapter, setTextbookChapter,
    exerciseChapter, setExerciseChapter,
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-row">
          <div className="brand">
            <div className="brand-mark">M</div>
            <div>
              <div className="brand-title">Matematik KSSM</div>
              <div className="brand-sub">Form 1–5 · Buku Teks + Latihan</div>
            </div>
          </div>
          <div className="header-xp">
            <button onClick={() => setTab('progress')} aria-label="View progress">
              <Icon name="trophy" size={14} /> {progress.xp} XP
            </button>
          </div>
        </div>
      </header>

      <main className="content" key={`${tab}-${form}`}>
        {tab === 'home' && <HomeScreen {...props} />}
        {tab === 'textbook' && <TextbookScreen {...props} />}
        {tab === 'exercises' && <ExerciseScreen {...props} />}
        {tab === 'formulas' && <FormulaScreen {...props} />}
        {tab === 'progress' && <ProgressScreen {...props} />}
      </main>

      <nav className="bottom-nav" aria-label="Main navigation">
        {NAV.map((item) => (
          <button
            key={item.tab}
            className={`nav-item ${tab === item.tab ? 'active' : ''}`}
            onClick={() => setTab(item.tab)}
            aria-current={tab === item.tab ? 'page' : undefined}
          >
            <span className="nav-icon"><Icon name={item.icon} size={19} /></span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
