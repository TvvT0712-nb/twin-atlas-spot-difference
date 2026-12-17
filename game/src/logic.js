// Pure game rules for The Twin Atlas: no DOM, no canvas, so the test suite
// can play whole plates in Node. main.js owns input and rendering.
import { SCENES, DIFFERENCES } from './differences.js';

export { SCENES, DIFFERENCES };

export const MISS_TIME_PENALTY = 5;
export const HINTS_PER_PLATE = 3;

export function createGame(sceneIndex = 0, carryScore = 0) {
  const scene = SCENES[sceneIndex % SCENES.length];
  return {
    sceneIndex: sceneIndex % SCENES.length,
    scene,
    state: 'playing', // playing | paused | complete | timeup
    found: new Set(),
    mistakes: 0,
    streak: 0,
    bestStreak: 0,
    score: carryScore,
    plateScore: 0,
    hintsLeft: HINTS_PER_PLATE,
    hintedId: null,
    timeLeft: scene.seconds,
    elapsed: 0,
    lastFindAt: -99,
  };
}

export function remaining(game) {
  return DIFFERENCES[game.scene.id].length - game.found.size;
}

export function differenceAt(game, x, y) {
  // Nearest unfound-or-found difference whose disc contains the point.
  // Aspect: plates are 4:3, so y distance is scaled to match x units.
  let best = null;
  let bestDist = Infinity;
  for (const diff of DIFFERENCES[game.scene.id]) {
    const dx = x - diff.x;
    const dy = (y - diff.y) * 0.75;
    const dist = Math.hypot(dx, dy);
    if (dist <= diff.r && dist < bestDist) { best = diff; bestDist = dist; }
  }
  return best;
}

export function clickAt(game, x, y) {
  if (game.state !== 'playing') return { kind: 'ignored' };
  const diff = differenceAt(game, x, y);
  if (diff && game.found.has(diff.id)) return { kind: 'already', diff };
  if (!diff) {
    game.mistakes += 1;
    game.streak = 0;
    game.timeLeft = Math.max(0, game.timeLeft - MISS_TIME_PENALTY);
    if (game.timeLeft <= 0) game.state = 'timeup';
    return { kind: 'miss', x, y };
  }
  game.found.add(diff.id);
  if (game.hintedId === diff.id) game.hintedId = null;
  const quick = game.elapsed - game.lastFindAt <= 8;
  game.streak = quick ? game.streak + 1 : 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.lastFindAt = game.elapsed;
  const points = 100 + (game.streak - 1) * 25 + game.scene.difficulty * 10;
  game.score += points;
  game.plateScore += points;
  let bonus = 0;
  if (remaining(game) === 0) {
    bonus = Math.round(game.timeLeft) * 5 + Math.max(0, 300 - game.mistakes * 50);
    game.score += bonus;
    game.plateScore += bonus;
    game.state = 'complete';
  }
  return { kind: 'found', diff, points, bonus };
}

export function useHint(game) {
  if (game.state !== 'playing' || game.hintsLeft <= 0) return null;
  const unfound = DIFFERENCES[game.scene.id].filter((d) => !game.found.has(d.id));
  if (!unfound.length) return null;
  // Hint the difference the player has had longest to notice: the first
  // unfound in plate order is deterministic and testable; the UI pulses a
  // quadrant-sized ring, not the exact spot, so the hunt stays fair.
  const diff = unfound[0];
  game.hintsLeft -= 1;
  game.hintedId = diff.id;
  game.score = Math.max(0, game.score - 40);
  game.plateScore = Math.max(0, game.plateScore - 40);
  return diff;
}

export function tick(game, dtSeconds) {
  if (game.state !== 'playing') return game.state;
  game.elapsed += dtSeconds;
  game.timeLeft = Math.max(0, game.timeLeft - dtSeconds);
  if (game.timeLeft <= 0 && remaining(game) > 0) game.state = 'timeup';
  return game.state;
}

export function starsFor(game) {
  if (game.state !== 'complete') return 0;
  if (game.mistakes === 0 && game.hintsLeft === HINTS_PER_PLATE) return 3;
  if (game.mistakes <= 3) return 2;
  return 1;
}
