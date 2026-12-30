# Readora — Interactive Reading Comprehension & Learning

Readora is a modern, responsive web application focused on improving reading comprehension, vocabulary mastery, and active-recall learning.

## Key Features
- **Landing Page & Library**: Hero overview, feature highlights, and a searchable/filterable reading comprehension card library organized by **Category**, **Topic**, **Difficulty Level** (*Beginner*, *Intermediate*, *Advanced*), and **Saved Cards**.
- **Interactive Reader Workspace**:
  - Learning objectives, full passages, key takeaways, adjustable typography (`A-` / `A+`), Light/Dark theme, and browser text-to-speech (`Listen`).
  - **Contextual Vocabulary**: Highlighted terms with phonetic pronunciation, synonyms, antonyms, examples, and audio playback.
  - **Concepts & Real-World Examples**: Clear explanations paired with real-world applications.
  - **Multi-Mode Quizzes**: Randomized Multiple Choice, True/False, and Fill-in-the-Blank exercises with instant feedback and score summaries.
  - **Personal Study Notes**: Write, edit, save, and delete notes per passage.
- **Personalized Dashboard & Achievements**:
  - Tracks XP, learning streaks, category mastery, quiz accuracy, performance reports, learning history, and printable **Certificates of Reading Mastery**.
- **Administrator Dashboard**:
  - Create, update, delete, and organize reading cards, passages, categories, and quiz questions.
- **Authentication & Persistence**:
  - Salted SHA-256 user registration, login, logout, and profile management backed by **IndexedDB** (`readora_secure_db`) and `localStorage`.

## Local Development & Production Build
```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle into dist/
npm run preview  # Preview production bundle
```

## Deployment
- Automated production builds and GitHub Pages deployment are configured in `.github/workflows/deploy.yml`.
- Built assets are output to `dist/` and can be hosted on GitHub Pages, Vercel, Netlify, or wrapped with Capacitor for Android APK distribution.
