# Pumpkin Panic: Candy Rain 🎃

A single-file Halloween arcade game for **Kiroween 2026** (Costume Contest).
Move a glowing jack-o'-lantern bucket through a haunted night and catch falling
candy. Combos multiply your score, hazards cost lives, and every fifth level
the Blood Moon rises for 20 seconds of double points.

Zero dependencies — one HTML file, Canvas-drawn art, WebAudio-synthesized
sound. Playable on iPhone and desktop.

## How to play

- **Move:** drag with finger / mouse, or Left/Right arrow keys (A/D).
- **Catch:** candy corn (10), lollipop (15), chocolate (20), golden pumpkin
  candy (50, rare). Consecutive catches build a combo multiplier up to 5x.
- **Avoid:** rotten pumpkins, spiders, bomb candy — each costs one of 3 lives.
- **Levels:** every 150 points the level rises (faster falls, +25 bonus).
  Every 5th level triggers a 20-second Blood Moon Frenzy: all scores x2.
- **Keys:** P / Space pause, M mute, Enter / tap to start and restart.

## Run it

Open `index.html` in any browser — no build step, no server needed. It also
runs when opened straight from disk.

## Deploy

Copy `index.html` to any static host. It makes zero requests to external
hosts, so it works anywhere.

## Built with Kiro

Spec-driven development in Kiro IDE: `requirements.md` (EARS format),
`design.md`, and `tasks.md` were written first in
`.kiro/specs/pumpkin-candy-rain/`; Kiro implemented them task by task.
Steering docs in `.kiro/steering/` (`product.md`, `tech.md`, `structure.md`)
kept the build on the single-file, zero-dependency constraint.

> Status: scaffold. `index.html` is created by Kiro in task 1 of
> `.kiro/specs/pumpkin-candy-rain/tasks.md` — this repo currently holds the
> spec, steering, submission draft, and repo files only.

## Repo layout

```
pumpkin-candy-rain/
├── .kiro/
│   ├── specs/pumpkin-candy-rain/   # requirements.md, design.md, tasks.md
│   └── steering/                   # product.md, tech.md, structure.md
├── index.html                      # the game (created by Kiro, task 1)
├── README.md
├── LICENSE                         # MIT
└── docs/submission.md              # Devpost submission text draft
```

> Do NOT add `.kiro/` to `.gitignore` — the Kiroween rules say that could
> disqualify the submission.

## License

MIT — see `LICENSE`.
