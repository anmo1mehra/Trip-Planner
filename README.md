# AI Trip Planner for India

A weekend portfolio project that generates personalised day-by-day travel itineraries for Indian cities using Google's Gemini API.

## Features

- Pick a city (or enter your own), number of days, and budget in ₹
- AI-generated itinerary with morning/afternoon/evening plans
- Local food spots, hidden gems, transport tips, and cost estimates
- Budget summary table and packing tips

## Setup

### 1. Get a free Gemini API key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey)
2. Sign in with your Google account
3. Click **Create API key**
4. Copy the key

### 2. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local` and paste your key:

```
GEMINI_API_KEY=your_actual_key_here
```

### 3. Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech stack

- **Next.js 16** — React framework with API routes
- **Tailwind CSS** — styling
- **Gemini 2.5 Flash** — itinerary generation (free tier via Google AI Studio)

## Deploy

Works on [Vercel](https://vercel.com), [Netlify](https://netlify.com), or any Node.js host.

Add `GEMINI_API_KEY` as an environment variable in your hosting dashboard.

## GitHub

When you're ready to push, commit with **your own** git identity so only you appear as a contributor:

```bash
git init
git add .
git commit -m "Initial commit: AI Trip Planner for India"
```
