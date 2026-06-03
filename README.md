# Election Assistant

> Bilingual AI assistant that helps Indian voters navigate the election process — covering timelines, voter checklists, live news, and official updates in English and Hindi.

**Deployed on Google Cloud Run** · Built with React, Node.js, Gemini API, Docker

---

## Features

- **AI Chat Assistant** — Conversational guide for election-related queries, powered via a secure backend route
- **English / Hindi toggle** — Full bilingual support across the interface
- **Election Timeline** — Step-by-step breakdown of the Indian election process
- **Voter Readiness Checklist** — Interactive checklist with saved progress
- **Live News** — GNews API integration with mock fallback for offline use
- **Official Updates** — Clearly labelled demo data styled as official announcements
- **Single-service deployment** — React frontend served by Express in production

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite |
| Backend | Node.js, Express |
| AI | Google Gemini API |
| News | GNews API |
| Deployment | Docker, Google Cloud Run |

---

## Project Structure

```
ElectionAssistant/
├── client/           # React + Vite frontend
├── server/           # Express backend API
├── Dockerfile        # Production container for Cloud Run
├── DEPLOYMENT.md     # Step-by-step deployment guide
└── .env.example      # Environment variable template
```

---

## Local Setup

### Prerequisites

- Node.js v18+
- Gemini API key ([get one here](https://aistudio.google.com/))
- GNews API key ([get one here](https://gnews.io/))

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/amanshub/ElectionAssistant.git
cd ElectionAssistant

# 2. Install dependencies
npm install
cd server && npm install
cd ../client && npm install
cd ..

# 3. Set up environment variables
cp .env.example .env
# Fill in your keys in .env

# 4. Start development servers
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3001`

---

## Environment Variables

Create a `.env` file in the project root (use `.env.example` as a template):

```env
GEMINI_API_KEY=your_gemini_api_key
GNEWS_API_KEY=your_gnews_api_key
PORT=3001
NODE_ENV=development
```

Never commit `.env` to version control.

---

## Production Build

```bash
npm run build
npm start
```

In production, Express serves the built React app and all API routes from a single service.

---

## Docker & Cloud Run Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for the full step-by-step guide.

---

## Disclaimer

This is a prototype built for educational and demo purposes. Always verify official election information through the [Election Commission of India](https://eci.gov.in/) and other authoritative government sources.
