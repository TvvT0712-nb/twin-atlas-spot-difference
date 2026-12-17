// Rendering for The Twin Atlas: paints a plate (original or altered) and
// the overlay layer — found rings on both plates, hint pulse, miss marks,
// find bursts and the keyboard reticle.
import { makePainter, CRIMSON, GOLD, TEAL } from './paint.js';
import { DIFFERENCES } from './differences.js';
import { drawHarbourPlate, drawMarketPlate } from './scenes-harbour-market.js';
import { drawGlasshousePlate, drawStationPlate } from './scenes-glasshouse-station.js';
import { drawBakeryPlate, drawObservatoryPlate } from './scenes-bakery-observatory.js';

export const PLATE_PAINTERS = {
  harbour: drawHarbourPlate,
  market: drawMarketPlate,
  glasshouse: drawGlasshousePlate,
  station: drawStationPlate,
  bakery: drawBakeryPlate,
  observatory: drawObservatoryPlate,
};

export function drawPlate(canvas, sceneId, altered) {
  const ctx = canvas.getContext('2d');
  const painter = makePainter(ctx, canvas.width, canvas.height);
  PLATE_PAINTERS[sceneId](painter, (id) => altered);
  // plate border vignette, identical on both
  ctx.strokeStyle = 'rgba(35,32,27,0.55)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);
}

export function drawOverlay(canvas, game, effects, nowMs) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width; const H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const diffs = DIFFERENCES[game.scene.id];

  // hint pulse: a quadrant-sized breathing ring, never the exact spot
  if (game.hintedId && !game.found.has(game.hintedId)) {
    const diff = diffs.find((d) => d.id === game.hintedId);
    if (diff) {
      const pulse = 0.5 + 0.5 * Math.sin(nowMs / 280);
      ctx.strokeStyle = `rgba(217,154,43,${0.55 + pulse * 0.4})`;
      ctx.lineWidth = 7;
      ctx.setLineDash([18, 12]);
      ctx.beginPath();
      ctx.arc(diff.x * W, diff.y * H, (0.11 + pulse * 0.02) * W, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // found rings, numbered in find order
  let n = 0;
  for (const diff of diffs) {
    if (!game.found.has(diff.id)) continue;
    n += 1;
    const x = diff.x * W; const y = diff.y * H; const r = Math.max(diff.r, 0.042) * W;
    ctx.strokeStyle = 'rgba(255,253,246,0.95)';
    ctx.lineWidth = 13;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = CRIMSON;
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = CRIMSON;
    ctx.beginPath(); ctx.arc(x + r * 0.72, y - r * 0.72, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f7efdc';
    ctx.font = 'bold 21px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(n), x + r * 0.72, y - r * 0.72 + 1);
  }

  // miss marks fade out
  for (const miss of effects.misses) {
    const age = (nowMs - miss.at) / 900;
    if (age >= 1) continue;
    const x = miss.x * W; const y = miss.y * H; const s = 17;
    ctx.strokeStyle = `rgba(35,32,27,${0.85 * (1 - age)})`;
    ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
    ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
    ctx.stroke();
  }

  // find bursts: gold sparks flying out of the ring
  for (const burst of effects.bursts) {
    const age = (nowMs - burst.at) / 650;
    if (age >= 1) continue;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + burst.seed;
      const dist = (0.02 + age * 0.075) * W;
      const x = burst.x * W + Math.cos(a) * dist;
      const y = burst.y * H + Math.sin(a) * dist * 0.75;
      ctx.fillStyle = i % 3 ? GOLD : TEAL;
      ctx.globalAlpha = 1 - age;
      ctx.beginPath(); ctx.arc(x, y, 6.5 * (1 - age * 0.6), 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // keyboard reticle
  if (effects.reticle && effects.reticle.visible) {
    const { x, y } = effects.reticle;
    ctx.strokeStyle = TEAL; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x * W, y * H, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x * W - 44, y * H); ctx.lineTo(x * W - 16, y * H);
    ctx.moveTo(x * W + 16, y * H); ctx.lineTo(x * W + 44, y * H);
    ctx.moveTo(x * W, y * H - 44); ctx.lineTo(x * W, y * H - 16);
    ctx.moveTo(x * W, y * H + 16); ctx.lineTo(x * W, y * H + 44);
    ctx.stroke();
  }
}
