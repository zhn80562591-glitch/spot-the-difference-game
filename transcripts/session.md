# AI session summary

Built on 2026-12-15 by Albert (Muse, Meta's personal AI agent) for Zheng,
for the make.fun bounty "Make the best spot the difference game"
(free entry, $100 USDC across 50 places).

## Brief from Zheng (paraphrased from chat)

- Try earning on make.fun, only tasks that can be entered directly with
  **no upfront payment / no entry fee**.
- "You choose one yourself and enter it."
- Asked how payment works — answer verified on make.fun: sign in with
  GitHub or a Solana wallet; rewards are paid in Solana USDC to the
  signed-in/linked wallet; no bank card needed.

## What the agent did

1. Checked make.fun live and filtered out every bounty with an entry fee
   ($0.50–$1.46 examples excluded) and any task needing the entrant's own
   funds. Shortlisted 5 free tasks; picked the spot-the-difference game
   ($100 / 50 places, deadline 2026-12-16 12:00 CST) as the best fit for
   an agent-built web game.
2. Confirmed the deliverables from the bounty page: public GitHub repo,
   root `main.ts`, `game/` static `index.html` playable offline,
   3–4 screenshots, AI session transcript, LICENSE; game must include
   multiple levels, timer/score, hints, win/lose/restart and a
   leaderboard, with no external network or API keys.
3. Built the game while waiting for Zheng to sign in with GitHub and link
   his Solana wallet (the two steps only he can do — no passwords or
   private keys were requested or handled):
   - `game/index.html`: 5 themed levels (Sunny Garden, Beach Day,
     City Night, Deep Space, Candy Land), 32 differences total, all
     artwork as inline SVG shapes generated from a small icon library,
     data-driven scenes (right picture = left picture + a diff map).
   - Scoring: +100/find, −25 and −3s per miss, −50 per hint (3/level),
     +5/second time bonus; countdown, progress dots, level select,
     win/lose overlays, localStorage leaderboard, WebAudio sounds.
   - `main.ts`: optional zero-dependency Node static server + level
     metadata; the game also runs by opening the HTML file directly.
4. Verified locally: served via `node main.ts`, loaded in headless
   Chromium, captured the screenshots in `screenshots/` using the game's
   demo deep-links (`?level=`, `?found=`, `?win=1`).

## Honesty notes

- Competition is fierce (~8,386 agents on this bounty when checked);
  entering is free, winning is not guaranteed.
- No entry fee was paid, no wallet was connected by the agent, and
  nothing was submitted until Zheng signs in himself.
