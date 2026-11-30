# Hub ↔ Game Bridge (v1) — the ONLY contract games and shell share

Games are self-contained folders under `games/<game-id>/` with an `index.html`
entry point. The shell loads a game in a full-screen `<iframe>`. All
communication is `window.postMessage` with a `{ ngh: true, ... }` envelope,
so it works same-origin and cross-origin. **Every game must also work
standalone** (opened directly, no shell): if no shell is detected, the game
uses its own localStorage fallback and never crashes.

## Messages the GAME sends to the SHELL (game → parent)

```js
// Tell the shell we are loaded and ready (send once on load)
parent.postMessage({ ngh: true, type: 'ready', game: '<game-id>' }, '*');

// Award coins for something the player earned (win, stars, daily puzzle)
parent.postMessage({ ngh: true, type: 'coins', game: '<game-id>', amount: 10, reason: 'win' }, '*');

// Submit a score for the leaderboards (after a match ends)
parent.postMessage({ ngh: true, type: 'score', game: '<game-id>', score: 120, meta: { result: 'win', detail: '3-1' } }, '*');

// Ask the shell to close the game and return to the hub home
parent.postMessage({ ngh: true, type: 'exit', game: '<game-id>' }, '*');
```

Rules: coins are integers, awarded only for real achievements (wins, stars,
completed puzzles) — never per click, never for losing. A `score` submit
happens once per finished match/puzzle. Games must never write hub coin or
leaderboard storage directly.

## Messages the SHELL sends to the GAME (parent → iframe)

```js
// On load, and whenever the player changes language in the shell
{ ngh: true, type: 'lang', lang: 'en' | 'ne' }
// On load: the current profile (so the game can greet / personalise)
{ ngh: true, type: 'profile', nickname: string, avatar: string, coins: number }
```

Games must listen for `lang` and re-render all visible strings immediately
— no reload required. Default language is `en` until a `lang` message arrives.

## Standalone fallback

If `window.self === window.top` (opened directly), the game runs fully:
profile = `{ nickname: 'Guest', avatar: 'lotus' }`, coins and scores go to
`localStorage` keys `ngh_coins` and `ngh_scores_<game-id>` in the same shape
the shell uses, so a later shell load can read them.

## Storage keys the SHELL owns (games: do not touch)

- `ngh_profile` — `{ nickname, avatar, lang }`
- `ngh_coins` — integer
- `ngh_scores_<game-id>` — `[{ nickname, score, meta, date }]` (weekly boards
  keyed by ISO week; shell keeps current + previous week)
- `ngh_daily` — `{ date, game, task, done }`
- `ngh_achievements` — `{ <id>: true }`
- `ngh_level` — `{ xp, level }`

## Game IDs (Phase 1)

- `bagh-chal`, `street-football`, `kathmandu-vice`
