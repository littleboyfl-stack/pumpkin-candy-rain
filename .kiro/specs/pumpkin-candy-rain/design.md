# Design Document — Pumpkin Panic: Candy Rain

## Overview

A single-file HTML5 canvas arcade game. One `index.html` (~1,200–1,600 lines)
contains inline CSS, one `<canvas>`, and one `<script>`. No build step, no
framework, no external assets. The game loop is `requestAnimationFrame` with a
fixed-timestep update and render split. All art is Canvas 2D vector drawing;
all audio is WebAudio synthesis. State is a small explicit state machine:
`menu → playing → paused → gameover`.

## Architecture

```
index.html
├── <style>        # Halloween theme, layout, overlays, responsive rules
├── <canvas id="game">
├── <div> overlays  # start screen, pause, game over, HUD (DOM for text clarity)
└── <script>
    ├── Config      # tuning constants (speeds, spawn rates, scoring)
    ├── Audio       # WebAudio synth: ding, arpeggio, thud, chime; mute flag
    ├── Storage     # localStorage high score, try/catch guarded
    ├── Entities    # Bucket, FallingObject (candy/hazard), Particle
    ├── Spawner     # spawn schedule by level; frenzy modifiers
    ├── Renderer    # background (sky, moon, rooftops, bats), entities, particles
    ├── Input       # touch, mouse, keyboard; unified bucket target x
    ├── Game        # state machine, score/combo/lives/level, collision, loop
    └── UI          # HUD updates, overlays, floating texts
```

DOM overlays are used for menus and HUD text (crisp text, easy buttons);
the canvas is used for the scene and gameplay only. This keeps the visual
work in one place and the interactive text accessible.

## Components and Responsibilities

- **Config**: single source of tuning numbers. Fall speed base 140 px/s + 12 px/s
  per level; spawn interval base 0.9s shrinking 0.04s per level (min 0.35s);
  golden candy 5% (10% in frenzy); hazard share 12% rising 1% per level (max 25%).
- **Audio**: one `AudioContext`, created lazily on first interaction. Functions:
  `ding(type)`, `arpeggio()`, `thud()`, `chime()`. Master gain node for mute.
- **Storage**: `pp_highscore_v1` key. Read on load, write on game over if beaten.
- **Entities**: plain objects in arrays. `falling[]` holds candies and hazards
  with `{kind, x, y, vy, r, rot, vr, value}`. `particles[]` holds `{x, y, vx, vy,
  life, color, size}`. Object pools reuse dead entries to avoid GC churn.
- **Spawner**: timer-based; each tick picks a kind by weighted random using the
  current level and frenzy state.
- **Renderer**: draws in order — sky gradient, stars, moon (with glow), distant
  rooftops + dead tree silhouettes, bats (sine flight), ambient leaves/embers,
  falling objects, bucket (with tilt + flame when combo ≥ 10), particles,
  floating texts. Blood Moon Frenzy swaps the palette (red moon, purple sky).
- **Input**: pointer events unify touch and mouse (`pointermove`/`pointerdown`
  on the canvas); keyboard via `keydown`/`keyup` with a held-keys set. Bucket
  target x is clamped to the canvas; bucket eases toward the target for smooth
  feel.
- **Game**: states `menu | playing | paused | gameover`. Update step: move
  bucket, spawn, move falling objects, collide (circle vs bucket rect), score,
  combo, lives, level checks, frenzy timer, particles, floating texts. Render
  step draws the current state (menu shows the scene idle with drifting
  particles behind the overlay).

## Data Models

```js
state = {
  mode: 'menu' | 'playing' | 'paused' | 'gameover',
  score: number, combo: number, bestCombo: number,
  lives: 3, level: 1, highScore: number,
  caught: number, missed: number,
  frenzy: { active: boolean, t: number }, // seconds remaining
  muted: boolean
}
fallingObject = { kind: 'corn'|'lollipop'|'choco'|'gold'|'rotten'|'spider'|'bomb',
                  x, y, vy, r, rot, vr, value }
particle = { x, y, vx, vy, life, maxLife, color, size, gravity }
```

## Visual Design

- Palette: night sky `#0b0620 → #2a0e3f` gradient; moon pale gold `#ffe9a8`
  with glow; pumpkin orange `#ff7a1a` / `#ffa940`; candy colors (corn yellow,
  lollipop pink, choco brown, gold `#ffd700`); hazard purple/grey; text
  `#ffe9c9` on dark panels.
- Typography: system stack with heavy weight and letter-spacing for the title
  (`"Pumpkin Panic"`), e.g. `font: 800 42px/1.1 system-ui`; no webfont
  dependency (zero external requests).
- Bucket: jack-o'-lantern — round pumpkin body, triangle eyes, jagged mouth,
  glow from inside; tilts ±12° with movement; flame particles when combo ≥ 10.
- Candies: candy corn (triangle, 3 bands), lollipop (circle + stick),
  chocolate bar (rounded rect + segments), golden candy (star glow).
  Hazards: rotten pumpkin (green-grey, flies), spider (body + 8 legs), bomb
  candy (black sphere + sparking fuse).
- Bats: small flapping silhouettes crossing the sky on sine paths.
- Feedback: catch burst (8–12 particles), red flash overlay on life loss,
  "LEVEL UP" and "BLOOD MOON!" floating banners, combo milestone text.

## Correctness Properties

- Score is always `sum(value × multiplier)`; multiplier derived from combo only.
- Lives never go below 0; game over fires exactly once per run.
- No candy spawns overlapping the bucket's starting position unfairly; spawn x
  is uniform across the width.
- Pause freezes updates but keeps rendering the frozen scene.
- Restart resets score, combo, lives, level, arrays, and frenzy.

## Error Handling

- `localStorage` access wrapped in try/catch; failure disables persistence only.
- `AudioContext` creation wrapped in try/catch; failure disables sound only.
- Resize: canvas resizes to container on `resize`/`orientationchange`, bucket
  x re-clamped; game state preserved.
- Visibility change: auto-pause when the tab is hidden during play.

## Testing Strategy

- Manual playtest checklist (run on desktop Chrome + iPhone Safari):
  1. Start, catch 10 candies, verify combo multiplier math by HUD.
  2. Catch a hazard, verify −1 life, combo reset, red flash.
  3. Miss a candy, verify combo reset, no life lost.
  4. Reach 150 points, verify level-up, +25 bonus, faster spawns.
  5. Reach level 5, verify Blood Moon Frenzy banner, ×2 scoring, red moon.
  6. Lose 3 lives, verify game-over screen numbers and NEW BEST! on record.
  7. Pause/resume, mute, restart, resize, rotate phone.
  8. Reload, verify high score persists.
- Automated smoke checks (run in Node, no browser): pure functions for
  scoring (`scoreFor(value, combo)`), level thresholds, and spawn weights are
  extracted into testable functions with a tiny `node --test` file.
- Acceptance: all of Requirement 1–11 criteria pass on iPhone Safari and
  desktop Chrome; page makes zero external requests (verify in DevTools
  Network tab).
