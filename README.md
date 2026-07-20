# HurraLingo — Content Studio

A UI-only demo of the teacher content wizard. There is no backend: generation is simulated
with a `setInterval` ticker, the preview is a placeholder frame, and the topic library is
seed data held in memory (`src/wizard/topics.js`). Uploaded documents are listed but never
read. Swapping in a real backend means replacing `topics.js` and `runGeneration`, not the
screens.

```bash
npm install
npm run dev
```

## Flow

Four steps in a left sidebar (Language & Format → Content Options → Topic & Materials →
Review & Generate). Completed steps show a checkmark and can be clicked to go back and edit;
future steps are disabled until reached.

Step 2 is driven entirely by `OPTION_SCHEMA` — each content type declares its own fields, so
a game offers a mascot and a PDF summary never does. A field with `showIf` only appears once
its parent is switched on (mascot character follows the mascot toggle). Changing content type
reseeds the options from that type's defaults.

Step 3 is the topic library. Topics are rows of grade · language · theme · CEFR level · topic,
filtered by the language chosen in step 1 plus grade/level/theme/search. A teacher who needs a
topic that isn't there fills in all four fields and it joins the library, tagged `YOURS`, ready
to reuse. Step 3 is the only gate in the wizard — Continue stays disabled until a topic is
selected. Changing language clears a topic picked in the previous one. PDFs and other reference
documents are attached here (names and sizes only; nothing is parsed).

Step 4 moves through four phases — `form` → `loading` → `preview` → `approved` — tracked in
`status`. "Not quite right" opens the feedback modal; regenerating replays the loading
animation and bumps the version counter.

## Structure

- `src/wizard/WizardContext.jsx` — all wizard state and actions
- `src/wizard/constants.js` — steps, languages, content types, `OPTION_SCHEMA`, palettes, agents
- `src/wizard/topics.js` — the topic taxonomy: grades, CEFR levels, themes, seed rows, filtering
- `src/steps/` — one component per step; step 4's phases live in `src/steps/step4/`
- `src/components/` — sidebar, top bar, footer nav, pill toggle, option field, feedback modal

Design tokens (colors, fonts) are defined as Tailwind theme variables in `src/index.css`.

## Demo-only affordances

The AI model picker on step 4 (Claude / Gemini / Both agents, each with a model variant) is
a development demo, as flagged in the design handoff. In a real build it should sit behind a
dev or internal-tools flag rather than ship to teachers. Its metrics (process time, tokens)
are random values generated per run, and the variant is a label only — nothing is dispatched
to a real model. Variant lists live in `VARIANTS` in `src/wizard/constants.js`.
