# Mishkat web and dashboard

This Next.js app contains the public Mishkat landing page and maintenance dashboard.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Routes

- `/` — public Mishkat landing page
- `/privacy` — privacy policy
- `/dashboard` — maintenance overview
- `/dashboard/releases` — release configuration
- `/dashboard/services` — API and service health
- `/dashboard/mosques` — mosque API integration boundary
- `/dashboard/content` — Quran and prayer content sources
- `/dashboard/settings` — environment-safe project settings

## Data

Dashboard configuration and content are static snapshots unless explicitly marked otherwise. The existing Express API remains in `../server`; the dashboard does not contain credentials or secrets.
# mishkat_dashboard
