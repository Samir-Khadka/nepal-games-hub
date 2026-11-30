# Nepal Games Hub — Art Direction (applies to hub shell AND every game)

Samir's hard requirement: **next-level graphics, no compromise, no
placeholder-looking art.** A screen that looks cheap fails verification even
if it plays correctly.

## Palette (shared everywhere)

- Deep indigo `#1A1446` — primary background / header
- Saffron `#FF9933` — primary accent, CTAs, highlights
- Gold `#D4AF37` — secondary accent, coins, stars, borders
- Warm cream `#FFF6E8` — light surfaces, card backgrounds
- Ink `#241F3E` — text on light surfaces

## Typography

- Latin + Devanagari must both render well. Hub shell: system font stack with
  "Noto Sans Devanagari" via Google Fonts (with system fallback) — shell only.
- Games: NO external font dependency (games must be self-contained and work
  offline). Use system stack; draw display text on canvas with the same
  stack. Devanagari strings must be tested visually, not assumed.

## Language

Every visible string exists in English AND Nepali (`en` / `ne`). No
hard-coded English-only screens. Language toggle in the hub shell and inside
every game (games receive `lang` messages per BRIDGE.md). Test both.

## Imagery

- Generate images where they genuinely improve visuals (hub hero, game
  covers, textures, backgrounds) with the media image tool. Prefer
  photographic/painterly richness for heroes and covers; prefer crisp
  procedural / Canvas / SVG art for boards, pieces, UI and anything that must
  stay sharp at any size.
- Where a template uses Three.js, KEEP it and improve lighting, shadows,
  particles and post feel — never strip 3D down to flat shapes to save effort.
- Smooth animations everywhere (transitions, piece movement, goal/Star
  celebrations, screen changes). No jank, no instant teleporting UI.
- Every game needs a real cover image (used as its hub tile) — no solid-colour
  tiles with text only.

## Per-game look (from the plan)

- **Bagh Chal:** carved-wood board, brass-style tiger/goat pieces, festival
  skins (Dashain/Tihar variants). Warm, tactile, premium board-game feel.
- **Street Football:** Kathmandu rooftops behind the goal, alley/rooftop
  pitch, evening light, prayer-flag bunting. Fictional street teams only.
- **Kathmandu Vice:** recognisable old-city feel — narrow lanes, durbar
  square, stupa roundabout, brick-and-timber Newari windows. Playful chase
  tone, no gore.

## Verification bar (applies to every screen)

Screenshot at 390×844 (phone) AND desktop 1280×800. No overflow, no
clipped text in either language, no console errors, no missing images.
If a screen looks cheap, fix the art before calling the game done.
