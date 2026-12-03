# Requirements Document — Pumpkin Panic: Candy Rain

## Introduction

Pumpkin Panic: Candy Rain is a single-file HTML5 Halloween arcade game. The player
moves a jack-o'-lantern bucket along the bottom of a night scene to catch falling
candies. It is built for the Kiroween 2026 hackathon, Costume Contest category:
a polished, spooky UI is a first-class requirement, not decoration. The game must
run as one self-contained `index.html` with zero external dependencies (no CDN,
no images, no audio files), playable on iPhone (touch) and desktop (mouse and
keyboard), and hosted as a static page.

## Glossary

- **Bucket**: the player-controlled jack-o'-lantern bucket at the bottom of the screen.
- **Candy**: a falling collectible. Types: candy corn (10 pts), lollipop (15 pts),
  chocolate (20 pts), golden pumpkin candy (50 pts, rare).
- **Hazard**: a falling object that costs a life when caught: rotten pumpkin, spider,
  bomb candy.
- **Combo**: consecutive candies caught without missing one; increases the score
  multiplier.
- **Life**: one of 3 pumpkin wicks. Losing all 3 ends the game.
- **Level**: difficulty stage; increases every 150 points.
- **Blood Moon Frenzy**: a 20-second double-score event every 5 levels.
- **High score**: best score stored in `localStorage`.

## Requirements

### Requirement 1: Single self-contained file

**User Story:** As a player, I want the game to load from one HTML file, so it
works from any static host with no build step.

#### Acceptance Criteria

1. WHEN the page loads THEN the game SHALL run from `index.html` alone with no
   network requests to external hosts.
2. WHEN the page loads THEN all graphics SHALL be drawn with Canvas 2D vector
   shapes and all styling SHALL be inline CSS.
3. WHEN the page loads THEN all sound effects SHALL be synthesized with WebAudio,
   with no audio files.

### Requirement 2: Core catch gameplay

**User Story:** As a player, I want to move the bucket and catch falling candies,
so the game is immediately fun.

#### Acceptance Criteria

1. WHEN a game starts THEN candies SHALL spawn at the top at random x positions
   and fall with gravity.
2. WHEN a candy overlaps the bucket THEN it SHALL be collected, particles SHALL
   burst, and the score SHALL increase by the candy value times the combo multiplier.
3. WHEN a hazard overlaps the bucket THEN one life SHALL be lost, the combo SHALL
   reset to zero, and the screen SHALL flash red.
4. WHEN a candy reaches the ground uncaught THEN the combo SHALL reset to zero
   and no life SHALL be lost.

### Requirement 3: Touch, mouse, and keyboard controls

**User Story:** As a player on iPhone or desktop, I want to control the bucket
with touch, mouse, or keyboard, so I can play on any device.

#### Acceptance Criteria

1. WHEN the player drags a finger horizontally THEN the bucket SHALL follow the
   finger x position with 1:1 mapping and light smoothing.
2. WHEN the player moves the mouse THEN the bucket SHALL follow the mouse x position.
3. WHEN the player holds Left/Right arrow keys or A/D THEN the bucket SHALL move
   in that direction, accelerating while held.
4. WHEN the player presses P or Space THEN the game SHALL pause or resume.
5. WHEN the player presses M THEN sound SHALL mute or unmute.
6. WHEN the player taps the screen or presses Enter THEN the game SHALL start or
   restart from the start screen or game-over screen.

### Requirement 4: Combo scoring

**User Story:** As a player, I want consecutive catches to multiply my score, so
skilled play is rewarded.

#### Acceptance Criteria

1. WHEN a candy is caught THEN the combo SHALL increase by 1.
2. WHEN the combo increases THEN the score multiplier SHALL be 1 + 0.1 × combo,
   capped at 5×.
3. WHEN a candy is missed or a hazard is caught THEN the combo SHALL reset to 0.
4. WHEN the combo is 10 or higher THEN the bucket SHALL show flames and the
   screen edges SHALL glow gold.

### Requirement 5: Lives and game over

**User Story:** As a player, I want a clear fail state, so each run has stakes.

#### Acceptance Criteria

1. WHEN a game starts THEN the player SHALL have 3 lives.
2. WHEN a hazard is caught THEN one life SHALL be lost.
3. WHEN lives reach 0 THEN the game SHALL end and show the game-over screen with
   score, best combo, candies caught, candies missed, and level reached.
4. WHEN the final score exceeds the stored high score THEN the high score SHALL
   be updated and the game-over screen SHALL show "NEW BEST!".

### Requirement 6: Levels and Blood Moon Frenzy

**User Story:** As a player, I want rising difficulty and surprise events, so
runs stay exciting.

#### Acceptance Criteria

1. WHEN the score passes each multiple of 150 THEN the level SHALL increase by 1
   and fall speed and spawn density SHALL increase.
2. WHEN the level increases THEN the player SHALL receive a +25 point bonus and a
   "LEVEL UP" floating message SHALL appear.
3. WHEN the level reaches a multiple of 5 THEN a 20-second Blood Moon Frenzy
   SHALL start: all scores ×2, golden candy spawn rate doubled, background moon
   turns blood red, and a banner SHALL announce it.
4. WHEN Blood Moon Frenzy ends THEN scoring SHALL return to normal and the moon
   SHALL return to pale gold.

### Requirement 7: Halloween night presentation (Costume Contest)

**User Story:** As a player and judge, I want a polished spooky night scene, so
the game is memorable at first sight.

#### Acceptance Criteria

1. WHEN the game renders THEN the scene SHALL show a gradient night sky, a glowing
   full moon, rooftop and dead-tree silhouettes, and flying bats.
2. WHEN the game runs THEN ambient particles (falling leaves and embers) SHALL
   drift continuously.
3. WHEN a candy is caught THEN a burst of candy-colored particles SHALL appear at
   the catch point.
4. WHEN the bucket moves THEN it SHALL tilt in the direction of movement and
   bounce on catch.
5. WHEN the game is in any state THEN the start screen, HUD, and game-over screen
   SHALL use the same Halloween visual language (orange/purple/black, glowing
   pumpkin, readable typography).

### Requirement 8: HUD and screens

**User Story:** As a player, I want to always know my score, combo, lives, and
level, so I can play without confusion.

#### Acceptance Criteria

1. WHEN the game runs THEN the HUD SHALL show score, combo, 3 life wicks, level,
   and high score.
2. WHEN the game is not running THEN a start screen SHALL show the title, how to
   play, the high score, and a start button.
3. WHEN the game is paused THEN a pause overlay SHALL show resume and restart
   buttons.
4. WHEN the game ends THEN a game-over screen SHALL show the final score, high
   score, best combo, candies caught, candies missed, level reached, and a
   play-again button.

### Requirement 9: Sound with WebAudio

**User Story:** As a player, I want synthesized sound effects, so the game feels
alive without audio files.

#### Acceptance Criteria

1. WHEN a candy is caught THEN a short "ding" SHALL play, pitched by candy type.
2. WHEN a golden candy is caught THEN an arpeggio SHALL play.
3. WHEN a hazard is caught THEN a low thud SHALL play.
4. WHEN the level increases THEN an ascending chime SHALL play.
5. WHEN the player presses M THEN all sound SHALL mute or unmute.
6. WHEN the page loads THEN audio SHALL NOT start before the first user
   interaction.

### Requirement 10: Mobile layout and performance

**User Story:** As an iPhone player, I want the game to fit my screen and run
smoothly, so it is actually playable on my phone.

#### Acceptance Criteria

1. WHEN the page loads on a phone THEN the canvas SHALL fit the viewport, the
   page SHALL NOT scroll, and double-tap zoom SHALL be disabled.
2. WHEN the game runs THEN all buttons SHALL be at least 44px and reachable by thumb.
3. WHEN the game runs THEN it SHALL target 60fps using requestAnimationFrame with
   pooled falling objects and capped particle counts.
4. WHEN localStorage is unavailable or throws THEN the game SHALL still run and
   skip high-score persistence.

### Requirement 11: No external assets

**User Story:** As the host, I want zero external requests, so the game works on
any static host and never breaks on a dead CDN.

#### Acceptance Criteria

1. WHEN the page loads THEN the browser SHALL make zero requests to hosts other
   than the page's own host.
2. WHEN the game is saved and opened from disk THEN it SHALL still run.
