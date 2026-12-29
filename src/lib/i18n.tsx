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
  footerNote: 'Based on DSKP KSSM Mathematics KPM · Independent study aid, not an official textbook.',
} as const;

export type MessageKey = keyof typeof EN;

const BM: Record<MessageKey, string> = {
  // Header & navigation
  brandSub: 'Tingkatan 1–5 · Buku Teks + Latihan',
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
  heroSubtitle: 'Buku teks dan buku latihan bersama dalam satu aplikasi — belajar tanpa internet, tiada log masuk.',
  heroMeta: '{chapters} tajuk rasmi · {questions} soalan latihan · {exam}',
  statXp: 'XP terkumpul',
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
  quickProgressSub: 'Semakan & pencapaian',
  continue: 'Sambung Belajar',
  chapterLabel: 'Tajuk {n} · Form {form}',
  openText: 'Buka teks',
  doExercises: 'Buat latihan',
  disclaimerLabel: 'Nota:',
  disclaimer: 'Aplikasi ini ialah bahan bantu belajar berdasarkan sukatan DSKP KSSM Matematik (F1–F5), bukan buku teks rasmi KPM. Semak spesifikasi peperiksaan terkini dengan sekolah / MPM.',

  // Textbook
  backToChapters: 'Kembali ke senarai tajuk',
  textbookForm: 'Buku Teks · Form {form}',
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
  textbookSubtitle: 'Nota, rumus, contoh kerja dan glosari lengkap mengikut DSKP KSSM Matematik {form}.',
  chaptersCount: '{count} Tajuk',

  // Chapter list / pickers
  doneTag: 'Siap',
  formulaeTag: '{count} rumus',
  examplesTag: '{count} contoh',
  questionsTag: '{count} soalan',
  solvedTag: '{count} soalan ✓',

  // Exercise book
  exercisesTitle: 'Buku Latihan',
  exercisesSubtitle: 'Soalan Asas, Pertengahan & KBAT dengan ruang kerja dan penyelesaian langkah demi langkah.',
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
  reviewQueue: 'Soalan Perlu Semakan',
  resultTitle: 'Hasil Latihan',
  resultLabel: '{score} / {total} betul · {chapter} ({level})',
  resultPerfect: 'Cemerlang! Semua soalan betul.',
  resultGood: 'Bagus! Semak soalan yang tertinggal di bawah.',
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
  formulasSubtitle: 'Semua rumus KSSM Matematik F1–F5 dalam satu tempat. Cari mengikut nama, simbol atau tajuk.',
  searchPlaceholder: 'Cari rumus… cth: pythagoras, kuadratik, sin',
  searchAria: 'Cari rumus',
  allFormsOn: 'Semua Tingkatan (F1–F5) ✓',
  allFormsOff: 'Paparkan semua tingkatan · kini {form}',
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
  footerNote: 'Berdasarkan DSKP KSSM Matematik KPM · Bahan bantu belajar, bukan buku teks rasmi.',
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
