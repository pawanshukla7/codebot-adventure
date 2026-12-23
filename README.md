# CodeBot Adventure (prototype)

Early prototype for a kids' coding puzzle game — a rules engine + level pack for guiding **Bolt** the robot to the portal with simple `F` (go forward), `L` (turn left), `R` (turn right) commands.

This prototype explored a relative-direction turtle style of play with a whole-program repeat count:

- `app/src/main/assets/engine.js` — pure UMD game logic: direction handling, movement, rocks/water blocking, star collection, win/lose reasons, and star rating (`simulate(level, program, repeatCount)`, `rate(blocks, par)`).
- `app/src/main/assets/levels.js` — 3 worlds / 12 levels:
  - **Sunny Meadow** (`Sequencing`) — forward-only and turn commands, rocks and stars
  - **Loop Lagoon** (`Loops`) — repeat the whole program up to 5× to trace squares, stairs and laps around water
  - **Bug Bay** (`Debugging`) — levels that start with buggy preloaded code to fix
- `app/src/main/assets/fonts/fredoka-latin.woff2` — Fredoka font subset (OFL)
- `build/zipalign.py` — small helper for 4-byte-aligning stored entries in an APK.

The finished, playable game in the same spirit is **[codebot-quest](https://github.com/pawanshukla7/codebot-quest)** (absolute direction cards, repeat cards, UI, tests and signed APK).

## Status

The engine and level data are complete and can be required from Node (`require('./app/src/main/assets/engine.js')`). The Android UI shell for this prototype is not included in this folder.
