# AI Trip Planner for India

**ANMOL's AI Travel Companion** — a full-stack web app that generates personalised, day-by-day travel itineraries for Indian cities. Enter a destination, trip duration, and budget in INR; receive a complete plan with local food spots, hidden gems, transport tips, and cost breakdowns.

Built as a portfolio project demonstrating AI integration, modern React UI, and practical problem-solving for real-world travel planning in India.

---

## Live Demo

> Deploy on [Vercel](https://vercel.com) and add your link here.

**Repository:** [github.com/anmo1mehra/Trip-planner](https://github.com/anmo1mehra/Trip-planner)

---

## Problem & Solution

Trip planning in India is overwhelming — too many options, scattered information, and generic guides that ignore local context, budgets, and authentic experiences.

This app solves that by combining:

- A simple **city + days + budget** input flow
- **Google Gemini** for intelligent, context-aware itinerary generation
- A **visual, India-themed UI** with tricolor aesthetics and city-specific monument backdrops

---

## Features

| Feature | Description |
|--------|-------------|
| **Smart itineraries** | Day-by-day plans with morning, afternoon, and evening activities |
| **Budget-aware** | All costs in ₹ with per-day estimates and budget summary tables |
| **Local recommendations** | Street food, restaurants, hidden gems, and insider tips |
| **Transport guidance** | Metro, auto, cab, and walking suggestions with rough costs |
| **10+ preset cities** | Jaipur, Goa, Mumbai, Delhi, Bangalore, Udaipur, and more |
| **Custom destinations** | Enter any Indian city not in the preset list |
| **Dynamic visuals** | Tricolor background transforms to city monument imagery on selection |
| **Model fallback** | Automatically retries across Gemini models if one is unavailable |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| AI | Google Gemini API (`gemini-2.5-flash` with fallbacks) |
| Fonts | Playfair Display + DM Sans |
| Deployment | Vercel-ready |

---

## How It Works

```
User Input          API Route              Gemini AI              Response
──────────          ─────────              ─────────              ────────
City        →   POST /api/plan    →   Structured prompt   →   Markdown itinerary
Days              Validation            Model fallback           Day-by-day plan
Budget (₹)        API key check         JSON response            Budget table
```

1. User selects a city (or enters a custom one), number of days (1–14), and budget.
2. The frontend sends a `POST` request to `/api/plan`.
3. The API builds a structured travel prompt and calls Gemini with automatic model fallback.
4. The generated markdown itinerary is rendered in a styled, readable format.

---

## Supported Cities

Each preset city includes a cultural monument visual and curated highlights:

| City | Landmark |
|------|----------|
| Jaipur | Hawa Mahal |
| Goa | Basilica of Bom Jesus |
| Mumbai | Gateway of India |
| Delhi | India Gate |
| Bangalore | Vidhana Soudha |
| Udaipur | Lake Pichola |
| Kerala (Munnar) | Tea Gardens |
| Varanasi | Dashashwamedh Ghat |
| Rishikesh | Laxman Jhula |
| Shimla | The Ridge |

Custom cities use a generic India fallback visual.

---

## Project Structure

```
trip-planner/
├── src/
│   ├── app/
│   │   ├── api/plan/route.ts    # Gemini API endpoint
│   │   ├── globals.css          # Tricolor theme & animations
│   │   ├── layout.tsx           # Root layout & fonts
│   │   └── page.tsx             # Home page
│   ├── components/
│   │   ├── TripPlanner.tsx      # Main UI & form logic
│   │   └── CityBackground.tsx   # Dynamic tricolor + city visuals
│   └── data/
│       └── cityVisuals.ts       # City images & monument metadata
├── .env.example                 # Environment variable template
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- A free [Gemini API key](https://aistudio.google.com/apikey) from Google AI Studio

### Installation

```bash
# Clone the repository
git clone https://github.com/anmo1mehra/Trip-planner.git
cd Trip-planner

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

Edit `.env.local` and add your API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | Yes | Google Gemini API key from [AI Studio](https://aistudio.google.com/apikey) |

> Never commit `.env.local` or expose your API key publicly. The `.gitignore` is configured to exclude all `.env*` files except `.env.example`.

---

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Add `GEMINI_API_KEY` under **Environment Variables**.
4. Deploy.

The app will be live at a `*.vercel.app` URL within minutes.

### Other platforms

Compatible with any Node.js host (Netlify, Railway, Render). Set `GEMINI_API_KEY` in the platform's environment settings and run:

```bash
npm run build && npm start
```

---

## Resume Bullet

> Built an AI-powered India trip planner using Next.js and Google Gemini — generates personalised day-by-day itineraries with local food spots, hidden gems, transport tips, and INR budget estimates.

---

## Author

**Anmol Mehra** — [@anmo1mehra](https://github.com/anmo1mehra)

---

## License

This project is open source for portfolio and educational use.
