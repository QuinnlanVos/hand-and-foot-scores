# Hand & Foot Scorekeeper

A free, static, mobile-first scorekeeper for the card game **Hand & Foot**, hosted on GitHub Pages.

**Live:** https://quinnlanvos.github.io/hand-and-foot-scores/

## What it does
- **Name + 4-digit PIN accounts.** Pick your name and tap your PIN on the keypad, or create a player. Everyone shares one table.
- **Games for 2-6 players**, individual or **2-player teams** (2v2, 3 teams of 2). Registered players link to their stats; guests can be quick-added.
- **Visual round scoring.** Tap illustrated card piles to add Clean books, Dirty books, Wild books and Red 3s, toggle *Went Out*, then count melded cards and cards left in hand/foot with card-chip steppers (or just type the totals). A live bar adds it all up: *Melds & bonuses + Card points - Unplayed = Round total*.
- **House rules.** Every point value and the meld requirement per round (50 / 90 / 120 / 150) can be customised per game; the standard values are the defaults.
- **Stats page.** Leaderboard (games, wins, win %, average, high game, high round, books, going out), score-trend line chart, average-score and win-rate bars, melds stacked bars, and a tap-to-expand game history. Only *finished* games count. In team games, both partners are credited with the team's score and books.

## How data is stored
- Shared state is one JSON document on [textdb.dev](https://textdb.dev) under the key in `config.js`. Every change is an append-only operation with a unique id; each device reads, merges and writes back (with retry), so simultaneous edits from several phones are merged rather than overwritten.
- Everything is also cached in `localStorage`, so scoring keeps working offline and syncs when the connection returns. The small dot in the header shows sync status.
- **Honor system:** the PIN keeps friends from scoring as you; it is not bank-grade security, and anyone who has the link and technical skill could read the stored data. Don't store anything sensitive here.

## Files
`index.html`, `style.css`, `app.js` (app logic), `cards.js` (SVG card artwork), `charts.js` (SVG charts), `config.js` (storage key). No build step and no external scripts or fonts.
