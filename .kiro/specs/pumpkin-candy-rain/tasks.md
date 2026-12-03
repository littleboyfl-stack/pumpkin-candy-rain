# Implementation Plan — Pumpkin Panic: Candy Rain

> Execute tasks in order. Each task is small enough to finish in one Kiro
> session. After each task, verify in the browser before moving on. Use the
> Auto router or Claude Sonnet 4.5 (Free-tier models) unless credits allow
> otherwise.

- [x] 1. Project scaffold
  - Create `index.html` with inline CSS, `<canvas id="game">`, DOM overlays
    (start screen, pause, game over, HUD), and one `<script>` block.
  - Create `README.md`, `LICENSE` (MIT), `.gitignore` (never ignore `.kiro/`).
  - Verify the page loads with no console errors and zero external requests.
  - _Requirements: 1.1, 1.2, 11.1, 11.2_

- [x] 2. Game loop and state machine
  - Implement `requestAnimationFrame` loop with fixed-timestep update and
    render split; states `menu | playing | paused | gameover`.
  - Implement canvas resize to container, bucket x re-clamp, auto-pause on
    `visibilitychange`.
  - _Requirements: 10.1, 10.3_

- [x] 3. Bucket and input
  - Draw the jack-o'-lantern bucket (pumpkin body, triangle eyes, jagged mouth,
    inner glow) with tilt by movement direction.
  - Implement unified input: pointer drag (touch + mouse) and keyboard
    Left/Right or A/D with acceleration; clamp bucket to canvas.
  - Implement P/Space pause, M mute, Enter/tap to start and restart.
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 7.4_

- [x] 4. Falling objects and collision
  - Implement the spawner with level-based speed and interval; weighted random
    kinds (candy corn 10, lollipop 15, chocolate 20, golden 50 at 5%,
    hazards 12% rising with level).
  - Draw each kind as a distinct vector shape (corn triangle, lollipop,
    chocolate bar, golden star, rotten pumpkin, spider, bomb with fuse).
  - Implement circle-vs-bucket collision; catch → score + particles; hazard
    catch → −1 life + red flash + combo reset; missed candy → combo reset.
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 5.1, 5.2_

- [x] 5. Scoring, combo, lives, and game over
  - Implement score, combo, multiplier `1 + 0.1 × combo` capped at 5×, and the
    HUD (score, combo, 3 life wicks, level, high score).
  - Implement game-over flow with final stats and "NEW BEST!" when the record
    is beaten; persist the high score in `localStorage` with try/catch.
  - Extract `scoreFor(value, combo)` as a pure function and add a tiny
    `node --test` smoke test.
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 5.3, 5.4, 8.1, 8.4, 10.4_

- [x] 6. Levels and Blood Moon Frenzy
  - Implement level-up every 150 points (+25 bonus, "LEVEL UP" floating text,
    faster spawns).
  - Implement Blood Moon Frenzy every 5 levels: 20 seconds, ×2 scoring,
    doubled golden rate, red moon + purple sky, banner announcement.
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [x] 7. Night scene and particles
  - Render gradient sky, stars, glowing moon, rooftop + dead-tree silhouettes,
    sine-path bats, ambient falling leaves and embers.
  - Implement the particle system (catch bursts, bucket flame at combo ≥ 10,
    gold screen-edge glow, floating texts) with pooled objects and capped counts.
  - _Requirements: 7.1, 7.2, 7.3, 7.5_

- [x] 8. Sound with WebAudio
  - Implement lazy `AudioContext` (first interaction only), `ding` per candy
    type, golden arpeggio, hazard thud, level-up chime, master mute (M).
  - Wrap audio setup in try/catch so failure disables sound only.
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_

- [x] 9. Screens and HUD polish
  - Build the start screen (title, how to play, high score, start button),
    pause overlay (resume/restart), and game-over screen (stats + play again).
  - Apply the single Halloween visual language across all screens
    (orange/purple/black, glowing pumpkin, readable type).
  - _Requirements: 8.2, 8.3, 7.5_

- [x] 10. Mobile pass and performance
  - Verify on iPhone Safari: viewport fit, no scroll, no double-tap zoom,
    buttons ≥ 44px, touch drag follows 1:1.
  - Verify 60fps on desktop Chrome and iPhone; confirm zero external requests
    in DevTools Network tab; run the manual playtest checklist from design.md.
  - Fix every issue found before calling the game done.
  - _Requirements: 10.1, 10.2, 10.3, 10.4_

- [ ] 11. Ship checklist
  - Confirm `.kiro/` is committed and not in `.gitignore`; push to the public
    GitHub repo with the MIT license visible.
  - Deploy `index.html` to the static host and verify the live URL returns 200.
  - Record the demo video (under 3 minutes) and write the submission text.
  - _Requirements: 1.1, 11.1_
