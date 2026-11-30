# Kathmandu Vice — Nepal Games Hub (Phase 1)

A 3D old-city courier driving game. You are Ramesh the courier, racing a
saffron auto-rickshaw through Kathmandu's old city at dusk: brick-and-timber
Newari buildings, prayer flags, a stupa plaza, marigold petals on festival
night — and a police wanted level that rises the wilder you drive.

## Missions (all 2–4 minutes, 1–3 stars)

1. **Parcel Dash — Durbar Square**: deliver 1.4 km before the clock runs out.
2. **Checkpoint Escape — Thamel to Boudha**: survive 2 minutes; getting
   caught by police ends the run.
3. **Follow That Rickshaw**: tail the blue rickshaw to its stop without
   losing it or bumping it.
4. **Festival Parcel Dash — Indra Jatra**: dense traffic, short clock.

Stars pay coins via the hub bridge: 3★ = 30, 2★ = 20, 1★ = 10.
Getting caught costs a star (ends the run in mission 2). No gore; you are
a courier on a deadline, not a criminal.

## Controls

- Keyboard: ← → / A D steer, ↑ / W / Space boost (hold), ↓ / S brake,
  P / Esc pause, R restart.
- Touch: ◀ ▶ steer + BRAKE + BOOST buttons (big, thumb-friendly).
- Portrait phones get a rotate prompt with a "play in portrait anyway"
  fallback; landscape is recommended.

## Tech

- Three.js r147 (MIT), vendored as `three-r147.js` — no CDN, no external
  dependencies at runtime, works offline and standalone.
- Self-contained `index.html` (inline CSS/JS). Bilingual EN/NE everywhere;
  listens for hub `lang` / `profile` messages per `docs/BRIDGE.md` and
  falls back to localStorage (`ngh_coins`, `ngh_scores_kathmandu-vice`)
  when opened standalone.
- Sound is optional Web Audio only, with a mute toggle.

## Attribution

Driving mechanics remixed from OpenGame `neon-drift` (Apache 2.0) — see
`ATTRIBUTION.md`. Note: the template ships as 2D canvas, not Three.js, so
its traffic-weaving / boost / near-miss mechanics were re-implemented here
on real Three.js. All city art, missions, wanted level, language and hub
wiring are original work for this hub. Cover art is original generated art.

## Run locally

```sh
cd games/kathmandu-vice
python3 -m http.server 8130
# open http://localhost:8130/
```

## Verification

See `../verification/kathmandu-vice/` (screenshots + Playwright scripts
used to play full missions headlessly).
