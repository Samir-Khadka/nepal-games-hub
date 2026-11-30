# Nepal Games Hub — Attribution

This project reuses material from **OpenGame** (https://github.com/nexu-io/opengame),
licensed under the **Apache License 2.0** (see `LICENSE` in this repo).

## Remixed templates (Phase 1)

| Hub game | OpenGame template | What was kept / changed |
|---|---|---|
| Kathmandu Vice | `neon-drift` (mechanics only) | No template files were copied: `neon-drift` ships no Three.js (its `index.html` is 2D-canvas pseudo-3D). Its traffic-weaving / boost / near-miss mechanics were re-implemented from scratch on real Three.js r147 (MIT, vendored in the game folder); art, city, missions, wanted level, language and hub wiring are original work for this hub. |

## Templates checked and NOT usable

The plan named `soccer-blitz-2d` and `stick-soccer-duel` (Street Football) and
`shanghai-vice` (Kathmandu Vice) as remix bases. Verification on 2026-11-30 found
those folders contain only `cover.webp` + `game.json` — no playable source
(`index.html`) exists for them anywhere in the OpenGame repository (only 27 of
~250 template folders ship an `index.html`; the repo catalog contains zero
soccer / shanghai / football sources). Per the plan's own verify-first rule,
Street Football was therefore built from scratch, and Kathmandu Vice was
remixed from the playable `neon-drift` driving template instead.

## Everything else

Bagh Chal, Street Football, the hub shell, all art, music, text and game
logic in this repo are original work created for the Nepal Games Hub, except
where a file itself states otherwise. No ripped assets are used anywhere.
All team, club and character names are fictional.
