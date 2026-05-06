# Election Assistant

 Google Cloud Run URL - https://election-assistant-93474484106.asia-south1.run.app

A full-stack election guide prototype that helps users understand the Indian election process, timelines, voter checklist steps, official-style updates, and election news in English and Hindi.

## Features

- Interactive election chat assistant powered through a secure backend route
- English/Hindi language toggle
- Election process timeline
- Voter readiness checklist with saved progress
- News section with live GNews API support and mock fallback
- Official updates section using clearly labelled demo data
- React frontend served by Express in production
- Dockerized for Google Cloud Run deployment

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- APIs: Gemini API, GNews API
- Deployment: Docker + Google Cloud Run

## Project Structure

```txt
client/      React + Vite frontend
server/      Express backend API
Dockerfile   Production container for Cloud Run
DEPLOYMENT.md Deployment guide
```

## Environment Variables

Create a `.env` file in the project root using `.env.example` as a template:

```txt
GEMINI_API_KEY=your_gemini_api_key
GNEWS_API_KEY=your_gnews_api_key
PORT=3001
NODE_ENV=development
```

Do not commit `.env` to GitHub.

## Local Development

Install dependencies:

```bash
cd server && npm install
cd ../client && npm install
cd ..
npm install
```

Run the app locally:

```bash
npm run dev
```

Frontend: `http://localhost:5173`
Backend: `http://localhost:3001`

## Production Build

```bash
npm run build
npm start
```

In production, Express serves the built React app and API routes from the same service.

## Cloud Run Deployment

See `DEPLOYMENT.md` for the full deployment steps.

## Disclaimer

This is a prototype for educational/demo purposes. Official election information should be verified from the Election Commission of India and other official government sources.
