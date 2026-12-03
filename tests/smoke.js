// Headless smoke run: node tests/smoke.js
// Loads index.html's script with stubbed DOM/canvas and plays a few seconds.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const code = html.match(/<script>([\s\S]*)<\/script>/)[1];

const noop = () => {};
const grad = { addColorStop: noop };
const ctx = new Proxy({}, {
  get: (t, k) => k in t ? t[k] : (k === 'createRadialGradient' || k === 'createLinearGradient') ? () => grad : noop,
  set: (t, k, v) => { t[k] = v; return true; }
});
function el() {
  const h = {};
  return {
    style: {}, children: [{ classList: { toggle: noop } }, { classList: { toggle: noop } }, { classList: { toggle: noop } }],
    classList: { toggle: noop, add: noop, remove: noop, contains: () => false },
    handlers: h, addEventListener: (ev, fn) => { (h[ev] = h[ev] || []).push(fn); },
    getContext: () => ctx, setPointerCapture: noop, set textContent(v) {}, width: 380, height: 300
  };
}
el.handlers = {};
const els = {};
let raf = null, now = 0;
const sandbox = {
  console, Math, Date, performance: { now: () => now },
  localStorage: { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } },
  document: {
    getElementById: id => els[id] || (els[id] = el()), createElement: () => el(), addEventListener: noop, hidden: false
  },
  window: { innerWidth: 390, innerHeight: 844, devicePixelRatio: 3, addEventListener: noop },
  requestAnimationFrame: fn => { raf = fn; }, setTimeout
};
sandbox.window.requestAnimationFrame = sandbox.requestAnimationFrame;
vm.createContext(sandbox);
vm.runInContext(code, sandbox);

let t = 0;
function step(ms) { t += ms; now = t; const f = raf; raf = null; f(t); }
for (let i = 0; i < 5; i++) step(16.7);
console.log('smoke: menu rendered');
els.btnStart.handlers.click[0]({ stopPropagation: noop });
const canvasEl = els.game;
const down = canvasEl.handlers.pointerdown[0], move = canvasEl.handlers.pointermove[0];
down({ pointerType: 'touch', clientX: 195, pointerId: 1 });
for (let i = 0; i < 7200; i++) {            // 2 simulated minutes
  if (i % 20 === 0) move({ pointerType: 'touch', buttons: 1, clientX: 195 + Math.sin(i / 90) * 170 });
  step(16.7);
}
console.log('smoke: 2 minutes of play OK');
