---
name: elementary-unit-qa
description: >-
  Use when verifying elementary learning units, homepage, or Pokédex UI across
  desktop (650p/768p/860p) and mobile (390x844 single vertical screen), running
  the 3-agent audit panel, or applying scripted multi-file HTML/CSS updates.
---

# Elementary Unit & Portal Multi-Viewport QA Runbook

## 1. Syntax & Data Integrity Checks
1. Run `node --check` on every modified JS file (`assets/js/units/*.js`, `assets/js/pokedex/*.js`, `assets/js/core/*.js`, `assets/js/subjects/**/*.js`).
2. Verify quiz manifests (`assets/js/units/<unit>.js`) before browser QA:
   - Every base question and every variant uses `exp` (not `okExp` on quiz items; `okExp` is warmup-only).
   - Every `hint` references exact wording/numbers from its own variant's prompt/passage (zero stale copy-pasted clues).
   - Correct option indices (`ans`) are varied across base + 2 variants (avoid all 3 variants sharing the same `ans`).
   - Companion copy (`comp.ask` / `comp.ok`) is variant-safe (no hardcoded numbers or gender/animal pronouns like `牠` when a variant features a human).
   - `unit.gemini.quickPrompts` uses `{ label, prompt }` objects.
   - Zero forbidden adult/curriculum/marketing strings on student-facing screens (`108 課綱`, `康軒`, `翰林`, `南一`, `段考`, `動態繪本`, `3D`, `離線可用`, `免 API Key`, `記住這句就好`).

## 2. Headless Chrome Offline `file://` Multi-Viewport Matrix
Use local `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` over native CDP (`--headless=new --enable-webgl --use-gl=angle --use-angle=metal`) directly on `file:///Users/andy/code/elementary/...` (no 4x CPU throttling needed for this project):

| Target | Viewports | Themes | Mandatory Pass Criteria |
| :--- | :--- | :--- | :--- |
| **Learning Units** | Desktop `1280×650`, `1280×768`, `1280×860` + **Mobile `390×844`** | Light + Dark | `ERRORS: 0`; `scrollH === innerH` on Beat 1–3 & Warmup/Quiz; zero overlap between `.info-deck` and `.wiz-footer`; mobile `.wiz-footer` pinned single-line (`height ~50px`, button height `≤ 38px`, zero 2-line wrap); `.img-stage-slot` `≤ 27dvh` on mobile; horizontal `70px` `.companion-stage`. |
| **Homepage `index.html`** | Desktop `1280×860` + **Mobile `390×844`** | Light + Dark | Zero horizontal overflow (`scrollWidth <= innerWidth`); compact single-row Hero with circular `🌙`/`☀️` icon button; 6-slot Party Bar stays **1 row** on mobile (`≤ 120px`); `.activity-dock` shows side-by-side 2 columns on desktop when both new-catch & resume exist; `.filter-bar` single scrollable row on mobile. |
| **Pokédex `pokedex.html`** | Desktop `1280×860` + **Mobile `390×844`** | Light + Dark | Zero horizontal overflow; Party Dock & filter rows stay single scrollable rows on mobile; Type/Feature/Search/Height modes accurate; `#dexModal` full-bleed `56dvh` stage with zero dock/info overlap. |
| **Parent Admin `admin/index.html`** | Desktop `1280×860` | Light | Unit count and Pokédex count match `index.html` and `catalog.js`, 0 console errors. |

Always visually inspect captured PNGs and 2fps AI-loop contact sheets via `read_file` before committing. Also run `node tools/qa-regression.mjs` (full 13-page functional & layout check) and `node tools/gen-storybook-loop.mjs audit` (verifies all `.mp4` clips stay rock-steady `< 0.30px` PTP / `< 0.08px` RMS with zero 6 Hz VAE shudder).

## 3. Safe Scripted Multi-File Editing Guardrail
When updating multiple legacy HTML/CSS files via Node/Python scripts:
1. **Never** use open-ended cross-line regexes (`[\s\S]*?`) spanning across CSS blocks without scoping first to the exact parent section (e.g., slicing from `s.indexOf("    @media (max-width: 759px) {")`) and asserting `Math.abs(deltaLines) < expectedBound`.
2. **Always** run `git diff --stat` (or `git show --stat HEAD`) immediately after editing/committing and verify every file's insertion/deletion count matches expectations before finishing.

## 4. Parallel 3-Agent Read-Only Audit (`elementary-peer`)
For every new unit or major redesign, invoke in parallel via `invoke_subagent` (passing real screenshot/crop paths):
1. `study-buddy`: 10-year-old tone, anti-spoiler, logical flow, Pokémon/animal charm, companion crop alignment.
2. `curriculum-auditor`: Grade 4 108-curriculum scope (康軒 Math / 南一 Chinese), standard notation, exhaustive answer & hint verification.
3. `visual-ux-auditor`: 100% picture-to-text count consistency, pixel-locked transitions, desktop (`650p/768p/860p`) + mobile (`390×844`) zero-clip/zero-scroll verification.
