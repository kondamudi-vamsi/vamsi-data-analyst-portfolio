# Vamsi Kondamudi — Data Analyst Portfolio

Responsive personal portfolio built with **React**, **Vite**, and **Lucide React**, positioned exclusively for an entry-level **Data Analyst** career.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Placeholders

1. **Resume PDF:** Replace `public/Vamsi_Kondamudi_Resume.pdf` with your finalized resume PDF (keep the same filename, or update `resumePath` in `src/data/portfolioData.js`).
2. **Project Screenshots & Links:** Open `src/data/portfolioData.js` and edit the fields inside `PROJECTS`:
   - `screenshotUrl`: Set to your real image path (e.g., `'/images/toycraft-dashboard.png'` placed in `public/images/`).
   - `liveUrl`: Set to your live Tableau Public dashboard or notebook/report URL.
   - `githubUrl`: Set to your GitHub repository URL.

## Project Structure

- `index.html` — SEO metadata, Open Graph tags, Google Fonts, and JSON-LD `Person` schema
- `public/Vamsi_Kondamudi_Resume.pdf` — Downloadable placeholder PDF resume (verified details only)
- `src/data/portfolioData.js` — Single editable source of truth for portfolio content
- `src/styles/` — Design tokens, global utilities, and responsive layout styles
- `src/components/` — Reusable section and UI components
- `scripts/generate-placeholder-resume.mjs` — Script that generates the placeholder PDF
