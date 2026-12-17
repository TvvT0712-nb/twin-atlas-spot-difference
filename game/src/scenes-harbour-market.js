// Plates I–II: Gullharbour at Dawn and The Lantern Market.
// `alt(id)` is true only on the right-hand plate, where that one named
// detail is painted differently; everything else is identical by construction.
import { INK, PAPER, CRIMSON, TEAL, GOLD, SAGE, drawClock, drawCat, drawBird, drawLantern, drawWindowGrid } from './paint.js';

export function drawHarbourPlate(p, alt) {
  p.skyGradient([[0, '#f6c177'], [0.38, '#f9e2b8'], [0.62, '#bfe0dd'], [1, '#7fb5b5']]);
  p.circle(0.13, 0.16, 0.055, '#ffdf8e'); p.ring(0.13, 0.16, 0.072, 'rgba(217,154,43,0.55)', 0.008);
  // clouds
  for (const [x, y, s] of [[0.42, 0.10, 0.05], [0.66, 0.07, 0.04], [0.24, 0.24, 0.035]]) {
    p.ellipse(x, y, s, s * 0.42, 'rgba(255,251,240,0.9)');
    p.ellipse(x + s * 0.7, y + 0.012, s * 0.7, s * 0.36, 'rgba(255,251,240,0.85)');
    p.ellipse(x - s * 0.7, y + 0.014, s * 0.62, s * 0.32, 'rgba(255,251,240,0.8)');
  }
  // gull flock — one missing on the right plate
  const gulls = [[0.25, 0.11], [0.30, 0.135], [0.345, 0.105], [0.285, 0.165], [0.335, 0.16]];
  gulls.forEach(([x, y], i) => { if (!(alt('birds') && i === 1)) drawBird(p, x, y, 0.016, '#4a4238'); });
  drawBird(p, 0.52, 0.18, 0.013, '#4a4238'); drawBird(p, 0.56, 0.205, 0.011, '#4a4238');
  // headland + far shore
  p.poly([[0, 0.52], [0.18, 0.34], [0.34, 0.46], [0.48, 0.38], [0.62, 0.5], [0.78, 0.44], [1, 0.52], [1, 0.64], [0, 0.64]], '#7d9b8a');
  p.poly([[0, 0.56], [0.22, 0.44], [0.42, 0.54], [0.66, 0.47], [1, 0.56], [1, 0.65], [0, 0.65]], '#5d8272');
  // sea
  p.rect(0, 0.63, 1, 0.37, '#2e7d8c');
  p.rect(0, 0.63, 1, 0.012, '#bfe0dd');
  for (let i = 0; i < 46; i++) {
    const x = ((i * 37) % 97) / 100 + 0.01; const y = 0.665 + ((i * 23) % 30) / 100;
    p.curve([[x, y], [x + 0.016, y - 0.008], [x + 0.032, y]], 'rgba(220,245,240,0.5)', 0.0035);
  }
  p.ellipse(0.13, 0.72, 0.05, 0.012, 'rgba(255,223,142,0.55)');
  p.ellipse(0.13, 0.78, 0.035, 0.009, 'rgba(255,223,142,0.4)');
  // cottages, left
  const cottages = [[0.03, '#e8b4a0', CRIMSON], [0.135, '#f2dfba', TEAL], [0.24, '#cfe0d2', '#8a5a33']];
  cottages.forEach(([x, wall, roof], i) => {
    p.rect(x, 0.44, 0.095, 0.19, wall);
    p.poly([[x - 0.012, 0.445], [x + 0.047, 0.375], [x + 0.107, 0.445]], roof);
    p.rect(x + 0.062, 0.385, 0.016, 0.045, '#9a8a7a');
    p.ellipse(x + 0.07, 0.365, 0.012, 0.008, 'rgba(255,255,255,0.75)');
    p.ellipse(x + 0.082, 0.34, 0.016, 0.01, 'rgba(255,255,255,0.6)');
    drawWindowGrid(p, x + 0.013, 0.465, 2, 2, 0.042, 0.062, 0.026, 0.04,
      (r, c) => !(alt('window') && i === 0 && r === 0 && c === 1) && (r + c + i) % 2 === 0 || (i === 0 && r === 0 && c === 1 && !alt('window')));
    p.roundRect(x + 0.036, 0.565, 0.024, 0.065, 0.008, '#5d4630');
    p.circle(x + 0.054, 0.6, 0.0035, GOLD);
  });
  // harbour sign
  p.rect(0.352, 0.56, 0.014, 0.1, '#5d4630');
  p.roundRect(0.272, 0.512, 0.176, 0.058, 0.01, '#274b53');
  p.text(alt('sign') ? 'GULHARBOUR' : 'GULLHARBOUR', 0.36, 0.542, 0.023, PAPER);
  // clock tower
  p.rect(0.60, 0.33, 0.06, 0.32, '#e6d3ae');
  p.poly([[0.592, 0.335], [0.63, 0.27], [0.668, 0.335]], CRIMSON);
  p.line(0.63, 0.27, 0.63, 0.235, INK, 0.004); p.circle(0.63, 0.232, 0.006, GOLD);
  drawClock(p, 0.63, 0.365, 0.026, alt('clock') ? 2.6 : 1.15, alt('clock') ? 0.4 : 5.6);
  drawWindowGrid(p, 0.618, 0.44, 1, 3, 0, 0.055, 0.024, 0.034, (r) => r !== 1);
  p.roundRect(0.617, 0.585, 0.026, 0.065, 0.01, '#5d4630');
  // lighthouse, right
  p.poly([[0.812, 0.66], [0.828, 0.26], [0.862, 0.26], [0.878, 0.66]], PAPER);
  for (let i = 0; i < 4; i++) {
    const y = 0.32 + i * 0.085; const wdt = 0.019 + i * 0.0022;
    p.poly([[0.845 - wdt, y], [0.845 + wdt, y], [0.845 + wdt + 0.002, y + 0.042], [0.845 - wdt - 0.002, y + 0.042]], CRIMSON);
  }
  p.rect(0.82, 0.238, 0.05, 0.014, INK);
  p.rect(0.83, 0.182, 0.03, 0.058, alt('lamp') ? '#8fd0ff' : '#ffd97a');
  p.line(0.845, 0.182, 0.845, 0.24, INK, 0.004);
  p.poly([[0.824, 0.185], [0.845, 0.14], [0.866, 0.185]], INK);
  p.line(0.845, 0.14, 0.845, 0.082, INK, 0.004);
  if (alt('flag')) p.poly([[0.845, 0.085], [0.808, 0.098], [0.845, 0.115]], TEAL);
  else p.poly([[0.845, 0.085], [0.882, 0.098], [0.845, 0.115]], TEAL);
  p.ellipse(0.845, 0.685, 0.075, 0.028, '#6b7a72');
  p.ellipse(0.79, 0.70, 0.04, 0.02, '#7d8d83'); p.ellipse(0.905, 0.705, 0.045, 0.022, '#5d6d63');
  // pier
  p.poly([[0.30, 0.82], [0.78, 0.76], [0.80, 0.815], [0.32, 0.885]], '#8a6a48');
  for (let i = 0; i < 9; i++) p.line(0.33 + i * 0.052, 0.815 - i * 0.006, 0.35 + i * 0.052, 0.875 - i * 0.006, '#6f5439', 0.004);
  for (const x of [0.36, 0.48, 0.60, 0.72]) { p.rect(x, 0.83, 0.016, 0.09, '#5d4630'); }
  // crates on the pier — top crate missing on the right
  const crate = (x, y, s) => { p.rect(x, y, s, s * 0.82, '#b98a56'); p.line(x, y, x + s, y + s * 0.82, '#8a653c', 0.004); p.line(x + s, y, x, y + s * 0.82, '#8a653c', 0.004); p.rect(x, y, s, 0.008, '#8a653c'); };
  crate(0.525, 0.755, 0.052); crate(0.582, 0.748, 0.052);
  if (!alt('crates')) crate(0.553, 0.70, 0.052);
  crate(0.645, 0.742, 0.044);
  // barrels + rope coils + lamp posts
  for (const x of [0.44, 0.475]) { p.ellipse(x, 0.795, 0.017, 0.026, '#7a5a3a'); p.line(x - 0.017, 0.782, x + 0.017, 0.782, INK, 0.003); p.line(x - 0.017, 0.808, x + 0.017, 0.808, INK, 0.003); }
  p.ring(0.395, 0.815, 0.02, '#c9a86a', 0.007); p.ring(0.395, 0.815, 0.011, '#c9a86a', 0.006);
  for (const x of [0.335, 0.755]) { p.line(x, 0.81, x, 0.68, INK, 0.005); p.circle(x, 0.665, 0.013, '#ffd97a'); p.ring(x, 0.665, 0.02, 'rgba(255,217,122,0.5)', 0.006); }
  if (!alt('cat')) drawCat(p, 0.705, 0.80, 0.02);
  // boats
  const boat = (x, y, s, hull, sail, stripe) => {
    p.line(x, y - s * 1.9, x, y, '#5d4630', 0.005);
    p.poly([[x + 0.006, y - s * 1.85], [x + 0.006, y - s * 0.25], [x + s * 0.95, y - s * 0.25]], sail);
    if (stripe) p.poly([[x + 0.006, y - s * 1.05], [x + s * 0.52, y - s * 1.05], [x + s * 0.72, y - s * 0.72], [x + 0.006, y - s * 0.72]], CRIMSON);
    p.poly([[x - 0.006, y - s * 1.6], [x - 0.006, y - s * 0.25], [x - s * 0.7, y - s * 0.25]], '#fdf6e0');
    p.poly([[x - s * 0.95, y], [x + s * 1.05, y], [x + s * 0.78, y + s * 0.42], [x - s * 0.68, y + s * 0.42]], hull);
    p.ellipse(x, y + s * 0.55, s * 0.95, s * 0.1, 'rgba(255,255,255,0.35)');
  };
  boat(0.205, 0.70, 0.085, CRIMSON, PAPER, !alt('sail'));
  boat(0.50, 0.665, 0.058, TEAL, '#f2dfba', true);
  boat(0.93, 0.80, 0.052, '#8a5a33', PAPER, false);
  // buoy
  p.poly([[0.42, 0.90], [0.45, 0.90], [0.442, 0.845], [0.428, 0.845]], alt('buoy') ? TEAL : CRIMSON);
  p.rect(0.424, 0.862, 0.022, 0.012, PAPER);
  p.circle(0.435, 0.838, 0.007, GOLD);
  p.ellipse(0.435, 0.905, 0.032, 0.008, 'rgba(255,255,255,0.4)');

  // bunting between the pier lamps, a distant steamer, foreground rocks
  p.curve([[0.335, 0.68], [0.545, 0.735], [0.755, 0.68]], 'rgba(35,32,27,0.7)', 0.0035);
  const flagCols = [CRIMSON, GOLD, TEAL, PAPER, '#c95d7b'];
  for (let i = 0; i < 11; i++) {
    const x = 0.355 + i * 0.037; const y = 0.688 + Math.sin((x - 0.335) / 0.42 * Math.PI) * 0.038;
    p.poly([[x, y], [x + 0.026, y + 0.002], [x + 0.013, y + 0.04]], flagCols[i % 5]);
  }
  p.poly([[0.68, 0.615], [0.755, 0.615], [0.742, 0.632], [0.69, 0.632]], '#4a4238');
  p.rect(0.70, 0.598, 0.035, 0.018, PAPER); p.rect(0.728, 0.588, 0.009, 0.028, INK);
  p.ellipse(0.745, 0.578, 0.014, 0.008, 'rgba(255,255,255,0.8)');
  p.ellipse(0.06, 0.965, 0.09, 0.04, '#5d6d63'); p.ellipse(0.16, 0.985, 0.07, 0.032, '#6b7a72');
  p.ellipse(0.94, 0.97, 0.085, 0.038, '#5d6d63');
  for (const [x, y] of [[0.045, 0.925], [0.10, 0.94], [0.925, 0.93], [0.97, 0.945]]) {
    p.curve([[x, y], [x - 0.008, y - 0.045], [x - 0.02, y - 0.07]], SAGE, 0.005);
    p.curve([[x, y], [x + 0.01, y - 0.05], [x + 0.022, y - 0.075]], '#87a860', 0.005);
  }
  p.grain(11);
}

export function drawMarketPlate(p, alt) {
  p.skyGradient([[0, '#2c3e57'], [0.45, '#5a4a63'], [0.75, '#8a5a52'], [1, '#6b4a3f']]);
  // rooftops silhouette
  p.poly([[0, 0.30], [0.10, 0.20], [0.20, 0.30], [0.32, 0.18], [0.44, 0.30], [0.56, 0.21], [0.68, 0.30], [0.80, 0.19], [0.92, 0.30], [1, 0.24], [1, 0.42], [0, 0.42]], '#26324a');
  drawWindowGrid(p, 0.045, 0.30, 12, 1, 0.078, 0, 0.026, 0.04, (r, c) => c % 3 !== 1, '#1c2739');
  // lantern strings
  const lanternColours = [CRIMSON, GOLD, TEAL, '#e8845a', '#c95d7b'];
  for (const [y0, sag] of [[0.055, 0.05], [0.13, 0.045]]) {
    p.curve([[0.0, y0], [0.5, y0 + sag * 2], [1.0, y0]], 'rgba(20,16,12,0.8)', 0.0035);
    for (let i = 0; i < 9; i++) {
      const x = 0.06 + i * 0.11; const y = y0 + Math.sin((x) * Math.PI) * sag + 0.035;
      let colour = lanternColours[i % lanternColours.length];
      if (alt('lantern') && y0 < 0.1 && i === 1) colour = '#7fb069';
      drawLantern(p, x, y, 0.021, colour);
    }
  }
  // banner
  p.roundRect(0.50, 0.105, 0.24, 0.062, 0.012, CRIMSON);
  p.rect(0.50, 0.105, 0.24, 0.01, GOLD); p.rect(0.50, 0.157, 0.24, 0.01, GOLD);
  p.text(alt('banner') ? 'LANERN MARKET' : 'LANTERN MARKET', 0.62, 0.137, 0.027, PAPER);
  // signpost + sparrow
  p.rect(0.54, 0.30, 0.012, 0.34, '#4a3826');
  p.roundRect(0.495, 0.315, 0.105, 0.038, 0.008, TEAL);
  p.text('SPICES →', 0.547, 0.335, 0.02, PAPER);
  p.roundRect(0.50, 0.365, 0.095, 0.038, 0.008, '#8a5a33');
  p.text('← FRUIT', 0.547, 0.385, 0.02, PAPER);
  if (!alt('bird')) {
    p.ellipse(0.545, 0.285, 0.016, 0.013, '#7a6a55');
    p.circle(0.558, 0.272, 0.0095, '#8a7a62');
    p.poly([[0.566, 0.272], [0.578, 0.276], [0.566, 0.28]], GOLD);
    p.poly([[0.532, 0.29], [0.512, 0.305], [0.534, 0.30]], '#5d5040');
    p.circle(0.56, 0.27, 0.0028, INK);
  }
  // ground cobbles
  p.rect(0, 0.78, 1, 0.22, '#54423a');
  for (let r = 0; r < 3; r++) for (let i = 0; i < 14; i++) {
    p.ellipse(0.035 + i * 0.072 + (r % 2) * 0.03, 0.815 + r * 0.062, 0.03, 0.02, r % 2 ? '#5f4b41' : '#4c3b34');
  }
  // fruit stall (left)
  p.rect(0.075, 0.47, 0.014, 0.33, '#4a3826'); p.rect(0.415, 0.47, 0.014, 0.33, '#4a3826');
  for (let i = 0; i < 8; i++) {
    if (alt('awning') && i === 4) continue;
    p.poly([[0.055 + i * 0.05, 0.40], [0.105 + i * 0.05, 0.40], [0.095 + i * 0.05, 0.315], [0.075 + i * 0.05, 0.315]], i % 2 ? PAPER : CRIMSON);
  }
  p.rect(0.065, 0.60, 0.375, 0.03, '#6f5439');
  p.rect(0.085, 0.63, 0.335, 0.17, '#7a5f42');
  for (let i = 0; i < 6; i++) p.line(0.11 + i * 0.055, 0.63, 0.11 + i * 0.055, 0.80, '#65503a', 0.004);
  // fruit piles
  const pile = (x, y, colour, missing) => {
    const spots = [[0, 0], [0.032, 0], [0.064, 0], [0.016, -0.032], [0.048, -0.032], [0.032, -0.062]];
    spots.forEach(([dx, dy], i) => { if (!(missing && i === 4)) { p.circle(x + dx, y + dy, 0.017, colour); p.circle(x + dx - 0.005, y + dy - 0.006, 0.005, 'rgba(255,255,255,0.45)'); } });
    p.poly([[x - 0.02, y + 0.02], [x + 0.105, y + 0.02], [x + 0.09, y + 0.05], [x - 0.005, y + 0.05]], '#8a653c');
  };
  pile(0.105, 0.555, '#e8842c', false);
  pile(0.215, 0.565, '#f2a03d', alt('oranges'));
  pile(0.325, 0.555, '#b3312c', false);
  // price tag
  p.roundRect(0.338, 0.655, 0.045, 0.05, 0.006, PAPER);
  p.text(alt('tag') ? '9' : '6', 0.36, 0.682, 0.032, INK);
  p.roundRect(0.128, 0.655, 0.045, 0.05, 0.006, PAPER); p.text('4', 0.15, 0.682, 0.032, INK);
  // weighing scale (centre)
  p.rect(0.462, 0.56, 0.014, 0.16, INK);
  p.circle(0.47, 0.545, 0.032, PAPER); p.ring(0.47, 0.545, 0.032, INK, 0.005);
  const needle = alt('scale') ? 2.4 : -0.7;
  p.line(0.47, 0.545, 0.47 + Math.sin(needle) * 0.024, 0.545 - Math.cos(needle) * 0.032, CRIMSON, 0.004);
  p.line(0.415, 0.505, 0.525, 0.505, INK, 0.004);
  p.line(0.415, 0.505, 0.40, 0.545, INK, 0.003); p.line(0.415, 0.505, 0.43, 0.545, INK, 0.003);
  p.ellipse(0.415, 0.55, 0.028, 0.009, GOLD);
  p.circle(0.408, 0.538, 0.011, '#e8842c'); p.circle(0.424, 0.538, 0.011, '#f2a03d');
  p.line(0.525, 0.505, 0.51, 0.545, INK, 0.003); p.line(0.525, 0.505, 0.54, 0.545, INK, 0.003);
  p.ellipse(0.525, 0.55, 0.028, 0.009, GOLD);
  p.rect(0.44, 0.715, 0.06, 0.018, INK);
  // spice stall (right)
  p.rect(0.60, 0.45, 0.014, 0.35, '#4a3826'); p.rect(0.925, 0.45, 0.014, 0.35, '#4a3826');
  for (let i = 0; i < 7; i++) {
    p.poly([[0.585 + i * 0.052, 0.385], [0.637 + i * 0.052, 0.385], [0.627 + i * 0.052, 0.305], [0.605 + i * 0.052, 0.305]], i % 2 ? TEAL : PAPER);
  }
  p.rect(0.59, 0.60, 0.36, 0.03, '#6f5439');
  p.rect(0.61, 0.63, 0.32, 0.17, '#6b5138');
  // spice jars in two rows
  const jarColours = ['#d94f30', '#e8a13a', '#7fb069', '#b3312c', '#8a5aa0', '#d9762c'];
  jarColours.forEach((colour, i) => {
    const x = 0.635 + i * 0.052;
    const fill = alt('jars') && i === 3 ? '#3a7ca5' : colour;
    p.roundRect(x, 0.50, 0.036, 0.095, 0.008, fill);
    p.rect(x + 0.004, 0.488, 0.028, 0.016, '#4a3826');
    p.ellipse(x + 0.018, 0.505, 0.016, 0.008, 'rgba(255,255,255,0.35)');
    p.roundRect(x + 0.007, 0.545, 0.022, 0.03, 0.004, PAPER);
  });
  jarColours.forEach((colour, i) => {
    const x = 0.66 + i * 0.045;
    p.poly([[x, 0.715], [x + 0.02, 0.665], [x + 0.04, 0.715]], jarColours[(i + 2) % 6]);
    p.ellipse(x + 0.02, 0.718, 0.024, 0.008, '#8a653c');
  });
  // parasol
  p.line(0.885, 0.60, 0.885, 0.36, '#4a3826', 0.006);
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i / 6) * Math.PI; const a2 = Math.PI + ((i + 1) / 6) * Math.PI;
    p.poly([[0.885, 0.36], [0.885 + Math.cos(a1) * 0.085, 0.36 + Math.sin(a1) * 0.075], [0.885 + Math.cos(a2) * 0.085, 0.36 + Math.sin(a2) * 0.075]],
      alt('umbrella') ? (i % 2 ? GOLD : TEAL) : (i % 2 ? GOLD : CRIMSON));
  }
  p.circle(0.885, 0.275, 0.008, GOLD);
  // shoppers (simple silhouettes) + baskets
  const shopper = (x, y, s, coat, hat) => {
    p.circle(x, y - s * 1.55, s * 0.34, '#e8b98d');
    p.ellipse(x, y - s * 1.82, s * 0.52, s * 0.16, hat);
    p.poly([[x - s * 0.42, y], [x - s * 0.3, y - s * 1.25], [x + s * 0.3, y - s * 1.25], [x + s * 0.42, y]], coat);
    p.line(x + s * 0.3, y - s * 1.05, x + s * 0.62, y - s * 0.55, coat, s * 0.22);
    p.poly([[x + s * 0.48, y - s * 0.55], [x + s * 0.85, y - s * 0.55], [x + s * 0.78, y - s * 0.12], [x + s * 0.55, y - s * 0.12]], '#b98a56');
    p.circle(x + s * 0.62, y - s * 0.58, s * 0.14, '#e8842c'); p.circle(x + s * 0.76, y - s * 0.58, s * 0.14, '#b3312c');
  };
  shopper(0.50, 0.86, 0.075, TEAL, GOLD);
  shopper(0.145, 0.90, 0.082, '#7a3b4f', PAPER);
  drawCat(p, 0.68, 0.845, 0.02, '#2e2a26', !alt('cat'));

  // foreground crates and a third shopper fill the mid-ground
  const fgCrate = (x, y, s, colour) => {
    p.rect(x, y, s, s * 0.7, '#8a653c');
    for (let i = 0; i < 4; i++) p.circle(x + s * (0.18 + i * 0.22), y - s * 0.04, s * 0.13, colour);
    p.line(x, y + s * 0.35, x + s, y + s * 0.35, '#6f5439', 0.004);
  };
  fgCrate(0.02, 0.90, 0.085, '#e8842c');
  fgCrate(0.88, 0.905, 0.085, '#b3312c');
  fgCrate(0.775, 0.93, 0.07, GOLD);
  shopper(0.315, 0.94, 0.088, '#8a5a33', CRIMSON);
  p.grain(23, 200, 0.04);
}
