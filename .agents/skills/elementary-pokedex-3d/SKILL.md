---
name: elementary-pokedex-3d
description: >-
  Use when adding or editing Pokémon in the Starlight Rotom Pokédex
  (pokedex.html, index.html party bar, assets/js/pokedex/*, assets/models/*.glb.js),
  tuning 3D poses/clips/framing, or updating the mobile/desktop 3D showcase modal.
---

# Starlight Rotom Pokédex & 3D Pipeline

## 1. Playground Positioning (Zero Course/School Feel)
- `pokedex.html` is a **pure Pokémon Playground** for 10-year-old 小語 — never organize it by math/Chinese unit lists or school dashboard tabs.
- Organize strictly by authentic Pokémon dimensions: **Official Type Pills**, **Feature Filters** (`已收服` / `同行隊伍` / `傳說・幻之` / `超級進化` / `異色形態`), **Sort** (`遇見順序` / `最近收服` / `全國編號` / `身高從高到矮`), **Search**, **Height Comparison Playground (`📏 身高排排站` with `1.4 m 小語` reference)**, **Surprise Encounter (`🎲 驚喜遇見！`)**, and **Who's That Pokémon silhouettes** for locked entries.
- `index.html` top Pokédex area stays ultra-compact: **unified single-row New-Catch + 6-slot Party Bar** (`❤️ 同行夥伴`, zero captain hierarchy, 0px extra height when new catches appear) + single **`⚡ 圖鑑大廳 (N) →`** CTA.

## 2. Single Source of Truth (`assets/js/pokedex/`)
- **`assets/js/pokedex/catalog.js`** (`window.PokedexCatalog`):
  - Add new Pokémon **only here** (`DEX_DATA`). `DEX_ORDER`, `DEX_META` (national #, height, Mega/Shiny/Legend flags), and present Type filter chips auto-derive from `DEX_DATA`.
  - Never hardcode Pokémon lists in `index.html` or `pokedex.html`.
  - Persistent keys:
    - `el_codex_unlocked_v1`: permanent monotonic unlock map (`{ unlocked, bestScore, quizTotal, unlockedAt }`).
    - `el_pokedex_party_v1`: ordered array of up to 6 chosen `dexId`s (no captain hierarchy).
    - `el_pokedex_seen_v1`: tracks greeted newly earned partners.
  - **Non-evicting unified new-catch rule**: If Xiaoyu's Party has `< 6` slots, auto-invite newly earned partners; if full (`6/6`), **never evict her custom team** — merge newly earned partners directly into the **same single horizontal Party Bar row** (`0px` extra height, with `NEW` badge and session-only `✕` dismiss) until she opens the partner in 3D.
- **`assets/js/pokedex/viewer.js`** (`window.PokedexViewer`) + **`assets/css/pokedex-viewer.css`**:
  - Single shared WebGL renderer (lazily created on modal open, disposed on close).
  - Opening an earned partner automatically calls `Catalog.markPartnerSeen(dexId)`.

## 3. Adding a 3D Model (`assets/models/<id>.glb.js`)
1. **100% real 3D models** (never 2D `illustrated: true` placeholders). Story/pedagogy always dictates Pokémon choice — `assets/models-vault/` (70 species / 128 Z-A models, see `tools/pkm-vault-catalog.json` & `tools/build_pkm_model.py`) is an optional offline cache, not a constraint.
2. **Mandatory JS global contract**:
   ```js
   window.__PKM_GLB__ = window.__PKM_GLB__ || {};
   window.__PKM_GLB__["<form-id>"] = "<base64-glb>";
   ```
   > Never export to `window.__PKM_MODELS` or other names; verify `head -c 120 assets/models/<form-id>.glb.js` before QA.
3. **Natural poses & 3–4+ animation clips**:
   - Never leave skeletal models in rigid T-pose or straight-rod bind pose; add natural idle + signature moves in `buildProceduralClips` inside `assets/js/pokedex/viewer.js` (match both base & numbered bone suffixes like `/^LArm(_\d+)?$/i` when shiny/regular rigs differ).
   - Non-PBR legacy models (`isTruePBR === false`) must pass through the shared pre-lit albedo calibration (no one-off hacks).
   - Mega/Primal/Complete evolutions must frame with increasing visual presence (`FORM_FRAME_PROFILE`), never shrinking smaller than base forms due to ribbons/wings.
4. Sync `admin/index.html` `UNITS` / Pokédex count whenever a new unit + partner is added.

## 4. Mobile & Desktop Modal Layout Contract
- **Mobile (`max-width: 820px`)**:
  - Full-bleed `100dvh` sheet (`padding: 0; border-radius: 0`), compact single-row header (`≤ 48px`, `No.` + name left, compact `❤️` `◀` `▶` `✕` icons right).
  - `.dex-body` MUST use `display: flex; flex-direction: column; overflow-y: auto;` with `flex: none` children (never CSS Grid `1fr` tracks that squash `.dex-stage-col` and overlap `.dex-stage-dock` onto `.dex-info-col`).
  - Large Pokémon stage: `.dex-canvas-wrap { height: clamp(380px, 56dvh, 520px); }`; single-row horizontally scrollable `.dex-dock-row` for forms & clips; hide verbose desktop gesture hint.

## 5. Mandatory Verification
Run headless Chrome (Metal ANGLE WebGL) on offline `file://` and visually inspect via `read_file`:
1. Desktop (`1280×860`): every new form + shiny/mega in `#dexModal` — confirm non-T-pose idle, correct arm/wing rotation signs, centered framing, all clip buttons populated, 0 console errors.
2. Mobile (`390×844`): `#dexModal` full-bleed `56dvh` canvas, `47px` header, zero dock/info overlap, zero horizontal overflow.
3. Party reorder (`◀`/`▶` + drag), unified New-Catch + Party Bar `0px` height delta on `index.html`, and `🆕 最近收服` sort.
