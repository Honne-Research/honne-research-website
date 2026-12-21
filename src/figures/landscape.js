const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const ridges = [
  ['#8aa8d8', [15, 13, 17, 12, 9, 6, 8, 6, 5, 8, 14, 11, 12, 19, 17, 18, 19]],
  ['#517fc3', [19, 15, 11, 9, 13, 10, 5, 4, 0, 3, 5, 7, 9, 14, 13, 16, 13]],
  ['#2855a2', [11, 13, 9, 7, 5, 3, 1, -3, -6, -2, 1, 4, 8, 9, 7, 10, 12]],
  ['#153c8c', [13, 9, 8, 4, 3, 0, -5, -6, -8, -4, -2, 0, 4, 5, 9, 14, 15]],
  ['#102e6c', [6, 5, 3, 2, -1, -4, -6, -8, -8, -8, -8, -5, -2, 2, 5, 7, 8]],
];

function noise(n) {
  const x = Math.sin(n * 78.23) * 43758.5453;
  return x - Math.floor(x) - 0.5;
}

function mountains(x, cols, rows) {
  const u = x / cols;
  return ridges.map(([, heights], i) => {
    const pos = ((u + 1) * (heights.length - 1)) / 2;
    const left = Math.min(Math.floor(pos), heights.length - 2);
    const height = heights[left] + (heights[left + 1] - heights[left]) * (pos - left);
    const t = u * 10 + 3 * i;
    const rough = Math.sin(t * 3) + 0.6 * Math.cos(t * 7) + 0.42 * Math.sin(t * 18) + noise(x + i * 127);
    return ((height + rough) * rows) / 76;
  });
}

function dot(x, y, radius, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function landscape() {
  const { clientWidth: width, clientHeight: height } = canvas;
  const sceneHeight = canvas.parentElement.clientHeight;
  const scale = Math.min(2, devicePixelRatio);
  const step = Math.max(3, width / 235, sceneHeight / 158);
  const cols = Math.ceil(width / step / 2);
  const rows = sceneHeight / step;
  const bottom = height / step;
  const horizon = Math.round(rows * 0.54);
  const radius = Math.min(rows * 0.2, cols * 0.48);
  const sun = horizon - radius - rows * 0.12;
  const water = [];
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.setTransform(scale * step, 0, 0, scale * step, canvas.width / 2, 0);
  canvas.style.background = 'none';
  for (let x = -cols; x <= cols; x++) {
    const peaks = mountains(x, cols, rows);
    const sunColumn = Math.max(2, Math.abs(x));
    for (let y = 0; y < horizon; y++) {
      const h = horizon - y;
      const ridge = peaks.findLastIndex((peak) => h <= peak);
      if (ridge !== -1) {
        const fade = h / peaks[ridge];
        dot(x, y, 0.21 + 0.05 * ridge + 0.16 * fade, ridges[ridge][0]);
      } else if (x && sunColumn ** 2 + (y - sun) ** 2 <= radius ** 2) {
        const v = (y - sun) / radius;
        dot(x, y, 0.46 - 0.045 * v, v < -0.2 ? '#ee4420' : v < 0.5 ? '#fc5a23' : '#ff7930');
      }
    }
    for (let y = horizon; y < bottom + 1; y++) {
      const d = y - horizon;
      const v = Math.min(1, d / (rows - horizon));
      const w = Math.sin(x * 0.22 + 60 * noise(y)) + 0.55 * Math.cos(x * 0.4 + y * 18);
      const amplitude = 0.5 + noise(y + 72);
      const depth = d + w * (1 + d * 0.28);
      const reflection = peaks.findLastIndex((peak) => depth < peak * 0.85);
      const r = 0.1 + 0.21 * amplitude + 0.085 * w;
      if (Math.abs(x + w * 1.8) < radius * (1 - v) * (0.93 - amplitude) && v < 0.82) {
        water.push([x, y, 0.43 - 0.29 * v, '#ff7436']);
      } else if (reflection !== -1) {
        water.push([x, y, 0.17 + r, ridges[reflection][0]]);
      } else if (r > 0.14) {
        water.push([x, y, r * (0.95 + v * 0.3), v < 0.4 ? '#749ed3' : '#3666ae']);
      }
    }
  }

  return (time, origin, strength) => {
    ctx.clearRect(-cols, horizon - 0.5, 2 * cols, bottom);
    for (const [x, y, r, colour] of water) {
      const distance = Math.sqrt((x - origin * cols) ** 2 + (3 * (y - horizon)) ** 2);
      const wave = Math.sin(distance * 0.3 - time * 4) + 0.5 * Math.sin(0.13 * x + 1.7 * y - time * 2);
      dot(x, y, Math.min(0.54, r * (1 + 0.4 * strength * wave)), colour);
    }
  };
}

let drawWater;
let origin = 0;
let lastInput = 0;
let lastFrame = 0;
let frame;

function animate(now) {
  const age = Math.max(0, now - lastInput);
  const strength = reducedMotion.matches ? 0 : Math.max(0, 1 - age / 4500);
  frame = strength ? requestAnimationFrame(animate) : null;
  if (strength && now - lastFrame < 33) return;
  drawWater(now / 1000, origin, strength);
  lastFrame = now;
}

function ripple(x) {
  if (reducedMotion.matches || !drawWater) return;
  origin = (2 * x) / canvas.clientWidth - 1;
  lastInput = performance.now();
  frame ??= requestAnimationFrame(animate);
}

if (ctx) {
  new ResizeObserver(() => {
    const firstPaint = !drawWater;
    drawWater = landscape();
    drawWater(0, 0, 0);
    if (firstPaint) ripple(canvas.clientWidth / 2);
  }).observe(canvas);
  canvas.addEventListener('pointermove', (event) => ripple(event.clientX));
  canvas.addEventListener('pointerdown', (event) => ripple(event.clientX));
  const nav = document.querySelector('nav');
  nav.addEventListener('focusin', (event) => {
    const { left, width } = event.target.getBoundingClientRect();
    ripple(left + width / 2);
  });
  nav.addEventListener('pointerover', (event) => ripple(event.clientX));
}
