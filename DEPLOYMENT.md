# Election Assistant â€” Deployment Guide
# Google Cloud Run Deployment

## Prerequisites

1. **gcloud CLI installed** â€” https://cloud.google.com/sdk/docs/install
2. **Docker installed** â€” https://docs.docker.com/get-docker/
3. **Authenticated** â€” `gcloud auth login`
4. **Your GCP Project**: `electionassistant-495108`

---

## Step 1 â€” Set Your Project

```bash
gcloud config set project electionassistant-495108
```

---

## Step 2 â€” Enable Required APIs (one time only)

```bash
gcloud services enable run.googleapis.com
gcloud services enable artifactregistry.googleapis.com
gcloud services enable cloudbuild.googleapis.com
```

---

## Step 3 â€” Create Artifact Registry Repository (one time only)

```bash
gcloud artifacts repositories create election-assistant \
  --repository-format=docker \
  --location=asia-south1 \
  --description="Election Assistant Docker images"
```

---

## Step 4 â€” Authenticate Docker with Artifact Registry

```bash
gcloud auth configure-docker asia-south1-docker.pkg.dev
```

---

## Step 5 â€” Build and Push Docker Image

```bash
# From the project root (f:\Election Assistant)
gcloud builds submit \
  --tag asia-south1-docker.pkg.dev/electionassistant-495108/election-assistant/app:latest
```

This uses Cloud Build â€” no local Docker needed!

---

## Step 6 â€” Deploy to Cloud Run

```bash
gcloud run deploy election-assistant \
  --image asia-south1-docker.pkg.dev/electionassistant-495108/election-assistant/app:latest \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --set-env-vars "GEMINI_API_KEY=your_gemini_api_key,GNEWS_API_KEY=your_gnews_api_key,NODE_ENV=production"
```

After deployment, Cloud Run will give you a URL like:
```
https://election-assistant-xxxxxxxx-em.a.run.app
```

---

## Updating After Code Changes

```bash
# Rebuild and push
gcloud builds submit \
  --tag asia-south1-docker.pkg.dev/electionassistant-495108/election-assistant/app:latest

# Redeploy
gcloud run deploy election-assistant \
  --image asia-south1-docker.pkg.dev/electionassistant-495108/election-assistant/app:latest \
  --region asia-south1
```

---

## Local Development

```bash
# Install all dependencies
cd server && npm install
cd ../client && npm install
cd ..

# Install root dev deps
npm install

# Run both servers (from root)
npm run dev

# App available at:
# Frontend: http://localhost:5173
# Backend API: http://localhost:3001
```

---

## Local Docker Test (optional)

```bash
# Build locally
docker build -t election-assistant .

# Run with env vars
docker run -p 8080:8080 \
  -e GEMINI_API_KEY=your_gemini_api_key \
  -e GNEWS_API_KEY=your_gnews_api_key \
  -e NODE_ENV=production \
  election-assistant

# Visit: http://localhost:8080
```

---

## Security Notes

- API keys are passed as Cloud Run env vars - never stored in code or Docker image
- Keys are NOT committed to git (see .gitignore)
- Rotate/regenerate any key that was ever pasted into a file or chat before publishing
- Consider restricting Gemini API key in Google Cloud Console
- GNews free tier: 100 requests/day - sufficient for demo

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `Cloud Build failed` | Run `gcloud builds log <build-id>` to see error |
| `Port 8080 not responding` | Ensure server/index.js uses `process.env.PORT` |
| `API keys not working` | Verify env vars set with `gcloud run services describe election-assistant` |
| `CORS errors` | Only happens in dev; in prod Express serves everything from same origin |
