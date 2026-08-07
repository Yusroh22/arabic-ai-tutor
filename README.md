# Hudā — AI Arabic Tutor

A landing page and AI tutor chat interface, built as v1 of an Arabic-learning
platform. Next.js 14 (App Router) + React + TypeScript + Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the landing page, and http://localhost:3000/tutor
for the tutor chat.

## What's here

- **`/` — Landing page.** Hero, the six learning pillars (reading, vocabulary,
  grammar, speaking, listening, writing), and a short "how it works" section.
- **`/tutor` — AI tutor chat.** English/Arabic interface toggle, beginner/
  intermediate/advanced level selector, suggested starter questions, clear
  chat, and a mobile-first responsive layout with full RTL support for
  Arabic text.

## Connecting a real AI model

The chat currently runs on a small rule-based mock tutor
(`lib/mockTutor.ts`) so the UI is fully functional with zero setup. To
connect a real model:

1. Copy `.env.example` to `.env.local` and set `ANTHROPIC_API_KEY`.
2. That's it — `app/api/tutor/route.ts` already checks for the key and
   switches from the mock reply to a live call automatically. The same
   system prompt (`buildSystemPrompt` in `lib/mockTutor.ts`) is reused for
   the live model so behaviour stays consistent.

No other files need to change. If you want to use a different provider,
edit the "LIVE MODE" block in `app/api/tutor/route.ts`.

## Design notes

- Palette and type are drawn from Arabic manuscript illumination — deep
  lapis blue, muted gold, parchment — rather than a generic tech-startup
  look. Display type is Fraunces (English) and Reem Kufi (Arabic accents);
  body/chat Arabic uses Noto Naskh Arabic for readability.
- The hero's slowly-rotating eight-point star (`components/landing/GeometricPattern.tsx`)
  is the page's one signature flourish; a faint tiled version of the same
  motif (`public/pattern-star.svg`) is used sparingly as page texture.
- Motion respects `prefers-reduced-motion`, and focus states are visible
  throughout for keyboard use.

## Structure

```
app/
  page.tsx            landing page
  tutor/page.tsx       tutor chat page
  api/tutor/route.ts    mock/live AI endpoint
components/
  landing/             landing page sections
  tutor/                chat UI pieces
lib/
  mockTutor.ts          mock AI logic + shared system prompt
  types.ts               shared types
  suggestedQuestions.ts  starter questions (EN/AR)
```
