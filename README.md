# MF FAQ Frontend

Next.js 14 (App Router) frontend for the Mutual Fund FAQ Assistant. Styled after Groww's homepage.

## Stack
- Next.js 14 + TypeScript
- Tailwind CSS
- lucide-react icons

## Local development

1. Copy env template:
```bash
   cp .env.local.example .env.local
```
2. Edit `.env.local` and set `NEXT_PUBLIC_API_URL` to your local or deployed FastAPI backend URL.
3. Install and run:
```bash
   npm install
   npm run dev
```
4. Open http://localhost:3000

## Deploy

Pushed to GitHub and deployed via Vercel. Set `NEXT_PUBLIC_API_URL` in Vercel project settings.

## Notes
- Backend handles all RAG, citations, refusals, and PII blocking.
- Frontend handles cold-start UX (90s timeout, patient loading text after 5s).
- "Facts-only. No investment advice." — this is a portfolio/learning project, not financial advice.