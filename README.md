# FocusRank

A calm, privacy-first study timer and focus dashboard.

## Features
- Focus timer with 25, 45 and 60 minute presets, pause, reset and save-session actions.
- Local study checklist and daily goal tracking.
- Seven-day focus summary and session totals.
- Browser-local session storage; no account or public profile is required.
- Optional private-group preview and privacy settings.

## Run locally
1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env` (optional; local mode needs no credentials).
4. Run `npm run dev` and open the local URL printed by Vite.

## Verify
- `npm run build`
- `npm test`

## Privacy
Focus sessions are stored in localStorage on the current browser. This starter does not upload browsing history or page content. Supabase environment variables are placeholders for a future authenticated sync implementation; no account or group backend is enabled in this version.
