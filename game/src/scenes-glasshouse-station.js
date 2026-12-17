// Plates III–IV: The Glasshouse and Night Train to Brineford.
import { INK, PAPER, CRIMSON, TEAL, GOLD, SAGE, drawClock, drawCat, drawWindowGrid, drawStars } from './paint.js';

export function drawGlasshousePlate(p, alt) {
  p.skyGradient([[0, '#cfe8d8'], [0.5, '#eef3d8'], [1, '#d8e6c0']]);
  // glass roof panes
  for (let i = 0; i < 6; i++) {
    const x = i / 6;
    p.poly([[x, 0.30], [x + 0.5 / 6 + 0.02, 0.04], [x + 1 / 6, 0.30]], i === 2 && alt('pane') ? 'rgba(240,180,90,0.55)' : 'rgba(190,225,225,0.5)');
    p.line(x, 0.30, x + 0.5 / 6 + 0.02, 0.04, '#4a6b5a', 0.006);
  }
  p.line(0, 0.30, 1, 0.30, '#4a6b5a', 0.008);
  p.line(0.5, 0.04, 0.5, 0.30, '#4a6b5a', 0.006);
  for (const x of [0.02, 0.25, 0.5, 0.75, 0.98]) p.line(x, 0.30, x, 0.82, '#4a6b5a', 0.007);
  p.line(0, 0.56, 1, 0.56, '#4a6b5a', 0.005);
  p.circle(0.88, 0.12, 0.04, '#ffdf8e'); p.ring(0.88, 0.12, 0.055, 'rgba(217,154,43,0.5)', 0.007);
  // hanging plants
  for (const [x, len] of [[0.14, 0.16], [0.36, 0.12], [0.64, 0.18], [0.86, 0.13]]) {
    p.line(x, 0.10, x, 0.10 + len, '#4a6b5a', 0.004);
    p.poly([[x - 0.028, 0.10 + len], [x + 0.028, 0.10 + len], [x + 0.018, 0.16 + len], [x - 0.018, 0.16 + len]], '#b3613c');
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      p.ellipse(x + Math.cos(a) * 0.03, 0.09 + len + Math.sin(a) * 0.022, 0.018, 0.009, i % 2 ? SAGE : '#87a860', a);
    }
  }
  // butterflies — one missing
  const butterfly = (x, y, colour) => {
    p.ellipse(x - 0.014, y, 0.015, 0.01, colour, -0.6);
    p.ellipse(x + 0.014, y, 0.015, 0.01, colour, 0.6);
    p.ellipse(x, y + 0.004, 0.004, 0.014, INK);
  };
  butterfly(0.38, 0.24, '#c95d7b');
  if (!alt('butterfly')) butterfly(0.415, 0.275, '#e8a13a');
  butterfly(0.72, 0.20, '#7a9cc6');
  // thermometer on the right post
  p.roundRect(0.895, 0.30, 0.02, 0.16, 0.009, PAPER);
  p.rect(0.901, alt('thermo') ? 0.325 : 0.375, 0.008, alt('thermo') ? 0.115 : 0.065, CRIMSON);
  p.circle(0.905, 0.452, 0.013, CRIMSON);
  for (let i = 0; i < 5; i++) p.line(0.905, 0.315 + i * 0.028, 0.913, 0.315 + i * 0.028, INK, 0.0025);
  // soil beds + path
  p.rect(0, 0.82, 1, 0.18, '#6b4f35');
  p.poly([[0.44, 1], [0.50, 0.82], [0.56, 0.82], [0.64, 1]], '#c9b18a');
  for (let i = 0; i < 5; i++) p.ellipse(0.515 + i * 0.012, 0.86 + i * 0.032, 0.035 - i * 0.002, 0.014, '#b89a6e');
  // tulip rows (left bed) — one tulip changes colour
  const tulip = (x, y, s, colour) => {
    p.line(x, y, x, y - s * 1.6, SAGE, 0.005);
    p.ellipse(x - s * 0.35, y - s * 0.7, s * 0.4, s * 0.16, SAGE, -0.7);
    p.poly([[x - s * 0.45, y - s * 2.1], [x - s * 0.2, y - s * 1.75], [x, y - s * 2.25], [x + s * 0.2, y - s * 1.75], [x + s * 0.45, y - s * 2.1], [x + s * 0.32, y - s * 1.45], [x - s * 0.32, y - s * 1.45]], colour);
  };
  const tulipColours = [CRIMSON, '#e8a13a', '#c95d7b', CRIMSON, '#e8a13a', '#c95d7b', CRIMSON];
  tulipColours.forEach((colour, i) => {
    const fill = alt('tulip') && i === 2 ? '#7a9cc6' : colour;
    tulip(0.055 + i * 0.035, 0.80, 0.026, fill);
  });
  tulipColours.forEach((colour, i) => tulip(0.07 + i * 0.035, 0.885, 0.03, tulipColours[(i + 3) % 7]));
  // sunflowers + tall plants (right bed)
  const sunflower = (x, y, s) => {
    p.line(x, y, x, y - s * 2.4, SAGE, 0.006);
    p.ellipse(x - s * 0.4, y - s * 1.1, s * 0.45, s * 0.18, SAGE, -0.6);
    p.ellipse(x + s * 0.4, y - s * 1.6, s * 0.45, s * 0.18, '#87a860', 0.6);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      p.ellipse(x + Math.cos(a) * s * 0.55, y - s * 2.4 + Math.sin(a) * s * 0.55, s * 0.32, s * 0.15, GOLD, a);
    }
    p.circle(x, y - s * 2.4, s * 0.42, '#6b4f35');
  };
  sunflower(0.68, 0.82, 0.045); sunflower(0.78, 0.84, 0.052); sunflower(0.90, 0.82, 0.042);
  // bee — moves flower
  const beeAt = alt('bee') ? [0.60, 0.36] : [0.52, 0.42];
  p.ellipse(beeAt[0], beeAt[1], 0.016, 0.011, GOLD);
  p.line(beeAt[0] - 0.005, beeAt[1] - 0.01, beeAt[0] - 0.005, beeAt[1] + 0.01, INK, 0.004);
  p.line(beeAt[0] + 0.004, beeAt[1] - 0.01, beeAt[0] + 0.004, beeAt[1] + 0.01, INK, 0.004);
  p.ellipse(beeAt[0] - 0.002, beeAt[1] - 0.016, 0.011, 0.006, 'rgba(255,255,255,0.8)', -0.5);
  p.curve([[0.44, 0.48], [0.48, 0.44], [beeAt[0] - 0.02, beeAt[1] + 0.01]], 'rgba(60,50,30,0.45)', 0.0025);
  // potting bench (centre)
  p.rect(0.34, 0.66, 0.32, 0.025, '#8a653c');
  p.rect(0.355, 0.685, 0.02, 0.14, '#6f5439'); p.rect(0.625, 0.685, 0.02, 0.14, '#6f5439');
  const pot = (x, y, s, stripe) => {
    p.poly([[x - s, y - s * 1.5], [x + s, y - s * 1.5], [x + s * 0.72, y], [x - s * 0.72, y]], '#b3613c');
    p.rect(x - s * 1.08, y - s * 1.72, s * 2.16, s * 0.3, '#9a5132');
    if (stripe) p.rect(x - s * 0.88, y - s * 0.85, s * 1.76, s * 0.28, PAPER);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.45;
      p.ellipse(x + Math.cos(a) * s * 0.85, y - s * 1.72 + Math.sin(a) * s * 0.85, s * 0.5, s * 0.2, i % 2 ? SAGE : '#87a860', a);
    }
  };
  pot(0.40, 0.66, 0.026, true);
  pot(0.485, 0.66, 0.03, false);
  pot(0.60, 0.735, 0.028, !alt('pot'));
  pot(0.545, 0.66, 0.024, true);
  // seed packets on the bench edge
  ['PEA', 'KALE', 'BEET'].forEach((word, i) => {
    const x = 0.225 + i * 0.045;
    p.roundRect(x, 0.80, 0.038, 0.055, 0.005, [SAGE, TEAL, CRIMSON][i]);
    p.text(alt('packet') && i === 1 ? 'KLE' : word, x + 0.019, 0.828, 0.016, PAPER);
    p.circle(x + 0.019, 0.845, 0.007, PAPER);
  });
  // watering can — missing on the right
  if (!alt('can')) {
    p.ellipse(0.83, 0.79, 0.035, 0.03, TEAL);
    p.line(0.80, 0.775, 0.755, 0.735, TEAL, 0.012);
    p.circle(0.75, 0.73, 0.013, '#0f4a52');
    p.curve([[0.855, 0.765], [0.895, 0.745], [0.875, 0.80]], TEAL, 0.009);
    p.rect(0.815, 0.745, 0.03, 0.014, '#0f4a52');
  }
  // pond + frog + toadstools
  p.ellipse(0.70, 0.905, 0.085, 0.038, '#7fb5b5');
  p.ellipse(0.665, 0.895, 0.028, 0.012, SAGE); p.ellipse(0.735, 0.92, 0.022, 0.01, '#87a860');
  p.circle(0.665, 0.888, 0.008, '#c95d7b');
  if (!alt('frog')) {
    p.ellipse(0.70, 0.885, 0.02, 0.013, '#5d8a3c');
    p.circle(0.69, 0.87, 0.007, '#5d8a3c'); p.circle(0.71, 0.87, 0.007, '#5d8a3c');
    p.circle(0.69, 0.869, 0.003, INK); p.circle(0.71, 0.869, 0.003, INK);
  }
  const toadstool = (x, y, s, spots) => {
    p.rect(x - s * 0.3, y - s * 0.7, s * 0.6, s * 0.7, PAPER);
    p.ellipse(x, y - s * 0.7, s, s * 0.55, CRIMSON);
    if (spots) { p.circle(x - s * 0.4, y - s * 0.85, s * 0.16, PAPER); p.circle(x + s * 0.25, y - s * 0.95, s * 0.13, PAPER); p.circle(x + s * 0.55, y - s * 0.72, s * 0.11, PAPER); }
  };
  toadstool(0.09, 0.90, 0.028, !alt('mushroom'));
  toadstool(0.135, 0.925, 0.02, true);
  toadstool(0.055, 0.935, 0.017, true);

  // big leaves, a mid shelf of pots and climbing roses fill the glass
  for (const [x, y, a] of [[0.045, 0.52, -0.7], [0.075, 0.44, -0.3], [0.955, 0.50, 0.7], [0.925, 0.42, 0.3], [0.05, 0.62, -1.0], [0.95, 0.62, 1.0]]) {
    p.ellipse(x, y, 0.055, 0.02, SAGE, a);
    p.ellipse(x, y, 0.04, 0.013, '#87a860', a);
  }
  p.rect(0.30, 0.545, 0.40, 0.018, '#8a653c');
  pot(0.345, 0.545, 0.024, true); pot(0.425, 0.545, 0.028, false);
  pot(0.51, 0.545, 0.024, true); pot(0.59, 0.545, 0.028, false); pot(0.66, 0.545, 0.022, true);
  p.curve([[0.02, 0.82], [0.06, 0.62], [0.03, 0.44], [0.08, 0.32]], SAGE, 0.006);
  p.curve([[0.98, 0.82], [0.94, 0.62], [0.97, 0.44], [0.92, 0.32]], SAGE, 0.006);
  for (const [x, y] of [[0.045, 0.70], [0.035, 0.52], [0.065, 0.38], [0.955, 0.70], [0.965, 0.52], [0.935, 0.38]]) {
    p.circle(x, y, 0.013, '#c95d7b'); p.circle(x, y, 0.006, GOLD);
  }
  p.grain(31, 180, 0.035);
}

export function drawStationPlate(p, alt) {
  p.skyGradient([[0, '#1d2a44'], [0.55, '#33415e'], [1, '#4a4a5e']]);
  drawStars(p, 41, 90, 0.34);
  p.circle(0.08, 0.10, 0.035, '#f2e6c8'); p.circle(0.095, 0.09, 0.03, '#24324e');
  // station building + canopy
  p.rect(0.06, 0.26, 0.88, 0.30, '#5e4a3f');
  p.poly([[0.04, 0.27], [0.50, 0.13], [0.96, 0.27]], '#3d2f28');
  p.rect(0.44, 0.10, 0.12, 0.17, '#6b5546');
  p.poly([[0.43, 0.105], [0.50, 0.045], [0.57, 0.105]], CRIMSON);
  drawClock(p, 0.50, 0.20, 0.042, alt('clock') ? -1.9 : 2.2, alt('clock') ? 1.2 : -0.5);
  p.roundRect(0.345, 0.315, 0.31, 0.058, 0.01, '#20303e');
  p.text(alt('sign') ? 'BRINEFRD' : 'BRINEFORD', 0.50, 0.345, 0.036, '#ffd97a');
  drawWindowGrid(p, 0.10, 0.42, 3, 1, 0.085, 0, 0.055, 0.09, (r, c) => c !== 1, '#2c3a4a');
  drawWindowGrid(p, 0.68, 0.42, 3, 1, 0.085, 0, 0.055, 0.09, (r, c) => c !== 2, '#2c3a4a');
  // poster with a star
  p.roundRect(0.082, 0.40, 0.066, 0.10, 0.006, '#e8d9b0');
  p.rect(0.09, 0.41, 0.05, 0.045, TEAL);
  if (!alt('poster')) {
    p.poly([[0.115, 0.415], [0.121, 0.432], [0.139, 0.432], [0.125, 0.443], [0.13, 0.46], [0.115, 0.449], [0.10, 0.46], [0.105, 0.443], [0.091, 0.432], [0.109, 0.432]], GOLD);
  }
  p.text('SEASIDE', 0.115, 0.475, 0.015, INK);
  p.text('BY TRAIN', 0.115, 0.492, 0.013, INK);
  // signal gantry
  p.line(0.925, 0.56, 0.925, 0.14, INK, 0.007);
  p.roundRect(0.908, 0.155, 0.034, 0.09, 0.008, INK);
  p.circle(0.925, 0.178, 0.011, alt('signal') ? '#5dd35d' : CRIMSON);
  p.circle(0.925, 0.212, 0.011, alt('signal') ? CRIMSON : '#3d4a3d');

  // roof tiles, chimneys, canopy valance and hanging signs
  for (let i = 0; i < 9; i++) {
    p.line(0.08 + i * 0.105, 0.265 - Math.abs(i - 4) * 0.012, 0.13 + i * 0.105, 0.20 - Math.abs(i - 4) * 0.008, 'rgba(0,0,0,0.25)', 0.004);
  }
  for (const x of [0.16, 0.80]) {
    p.rect(x, 0.155, 0.035, 0.07, '#6b5546');
    p.ellipse(x + 0.03, 0.135, 0.02, 0.012, 'rgba(240,242,245,0.65)');
    p.ellipse(x + 0.06, 0.11, 0.028, 0.016, 'rgba(240,242,245,0.5)');
  }
  p.rect(0.02, 0.545, 0.96, 0.02, '#20303e');
  for (let i = 0; i < 24; i++) p.poly([[0.02 + i * 0.04, 0.565], [0.06 + i * 0.04, 0.565], [0.04 + i * 0.04, 0.59]], i % 2 ? TEAL : '#20303e');
  // platform
  p.rect(0, 0.74, 1, 0.26, '#6b6259');
  p.rect(0, 0.74, 1, 0.018, '#ffd97a');
  for (let i = 0; i < 12; i++) p.line(i * 0.09, 0.76, i * 0.09 - 0.03, 1, '#5d554d', 0.004);
  // train
  p.roundRect(0.10, 0.50, 0.62, 0.20, 0.03, '#27556b');
  p.rect(0.10, 0.50, 0.62, 0.035, '#1d4256');
  p.rect(0.10, 0.655, 0.62, 0.02, GOLD);
  p.roundRect(0.685, 0.525, 0.055, 0.175, 0.02, '#1d4256');
  p.circle(0.712, 0.60, 0.016, '#ffd97a'); p.ring(0.712, 0.60, 0.026, 'rgba(255,217,122,0.45)', 0.008);
  for (let i = 0; i < 6; i++) {
    const x = 0.135 + i * 0.092;
    const dark = alt('window') && i === 1;
    p.roundRect(x, 0.555, 0.062, 0.075, 0.01, dark ? '#22303e' : '#ffd97a');
    if (!dark) {
      p.circle(x + 0.02 + (i % 3) * 0.01, 0.60, 0.011, '#8a6a55');
      p.ellipse(x + 0.02 + (i % 3) * 0.01, 0.628, 0.016, 0.01, [CRIMSON, TEAL, '#7a3b4f', SAGE, '#8a5a33', '#33415e'][i]);
    }
    p.line(x + 0.031, 0.555, x + 0.031, 0.63, '#1d4256', 0.004);
  }
  p.text('BRINEFORD · 23:47', 0.41, 0.525, 0.02, PAPER);
  // wheels — one loses a spoke
  const wheel = (x, spokes) => {
    p.circle(x, 0.72, 0.034, INK); p.ring(x, 0.72, 0.034, '#9aa4ae', 0.006);
    for (let i = 0; i < spokes; i++) {
      const a = (i / 6) * Math.PI * 2;
      p.line(x, 0.72, x + Math.cos(a) * 0.03, 0.72 + Math.sin(a) * 0.04, '#9aa4ae', 0.004);
    }
    p.circle(x, 0.72, 0.008, GOLD);
  };
  wheel(0.17, 6); wheel(0.435, alt('wheel') ? 5 : 6); wheel(0.64, 6);
  p.rect(0.08, 0.752, 0.84, 0.012, '#3d3833');
  for (let i = 0; i < 16; i++) p.rect(0.09 + i * 0.052, 0.764, 0.03, 0.012, '#54483e');
  // steam
  for (const [x, y, s] of [[0.72, 0.47, 0.03], [0.76, 0.42, 0.042], [0.815, 0.365, 0.055], [0.885, 0.315, 0.07]]) {
    p.ellipse(x, y, s, s * 0.55, 'rgba(240,242,245,0.75)');
  }
  // bench + scarf + suitcases
  p.rect(0.745, 0.70, 0.15, 0.016, '#6f5439');
  p.rect(0.745, 0.645, 0.15, 0.014, '#6f5439');
  p.rect(0.755, 0.716, 0.014, 0.05, INK); p.rect(0.87, 0.716, 0.014, 0.05, INK);
  for (let i = 0; i < 4; i++) p.rect(0.762 + i * 0.016, 0.662, 0.013, 0.055, alt('scarf') ? (i % 2 ? GOLD : TEAL) : (i % 2 ? GOLD : CRIMSON));
  p.line(0.78, 0.717, 0.775, 0.75, alt('scarf') ? TEAL : CRIMSON, 0.01);
  const suitcase = (x, y, w, h, colour) => {
    p.roundRect(x, y, w, h, 0.01, colour);
    p.line(x + w * 0.25, y, x + w * 0.25, y + h, 'rgba(0,0,0,0.35)', 0.005);
    p.line(x + w * 0.75, y, x + w * 0.75, y + h, 'rgba(0,0,0,0.35)', 0.005);
    p.roundRect(x + w * 0.38, y - 0.016, w * 0.24, 0.018, 0.006, '#4a3826');
    p.roundRect(x + w * 0.08, y + h * 0.18, w * 0.2, h * 0.24, 0.004, PAPER);
  };
  suitcase(0.625, 0.775, 0.075, 0.085, alt('suitcase') ? TEAL : CRIMSON);
  suitcase(0.645, 0.715, 0.06, 0.06, '#8a5a33');
  suitcase(0.815, 0.795, 0.07, 0.075, '#33415e');
  // platform lamp — one goes out
  const lampPost = (x, lit) => {
    p.line(x, 0.78, x, 0.47, INK, 0.007);
    p.poly([[x - 0.026, 0.455], [x + 0.026, 0.455], [x, 0.415]], INK);
    p.circle(x, 0.465, 0.017, lit ? '#ffd97a' : '#4a5058');
    if (lit) p.ring(x, 0.465, 0.032, 'rgba(255,217,122,0.4)', 0.009);
  };
  lampPost(0.885, !alt('lamp'));
  lampPost(0.045, true);
  // pigeons — one missing
  const pigeon = (x, y, s) => {
    p.ellipse(x, y, s, s * 0.7, '#8a94a6');
    p.circle(x + s * 0.85, y - s * 0.55, s * 0.42, '#5d7a8a');
    p.poly([[x + s * 1.2, y - s * 0.55], [x + s * 1.55, y - s * 0.45], [x + s * 1.2, y - s * 0.35]], GOLD);
    p.poly([[x - s * 0.9, y], [x - s * 1.6, y + s * 0.35], [x - s * 0.8, y + s * 0.45]], '#6b7a8f');
    p.line(x, y + s * 0.65, x, y + s * 1.05, CRIMSON, 0.003);
  };
  pigeon(0.125, 0.855, 0.02); pigeon(0.185, 0.875, 0.017);
  if (!alt('pigeons')) pigeon(0.155, 0.825, 0.015);
  pigeon(0.52, 0.885, 0.018); pigeon(0.575, 0.865, 0.015);
  drawCat(p, 0.955, 0.90, 0.018, '#2e2a26', true);
  p.grain(43, 160, 0.04);
}
