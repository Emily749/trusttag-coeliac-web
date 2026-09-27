# TrustTag Coeliac — web

The marketing site + mocked product for **TrustTag Coeliac**: a coeliac-only
spin-off of TrustTag that drops the allergen rule-list entirely. Every
"is this safe" verdict is framed as coming from an AI reading the full
ingredients / "may contain" text and reasoning about it — not from matching
against a fixed keyword list.

> **Status: UI mockup for the IOT6000 project.** There is no real backend,
> auth, or model call yet. Sign-in/onboarding/profile are stubbed with
> `localStorage` (see `lib/session.ts`), and the "AI" verdicts on `/check`
> and the landing page come from `lib/mockAI.ts` — a heuristic stand-in with
> comments marking exactly where a real model call (e.g. the Claude API)
> would go.

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS v4, same shape as the
original TrustTag web app, restyled with its own palette so it reads as a
distinct product.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `app/page.tsx` — landing page: AI positioning, "see the AI think" demo,
  rules-vs-AI comparison, mission, retailers.
- `app/check` — the free-text "ask the AI" tool. Paste a name + ingredients
  + "may contain" line and get a mocked AI verdict with reasoning.
- `app/onboarding`, `app/signup`, `app/login`, `app/profile` — mocked account
  flow. The profile is deliberately *not* a checkbox list of allergens —
  just diagnosis status, trace sensitivity, an oats preference, and a free
  text note the "AI" is said to read.
- `app/extension` — status page for the (also mocked) browser companion.
- `lib/mockAI.ts` — the fake verdict engine. Replace with a real model call
  when this stops being a mockup.
- `lib/demoProducts.ts` — canned coeliac-relevant example products (malt
  vinegar, uncertified oats, soy sauce, etc.) used across the site.
