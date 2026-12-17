// Plates V–VI: The Midnight Bakery and The Twin Observatory.
import { INK, PAPER, CRIMSON, TEAL, GOLD, SAGE, drawClock, drawCat, drawStars } from './paint.js';

export function drawBakeryPlate(p, alt) {
  p.skyGradient([[0, '#3d2c33'], [0.55, '#5a3d3a'], [1, '#6b4a3f']]);
  // wall tiles
  for (let r = 0; r < 6; r++) for (let i = 0; i < 12; i++) {
    p.rect(0.012 + i * 0.083 + (r % 2) * 0.04, 0.06 + r * 0.075, 0.076, 0.068, (r + i) % 2 ? 'rgba(247,239,220,0.07)' : 'rgba(247,239,220,0.12)');
  }
  // sign
  p.roundRect(0.33, 0.095, 0.34, 0.095, 0.02, '#274b53');
  p.rect(0.33, 0.095, 0.34, 0.012, GOLD); p.rect(0.33, 0.178, 0.34, 0.012, GOLD);
  p.text(alt('sign') ? 'MIDNIGT BAKERY' : 'MIDNIGHT BAKERY', 0.50, 0.132, 0.034, '#ffd97a');
  p.text('· EST. 1897 ·', 0.50, 0.166, 0.018, PAPER);
  drawClock(p, 0.905, 0.16, 0.04, alt('clock') ? 0.2 : 5.9, alt('clock') ? 3.4 : 0.05);
  // bunting — one flag changes colour
  p.curve([[0.02, 0.20], [0.5, 0.30], [0.98, 0.20]], 'rgba(20,14,10,0.8)', 0.0035);
  const flagColours = [CRIMSON, GOLD, TEAL, '#c95d7b', SAGE];
  for (let i = 0; i < 13; i++) {
    const x = 0.045 + i * 0.074; const y = 0.205 + Math.sin(x * Math.PI) * 0.045;
    let colour = flagColours[i % 5];
    if (alt('bunting') && i === 3) colour = '#7a9cc6';
    p.poly([[x, y], [x + 0.05, y + 0.004], [x + 0.025, y + 0.062]], colour);
  }
  // shelves with jars (right) — one label changes
  for (const shelfY of [0.42, 0.56]) {
    p.rect(0.775, shelfY + 0.075, 0.215, 0.016, '#6f5439');
    for (let i = 0; i < 4; i++) {
      const x = 0.785 + i * 0.052;
      const isTarget = shelfY === 0.42 && i === 1;
      p.roundRect(x, shelfY, 0.045, 0.075, 0.009, ['#e8d9b0', '#d9c8a0', '#e2d2ae', '#cfbd96'][i]);
      p.rect(x + 0.006, shelfY - 0.014, 0.033, 0.016, '#8a5a33');
      p.roundRect(x + 0.008, shelfY + 0.026, 0.029, 0.032, 0.004, isTarget && alt('jar') ? TEAL : PAPER);
      p.text(isTarget ? (alt('jar') ? 'RICE' : 'FLOUR') : ['SUGAR', 'OATS', 'COCOA', 'SALT'][(i + (shelfY > 0.5 ? 1 : 0)) % 4], x + 0.0225, shelfY + 0.043, 0.0115, INK);
    }
  }
  // cake stand (left) — a cherry goes missing
  p.rect(0.07, 0.56, 0.26, 0.02, '#8a653c');
  p.line(0.20, 0.56, 0.20, 0.60, GOLD, 0.008);
  p.ellipse(0.20, 0.605, 0.045, 0.01, GOLD);
  p.roundRect(0.115, 0.50, 0.17, 0.062, 0.012, '#f2dfba');
  p.roundRect(0.13, 0.452, 0.14, 0.052, 0.012, '#e8b4c8');
  p.roundRect(0.145, 0.412, 0.11, 0.044, 0.01, '#f7efdc');
  for (let i = 0; i < 7; i++) p.ellipse(0.125 + i * 0.025, 0.505, 0.013, 0.009, '#e8b4c8');
  const cherries = [[0.165, 0.405], [0.20, 0.398], [0.235, 0.405], [0.182, 0.445], [0.22, 0.445]];
  cherries.forEach(([x, y], i) => {
    if (alt('cherries') && i === 1) return;
    p.circle(x, y, 0.011, CRIMSON);
    p.circle(x - 0.0035, y - 0.0035, 0.0035, 'rgba(255,255,255,0.7)');
    p.curve([[x, y - 0.01], [x + 0.008, y - 0.022]], SAGE, 0.003);
  });
  // cupcakes row
  for (let i = 0; i < 4; i++) {
    const x = 0.085 + i * 0.062;
    p.poly([[x, 0.665], [x + 0.042, 0.665], [x + 0.036, 0.71], [x + 0.006, 0.71]], [TEAL, CRIMSON, GOLD, '#c95d7b'][i]);
    p.ellipse(x + 0.021, 0.66, 0.024, 0.016, PAPER);
    p.circle(x + 0.021, 0.642, 0.008, CRIMSON);
  }
  // counter
  p.rect(0, 0.72, 1, 0.28, '#54402f');
  p.rect(0, 0.72, 1, 0.028, '#7a5f42');
  for (let i = 0; i < 8; i++) p.rect(0.03 + i * 0.125, 0.775, 0.095, 0.19, '#4c3a2b');
  // croissant tray — one missing
  p.roundRect(0.335, 0.685, 0.21, 0.035, 0.01, '#9aa4ae');
  const croissant = (x, y, s) => {
    p.ellipse(x, y, s, s * 0.42, '#d99a4a');
    p.ellipse(x - s * 0.55, y + s * 0.1, s * 0.42, s * 0.3, '#c98a3a', 0.5);
    p.ellipse(x + s * 0.55, y + s * 0.1, s * 0.42, s * 0.3, '#c98a3a', -0.5);
    p.line(x - s * 0.3, y - s * 0.32, x - s * 0.3, y + s * 0.32, '#a8742f', 0.004);
    p.line(x + s * 0.3, y - s * 0.32, x + s * 0.3, y + s * 0.32, '#a8742f', 0.004);
  };
  croissant(0.375, 0.675, 0.032); croissant(0.44, 0.66, 0.034);
  if (!alt('croissant')) croissant(0.505, 0.675, 0.032);
  croissant(0.405, 0.70, 0.03); croissant(0.475, 0.70, 0.03);
  // bread loaves — one loses its score marks
  const loaf = (x, y, s, scored) => {
    p.ellipse(x, y, s, s * 0.52, '#c98a4a');
    p.ellipse(x, y - s * 0.18, s * 0.82, s * 0.36, '#dda55c');
    if (scored) for (let i = -1; i <= 1; i++) p.line(x + i * s * 0.42 - s * 0.14, y - s * 0.42, x + i * s * 0.42 + s * 0.14, y - s * 0.14, '#f2dfba', 0.006);
  };
  loaf(0.58, 0.82, 0.055, !alt('loaf'));
  loaf(0.70, 0.83, 0.05, true);
  loaf(0.64, 0.755, 0.045, true);
  // oven (centre-right) — glow changes colour
  p.roundRect(0.60, 0.44, 0.16, 0.27, 0.02, '#3a3230');
  p.roundRect(0.625, 0.50, 0.11, 0.13, 0.05, alt('oven') ? '#7fd0ff' : '#ff9a3d');
  p.ellipse(0.68, 0.60, 0.04, 0.022, alt('oven') ? '#cfeaff' : '#ffd97a');
  p.rect(0.625, 0.465, 0.11, 0.014, GOLD);
  for (let i = 0; i < 3; i++) { p.circle(0.645 + i * 0.035, 0.675, 0.009, INK); p.line(0.645 + i * 0.035, 0.675, 0.645 + i * 0.035 + 0.006, 0.668, GOLD, 0.003); }
  p.rect(0.655, 0.375, 0.05, 0.07, '#4a403c');
  // cups on the counter — one changes colour
  const cup = (x, y, colour) => {
    p.poly([[x - 0.02, y - 0.035], [x + 0.02, y - 0.035], [x + 0.015, y], [x - 0.015, y]], colour);
    p.ring(x + 0.026, y - 0.018, 0.009, colour, 0.005);
    p.ellipse(x, y + 0.006, 0.028, 0.007, PAPER);
    p.curve([[x - 0.006, y - 0.045], [x - 0.012, y - 0.065], [x - 0.004, y - 0.082]], 'rgba(255,255,255,0.55)', 0.0035);
  };
  cup(0.13, 0.755, alt('cup') ? TEAL : CRIMSON);
  cup(0.20, 0.755, GOLD);
  cup(0.27, 0.755, '#c95d7b');
  // hanging lamps + mouse
  for (const x of [0.15, 0.86]) {
    p.line(x, 0, x, 0.075, INK, 0.004);
    p.poly([[x - 0.035, 0.115], [x + 0.035, 0.115], [x + 0.014, 0.07], [x - 0.014, 0.07]], TEAL);
    p.circle(x, 0.122, 0.011, '#ffd97a');
    p.ring(x, 0.122, 0.024, 'rgba(255,217,122,0.35)', 0.008);
  }
  if (!alt('mouse')) {
    p.ellipse(0.90, 0.865, 0.024, 0.015, '#9a8f85');
    p.circle(0.922, 0.852, 0.011, '#9a8f85');
    p.circle(0.916, 0.84, 0.007, '#c9a8a8'); p.circle(0.93, 0.84, 0.007, '#c9a8a8');
    p.curve([[0.878, 0.87], [0.845, 0.885], [0.83, 0.865]], '#c9a8a8', 0.004);
    p.circle(0.926, 0.85, 0.003, INK);
  }
  drawCat(p, 0.045, 0.93, 0.018, '#2e2a26', true);

  // menu board, stools and a rug dress the counter front
  p.roundRect(0.40, 0.795, 0.20, 0.15, 0.01, '#20303e');
  p.text('TONIGHT', 0.50, 0.82, 0.02, GOLD);
  p.text('sourdough · 4', 0.50, 0.855, 0.017, PAPER);
  p.text('plum tart · 5', 0.50, 0.885, 0.017, PAPER);
  p.text('cocoa · 3', 0.50, 0.915, 0.017, PAPER);
  for (const x of [0.16, 0.30, 0.78]) {
    p.ellipse(x, 0.845, 0.035, 0.014, CRIMSON);
    p.line(x - 0.02, 0.855, x - 0.026, 0.95, INK, 0.006);
    p.line(x + 0.02, 0.855, x + 0.026, 0.95, INK, 0.006);
  }
  p.ellipse(0.50, 0.975, 0.30, 0.028, 'rgba(179,49,44,0.5)');
  p.grain(53, 170, 0.04);
}

export function drawObservatoryPlate(p, alt) {
  p.skyGradient([[0, '#141c33'], [0.6, '#24304f'], [1, '#33415e']]);
  drawStars(p, 67, 170, 0.72);
  // constellation — one star missing, lines stay
  const cons = [[0.16, 0.24], [0.24, 0.18], [0.31, 0.23], [0.36, 0.15], [0.42, 0.20]];
  for (let i = 0; i < cons.length - 1; i++) p.line(cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], 'rgba(255,246,216,0.4)', 0.0025);
  cons.forEach(([x, y], i) => {
    if (alt('star') && i === 1) return;
    p.circle(x, y, 0.007, '#fff6d8');
    p.line(x - 0.016, y, x + 0.016, y, 'rgba(255,246,216,0.7)', 0.0025);
    p.line(x, y - 0.016, x, y + 0.016, 'rgba(255,246,216,0.7)', 0.0025);
  });
  // ringed planet — ring tilt changes
  p.circle(0.12, 0.34, 0.032, '#d9a05a');
  p.ellipse(0.12, 0.34, 0.058, 0.014, 'rgba(0,0,0,0)');
  p.ctx.strokeStyle = '#e8c88a'; p.ctx.lineWidth = p.S(0.007);
  p.ctx.beginPath(); p.ctx.ellipse(p.X(0.12), p.Y(0.34), p.S(0.058), p.S(0.015), alt('planet') ? 0.35 : -0.28, 0, Math.PI * 2); p.ctx.stroke();
  p.ellipse(0.108, 0.328, 0.012, 0.007, 'rgba(255,255,255,0.4)', -0.5);
  // comet — tail shortens
  p.circle(0.70, 0.13, 0.016, '#cfeaff');
  const tail = alt('comet') ? 0.07 : 0.14;
  p.poly([[0.70, 0.118], [0.70 - tail, 0.055], [0.70 - tail * 0.92, 0.10], [0.70, 0.142]], 'rgba(160,215,255,0.55)');
  p.poly([[0.70, 0.124], [0.70 - tail * 0.8, 0.085], [0.70, 0.138]], 'rgba(220,245,255,0.7)');
  // moon — a crater vanishes
  p.circle(0.845, 0.16, 0.062, '#f2e6c8');
  p.circle(0.822, 0.135, 0.013, '#ddcda6');
  if (!alt('crater')) p.circle(0.862, 0.178, 0.016, '#ddcda6');
  p.circle(0.83, 0.19, 0.009, '#e2d2ae');
  p.circle(0.878, 0.125, 0.008, '#e2d2ae');
  p.ring(0.845, 0.16, 0.075, 'rgba(242,230,200,0.35)', 0.008);
  // hills + pines
  p.poly([[0, 0.78], [0.22, 0.66], [0.45, 0.76], [0.68, 0.67], [1, 0.78], [1, 1], [0, 1]], '#22382e');
  const pine = (x, y, s) => {
    p.rect(x - s * 0.08, y - s * 0.4, s * 0.16, s * 0.4, '#4a3826');
    for (let i = 0; i < 3; i++) p.poly([[x - s * (0.55 - i * 0.13), y - s * (0.35 + i * 0.42)], [x + s * (0.55 - i * 0.13), y - s * (0.35 + i * 0.42)], [x, y - s * (1.05 + i * 0.42)]], i % 2 ? '#2e4d3a' : '#274434');
  };
  pine(0.05, 0.86, 0.09); pine(0.12, 0.90, 0.11); pine(0.93, 0.88, 0.10); pine(0.865, 0.92, 0.08);
  // observatory building + dome with slit
  p.rect(0.24, 0.58, 0.30, 0.30, '#8a7a68');
  for (let i = 0; i < 4; i++) p.line(0.24, 0.65 + i * 0.06, 0.54, 0.65 + i * 0.06, '#776856', 0.004);
  p.ctx.fillStyle = '#b8c4cc'; p.ctx.beginPath();
  p.ctx.arc(p.X(0.39), p.Y(0.58), p.S(0.155), Math.PI, 0); p.ctx.fill();
  p.ctx.strokeStyle = '#8fa0ac'; p.ctx.lineWidth = p.S(0.005);
  for (let i = 1; i < 4; i++) { p.ctx.beginPath(); p.ctx.arc(p.X(0.39), p.Y(0.58), p.S(0.155 - i * 0.036), Math.PI, 0); p.ctx.stroke(); }
  const slitW = alt('slit') ? 0.052 : 0.03;
  p.poly([[0.39 - slitW / 2, 0.58], [0.39 - slitW / 2 + 0.018, 0.435], [0.39 + slitW / 2 + 0.018, 0.435], [0.39 + slitW / 2, 0.58]], '#141c33');
  p.line(0.39 + 0.018, 0.435, 0.47, 0.36, '#5d6d7a', 0.016);
  p.circle(0.475, 0.355, 0.014, GOLD);
  // door + windows
  p.roundRect(0.365, 0.74, 0.05, 0.14, 0.02, '#4a3826');
  p.circle(0.405, 0.815, 0.005, GOLD);
  for (const x of [0.28, 0.47]) { p.roundRect(x, 0.66, 0.04, 0.055, 0.008, '#ffd97a'); p.line(x + 0.02, 0.66, x + 0.02, 0.715, '#776856', 0.004); }
  // big telescope on the terrace — band colour changes
  p.poly([[0.545, 0.62], [0.575, 0.62], [0.60, 0.80], [0.52, 0.80]], '#4a403c');
  p.ctx.save();
  p.ctx.translate(p.X(0.56), p.Y(0.46)); p.ctx.rotate(-0.62);
  p.ctx.fillStyle = '#c9a86a'; p.ctx.fillRect(p.S(-0.028), p.S(-0.17), p.S(0.056), p.S(0.34));
  p.ctx.fillStyle = alt('telescope') ? TEAL : CRIMSON; p.ctx.fillRect(p.S(-0.032), p.S(-0.05), p.S(0.064), p.S(0.045));
  p.ctx.fillStyle = '#8a6a3c'; p.ctx.fillRect(p.S(-0.032), p.S(-0.185), p.S(0.064), p.S(0.035));
  p.ctx.fillStyle = '#33415e'; p.ctx.fillRect(p.S(-0.02), p.S(0.17), p.S(0.04), p.S(0.05));
  p.ctx.restore();
  p.line(0.56, 0.60, 0.50, 0.80, INK, 0.008); p.line(0.56, 0.60, 0.62, 0.80, INK, 0.008); p.line(0.56, 0.60, 0.56, 0.80, INK, 0.008);
  // terrace + desk with lamp and star chart
  p.rect(0.14, 0.80, 0.72, 0.025, '#5d5044');
  p.rect(0.14, 0.825, 0.72, 0.175, '#4c4238');
  for (let i = 0; i < 10; i++) p.line(0.17 + i * 0.07, 0.825, 0.17 + i * 0.07, 1, '#42382f', 0.004);
  p.roundRect(0.73, 0.60, 0.15, 0.13, 0.008, PAPER);
  p.text(alt('chart') ? 'STR CHART' : 'STAR CHART', 0.805, 0.625, 0.019, INK);
  for (const [x, y] of [[0.76, 0.66], [0.79, 0.685], [0.825, 0.655], [0.85, 0.69], [0.775, 0.705], [0.84, 0.715]]) p.circle(x, y, 0.004, TEAL);
  p.line(0.76, 0.66, 0.79, 0.685, 'rgba(23,97,107,0.5)', 0.0025);
  p.line(0.79, 0.685, 0.825, 0.655, 'rgba(23,97,107,0.5)', 0.0025);
  // desk lamp — colour changes
  p.line(0.17, 0.80, 0.17, 0.735, INK, 0.007);
  p.poly([[0.135, 0.735], [0.205, 0.735], [0.185, 0.695], [0.155, 0.695]], alt('lamp') ? CRIMSON : TEAL);
  p.circle(0.17, 0.742, 0.01, '#ffd97a');
  p.ring(0.17, 0.742, 0.024, 'rgba(255,217,122,0.35)', 0.008);
  // books + globe
  ['#b3312c', '#17616b', '#d99a2b', '#33415e'].forEach((colour, i) => {
    p.rect(0.225 + i * 0.024, 0.745 - (i % 2) * 0.008, 0.02, 0.055 + (i % 2) * 0.008, colour);
  });
  p.circle(0.345, 0.762, 0.032, '#7fb5b5');
  p.ellipse(0.335, 0.752, 0.016, 0.01, SAGE, 0.4); p.ellipse(0.358, 0.775, 0.013, 0.008, SAGE, -0.3);
  p.line(0.345, 0.794, 0.345, 0.81, INK, 0.006);
  // small dish — turns the other way
  p.line(0.68, 0.88, 0.68, 0.815, INK, 0.008);
  p.ctx.strokeStyle = '#c9d4dc'; p.ctx.lineWidth = p.S(0.01);
  p.ctx.beginPath();
  if (alt('dish')) p.ctx.arc(p.X(0.705), p.Y(0.775), p.S(0.045), Math.PI * 0.65, Math.PI * 1.55);
  else p.ctx.arc(p.X(0.655), p.Y(0.775), p.S(0.045), Math.PI * -0.55, Math.PI * 0.35);
  p.ctx.stroke();
  p.line(0.68, 0.815, alt('dish') ? 0.715 : 0.645, 0.765, INK, 0.004);
  p.circle(alt('dish') ? 0.718 : 0.642, 0.762, 0.007, GOLD);
  // owl on a post — closes one eye
  p.rect(0.912, 0.60, 0.016, 0.20, '#4a3826');
  p.ellipse(0.92, 0.545, 0.026, 0.034, '#7a5f42');
  p.ellipse(0.92, 0.56, 0.017, 0.022, '#e8d9b0');
  p.circle(0.911, 0.532, 0.009, PAPER); p.circle(0.929, 0.532, 0.009, PAPER);
  p.circle(0.911, 0.532, 0.004, INK);
  if (alt('owl')) p.line(0.922, 0.532, 0.936, 0.532, INK, 0.004);
  else p.circle(0.929, 0.532, 0.004, INK);
  p.poly([[0.916, 0.542], [0.924, 0.542], [0.92, 0.55]], GOLD);
  p.poly([[0.898, 0.515], [0.902, 0.495], [0.91, 0.512]], '#7a5f42');
  p.poly([[0.93, 0.512], [0.938, 0.495], [0.942, 0.515]], '#7a5f42');
  drawCat(p, 0.60, 0.945, 0.017, '#1f1c18', true);

  // terrace railing, stone courses, steps and bushes
  for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) {
    p.rect(0.16 + i * 0.088 + (r % 2) * 0.04, 0.845 + r * 0.05, 0.08, 0.042, r % 2 ? '#55483c' : '#4c4238');
  }
  p.line(0.14, 0.795, 0.86, 0.795, GOLD, 0.005);
  for (let i = 0; i < 13; i++) p.line(0.16 + i * 0.058, 0.795, 0.16 + i * 0.058, 0.825, GOLD, 0.0035);
  for (const x of [0.20, 0.42, 0.80]) {
    p.ellipse(x, 0.985, 0.055, 0.03, '#2e4d3a');
    p.ellipse(x + 0.04, 0.97, 0.04, 0.024, '#274434');
    p.circle(x - 0.02, 0.965, 0.007, '#c95d7b'); p.circle(x + 0.03, 0.955, 0.006, GOLD);
  }
  p.line(0.745, 0.73, 0.725, 0.80, '#6f5439', 0.007);
  p.line(0.865, 0.73, 0.885, 0.80, '#6f5439', 0.007);
  p.grain(59, 140, 0.035);
}
