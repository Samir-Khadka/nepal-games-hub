# Nepal Games Hub

A phone-first, bilingual (Nepali / English) web hub of Nepali games — one
identity, one coin, one leaderboard across every game.

Play it: https://samir-khadka.github.io/nepal-games-hub/

## Games (Phase 1)

- **Bagh Chal** — Nepal's classic tigers-and-goats board game. Play as goats
  or tigers against the computer (3 difficulties), pass-and-play, tutorial
  and daily puzzles. Built from scratch.
- **Street Football** — 2-minute arcade matches, first to 5, on Kathmandu
  rooftop pitches. Fictional street teams only (Thamel Strikers, Patan
  Kings, Boudha Boys, Lakeside Rovers). Quick match, penalty shootout and a
  weekly street league.
- **Kathmandu Vice** — mission driving and police chases through a dusk
  old-city map. Timed deliveries, checkpoint escapes, follow-that-rickshaw
  runs and festival parcel dashes, each with a star rating.

## Hub

Nickname + avatar profile (no email needed), hub coins earned in every game
and spent on cosmetics, weekly leaderboards, daily challenges, achievements
and levels. Progress is saved on the device. Full Nepali and English
interface throughout.

## Run it locally

The hub is static files. Serve the folder over HTTP (a service worker is
included, so `file://` is not enough):

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/

## Notes

- Coins are earned and spent in-game only — never bought with or exchanged
  for real money. No gambling, no cash prizes.
- All team, club and player names are fictional. Place names and public
  monuments appear as scenery only.
- Art and music are original or generated. See `ATTRIBUTION.md`.

## License

Apache License 2.0 — see `LICENSE`.
