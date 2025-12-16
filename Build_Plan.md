React Kid Math Games Site Plan

Goal
- Local-friendly React site with two engaging math games for a 6-year-old.

Stack & Setup
- React with Vite (TypeScript, lightweight) + minimal deps in `test project/kid-math-games`.
- Package manager: npm.
- Run locally from that folder: npm install, npm run dev.
- Optional static export: npm run build for simple hosting; npm run typecheck for TS.
- Simple view-state navigation (no router needed) for home and the two games.
- Sound effects built with Web Audio (no external assets); customizable if you want your own audio files later.
- Decorative floating SVG “images” in the background for a playful look; easy to swap for custom art.

Landing Page
- Two large, colorful tiles linking to the games, with playful titles.
- Friendly short intro text; clear “Start” buttons.
- Simple nav/back-to-home from each game.

Game 1: Addition Adventure
- Single/two-digit addition within 20; easy (0–10) and medium (0–20) modes.
- Immediate feedback with success/fail cues; streak display; “New problem” button.
- Randomized prompts stay within the chosen range; gentle motion via hover only.
- Victory sound on correct answer; donkey-ish playful sound on wrong answer (Web Audio).

Game 2: Number Patterns or Shape Count
- Implemented Option A: missing-number patterns up to 30 with hints; “New pattern” button.
- Pattern lengths of 5 with steps 1–5 to keep it kid-friendly; hint reveals the counting step.
- Simple controls, quick rounds to maintain attention.
- Victory sound on correct answer; donkey-ish playful sound on wrong answer (Web Audio).

UX for Kids
- Large tap targets, high contrast, minimal text.
- Safe, readable fonts; gentle animations only.
- Keyboard/mouse/touch friendly; avoid overwhelming interactions.

Sounds & Assets
- Use simple placeholders (colors/emojis/tones).
- Note: easy swap for custom kid-friendly art/audio later.

Accessibility & Safety
- Readable text sizes; no external links/ads.
- Clear feedback; avoid flashing or harsh effects.

Extension Ideas
- Progress tracker or sticker collection.
- Timed mode toggle for short challenges.
- Printable worksheets or offline activity prompts.