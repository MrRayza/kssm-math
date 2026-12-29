import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'bm';

const LANG_KEY = 'kssm-math-lang';

export function loadLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === 'bm' ? 'bm' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLang(lang: Lang): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Storage may be unavailable; continue for this session only.
  }
}

const EN = {
  // Header & navigation
  brandSub: 'Form 1–5 · Textbook + Exercises',
  langBm: 'Bahasa Melayu',
  langEn: 'English',
  viewProgress: 'View progress',
  language: 'Language',
  mainNavigation: 'Main navigation',
  navHome: 'Home',
  navTextbook: 'Textbook',
  navExercises: 'Exercises',
  navFormulas: 'Formulas',
  navProgress: 'Progress',
  selectForm: 'Select form',
  formShort: 'Form',
  hasProgress: 'has progress',

  // Home
  chooseForm: 'Choose Form',
  heroSubtitle: 'Textbook and exercise book together in one app — study offline, no login needed.',
  heroMeta: '{chapters} official chapters · {questions} practice questions · {exam}',
  statXp: 'Total XP',
  statChapters: 'Chapters done (F{form})',
  statStreak: 'Day streak',
  quickAccess: 'Quick Access',
  quickTextbook: 'Textbook',
  quickTextbookSub: '{done} of {total} chapters',
  quickExercises: 'Exercise Book',
  quickExercisesSub: '{count} questions solved',
  quickFormulas: 'Formula Sheet',
  quickFormulasSub: '{count} formulae',
  quickProgress: 'Progress',
  quickProgressSub: 'Review & achievements',
  continue: 'Continue',
  chapterLabel: 'Chapter {n} · Form {form}',
  openText: 'Open textbook',
  doExercises: 'Practise',
  disclaimerLabel: 'Note:',
  disclaimer: 'This is an independent study aid based on the DSKP KSSM Mathematics syllabus (F1–F5), not an official KPM textbook. Check current exam specifications with your school / MPM.',

  // Textbook
  backToChapters: 'Back to chapters',
  textbookForm: 'Textbook · Form {form}',
  chapterEyebrow: 'Chapter {n} · {area}',
  objectivesCount: '{count} learning objectives',
  markDone: 'Mark complete',
  done: 'Chapter complete ✓',
  exercisesCount: 'Exercises ({count})',
  learningStandards: 'Learning Standards',
  keyConcepts: 'Key Concepts',
  formulae: 'Formulae',
  workedExamples: 'Worked Examples',
  answerPrefix: 'Answer:',
  commonMistakes: 'Common Mistakes & Tips',
  glossary: 'BM / EN Glossary',
  goToExercises: 'Go to Exercise Book',
  textbookTitle: 'Textbook',
  textbookSubtitle: 'Notes, formulae, worked examples and glossary following DSKP KSSM Mathematics {form}.',
  chaptersCount: '{count} Chapters',

  // Chapter list / pickers
  doneTag: 'Done',
  formulaeTag: '{count} formulae',
  examplesTag: '{count} examples',
  questionsTag: '{count} questions',
  solvedTag: '{count} solved ✓',

  // Exercise book
  exercisesTitle: 'Exercise Book',
  exercisesSubtitle: 'Basic, Intermediate and KBAT questions with working space and step-by-step solutions.',
  chooseChapter: 'Choose Chapter',
  backToSetup: 'Back to exercises',
  exercisesForm: 'Exercise Book · F{form}',
  chooseDifficulty: 'Difficulty',
  levelAsas: 'Basic',
  levelPertengahan: 'Intermediate',
  levelKbat: 'KBAT (HOTS)',
  all: 'All',
  levelCount: '{level} · {count} questions',
  setupInstructions: 'Type an answer or choose A/B/C/D, use the working space for calculations, then check each question to see the step-by-step solution. +5 XP per correct answer, +10 XP bonus for a perfect set.',
  startExercise: 'Start exercises',
  reviewQueue: 'Review Queue',
  resultTitle: 'Exercise Result',
  resultLabel: '{score} / {total} correct · {chapter} ({level})',
  resultPerfect: 'Excellent! Every answer is correct.',
  resultGood: 'Good work! Review the missed questions below.',
  resultKeep: 'Keep practising — study the solutions below.',
  otherLevel: 'Other level',
  retry: 'Try again',
  missedReview: 'Review Missed Questions',
  correctAnswerPrefix: 'Correct answer:',
  solution: 'Solution',
  questionProgress: 'Question {idx} / {total} · {level}',
  scoreLabel: 'Score: {score}',
  objectiveType: 'Multiple choice',
  shortType: 'Short answer',
  answerPlaceholder: 'Type your answer…',
  answerAria: 'Answer',
  showHint: 'Hint',
  hideHint: 'Hide hint',
  workingSpace: 'Working Space (auto-saved)',
  scratchPlaceholder: 'Write calculations, formulae or sketches here…',
  scratchAria: 'Working space',
  checkAnswer: 'Check answer',
  feedbackCorrectTitle: '✓ Correct! +5 XP',
  feedbackCorrectBody: 'Your working matches the solution below.',
  feedbackWrongTitle: '✗ Correct answer: {answer}',
  feedbackWrongBody: 'Compare your working with the steps below.',
  stepSolution: 'Step-by-Step Solution',
  seeResult: 'See result',
  nextQuestion: 'Next question',

  // Formula sheet
  formulasTitle: 'Formula Sheet',
  formulasSubtitle: 'All KSSM Mathematics formulae F1–F5 in one place. Search by name, symbol or chapter.',
  searchPlaceholder: 'Search formulae… e.g. pythagoras, quadratic, sin',
  searchAria: 'Search formulae',
  allFormsOn: 'All Forms (F1–F5) ✓',
  allFormsOff: 'Show all forms · currently {form}',
  formulaCount: '{count} formulae',
  noFormulae: 'No formulae match your search.',
  chapterLink: 'F{form} · Chapter {n} →',

  // Progress
  progressTitle: 'Learning Progress',
  progressSubtitle: 'All progress is saved locally on this device — no login required.',
  statTotalXp: 'Total XP',
  statChaptersDone: 'Chapters done',
  statQuestionsCorrect: 'Correct answers',
  streakDays: '{count} day streak',
  activeDays: '{count} active days overall',
  breakdown: 'Breakdown by Form',
  chaptersShort: '{done}/{total} chapters',
  solvedSummary: '{solved}/{total} exercises solved · {pct}% chapters done',
  reviewSection: 'Questions to Review',
  noMissed: 'No missed questions so far. Keep practising!',
  openReview: 'Open Exercise Book for review',
  recentAttempts: 'Recent Attempts',
  settings: 'Settings',
  resetProgress: 'Clear all progress',
  resetConfirm: 'Clear all XP, completed chapters and answers? This cannot be undone.',
  cancel: 'Cancel',
  yesDelete: 'Yes, clear',
  footerNote: 'Based on DSKP KSSM Mathematics (KPM) · Independent study aid, not an official textbook.',
} as const;

export type MessageKey = keyof typeof EN;

const BM: Record<MessageKey, string> = {
  // Header & navigation
  brandSub: 'Tingkatan 1–5 · Buku Teks + Latihan',
  langBm: 'Bahasa Melayu',
  langEn: 'English',
  viewProgress: 'Lihat progres',
  language: 'Bahasa',
  mainNavigation: 'Navigasi utama',
  navHome: 'Utama',
  navTextbook: 'Buku Teks',
  navExercises: 'Latihan',
  navFormulas: 'Rumus',
  navProgress: 'Progres',
  selectForm: 'Pilih tingkatan',
  formShort: 'Tingkatan',
  hasProgress: 'ada progres',

  // Home
  chooseForm: 'Pilih Tingkatan',
  heroSubtitle: 'Buku teks dan buku latihan dalam satu aplikasi — belajar tanpa internet, tanpa log masuk.',
  heroMeta: '{chapters} tajuk rasmi · {questions} soalan latihan · {exam}',
  statXp: 'Jumlah XP',
  statChapters: 'Tajuk siap (F{form})',
  statStreak: 'Hari berturut',
  quickAccess: 'Akses Pantas',
  quickTextbook: 'Buku Teks',
  quickTextbookSub: '{done} daripada {total} tajuk',
  quickExercises: 'Buku Latihan',
  quickExercisesSub: '{count} soalan selesai',
  quickFormulas: 'Senarai Rumus',
  quickFormulasSub: '{count} rumus',
  quickProgress: 'Progres',
  quickProgressSub: 'Semak & pencapaian',
  continue: 'Sambung Belajar',
  chapterLabel: 'Tajuk {n} · Tingkatan {form}',
  openText: 'Buka teks',
  doExercises: 'Buat latihan',
  disclaimerLabel: 'Nota:',
  disclaimer: 'Aplikasi ini ialah bahan bantu belajar berdasarkan sukatan DSKP KSSM Matematik (F1–F5), bukan buku teks rasmi KPM. Semak spesifikasi peperiksaan terkini dengan sekolah / MPM.',

  // Textbook
  backToChapters: 'Kembali ke senarai tajuk',
  textbookForm: 'Buku Teks · Tingkatan {form}',
  chapterEyebrow: 'Tajuk {n} · {area}',
  objectivesCount: '{count} objektif pembelajaran',
  markDone: 'Tandakan siap',
  done: 'Tajuk siap ✓',
  exercisesCount: 'Latihan ({count})',
  learningStandards: 'Objektif Pembelajaran',
  keyConcepts: 'Konsep Utama',
  formulae: 'Rumus',
  workedExamples: 'Contoh Kerja',
  answerPrefix: 'Jawapan:',
  commonMistakes: 'Kesilapan Biasa & Petua',
  glossary: 'Glosari BM / EN',
  goToExercises: 'Terus ke Buku Latihan',
  textbookTitle: 'Buku Teks',
  textbookSubtitle: 'Nota, rumus, contoh kerja dan glosari lengkap mengikut DSKP Matematik KSSM {form}.',
  chaptersCount: '{count} Tajuk',

  // Chapter list / pickers
  doneTag: 'Siap',
  formulaeTag: '{count} rumus',
  examplesTag: '{count} contoh',
  questionsTag: '{count} soalan',
  solvedTag: '{count} soalan ✓',

  // Exercise book
  exercisesTitle: 'Buku Latihan',
  exercisesSubtitle: 'Soalan Asas, Pertengahan dan KBAT dengan ruang kerja serta penyelesaian langkah demi langkah.',
  chooseChapter: 'Pilih Tajuk',
  backToSetup: 'Kembali ke latihan',
  exercisesForm: 'Buku Latihan · F{form}',
  chooseDifficulty: 'Pilih Tahap',
  levelAsas: 'Asas',
  levelPertengahan: 'Pertengahan',
  levelKbat: 'KBAT',
  all: 'Semua',
  levelCount: '{level} · {count} soalan',
  setupInstructions: 'Tulis jawapan atau pilih A/B/C/D, guna ruang kerja untuk kiraan, kemudian semak setiap soalan untuk melihat Penyelesaian langkah demi langkah. +5 XP bagi setiap jawapan betul, +10 XP bonus jika sempurna.',
  startExercise: 'Mula latihan',
  reviewQueue: 'Senarai Semakan',
  resultTitle: 'Hasil Latihan',
  resultLabel: '{score} / {total} betul · {chapter} ({level})',
  resultPerfect: 'Cemerlang! Semua soalan betul.',
  resultGood: 'Bagus! Semak soalan yang salah di bawah.',
  resultKeep: 'Teruskan berlatih — semak penyelesaian untuk faham langkahnya.',
  otherLevel: 'Tahap lain',
  retry: 'Ulang',
  missedReview: 'Semakan Soalan Tertinggal',
  correctAnswerPrefix: 'Jawapan betul:',
  solution: 'Penyelesaian',
  questionProgress: 'Soalan {idx} / {total} · {level}',
  scoreLabel: 'Skor: {score}',
  objectiveType: 'Objektif',
  shortType: 'Jawapan pendek',
  answerPlaceholder: 'Taip jawapan anda…',
  answerAria: 'Jawapan',
  showHint: 'Petunjuk',
  hideHint: 'Sembunyikan petunjuk',
  workingSpace: 'Ruang Kerja (disimpan automatik)',
  scratchPlaceholder: 'Tulis kiraan, rumus atau lakaran di sini…',
  scratchAria: 'Ruang kerja',
  checkAnswer: 'Semak jawapan',
  feedbackCorrectTitle: '✓ Betul! +5 XP',
  feedbackCorrectBody: 'Langkah kerja anda konsisten dengan penyelesaian di bawah.',
  feedbackWrongTitle: '✗ Jawapan betul: {answer}',
  feedbackWrongBody: 'Bandingkan kiraan anda dengan langkah di bawah.',
  stepSolution: 'Penyelesaian Langkah demi Langkah',
  seeResult: 'Lihat hasil',
  nextQuestion: 'Soalan seterusnya',

  // Formula sheet
  formulasTitle: 'Senarai Rumus',
  formulasSubtitle: 'Semua rumus Matematik KSSM Tingkatan 1–5 dalam satu tempat. Cari mengikut nama, simbol atau tajuk.',
  searchPlaceholder: 'Cari rumus… cth: pythagoras, kuadratik, sin',
  searchAria: 'Cari rumus',
  allFormsOn: 'Semua Tingkatan (F1–F5) ✓',
  allFormsOff: 'Tunjuk semua tingkatan · kini {form}',
  formulaCount: '{count} rumus',
  noFormulae: 'Tiada rumus yang sepadan dengan carian anda.',
  chapterLink: 'F{form} · Tajuk {n} →',

  // Progress
  progressTitle: 'Progres Belajar',
  progressSubtitle: 'Semua progres disimpan secara tempatan di telefon ini — tiada log masuk diperlukan.',
  statTotalXp: 'Jumlah XP',
  statChaptersDone: 'Tajuk siap',
  statQuestionsCorrect: 'Soalan betul',
  streakDays: '{count} hari berturut-turut',
  activeDays: '{count} hari aktif keseluruhan',
  breakdown: 'Pecahan Mengikut Tingkatan',
  chaptersShort: '{done}/{total} tajuk',
  solvedSummary: '{solved}/{total} soalan latihan selesai · {pct}% tajuk siap',
  reviewSection: 'Soalan Untuk Semakan',
  noMissed: 'Tiada soalan tertinggal setakat ini. Teruskan berlatih!',
  openReview: 'Buka Buku Latihan untuk semakan',
  recentAttempts: 'Rekod Latihan Terkini',
  settings: 'Tetapan',
  resetProgress: 'Padam semua progres',
  resetConfirm: 'Padam semua XP, tajuk siap dan jawapan? Tindakan ini tidak boleh diundur.',
  cancel: 'Batal',
  yesDelete: 'Ya, padam',
  footerNote: 'Berdasarkan DSKP KSSM Matematik (KPM) · Bahan bantu belajar, bukan buku teks rasmi.',
};

export function translate(lang: Lang, key: MessageKey, vars?: Record<string, string | number>): string {
  let text: string = STRINGS[lang][key];
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

const STRINGS: Record<Lang, Record<MessageKey, string>> = { en: EN, bm: BM };

// Localised syllabus metadata
export const FORM_TEXT: Record<Lang, Record<number, { stage: string; focus: string; exam: string }>> = {
  en: {
    1: { stage: 'Lower Secondary', focus: 'Number foundations, algebra, basic geometry, sets & data', exam: 'UASA / School assessment' },
    2: { stage: 'Lower Secondary', focus: 'Factorisation, formulae, polygons, circles, coordinates & graphs', exam: 'UASA / School assessment' },
    3: { stage: 'Lower Secondary', focus: 'Indices, standard form, consumer math, trigonometry & straight lines', exam: 'MPTg3 / School assessment' },
    4: { stage: 'Upper Secondary', focus: 'Quadratics, number bases, logic, sets, graphs, statistics & probability', exam: 'SPM 1449 foundation' },
    5: { stage: 'Upper Secondary', focus: 'Variation, matrices, consumer math, transformations & modelling', exam: 'SPM 1449 exam focus' },
  },
  bm: {
    1: { stage: 'Menengah Rendah', focus: 'Asas nombor, algebra, geometri asas, set & data', exam: 'UASA / Penilaian sekolah' },
    2: { stage: 'Menengah Rendah', focus: 'Pemfaktoran, rumus, poligon, bulatan, koordinat & graf', exam: 'UASA / Penilaian sekolah' },
    3: { stage: 'Menengah Rendah', focus: 'Indeks, bentuk piawai, matematik pengguna, trigonometri & garis lurus', exam: 'MPTg3 / Penilaian sekolah' },
    4: { stage: 'Menengah Atas', focus: 'Kuadratik, asas nombor, logik, set, graf, statistik & kebarangkalian', exam: 'Asas SPM 1449' },
    5: { stage: 'Menengah Atas', focus: 'Ubahan, matriks, matematik pengguna, transformasi & pemodelan', exam: 'Fokus peperiksaan SPM 1449' },
  },
};

export const AREA_BM: Record<string, string> = {
  'Numbers & Operations': 'Nombor & Operasi',
  'Relationship & Algebra': 'Perhubungan & Algebra',
  'Measurement & Geometry': 'Sukatan & Geometri',
  'Discrete Mathematics': 'Matematik Diskret',
  'Statistics & Probability': 'Statistik & Kebarangkalian',
};

export const areaName = (area: string, lang: Lang): string =>
  lang === 'bm' ? (AREA_BM[area] ?? area) : area;

export const formLabel = (form: number, lang: Lang): string =>
  `${lang === 'bm' ? BM.formShort : EN.formShort} ${form}`;


export const FORMULA_BM: Record<string, string> = {
  'Same-sign division': 'Pembahagian tanda sama',
  'Different-sign division': 'Pembahagian tanda berbeza',
  'Fraction addition': 'Penambahan pecahan',
  'HCF × LCM': 'FSTB × GSTK',
  'Prime factor form': 'Bentuk faktor perdana',
  'Square root': 'Punca kuasa dua',
  'Cube root': 'Punca kuasa tiga',
  'Perfect squares': 'Kuasa dua sempurna',
  'Proportion': 'Kadaran',
  'Unit rate': 'Kadar unit',
  'Ratio split': 'Pembahagian nisbah',
  'Distributive law': 'Hukum taburan',
  'Collect like terms': 'Mengumpul sebutan serupa',
  'One variable': 'Satu pemboleh ubah',
  'Elimination': 'Penghapusan',
  'Negative multiplier': 'Pekali negatif',
  'Interval notation': 'Tatatanda selang',
  'Angles on a straight line': 'Sudut pada garis lurus',
  'Vertically opposite': 'Sudut bertentangan bucu',
  'Co-interior angles': 'Sudut dalaman sebelah',
  'Triangle angle sum': 'Hasil tambah sudut segi tiga',
  'Exterior angle of triangle': 'Sudut peluaran segi tiga',
  'Quadrilateral angle sum': 'Hasil tambah sudut sisi empat',
  'Triangle': 'Segi tiga',
  'Parallelogram': 'Segi selesej',
  'Trapezium': 'Trapezium',
  'Kite': 'Layang-layang',
  'Complement': 'Pelengkap',
  'Element notation': 'Tatatanda unsur',
  'Pie chart angle': 'Sudut carta pai',
  'Tally total': 'Jumlah gunggu',
  "Pythagoras' theorem": 'Teorem Pythagoras',
  'Shorter side': 'Sisi lebih pendek',
  'Pythagorean triples': 'Tripel Pythagoras',
  'Arithmetic sequence': 'Jujukan aritmetik',
  'Geometric sequence': 'Jujukan geometri',
  'Common difference': 'Beza sepunya',
  'Common factor': 'Faktor sepunya',
  'Difference of two squares': 'Beza dua kuasa dua',
  'Quadratic': 'Kuadratik',
  'Rectangle': 'Segi empat tepat',
  'Speed': 'Laju',
  'Subject change': 'Pertukaran perkara',
  'Interior angle sum': 'Hasil tambah sudut pedalaman',
  'Exterior angle sum': 'Hasil tambah sudut peluaran',
  'Regular polygon': 'Poligon sekata',
  'Circumference': 'Lilitan',
  'Area': 'Luas',
  'Chord length': 'Panjang perentas',
  'Cylinder': 'Silinder',
  'Cone': 'Kon',
  'Sphere': 'Sfera',
  'Prism': 'Prisma',
  'Distance': 'Jarak',
  'Midpoint': 'Titik tengah',
  'Linear function': 'Fungsi linear',
  'Quadratic function': 'Fungsi kuadratik',
  'Average speed': 'Laju purata',
  'Acceleration': 'Pecutan',
  'Conversion': 'Penukaran',
  'Gradient': 'Kecerunan',
  'Gradient-intercept form': 'Bentuk kecerunan–pintasan',
  'Perpendicular lines': 'Garis serenjang',
  'Translation': 'Translasi',
  'Reflection in x-axis': 'Pantulan pada paksi-x',
  'Rotation 90° ACW': 'Putaran 90° lawan jam',
  'Mean': 'Min',
  'Mean from frequency': 'Min daripada frekuensi',
  'Missing value': 'Nilai yang hilang',
  'Theoretical probability': 'Kebarangkalian teori',
  'Experimental probability': 'Kebarangkalian eksperimen',
  'Product / Quotient': 'Hasil darab / Hasil bahagi',
  'Power of power': 'Kuasa bagi kuasa',
  'Negative & zero': 'Negatif & sifar',
  'Fractional index': 'Indeks pecahan',
  'Standard form': 'Bentuk piawai',
  'Moving decimal left k places': 'Menggerakkan titik perpuluhan k tempat ke kiri',
  'Moving decimal right k places': 'Menggerakkan titik perpuluhan k tempat ke kanan',
  'Simple interest': 'Faedah mudah',
  'Compound amount': 'Jumlah kompaun',
  'Average cost per share': 'Purata kos setiap saham',
  'Scale': 'Skala',
  'Actual length': 'Ukuran sebenar',
  'Area scale': 'Skala luas',
  'SOH': 'SOH',
  'CAH': 'CAH',
  'TOA': 'TOA',
  'Pythagorean identity': 'Identiti Pythagoras',
  'Centre vs circumference': 'Pusat lawan lilitan',
  'Angle in semicircle': 'Sudut dalam semibulatan',
  'Cyclic quadrilateral': 'Sisi empat kitaran',
  'Views': 'Pandangan',
  'Projection rule': 'Peraturan unjuran',
  'Circle locus': 'Lokus bulatan',
  'Perpendicular bisector': 'Pembahagi dua serenjang',
  'Angle bisectors': 'Pembahagi dua sudut',
  'Gradient-intercept': 'Kecerunan–pintasan',
  'Through a point': 'Melalui satu titik',
  'Parallel / Perpendicular': 'Selari / Serenjang',
  'Quadratic formula': 'Rumus kuadratik',
  'Axis of symmetry': 'Paksi simetri',
  'Discriminant': 'Pembeza',
  'Completing the square': 'Melengkapkan kuasa dua',
  'Base b expansion': 'Kembangan asas b',
  'Binary place values': 'Nilai tempat perduaan',
  'Implication': 'Implikasi',
  'Contrapositive': 'Kontrapositif',
  'Converse': 'Akas',
  "De Morgan's law": 'Hukum De Morgan',
  'Union': 'Kesatuan',
  'Three sets': 'Tiga set',
  'Complement of union': 'Pelengkap kesatuan',
  'Handshaking lemma': 'Lema jabat tangan',
  'Euler circuit': 'Kitaran Euler',
  'Euler trail': 'Laluan Euler',
  'Boundary line': 'Garis sempadan',
  'Test point rule': 'Peraturan titik ujian',
  'Distance–time gradient': 'Kecerunan jarak–masa',
  'Speed–time gradient': 'Kecerunan laju–masa',
  'Speed–time area': 'Luas laju–masa',
  'Range': 'Julat',
  'Interquartile range': 'Julat antara kuartil',
  'Variance': 'Varians',
  'Standard deviation': 'Sisihan piawai',
  'General addition': 'Penambahan am',
  'Independent events': 'Peristiwa tak bersandar',
  'Conditional probability': 'Kebarangkalian bersyarat',
  'Budget balance': 'Baki bajet',
  'Total repayment': 'Jumlah bayaran balik',
  'Interest charged': 'Faedah dikenakan',
  'Direct variation': 'Ubahan langsung',
  'Inverse variation': 'Ubahan songsang',
  'Direct with square': 'Ubahan langsung dengan kuasa dua',
  'Joint variation': 'Ubahan bergabung',
  'Matrix product': 'Hasil darab matriks',
  'Identity matrix': 'Matriks identiti',
  '2×2 determinant': 'Penentu 2×2',
  '2×2 inverse': 'Songsangan 2×2',
  'Premium total': 'Jumlah premium',
  'Insurer share': 'Bahagian penanggung insurans',
  'Policyholder share': 'Bahagian pemegang polisi',
  'Chargeable income': 'Pendapatan bercukai',
  'Tax on amount': 'Cukai ke atas jumlah',
  'Price including tax': 'Harga termasuk cukai',
  'Enlargement': 'Pembesaran',
  'Volume scale': 'Skala isi padu',
  'Tangent identity': 'Identiti tangen',
  'Special angles': 'Sudut khas',
  'Periods': 'Tempoh',
  'Grouped mean': 'Min data terkumpul',
  'Grouped variance': 'Varians data terkumpul',
  'Ogive reading': 'Pembacaan ogif',
  'Linear model': 'Model linear',
  'Quadratic model': 'Model kuadratik',
  'Optimisation': 'Pengoptimuman',
};

export const formulaName = (name: string, lang: Lang): string =>
  lang === 'bm' ? (FORMULA_BM[name] ?? name) : name;

const NOTE_BM: Record<string, string> = {
  '1 km/h = 1000/3600 m/s': '1 km/j = 1000/3600 m/s',
  'A = cross-section area': 'A = luas keratan rentas',
  'About the origin O': 'Tentang asalan O',
  'All angles sum to 360°': 'Semua sudut berjumlah 360°',
  'All triangles': 'Semua segi tiga',
  'Check T₃ − T₂ = d too': 'Semak juga T₃ − T₂ = d',
  'Check in both original equations': 'Semak dalam kedua-dua persamaan asal',
  'Combine coefficients only': 'Gabungkan pekali sahaja',
  'Common units: km/h, m/s': 'Unit lazim: km/j, m/s',
  'Compounded once per period for n periods': 'Dikompaun sekali setiap tempoh selama n tempoh',
  'Constant rate m, starting value c': 'Kadar malar m, nilai permulaan c',
  'Cross multiplication': 'Pendaraban silang',
  'D > 0: 2 roots; D = 0: 1 root; D < 0: none': 'D > 0: 2 punca; D = 0: 1 punca; D < 0: tiada punca nyata',
  'Diameter subtends right angle': 'Diameter mencangkum sudut tegak',
  'Elements not in A': 'Unsur yang bukan dalam A',
  'Equal angles at an intersection': 'Sudut sama pada titik persilangan',
  'Equally likely outcomes': 'Kesudahan sama mungkin',
  'Exists when ad − bc ≠ 0': 'Wujud apabila ad − bc ≠ 0',
  'Expand brackets': 'Kembangkan kurungan',
  'Exterior + adjacent interior = 180°': 'Sudut peluaran + sudut pedalaman bersebelahan = 180°',
  'Find a common denominator first': 'Cari penyebut sepunya dahulu',
  'For A = [[a, b], [c, d]]': 'Bagi A = [[a, b], [c, d]]',
  'For any two positive integers': 'Bagi mana-mana dua integer positif',
  'Height ⊥ base': 'Tinggi ⊥ tapak',
  'I has 1s on diagonal, 0s elsewhere': 'I mempunyai 1 pada pepenjuru, 0 di tempat lain',
  'Large number': 'Nombor besar',
  'Linear pair': 'Pasangan linear',
  'Maximum when a < 0': 'Maksimum apabila a < 0',
  'Memorise up to 20² = 400': 'Hafal sehingga 20² = 400',
  'Negative reciprocal': 'Salingan negatif',
  'Negative ÷ negative = positive': 'Negatif ÷ negatif = positif',
  'Negative ÷ positive = negative': 'Negatif ÷ positif = negatif',
  'Parallel lines cut by transversal': 'Garis selari dipotong oleh garis rentas lintang',
  'Perimeter = sum of 3 sides': 'Perimeter = hasil tambah 3 sisi',
  'Principal square root is non-negative': 'Punca kuasa dua utama ialah bukan negatif',
  'Product of diagonals ÷ 2': 'Hasil darab pepenjuru ÷ 2',
  'Projectile height under gravity (m/s)': 'Tinggi projektil di bawah graviti (m/s)',
  'Reverse the inequality sign!': 'Songsangkan tanda ketaksamaan!',
  'Row × column': 'Baris × lajur',
  'Same arc': 'Lengkok yang sama',
  'Share in the ratio a : b': 'Bahagi dalam nisbah a : b',
  'Small number': 'Nombor kecil',
  'Solid for ≤, ≥ ; dashed for <, >': 'Garis padu untuk ≤, ≥ ; garis putus-putus untuk <, >',
  'Split into two triangles': 'Bahagikan kepada dua segi tiga',
  'Subject to sum insured': 'Tertakluk kepada jumlah diinsuranskan',
  'Subtract then square root': 'Tolak kemudian punca kuasakan dua',
  'Use repeated division by primes': 'Guna pembahagian berulang dengan nombor perdana',
  'Useful common triples': 'Tripel lazim yang berguna',
  'Works for negative a too': 'Berfungsi untuk a negatif juga',
  'a = first term, d = common difference': 'a = sebutan pertama, d = beza sepunya',
  'a ≠ 0': 'a ≠ 0',
  'a ≠ 0; axis of symmetry x = −b/(2a)': 'a ≠ 0; paksi simetri x = −b/(2a)',
  'a, b = parallel sides': 'a, b = sisi selari',
  'c = hypotenuse': 'c = hipotenus',
  'c = where line crosses y-axis': 'c = titik garis memotong paksi-y',
  'd = distance from centre to chord': 'd = jarak dari pusat ke perentas',
  'e.g. RM per item, km per hour': 'cth: RM setiap item, km sejam',
  'k = scale factor': 'k = faktor skala',
  'l = slant height': 'l = sendeng',
  'm = gradient, c = y-intercept': 'm = kecerunan, c = pintasan-y',
};

export const noteText = (note: string | undefined, lang: Lang): string | undefined => {
  if (!note) return undefined;
  return lang === 'bm' ? (NOTE_BM[note] ?? note) : note;
};

const EXAMPLE_TITLE_BM: Record<string, string> = {
  'Operations on integers': 'Operasi ke atas integer',
  'Fractions': 'Pecahan',
  'HCF & LCM': 'FSTB & GSTK',
  'Prime factorisation': 'Pemfaktoran perdana',
  'Sharing in a ratio': 'Pembahagian dalam nisbah',
  'Simplify': 'Permudahkan',
  'One variable': 'Satu pemboleh ubah',
  'Simultaneous equations': 'Persamaan linear serentak',
  'Reversing the sign': 'Menyongsangkan tanda',
  'Parallel lines': 'Garis selari',
  'Isosceles triangle': 'Segi tiga sama kaki',
  'Trapezium': 'Trapezium',
  'Complement': 'Pelengkap',
  'Pie chart angle': 'Sudut carta pai',
  'Find the hypotenuse': 'Cari hipotenus',
  'Arithmetic nth term': 'Sebutan ke-n jujukan aritmetik',
  'Quadratic factorisation': 'Pemfaktoran kuadratik',
  'Algebraic fraction': 'Pecahan algebra',
  'Change the subject': 'Menukar perkara rumus',
  'Regular polygon': 'Poligon sekata',
  'Chord': 'Perentas',
  'Cylinder volume': 'Isi padu silinder',
  'Distance and midpoint': 'Jarak dan titik tengah',
  'Table of values': 'Jadual nilai',
  'Average speed': 'Laju purata',
  'Gradient from two points': 'Kecerunan daripada dua titik',
  'Composite description': 'Huraian gabungan',
  'Median and mean': 'Median dan min',
  'Dice': 'Dadu',
  'Simplify indices': 'Permudahkan indeks',
  'Standard form': 'Bentuk piawai',
  'Simple & compound interest': 'Faedah mudah & kompaun',
  'Scale drawing': 'Lukisan berskala',
  'Find an angle': 'Cari sudut',
  'Angles in a circle': 'Sudut dalam bulatan',
  'Draw a plan': 'Lukis pelan',
  'Two loci': 'Dua lokus',
  'Gradient & intercept': 'Kecerunan & pintasan',
  'Roots by factorisation': 'Punca dengan pemfaktoran',
  'Quadratic formula': 'Rumus kuadratik',
  'Base conversion': 'Penukaran asas',
  'Truth value': 'Nilai kebenaran',
  'Argument': 'Hujah',
  'Three-set problem': 'Masalah tiga set',
  'Degree sum': 'Hasil tambah darjah',
  'Shade a region': 'Lorek rantau',
  'Distance-time graph': 'Graf jarak-masa',
  'Speed-time graph': 'Graf laju-masa',
  'Grouped data': 'Data terkumpul',
  'Box plot values': 'Nilai plot kotak',
  'Addition rule': 'Petua penambahan',
  'Taxable income': 'Pendapatan bercukai',
  'Direct variation': 'Ubahan langsung',
  'Inverse & joint variation': 'Ubahan songsang & bergabung',
  'Solve with inverse': 'Selesaikan dengan songsangan',
  'Co-insurance': 'Ko-insurans',
  'Progressive tax': 'Cukai progresif',
  'Combined transformation': 'Gabungan transformasi',
  'Solve a trig equation': 'Selesaikan persamaan trigonometri',
  'Grouped mean': 'Min data terkumpul',
  'Optimisation': 'Pengoptimuman',
  'Quadratic model': 'Model kuadratik',
  'Matrix multiplication': 'Pendaraban matriks',
  'Inverse matrix': 'Matriks songsangan',
  'Direct': 'Langsung',
  'Inverse': 'Songsang',
  'Trig ratio': 'Nisbah trigonometri',
  'Cosine graph': 'Graf kosinus',
};

export const exampleTitle = (title: string, lang: Lang): string => {
  const m = title.match(/^(Contoh\s+(\d+)):\s*(.+)$/);
  if (!m) return localizeText(title, lang);
  if (lang === 'en') return `Example ${m[2]}: ${m[3]}`;
  const bm = EXAMPLE_TITLE_BM[m[3]];
  return `Contoh ${m[2]}: ${bm ?? localizeText(m[3], 'bm')}`;
};

// Best-effort BM localisation for authored content (objectives, steps, questions).
// Keeps maths/symbols intact; falls back to original text when no rule matches.
const BM_PHRASES: Array<[RegExp, string]> = [
  [/\bFind the value of\b/gi, 'Cari nilai bagi'],
  [/\bFind the values of\b/gi, 'Cari nilai-nilai bagi'],
  [/\bFind the midpoint of\b/gi, 'Cari titik tengah bagi'],
  [/\bFind the gradient of\b/gi, 'Cari kecerunan bagi'],
  [/\bFind the distance between\b/gi, 'Cari jarak antara'],
  [/\bFind the area of\b/gi, 'Cari luas bagi'],
  [/\bFind the perimeter of\b/gi, 'Cari perimeter bagi'],
  [/\bFind the volume of\b/gi, 'Cari isi padu bagi'],
  [/\bFind the surface area of\b/gi, 'Cari luas permukaan bagi'],
  [/\bFind the mean of\b/gi, 'Cari min bagi'],
  [/\bFind the median of\b/gi, 'Cari median bagi'],
  [/\bFind the mode of\b/gi, 'Cari mod bagi'],
  [/\bFind the range of\b/gi, 'Cari julat bagi'],
  [/\bFind the probability that\b/gi, 'Cari kebarangkalian bahawa'],
  [/\bFind the probability of\b/gi, 'Cari kebarangkalian bagi'],
  [/\bFind the minimum point of\b/gi, 'Cari titik minimum bagi'],
  [/\bFind the maximum point of\b/gi, 'Cari titik maksimum bagi'],
  [/\bFind the minimum value of\b/gi, 'Cari nilai minimum bagi'],
  [/\bFind the maximum value of\b/gi, 'Cari nilai maksimum bagi'],
  [/\bFind the equation of\b/gi, 'Cari persamaan bagi'],
  [/\bFind the coordinates of\b/gi, 'Cari koordinat bagi'],
  [/\bFind the length of\b/gi, 'Cari panjang bagi'],
  [/\bFind the size of\b/gi, 'Cari saiz bagi'],
  [/\bFind the angle\b/gi, 'Cari sudut'],
  [/\bFind the sum of\b/gi, 'Cari hasil tambah bagi'],
  [/\bFind the product of\b/gi, 'Cari hasil darab bagi'],
  [/\bFind the value\b/gi, 'Cari nilai'],
  [/\bFind\b/gi, 'Cari'],
  [/\bSolve the simultaneous equations\b/gi, 'Selesaikan persamaan linear serentak'],
  [/\bSolve the following simultaneous equations\b/gi, 'Selesaikan persamaan linear serentak berikut'],
  [/\bSolve the equation\b/gi, 'Selesaikan persamaan'],
  [/\bSolve the inequality\b/gi, 'Selesaikan ketaksamaan'],
  [/\bSolve for\b/gi, 'Selesaikan bagi'],
  [/\bSolve\b/gi, 'Selesaikan'],
  [/\bCalculate the value of\b/gi, 'Hitung nilai bagi'],
  [/\bCalculate the area of\b/gi, 'Hitung luas bagi'],
  [/\bCalculate the volume of\b/gi, 'Hitung isi padu bagi'],
  [/\bCalculate the mean\b/gi, 'Hitung min'],
  [/\bCalculate\b/gi, 'Hitung'],
  [/\bEvaluate\b/gi, 'Nilaikan'],
  [/\bSimplify\b/gi, 'Permudahkan'],
  [/\bExpress\b/gi, 'Ungkapkan'],
  [/\bDetermine whether\b/gi, 'Tentukan sama ada'],
  [/\bDetermine the value of\b/gi, 'Tentukan nilai bagi'],
  [/\bDetermine\b/gi, 'Tentukan'],
  [/\bState whether\b/gi, 'Nyatakan sama ada'],
  [/\bState the value of\b/gi, 'Nyatakan nilai bagi'],
  [/\bState\b/gi, 'Nyatakan'],
  [/\bWrite down\b/gi, 'Tulis'],
  [/\bWrite the equation of\b/gi, 'Tulis persamaan bagi'],
  [/\bWrite\b/gi, 'Tulis'],
  [/\bGiven that\b/gi, 'Diberi bahawa'],
  [/\bGiven\b/gi, 'Diberi'],
  [/\bHence\b/gi, 'Seterusnya'],
  [/\bTherefore\b/gi, 'Maka'],
  [/\bThus\b/gi, 'Maka'],
  [/\bShow that\b/gi, 'Tunjukkan bahawa'],
  [/\bProve that\b/gi, 'Buktikan bahawa'],
  [/\bFactorise completely\b/gi, 'Faktorkan selengkapnya'],
  [/\bFactorise\b/gi, 'Faktorkan'],
  [/\bExpand and simplify\b/gi, 'Kembangkan dan permudahkan'],
  [/\bExpand\b/gi, 'Kembangkan'],
  [/\bRound off\b/gi, 'Bundarkan'],
  [/\bRound your answer\b/gi, 'Bundarkan jawapan anda'],
  [/\bConvert\b/gi, 'Tukarkan'],
  [/\bSketch the graph of\b/gi, 'Lakar graf bagi'],
  [/\bSketch\b/gi, 'Lakar'],
  [/\bDraw the graph of\b/gi, 'Lukis graf bagi'],
  [/\bDraw\b/gi, 'Lukis'],
  [/\bList all\b/gi, 'Senaraikan semua'],
  [/\bList\b/gi, 'Senaraikan'],
  [/\bComplete the table\b/gi, 'Lengkapkan jadual'],
  [/\bWhich of the following\b/gi, 'Antara berikut, yang manakah'],
  [/\bWhat is the probability\b/gi, 'Apakah kebarangkalian'],
  [/\bWhat is the value of\b/gi, 'Apakah nilai bagi'],
  [/\bWhat is\b/gi, 'Apakah'],
  [/\bHow many\b/gi, 'Berapakah bilangan'],
  [/\bHow much\b/gi, 'Berapakah'],
  [/\bGive your answer\b/gi, 'Berikan jawapan anda'],
  [/\bcorrect to\b/gi, 'betul kepada'],
  [/\bnearest\b/gi, 'terdekat'],
  [/\bdecimal places\b/gi, 'tempat perpuluhan'],
  [/\bdecimal place\b/gi, 'tempat perpuluhan'],
  [/\bsignificant figures\b/gi, 'angka bererti'],
  [/\bsignificant figure\b/gi, 'angka bererti'],
  [/\bin terms of\b/gi, 'dalam sebutan'],
  [/\bin the form\b/gi, 'dalam bentuk'],
  [/\bthe value of\b/gi, 'nilai bagi'],
  [/\bthe equation of\b/gi, 'persamaan bagi'],
  [/\bthe gradient of\b/gi, 'kecerunan bagi'],
  [/\bthe area of\b/gi, 'luas bagi'],
  [/\bthe volume of\b/gi, 'isi padu bagi'],
  [/\bthe perimeter of\b/gi, 'perimeter bagi'],
  [/\bthe length of\b/gi, 'panjang bagi'],
  [/\bthe midpoint of\b/gi, 'titik tengah bagi'],
  [/\bthe distance between\b/gi, 'jarak antara'],
  [/\bthe probability that\b/gi, 'kebarangkalian bahawa'],
  [/\bthe mean of\b/gi, 'min bagi'],
  [/\bthe median of\b/gi, 'median bagi'],
  [/\bthe mode of\b/gi, 'mod bagi'],
  [/\bthe range of\b/gi, 'julat bagi'],
  [/\bthe minimum point\b/gi, 'titik minimum'],
  [/\bthe maximum point\b/gi, 'titik maksimum'],
  [/\baxis of symmetry\b/gi, 'paksi simetri'],
  [/\bis rolled\b/gi, 'dilambung'],
  [/\bis tossed\b/gi, 'dilambung'],
  [/\bis chosen at random\b/gi, 'dipilih secara rawak'],
  [/\bat random\b/gi, 'secara rawak'],
  [/\ba fair dice\b/gi, 'sebiji dadu adil'],
  [/\ba fair coin\b/gi, 'sekeping duit syiling adil'],
  [/\bright-angled triangle\b/gi, 'segi tiga bersudut tegak'],
  [/\bright triangle\b/gi, 'segi tiga bersudut tegak'],
  [/\bstraight line\b/gi, 'garis lurus'],
  [/\bnumber line\b/gi, 'garis nombor'],
  [/\bparallel lines\b/gi, 'garis selari'],
  [/\bperpendicular\b/gi, 'berserenjang'],
  [/\brespectively\b/gi, 'masing-masing'],
  [/\bA map has scale\b/gi, 'Sebuah peta mempunyai skala'],
  [/\bA scale drawing\b/gi, 'Lukisan berskala'],
  [/\bscale drawing\b/gi, 'lukisan berskala'],
  [/\bactual length\b/gi, 'panjang sebenar'],
  [/\bactual distance\b/gi, 'jarak sebenar'],
  [/\bactual area\b/gi, 'luas sebenar'],
  [/\bA fair dice is rolled\b/gi, 'Sebiji dadu adil dilambung'],
  [/\bA fair coin is tossed\b/gi, 'Sekeping duit syiling adil dilambung'],
  [/\bA card is chosen at random\b/gi, 'Sekeping kad dipilih secara rawak'],
  [/\bchosen at random\b/gi, 'dipilih secara rawak'],
  [/\bis drawn at random\b/gi, 'dipilih secara rawak'],
  [/\bA bag contains\b/gi, 'Sebuah beg mengandungi'],
  [/\bA box contains\b/gi, 'Sebuah kotak mengandungi'],
  [/\bred balls?\b/gi, 'bola merah'],
  [/\bblue balls?\b/gi, 'bola biru'],
  [/\bgreen balls?\b/gi, 'bola hijau'],
  [/\bwhite balls?\b/gi, 'bola putih'],
  [/\bblack balls?\b/gi, 'bola hitam'],
  [/\byellow balls?\b/gi, 'bola kuning'],
  [/\bFind the coordinates of the image of\b/gi, 'Cari koordinat imej bagi'],
  [/\bimage of\b/gi, 'imej bagi'],
  [/\bunder reflection\b/gi, 'di bawah pantulan'],
  [/\bunder rotation\b/gi, 'di bawah putaran'],
  [/\bunder translation\b/gi, 'di bawah translasi'],
  [/\bunder enlargement\b/gi, 'di bawah pembesaran'],
  [/\bclockwise\b/gi, 'ikut arah jam'],
  [/\banticlockwise\b/gi, 'lawan arah jam'],
  [/\babout the origin\b/gi, 'pada asalan'],
  [/\babout the point\b/gi, 'pada titik'],
  [/\baxis of reflection\b/gi, 'paksi pantulan'],
  [/\bcentre of enlargement\b/gi, 'pusat pembesaran'],
  [/\bscale factor\b/gi, 'faktor skala'],
  [/\bGive your answer correct to\b/gi, 'Berikan jawapan anda betul kepada'],
  [/\bGive your answer in\b/gi, 'Berikan jawapan anda dalam'],
  [/\bAnswer:\s*/g, 'Jawapan: '],
  [/\bStep\s+(\d+)/g, 'Langkah $1'],
  [/\bis not\b/gi, 'bukan'],
  [/\bare not\b/gi, 'bukan'],
  [/\bdoes not\b/gi, 'tidak'],
  [/\bdo not\b/gi, 'jangan'],
  [/\bcannot\b/gi, 'tidak boleh'],
  [/\bkm\/h\b/g, 'km/j'],
];

export const localizeText = (text: string, lang: Lang): string => {
  if (lang !== 'bm' || !text) return text;
  // Keep strings that are already mostly Malay/symbolic as-is? still apply safe replacements.
  let out = text;
  for (const [pattern, replacement] of BM_PHRASES) {
    out = out.replace(pattern, replacement as any);
  }
  // Handle standalone conjunctions carefully (avoid breaking words like 'Factorise', 'Random', 'Standard')
  out = out.replace(/(\s)\band\b(\s)/gi, '$1dan$2');
  out = out.replace(/(\s)\bor\b(\s)/gi, '$1atau$2');
  return out;
};


export const levelName = (level: 'Asas' | 'Pertengahan' | 'KBAT' | 'Semua', lang: Lang): string => {
  if (lang === 'bm') return level;
  if (level === 'Asas') return EN.levelAsas;
  if (level === 'Pertengahan') return EN.levelPertengahan;
  if (level === 'KBAT') return EN.levelKbat;
  return EN.all;
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(loadLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    saveLang(next);
    try {
      document.documentElement.lang = next === 'bm' ? 'ms-MY' : 'en-MY';
    } catch {
      // ignore in non-browser environments
    }
  }, []);

  useEffect(() => {
    try {
      document.documentElement.lang = lang === 'bm' ? 'ms-MY' : 'en-MY';
    } catch {
      // ignore
    }
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'bm' : 'en');
  }, [lang, setLang]);

  const t = useCallback(
    (key: MessageKey, vars?: Record<string, string | number>) => translate(lang, key, vars),
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, toggleLang, t }), [lang, setLang, toggleLang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider');
  return ctx;
}
