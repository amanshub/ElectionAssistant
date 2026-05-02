# Election Assistant — Updated Implementation Plan

A full-stack app: React + Vite frontend, Node/Express backend.
Backend securely proxies Gemini API (chat) and GNews API (news).
Dockerized as a single container. Deployed to existing Google Cloud Run project.

---

## What Changed From Previous Plan

| Previous | Updated |
|---|---|
| Frontend-only (no backend) | React frontend + Node/Express backend |
| Gemini API key exposed in browser | Gemini key lives only on backend (safe) |
| GNews called from browser (CORS risk) | GNews called from backend (no CORS issue) |
| Heavy glassmorphism + animations | Clean, simple, polished UI |
| Create new GCP project via script | Deploy into your existing GCP project |
| Mock ECI updates presented as real | Clearly labelled as "Sample / Demo Data" |
| Optimistic time estimates | Realistic estimates included |

---

## Architecture Overview

```
Browser (React)
    |
    |-- /api/chat      --> Node/Express --> Gemini API
    |-- /api/news      --> Node/Express --> GNews API
    |-- Static pages   --> Served by Express (production)
                                 |
                           Docker Container
                                 |
                          Google Cloud Run
                        (your existing project)
```

In development: Vite dev server (port 5173) + Express (port 3001) run separately.
In production (Docker): Express serves the built Vite files + handles API routes on port 8080.

---

## Proposed Changes

### Phase 1 — Project Scaffold

#### [NEW] Project structure
```
election-assistant/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── data/
│   │   └── locales/
│   ├── index.html
│   └── vite.config.js       # Proxy /api to Express in dev
├── server/
│   ├── index.js             # Express entry point
│   └── routes/
│       ├── chat.js          # POST /api/chat -> Gemini
│       └── news.js          # GET /api/news -> GNews
├── .env                     # API keys (never committed)
├── .gitignore
├── Dockerfile
├── nginx.conf               # Not needed (Express serves static)
└── package.json             # Root package (runs both in dev)
```

#### [NEW] Root `package.json`
- Uses `concurrently` to run Vite dev server + Express together
- `npm run dev` starts both
- `npm run build` builds Vite into `client/dist`
- `npm start` runs Express only (production)

---

### Phase 2 — Backend (Node/Express)

#### [NEW] `server/index.js`
- Express app on port 3001 (dev) / 8080 (prod via Cloud Run)
- Serves `client/dist` as static files in production
- Loads API keys from `.env` via `dotenv`
- CORS enabled for dev only
- Two API routes mounted: `/api/chat`, `/api/news`

#### [NEW] `server/routes/chat.js`
- `POST /api/chat`
- Accepts `{ message, language, history }` from frontend
- Calls Gemini API with system prompt:
  *"You are an Indian election information assistant. Answer only questions about Indian elections, ECI, voting process, and democracy. Respond in {language}. Be concise and factual."*
- Returns `{ reply }` to frontend
- Gemini key never leaves the server

#### [NEW] `server/routes/news.js`
- `GET /api/news?lang=en` or `?lang=hi`
- Calls GNews API: `https://gnews.io/api/v4/search?q=India+election&lang={lang}&max=9`
- Returns `{ articles }` to frontend
- Falls back to `server/data/mock-news.json` if GNews fails or returns empty
- GNews key never leaves the server

---

### Phase 3 — Static Data Files

#### [NEW] `client/src/data/timeline.json`
India election stages (bilingual content objects):

1. Election Announcement + Model Code of Conduct
2. Voter List Finalization (Electoral Roll)
3. Nomination Filing by Candidates
4. Scrutiny of Nominations
5. Withdrawal of Candidatures
6. Election Campaign Period
7. Voting Day (polling)
8. Vote Counting (EVM + VVPAT)
9. Result Declaration
10. Government Formation / Oath Ceremony

Each stage has: `id`, `en.title`, `en.description`, `hi.title`, `hi.description`, `icon`, `status`
Status options: `completed` / `active` / `upcoming` (hardcoded to simulate a real election cycle)

#### [NEW] `client/src/data/checklist.json`
Voter steps (bilingual):

1. Check if your name is on the voter list (voters.eci.gov.in)
2. Get your EPIC (Voter ID) card or use Aadhaar as ID
3. Find your polling booth (BLO / Voter Helpline 1950)
4. Know your candidates (myneta.info)
5. Voting day: carry valid ID, arrive early, check EVM + VVPAT
6. Verify your vote was counted (Form 17C)

Each item has: `id`, `en`, `hi`, `link` (official gov link where applicable)

#### [NEW] `client/src/data/official-updates.json`
**Clearly labelled as "Sample Demo Data — not real ECI press releases"**
5-6 sample updates styled like ECI announcements:
- Model Code of Conduct in effect
- Voter registration deadline
- Polling schedule announced
- EVM sealing process
- Result day schedule

#### [NEW] `server/data/mock-news.json`
Fallback news cards used when GNews API fails:
- 9 realistic-looking but clearly fictional sample articles
- Covers: voting day coverage, ECI announcements, candidate news, turnout stats

---

### Phase 4 — Localization

#### [NEW] `client/src/locales/en.json`
All UI strings in English:
- Nav: Home, Timeline, Checklist, News, Updates
- Section headings, button labels, placeholder text
- Chat: "Ask about elections...", "Send", "Thinking..."
- Checklist: "Your Progress", "Reset"
- News: "Latest Election News", "Loading...", "Read More"
- Footer text

#### [NEW] `client/src/locales/hi.json`
All UI strings in Hindi (Devanagari script):
- Same keys as `en.json`, all values in Hindi
- Example: "Latest Election News" -> "नवीनतम चुनाव समाचार"
- Chat placeholder: "चुनाव के बारे में पूछें..."

#### [NEW] `client/src/context/LanguageContext.jsx`
- React Context storing `language` state (`"en"` or `"hi"`)
- `useLanguage()` hook for easy access in any component
- `useTranslation()` hook returns correct string from locale JSON
- Persists selection in `localStorage`
- Switching language: refetches news in new language, switches fonts globally

---

### Phase 5 — Frontend Pages and Components

#### [NEW] `client/src/App.jsx`
- Wraps app in `LanguageProvider`
- React Router routes:
  - `/` -> Home (chat + intro cards)
  - `/timeline` -> Election Timeline
  - `/checklist` -> Voter Checklist
  - `/news` -> News Section
  - `/updates` -> Official Updates

#### [NEW] `client/src/components/Header.jsx`
- App name + nav links (horizontal on desktop, hamburger on mobile)
- Language toggle: pill button "EN | HI" — switches global language
- Sticky header, simple and clean (no heavy blur effects)
- Active route highlighted

#### [NEW] `client/src/pages/Home.jsx`
- Hero section: title, tagline, CTA buttons to Timeline and Checklist
- Chat assistant widget (below hero)
- Quick stats bar: "Election phases", "Registered voters", "Polling booths" (static numbers)

#### [NEW] `client/src/components/ChatAssistant.jsx`
- Chat UI: message bubbles, input bar, send button
- Calls `POST /api/chat` on your own backend (key is safe)
- Shows typing indicator while waiting
- Displays error message if backend is down
- Language passed in request body so Gemini replies in correct language
- Chat history maintained in component state (not persisted)

#### [NEW] `client/src/pages/Timeline.jsx`
- Vertical timeline list
- Each step: number badge, title, description, status pill (Completed / Active / Upcoming)
- Bilingual content from `timeline.json` based on selected language
- Simple CSS transitions on load (no heavy scroll animations)

#### [NEW] `client/src/pages/Checklist.jsx`
- Checklist items with checkboxes
- Progress bar: "X of Y steps completed"
- Checked state saved to `localStorage` (persists across refresh)
- Reset button clears all checks
- Each item optionally shows an official link
- Bilingual content from `checklist.json`

#### [NEW] `client/src/pages/News.jsx`
- Calls `GET /api/news?lang=en|hi` on load and on language switch
- 9 news cards in a 3-column responsive grid
- Each card: thumbnail (or placeholder if no image), headline, source name, time ago, "Read More" link (opens in new tab)
- Loading state: skeleton cards
- Error / empty state: shows mock news fallback cards automatically

#### [NEW] `client/src/pages/OfficialUpdates.jsx`
- Formal card layout (different visual style from news)
- Clearly marked: "Sample Demo Data — for demonstration only"
- Each card: category badge, title, date, short description
- No external API calls (fully static from JSON)

---

### Phase 6 — Design System

#### [NEW] `client/src/index.css`
**Palette** (clean, India-inspired, not too dark):
- Background: `#F5F6FA` (light) or `#0F1117` (dark — user's OS preference)
- Primary: `#E8601C` (saffron/deep orange)
- Secondary: `#1A7A3B` (India green)
- Surface: `#FFFFFF` / `#1C1F2E`
- Text: `#1A1A2E` / `#E5E7EB`
- Border: `#E2E8F0`

**Typography**:
- English: `Inter` (Google Fonts)
- Hindi: `Noto Sans Devanagari` (Google Fonts)
- Font family switched on `<html lang="hi">` attribute change

**Style philosophy**: Clean cards, good spacing, subtle shadows, minimal animations — professional look without being heavy.

---

### Phase 7 — Docker and Deployment

#### [NEW] `Dockerfile`
Multi-stage build:

```
Stage 1: node:18-alpine
  - Copy full project
  - npm install (all deps)
  - npm run build (Vite builds client/dist)

Stage 2: node:18-alpine
  - Copy server/ + client/dist + package.json
  - npm install --production (server deps only)
  - EXPOSE 8080
  - CMD ["node", "server/index.js"]
```

Final image: ~150MB (no build tools, no dev deps)
Port: 8080 (required by Cloud Run)

#### [NEW] `.dockerignore`
Excludes: `node_modules`, `.env`, `.git`, `client/node_modules`

#### [NEW] `.env.example`
```
GEMINI_API_KEY=your_gemini_key_here
GNEWS_API_KEY=your_gnews_key_here
PORT=3001
```
`.env` is never committed. Keys are passed as Cloud Run env vars at deploy time.

#### [NEW] `DEPLOYMENT.md`
Step-by-step guide (assuming existing GCP project):

```bash
# 1. Authenticate
gcloud auth login
gcloud config set project YOUR_EXISTING_PROJECT_ID

# 2. Enable required APIs (if not already enabled)
gcloud services enable run.googleapis.com
gcloud services enable artifactregistry.googleapis.com
gcloud services enable cloudbuild.googleapis.com

# 3. Create Artifact Registry repo (one time)
gcloud artifacts repositories create election-assistant \
  --repository-format=docker \
  --location=asia-south1

# 4. Build and push image
gcloud builds submit --tag \
  asia-south1-docker.pkg.dev/YOUR_PROJECT_ID/election-assistant/app:latest

# 5. Deploy to Cloud Run
gcloud run deploy election-assistant \
  --image asia-south1-docker.pkg.dev/YOUR_PROJECT_ID/election-assistant/app:latest \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars GEMINI_API_KEY=your_key,GNEWS_API_KEY=your_key
```

Deployment time estimate: 10-15 min (if gcloud CLI is already installed and authenticated).
If gcloud CLI is not installed: add 15-20 min for setup.

---

## Realistic Timeline

| Step | Task | Estimate |
|---|---|---|
| 1 | Scaffold project, install deps, set up folder structure | 15 min |
| 2 | Express backend: chat + news routes | 20 min |
| 3 | Static JSON data files (timeline, checklist, updates, mock news) | 15 min |
| 4 | Locales (en.json + hi.json) + LanguageContext | 15 min |
| 5 | Design system (CSS tokens, fonts, base styles) | 15 min |
| 6 | Header + routing + Home page | 20 min |
| 7 | Timeline page | 15 min |
| 8 | Checklist page | 15 min |
| 9 | News page (with skeleton + fallback) | 20 min |
| 10 | Official Updates page | 10 min |
| 11 | Chat component | 20 min |
| 12 | Polish and mobile responsiveness | 20 min |
| 13 | Dockerfile + local Docker test | 20 min |
| 14 | Deploy to Cloud Run + verify | 30-60 min |
| **Total** | | **~4-5 hours** |

---

## Open Questions

> [!IMPORTANT]
> **Your existing GCP Project ID**: Share this when ready so the deploy script uses the correct project. Do not create a new project unless needed.

> [!IMPORTANT]
> **API Keys**: Share Gemini key and GNews key when you are ready to start. They will go into `.env` locally and as Cloud Run env vars at deploy time. They will never be committed to any file.

> [!NOTE]
> **Cloud Run Region**: Defaulting to `asia-south1` (Mumbai) for low latency in India. Confirm this is okay.

> [!NOTE]
> **Election Context**: Timeline and checklist are based on Lok Sabha / Vidhan Sabha general elections (ECI process). Confirm this scope is correct.

> [!NOTE]
> **Chat behaviour**: If GNews or Gemini APIs are unavailable, the app should still work — news shows mock cards, chat shows a friendly error. Confirm this fallback approach is acceptable.

> [!NOTE]
> **Official Updates disclaimer**: All official update cards will have a visible label: "Sample data for demonstration purposes." This avoids any misleading impression that these are real ECI press releases.
