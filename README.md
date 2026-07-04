# InterviewPrep AI — Smart Interview Preparation Platform


Live Preview : https://interviewprep-ai-mocha.vercel.app/



A modern, fully responsive, frontend-only React.js website for interview preparation — built with React Router, Framer Motion and React Icons.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Pages

- `/` — Home (hero, trusted companies, stats, categories, featured questions, AI mock interview showcase, why-choose, roadmaps, success stories carousel, resources, blog, FAQ, newsletter)
- `/question-bank` — searchable & filterable question bank
- `/categories` — all 12 interview categories
- `/mock-interview` — AI mock interview track picker + live session demo
- `/resources` — prep resources grid
- `/blog` — articles
- `/success-stories` — testimonials
- `/contact` — contact form
- `/login`, `/register` — auth screens
- `/about` — mission, values, privacy/terms note
- `/faq` — full FAQ accordion

## Design system

- **Type:** Sora (display) + Inter (body) + IBM Plex Mono (scores/data), loaded from Google Fonts in `index.html`.
- **Palette:** soft sky/blue/purple gradient (`#37B6F6 → #2F6FED → #8B5CF6`) on a warm-white base — tokens live in `src/styles/index.css`.
- **Signature motif:** the "Confidence Ring" (`src/components/ConfidenceRing.jsx`) — an animated circular score ring representing the AI's voice-confidence analysis, reused across the hero, stats, mock interview and testimonials.

## Notes

- This is a frontend-only demo — forms (contact, newsletter, login, register, mock interview) simulate submission with local component state and do not call a real backend.
- Avatar images use `i.pravatar.cc` placeholder portraits; swap in your own assets in `src/data/testimonials.js` before shipping.
- Company names in the "Trusted by" strip are shown as text wordmarks rather than logo assets to avoid bundling third-party trademarked artwork — replace with licensed logo files if needed.
