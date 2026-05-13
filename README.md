# Velvet Tarot — AI Love Tarot Reading

Free AI-guided three-card love tarot reading. Ask a question, draw past/present/future, get a poetic Gemini-written reading in seconds.

## Stack
- Next.js 16 (App Router) + Tailwind v4
- Google Gemini Flash (free tier)
- Vercel hosting (free)

## Local dev
```bash
cp .env.example .env.local
# paste your GEMINI_API_KEY into .env.local
npm install
npm run dev
```
Open http://localhost:3000

## Deploy to Vercel
1. Push this repo to GitHub.
2. Import the repo at https://vercel.com/new
3. In the Vercel project settings → Environment Variables, add `GEMINI_API_KEY` (get one at https://aistudio.google.com/apikey).
4. Deploy. Your live URL: `your-project-name.vercel.app`.
