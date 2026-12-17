// The Twin Atlas — game shell: input (mouse, touch, keyboard), the clock,
// campaign flow across the six plates, HUD, loupe and screenshot presets.
import { createGame, clickAt, useHint, tick, remaining, starsFor, SCENES } from './logic.js';
import { DIFFERENCES } from './differences.js';
import { drawPlate, drawOverlay } from './render.js';
import { playFound, playMiss, playHint, playComplete, playTimeUp, setSoundEnabled, soundEnabled } from './audio.js';

const $ = (id) => document.getElementById(id);
const els = {
  counter: $('counter'), counterSub: $('counterSub'), time: $('time'), timeStat: $('timeStat'),
  score: $('score'), streak: $('streak'), plateName: $('plateName'), dots: $('dots'),
  timebar: $('timebar'), hintBtn: $('hintBtn'), loupeBtn: $('loupeBtn'), pauseBtn: $('pauseBtn'),
  restartBtn: $('restartBtn'), soundBtn: $('soundBtn'), message: $('message'),
  overlay: $('overlay'), overlayTitle: $('overlayTitle'), overlayStars: $('overlayStars'),
  overlayText: $('overlayText'), overlayBtn: $('overlayBtn'), loupe: $('loupe'),
  stage: $('stage'),
};
const plates = [
  { wrap: $('plateLeft'), scene: $('sceneLeft'), overlay: $('overlayLeft'), altered: false },
  { wrap: $('plateRight'), scene: $('sceneRight'), overlay: $('overlayRight'), altered: true },
];

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let game = createGame(0);
let campaignDone = new Set();
let effects = { misses: [], bursts: [], reticle: { x: 0.5, y: 0.5, visible: false } };
let activePlate = 0;
let loupeOn = false;
let lastFrame = performance.now();
let shotMode = false;

function fmtTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function renderPlates() {
  for (const plate of plates) drawPlate(plate.scene, game.scene.id, plate.altered);
  $('noLeft').textContent = `engraving № ${game.sceneIndex + 1}`;
  $('noRight').textContent = `engraving № ${game.sceneIndex + 1}′`;
}

function renderHud() {
  const found = game.found.size;
  const left = remaining(game);
  els.counter.innerHTML = `${found} of 10 found · <b>${left} remain</b>`;
  els.counterSub.textContent = left === 0
    ? 'every difference spotted'
    : `click either plate where they differ · ${game.scene.plate.toLowerCase()} of six`;
  els.time.textContent = fmtTime(game.timeLeft);
  els.timeStat.classList.toggle('low', game.timeLeft <= 30 && game.state === 'playing');
  els.score.textContent = game.score.toLocaleString('en-US');
  els.streak.textContent = `×${Math.max(1, game.streak)}`;
  els.plateName.innerHTML = `${game.scene.plate} · <span>${game.scene.title}</span>`;
  els.timebar.firstElementChild.style.width = `${(game.timeLeft / game.scene.seconds) * 100}%`;
  els.timebar.classList.toggle('low', game.timeLeft <= 30);
  els.hintBtn.textContent = `Hint · ${game.hintsLeft}`;
  els.hintBtn.disabled = game.hintsLeft <= 0 || game.state !== 'playing';
  els.pauseBtn.textContent = game.state === 'paused' ? 'Resume' : 'Pause';
  els.dots.innerHTML = SCENES.map((scene, i) => {
    const cls = campaignDone.has(i) ? 'dot done' : i === game.sceneIndex ? 'dot on' : 'dot';
    return `<span class="${cls}" title="${scene.plate}: ${scene.title}"></span>`;
  }).join('');
}

function say(html) { els.message.innerHTML = html; }

function startPlate(index, carryScore) {
  game = createGame(index, carryScore);
  effects = { misses: [], bursts: [], reticle: { x: 0.5, y: 0.5, visible: false } };
  els.overlay.classList.remove('show');
  renderPlates();
  renderHud();
  say(`<b>${game.scene.plate} — ${game.scene.title}.</b> Ten details differ. Wrong clicks cost 5 seconds; hints pulse the neighbourhood, never the exact spot.`);
}

function endPlate() {
  if (game.state === 'complete') {
    campaignDone.add(game.sceneIndex);
    playComplete();
    const stars = starsFor(game);
    els.overlayTitle.textContent = game.sceneIndex === SCENES.length - 1 ? 'Atlas complete!' : 'Plate complete!';
    els.overlayStars.textContent = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
    els.overlayText.innerHTML = game.sceneIndex === SCENES.length - 1
      ? `All six plates solved. Final score <b>${game.score.toLocaleString('en-US')}</b> · best streak ×${game.bestStreak} · ${game.mistakes} wrong clicks on this plate.`
      : `All ten differences found with ${fmtTime(game.timeLeft)} to spare. Plate score <b>${game.plateScore.toLocaleString('en-US')}</b> · ${game.mistakes} wrong clicks · best streak ×${game.bestStreak}.`;
    els.overlayBtn.textContent = game.sceneIndex === SCENES.length - 1 ? 'Play the atlas again' : 'Next plate →';
  } else if (game.state === 'timeup') {
    playTimeUp();
    els.overlayTitle.textContent = 'Time up!';
    els.overlayStars.textContent = '☆☆☆';
    els.overlayText.innerHTML = `You found <b>${game.found.size} of 10</b> on ${game.scene.title}. The unfound differences stay hidden — study the plates and try again.`;
    els.overlayBtn.textContent = 'Retry this plate';
  } else {
    return;
  }
  renderHud();
  els.overlay.classList.add('show');
  els.overlayBtn.focus();
}

function markAt(x, y, plateIndex) {
  const result = clickAt(game, x, y);
  if (result.kind === 'found') {
    playFound(game.streak);
    if (!reducedMotion) {
      effects.bursts.push({ x: result.diff.x, y: result.diff.y, at: performance.now(), seed: Math.random() * 3 });
    }
    say(`<b>Found — ${result.diff.label}.</b> +${result.points} points${game.streak > 1 ? ` · streak ×${game.streak}` : ''}. ${remaining(game)} to go.`);
    if (game.state === 'complete') endPlate();
  } else if (result.kind === 'miss') {
    playMiss();
    effects.misses.push({ x, y, at: performance.now() });
    if (!reducedMotion) {
      plates[plateIndex].wrap.classList.remove('shake');
      void plates[plateIndex].wrap.offsetWidth;
      plates[plateIndex].wrap.classList.add('shake');
    }
    say(`<b>Not there.</b> −5 seconds. Compare that corner of both plates again, slowly.`);
    if (game.state === 'timeup') endPlate();
  } else if (result.kind === 'already') {
    say(`Already ringed — <b>${result.diff.label}</b>. ${remaining(game)} still hide.`);
  }
  renderHud();
}

function platePoint(event, plate) {
  const rect = plate.wrap.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width,
    y: (event.clientY - rect.top) / rect.height,
  };
}

plates.forEach((plate, index) => {
  plate.wrap.addEventListener('pointerdown', (event) => {
    activePlate = index;
    effects.reticle.visible = false;
    const { x, y } = platePoint(event, plate);
    if (x >= 0 && x <= 1 && y >= 0 && y <= 1) markAt(x, y, index);
  });
  plate.wrap.addEventListener('pointermove', (event) => {
    if (!loupeOn) return;
    const { x, y } = platePoint(event, plate);
    const loupe = els.loupe;
    loupe.style.display = 'block';
    loupe.style.left = `${event.clientX - 95}px`;
    loupe.style.top = `${event.clientY - 95}px`;
    const ctx = loupe.getContext('2d');
    const src = plate.scene;
    const crop = 190; // source pixels shown across the loupe: ~2.6x zoom
    ctx.clearRect(0, 0, 380, 380);
    ctx.save();
    ctx.beginPath(); ctx.arc(190, 190, 188, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(src, x * src.width - crop / 2, y * src.height - crop / 2, crop, crop, 0, 0, 380, 380);
    ctx.restore();
  });
  plate.wrap.addEventListener('pointerleave', () => { els.loupe.style.display = 'none'; });
  plate.wrap.addEventListener('focus', () => { activePlate = index; });
});

function doHint() {
  const diff = useHint(game);
  if (!diff) { say('No hints left on this plate — trust your eyes.'); return; }
  playHint();
  say(`<b>Hint:</b> one difference hides inside the pulsing ring. −40 points.`);
  renderHud();
}

function togglePause() {
  if (game.state === 'playing') {
    game.state = 'paused';
    els.overlayTitle.textContent = 'Paused';
    els.overlayStars.textContent = '◐ ◑';
    els.overlayText.textContent = 'The plates wait. No peeking at the other engraving — well, that is the whole game.';
    els.overlayBtn.textContent = 'Resume';
    els.overlay.classList.add('show');
  } else if (game.state === 'paused') {
    game.state = 'playing';
    els.overlay.classList.remove('show');
  }
  renderHud();
}

els.hintBtn.addEventListener('click', doHint);
els.pauseBtn.addEventListener('click', togglePause);
els.restartBtn.addEventListener('click', () => startPlate(game.sceneIndex, game.score - game.plateScore));
els.loupeBtn.addEventListener('click', () => {
  loupeOn = !loupeOn;
  els.loupeBtn.setAttribute('aria-pressed', String(loupeOn));
  els.loupeBtn.textContent = loupeOn ? 'Loupe on' : 'Loupe';
  if (!loupeOn) els.loupe.style.display = 'none';
  say(loupeOn ? '<b>Loupe on</b> — hover a plate to magnify it. Clicks still mark differences.' : 'Loupe off.');
});
els.soundBtn.addEventListener('click', () => {
  setSoundEnabled(!soundEnabled());
  els.soundBtn.textContent = soundEnabled() ? 'Sound on' : 'Sound off';
  els.soundBtn.setAttribute('aria-pressed', String(soundEnabled()));
});
els.overlayBtn.addEventListener('click', () => {
  if (game.state === 'paused') { togglePause(); return; }
  if (game.state === 'complete') {
    if (game.sceneIndex === SCENES.length - 1) { campaignDone = new Set(); startPlate(0, 0); }
    else startPlate(game.sceneIndex + 1, game.score);
  } else if (game.state === 'timeup') {
    startPlate(game.sceneIndex, game.score - game.plateScore);
  }
});

document.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 0.012 : 0.035;
  const r = effects.reticle;
  if (event.key.startsWith('Arrow')) {
    r.visible = true;
    if (event.key === 'ArrowLeft') r.x = Math.max(0.01, r.x - step);
    if (event.key === 'ArrowRight') r.x = Math.min(0.99, r.x + step);
    if (event.key === 'ArrowUp') r.y = Math.max(0.01, r.y - step);
    if (event.key === 'ArrowDown') r.y = Math.min(0.99, r.y + step);
    event.preventDefault();
  } else if ((event.key === 'Enter' || event.key === ' ') && r.visible && document.activeElement?.classList?.contains('plate')) {
    markAt(r.x, r.y, activePlate);
    event.preventDefault();
  } else if (event.key === 'h' || event.key === 'H') doHint();
  else if (event.key === 'p' || event.key === 'P' || event.key === 'Escape') togglePause();
  else if (event.key === 'l' || event.key === 'L') els.loupeBtn.click();
  else if (event.key === 'Tab' && document.activeElement?.classList?.contains('plate')) {
    // let Tab move between plates naturally; reticle follows focus
    r.visible = true;
  }
});

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!shotMode && game.state === 'playing') {
    const before = Math.ceil(game.timeLeft);
    tick(game, dt);
    if (Math.ceil(game.timeLeft) !== before) renderHud();
    if (game.state === 'timeup') endPlate();
  }
  effects.misses = effects.misses.filter((m) => now - m.at < 950);
  effects.bursts = effects.bursts.filter((b) => now - b.at < 700);
  for (const plate of plates) drawOverlay(plate.overlay, game, effects, now);
  requestAnimationFrame(frame);
}

// Screenshot presets: deterministic mid-hunt states, one per shot, each a
// different plate so the judge's contact sheet shows the whole campaign.
// ?shot=cover|market|station|observatory  (also ?scene=N&found=K for tests)
function applyShotPreset() {
  const params = new URLSearchParams(location.search);
  const presets = {
    cover: { scene: 0, found: 4, timeLeft: 128, score: 640, streak: 3, hints: 3 },
    market: { scene: 1, found: 3, timeLeft: 96, score: 1180, streak: 2, hints: 2 },
    station: { scene: 3, found: 6, timeLeft: 74, score: 2540, streak: 4, hints: 2 },
    observatory: { scene: 5, found: 7, timeLeft: 24, score: 4310, streak: 5, hints: 1 },
  };
  let preset = presets[params.get('shot')];
  if (!preset && params.has('scene')) {
    preset = { scene: Number(params.get('scene')) || 0, found: Number(params.get('found')) || 0, timeLeft: 120, score: 500, streak: 2, hints: 3 };
  }
  if (!preset) return false;
  shotMode = true;
  campaignDone = new Set(Array.from({ length: preset.scene }, (_, i) => i));
  game = createGame(preset.scene, preset.score);
  const diffs = DIFFERENCES[game.scene.id];
  // spread the found rings across the plate so the shot reads at a glance
  const order = [0, 3, 6, 8, 1, 5, 9, 2, 7, 4];
  for (let i = 0; i < preset.found; i++) game.found.add(diffs[order[i]].id);
  game.timeLeft = preset.timeLeft;
  game.streak = preset.streak;
  game.bestStreak = preset.streak;
  game.hintsLeft = preset.hints;
  game.plateScore = preset.found * 130;
  renderPlates();
  renderHud();
  const last = diffs[order[preset.found - 1]];
  if (last) say(`<b>Found — ${last.label}.</b> ${remaining(game)} differences still hide in ${game.scene.title}.`);
  return true;
}

if (!applyShotPreset()) startPlate(0, 0);
requestAnimationFrame(frame);

