# Persona Chat — Anshuman, Abhimanyu, Kshitij

> Scaler Academy · Gen AI Prompt Engineering · Assignment 01

A persona-based AI chatbot that lets you have real conversations with three Scaler / InterviewBit personalities — **Anshuman Singh**, **Abhimanyu Saxena**, and **Kshitij Mishra**. Each persona is driven by a distinct, hand-crafted system prompt with persona description, few-shot examples, chain-of-thought instruction, output format, and constraints.

**Live demo:** [https://persona-chatbot-krritin.vercel.app](https://persona-chatbot-krritin.vercel.app)

---

## What this project demonstrates

- Three carefully-researched system prompts — one per persona — each containing all five required elements (persona description, ≥3 few-shot examples, chain-of-thought instruction, output format, constraints).
- A clean Next.js + TypeScript chat UI with a persona switcher that resets the conversation on switch, suggestion chips, a typing indicator, and graceful error handling.
- Backend API key handling — the `OPENAI_API_KEY` is read from environment variables only and is never sent to the client.
- A custom solarpunk-flavoured visual identity (warm parchment, organic gradients, per-persona earth-tone accent, Fraunces / Spectral / Space Mono typography) — explicitly avoiding the generic "AI slop" look.

---

## Tech stack

| Layer       | Choice                                                                                  |
| ----------- | --------------------------------------------------------------------------------------- |
| Framework   | [Next.js 14](https://nextjs.org/) (App Router)                                          |
| Language    | TypeScript                                                                              |
| Styling     | Tailwind CSS + custom CSS variables                                                     |
| LLM         | Google Gemini via its OpenAI-compatible API (default `gemini-2.5-flash`, free tier)     |
| SDK         | OpenAI SDK pointed at Gemini's base URL — swappable to OpenAI by changing one env var   |
| Deployment  | [Vercel](https://vercel.com) (one-click)                                                |

---

## Getting started locally

### 1. Clone & install

```bash
git clone <your-repo-url>
cd persona-chatbot
npm install
```

### 2. Add your API key

```bash
cp .env.example .env.local
```

Open `.env.local` and set:

```
GEMINI_API_KEY=your-real-gemini-key
# GEMINI_MODEL=gemini-2.0-flash  # optional override
```

Get a free Gemini key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey) — no credit card required, generous free tier on `gemini-2.5-flash`.

**Want to use OpenAI instead?** Just set `OPENAI_API_KEY` instead of `GEMINI_API_KEY` in `.env.local`. The code auto-detects which provider you've configured.

> The key is **never** hardcoded in source. It is only read on the server inside the `/api/chat` route. The `.env.local` file is in `.gitignore`.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm start
```

---

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. In the Vercel project settings → **Environment Variables**, add:
   - `GEMINI_API_KEY` = your real Gemini key
   - (optional) `GEMINI_MODEL` = `gemini-2.5-flash` (or `gemini-2.0-flash` if you have quota for it)
   - Or, to use OpenAI: `OPENAI_API_KEY` (and optionally `OPENAI_MODEL`)
4. Deploy. Vercel will give you a public URL — paste it back into the README's "Live demo" line.

---

## Project structure

```
persona-chatbot/
├── app/
│   ├── api/chat/route.ts     # Server-side OpenAI call (key never leaves server)
│   ├── globals.css           # Solarpunk theme + animations
│   ├── layout.tsx
│   └── page.tsx              # Main chat page
├── components/
│   ├── Atmosphere.tsx        # Animated organic background blooms + vine motifs
│   ├── Composer.tsx          # Auto-resizing textarea + send button
│   ├── MessageList.tsx       # Chat scroll, message bubbles, empty state
│   ├── PersonaGlyph.tsx      # Custom SVG mark per persona
│   ├── PersonaSwitcher.tsx   # Three persona tabs with live state
│   ├── SuggestionChips.tsx   # Quick-start questions
│   └── TypingIndicator.tsx   # "Anshuman is thinking…" animation
├── lib/
│   └── personas.ts           # All three system prompts + persona metadata
├── prompts.md                # Annotated system prompts (graded artifact)
├── reflection.md             # 300–500 word reflection (graded artifact)
├── .env.example
├── .gitignore
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Features mapped to the marking scheme

| # | Criterion                       | Where it lives                                                                                                      |
| - | ------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 1 | GitHub repo + README            | This file, `.env.example`, `.gitignore`, no secrets committed                                                        |
| 2 | Live deployed URL               | Vercel — link at the top of this README                                                                              |
| 3 | Frontend quality                | `components/` — switcher, chips, typing indicator, mobile-first layout, custom theme                                 |
| 4 | Backend & prompt quality        | `app/api/chat/route.ts` (server-side, env var only) and `lib/personas.ts` (three distinct, fully-structured prompts) |
| 5 | Documentation & reflection      | `prompts.md` (annotated) + `reflection.md` (300–500 words)                                                            |

---

## How persona switching works

When you click a different persona tab:

1. The active `personaId` in `app/page.tsx` is updated.
2. The local `messages` array is cleared — fresh conversation, no leakage between personas.
3. The next API call sends the **new persona's system prompt** to OpenAI.

This is intentional and matches the assignment requirement: each persona is a separate context.

---

## Error handling

- If `OPENAI_API_KEY` is missing → server returns 500 with a clear message.
- If the OpenAI key is invalid → user sees "The API key is invalid or missing."
- If rate-limited → user sees "We're being rate-limited right now. Try again in a moment."
- Any other API error → user sees a friendly fallback, full error logged server-side only.
- The UI never crashes — errors render as a coloured banner inside the chat panel.

---

## Screenshots

> Add screenshots after deploying. Suggested:
>
> - Empty state for one persona (showing the suggestion chips and glyph)
> - Mid-conversation with the typing indicator
> - Mobile view

---

## Credits

Built for Scaler Academy's Gen AI Prompt Engineering course, Assignment 01. The three personas are real, public figures and have been represented based on their public talks, posts, and known communication styles. Nothing in this app is endorsed by them — it is an academic exercise in prompt engineering.
