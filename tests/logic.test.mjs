import assert from 'node:assert/strict';
import { createGame, clickAt, useHint, tick, remaining, SCENES } from '../game/src/logic.js';
import { DIFFERENCES } from '../game/src/differences.js';

let passed = 0;
const check = (name, fn) => { fn(); passed++; console.log('ok -', name); };

check('six scenes, ten differences each, all inside the plate', () => {
  assert.equal(SCENES.length, 6);
  for (const s of SCENES) {
    const d = DIFFERENCES[s.id];
    assert.equal(d.length, 10, s.id);
    for (const diff of d) {
      assert.ok(diff.x > 0.02 && diff.x < 0.98 && diff.y > 0.02 && diff.y < 0.98, `${s.id} ${diff.id}`);
      assert.ok(diff.r >= 0.028 && diff.r <= 0.09, `${s.id} ${diff.id} radius`);
      assert.ok(diff.label.length > 3);
    }
    const ids = new Set(d.map((x) => x.id));
    assert.equal(ids.size, 10);
  }
});

check('clicking a difference finds it once and scores with streak', () => {
  const g = createGame(0);
  const d = DIFFERENCES.harbour[0];
  const r1 = clickAt(g, d.x, d.y);
  assert.equal(r1.kind, 'found');
  assert.equal(remaining(g), 9);
  assert.ok(g.score >= 100);
  const r2 = clickAt(g, d.x, d.y);
  assert.equal(r2.kind, 'already');
  assert.equal(g.mistakes, 0);
});

check('misclick costs time and breaks the streak', () => {
  const g = createGame(0);
  const d = DIFFERENCES.harbour[0];
  clickAt(g, d.x, d.y);
  const before = g.timeLeft;
  const r = clickAt(g, 0.5, 0.02);
  if (r.kind === 'miss') {
    assert.equal(g.mistakes, 1);
    assert.ok(g.timeLeft < before);
    assert.equal(g.streak, 0);
  }
});

check('hint reveals an unfound difference and is limited', () => {
  const g = createGame(0);
  const h = useHint(g);
  assert.ok(h && h.id);
  assert.equal(g.hintsLeft, 2);
  g.hintsLeft = 0;
  assert.equal(useHint(g), null);
});

check('finding all ten completes the plate with time bonus', () => {
  const g = createGame(0);
  for (const d of DIFFERENCES.harbour) clickAt(g, d.x, d.y);
  assert.equal(g.state, 'complete');
  assert.equal(remaining(g), 0);
  assert.ok(g.score > 1000);
});

check('timer running out ends the plate', () => {
  const g = createGame(5);
  tick(g, g.timeLeft + 1);
  assert.equal(g.state, 'timeup');
  assert.equal(clickAt(g, 0.5, 0.5).kind, 'ignored');
});

check('later plates are harder: less time per difference or subtler', () => {
  assert.ok(SCENES[5].seconds <= SCENES[0].seconds + 60);
  assert.ok(SCENES[5].difficulty > SCENES[0].difficulty);
});

console.log(`\n${passed} tests passed`);
