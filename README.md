# Matematik KSSM · Form 1–5 (Offline Android App)

An offline-first study companion for Malaysian secondary school students following the **KSSM Mathematics (Matematik)** syllabus, Forms 1–5. It combines textbook-style notes and an exercise book with step-by-step solutions in a single Android app — no login, no internet required after installation.

## Coverage

All **53 official DSKP KSSM Mathematics chapters**:

| Form | Chapters | Focus |
| --- | --- | --- |
| Form 1 | 13 | Rational numbers, factors/multiples, squares & roots, ratio/rate, algebra, linear equations & inequalities, lines/angles, polygons, perimeter & area, sets, data handling, Pythagoras |
| Form 2 | 13 | Patterns & sequences, factorisation & algebraic fractions, formulae, polygons, circles, 3D shapes, coordinates, graphs of functions, speed & acceleration, gradient, isometric transformations, central tendency, simple probability |
| Form 3 | 9 | Indices, standard form, savings/investment/credit, scale drawings, trigonometric ratios, angles & tangents of circles, plans & elevations, loci, straight lines |
| Form 4 | 10 | Quadratic functions/equations, number bases, logical reasoning, operations on sets, graph theory, linear inequalities in two variables, graphs of motion, dispersion (ungrouped), combined probability, financial management |
| Form 5 | 8 | Variation, matrices, insurance, taxation, congruency/enlargement/transformations, trigonometric ratios & graphs, dispersion (grouped), mathematical modelling |

## Features

- **Buku Teks** — learning objectives, key concepts, formula boxes, worked examples (`Contoh`), common mistakes/tips, and BM/EN glossary for every chapter.
- **Buku Latihan** — questions graded *Asas*, *Pertengahan* and *KBAT* (multiple choice & short answer), an auto-saved working-space scratchpad, hints, instant answer check, and full step-by-step `Penyelesaian`.
- **Senarai Rumus** — searchable formula sheet across all 53 chapters, with links back to the textbook topic.
- **Progres** — local XP, chapter completion, solved-question count, streaks, attempt history, and a review queue of missed questions. Saved in `localStorage` on the device; no account needed.
- **Offline** — bundled web assets plus a service worker for PWA/offline use.
- **Android APK** — built automatically by GitHub Actions with Capacitor.

> **Disclaimer:** This is an independent study aid based on the DSKP KSSM Matematik syllabus. It is not an official KPM/BPK textbook. Always confirm current exam specifications and tax/relief rates with your school, MPM or LHDN.

## Build locally

Requires Node.js 24+ and (for Android) JDK 21 + Android SDK.

```bash
npm ci
npm run build        # TypeScript check + Vite production build
npm run cap:sync     # copy web assets into android/app/src/main/assets
cd android && ./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

`npm run icons` regenerates PWA and Android launcher icons.

## GitHub Actions

Pushing to `main` runs `.github/workflows/build-android.yml`, which installs Node 24, JDK 21 and the Android SDK, builds the web app, syncs Capacitor, runs `assembleDebug`, and uploads the APK as the `math-kssm-apk` artifact.
