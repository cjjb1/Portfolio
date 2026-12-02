# Connect English

## Project

Connect English is an installable mobile PWA for practicing English with study cards. The production site runs on [Render](https://englishapp-i6jf.onrender.com/). The app includes search, filters, favorites, on-demand translation, pronunciation and continuous playback.

## Study catalog

| Section | Cards |
| --- | ---: |
| Original phrases across 80 categories | 2,010 |
| Sentence building | 300 |
| Verb tenses | 600 |
| Vocabulary | 2,000 |
| Questions and answers | 1,100 |
| **Total** | **6,010** |

The last four sections come from the A2–B1 workbook. Vocabulary entries without a translation are marked as pending.

## Architecture

Render serves `dist` as a static site. The browser loads HTML, JavaScript, Tailwind CSS and bundled study data. The Web Speech API uses available device voices. `localStorage` stores position by section, favorites and voice preferences. `IndexedDB` stores sessions to calculate cumulative study time.

[View system flow](flujo-general-en.svg) · [Download Mermaid](flujo-general-en.mmd)

## Functional modules

| File | Module | Responsibility |
| --- | --- | --- |
| `index.html` | Mobile menu and interface | Presents five sections, study controls and access to installation. |
| `app.js` | Study engine | Filters cards, reveals translations, manages favorites and resumes each section. Integrates the Web Speech API for individual and hands-free playback. |
| `data.js` | Categorized phrases | Contains 2,010 phrases and translations across 80 categories. |
| `manual-data.js` | A2–B1 workbook cards | Contains 4,000 items for sentence building, verb tenses, vocabulary and questions with model answers where applicable. |
| `import_manual.py` | Content importer | Converts the Excel workbook into JavaScript data ready for the app. |
| `usage-timer.js` | Study time | Counts time while the app is visible or hands-free mode is active and persists cumulative time in IndexedDB. |
| `pwa.js` | Installation and update prompt | Handles browser-provided installation and offers to activate a downloaded update. |
| `sw.js` | Offline cache | Precaches the interface, fonts, icons and study cards to serve a consistent offline version. |
| `build.cjs` | Build and versioning | Prepares public assets in dist and derives the cache key from the release version and published files. |

## Study and delivery workflow

1. The learner opens a section and can resume, restart or select cards with search and filters.
2. The learner reads or listens in English and reveals the Spanish translation as needed. Hands-free mode alternates the languages and advances through cards.
3. The app keeps progress on the device. Study time counts while the app is visible or hands-free mode is active.
4. On the first online load, the service worker prepares the interface and cards for offline study. Voice availability depends on the browser and device.
5. Node.js builds `dist` and creates a cache key based on the version and release content. Render publishes the files and the interface offers available updates.

The Python importer creates `manual-data.js` from the A2–B1 Excel workbook. The workbook, importer and auxiliary MP3 tracks stay in the application repository. The PWA uses device voices for pronunciation.

## Editable diagrams

- [PWA architecture](arquitectura-en.mmd)
- [Five study sections](catalogo-en.mmd)
- [Flashcards and review](tarjetas-en.mmd)
- [Pronunciation and hands-free](pronunciacion-en.mmd)
- [Progress and study time](progreso-en.mmd)
- [Installation and offline study](offline-en.mmd)
- [From workbook to study cards](contenido-en.mmd)
- [Deployment and updates](despliegue-en.mmd)
