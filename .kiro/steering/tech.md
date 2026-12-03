# Tech — Pumpkin Panic: Candy Rain

- Single self-contained `index.html`. Zero external dependencies: no CDN, no
  images, no audio files, no webfonts. All art is Canvas 2D vector drawing;
  all sound is WebAudio synthesis.
- Vanilla JS only, no framework, no build step. Must run when opened from
  disk and from any static host.
- Mobile-first: touch drag is the primary control; keyboard and mouse are
  secondary. Target 60fps on iPhone Safari and desktop Chrome.
- `localStorage` only for the high score, always try/catch guarded.
