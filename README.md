# EduCare AI

A web guidance assistant for students and job seekers in India. It answers questions on scholarships, government exams, careers and legal rights in plain language, and every answer links to official sources.

Live demo: add your Vercel URL here after deployment.

## What it does

| Module | Purpose |
|---|---|
| Education Guidance | Scholarships, SSC/UPSC eligibility and syllabus, degree choices |
| Law & Rights | RTI, free school admission (RTE), consumer complaints, online fraud, emergency and legal aid |
| Career Support | Resume tips, interview prep, AI/ML and full-stack paths, free government-backed courses |
| Latest Updates | Dated notices, each linked to its official source |

## Tech stack (all free tier)

- Next.js 14 (App Router) and React 18, with TypeScript
- Tailwind CSS for the interface
- Google Gemini API (free key) for natural answers, with an automatic fallback to the built-in knowledge base when no key is set
- Vitest for tests, GitHub Actions for CI, Vercel Hobby for hosting

## Project structure

```
educare-ai/
├── .github/workflows/ci.yml     # lint, test and build on every push
├── src/
│   ├── app/
│   │   ├── layout.tsx           # shell, header, footer
│   │   ├── page.tsx             # home with the module cards
│   │   ├── globals.css
│   │   ├── api/chat/route.ts    # POST /api/chat, validates input
│   │   ├── chat/[module]/page.tsx
│   │   └── updates/page.tsx     # latest notices
│   ├── components/
│   │   └── ChatBox.tsx          # chat UI (client component)
│   ├── lib/
│   │   ├── modules.ts           # module definitions, starters, disclaimers, portals
│   │   ├── knowledge.ts         # keyword and title scoring search
│   │   ├── llm.ts               # Gemini call (server only)
│   │   └── respond.ts           # decides LLM answer vs knowledge base answer
│   └── data/
│       ├── knowledge.json       # curated, source-linked answers (edit to add topics)
│       └── updates.json         # notices shown on /updates
├── tests/knowledge.test.ts
├── .env.example
├── package.json
└── README.md
```

## How a question is answered

1. The user picks a module and types a question. The browser sends it to `POST /api/chat`.
2. The server validates the input (module name, length, history) and searches that module's knowledge base.
3. If a Gemini key is configured, the matching entries are passed to Gemini as the only allowed context. The model is instructed not to invent facts.
4. If there is no key, or the model call fails, the best matching curated answer is returned instead, so the app always works.
5. If nothing matches, the user is shown the official portals for that module.
6. The response includes source links, and the Law and Education modules always append a disclaimer.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local      # optional: add your GEMINI_API_KEY
npm run dev                     # open http://localhost:3000
```

Other commands:

```bash
npm test          # knowledge search tests
npm run lint
npm run build
```

## Put it on GitHub

```bash
git init
git add .
git commit -m "Initial commit: EduCare AI"
git branch -M main
git remote add origin https://github.com/<your-username>/educare-ai.git
git push -u origin main
```

Create the empty repository `educare-ai` on github.com first (no README, no .gitignore, so there are no conflicts). Make sure `.env.local` never gets committed; `.gitignore` already excludes it.

## Deploy for free on Vercel

1. Sign in at vercel.com with your GitHub account.
2. Click Add New, then Project, and import the `educare-ai` repository.
3. Under Environment Variables, add `GEMINI_API_KEY` (optional) and `GEMINI_MODEL`.
4. Click Deploy. Every later push to `main` redeploys automatically.

Get a free Gemini key at https://aistudio.google.com/app/apikey.

## Keeping content accurate

- Scholarship dates, exam details, fees and helpline numbers change. Review `src/data/knowledge.json` and `src/data/updates.json` regularly, and check each `sources` link.
- Add a new topic by appending an entry to `knowledge.json` with a module, keywords, a plain-text answer and at least one official source. Then add a test if the topic is important.
- The Latest Updates page is currently manual. Automatic scraping of government sites is intentionally not included, because those sites change layout often and scraping can break silently. A sensible next step is a scheduled GitHub Action that checks a fixed list of official notice pages and opens an issue when something changes.

## Known limits (honest scope)

- No user accounts or saved history. Chat is kept only for the current page session.
- Without a Gemini key, answers come from the curated knowledge base, so coverage is limited to the topics written in it.
- This is guidance, not legal or professional advice.

## Roadmap

- Regional languages (Hindi and Telugu) for the interface and the knowledge base
- Voice input using the browser speech API
- Personalised dashboard for each user after adding authentication (for example Supabase Auth)
- Vector search (embeddings) over a larger knowledge base, once there are enough entries to need it
- Automated notice checking with GitHub Actions

## License

Add a license of your choice before making the repository public.
