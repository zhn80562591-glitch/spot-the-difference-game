# 🔍 Spot the Difference — 5 Worlds

A polished spot-the-difference game in **one HTML file**. No build step, no
dependencies, no network calls — it plays fully offline, on desktop or phone.

![Level 1 — Sunny Garden](screenshots/level1-garden.png)

## Play

- **Browser:** open [`game/index.html`](game/index.html) — that's it.
- **Node (optional):** `npm start` (or `node main.ts`, Node ≥ 22) and visit
  <http://localhost:4173>.

Demo deep-links: `?level=3` jumps to a level, `?level=1&found=2` pre-marks
two finds, `?level=5&win=1` shows the victory screen.

## The game

Five hand-drawn SVG worlds, **32 differences** in total:

| Level | World | Differences | Time |
|------:|-------|------------:|-----:|
| 1 | Sunny Garden | 6 | 90s |
| 2 | Beach Day | 6 | 90s |
| 3 | City Night | 6 | 100s |
| 4 | Deep Space | 7 | 110s |
| 5 | Candy Land | 7 | 110s |

Changes are colour swaps, vanished objects and resizes — click either picture
to claim a find.

## Rules & features

- **+100** per find · wrong click **−25 pts and −3 seconds** · hint **−50**
  (3 per level, golden ring) · finish bonus **+5 per second** left
- Countdown timer with a low-time warning, progress dots, level select with
  cleared-level checkmarks
- Win / lose / restart flow, cumulative score across levels
- Local leaderboard (top 8, `localStorage` only — nothing leaves the device)
- Sound effects via WebAudio (mutable), responsive layout, touch friendly
- Every icon is an inline SVG shape drawn in code — zero image assets

## Screenshots

| City Night | Deep Space | Victory |
|---|---|---|
| ![City Night](screenshots/level3-city.png) | ![Deep Space](screenshots/level4-space.png) | ![Victory](screenshots/victory.png) |

## Project layout

```
main.ts                  Node entry: optional static server + level metadata
game/index.html          The whole game (markup, styles, icons, logic)
screenshots/             Screenshots used above
transcripts/session.md   How this was built (AI session summary)
LICENSE                  MIT
```

## License

MIT — see [LICENSE](LICENSE).
