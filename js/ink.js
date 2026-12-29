/** High-DPI rendering, template painting, eraser geometry, and lasso helpers. */
import { PAGE_W, PAGE_H, isDarkBg } from './store.js';

export function setupCanvas(canvas, w = PAGE_W, h = PAGE_H) {
  const dpr = Math.min((window.devicePixelRatio || 1) * 1.25, 3);
  const targetW = Math.round(w * dpr);
  const targetH = Math.round(h * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function drawTemplate(ctx, template, bgColor, pdfImg = null, w = PAGE_W, h = PAGE_H) {
  ctx.save();
  ctx.fillStyle = bgColor || '#ffffff';
  ctx.fillRect(0, 0, w, h);

  if (pdfImg) {
    const scale = Math.min(w / pdfImg.width, h / pdfImg.height);
    const dw = pdfImg.width * scale;
    const dh = pdfImg.height * scale;
    ctx.drawImage(pdfImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
    ctx.restore();
    return;
  }

  const dark = isDarkBg(bgColor);
  const line = dark ? 'rgba(255,255,255,0.12)' : 'rgba(60,78,108,0.13)';
  const strong = dark ? 'rgba(255,143,92,0.38)' : 'rgba(255,107,44,0.28)';
  const dot = dark ? 'rgba(255,255,255,0.22)' : 'rgba(60,78,108,0.25)';

  ctx.strokeStyle = line;
  ctx.fillStyle = dot;
  ctx.lineWidth = 1;

  if (template === 'lined') {
    const gap = 32;
    for (let y = 96; y < h - 56; y += gap) {
      ctx.beginPath();
      ctx.moveTo(46, y);
      ctx.lineTo(w - 46, y);
      ctx.stroke();
    }
  } else if (template === 'grid') {
    const gap = 32;
    for (let x = 32; x < w - 16; x += gap) {
      ctx.beginPath();
      ctx.moveTo(x, 32);
      ctx.lineTo(x, h - 32);
      ctx.stroke();
    }
    for (let y = 32; y < h - 16; y += gap) {
      ctx.beginPath();
      ctx.moveTo(32, y);
      ctx.lineTo(w - 32, y);
      ctx.stroke();
    }
  } else if (template === 'dot') {
    const gap = 32;
    for (let y = 32; y < h - 24; y += gap) {
      for (let x = 32; x < w - 24; x += gap) {
        ctx.beginPath();
        ctx.arc(x, y, 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (template === 'cornell') {
    ctx.strokeStyle = strong;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(46, 118);
    ctx.lineTo(w - 46, 118);
    ctx.moveTo(212, 118);
    ctx.lineTo(212, h - 150);
    ctx.moveTo(46, h - 150);
    ctx.lineTo(w - 46, h - 150);
    ctx.stroke();

    ctx.strokeStyle = line;
    ctx.lineWidth = 1;
    for (let y = 152; y < h - 150; y += 32) {
      ctx.beginPath();
      ctx.moveTo(46, y);
      ctx.lineTo(w - 46, y);
      ctx.stroke();
    }
  } else if (template === 'planner') {
    ctx.strokeStyle = strong;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(46, 96);
    ctx.lineTo(w - 46, 96);
    ctx.stroke();
    ctx.strokeStyle = line;
    ctx.lineWidth = 1;
    for (let y = 128; y < h - 56; y += 32) {
      ctx.strokeRect(52, y - 18, 17, 17);
      ctx.beginPath();
      ctx.moveTo(82, y);
      ctx.lineTo(w - 52, y);
      ctx.stroke();
    }
  }
  ctx.restore();
}

const PENCIL_DAB_SIZE = 64;
const PAPER_VALLEY_SIZE = 192;
const pencilDabCache = new Map();
const paperValleyTileCache = new Map();
const paperValleyPatCache = new WeakMap();
let pencilScratchCanvas = null;

function parseHexRgb(hex) {
  let s = String(hex || '#232832').trim().replace(/^#/, '');
  if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  const n = parseInt(s, 16);
  if (!Number.isFinite(n)) return [35, 40, 50];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function tileHash2(ix, iy, period) {
  const x = ((ix % period) + period) % period;
  const y = ((iy % period) + period) % period;
  let h = Math.imul(x + 11, 374761393) + Math.imul(y + 37, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function smoothNoiseWrapped(px, py, step, period) {
  const gx = px / step;
  const gy = py / step;
  const x0 = Math.floor(gx);
  const y0 = Math.floor(gy);
  const fx = gx - x0;
  const fy = gy - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const n00 = tileHash2(x0, y0, period);
  const n10 = tileHash2(x0 + 1, y0, period);
  const n01 = tileHash2(x0, y0 + 1, period);
  const n11 = tileHash2(x0 + 1, y0 + 1, period);
  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

function strokeSeedFromPts(pts) {
  const p0 = pts[0] || { x: 0, y: 0 };
  const h = Math.imul(Math.round(p0.x * 13) + 17, 374761393) ^ Math.imul(Math.round(p0.y * 17) + 41, 668265263);
  return ((h >>> 0) % 1000) / 1000;
}

function prepareStylusPoints(pts, pressureEnabled, pressureHint = null) {
  const n = pts.length;
  let hasLowPenP = pressureHint ? !!pressureHint.hasLowPenP : false;
  let maxNonHalf = pressureHint ? (pressureHint.maxNonHalf || 0) : 0;
  for (let i = 0; i < n; i++) {
    const rp = pts[i].p;
    if (typeof rp === 'number' && rp > 0) {
      if (rp < 0.38) hasLowPenP = true;
      if (Math.abs(rp - 0.5) > 0.002 && rp > maxNonHalf) maxNonHalf = rp;
    }
  }
  const isRealIpadPen = hasLowPenP && maxNonHalf < 0.44;

  // Sanitize liftoff/touchdown 0 -> 0.5 spikes without mutating saved stroke.points
  const rawPs = new Array(n);
  for (let i = 0; i < n; i++) {
    rawPs[i] = typeof pts[i].p === 'number' ? pts[i].p : 0.5;
  }
  if (isRealIpadPen && n >= 2) {
    if (Math.abs(rawPs[0] - 0.5) < 0.002) {
      rawPs[0] = Math.min(rawPs[1] * 0.6, 0.02);
    }
    if (Math.abs(rawPs[n - 1] - 0.5) < 0.002) {
      rawPs[n - 1] = Math.min(rawPs[n - 2] * 0.6, 0.02);
    }
  }

  let lastTx = 0;
  let lastTy = 0;
  const out = new Array(n);
  for (let i = 0; i < n; i++) {
    const pt = pts[i];
    let tx = Number.isFinite(pt.tx) ? pt.tx : 0;
    let ty = Number.isFinite(pt.ty) ? pt.ty : 0;
    if (tx !== 0 || ty !== 0) {
      lastTx = tx;
      lastTy = ty;
    } else {
      tx = lastTx;
      ty = lastTy;
    }

    let normP;
    if (!pressureEnabled) {
      normP = 0.60;
    } else if (isRealIpadPen) {
      // Real iPad Apple Pencil telemetry (q05=0.025, q50=0.096-0.122, q95=0.197-0.212)
      normP = Math.pow(Math.max(0, Math.min(1, (rawPs[i] - 0.012) / 0.21)), 0.72);
    } else {
      normP = Math.pow(Math.max(0, Math.min(1, (rawPs[i] - 0.02) / 0.86)), 0.78);
    }

    let speed = 0.35;
    if (i > 0) {
      const prev = pts[i - 1];
      const segDist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
      if (Number.isFinite(pt.t) && Number.isFinite(prev.t) && pt.t > prev.t) {
        speed = Math.min(4.0, segDist / Math.max(1, pt.t - prev.t));
      } else {
        // Fallback speed estimate proportional to segment spacing
        speed = Math.min(3.5, segDist / 7.5);
      }
    }

    out[i] = { x: pt.x, y: pt.y, p: normP, rawP: rawPs[i], tx, ty, speed };
  }
  if (n >= 2) {
    out[0].speed = out[1].speed;
  }
  return { points: out, isRealIpadPen };
}

function sampleRawSpline(preparedPts, stepPx) {
  const pts = preparedPts;
  const n = pts.length;
  const samples = [];
  let totalLen = 0;

  const pushSample = (x, y, p, tx, ty, speed) => {
    if (samples.length > 0) {
      const prev = samples[samples.length - 1];
      const d = Math.hypot(x - prev.x, y - prev.y);
      if (d < 0.05) return;
      totalLen += d;
    }
    samples.push({ x, y, p, tx, ty, speed, s: totalLen, ux: 1, uy: 0 });
  };

  const sampleLine = (a, b) => {
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const steps = Math.max(1, Math.ceil(len / stepPx));
    for (let k = 0; k <= steps; k++) {
      if (k === 0 && samples.length > 0) continue;
      const t = k / steps;
      pushSample(
        a.x + (b.x - a.x) * t,
        a.y + (b.y - a.y) * t,
        a.p + (b.p - a.p) * t,
        a.tx + (b.tx - a.tx) * t,
        a.ty + (b.ty - a.ty) * t,
        a.speed + (b.speed - a.speed) * t
      );
    }
  };

  const sampleQuad = (a, ctrl, b) => {
    const approxLen = Math.hypot(ctrl.x - a.x, ctrl.y - a.y) + Math.hypot(b.x - ctrl.x, b.y - ctrl.y);
    const steps = Math.max(2, Math.ceil(approxLen / stepPx));
    for (let k = 0; k <= steps; k++) {
      if (k === 0 && samples.length > 0) continue;
      const t = k / steps;
      const mt = 1 - t;
      const x = mt * mt * a.x + 2 * mt * t * ctrl.x + t * t * b.x;
      const y = mt * mt * a.y + 2 * mt * t * ctrl.y + t * t * b.y;
      const p = mt * mt * a.p + 2 * mt * t * ctrl.p + t * t * b.p;
      const tx = mt * mt * a.tx + 2 * mt * t * ctrl.tx + t * t * b.tx;
      const ty = mt * mt * a.ty + 2 * mt * t * ctrl.ty + t * t * b.ty;
      const speed = mt * mt * a.speed + 2 * mt * t * ctrl.speed + t * t * b.speed;
      pushSample(x, y, p, tx, ty, speed);
    }
  };

  if (n === 1) {
    pushSample(pts[0].x, pts[0].y, pts[0].p, pts[0].tx, pts[0].ty, pts[0].speed);
    return { samples, totalLen: 0 };
  }

  if (n === 2) {
    sampleLine(pts[0], pts[1]);
  } else {
    let prevMid = {
      x: (pts[0].x + pts[1].x) * 0.5,
      y: (pts[0].y + pts[1].y) * 0.5,
      p: (pts[0].p + pts[1].p) * 0.5,
      tx: (pts[0].tx + pts[1].tx) * 0.5,
      ty: (pts[0].ty + pts[1].ty) * 0.5,
      speed: (pts[0].speed + pts[1].speed) * 0.5,
    };
    sampleLine(pts[0], prevMid);
    for (let i = 1; i < n - 1; i++) {
      const nextMid = {
        x: (pts[i].x + pts[i + 1].x) * 0.5,
        y: (pts[i].y + pts[i + 1].y) * 0.5,
        p: (pts[i].p + pts[i + 1].p) * 0.5,
        tx: (pts[i].tx + pts[i + 1].tx) * 0.5,
        ty: (pts[i].ty + pts[i + 1].ty) * 0.5,
        speed: (pts[i].speed + pts[i + 1].speed) * 0.5,
      };
      sampleQuad(prevMid, pts[i], nextMid);
      prevMid = nextMid;
    }
    sampleLine(prevMid, pts[n - 1]);
  }

  // Smooth central-difference unit tangents to avoid kinks on tight curves
  const m = samples.length;
  const win = Math.max(1, Math.round(2.2 / stepPx));
  for (let i = 0; i < m; i++) {
    const lo = Math.max(0, i - win);
    const hi = Math.min(m - 1, i + win);
    let dx = samples[hi].x - samples[lo].x;
    let dy = samples[hi].y - samples[lo].y;
    const len = Math.hypot(dx, dy);
    if (len > 1e-4) {
      samples[i].ux = dx / len;
      samples[i].uy = dy / len;
    } else if (i > 0) {
      samples[i].ux = samples[i - 1].ux;
      samples[i].uy = samples[i - 1].uy;
    }
  }
  return { samples, totalLen };
}

function computeTailFlick(preparedPts) {
  const n = preparedPts.length;
  if (n < 3) return 0.35;
  const bodyEnd = Math.max(1, Math.floor(n * 0.72));
  let sumBodyP = 0;
  for (let i = 0; i < bodyEnd; i++) sumBodyP += preparedPts[i].p;
  const midBodyP = sumBodyP / bodyEnd;
  const endP = preparedPts[n - 1].p;
  const tailDrop = Math.max(0, (midBodyP - endP) / Math.max(0.18, midBodyP));
  const tailSpeed = Math.max(0, Math.min(1, (preparedPts[n - 1].speed - 0.35) / 1.4));
  return Math.max(0, Math.min(1, tailDrop * 0.72 + tailSpeed * 0.45));
}

const LEAD_PROFILES = {
  '4H': {
    widthScale: 0.86,
    wBase: 0.92,
    wPress: 0.16,
    tiltSpread: 1.25,
    flowMin: 0.42,
    flowSpan: 0.34,
    flowGamma: 0.72,
    strokeOpacity: 0.92,
    domePow: 0.76,
    edgeBreakStart: 0.62,
    grainBase: 0.56,
    grainSpan: 0.44,
    valleyThresh: 0.45,
    valleyMaxA: 118,
    valleyScale: 1,
  },
  'HB': {
    widthScale: 1.10,
    wBase: 0.90,
    wPress: 0.22,
    tiltSpread: 2.05,
    flowMin: 0.58,
    flowSpan: 0.36,
    flowGamma: 0.66,
    strokeOpacity: 0.98,
    domePow: 0.78,
    edgeBreakStart: 0.54,
    grainBase: 0.54,
    grainSpan: 0.46,
    valleyThresh: 0.38,
    valleyMaxA: 130,
    valleyScale: 2,
  },
  '4B': {
    widthScale: 1.38,
    wBase: 0.92,
    wPress: 0.28,
    tiltSpread: 2.85,
    flowMin: 0.74,
    flowSpan: 0.26,
    flowGamma: 0.58,
    strokeOpacity: 1.0,
    domePow: 0.84,
    edgeBreakStart: 0.48,
    grainBase: 0.52,
    grainSpan: 0.48,
    valleyThresh: 0.32,
    valleyMaxA: 136,
    valleyScale: 3,
  },
};

function getPencilDabSprite(hexColor, leadKey) {
  const safeLead = LEAD_PROFILES[leadKey] ? leadKey : 'HB';
  const key = `${String(hexColor || '#232832').toLowerCase()}|${safeLead}`;
  const cached = pencilDabCache.get(key);
  if (cached) return cached;

  const lead = LEAD_PROFILES[safeLead];
  const [r, g, b] = parseHexRgb(hexColor);
  const c = document.createElement('canvas');
  c.width = PENCIL_DAB_SIZE;
  c.height = PENCIL_DAB_SIZE;
  const tctx = c.getContext('2d');
  const img = tctx.createImageData(PENCIL_DAB_SIZE, PENCIL_DAB_SIZE);
  const data = img.data;
  const center = (PENCIL_DAB_SIZE - 1) * 0.5;
  const maxR = PENCIL_DAB_SIZE * 0.46;

  for (let y = 0; y < PENCIL_DAB_SIZE; y++) {
    for (let x = 0; x < PENCIL_DAB_SIZE; x++) {
      const dx = x - center;
      const dy = y - center;
      const rn = Math.hypot(dx, dy) / maxR;
      if (rn >= 1) continue;

      const angNoise1 = smoothNoiseWrapped(x * 2 + 11, y * 2 + 7, 5, 64);
      const angNoise2 = smoothNoiseWrapped(x * 3 + 23, y * 3 + 13, 3, 64);
      const rLimit = 0.78 + 0.22 * (angNoise1 * 0.58 + angNoise2 * 0.42);
      if (rn >= rLimit) continue;

      const u = rn / rLimit;
      // Smooth single-peaked graphite dome (zero central core wire, zero hard rim)
      const dome = Math.pow(Math.max(0, 1 - u * u), lead.domePow);

      const clump = safeLead === '4B'
        ? (smoothNoiseWrapped(x + 3, y + 5, 4, 64) * 0.52 + tileHash2(x, y, 64) * 0.48)
        : safeLead === '4H'
          ? (smoothNoiseWrapped(x + 7, y + 2, 2, 64) * 0.35 + tileHash2(x, y, 64) * 0.65)
          : (smoothNoiseWrapped(x + 5, y + 9, 3, 64) * 0.45 + tileHash2(x, y, 64) * 0.55);

      let grainFactor = lead.grainBase + clump * lead.grainSpan;
      // Powdery organic dry-edge breakup near the outer perimeter
      if (u > lead.edgeBreakStart) {
        const edgeT = (u - lead.edgeBreakStart) / (1 - lead.edgeBreakStart);
        const mask = Math.max(0, Math.min(1, (clump - edgeT * 0.58) / 0.42));
        grainFactor *= (1 - edgeT * 0.45) + edgeT * 0.45 * mask;
      }

      const alpha = Math.max(0, Math.min(255, Math.round(255 * dome * grainFactor)));
      const idx = (y * PENCIL_DAB_SIZE + x) * 4;
      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = alpha;
    }
  }
  tctx.putImageData(img, 0, 0);
  pencilDabCache.set(key, c);
  return c;
}

function buildPaperValleyTile(leadKey) {
  const safeLead = LEAD_PROFILES[leadKey] ? leadKey : 'HB';
  const cached = paperValleyTileCache.get(safeLead);
  if (cached) return cached;

  const lead = LEAD_PROFILES[safeLead];
  const c = document.createElement('canvas');
  c.width = PAPER_VALLEY_SIZE;
  c.height = PAPER_VALLEY_SIZE;
  const tctx = c.getContext('2d');
  const img = tctx.createImageData(PAPER_VALLEY_SIZE, PAPER_VALLEY_SIZE);
  const data = img.data;

  for (let y = 0; y < PAPER_VALLEY_SIZE; y++) {
    for (let x = 0; x < PAPER_VALLEY_SIZE; x++) {
      // Paper height: high = peak (catches graphite, valley erase=0), low = valley (stays matte white)
      let height;
      if (safeLead === '4B') {
        const macro = smoothNoiseWrapped(x, y, 6, 32);
        const mid = smoothNoiseWrapped(x + 17, y + 29, 3, 64);
        const micro = tileHash2(x + 5, y + 11, PAPER_VALLEY_SIZE);
        height = macro * 0.40 + mid * 0.34 + micro * 0.26;
      } else if (safeLead === '4H') {
        const mid = smoothNoiseWrapped(x + 3, y + 9, 2, 96);
        const micro = tileHash2(x + 13, y + 21, PAPER_VALLEY_SIZE);
        const weave = 0.5 + 0.25 * Math.sin((x * 2 * Math.PI) / 4) + 0.25 * Math.cos((y * 2 * Math.PI) / 4);
        height = mid * 0.34 + micro * 0.52 + weave * 0.14;
      } else {
        const macro = smoothNoiseWrapped(x, y, 4, 48);
        const mid = smoothNoiseWrapped(x + 7, y + 19, 2, 96);
        const micro = tileHash2(x + 11, y + 3, PAPER_VALLEY_SIZE);
        const weave = 0.5
          + 0.25 * Math.sin((x * 2 * Math.PI) / 6 + (y * 2 * Math.PI) / 8)
          + 0.25 * Math.cos((x * 2 * Math.PI) / 8 - (y * 2 * Math.PI) / 6);
        height = macro * 0.24 + mid * 0.32 + micro * 0.34 + weave * 0.10;
      }

      const valleyDepth = Math.max(0, (1 - height) - lead.valleyThresh) / (1 - lead.valleyThresh);
      const eraseA = valleyDepth <= 0 ? 0 : Math.min(238, Math.round(Math.pow(valleyDepth, 0.68) * lead.valleyMaxA));
      const idx = (y * PAPER_VALLEY_SIZE + x) * 4;
      data[idx] = 0;
      data[idx + 1] = 0;
      data[idx + 2] = 0;
      data[idx + 3] = eraseA;
    }
  }
  tctx.putImageData(img, 0, 0);
  paperValleyTileCache.set(safeLead, c);
  return c;
}

function getPaperValleyPattern(ctx, leadKey) {
  const safeLead = LEAD_PROFILES[leadKey] ? leadKey : 'HB';
  let map = paperValleyPatCache.get(ctx);
  if (!map) {
    map = new Map();
    paperValleyPatCache.set(ctx, map);
  }
  let pat = map.get(safeLead);
  if (!pat) {
    const tile = buildPaperValleyTile(safeLead);
    pat = ctx.createPattern(tile, 'repeat');
    if (pat) map.set(safeLead, pat);
  }
  return pat;
}

function getPencilScratch(minW, minH) {
  if (!pencilScratchCanvas) {
    pencilScratchCanvas = document.createElement('canvas');
    pencilScratchCanvas.width = 512;
    pencilScratchCanvas.height = 512;
  }
  if (pencilScratchCanvas.width < minW) {
    pencilScratchCanvas.width = Math.min(2048, Math.max(minW, Math.ceil(pencilScratchCanvas.width * 1.5)));
  }
  if (pencilScratchCanvas.height < minH) {
    pencilScratchCanvas.height = Math.min(2400, Math.max(minH, Math.ceil(pencilScratchCanvas.height * 1.5)));
  }
  return pencilScratchCanvas;
}

function drawPencilStroke(ctx, stroke, liveOpts = null) {
  const pts = liveOpts?.pointsOverride || stroke.points;
  const leadKey = LEAD_PROFILES[stroke.pencilLead] ? stroke.pencilLead : 'HB';
  const lead = LEAD_PROFILES[leadKey];
  const dab = getPencilDabSprite(stroke.color, leadKey);
  const { points: prep } = prepareStylusPoints(pts, !!stroke.pressureEnabled, liveOpts?.pressureHint || null);

  const rawSize = (Number.isFinite(stroke.size) && stroke.size > 0) ? stroke.size : 2.0;
  const baseDiam = (0.45 + rawSize * 0.92) * lead.widthScale;
  const sampleStep = Math.max(0.28, baseDiam * 0.14);
  const { samples, totalLen } = sampleRawSpline(prep, sampleStep);
  const seed = Number.isFinite(liveOpts?.seedOverride) ? liveOpts.seedOverride : strokeSeedFromPts(stroke.points);

  // Compute tight bounding box padded by max dab radius
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let maxTiltFactor = 0;
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    const tiltDeg = Math.hypot(s.tx || 0, s.ty || 0);
    const tf = tiltDeg <= 60 ? 0 : Math.min(1, (tiltDeg - 60) / 20);
    if (tf > maxTiltFactor) maxTiltFactor = tf;
    if (s.x < minX) minX = s.x;
    if (s.y < minY) minY = s.y;
    if (s.x > maxX) maxX = s.x;
    if (s.y > maxY) maxY = s.y;
  }
  const maxDiam = baseDiam * (lead.wBase + lead.wPress) * (1 + maxTiltFactor * lead.tiltSpread);
  const pad = maxDiam * 0.65 + 4;
  const bx = Math.floor(minX - pad);
  const by = Math.floor(minY - pad);
  const bw = Math.max(8, Math.ceil((maxX + pad) - bx));
  const bh = Math.max(8, Math.ceil((maxY + pad) - by));

  // Internal 2x supersampled scratch buffer keeps 240% zoom crisp and avoids shimmering grain
  const maxBuf = 1800;
  const S = Math.min(2, maxBuf / Math.max(bw, bh));
  const pw = Math.max(1, Math.ceil(bw * S));
  const ph = Math.max(1, Math.ceil(bh * S));
  const scratch = getPencilScratch(pw, ph);
  const sctx = scratch.getContext('2d');

  sctx.save();
  sctx.setTransform(1, 0, 0, 1, 0, 0);
  sctx.globalCompositeOperation = 'source-over';
  sctx.globalAlpha = 1;
  sctx.clearRect(0, 0, pw, ph);
  sctx.scale(S, S);
  sctx.translate(-bx, -by);

  if (samples.length <= 1 || totalLen < 0.6) {
    const p0 = prep[0];
    const tiltDeg = Math.hypot(p0.tx || 0, p0.ty || 0);
    const tf = tiltDeg <= 60 ? 0 : Math.min(1, (tiltDeg - 60) / 20);
    const diam = baseDiam * (lead.wBase + p0.p * lead.wPress) * (1 + tf * lead.tiltSpread);
    const flow = Math.min(0.9, (lead.flowMin + Math.pow(p0.p, lead.flowGamma) * lead.flowSpan) * (1 - tf * 0.25));
    for (let k = 0; k < 3; k++) {
      const ang = seed * Math.PI * 2 + k * 2.39996323;
      const jr = diam * 0.06 * k;
      sctx.save();
      sctx.translate(p0.x + Math.cos(ang) * jr, p0.y + Math.sin(ang) * jr);
      sctx.rotate(ang);
      sctx.globalAlpha = flow * 1.35;
      sctx.drawImage(dab, -diam * 0.5, -diam * 0.5, diam, diam);
      sctx.restore();
    }
  } else {
    let curP = samples[0].p;
    let nextStampS = 0;
    let stampIdx = 0;
    const entryLen = Math.min(totalLen * 0.25, 2.0);
    const exitLen = Math.min(totalLen * 0.30, 3.0);

    for (let i = 0; i < samples.length; i++) {
      const pt = samples[i];
      curP = curP * 0.62 + pt.p * 0.38;
      if (i > 0 && i < samples.length - 1 && pt.s < nextStampS) continue;

      const tiltDeg = Math.hypot(pt.tx || 0, pt.ty || 0);
      const tiltFactor = tiltDeg <= 60 ? 0 : Math.min(1, (tiltDeg - 60) / 20);

      let tipTaper = 1;
      if (totalLen > 4) {
        if (pt.s < entryLen) tipTaper = 0.72 + 0.28 * (pt.s / entryLen);
        const rem = totalLen - pt.s;
        if (rem < exitLen) tipTaper = Math.min(tipTaper, 0.68 + 0.32 * (rem / exitLen));
      }

      const diam = baseDiam * (lead.wBase + curP * lead.wPress) * (1 + tiltFactor * lead.tiltSpread) * tipTaper;
      const flowBase = lead.flowMin + Math.pow(curP, lead.flowGamma) * lead.flowSpan;
      // Keep constant density across adaptive stamp spacing
      const dabSpacing = Math.max(0.24, diam * (tiltFactor > 0.2 ? 0.165 : 0.135));
      const flow = Math.max(0.14, Math.min(0.95, flowBase * (1 - tiltFactor * 0.24)));

      const h1 = tileHash2(stampIdx * 7 + Math.round(seed * 97), 13, 1024) - 0.5;
      const h2 = tileHash2(stampIdx * 11 + 29, Math.round(seed * 131) + 7, 1024) - 0.5;
      const jitter = diam * (tiltFactor > 0.2 ? 0.08 : 0.045);
      const ang = stampIdx * 2.39996323 + seed * Math.PI * 2;

      sctx.save();
      sctx.translate(pt.x + h1 * jitter, pt.y + h2 * jitter);
      sctx.rotate(ang);
      sctx.globalAlpha = flow;
      sctx.drawImage(dab, -diam * 0.5, -diam * 0.5, diam, diam);
      sctx.restore();

      nextStampS = pt.s + dabSpacing;
      stampIdx++;
    }
  }

  // Punch out page-locked paper-tooth valleys ONCE so overlapping dabs within one stroke stay matte
  const valleyPat = getPaperValleyPattern(sctx, leadKey);
  if (valleyPat) {
    sctx.globalCompositeOperation = 'destination-out';
    sctx.globalAlpha = 1;
    sctx.fillStyle = valleyPat;
    // Current transform is already scale(S, S) * translate(-bx, -by), so pattern stays locked to page (0, 0)
    sctx.fillRect(bx, by, bw, bh);
  }
  sctx.restore();

  ctx.globalAlpha = lead.strokeOpacity;
  ctx.drawImage(scratch, 0, 0, pw, ph, bx, by, bw, bh);
  ctx.restore();
}

function fillCapsuleUnion(ctx, samples, radii) {
  const m = samples.length;
  if (m === 0) return;
  if (m === 1) {
    ctx.beginPath();
    ctx.arc(samples[0].x, samples[0].y, Math.max(0.12, radii[0]), 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  // Strictly convex, strictly clockwise (+1 winding) segment capsules union cleanly
  // under nonzero fill: self-crossings sum (+1 + +1 = +2 > 0) so ZERO white holes can appear.
  ctx.beginPath();
  for (let i = 0; i < m - 1; i++) {
    const x0 = samples[i].x;
    const y0 = samples[i].y;
    const r0 = Math.max(0.12, radii[i]);
    const x1 = samples[i + 1].x;
    const y1 = samples[i + 1].y;
    const r1 = Math.max(0.12, radii[i + 1]);
    const dx = x1 - x0;
    const dy = y1 - y0;
    const d = Math.hypot(dx, dy);

    if (d <= Math.abs(r1 - r0) + 1e-4) {
      const cx = r0 >= r1 ? x0 : x1;
      const cy = r0 >= r1 ? y0 : y1;
      const cr = Math.max(r0, r1);
      ctx.moveTo(cx + cr, cy);
      ctx.arc(cx, cy, cr, 0, Math.PI * 2, false);
      continue;
    }

    const baseAng = Math.atan2(dy, dx);
    const cosA = Math.max(-1, Math.min(1, (r0 - r1) / d));
    const alpha = Math.acos(cosA);

    const a0Start = baseAng + alpha;
    const a0End = baseAng + Math.PI * 2 - alpha;
    const a1Start = baseAng - alpha;
    const a1End = baseAng + alpha;

    ctx.moveTo(x0 + Math.cos(a0Start) * r0, y0 + Math.sin(a0Start) * r0);
    ctx.arc(x0, y0, r0, a0Start, a0End, false);
    ctx.arc(x1, y1, r1, a1Start, a1End, false);
    ctx.closePath();
  }
  ctx.fill('nonzero');
}

function convexHullClockwise(pts) {
  if (pts.length <= 2) return pts;
  const sorted = pts.slice().sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y));
  // Screen coords (+y down): cross <= 0 pops left turns so upper & lower chains trace clockwise (+1 winding)
  const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower = [];
  for (let i = 0; i < sorted.length; i++) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], sorted[i]) <= 0) {
      lower.pop();
    }
    lower.push(sorted[i]);
  }
  const upper = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], sorted[i]) <= 0) {
      upper.pop();
    }
    upper.push(sorted[i]);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

function fillChiselUnion(ctx, samples, halfLengths, halfThicks, nibAngleRad = -Math.PI / 4) {
  const m = samples.length;
  if (m === 0) return;

  const ex = Math.cos(nibAngleRad);
  const ey = Math.sin(nibAngleRad);
  const nx = -ey;
  const ny = ex;

  const cornersOf = (x, y, L, t) => ([
    { x: x - L * ex - t * nx, y: y - L * ey - t * ny },
    { x: x + L * ex - t * nx, y: y + L * ey - t * ny },
    { x: x + L * ex + t * nx, y: y + L * ey + t * ny },
    { x: x - L * ex + t * nx, y: y - L * ey + t * ny },
  ]);

  ctx.beginPath();
  if (m === 1) {
    const c = cornersOf(samples[0].x, samples[0].y, halfLengths[0], halfThicks[0]);
    ctx.moveTo(c[0].x, c[0].y);
    for (let k = 1; k < c.length; k++) ctx.lineTo(c[k].x, c[k].y);
    ctx.closePath();
    ctx.fill('nonzero');
    return;
  }

  for (let i = 0; i < m - 1; i++) {
    const c0 = cornersOf(samples[i].x, samples[i].y, halfLengths[i], halfThicks[i]);
    const c1 = cornersOf(samples[i + 1].x, samples[i + 1].y, halfLengths[i + 1], halfThicks[i + 1]);
    const hull = convexHullClockwise(c0.concat(c1));
    if (hull.length < 3) continue;
    ctx.moveTo(hull[0].x, hull[0].y);
    for (let k = 1; k < hull.length; k++) ctx.lineTo(hull[k].x, hull[k].y);
    ctx.closePath();
  }
  ctx.fill('nonzero');
}

function drawFountainStroke(ctx, stroke, liveOpts = null) {
  // Samsung Notes flat chisel-nib calligraphy fountain pen (납짝펜 · fixed -45° edge)
  const pts = liveOpts?.pointsOverride || stroke.points;
  const { points: prep } = prepareStylusPoints(pts, !!stroke.pressureEnabled, liveOpts?.pressureHint || null);
  const rawSize = (Number.isFinite(stroke.size) && stroke.size > 0) ? stroke.size : 2.2;
  const nibSpan = 1.35 + rawSize * 2.15;
  const { samples } = sampleRawSpline(prep, 0.65);

  if (samples.length < 2) {
    const p0 = prep[0];
    const pm = stroke.pressureEnabled ? (0.86 + Math.pow(p0.p, 0.76) * 0.24) : 1.0;
    const hL = 0.5 * nibSpan * pm;
    const hT = Math.max(0.36, hL * 0.125);
    fillChiselUnion(ctx, [p0], [hL], [hT], -Math.PI / 4);
    ctx.restore();
    return;
  }

  const halfLengths = new Array(samples.length);
  const halfThicks = new Array(samples.length);
  let curP = samples[0].p;
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    curP = curP * 0.80 + s.p * 0.20;
    const pressMul = stroke.pressureEnabled ? (0.84 + Math.pow(curP, 0.76) * 0.30) : 1.0;
    const hL = 0.5 * nibSpan * pressMul;
    halfLengths[i] = hL;
    halfThicks[i] = Math.max(0.36, hL * 0.125);
  }

  fillChiselUnion(ctx, samples, halfLengths, halfThicks, -Math.PI / 4);
  ctx.restore();
}

function drawBrushStroke(ctx, stroke, liveOpts = null) {
  const pts = liveOpts?.pointsOverride || stroke.points;
  const { points: prep } = prepareStylusPoints(pts, !!stroke.pressureEnabled, liveOpts?.pressureHint || null);
  const rawSize = (Number.isFinite(stroke.size) && stroke.size > 0) ? stroke.size : 2.4;
  const baseW = 0.45 + rawSize * 1.15;
  const { samples, totalLen } = sampleRawSpline(prep, 0.65);

  if (samples.length < 2 || totalLen < 0.7) {
    const p0 = prep[0];
    const pr = stroke.pressureEnabled ? (0.5 + Math.pow(p0.p, 0.74) * 0.85) : 1.0;
    const r = Math.max(0.3, baseW * 0.46 * pr);
    ctx.beginPath();
    ctx.arc(p0.x, p0.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  const tailFlick = liveOpts?.isTail ? 0 : computeTailFlick(prep);
  const exitLen = (!liveOpts?.isTail && totalLen > 6)
    ? Math.min(totalLen * 0.26, Math.max(3.5, baseW * (1.8 + tailFlick * 1.4)))
    : 0;
  const radii = new Array(samples.length);
  let curP = samples[0].p;
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    curP = curP * 0.74 + s.p * 0.26;
    const pressFactor = stroke.pressureEnabled ? (0.42 + Math.pow(curP, 0.74) * 0.98) : 1.0;
    let exitTaper = 1;
    const distFromEnd = totalLen - s.s;
    if (exitLen > 0 && distFromEnd < exitLen) {
      exitTaper = 0.18 + 0.82 * Math.pow(Math.max(0, distFromEnd / exitLen), 0.72);
    }
    radii[i] = Math.max(0.14, 0.5 * baseW * pressFactor * exitTaper);
  }
  for (let pass = 0; pass < 2; pass++) {
    const prev = radii.slice();
    for (let i = 1; i < radii.length - 1; i++) {
      radii[i] = prev[i - 1] * 0.25 + prev[i] * 0.5 + prev[i + 1] * 0.25;
    }
  }
  fillCapsuleUnion(ctx, samples, radii);
  ctx.restore();
}

function drawBallpointStroke(ctx, stroke, liveOpts = null) {
  const pts = liveOpts?.pointsOverride || stroke.points;
  const { points: prep } = prepareStylusPoints(pts, !!stroke.pressureEnabled, liveOpts?.pressureHint || null);
  const rawSize = (Number.isFinite(stroke.size) && stroke.size > 0) ? stroke.size : 1.6;
  const baseW = 0.28 + rawSize * 0.82;
  const { samples, totalLen } = sampleRawSpline(prep, 0.80);

  if (samples.length < 2 || totalLen < 0.7) {
    const p0 = prep[0];
    const pr = stroke.pressureEnabled ? (0.92 + p0.p * 0.14) : 1.0;
    const r = Math.max(0.28, baseW * 0.48 * pr);
    ctx.beginPath();
    ctx.arc(p0.x, p0.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  const exitLen = (!liveOpts?.isTail && totalLen > 8) ? Math.min(1.8, totalLen * 0.12) : 0;

  const radii = new Array(samples.length);
  let curP = samples[0].p;
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    curP = curP * 0.85 + s.p * 0.15;
    const pressFactor = stroke.pressureEnabled ? (0.92 + curP * 0.14) : 1.0;

    let exitTaper = 1;
    const distFromEnd = totalLen - s.s;
    if (exitLen > 0 && distFromEnd < exitLen) {
      exitTaper = 0.55 + 0.45 * (Math.max(0, distFromEnd) / exitLen);
    }

    radii[i] = Math.max(0.14, 0.5 * baseW * pressFactor * exitTaper);
  }

  fillCapsuleUnion(ctx, samples, radii);
  ctx.restore();
}

export function drawStroke(ctx, stroke, liveOpts = null) {
  const pts = liveOpts?.pointsOverride || stroke.points;
  if (!pts || pts.length === 0) return;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.strokeStyle = stroke.color;
  ctx.fillStyle = stroke.color;

  if (stroke.tool === 'highlighter') {
    ctx.globalAlpha = stroke.opacity ?? 0.42;
    ctx.lineCap = 'butt';
    ctx.lineWidth = stroke.size;
    ctx.beginPath();
    if (pts.length === 1) {
      ctx.arc(pts[0].x, pts[0].y, stroke.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  ctx.lineCap = 'round';
  const penType = stroke.penType || 'ballpoint';
  ctx.globalAlpha = 1;

  if (penType === 'pencil' && !stroke.sharp) {
    drawPencilStroke(ctx, stroke, liveOpts);
    return;
  }

  // Crisp straight segments for snapped geometric shapes (rect, triangle, line, ellipse)
  if (stroke.sharp) {
    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0].x, pts[0].y, Math.max(0.35, stroke.size / 2), 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.lineJoin = 'miter';
      ctx.miterLimit = 6;
      ctx.lineCap = 'round';
      ctx.lineWidth = stroke.size;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (penType === 'fountain') {
    drawFountainStroke(ctx, stroke, liveOpts);
    return;
  }

  if (penType === 'brush') {
    drawBrushStroke(ctx, stroke, liveOpts);
    return;
  }

  drawBallpointStroke(ctx, stroke, liveOpts);
}

const strokeBBoxCache = new WeakMap();

export function invalidateStrokeBBox(stroke) {
  if (stroke && typeof stroke === 'object') strokeBBoxCache.delete(stroke);
}

function strokeBBoxPad(stroke, hasTilt = false) {
  const size = (Number.isFinite(stroke.size) && stroke.size > 0) ? stroke.size : 2.0;
  if (stroke.tool === 'highlighter') return size * 0.6 + 6;
  if (stroke.penType === 'fountain') return Math.max(10, (1.35 + size * 2.15) * 0.95 + 8);
  if (stroke.penType === 'pencil') {
    const lead = LEAD_PROFILES[stroke.pencilLead] || LEAD_PROFILES.HB;
    const base = (0.45 + size * 0.92) * lead.widthScale * (lead.wBase + lead.wPress);
    const tiltMul = hasTilt ? (1 + lead.tiltSpread) : 1.1;
    return Math.max(8, base * tiltMul * 0.68 + 6);
  }
  return Math.max(6, size * 2.2 + 6);
}

export function getStrokeBBox(stroke) {
  if (!stroke || !stroke.points || stroke.points.length === 0) return null;
  const pts = stroke.points;
  const len = pts.length;
  const p0 = pts[0];
  const pN = pts[len - 1];
  const cached = strokeBBoxCache.get(stroke);
  if (cached
    && cached.len === len
    && cached.size === stroke.size
    && cached.tool === stroke.tool
    && cached.penType === stroke.penType
    && cached.pencilLead === stroke.pencilLead
    && cached.x0 === p0.x && cached.y0 === p0.y
    && cached.xN === pN.x && cached.yN === pN.y) {
    return cached.bbox;
  }
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let hasTilt = false;
  for (let i = 0; i < len; i++) {
    const p = pts[i];
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
    if (!hasTilt && stroke.penType === 'pencil' && Math.hypot(p.tx || 0, p.ty || 0) > 60) {
      hasTilt = true;
    }
  }
  const pad = strokeBBoxPad(stroke, hasTilt);
  const bbox = {
    x: minX - pad,
    y: minY - pad,
    w: (maxX - minX) + pad * 2,
    h: (maxY - minY) + pad * 2,
    minX: minX - pad,
    minY: minY - pad,
    maxX: maxX + pad,
    maxY: maxY + pad,
  };
  strokeBBoxCache.set(stroke, {
    len,
    size: stroke.size,
    tool: stroke.tool,
    penType: stroke.penType,
    pencilLead: stroke.pencilLead,
    x0: p0.x,
    y0: p0.y,
    xN: pN.x,
    yN: pN.y,
    bbox,
  });
  return bbox;
}

export function unionBBoxes(a, b) {
  if (!a) return b ? { ...b } : null;
  if (!b) return { ...a };
  const minX = Math.min(a.minX, b.minX);
  const minY = Math.min(a.minY, b.minY);
  const maxX = Math.max(a.maxX, b.maxX);
  const maxY = Math.max(a.maxY, b.maxY);
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY, minX, minY, maxX, maxY };
}

function bboxesOverlap(a, b) {
  if (!a || !b) return false;
  return a.minX <= b.maxX && a.maxX >= b.minX && a.minY <= b.maxY && a.maxY >= b.minY;
}

function expandLiveDirty(liveState, stroke, startIdx) {
  const pts = stroke.points;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let hasTilt = false;
  for (let i = Math.max(0, startIdx); i < pts.length; i++) {
    const p = pts[i];
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
    if (!hasTilt && stroke.penType === 'pencil' && Math.hypot(p.tx || 0, p.ty || 0) > 60) {
      hasTilt = true;
    }
  }
  if (!isFinite(minX)) return;
  const pad = strokeBBoxPad(stroke, hasTilt) + 4;
  const add = {
    x: minX - pad,
    y: minY - pad,
    w: (maxX - minX) + pad * 2,
    h: (maxY - minY) + pad * 2,
    minX: minX - pad,
    minY: minY - pad,
    maxX: maxX + pad,
    maxY: maxY + pad,
  };
  liveState.dirtyBBox = unionBBoxes(liveState.dirtyBBox, add);
}

export function clearCanvasRegion(ctx, region) {
  if (!region) {
    ctx.clearRect(0, 0, PAGE_W, PAGE_H);
    return;
  }
  const rx = Math.max(0, Math.floor(region.minX - 2));
  const ry = Math.max(0, Math.floor(region.minY - 2));
  const r2x = Math.min(PAGE_W, Math.ceil(region.maxX + 2));
  const r2y = Math.min(PAGE_H, Math.ceil(region.maxY + 2));
  if (r2x > rx && r2y > ry) {
    ctx.clearRect(rx, ry, r2x - rx, r2y - ry);
  }
}

export function createLiveStrokeState(stroke) {
  const ls = {
    renderedIdx: 0,
    dirtyBBox: null,
    hasLowPenP: false,
    maxNonHalf: 0,
    hasFirstPaint: false,
    isRealIpadPen: false,
    seed: strokeSeedFromPts(stroke.points || []),
  };
  const pts = stroke.points || [];
  for (let i = 0; i < pts.length; i++) {
    const rp = pts[i].p;
    if (typeof rp === 'number' && rp > 0) {
      if (rp < 0.38) ls.hasLowPenP = true;
      if (Math.abs(rp - 0.5) > 0.002 && rp > ls.maxNonHalf) ls.maxNonHalf = rp;
    }
  }
  ls.isRealIpadPen = ls.hasLowPenP && ls.maxNonHalf < 0.44;
  return ls;
}

export function drawLiveStrokeStep(ctx, stroke, liveState) {
  const pts = stroke.points;
  if (!pts || pts.length === 0) return;

  // Update pressure regime hint across newly appended points only
  const prevIsReal = liveState.isRealIpadPen;
  for (let i = liveState.renderedIdx; i < pts.length; i++) {
    const rp = pts[i].p;
    if (typeof rp === 'number' && rp > 0) {
      if (rp < 0.38) liveState.hasLowPenP = true;
      if (Math.abs(rp - 0.5) > 0.002 && rp > liveState.maxNonHalf) liveState.maxNonHalf = rp;
    }
  }
  liveState.isRealIpadPen = liveState.hasLowPenP && liveState.maxNonHalf < 0.44;

  const isHl = stroke.tool === 'highlighter';
  const isPencil = stroke.penType === 'pencil' && !stroke.sharp;
  const prevDirty = liveState.dirtyBBox;
  expandLiveDirty(liveState, stroke, Math.max(0, liveState.renderedIdx - 1));

  if (isHl) {
    // Semi-transparent highlighter: clear ONLY tight dirty bbox and repaint single polyline
    clearCanvasRegion(ctx, unionBBoxes(prevDirty, liveState.dirtyBBox));
    drawStroke(ctx, stroke);
    liveState.renderedIdx = pts.length;
    liveState.hasFirstPaint = true;
    return;
  }

  if (!liveState.hasFirstPaint || (liveState.isRealIpadPen !== prevIsReal)) {
    if (liveState.hasFirstPaint) {
      clearCanvasRegion(ctx, unionBBoxes(prevDirty, liveState.dirtyBBox));
    }
    drawStroke(ctx, stroke, {
      seedOverride: liveState.seed,
      pressureHint: { hasLowPenP: liveState.hasLowPenP, maxNonHalf: liveState.maxNonHalf },
    });
    liveState.renderedIdx = pts.length;
    liveState.hasFirstPaint = true;
    return;
  }

  if (pts.length <= liveState.renderedIdx) return;

  if (isPencil) {
    const tailStart = Math.max(0, liveState.renderedIdx - 2);
    const tailPts = pts.slice(tailStart);
    drawStroke(ctx, stroke, {
      pointsOverride: tailPts,
      isTail: true,
      seedOverride: liveState.seed,
      pressureHint: { hasLowPenP: liveState.hasLowPenP, maxNonHalf: liveState.maxNonHalf },
    });
    liveState.renderedIdx = pts.length;
    return;
  }

  // Opaque vector pens (fountain chisel, ballpoint, brush): ZERO clearRect, O(1) overlapping tail
  const tailStart = Math.max(0, liveState.renderedIdx - 4);
  const tailPts = pts.slice(tailStart);
  drawStroke(ctx, stroke, {
    pointsOverride: tailPts,
    isTail: true,
    pressureHint: { hasLowPenP: liveState.hasLowPenP, maxNonHalf: liveState.maxNonHalf },
  });
  liveState.renderedIdx = pts.length;
}

export function redrawCanvasRegion(canvas, strokes, layerKind, region, highlightIds = null) {
  const ctx = setupCanvas(canvas);
  const wantHl = layerKind === 'highlighter';
  if (!region) {
    ctx.clearRect(0, 0, PAGE_W, PAGE_H);
    for (const s of strokes) {
      if ((s.tool === 'highlighter') !== wantHl) continue;
      drawStroke(ctx, s);
      if (highlightIds && highlightIds.has(s.id)) drawHighlightHalo(ctx, s);
    }
    return;
  }
  const rx = Math.max(0, Math.floor(region.minX - 2));
  const ry = Math.max(0, Math.floor(region.minY - 2));
  const r2x = Math.min(PAGE_W, Math.ceil(region.maxX + 2));
  const r2y = Math.min(PAGE_H, Math.ceil(region.maxY + 2));
  const rw = r2x - rx;
  const rh = r2y - ry;
  if (rw <= 0 || rh <= 0) return;

  const clipBox = { x: rx, y: ry, w: rw, h: rh, minX: rx, minY: ry, maxX: r2x, maxY: r2y };
  ctx.save();
  ctx.beginPath();
  ctx.rect(rx, ry, rw, rh);
  ctx.clip();
  ctx.clearRect(rx, ry, rw, rh);
  for (const s of strokes) {
    if ((s.tool === 'highlighter') !== wantHl) continue;
    const sb = getStrokeBBox(s);
    if (!sb || !bboxesOverlap(sb, clipBox)) continue;
    drawStroke(ctx, s);
    if (highlightIds && highlightIds.has(s.id)) drawHighlightHalo(ctx, s);
  }
  ctx.restore();
}

function drawHighlightHalo(ctx, s) {
  ctx.save();
  ctx.strokeStyle = 'rgba(30,100,232,0.35)';
  ctx.lineWidth = (s.size || 3) + 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (s.points.length > 0) {
    ctx.moveTo(s.points[0].x, s.points[0].y);
    for (let i = 1; i < s.points.length; i++) ctx.lineTo(s.points[i].x, s.points[i].y);
  }
  ctx.stroke();
  ctx.restore();
}

export function renderPageStrokes(hlCanvas, inkCanvas, strokes, highlightIds = null) {
  const hlCtx = setupCanvas(hlCanvas);
  const inkCtx = setupCanvas(inkCanvas);
  hlCtx.clearRect(0, 0, PAGE_W, PAGE_H);
  inkCtx.clearRect(0, 0, PAGE_W, PAGE_H);

  for (const s of strokes) {
    const targetCtx = s.tool === 'highlighter' ? hlCtx : inkCtx;
    drawStroke(targetCtx, s);
    if (highlightIds && highlightIds.has(s.id)) {
      drawHighlightHalo(targetCtx, s);
    }
  }
}

export function distToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
  const orient = (px, py, qx, qy, rx, ry) => (qx - px) * (ry - py) - (qy - py) * (rx - px);
  const onSeg = (px, py, qx, qy, rx, ry) => (
    rx >= Math.min(px, qx) - 1e-6 && rx <= Math.max(px, qx) + 1e-6
    && ry >= Math.min(py, qy) - 1e-6 && ry <= Math.max(py, qy) + 1e-6
  );
  const o1 = orient(ax, ay, bx, by, cx, cy);
  const o2 = orient(ax, ay, bx, by, dx, dy);
  const o3 = orient(cx, cy, dx, dy, ax, ay);
  const o4 = orient(cx, cy, dx, dy, bx, by);
  if (((o1 > 0 && o2 < 0) || (o1 < 0 && o2 > 0)) && ((o3 > 0 && o4 < 0) || (o3 < 0 && o4 > 0))) {
    return true;
  }
  if (Math.abs(o1) < 1e-6 && onSeg(ax, ay, bx, by, cx, cy)) return true;
  if (Math.abs(o2) < 1e-6 && onSeg(ax, ay, bx, by, dx, dy)) return true;
  if (Math.abs(o3) < 1e-6 && onSeg(cx, cy, dx, dy, ax, ay)) return true;
  if (Math.abs(o4) < 1e-6 && onSeg(cx, cy, dx, dy, bx, by)) return true;
  return false;
}

export function segToSegDist(ax, ay, bx, by, cx, cy, dx, dy) {
  if (segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy)) return 0;
  return Math.min(
    distToSegment(ax, ay, cx, cy, dx, dy),
    distToSegment(bx, by, cx, cy, dx, dy),
    distToSegment(cx, cy, ax, ay, bx, by),
    distToSegment(dx, dy, ax, ay, bx, by),
  );
}

export function capsuleBBox(ax, ay, bx, by, radius) {
  const pad = radius + 2;
  const minX = Math.min(ax, bx) - pad;
  const minY = Math.min(ay, by) - pad;
  const maxX = Math.max(ax, bx) + pad;
  const maxY = Math.max(ay, by) + pad;
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY, minX, minY, maxX, maxY };
}

export function strokeHitsCapsule(stroke, ax, ay, bx, by, radius) {
  const pts = stroke.points;
  if (!pts || pts.length === 0) return false;
  const effR = radius + (stroke.size || 2) * 0.45;
  const sb = getStrokeBBox(stroke);
  const cb = capsuleBBox(ax, ay, bx, by, effR);
  if (sb && !bboxesOverlap(sb, cb)) return false;
  if (pts.length === 1) {
    return distToSegment(pts[0].x, pts[0].y, ax, ay, bx, by) <= effR;
  }
  for (let i = 1; i < pts.length; i++) {
    if (segToSegDist(pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y, ax, ay, bx, by) <= effR) {
      return true;
    }
  }
  return false;
}

export function strokeHitsCircle(stroke, cx, cy, radius) {
  return strokeHitsCapsule(stroke, cx, cy, cx, cy, radius);
}

function lerpPoint(p0, p1, t) {
  return {
    x: p0.x + (p1.x - p0.x) * t,
    y: p0.y + (p1.y - p0.y) * t,
    p: (p0.p ?? 0.5) + ((p1.p ?? 0.5) - (p0.p ?? 0.5)) * t,
    tx: (p0.tx || 0) + ((p1.tx || 0) - (p0.tx || 0)) * t,
    ty: (p0.ty || 0) + ((p1.ty || 0) - (p0.ty || 0)) * t,
  };
}

function findSegmentCutParams(p0, p1, ax, ay, bx, by, effR) {
  const len = Math.hypot(p1.x - p0.x, p1.y - p0.y);
  const steps = Math.max(2, Math.min(24, Math.ceil(len / Math.max(2, effR * 0.35))));
  const hitIntervals = [];
  let inHit = false;
  let enterT = 0;

  const isHit = (t) => distToSegment(p0.x + (p1.x - p0.x) * t, p0.y + (p1.y - p0.y) * t, ax, ay, bx, by) <= effR;
  const refine = (tOut, tIn) => {
    let lo = tOut, hi = tIn;
    for (let k = 0; k < 6; k++) {
      const mid = (lo + hi) * 0.5;
      if (isHit(mid)) hi = mid;
      else lo = mid;
    }
    return lo;
  };

  let prevT = 0;
  let prevHit = isHit(0);
  if (prevHit) {
    inHit = true;
    enterT = 0;
  }
  for (let s = 1; s <= steps; s++) {
    const t = s / steps;
    const hit = isHit(t);
    if (!inHit && hit) {
      enterT = refine(prevT, t);
      inHit = true;
    } else if (inHit && !hit) {
      const exitT = refine(t, prevT);
      hitIntervals.push([enterT, exitT]);
      inHit = false;
    }
    prevT = t;
    prevHit = hit;
  }
  if (inHit) hitIntervals.push([enterT, 1]);
  return hitIntervals;
}

export function splitStrokeByCapsule(stroke, ax, ay, bx, by, radius, makeId) {
  if (!strokeHitsCapsule(stroke, ax, ay, bx, by, radius)) {
    return { changed: false, pieces: [stroke] };
  }
  const pts = stroke.points;
  const effR = radius + (stroke.size || 2) * 0.28;
  if (pts.length === 1) {
    return { changed: true, pieces: [] };
  }

  const pieces = [];
  let current = [];
  const flushCurrent = () => {
    if (current.length >= 2) {
      pieces.push({ ...stroke, id: makeId(), points: current });
    }
    current = [];
  };

  let changed = false;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const intervals = findSegmentCutParams(p0, p1, ax, ay, bx, by, effR);
    if (intervals.length === 0) {
      if (current.length === 0) current.push(p0);
      current.push(p1);
      continue;
    }
    changed = true;
    let cursor = 0;
    for (const [e0, e1] of intervals) {
      if (e0 > cursor + 0.005) {
        if (current.length === 0) current.push(cursor === 0 ? p0 : lerpPoint(p0, p1, cursor));
        current.push(lerpPoint(p0, p1, e0));
        flushCurrent();
      } else {
        flushCurrent();
      }
      cursor = e1;
    }
    if (cursor < 0.995) {
      current.push(lerpPoint(p0, p1, cursor));
      current.push(p1);
    }
  }
  flushCurrent();
  return { changed, pieces: changed ? pieces : [stroke] };
}

export function splitStrokeByCircle(stroke, cx, cy, radius, makeId) {
  return splitStrokeByCapsule(stroke, cx, cy, cx, cy, radius, makeId);
}

export function punchEraserCapsule(ctx, ax, ay, bx, by, radius) {
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#000';
  ctx.fillStyle = '#000';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = radius * 2;
  if (Math.hypot(bx - ax, by - ay) < 0.25) {
    ctx.beginPath();
    ctx.arc(ax, ay, radius, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
  }
  ctx.restore();
}

export function pointInPolygon(pt, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y;
    const xj = poly[j].x, yj = poly[j].y;
    const intersect = ((yi > pt.y) !== (yj > pt.y))
      && (pt.x < ((xj - xi) * (pt.y - yi)) / (yj - yi + 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

export function getStrokesBounds(strokes) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const s of strokes) {
    const pad = (s.size || 3) / 2 + 4;
    for (const p of s.points) {
      if (p.x - pad < minX) minX = p.x - pad;
      if (p.y - pad < minY) minY = p.y - pad;
      if (p.x + pad > maxX) maxX = p.x + pad;
      if (p.y + pad > maxY) maxY = p.y + pad;
    }
  }
  if (!isFinite(minX)) return null;
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}

export function renderNoteThumbnail(canvas, page, w = 220, h = 280) {
  const ctx = setupCanvas(canvas, w, h);
  ctx.clearRect(0, 0, w, h);
  const scale = Math.min(w / PAGE_W, h / PAGE_H);
  const ox = (w - PAGE_W * scale) / 2;
  const oy = (h - PAGE_H * scale) / 2;

  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);

  drawTemplate(ctx, page.template, page.background, null, PAGE_W, PAGE_H);

  // Draw highlighters beneath text preview
  for (const s of page.strokes || []) {
    if (s.tool === 'highlighter') drawStroke(ctx, s);
  }

  // Draw lightweight text preview lines
  const tmp = document.createElement('div');
  tmp.innerHTML = page.html || '';
  const rawLines = (tmp.innerText || tmp.textContent || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 14);
  ctx.fillStyle = isDarkBg(page.background) ? 'rgba(241,244,249,0.75)' : 'rgba(31,36,45,0.72)';
  ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, sans-serif';
  rawLines.forEach((line, idx) => {
    ctx.font = idx === 0
      ? 'bold 28px -apple-system, BlinkMacSystemFont, sans-serif'
      : '20px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(line.slice(0, 28), 62, 92 + idx * 44);
  });

  // Draw ink strokes above text preview
  for (const s of page.strokes || []) {
    if (s.tool !== 'highlighter') drawStroke(ctx, s);
  }

  ctx.restore();
}
