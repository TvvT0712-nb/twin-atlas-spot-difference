// Shared painter's kit for the six plates: small canvas primitives and
// reusable illustrated objects (houses, boats, lanterns, cats, clocks).
// Every plate is drawn fresh from these on each render, so the left and
// right plates can never drift apart except at a named difference.

export const INK = '#23201b';
export const PAPER = '#f7efdc';
export const CRIMSON = '#b3312c';
export const TEAL = '#17616b';
export const GOLD = '#d99a2b';
export const SAGE = '#6d8a4f';

export function makePainter(ctx, W, H) {
  const X = (x) => x * W;
  const Y = (y) => y * H;
  const S = (s) => s * W; // sizes in plate-width units
  const p = {
    ctx, W, H, X, Y, S,
    rect(x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(X(x), Y(y), X(w), Y(h)); },
    roundRect(x, y, w, h, r, fill) {
      ctx.fillStyle = fill; ctx.beginPath();
      ctx.roundRect(X(x), Y(y), X(w), Y(h), S(r)); ctx.fill();
    },
    circle(x, y, r, fill) {
      ctx.fillStyle = fill; ctx.beginPath();
      ctx.arc(X(x), Y(y), S(r), 0, Math.PI * 2); ctx.fill();
    },
    ellipse(x, y, rx, ry, fill, rot = 0) {
      ctx.fillStyle = fill; ctx.beginPath();
      ctx.ellipse(X(x), Y(y), S(rx), S(ry), rot, 0, Math.PI * 2); ctx.fill();
    },
    ring(x, y, r, stroke, width = 0.006) {
      ctx.strokeStyle = stroke; ctx.lineWidth = S(width); ctx.beginPath();
      ctx.arc(X(x), Y(y), S(r), 0, Math.PI * 2); ctx.stroke();
    },
    line(x1, y1, x2, y2, stroke, width = 0.005) {
      ctx.strokeStyle = stroke; ctx.lineWidth = S(width); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(X(x1), Y(y1)); ctx.lineTo(X(x2), Y(y2)); ctx.stroke();
    },
    poly(points, fill) {
      ctx.fillStyle = fill; ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
      ctx.closePath(); ctx.fill();
    },
    curve(points, stroke, width = 0.005) {
      ctx.strokeStyle = stroke; ctx.lineWidth = S(width); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(X(points[0][0]), Y(points[0][1]));
      for (let i = 1; i < points.length - 1; i++) {
        const mx = (points[i][0] + points[i + 1][0]) / 2;
        const my = (points[i][1] + points[i + 1][1]) / 2;
        ctx.quadraticCurveTo(X(points[i][0]), Y(points[i][1]), X(mx), Y(my));
      }
      ctx.stroke();
    },
    text(str, x, y, size, fill, align = 'center', font = 'Georgia, serif', weight = 'bold') {
      ctx.fillStyle = fill; ctx.textAlign = align; ctx.textBaseline = 'middle';
      ctx.font = `${weight} ${S(size)}px ${font}`;
      ctx.fillText(str, X(x), Y(y));
    },
    skyGradient(stops) {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      for (const [at, colour] of stops) g.addColorStop(at, colour);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    },
    grain(seed = 7, count = 260, alpha = 0.05) {
      // Deterministic paper grain so both plates share the same texture.
      let s = seed;
      const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
      ctx.fillStyle = `rgba(60,45,25,${alpha})`;
      for (let i = 0; i < count; i++) ctx.fillRect(rnd() * W, rnd() * H, 1.6, 1.6);
    },
  };
  return p;
}

export function drawClock(p, x, y, r, hourAngle, minuteAngle, face = '#fdf6e0') {
  p.circle(x, y, r, INK);
  p.circle(x, y, r * 0.88, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    p.circle(x + Math.sin(a) * r * 0.72, y - Math.cos(a) * r * 0.72 * 1.333, r * 0.07, INK);
  }
  p.line(x, y, x + Math.sin(hourAngle) * r * 0.5, y - Math.cos(hourAngle) * r * 0.5 * 1.333, INK, 0.007);
  p.line(x, y, x + Math.sin(minuteAngle) * r * 0.75, y - Math.cos(minuteAngle) * r * 0.75 * 1.333, CRIMSON, 0.005);
  p.circle(x, y, r * 0.1, CRIMSON);
}

export function drawCat(p, x, y, s, colour = '#3a342c', tailTip = true) {
  p.ellipse(x, y, s * 0.9, s * 0.55, colour); // body
  p.circle(x + s * 0.85, y - s * 0.55, s * 0.48, colour); // head
  p.poly([[x + s * 0.5, y - s * 0.95], [x + s * 0.62, y - s * 1.35], [x + s * 0.85, y - s * 1.0]], colour);
  p.poly([[x + s * 0.95, y - s * 1.0], [x + s * 1.18, y - s * 1.35], [x + s * 1.25, y - s * 0.9]], colour);
  p.curve([[x - s * 0.8, y - s * 0.2], [x - s * 1.5, y - s * 0.9], [x - s * 1.35, y - s * 1.7]], colour, s * 0.28);
  if (tailTip) p.circle(x - s * 1.35, y - s * 1.7, s * 0.22, PAPER);
  p.circle(x + s * 0.72, y - s * 0.6, s * 0.09, GOLD);
  p.circle(x + s * 1.02, y - s * 0.6, s * 0.09, GOLD);
}

export function drawBird(p, x, y, s, colour = INK) {
  p.curve([[x - s, y], [x - s * 0.4, y - s * 0.7], [x, y]], colour, 0.004);
  p.curve([[x, y], [x + s * 0.4, y - s * 0.7], [x + s, y]], colour, 0.004);
}

export function drawLantern(p, x, y, s, colour) {
  p.line(x, y - s * 1.5, x, y - s * 0.8, INK, 0.003);
  p.ellipse(x, y, s * 0.75, s * 0.95, colour);
  p.ellipse(x - s * 0.22, y - s * 0.25, s * 0.22, s * 0.4, 'rgba(255,255,255,0.35)');
  p.rect(x - s * 0.32, y - s * 0.98, s * 0.64, s * 0.18, INK);
  p.rect(x - s * 0.32, y + s * 0.82, s * 0.64, s * 0.18, INK);
  p.line(x, y + s, x, y + s * 1.45, GOLD, 0.004);
}

export function drawWindowGrid(p, x, y, cols, rows, dx, dy, w, h, lit, dark = '#33414d') {
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const on = lit(r, c);
    p.rect(x + c * dx, y + r * dy, w, h, on ? '#ffd97a' : dark);
    p.rect(x + c * dx, y + r * dy, w, h * 0.18, 'rgba(255,255,255,0.25)');
  }
}

export function drawStars(p, seed, count, yMax, colour = '#fff6d8') {
  let s = seed;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < count; i++) {
    const x = rnd(); const y = rnd() * yMax; const r = 0.0016 + rnd() * 0.0028;
    p.circle(x, y, r, colour);
    if (r > 0.0036) { p.line(x - r * 2.4, y, x + r * 2.4, y, colour, 0.0016); p.line(x, y - r * 2.4, x, y + r * 2.4, colour, 0.0016); }
  }
}
