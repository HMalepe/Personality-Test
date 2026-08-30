# Energy Compass

A 25-question personality quiz built on the four-colour-energy model (rewritten here as
**Ember / Amber / Sage / Slate**), a modern skin on the DISC behavioral-style tradition
that traces back to William Moulton Marston's 1928 *Emotions of Normal People*. Built for
one specific person to take, ending in a small radial "compass" chart of her results.

Each question is answered twice — which option is **most** like you, and which is
**least** like you — the same forced-choice ("ipsative") format real DISC instruments use.
It cuts down on flattery bias, since you can't just rate every option highly; you have to
trade off. The full research lineage and disclaimer are written out in
`data/methodology.ts` and shown in-app under "Where this comes from" / "How this was
scored".

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion for the transitions.
No backend, no database — everything runs client-side and nothing is stored or sent
anywhere.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/
  layout.tsx        — fonts (Fraunces + Work Sans), global shell
  page.tsx           — the whole quiz: intro → questions → results
  globals.css         — Tailwind base + a couple of global tweaks
components/
  ProgressBar.tsx      — the thin progress bar during the quiz
  EnergyCompass.tsx   — the SVG radial chart on the results screen
data/
  questions.ts         — all 25 questions + answer options
  energies.ts           — name/colour/copy for each of the four energies
  methodology.ts        — the research lineage + scoring explanation shown in-app
```

## Editing the questions

Everything content-wise lives in `data/questions.ts`, `data/energies.ts`, and
`data/methodology.ts` — no need to touch any component code to change wording, add a
question, or rewrite the results copy.

## Scoring

For each question, a "most like you" pick adds +1 to that option's energy and a "least
like you" pick subtracts 1. Net score per energy can range from -25 to +25 across the
full quiz; the results page ranks all four and shows the top two in detail.

## Push to GitHub

```bash
git init
git add .
git commit -m "Energy Compass quiz"
git branch -M main
git remote add origin https://github.com/<your-username>/energy-compass.git
git push -u origin main
```

## Deploy on Vercel

1. Go to vercel.com → **Add New Project**.
2. Import the GitHub repo you just pushed.
3. Framework preset auto-detects as **Next.js** — no config needed.
4. Click **Deploy**.

Every push to `main` after that redeploys automatically.

## Notes

- Fonts (Fraunces, Work Sans) load from Google Fonts at build time via `next/font/google`
  — this requires network access during `next build`, which Vercel's build servers have
  by default. A fully offline/sandboxed build environment (like a restricted CI box)
  may need the fonts self-hosted instead.
- All quiz state lives in React state only — refreshing the page resets it. If you want
  results to persist (e.g. so she can leave and come back), the natural place to add
  that is `localStorage` inside `app/page.tsx`.
