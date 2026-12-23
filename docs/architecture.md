# Architecture
- `main.js`: wires browser events, game, renderer, and HUD.
- `game.js`: stage lifecycle, pulse rules, runoff, win/loss checks.
- `player.js`: movement, gravity, jumping, and platform landing.
- `sluice.js`: pulse progress, cooldown, and lock state.
- `renderer.js`: canvas drawing only; it does not own game rules.
- `input.js`: translates keyboard and pointer events into game input.
- `level-data.js`: data-driven stage layouts.
The project uses native ES modules and has no runtime dependencies.