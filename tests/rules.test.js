// Run with: node --test tests/
// Extracts the PURE block from index.html so the single-file rule holds.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const m = html.match(/\/\* PURE:START \*\/([\s\S]*?)\/\* PURE:END \*\//);
assert.ok(m, 'PURE block not found in index.html');
const R = new Function(m[1] + '; return {CFG,VALUES,multiplier,scoreFor,nextLevelAt,isFrenzyLevel,fallSpeed,spawnInterval,kindWeights,pickKind,isHazard};')();

test('multiplier is 1 + 0.1*combo, capped at 5', () => {
  assert.strictEqual(R.multiplier(0), 1);
  assert.strictEqual(R.multiplier(10), 2);
  assert.strictEqual(R.multiplier(40), 5);
  assert.strictEqual(R.multiplier(500), 5);
});

test('scoreFor applies combo and frenzy', () => {
  assert.strictEqual(R.scoreFor(10, 0, false), 10);
  assert.strictEqual(R.scoreFor(10, 10, false), 20);
  assert.strictEqual(R.scoreFor(50, 100, false), 250);
  assert.strictEqual(R.scoreFor(20, 5, true), 60);
});

test('level thresholds and frenzy every 5th level', () => {
  assert.strictEqual(R.nextLevelAt(1), 150);
  assert.strictEqual(R.nextLevelAt(3), 450);
  assert.deepStrictEqual([1, 2, 4, 5, 10].map(R.isFrenzyLevel), [false, false, false, true, true]);
});

test('difficulty ramps and is bounded', () => {
  assert.ok(R.fallSpeed(5) > R.fallSpeed(1));
  assert.ok(R.fallSpeed(999) <= R.CFG.maxFall);
  assert.ok(R.spawnInterval(2) < R.spawnInterval(1));
  assert.strictEqual(R.spawnInterval(999), R.CFG.minInterval);
});

test('spawn weights sum to 1; hazards capped at 25%; frenzy doubles gold', () => {
  for (const [lvl, fr] of [[1, false], [10, false], [99, true]]) {
    const w = R.kindWeights(lvl, fr);
    assert.ok(Math.abs(w.reduce((a, b) => a + b[1], 0) - 1) < 1e-9);
    const hz = w.filter(x => R.isHazard(x[0])).reduce((a, b) => a + b[1], 0);
    assert.ok(hz <= 0.25 + 1e-9);
  }
  const g = lvl => R.kindWeights(1, lvl).find(x => x[0] === 'gold')[1];
  assert.strictEqual(g(true), 2 * g(false));
});

test('pickKind covers the whole [0,1) range', () => {
  assert.strictEqual(R.pickKind(1, false, 0), 'corn');
  assert.ok(R.isHazard(R.pickKind(1, false, 0.9999)));
});
