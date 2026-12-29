/** Lightweight straight-line snapping and shape recognition (line, rectangle, ellipse, triangle). */

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function bounds(pts) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of pts) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  return { minX, minY, maxX, maxY, w: maxX - minX, h: maxY - minY, cx: (minX + maxX) / 2, cy: (minY + maxY) / 2 };
}

function pathLength(pts) {
  let total = 0;
  for (let i = 1; i < pts.length; i++) total += dist(pts[i - 1], pts[i]);
  return total;
}

function pointToLineDist(p, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return dist(p, a);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

export function straightenLine(points) {
  if (!points || points.length < 2) return points;
  const start = points[0];
  const end = { ...points[points.length - 1] };
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const angle = Math.abs(Math.atan2(dy, dx) * (180 / Math.PI));
  if (angle < 7 || angle > 173) {
    end.y = start.y;
  } else if (Math.abs(angle - 90) < 7) {
    end.x = start.x;
  }
  return [
    { x: start.x, y: start.y, p: 0.5 },
    { x: end.x, y: end.y, p: 0.5 },
  ];
}

function median(values) {
  if (!values.length) return 0.5;
  const sorted = values.slice().sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function vecAngleDeg(ax, ay, bx, by) {
  const la = Math.hypot(ax, ay);
  const lb = Math.hypot(bx, by);
  if (la < 1e-4 || lb < 1e-4) return 0;
  const cos = Math.max(-1, Math.min(1, (ax * bx + ay * by) / (la * lb)));
  return Math.acos(cos) * (180 / Math.PI);
}

/**
 * Remove unwanted sharp geometric micro-hooks at stroke start/end caused by glass slip.
 * Intentionally conservative (no pressure-based cutting) so real Apple Pencil strokes,
 * Korean curves, light handwriting, and tiny dots/periods are never truncated.
 */
export function dehookStrokePoints(points) {
  if (!points || points.length < 5) return points;
  const totalLen = pathLength(points);
  if (totalLen < 16) return points; // Protect dots, periods, and short strokes

  let pts = points.slice();
  const buildArc = (arr) => {
    const arc = [0];
    for (let i = 1; i < arr.length; i++) arc.push(arc[i - 1] + dist(arr[i - 1], arr[i]));
    return arc;
  };

  // --- 1) Start Dehook (pure geometry, sharp turn > 48°, <= 10px, <= 20% of stroke) ---
  {
    const arc = buildArc(pts);
    const maxLen = Math.min(10, totalLen * 0.20);
    const maxIdx = Math.min(6, pts.length - 4);
    let cutStart = 0;

    for (let k = maxIdx; k >= 1; k--) {
      if (arc[k] > maxLen) continue;
      let refIdx = k + 1;
      while (refIdx < pts.length - 1 && arc[refIdx] - arc[k] < 10) refIdx++;
      const preX = pts[k].x - pts[0].x;
      const preY = pts[k].y - pts[0].y;
      const chordLen = Math.hypot(preX, preY);
      const bodyX = pts[refIdx].x - pts[k].x;
      const bodyY = pts[refIdx].y - pts[k].y;
      const angle = vecAngleDeg(preX, preY, bodyX, bodyY);

      if (chordLen >= 1.2 && angle > 48) {
        cutStart = k;
        break;
      }
    }
    if (cutStart > 0 && pts.length - cutStart >= 3) {
      pts = pts.slice(cutStart);
    }
  }

  // --- 2) End Dehook (pure geometry, sharp turn > 48°, <= 10px, <= 20% of remaining) ---
  if (pts.length >= 5) {
    const arc = buildArc(pts);
    const remLen = arc[arc.length - 1];
    const maxLen = Math.min(10, remLen * 0.20);
    const n = pts.length;
    const minIdx = Math.max(3, n - 7);
    let cutEnd = n - 1;

    for (let m = minIdx; m <= n - 2; m++) {
      const tailArc = remLen - arc[m];
      if (tailArc > maxLen) continue;
      let refIdx = m - 1;
      while (refIdx > 0 && arc[m] - arc[refIdx] < 10) refIdx--;
      const bodyX = pts[m].x - pts[refIdx].x;
      const bodyY = pts[m].y - pts[refIdx].y;
      const tailX = pts[n - 1].x - pts[m].x;
      const tailY = pts[n - 1].y - pts[m].y;
      const chordLen = Math.hypot(tailX, tailY);
      const angle = vecAngleDeg(bodyX, bodyY, tailX, tailY);

      if (chordLen >= 1.2 && angle > 48) {
        cutEnd = m;
        break;
      }
    }
    if (cutEnd < n - 1 && cutEnd + 1 >= 3) {
      pts = pts.slice(0, cutEnd + 1);
    }
  }

  return pts;
}

function makeEllipse(cx, cy, rx, ry, segments = 48) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry, p: 0.5 });
  }
  return pts;
}

function makeRect(b) {
  return [
    { x: b.minX, y: b.minY, p: 0.5 },
    { x: b.maxX, y: b.minY, p: 0.5 },
    { x: b.maxX, y: b.maxY, p: 0.5 },
    { x: b.minX, y: b.maxY, p: 0.5 },
    { x: b.minX, y: b.minY, p: 0.5 },
  ];
}

function extractClosedLoop(clean, totalLen) {
  const b0 = bounds(clean);
  const diag0 = Math.hypot(b0.w, b0.h);
  const arc = [0];
  for (let i = 1; i < clean.length; i++) {
    arc.push(arc[i - 1] + dist(clean[i - 1], clean[i]));
  }

  // Net signed angular sweep around bbox center
  let sweep = 0;
  let prevA = Math.atan2(clean[0].y - b0.cy, clean[0].x - b0.cx);
  for (let i = 1; i < clean.length; i++) {
    const a = Math.atan2(clean[i].y - b0.cy, clean[i].x - b0.cx);
    let da = a - prevA;
    while (da > Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    sweep += da;
    prevA = a;
  }
  const absSweep = Math.abs(sweep);

  const rawEndGap = dist(clean[0], clean[clean.length - 1]);
  let minGap = rawEndGap;
  let bestI = 0;
  let bestJ = clean.length - 1;
  for (let i = 0; i < clean.length; i++) {
    if (arc[i] > totalLen * 0.28) break;
    for (let j = clean.length - 1; j > i; j--) {
      if (arc[j] < totalLen * 0.68) break;
      if (arc[j] - arc[i] < totalLen * 0.50) continue;
      const d = dist(clean[i], clean[j]);
      if (d < minGap) {
        minGap = d;
        bestI = i;
        bestJ = j;
      }
    }
  }

  const closedByBest = minGap <= Math.max(46, diag0 * 0.44) && absSweep >= Math.PI * 1.35;
  const closedByEnd = rawEndGap <= Math.max(54, diag0 * 0.46) && absSweep >= Math.PI * 1.42;
  if (!closedByBest && !closedByEnd) return null;

  let loop = clean;
  if (minGap < rawEndGap * 0.72 && (bestJ - bestI) >= 5) {
    loop = clean.slice(bestI, bestJ + 1);
  }
  const b = bounds(loop);
  const diag = Math.hypot(b.w, b.h);
  if (b.w < 20 || b.h < 20 || diag < 32) return null;
  return { loop, b, diag };
}

function resampleClosedRing(loop, N = 72) {
  const closed = loop.slice();
  if (dist(closed[0], closed[closed.length - 1]) > 0.5) {
    closed.push({ x: closed[0].x, y: closed[0].y, p: 0.5 });
  }
  const arc = [0];
  for (let i = 1; i < closed.length; i++) {
    arc.push(arc[i - 1] + dist(closed[i - 1], closed[i]));
  }
  const perim = arc[arc.length - 1];
  if (perim < 1) return [];

  const ring = [];
  let seg = 0;
  for (let k = 0; k < N; k++) {
    const target = (k / N) * perim;
    while (seg < arc.length - 2 && arc[seg + 1] < target) seg++;
    const segLen = Math.max(1e-6, arc[seg + 1] - arc[seg]);
    const t = Math.max(0, Math.min(1, (target - arc[seg]) / segLen));
    ring.push({
      x: closed[seg].x + (closed[seg + 1].x - closed[seg].x) * t,
      y: closed[seg].y + (closed[seg + 1].y - closed[seg].y) * t,
      p: 0.5,
    });
  }
  return ring;
}

function localBendDeg(ring, idx, step = 4) {
  const N = ring.length;
  const prev = ring[(idx - step + N) % N];
  const cur = ring[idx];
  const next = ring[(idx + step) % N];
  return vecAngleDeg(cur.x - prev.x, cur.y - prev.y, next.x - cur.x, next.y - cur.y);
}

function countSharpPeaks(ring, thresholdDeg = 52, minSep = 11) {
  const N = ring.length;
  const bends = new Array(N);
  for (let i = 0; i < N; i++) bends[i] = localBendDeg(ring, i, 4);
  const cands = [];
  for (let i = 0; i < N; i++) {
    const v = bends[i];
    if (v <= thresholdDeg) continue;
    if (v >= bends[(i - 1 + N) % N] && v >= bends[(i + 1) % N]) {
      cands.push({ i, v });
    }
  }
  cands.sort((a, b) => b.v - a.v);
  const chosen = [];
  for (const c of cands) {
    const ok = chosen.every((k) => {
      const d = Math.abs(c.i - k);
      return Math.min(d, N - d) >= minSep;
    });
    if (ok) chosen.push(c.i);
  }
  return chosen.length;
}

function cyclicGap(a, b, N) {
  const d = Math.abs(a - b);
  return Math.min(d, N - d);
}

function snapHorizontalEdge(a, b) {
  const ang = Math.abs(Math.atan2(b.y - a.y, b.x - a.x) * (180 / Math.PI));
  if (ang < 6.5 || Math.abs(180 - ang) < 6.5) {
    const avgY = (a.y + b.y) * 0.5;
    a.y = avgY;
    b.y = avgY;
  }
}

function fitTriangle(ring, b, diag) {
  const N = ring.length;
  let mx = 0;
  let my = 0;
  for (const p of ring) { mx += p.x; my += p.y; }
  mx /= N;
  my /= N;

  let i0 = 0;
  let maxR = -1;
  for (let i = 0; i < N; i++) {
    const r = Math.hypot(ring[i].x - mx, ring[i].y - my);
    if (r > maxR) { maxR = r; i0 = i; }
  }

  let bestArea2 = -1;
  let i1 = 0;
  let i2 = 0;
  const p0 = ring[i0];
  for (let a = 1; a < N - 1; a++) {
    const ca = (i0 + a) % N;
    if (cyclicGap(i0, ca, N) < 10) continue;
    const pa = ring[ca];
    const ax = pa.x - p0.x;
    const ay = pa.y - p0.y;
    for (let c = a + 1; c < N; c++) {
      const cc = (i0 + c) % N;
      if (cyclicGap(ca, cc, N) < 10 || cyclicGap(i0, cc, N) < 10) continue;
      const pc = ring[cc];
      const area2 = Math.abs(ax * (pc.y - p0.y) - ay * (pc.x - p0.x));
      if (area2 > bestArea2) {
        bestArea2 = area2;
        i1 = ca;
        i2 = cc;
      }
    }
  }
  if (bestArea2 <= 0) return { valid: false, avgTriErr: Infinity };

  // Refine each vertex to nearby sharpest corner bend
  const refineIdx = (idx) => {
    let bestI = idx;
    let bestBend = localBendDeg(ring, idx, 4);
    for (let off = -5; off <= 5; off++) {
      const ci = (idx + off + N) % N;
      const bend = localBendDeg(ring, ci, 4);
      if (bend > bestBend) {
        bestBend = bend;
        bestI = ci;
      }
    }
    return bestBend > 42 ? bestI : idx;
  };
  i0 = refineIdx(i0);
  i1 = refineIdx(i1);
  i2 = refineIdx(i2);

  const v0 = { x: ring[i0].x, y: ring[i0].y, p: 0.5 };
  const v1 = { x: ring[i1].x, y: ring[i1].y, p: 0.5 };
  const v2 = { x: ring[i2].x, y: ring[i2].y, p: 0.5 };

  const s01 = dist(v0, v1);
  const s12 = dist(v1, v2);
  const s20 = dist(v2, v0);
  if (s01 < diag * 0.24 || s12 < diag * 0.24 || s20 < diag * 0.24) {
    return { valid: false, avgTriErr: Infinity };
  }

  const ang0 = vecAngleDeg(v1.x - v0.x, v1.y - v0.y, v2.x - v0.x, v2.y - v0.y);
  const ang1 = vecAngleDeg(v0.x - v1.x, v0.y - v1.y, v2.x - v1.x, v2.y - v1.y);
  const ang2 = vecAngleDeg(v0.x - v2.x, v0.y - v2.y, v1.x - v2.x, v1.y - v2.y);
  if (ang0 < 18 || ang0 > 138 || ang1 < 18 || ang1 > 138 || ang2 < 18 || ang2 > 138) {
    return { valid: false, avgTriErr: Infinity };
  }

  const area = Math.abs((v1.x - v0.x) * (v2.y - v0.y) - (v1.y - v0.y) * (v2.x - v0.x)) * 0.5;
  if (area < b.w * b.h * 0.16) {
    return { valid: false, avgTriErr: Infinity };
  }

  let errSum = 0;
  for (const p of ring) {
    errSum += Math.min(
      pointToLineDist(p, v0, v1),
      pointToLineDist(p, v1, v2),
      pointToLineDist(p, v2, v0)
    );
  }
  const avgTriErr = (errSum / N) / diag;

  snapHorizontalEdge(v0, v1);
  snapHorizontalEdge(v1, v2);
  snapHorizontalEdge(v2, v0);

  return {
    valid: true,
    avgTriErr,
    points: [v0, v1, v2, { x: v0.x, y: v0.y, p: 0.5 }],
  };
}

function fitCircleEllipseAndRect(ring, b, diag) {
  const N = ring.length;
  let mx = 0;
  let my = 0;
  for (const p of ring) { mx += p.x; my += p.y; }
  mx /= N;
  my /= N;

  let rSum = 0;
  for (const p of ring) rSum += Math.hypot(p.x - mx, p.y - my);
  const rMean = rSum / N;

  let cErrSum = 0;
  for (const p of ring) cErrSum += Math.abs(Math.hypot(p.x - mx, p.y - my) - rMean);
  const circleDiagErr = (cErrSum / N) / diag;

  const rx = b.w / 2;
  const ry = b.h / 2;
  let eErrSum = 0;
  let rRectSum = 0;
  for (const p of ring) {
    const ang = Math.atan2((p.y - b.cy) / Math.max(1e-4, ry), (p.x - b.cx) / Math.max(1e-4, rx));
    const ex = b.cx + Math.cos(ang) * rx;
    const ey = b.cy + Math.sin(ang) * ry;
    eErrSum += Math.hypot(p.x - ex, p.y - ey);
    rRectSum += Math.min(
      Math.abs(p.x - b.minX),
      Math.abs(p.x - b.maxX),
      Math.abs(p.y - b.minY),
      Math.abs(p.y - b.maxY)
    );
  }
  const ellipseDiagErr = (eErrSum / N) / diag;
  const bestRoundErr = Math.min(circleDiagErr, ellipseDiagErr);
  const avgRectErr = (rRectSum / N) / diag;
  const sharpPeaks = countSharpPeaks(ring, 52, 11);

  return { mx, my, rMean, rx, ry, circleDiagErr, ellipseDiagErr, bestRoundErr, avgRectErr, sharpPeaks };
}

export function recognizeNeatShape(points) {
  if (!points || points.length < 5) return null;
  const clean = dehookStrokePoints(points);
  if (!clean || clean.length < 5) return null;
  const totalLen = pathLength(clean);
  if (totalLen < 26) return null;

  const first = clean[0];
  const last = clean[clean.length - 1];
  const endGap = dist(first, last);

  // 1) Straight line check
  let maxLineDev = 0;
  for (const p of clean) {
    const d = pointToLineDist(p, first, last);
    if (d > maxLineDev) maxLineDev = d;
  }
  if (endGap > totalLen * 0.74 && maxLineDev < Math.max(11, totalLen * 0.075)) {
    return { kind: 'line', points: straightenLine(clean) };
  }

  // 2) Minimum size guard to protect Korean/English handwriting (ㅇ, ㅁ, ㅅ, etc.)
  const rawB = bounds(clean);
  const rawDiag = Math.hypot(rawB.w, rawB.h);
  if (rawB.w < 20 || rawB.h < 20 || rawDiag < 32) return null;

  // 3) Closed loop extraction with overshoot tail trimming
  const extracted = extractClosedLoop(clean, totalLen);
  if (!extracted) return null;
  const { loop, b, diag } = extracted;

  // 4) Uniform 72-point ring resampling
  const ring = resampleClosedRing(loop, 72);
  if (ring.length < 24) return null;

  // 5) Fit Triangle, Circle/Ellipse, and Rectangle with unified diag-normalized error
  const tri = fitTriangle(ring, b, diag);
  const geo = fitCircleEllipseAndRect(ring, b, diag);

  // 6) Model selection
  if (
    tri.valid
    && tri.avgTriErr < 0.072
    && tri.avgTriErr < geo.avgRectErr * 0.94
    && (tri.avgTriErr < geo.bestRoundErr * 0.88 || (geo.sharpPeaks === 3 && tri.avgTriErr < geo.bestRoundErr * 1.08))
  ) {
    return { kind: 'triangle', points: tri.points };
  }

  if (
    geo.avgRectErr < 0.058
    && geo.avgRectErr <= geo.bestRoundErr * 0.92
    && (geo.sharpPeaks >= 3 || geo.avgRectErr < 0.042)
  ) {
    return { kind: 'rect', points: makeRect(b) };
  }

  if (geo.bestRoundErr < 0.082) {
    const ratio = b.w / b.h;
    if (ratio >= 0.74 && ratio <= 1.35) {
      return { kind: 'circle', points: makeEllipse(geo.mx, geo.my, geo.rMean, geo.rMean, 64) };
    }
    return { kind: 'ellipse', points: makeEllipse(b.cx, b.cy, geo.rx, geo.ry, 64) };
  }

  return null;
}
