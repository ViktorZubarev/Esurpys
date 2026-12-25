# Esurpys

> Bilingual (EN / RU) visa and immigration navigator with rule-based eligibility quizzes, side-by-side country comparison, and an optional AI advisor.

**Live demo:** [esurpys.vercel.app](https://esurpys.vercel.app)

## Overview

**Esurpys** helps users explore legal immigration and visa options across **6 countries**:

- **United States** (`/us`) — O-1A, EB-1A, EB-2 NIW, H-1B, L-1, E-2, F-1, and more
- **United Kingdom** (`/uk`) — Skilled Worker, Global Talent, Innovator Founder, Student, Youth Mobility
- **Germany** (`/de`) — EU Blue Card, Chancenkarte points check, Skilled Worker, Ausbildung, Student
- **Canada** (`/ca`) — Express Entry (including French-language draws), PNP, Study Permit, PGWP, IEC
- **Australia** (`/au`) — Subclasses 189, 190, 491, 482, National Innovation (858), 417/462, Student
- **Netherlands** (`/nl`) — Highly Skilled Migrant (IND sponsor tiers), EU Blue Card, Orientation Year, DAFT, Student

## Key Features

- **Rule-Based Eligibility Quizzes:** All 6 country quizzes and the **World Navigator** (`/world-navigator`) run deterministically in the browser with clear **met (`✓`)**, **missing (`○`)**, and **blocker (`!`)** explanations — no AI required.
- **Cross-Quiz Profile Sync:** Overlapping answers saved in `localStorage` automatically pre-fill across the World Navigator and individual country quizzes.
- **Optional AI Visa Advisor:** Powered by Gemini via `/api/ai-advisor` for narrative reviews and 2 short follow-up rounds. If AI is unavailable, all rule-based quizzes and quick calculation continue working normally.
- **Country Guides & Official Sources:** Structured overviews at `/countries` with direct links to official government immigration portals.
- **Bilingual UI (EN / RU):** Instant language toggle across the entire app, including metadata and 404 pages.
- **SEO & Sharing Ready:** Per-page metadata, OpenGraph/Twitter previews, `sitemap.xml`, `robots.txt`, and crisp SVG flags.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** `country-flag-icons`
- **AI Integration (optional):** `@google/genai`

## Project Structure

```text
Esurpys/
├── docs/          # Research, roadmap, and technical notes
├── web/           # Main Next.js application
│   └── src/
│       ├── app/        # Pages, layouts, API route, sitemap & robots
│       ├── components/ # Quiz UI, CountryFlag, AI advisor, share bar
│       ├── data/       # Country quiz configs & eligibility rules
│       ├── lib/        # Shared profile mapper & quiz logic
│       └── shared/     # Navigation, footer, language provider
├── CONTRIBUTING.md
└── SECURITY.md
```

## Local Development

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To enable the optional AI Visa Advisor locally, create `web/.env.local`:

```env
GEMINI_API_KEY=your_api_key_here
```

Without `GEMINI_API_KEY`, all quizzes, scoring, and country comparisons still work fully client-side.

## Disclaimer

Esurpys provides general informational guidance only and is **not** legal, immigration, tax, or financial advice. Match scores are simplified profile heuristics and do not represent approval probabilities. Visa requirements, salary thresholds, and policies change frequently — always verify current rules on official government websites.