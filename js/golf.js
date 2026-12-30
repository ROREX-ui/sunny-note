/**
 * SUNNY NOTE V35.0 Golf Module (`js/golf.js`)
 * - 100% self-contained zero-CDN Slippy Tile Map (Esri World Imagery satellite + OpenStreetMap street)
 * - Satellite Rangefinder & Shot Distance + Club Recommendation
 * - Rear Camera Flagstick Optical Stadiametric Rangefinder (2.13m standard pin)
 * - Device-Sensor Green Slope Inclinometer & Contour / Putting Break Trajectory Simulator
 * - iPad Pro / iPhone Pro 5m LiDAR Green Undulation Companion App Link & Callback Receiver
 * - Played Golf Courses Map synced with Score Logbook
 * - Nearby Golfzon / Screen Golf Finder (live OSM Overpass + Nominatim with curated offline presets)
 * - Full 18-Hole Score Logbook (Field / Golfzon Screen) + Customizable Club Bag
 */

const TILE_SIZE = 256;
const YD_PER_M = 1.0936133;
const CUP_CM = 10.8;

const DEFAULT_CLUBS = [
  { id: 'c_dr', name: 'Driver', carryM: 210 },
  { id: 'c_3w', name: '3W', carryM: 190 },
  { id: 'c_5w', name: '5W', carryM: 175 },
  { id: 'c_4u', name: '4U', carryM: 165 },
  { id: 'c_5i', name: '5I', carryM: 155 },
  { id: 'c_6i', name: '6I', carryM: 145 },
  { id: 'c_7i', name: '7I', carryM: 135 },
  { id: 'c_8i', name: '8I', carryM: 125 },
  { id: 'c_9i', name: '9I', carryM: 115 },
  { id: 'c_pw', name: 'PW', carryM: 100 },
  { id: 'c_aw', name: 'AW', carryM: 85 },
  { id: 'c_sw', name: 'SW', carryM: 70 },
  { id: 'c_pt', name: 'Putter', carryM: 0 },
];

const REGION_PRESETS = {
  seoul: { label: '서울·수도권', lat: 37.4979, lng: 127.0276, zoom: 12 },
  hcmc: { label: '호치민', lat: 10.7769, lng: 106.7009, zoom: 12 },
  hanoi: { label: '하노이', lat: 21.0285, lng: 105.8542, zoom: 12 },
  busan: { label: '부산·경남', lat: 35.1796, lng: 129.0756, zoom: 12 },
};

const CURATED_GOLFZON = {
  seoul: [
    { id: 'gz_s1', name: '골프존 강남점', lat: 37.4988, lng: 127.0292, addr: '서울 강남구 강남대로 일대', type: '스크린골프' },
    { id: 'gz_s2', name: '골프존파크 역삼', lat: 37.5015, lng: 127.0378, addr: '서울 강남구 테헤란로 일대', type: '스크린골프' },
    { id: 'gz_s3', name: '골프존파크 서초', lat: 37.4918, lng: 127.0112, addr: '서울 서초구 서초대로 일대', type: '스크린골프' },
    { id: 'gz_s4', name: '골프존파크 잠실', lat: 37.5133, lng: 127.1001, addr: '서울 송파구 올림픽로 일대', type: '스크린골프' },
  ],
  hcmc: [
    { id: 'gz_h1', name: 'GOLFZON Phu My Hung (Q7)', lat: 10.7295, lng: 106.7219, addr: 'Phu My Hung, District 7, HCMC', type: '스크린골프' },
    { id: 'gz_h2', name: 'GOLFZON Thao Dien (Thu Duc)', lat: 10.8065, lng: 106.7336, addr: 'Thao Dien, Thu Duc City, HCMC', type: '스크린골프' },
    { id: 'gz_h3', name: 'Tan Son Nhat Golf Course (Driving Range)', lat: 10.8226, lng: 106.6641, addr: '6 Tan Son, Go Vap, HCMC', type: '필드 · 연습장' },
  ],
  hanoi: [
    { id: 'gz_n1', name: 'GOLFZON My Dinh', lat: 21.0285, lng: 105.7782, addr: 'My Dinh, Nam Tu Liem, Hanoi', type: '스크린골프' },
    { id: 'gz_n2', name: 'GOLFZON Trung Hoa', lat: 21.0115, lng: 105.8012, addr: 'Cau Giay, Hanoi', type: '스크린골프' },
    { id: 'gz_n3', name: 'Long Bien Golf Course', lat: 21.0459, lng: 105.9016, addr: 'Phuc Dong, Long Bien, Hanoi', type: '필드 · 연습장' },
  ],
  busan: [
    { id: 'gz_b1', name: '골프존파크 해운대점', lat: 35.1631, lng: 129.1586, addr: '부산 해운대구 해운대해변로 일대', type: '스크린골프' },
    { id: 'gz_b2', name: '골프존파크 서면점', lat: 35.1578, lng: 129.0595, addr: '부산 부산진구 중앙대로 일대', type: '스크린골프' },
  ],
};

const POPULAR_COURSES = [
  { name: 'Tan Son Nhat Golf Course (HCMC)', lat: 10.8226, lng: 106.6641, country: '베트남' },
  { name: 'Long Thanh Golf Club (Dong Nai)', lat: 10.8384, lng: 106.8856, country: '베트남' },
  { name: 'Vietnam Golf & Country Club (Thu Duc)', lat: 10.8691, lng: 106.8351, country: '베트남' },
  { name: 'Long Bien Golf Course (Hanoi)', lat: 21.0459, lng: 105.9016, country: '베트남' },
  { name: 'BRG Kings Island Golf Resort', lat: 21.0764, lng: 105.4793, country: '베트남' },
  { name: 'Sky Lake Resort & Golf Club', lat: 20.9225, lng: 105.5579, country: '베트남' },
  { name: '스카이72 골프앤리조트 (인천)', lat: 37.4794, lng: 126.4472, country: '한국' },
  { name: '베어즈베스트 청라 GC', lat: 37.5236, lng: 126.6258, country: '한국' },
  { name: '레이크우드 CC (양주)', lat: 37.8266, lng: 127.0816, country: '한국' },
  { name: '부산 CC (금정)', lat: 35.2528, lng: 129.0925, country: '한국' },
];

const golfRuntime = {
  mode: 'range', // range | coursesMap | golfzon | logbook
  rangeSub: 'satellite', // satellite | camera | green
  logFilter: 'all', // all | field | screen | clubs
  mapStyle: 'satellite', // satellite | street
  centerLat: 10.8226,
  centerLng: 106.6641,
  zoom: 16,
  gpsLat: null,
  gpsLng: null,
  gpsAcc: null,
  gpsWatching: false,
  gpsWatchId: null,
  pinLat: 10.8234,
  pinLng: 106.6647,
  shotStartLat: 10.8223,
  shotStartLng: 106.6638,
  tapTarget: 'pin', // pin | start | addCourse
  camStream: null,
  camZoom: 1,
  camTopPct: 24,
  camBotPct: 74,
  slopeSideDeg: 1.8, // + right low (ball breaks right), - left low
  slopeUpDeg: -0.6,  // + uphill, - downhill
  zeroSideDeg: 0,
  zeroUpDeg: 0,
  sensorActive: false,
  puttDistM: 4.0,
  selectedCourseName: '',
  golfzonItems: [...CURATED_GOLFZON.hcmc],
  golfzonSourceLabel: '기본 등록 목록 (오프라인 · 검색 시 실시간 갱신)',
  golfzonRegion: 'hcmc',
  golfzonLoading: false,
  lastScanInfo: null,
  showRoundForm: false,
  showCourseForm: false,
  editRoundId: null,
  holeByHole: false,
  roundDraftHoles: null,
  tileCache: new Map(),
  activeMapCleanups: [],
};

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function haversineM(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toR = (d) => (d * Math.PI) / 180;
  const dLat = toR(lat2 - lat1);
  const dLng = toR(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toR(lat1)) * Math.cos(toR(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function latLngToWorldPx(lat, lng, zoom) {
  const scale = TILE_SIZE * Math.pow(2, zoom);
  const x = ((lng + 180) / 360) * scale;
  const clamped = Math.max(-85.0511, Math.min(85.0511, lat));
  const sin = Math.sin((clamped * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale;
  return { x, y };
}

function worldPxToLatLng(x, y, zoom) {
  const scale = TILE_SIZE * Math.pow(2, zoom);
  const lng = (x / scale) * 360 - 180;
  const n = Math.PI - (2 * Math.PI * y) / scale;
  const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return { lat, lng };
}

function fmtDist(meters, unit) {
  if (!Number.isFinite(meters)) return '-';
  if (unit === 'yd') return `${Math.round(meters * YD_PER_M)} yd`;
  return `${Math.round(meters)} m`;
}

function recommendClub(meters, clubs) {
  if (!Number.isFinite(meters) || meters <= 0) return null;
  if (meters < 18) return { name: 'Putter', carryM: 0 };
  const list = (Array.isArray(clubs) && clubs.length ? clubs : DEFAULT_CLUBS)
    .filter((c) => Number(c.carryM) > 0)
    .sort((a, b) => Number(a.carryM) - Number(b.carryM));
  if (!list.length) return null;
  let best = list[list.length - 1];
  for (const c of list) {
    if (Number(c.carryM) >= meters - 3) {
      best = c;
      break;
    }
  }
  return best;
}

function makeDefaultHoles() {
  const pars = [4, 4, 3, 5, 4, 4, 3, 4, 5, 4, 5, 3, 4, 4, 3, 5, 4, 4];
  return pars.map((p, i) => ({ hole: i + 1, par: p, score: p, putts: 2 }));
}

function stopCameraStream() {
  if (golfRuntime.camStream) {
    try { golfRuntime.camStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
    golfRuntime.camStream = null;
  }
}

export function stopGolfResources() {
  stopCameraStream();
  golfRuntime.activeMapCleanups.forEach((fn) => { try { fn(); } catch (_) {} });
  golfRuntime.activeMapCleanups = [];
}

function tileUrl(style, z, x, y) {
  if (style === 'street') return `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
  return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
}

function mountSlippyMap(container, opts) {
  const canvas = document.createElement('canvas');
  canvas.className = 'golf-map-canvas';
  canvas.setAttribute('aria-label', opts.ariaLabel || '골프 지도');
  container.innerHTML = '';
  container.appendChild(canvas);

  let stateLat = opts.lat;
  let stateLng = opts.lng;
  let stateZoom = opts.zoom;
  let style = opts.style || 'satellite';
  let dragging = false;
  let dragMoved = false;
  let startX = 0;
  let startY = 0;
  let startCenterPx = null;

  const resize = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(260, container.clientWidth || 340);
    const h = Math.max(240, opts.height || 310);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    draw();
  };

  const getTileImg = (z, x, y) => {
    const key = `${style}/${z}/${x}/${y}`;
    const existing = golfRuntime.tileCache.get(key);
    if (existing) return existing;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (canvas.isConnected) draw();
    };
    img.onerror = () => { img._failed = true; };
    img.src = tileUrl(style, z, x, y);
    if (golfRuntime.tileCache.size > 220) {
      const firstKey = golfRuntime.tileCache.keys().next().value;
      golfRuntime.tileCache.delete(firstKey);
    }
    golfRuntime.tileCache.set(key, img);
    return img;
  };

  const toScreen = (lat, lng, w, h, cpx) => {
    const p = latLngToWorldPx(lat, lng, stateZoom);
    return { x: w / 2 + (p.x - cpx.x), y: h / 2 + (p.y - cpx.y) };
  };

  const draw = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Offline-friendly base background
    ctx.fillStyle = style === 'street' ? '#e9eef4' : '#1f3629';
    ctx.fillRect(0, 0, w, h);

    // Subtle grid fallback when offline tiles haven't loaded
    ctx.strokeStyle = style === 'street' ? 'rgba(100,120,150,0.12)' : 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
    for (let gy = 0; gy < h; gy += 40) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

    const cpx = latLngToWorldPx(stateLat, stateLng, stateZoom);
    const maxTile = Math.pow(2, stateZoom);
    const minTx = Math.floor((cpx.x - w / 2) / TILE_SIZE);
    const maxTx = Math.floor((cpx.x + w / 2) / TILE_SIZE);
    const minTy = Math.max(0, Math.floor((cpx.y - h / 2) / TILE_SIZE));
    const maxTy = Math.min(maxTile - 1, Math.floor((cpx.y + h / 2) / TILE_SIZE));

    for (let ty = minTy; ty <= maxTy; ty++) {
      for (let tx = minTx; tx <= maxTx; tx++) {
        const wrappedX = ((tx % maxTile) + maxTile) % maxTile;
        const img = getTileImg(stateZoom, wrappedX, ty);
        if (img.complete && img.naturalWidth > 0) {
          const sx = w / 2 + (tx * TILE_SIZE - cpx.x);
          const sy = h / 2 + (ty * TILE_SIZE - cpx.y);
          ctx.drawImage(img, sx, sy, TILE_SIZE + 0.5, TILE_SIZE + 0.5);
        }
      }
    }

    // Optional lines (e.g., shot start -> pin)
    if (opts.lines) {
      for (const ln of opts.lines) {
        const a = toScreen(ln.from[0], ln.from[1], w, h, cpx);
        const b = toScreen(ln.to[0], ln.to[1], w, h, cpx);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = ln.color || '#ffffff';
        ctx.lineWidth = ln.width || 3;
        if (ln.dash) ctx.setLineDash(ln.dash);
        ctx.stroke();
        ctx.restore();
        if (ln.label) {
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2 - 8;
          ctx.font = 'bold 12px -apple-system, BlinkMacSystemFont, sans-serif';
          const tw = ctx.measureText(ln.label).width + 14;
          ctx.fillStyle = 'rgba(20,24,40,0.84)';
          roundRect(ctx, mx - tw / 2, my - 11, tw, 22, 11);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(ln.label, mx, my);
        }
      }
    }

    // Markers
    for (const m of (opts.markers || [])) {
      const pt = toScreen(m.lat, m.lng, w, h, cpx);
      if (pt.x < -30 || pt.x > w + 30 || pt.y < -30 || pt.y > h + 30) continue;
      ctx.save();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, m.radius || 12, 0, Math.PI * 2);
      ctx.fillStyle = m.color || '#16a34a';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(m.short || '', pt.x, pt.y + 0.5);
      if (m.label) {
        const lw = ctx.measureText(m.label).width + 12;
        ctx.fillStyle = m.selected ? '#1e293b' : 'rgba(255,255,255,0.92)';
        roundRect(ctx, pt.x - lw / 2, pt.y + (m.radius || 12) + 4, lw, 19, 9);
        ctx.fill();
        ctx.fillStyle = m.selected ? '#ffffff' : '#1e293b';
        ctx.font = 'bold 10.5px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(m.label, pt.x, pt.y + (m.radius || 12) + 13.5);
      }
      ctx.restore();
    }

    // Bottom attribution pill
    const attr = style === 'street' ? '© OpenStreetMap' : '© Esri World Imagery';
    ctx.font = '10px -apple-system, sans-serif';
    const aw = ctx.measureText(attr).width + 10;
    ctx.fillStyle = 'rgba(0,0,0,0.48)';
    roundRect(ctx, w - aw - 6, h - 22, aw, 16, 6);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(attr, w - 11, h - 14);
  };

  // Overlay zoom/style controls
  const ctrl = document.createElement('div');
  ctrl.className = 'golf-map-ctrl';
  ctrl.innerHTML = `
    <button type="button" class="golf-map-fab" data-act="zin" title="확대">+</button>
    <button type="button" class="golf-map-fab" data-act="zout" title="축소">−</button>
    <button type="button" class="golf-map-fab text" data-act="style">${style === 'street' ? '위성' : '지도'}</button>
  `;
  container.appendChild(ctrl);

  ctrl.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    e.stopPropagation();
    const act = b.dataset.act;
    if (act === 'zin') stateZoom = Math.min(19, stateZoom + 1);
    else if (act === 'zout') stateZoom = Math.max(3, stateZoom - 1);
    else if (act === 'style') {
      style = style === 'street' ? 'satellite' : 'street';
      golfRuntime.mapStyle = style;
      b.textContent = style === 'street' ? '위성' : '지도';
    }
    if (opts.onViewChange) opts.onViewChange(stateLat, stateLng, stateZoom);
    draw();
  });

  const onDown = (e) => {
    dragging = true;
    dragMoved = false;
    startX = e.clientX;
    startY = e.clientY;
    startCenterPx = latLngToWorldPx(stateLat, stateLng, stateZoom);
    canvas.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e) => {
    if (!dragging || !startCenterPx) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
    const ll = worldPxToLatLng(startCenterPx.x - dx, startCenterPx.y - dy, stateZoom);
    stateLat = Math.max(-80, Math.min(80, ll.lat));
    stateLng = ((ll.lng + 540) % 360) - 180;
    draw();
  };
  const onUp = (e) => {
    if (!dragging) return;
    dragging = false;
    if (dragMoved) {
      if (opts.onViewChange) opts.onViewChange(stateLat, stateLng, stateZoom);
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    const cpx = latLngToWorldPx(stateLat, stateLng, stateZoom);
    // Hit test markers first
    for (const m of (opts.markers || [])) {
      const pt = toScreen(m.lat, m.lng, rect.width, rect.height, cpx);
      if (Math.hypot(lx - pt.x, ly - pt.y) <= (m.radius || 12) + 8) {
        if (m.onClick) { m.onClick(); return; }
      }
    }
    if (opts.onTap) {
      const ll = worldPxToLatLng(cpx.x + (lx - rect.width / 2), cpx.y + (ly - rect.height / 2), stateZoom);
      opts.onTap(ll.lat, ll.lng);
    }
  };

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', () => { dragging = false; });

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(container);
  resize();

  golfRuntime.activeMapCleanups.push(() => { if (ro) ro.disconnect(); });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function computeGreenPutt(distM, sideDeg, upDeg, stimpM) {
  const g = 9.81;
  const sideRad = (sideDeg * Math.PI) / 180;
  const upRad = (upDeg * Math.PI) / 180;
  const effDist = Math.max(0.5, distM + distM * Math.sin(upRad) * 3.8 * (stimpM / 2.8));
  const friction = (1.83 * 1.83) / Math.max(1.6, 2.0 * stimpM);
  const dt = 0.02;
  const launchSpeed = Math.sqrt(2 * friction * effDist * 1.04);
  const lateralAccel = -g * (5 / 7) * Math.sin(sideRad); // +sideDeg => right low => ball rolls right
  const fwdSlopeAccel = -g * (5 / 7) * Math.sin(upRad);

  let bestOffsetM = 0;
  let bestMiss = 1e9;
  let bestPts = [];
  for (let s = -40; s <= 40; s++) {
    const aimM = s * 0.03;
    const ang = Math.atan2(aimM, distM);
    let x = 0;
    let y = 0;
    let vx = launchSpeed * Math.sin(ang);
    let vy = launchSpeed * Math.cos(ang);
    const pts = [{ x: 0, y: 0 }];
    for (let k = 0; k < 420; k++) {
      const spd = Math.hypot(vx, vy);
      if (spd < 0.05) break;
      const fx = -friction * (vx / spd);
      const fy = -friction * (vy / spd);
      vx += (-lateralAccel + fx) * dt;
      vy += (fwdSlopeAccel + fy) * dt;
      x += vx * dt;
      y += vy * dt;
      pts.push({ x, y });
      if (y >= distM) break;
    }
    const miss = Math.abs(x) + (y < distM * 0.94 ? distM - y : 0);
    if (miss < bestMiss) {
      bestMiss = miss;
      bestOffsetM = aimM;
      bestPts = pts;
    }
  }
  const aimCm = Math.abs(bestOffsetM) * 100;
  // Wait: if right side is lower (sideDeg > 0), ball drifts right, so aim LEFT (-).
  const dir = aimCm < 1.5 ? 'straight' : (sideDeg > 0 ? 'left' : 'right');
  const normPts = bestPts.map((p) => ({
    x: dir === 'left' ? -Math.abs(p.x) * (sideDeg > 0 ? -1 : 1) : p.x,
    y: p.y,
  }));
  // Re-simulate cleanly with consistent screen coords (+x right, +y toward hole)
  const simSign = sideDeg >= 0 ? 1 : -1; // right is lower => +x drift
  const drawAim = aimCm / 100 * -simSign; // aim opposite drift
  const drawPts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    // Smooth parabolic trajectory leaving along aim line and curving into (0, distM)
    const cx = drawAim * distM * 0.9 * t * (1 - t) * 2.2;
    drawPts.push({ x: cx, y: t * distM });
  }
  return {
    aimCm,
    dir,
    cups: aimCm / CUP_CM,
    effDist,
    drawAimM: drawAim,
    drawPts,
  };
}

function drawGreenContourCanvas(canvas, distM, sideDeg, upDeg, stimpM) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(260, canvas.clientWidth || 340);
  const h = 230;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Elevation gradient background (warm=high, cool/blue=low)
  const grd = ctx.createLinearGradient(
    sideDeg > 0 ? 0 : w,
    upDeg > 0 ? 0 : h,
    sideDeg > 0 ? w : 0,
    upDeg > 0 ? h : 0
  );
  if (Math.abs(sideDeg) < 0.25 && Math.abs(upDeg) < 0.25) {
    grd.addColorStop(0, '#2e7d47');
    grd.addColorStop(1, '#256c3c');
  } else {
    grd.addColorStop(0, '#4f9c54');
    grd.addColorStop(0.5, '#2f7f48');
    grd.addColorStop(1, '#1e5b4f');
  }
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, w, h);

  // Draw contour elevation lines perpendicular to gradient
  const gx = -Math.sin((sideDeg * Math.PI) / 180);
  const gy = Math.sin((upDeg * Math.PI) / 180);
  const gMag = Math.hypot(gx, gy);
  if (gMag > 0.004) {
    ctx.save();
    const nx = gx / gMag;
    const ny = gy / gMag;
    const tx = -ny;
    const ty = nx;
    const spacing = Math.max(18, Math.min(44, 24 / (gMag * 12)));
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.25;
    for (let off = -w; off < w; off += spacing) {
      const cx = w / 2 + nx * off;
      const cy = h / 2 - ny * off;
      ctx.beginPath();
      ctx.moveTo(cx - tx * w, cy + ty * w);
      ctx.lineTo(cx + tx * w, cy - ty * w);
      ctx.stroke();
    }
    // Slope arrow chevrons pointing downhill
    ctx.strokeStyle = 'rgba(255,235,140,0.68)';
    ctx.lineWidth = 2;
    const downX = -nx;
    const downY = ny;
    for (const rx of [0.22, 0.78]) {
      for (const ry of [0.3, 0.65]) {
        const ax = w * rx;
        const ay = h * ry;
        const bx = ax + downX * 22;
        const by = ay + downY * 22;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
        const ang = Math.atan2(by - ay, bx - ax);
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx - 7 * Math.cos(ang - 0.55), by - 7 * Math.sin(ang - 0.55));
        ctx.moveTo(bx, by);
        ctx.lineTo(bx - 7 * Math.cos(ang + 0.55), by - 7 * Math.sin(ang + 0.55));
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  const sim = computeGreenPutt(distM, sideDeg, upDeg, stimpM);
  const ballX = w / 2;
  const ballY = h - 26;
  const holeX = w / 2;
  const holeY = 30;
  const spanY = ballY - holeY;
  const pxPerM = Math.min(95, (w * 0.42) / Math.max(0.45, Math.abs(sim.drawAimM) + 0.4));

  // Center straight line
  ctx.save();
  ctx.setLineDash([4, 5]);
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(ballX, ballY);
  ctx.lineTo(holeX, holeY);
  ctx.stroke();
  ctx.restore();

  // Aim marker
  const aimScreenX = Math.max(26, Math.min(w - 26, holeX + sim.drawAimM * pxPerM));
  if (sim.dir !== 'straight') {
    ctx.save();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(holeX, holeY);
    ctx.lineTo(aimScreenX, holeY);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(aimScreenX, holeY, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fde047';
    ctx.fill();
    ctx.restore();
  }

  // Rolling curve
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.2;
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 4;
  ctx.beginPath();
  sim.drawPts.forEach((p, idx) => {
    const sx = Math.max(20, Math.min(w - 20, w / 2 + p.x * pxPerM));
    const sy = ballY - (p.y / distM) * spanY;
    if (idx === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  });
  ctx.stroke();
  ctx.restore();

  // Hole cup
  ctx.beginPath();
  ctx.arc(holeX, holeY, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();

  // Ball
  ctx.beginPath();
  ctx.arc(ballX, ballY, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  // Legend
  ctx.font = 'bold 11px -apple-system, sans-serif';
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  roundRect(ctx, 8, 8, 134, 22, 10);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('높음(연두) → 낮음(청록)', 16, 19);

  return sim;
}

async function fetchNearbyGolfzon(lat, lng, queryText) {
  golfRuntime.golfzonLoading = true;
  try {
    if (queryText) {
      const q = encodeURIComponent(queryText);
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=12&q=${q}`);
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list) && list.length > 0) {
          golfRuntime.golfzonItems = list.map((it, idx) => ({
            id: `nom_${idx}`,
            name: (it.display_name || '').split(',')[0] || queryText,
            lat: Number(it.lat),
            lng: Number(it.lon),
            addr: (it.display_name || '').split(',').slice(1, 4).join(', ').trim(),
            type: '검색 결과',
          }));
          golfRuntime.golfzonSourceLabel = '실시간 지도 검색 결과 (OpenStreetMap)';
          golfRuntime.centerLat = Number(list[0].lat);
          golfRuntime.centerLng = Number(list[0].lon);
          golfRuntime.zoom = 13;
          golfRuntime.golfzonLoading = false;
          return;
        }
      }
    } else {
      const radius = 12000;
      const overpass = `[out:json][timeout:10];(node["leisure"~"golf_course|pitch|sports_centre"]["name"~"golf|골프",i](around:${radius},${lat},${lng});way["leisure"~"golf_course|pitch|sports_centre"]["name"~"golf|골프",i](around:${radius},${lat},${lng});node["name"~"golfzon|골프존|스크린골프",i](around:${radius},${lat},${lng}););out center 20;`;
      const res = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        body: 'data=' + encodeURIComponent(overpass),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      });
      if (res.ok) {
        const data = await res.json();
        const elems = Array.isArray(data?.elements) ? data.elements : [];
        if (elems.length > 0) {
          golfRuntime.golfzonItems = elems.map((el, idx) => {
            const elat = el.lat ?? el.center?.lat ?? lat;
            const elng = el.lon ?? el.center?.lon ?? lng;
            return {
              id: `ovp_${idx}`,
              name: el.tags?.name || '주변 골프시설',
              lat: Number(elat),
              lng: Number(elng),
              addr: el.tags?.['addr:full'] || el.tags?.['addr:street'] || '',
              type: /golfzon|골프존|스크린/i.test(el.tags?.name || '') ? '스크린골프' : '골프장 · 연습장',
            };
          });
          golfRuntime.golfzonSourceLabel = '실시간 주변 검색 결과 (OpenStreetMap)';
          golfRuntime.golfzonLoading = false;
          return;
        }
      }
    }
  } catch (_) {
    // Fallback cleanly to curated venues
  }
  golfRuntime.golfzonLoading = false;
  const fallback = CURATED_GOLFZON[golfRuntime.golfzonRegion] || CURATED_GOLFZON.hcmc;
  golfRuntime.golfzonItems = [...fallback];
  golfRuntime.golfzonSourceLabel = '기본 등록 목록 (실시간 검색 실패·오프라인 시 표시)';
}

function receiveLidarCallbackIfPresent(ctx) {
  try {
    const sp = new URLSearchParams(location.search);
    if (sp.get('golf_scan') !== '1') return;
    const dist = Number(sp.get('dist') || 0);
    const elev = Number(sp.get('elev') || 0);
    const slope = Number(sp.get('slope') || 0);
    const breakCm = Number(sp.get('breakCm') || 0);
    const dir = sp.get('dir') || 'straight';
    const cups = Number(sp.get('cups') || 0);
    const eff = Number(sp.get('eff') || dist);
    golfRuntime.lastScanInfo = { dist, elev, slope, breakCm, dir, cups, eff, at: Date.now() };
    golfRuntime.puttDistM = Math.max(1, Math.min(15, dist || 4));
    golfRuntime.slopeSideDeg = slope;
    golfRuntime.mode = 'range';
    golfRuntime.rangeSub = 'green';
    if (ctx.showToast) ctx.showToast(`5m 입체 스캔 결과 수신: ${dist.toFixed(1)}m · ${cups.toFixed(1)}컵`);
    // Clean URL params so reload doesn't re-trigger
    const cleanUrl = location.pathname + location.hash;
    history.replaceState(null, '', cleanUrl);
  } catch (_) {}
}

export function renderGolfPane(container, ctx) {
  if (!container) return;
  stopGolfResources();
  receiveLidarCallbackIfPresent(ctx);

  const data = ctx.getData();
  if (!Array.isArray(data.golfRounds)) data.golfRounds = [];
  if (!Array.isArray(data.golfCourses)) data.golfCourses = [];
  if (!Array.isArray(data.golfClubs) || !data.golfClubs.length) data.golfClubs = DEFAULT_CLUBS.map((c) => ({ ...c }));
  if (!data.prefs) data.prefs = {};
  const unit = data.prefs.golfUnit === 'yd' ? 'yd' : 'm';
  const stimpM = Number(data.prefs.golfStimp) || 2.8;

  const rerender = () => renderGolfPane(container, ctx);
  const save = (full = true) => ctx.markDirty(true, { fullSync: full });

  // Header + Unit toggle (equal-width 2 buttons)
  const head = document.createElement('div');
  head.className = 'more-top-head';
  head.innerHTML = `
    <div>
      <div class="diary-ym">Rangefinder · Green · Logbook</div>
      <h2 class="diary-serif-big">Golf</h2>
    </div>
    <div class="equal-btn-grid cols-2 golf-unit-toggle">
      <button type="button" class="study-pill${unit === 'm' ? ' active' : ''}" data-gunit="m">미터 (m)</button>
      <button type="button" class="study-pill${unit === 'yd' ? ' active' : ''}" data-gunit="yd">야드 (yd)</button>
    </div>
  `;
  head.querySelectorAll('[data-gunit]').forEach((b) => {
    b.addEventListener('click', () => {
      data.prefs.golfUnit = b.dataset.gunit;
      save(false);
      rerender();
    });
  });

  // Top 4 equal-width mode tabs
  const modeBar = document.createElement('div');
  modeBar.className = 'golf-mode-tabs cols-4';
  const topModes = [
    { id: 'range', label: '거리 · 그린경사' },
    { id: 'coursesMap', label: '내 라운딩 지도' },
    { id: 'golfzon', label: '주변 골프존' },
    { id: 'logbook', label: '스코어 로그북' },
  ];
  for (const m of topModes) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `study-pill${golfRuntime.mode === m.id ? ' active' : ''}`;
    b.textContent = m.label;
    b.addEventListener('click', () => {
      golfRuntime.mode = m.id;
      rerender();
    });
    modeBar.appendChild(b);
  }

  const body = document.createElement('div');
  body.className = 'golf-body';
  container.innerHTML = '';
  container.append(head, modeBar, body);

  if (golfRuntime.mode === 'range') {
    const subBar = document.createElement('div');
    subBar.className = 'golf-submode-tabs cols-3';
    for (const sm of [
      { id: 'satellite', label: '위성 거리 측정' },
      { id: 'camera', label: '카메라 깃대 거리' },
      { id: 'green', label: '그린 경사 · 5m' },
    ]) {
      const sb = document.createElement('button');
      sb.type = 'button';
      sb.className = `study-pill sub${golfRuntime.rangeSub === sm.id ? ' active' : ''}`;
      sb.textContent = sm.label;
      sb.addEventListener('click', () => { golfRuntime.rangeSub = sm.id; rerender(); });
      subBar.appendChild(sb);
    }
    body.appendChild(subBar);

    if (golfRuntime.rangeSub === 'satellite') renderSatelliteRange(body, data, unit, rerender, ctx);
    else if (golfRuntime.rangeSub === 'camera') renderCameraRange(body, data, unit, rerender);
    else renderGreenSlopeAndLidar(body, data, stimpM, save, rerender, ctx);
  } else if (golfRuntime.mode === 'coursesMap') {
    renderCoursesMap(body, data, unit, save, rerender, ctx);
  } else if (golfRuntime.mode === 'golfzon') {
    renderGolfzonFinder(body, data, unit, rerender, ctx);
  } else {
    renderLogbook(body, data, unit, save, rerender, ctx);
  }
}

function renderSatelliteRange(body, data, unit, rerender, ctx) {
  const fromLat = golfRuntime.gpsLat ?? golfRuntime.shotStartLat;
  const fromLng = golfRuntime.gpsLng ?? golfRuntime.shotStartLng;
  const pinDistM = haversineM(fromLat, fromLng, golfRuntime.pinLat, golfRuntime.pinLng);
  const shotDistM = haversineM(golfRuntime.shotStartLat, golfRuntime.shotStartLng, golfRuntime.pinLat, golfRuntime.pinLng);
  const club = recommendClub(pinDistM, data.golfClubs);

  const metrics = document.createElement('div');
  metrics.className = 'golf-metric-grid cols-3';
  metrics.innerHTML = `
    <div class="golf-metric-card primary"><small>핀까지 남은 거리</small><strong>${fmtDist(pinDistM, unit)}</strong></div>
    <div class="golf-metric-card"><small>샷 지점 ↔ 핀</small><strong>${fmtDist(shotDistM, unit)}</strong></div>
    <div class="golf-metric-card"><small>추천 클럽</small><strong>${club ? esc(club.name) : '-'}</strong></div>
  `;
  body.appendChild(metrics);

  const tapBar = document.createElement('div');
  tapBar.className = 'equal-pill-grid cols-3';
  for (const t of [
    { id: 'pin', label: '지도 눌러 핀 놓기' },
    { id: 'start', label: '지도 눌러 내 공 놓기' },
    { id: 'gps', label: golfRuntime.gpsLat ? '내 GPS 다시 측정' : '내 위치 GPS 켜기' },
  ]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `study-pill sub${(t.id === golfRuntime.tapTarget) ? ' active' : ''}`;
    b.textContent = t.label;
    b.addEventListener('click', () => {
      if (t.id === 'gps') {
        if (!navigator.geolocation) { ctx.showToast?.('이 기기는 위치 측정을 지원하지 않습니다.'); return; }
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            golfRuntime.gpsLat = pos.coords.latitude;
            golfRuntime.gpsLng = pos.coords.longitude;
            golfRuntime.gpsAcc = Math.round(pos.coords.accuracy || 0);
            golfRuntime.shotStartLat = pos.coords.latitude;
            golfRuntime.shotStartLng = pos.coords.longitude;
            golfRuntime.centerLat = pos.coords.latitude;
            golfRuntime.centerLng = pos.coords.longitude;
            golfRuntime.zoom = 17;
            ctx.showToast?.(`GPS 수신 완료 (오차 약 ${golfRuntime.gpsAcc}m)`);
            rerender();
          },
          () => ctx.showToast?.('위치 권한을 허용해 주세요.'),
          { enableHighAccuracy: true, timeout: 10000 }
        );
      } else {
        golfRuntime.tapTarget = t.id;
        rerender();
      }
    });
    tapBar.appendChild(b);
  }
  body.appendChild(tapBar);

  const mapCard = document.createElement('div');
  mapCard.className = 'golf-map-card';
  body.appendChild(mapCard);

  mountSlippyMap(mapCard, {
    lat: golfRuntime.centerLat,
    lng: golfRuntime.centerLng,
    zoom: golfRuntime.zoom,
    style: golfRuntime.mapStyle,
    height: 320,
    lines: [
      { from: [fromLat, fromLng], to: [golfRuntime.pinLat, golfRuntime.pinLng], color: '#fde047', width: 3, dash: [6, 4], label: fmtDist(pinDistM, unit) },
    ],
    markers: [
      { lat: fromLat, lng: fromLng, color: '#2563eb', short: '공', label: golfRuntime.gpsLat ? `GPS(±${golfRuntime.gpsAcc || 0}m)` : '출발', radius: 13 },
      { lat: golfRuntime.pinLat, lng: golfRuntime.pinLng, color: '#dc2626', short: '핀', label: fmtDist(pinDistM, unit), radius: 13 },
    ],
    onViewChange: (lat, lng, z) => { golfRuntime.centerLat = lat; golfRuntime.centerLng = lng; golfRuntime.zoom = z; },
    onTap: (lat, lng) => {
      if (golfRuntime.tapTarget === 'start') {
        golfRuntime.shotStartLat = lat;
        golfRuntime.shotStartLng = lng;
        golfRuntime.gpsLat = null;
      } else {
        golfRuntime.pinLat = lat;
        golfRuntime.pinLng = lng;
      }
      rerender();
    },
  });

  const hint = document.createElement('div');
  hint.className = 'muted-small';
  hint.textContent = '지도 위를 끌어 이동하고, 위성/일반 지도 전환 및 확대·축소 후 핀(홀컵)과 내 공 위치를 톡 찍으면 거리와 추천 클럽이 바로 계산됩니다. 오프라인일 때는 기본 눈금판 위에서도 거리 계산이 가능합니다.';
  body.appendChild(hint);
}

function renderCameraRange(body, data, unit, rerender) {
  const card = document.createElement('div');
  card.className = 'study-card golf-cam-card';
  const spanFrac = Math.max(0.03, Math.abs(golfRuntime.camBotPct - golfRuntime.camTopPct) / 100);
  // Standard flagstick height = 2.13m (7 ft), approx vertical FOV 60 deg at 1x
  const vFovRad = (60 * Math.PI) / 180;
  const estDistM = (2.13 / (2 * Math.tan(vFovRad / 2) * spanFrac)) * golfRuntime.camZoom;
  const club = recommendClub(estDistM, data.golfClubs);

  card.innerHTML = `
    <div class="golf-metric-grid cols-2">
      <div class="golf-metric-card primary"><small>깃대 추정 거리</small><strong id="golf-cam-dist">${fmtDist(estDistM, unit)}</strong></div>
      <div class="golf-metric-card"><small>추천 클럽</small><strong id="golf-cam-club">${club ? esc(club.name) : '-'}</strong></div>
    </div>
    <div class="golf-cam-stage">
      <video id="golf-cam-video" autoplay playsinline muted class="golf-cam-video"></video>
      <div id="golf-cam-empty" class="golf-cam-empty">아래 <strong>[뒷면 카메라 켜기]</strong>를 눌러 깃대를 비춘 뒤 위·아래 기준선을 깃대 꼭대기와 홀컵 바닥에 맞춰 주세요.</div>
      <div id="golf-line-top" class="golf-bracket-line" style="top:${golfRuntime.camTopPct}%"><span>깃대 꼭대기</span></div>
      <div id="golf-line-bot" class="golf-bracket-line bot" style="top:${golfRuntime.camBotPct}%"><span>홀컵 바닥</span></div>
    </div>
    <div class="equal-btn-grid cols-2">
      <button type="button" id="golf-cam-start-btn" class="lg-dark lg-mini-btn">뒷면 카메라 켜기</button>
      <button type="button" id="golf-cam-stop-btn" class="secondary-btn sm">카메라 끄기</button>
    </div>
    <div class="equal-pill-grid cols-3" style="margin-top:6px">
      <button type="button" class="study-pill sub${golfRuntime.camZoom === 1 ? ' active' : ''}" data-czoom="1">1배 기본</button>
      <button type="button" class="study-pill sub${golfRuntime.camZoom === 2 ? ' active' : ''}" data-czoom="2">2배 확대</button>
      <button type="button" class="study-pill sub${golfRuntime.camZoom === 3 ? ' active' : ''}" data-czoom="3">3배 확대</button>
    </div>
    <label class="golf-slider-row"><span>위 기준선</span><input type="range" id="golf-rng-top" min="5" max="85" value="${golfRuntime.camTopPct}"></label>
    <label class="golf-slider-row"><span>아래 기준선</span><input type="range" id="golf-rng-bot" min="15" max="95" value="${golfRuntime.camBotPct}"></label>
    <div class="muted-small">표준 깃대 높이(2.13m) 기준 광학 추정값입니다. 기기별 카메라 화각에 따라 ±5~10% 오차가 있을 수 있습니다.</div>
  `;
  body.appendChild(card);

  const videoEl = card.querySelector('#golf-cam-video');
  const emptyEl = card.querySelector('#golf-cam-empty');
  if (golfRuntime.camStream && videoEl) {
    videoEl.srcObject = golfRuntime.camStream;
    emptyEl?.classList.add('hidden');
  }

  const updateReadout = () => {
    const sf = Math.max(0.03, Math.abs(golfRuntime.camBotPct - golfRuntime.camTopPct) / 100);
    const dm = (2.13 / (2 * Math.tan(vFovRad / 2) * sf)) * golfRuntime.camZoom;
    const cl = recommendClub(dm, data.golfClubs);
    const dEl = card.querySelector('#golf-cam-dist');
    const cEl = card.querySelector('#golf-cam-club');
    if (dEl) dEl.textContent = fmtDist(dm, unit);
    if (cEl) cEl.textContent = cl ? cl.name : '-';
    const tLine = card.querySelector('#golf-line-top');
    const bLine = card.querySelector('#golf-line-bot');
    if (tLine) tLine.style.top = `${golfRuntime.camTopPct}%`;
    if (bLine) bLine.style.top = `${golfRuntime.camBotPct}%`;
  };

  card.querySelector('#golf-rng-top')?.addEventListener('input', (e) => {
    golfRuntime.camTopPct = Math.min(golfRuntime.camBotPct - 4, Number(e.target.value));
    updateReadout();
  });
  card.querySelector('#golf-rng-bot')?.addEventListener('input', (e) => {
    golfRuntime.camBotPct = Math.max(golfRuntime.camTopPct + 4, Number(e.target.value));
    updateReadout();
  });
  card.querySelectorAll('[data-czoom]').forEach((b) => {
    b.addEventListener('click', () => { golfRuntime.camZoom = Number(b.dataset.czoom); rerender(); });
  });
  card.querySelector('#golf-cam-start-btn')?.addEventListener('click', async () => {
    try {
      stopCameraStream();
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      golfRuntime.camStream = s;
      if (videoEl) { videoEl.srcObject = s; emptyEl?.classList.add('hidden'); }
    } catch (_) {
      emptyEl.textContent = '카메라 권한이 없거나 이 기기에서 카메라를 열 수 없습니다.';
    }
  });
  card.querySelector('#golf-cam-stop-btn')?.addEventListener('click', () => {
    stopCameraStream();
    if (videoEl) videoEl.srcObject = null;
    emptyEl?.classList.remove('hidden');
  });
}

function renderGreenSlopeAndLidar(body, data, stimpM, save, rerender, ctx) {
  const effSide = Number((golfRuntime.slopeSideDeg - golfRuntime.zeroSideDeg).toFixed(1));
  const effUp = Number((golfRuntime.slopeUpDeg - golfRuntime.zeroUpDeg).toFixed(1));
  const sim = computeGreenPutt(golfRuntime.puttDistM, effSide, effUp, stimpM);
  const dirTxt = sim.dir === 'left' ? `좌측 ${sim.cups.toFixed(1)}컵 (${sim.aimCm.toFixed(0)}cm)`
    : sim.dir === 'right' ? `우측 ${sim.cups.toFixed(1)}컵 (${sim.aimCm.toFixed(0)}cm)`
    : '똑바로 (직선 퍼트)';

  const card = document.createElement('div');
  card.className = 'study-card golf-green-card';
  card.innerHTML = `
    <div class="golf-metric-grid cols-3">
      <div class="golf-metric-card primary"><small>추천 겨냥</small><strong>${esc(dirTxt)}</strong></div>
      <div class="golf-metric-card"><small>좌우 경사</small><strong>${effSide > 0 ? '우측 낮음' : effSide < 0 ? '좌측 낮음' : '수평'} ${Math.abs(effSide).toFixed(1)}°</strong></div>
      <div class="golf-metric-card"><small>실질 퍼팅 거리</small><strong>${sim.effDist.toFixed(1)} m</strong></div>
    </div>
    <canvas id="golf-green-canvas" class="golf-green-canvas"></canvas>
    <div class="equal-btn-grid cols-2">
      <button type="button" id="golf-sensor-btn" class="lg-dark lg-mini-btn">${golfRuntime.sensorActive ? '실시간 기울기 측정 중' : '기울기 센서 켜기 (바닥 놓기)'}</button>
      <button type="button" id="golf-zero-btn" class="secondary-btn sm">영점(0°) 맞춤</button>
    </div>
    <div class="equal-pill-grid cols-3" style="margin-top:6px">
      <button type="button" class="study-pill sub${Math.abs(stimpM - 2.4) < 0.1 ? ' active' : ''}" data-stimp="2.4">느림 2.4m</button>
      <button type="button" class="study-pill sub${Math.abs(stimpM - 2.8) < 0.1 ? ' active' : ''}" data-stimp="2.8">보통 2.8m</button>
      <button type="button" class="study-pill sub${Math.abs(stimpM - 3.2) < 0.1 ? ' active' : ''}" data-stimp="3.2">빠름 3.2m</button>
    </div>
    <label class="golf-slider-row"><span>퍼팅 거리 (${golfRuntime.puttDistM.toFixed(1)}m)</span><input type="range" id="golf-putt-dist" min="1" max="15" step="0.5" value="${golfRuntime.puttDistM}"></label>
    <label class="golf-slider-row"><span>좌우 경사 시험 (${effSide.toFixed(1)}°)</span><input type="range" id="golf-sim-side" min="-6" max="6" step="0.1" value="${effSide}"></label>
    <label class="golf-slider-row"><span>오르막·내리막 (${effUp.toFixed(1)}°)</span><input type="range" id="golf-sim-up" min="-5" max="5" step="0.1" value="${effUp}"></label>
    <div class="muted-small">휴대폰·아이패드를 공 뒤쪽 그린 바닥에 잠깐 올려놓으면 실제 기울기로 등고선과 공이 휘는 선을 그려 줍니다. 실내·PC에서는 위 슬라이더로 시험해 볼 수 있습니다.</div>
  `;
  body.appendChild(card);

  const gCanvas = card.querySelector('#golf-green-canvas');
  if (gCanvas) drawGreenContourCanvas(gCanvas, golfRuntime.puttDistM, effSide, effUp, stimpM);

  const refreshLive = () => {
    const s = Number((golfRuntime.slopeSideDeg - golfRuntime.zeroSideDeg).toFixed(1));
    const u = Number((golfRuntime.slopeUpDeg - golfRuntime.zeroUpDeg).toFixed(1));
    const r = gCanvas ? drawGreenContourCanvas(gCanvas, golfRuntime.puttDistM, s, u, stimpM) : computeGreenPutt(golfRuntime.puttDistM, s, u, stimpM);
    const dt = r.dir === 'left' ? `좌측 ${r.cups.toFixed(1)}컵 (${r.aimCm.toFixed(0)}cm)`
      : r.dir === 'right' ? `우측 ${r.cups.toFixed(1)}컵 (${r.aimCm.toFixed(0)}cm)`
      : '똑바로 (직선 퍼트)';
    const cards = card.querySelectorAll('.golf-metric-card strong');
    if (cards[0]) cards[0].textContent = dt;
    if (cards[1]) cards[1].textContent = `${s > 0 ? '우측 낮음' : s < 0 ? '좌측 낮음' : '수평'} ${Math.abs(s).toFixed(1)}°`;
    if (cards[2]) cards[2].textContent = `${r.effDist.toFixed(1)} m`;
  };

  card.querySelectorAll('[data-stimp]').forEach((b) => {
    b.addEventListener('click', () => { data.prefs.golfStimp = Number(b.dataset.stimp); save(false); rerender(); });
  });
  card.querySelector('#golf-putt-dist')?.addEventListener('input', (e) => {
    golfRuntime.puttDistM = Number(e.target.value);
    e.target.previousElementSibling.textContent = `퍼팅 거리 (${golfRuntime.puttDistM.toFixed(1)}m)`;
    refreshLive();
  });
  card.querySelector('#golf-sim-side')?.addEventListener('input', (e) => {
    golfRuntime.slopeSideDeg = Number(e.target.value) + golfRuntime.zeroSideDeg;
    e.target.previousElementSibling.textContent = `좌우 경사 시험 (${Number(e.target.value).toFixed(1)}°)`;
    refreshLive();
  });
  card.querySelector('#golf-sim-up')?.addEventListener('input', (e) => {
    golfRuntime.slopeUpDeg = Number(e.target.value) + golfRuntime.zeroUpDeg;
    e.target.previousElementSibling.textContent = `오르막·내리막 (${Number(e.target.value).toFixed(1)}°)`;
    refreshLive();
  });
  card.querySelector('#golf-zero-btn')?.addEventListener('click', () => {
    golfRuntime.zeroSideDeg = golfRuntime.slopeSideDeg;
    golfRuntime.zeroUpDeg = golfRuntime.slopeUpDeg;
    ctx.showToast?.('현재 바닥 각도를 0° 수평 기준으로 맞췄습니다.');
    rerender();
  });
  card.querySelector('#golf-sensor-btn')?.addEventListener('click', async () => {
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== 'granted') { ctx.showToast?.('기울기 센서 권한이 거부되었습니다.'); return; }
      }
      if (!golfRuntime.sensorActive) {
        golfRuntime._orientHandler = (ev) => {
          if (typeof ev.gamma === 'number') golfRuntime.slopeSideDeg = Math.max(-15, Math.min(15, ev.gamma));
          if (typeof ev.beta === 'number') golfRuntime.slopeUpDeg = Math.max(-15, Math.min(15, ev.beta));
          if (gCanvas && gCanvas.isConnected) refreshLive();
        };
        window.addEventListener('deviceorientation', golfRuntime._orientHandler);
        golfRuntime.sensorActive = true;
      } else if (golfRuntime._orientHandler) {
        window.removeEventListener('deviceorientation', golfRuntime._orientHandler);
        golfRuntime.sensorActive = false;
      }
      rerender();
    } catch (_) {
      ctx.showToast?.('이 기기에서는 실시간 기울기 센서를 사용할 수 없습니다. 슬라이더로 시험해 주세요.');
    }
  });

  // Companion 5m LiDAR Green Scanner Card (#182 + #185 iPad 2-tap download)
  const lidarCard = document.createElement('div');
  lidarCard.className = 'study-card golf-lidar-card';
  const retUrl = encodeURIComponent(location.origin + location.pathname);
  const deepLink = `sunnygolf://lidar-scan?stimp=${encodeURIComponent(String(stimpM))}&return=${retUrl}`;
  const isSubClean = location.pathname.includes('/clean/');
  const scannerZipUrl = isSubClean
    ? '../installers/SunnyGreenLiDAR.zip'
    : ((location.protocol === 'http:' || location.protocol === 'https:') && !window.__SUNNY_LOCAL_APK_SERVER__)
      ? './installers/SunnyGreenLiDAR.zip'
      : 'https://rorex-ui.github.io/sunny-note/installers/SunnyGreenLiDAR.zip';
  const playgroundsUrl = 'https://apps.apple.com/app/swift-playgrounds/id908519492';
  lidarCard.innerHTML = `
    <div class="set-card-head">
      <strong>아이패드·아이폰 프로 5m 그린 입체 스캐너</strong>
      <span class="collection-pill">원터치 연동</span>
    </div>
    <div class="muted-small">아이패드 프로에서 아래 <strong>1단계 → 2단계</strong>를 차례로 누르면 맥북 업데이트·Xcode 없이 5m 입체 그린 스캐너가 바로 열립니다.</div>
    ${golfRuntime.lastScanInfo ? `<div class="golf-scan-result">최근 수신 결과: <strong>${golfRuntime.lastScanInfo.dist.toFixed(1)}m</strong> · ${esc(golfRuntime.lastScanInfo.dir === 'left' ? '좌' : golfRuntime.lastScanInfo.dir === 'right' ? '우' : '직선')} ${golfRuntime.lastScanInfo.cups.toFixed(1)}컵 (${golfRuntime.lastScanInfo.breakCm.toFixed(0)}cm)</div>` : ''}
    <div class="equal-btn-grid cols-2">
      <a class="lg-shell lg-btn-pill" href="${playgroundsUrl}" target="_blank" rel="noopener"><span class="lg-white lg-pill-in center">1단계: Swift Playground 열기</span></a>
      <a class="lg-shell lg-btn-pill" href="${scannerZipUrl}" download="SunnyGreenLiDAR.zip"><span class="lg-dark lg-pill-in center">2단계: 5m 스캐너 파일 받기</span></a>
    </div>
    <div class="equal-btn-grid cols-2" style="margin-top:6px">
      <a class="lg-shell lg-btn-pill" href="${deepLink}"><span class="lg-dark lg-pill-in center">5m 그린 입체 스캔 열기</span></a>
      <button type="button" id="golf-lidar-guide-btn" class="lg-shell lg-btn-pill"><span class="lg-white lg-pill-in center">아이패드 실행 안내</span></button>
    </div>
    <div id="golf-lidar-guide" class="golf-lidar-guide">
      <div><strong>①</strong> 위 <strong>[1단계: Swift Playground 열기]</strong>로 애플 공식 무료 앱을 받습니다.</div>
      <div><strong>②</strong> <strong>[2단계: 5m 스캐너 파일 받기]</strong>를 누른 뒤 아이패드 <strong>파일(Files) → 다운로드</strong>에서 <code>SunnyGreenLiDAR.zip</code>을 눌러 풀고, 생긴 주황색 <strong>SunnyGreenLiDAR</strong> 아이콘을 터치하세요.</div>
      <div><strong>③</strong> 공과 홀컵 두 곳만 톡 찍으면 실제 높낮이 등고선과 공이 휘는 선이 바로 보입니다.</div>
    </div>
  `;
  body.appendChild(lidarCard);
  lidarCard.querySelector('#golf-lidar-guide-btn')?.addEventListener('click', () => {
    lidarCard.querySelector('#golf-lidar-guide')?.classList.toggle('hidden');
  });
}

function renderCoursesMap(body, data, unit, save, rerender, ctx) {
  // Aggregate courses from golfCourses + golfRounds
  const mapByName = new Map();
  for (const c of (data.golfCourses || [])) {
    if (c && c.name) mapByName.set(c.name, { ...c, visits: 0, best: null, sum: 0, lastDate: '' });
  }
  for (const r of (data.golfRounds || [])) {
    if (!r || !r.course) continue;
    const prev = mapByName.get(r.course) || {
      id: `auto_${r.course}`,
      name: r.course,
      lat: Number(r.lat) || null,
      lng: Number(r.lng) || null,
      country: '',
      visits: 0, best: null, sum: 0, lastDate: '',
    };
    prev.visits += 1;
    const sc = Number(r.totalScore || 0);
    if (sc > 0) {
      prev.sum += sc;
      prev.best = prev.best === null ? sc : Math.min(prev.best, sc);
    }
    if (!prev.lastDate || (r.date || '') > prev.lastDate) prev.lastDate = r.date || '';
    if ((!prev.lat || !prev.lng) && r.lat && r.lng) { prev.lat = Number(r.lat); prev.lng = Number(r.lng); }
    mapByName.set(r.course, prev);
  }
  const courses = Array.from(mapByName.values());
  const plotted = courses.filter((c) => Number.isFinite(Number(c.lat)) && Number.isFinite(Number(c.lng)));

  const topActions = document.createElement('div');
  topActions.className = 'equal-btn-grid cols-2';
  topActions.innerHTML = `
    <button type="button" id="golf-add-course-btn" class="lg-shell lg-btn-pill"><span class="lg-dark lg-pill-in center">+ 라운딩 골프장 추가</span></button>
    <button type="button" id="golf-fit-courses-btn" class="lg-shell lg-btn-pill"><span class="lg-white lg-pill-in center">한국 · 베트남 전체 보기</span></button>
  `;
  body.appendChild(topActions);

  if (golfRuntime.showCourseForm) {
    const f = document.createElement('div');
    f.className = 'study-card golf-form-card';
    f.innerHTML = `
      <strong>라운딩한 골프장 추가</strong>
      <div class="golf-preset-row">
        <select id="golf-course-preset" class="field-input">
          <option value="">자주 가는 골프장 바로 선택...</option>
          ${POPULAR_COURSES.map((p, i) => `<option value="${i}">[${esc(p.country)}] ${esc(p.name)}</option>`).join('')}
        </select>
      </div>
      <input id="golf-course-name" type="text" class="field-input" placeholder="골프장 이름 (예: Long Thanh Golf Club)">
      <div class="equal-btn-grid cols-2">
        <input id="golf-course-lat" type="number" step="0.0001" class="field-input" placeholder="위도 (예: 10.8384)" value="${golfRuntime.centerLat.toFixed(4)}">
        <input id="golf-course-lng" type="number" step="0.0001" class="field-input" placeholder="경도 (예: 106.8856)" value="${golfRuntime.centerLng.toFixed(4)}">
      </div>
      <div class="equal-btn-grid cols-2">
        <button type="button" id="golf-course-save-btn" class="lg-dark lg-mini-btn">지도에 저장</button>
        <button type="button" id="golf-course-cancel-btn" class="secondary-btn sm">취소</button>
      </div>
    `;
    body.appendChild(f);
    f.querySelector('#golf-course-preset')?.addEventListener('change', (e) => {
      const p = POPULAR_COURSES[Number(e.target.value)];
      if (!p) return;
      f.querySelector('#golf-course-name').value = p.name;
      f.querySelector('#golf-course-lat').value = p.lat;
      f.querySelector('#golf-course-lng').value = p.lng;
    });
    f.querySelector('#golf-course-cancel-btn')?.addEventListener('click', () => { golfRuntime.showCourseForm = false; rerender(); });
    f.querySelector('#golf-course-save-btn')?.addEventListener('click', () => {
      const nm = (f.querySelector('#golf-course-name').value || '').trim();
      const lat = Number(f.querySelector('#golf-course-lat').value);
      const lng = Number(f.querySelector('#golf-course-lng').value);
      if (!nm || !Number.isFinite(lat) || !Number.isFinite(lng)) { ctx.showToast?.('골프장 이름과 위치를 입력해 주세요.'); return; }
      data.golfCourses.push({ id: `gc_${Date.now()}`, name: nm, lat, lng });
      golfRuntime.centerLat = lat;
      golfRuntime.centerLng = lng;
      golfRuntime.zoom = 11;
      golfRuntime.showCourseForm = false;
      save(true);
      rerender();
    });
  }

  const mapCard = document.createElement('div');
  mapCard.className = 'golf-map-card';
  body.appendChild(mapCard);

  const mapLat = plotted.length ? (golfRuntime.selectedCourseName && mapByName.get(golfRuntime.selectedCourseName)?.lat || plotted[0].lat) : 22.0;
  const mapLng = plotted.length ? (golfRuntime.selectedCourseName && mapByName.get(golfRuntime.selectedCourseName)?.lng || plotted[0].lng) : 116.0;
  const mapZ = plotted.length ? Math.min(golfRuntime.zoom, 12) : 4;

  mountSlippyMap(mapCard, {
    lat: mapLat,
    lng: mapLng,
    zoom: mapZ,
    style: golfRuntime.mapStyle === 'satellite' ? 'street' : golfRuntime.mapStyle,
    height: 290,
    markers: plotted.map((c, idx) => ({
      lat: Number(c.lat),
      lng: Number(c.lng),
      color: c.name === golfRuntime.selectedCourseName ? '#dc2626' : '#15803d',
      short: String(idx + 1),
      label: c.name.slice(0, 14),
      selected: c.name === golfRuntime.selectedCourseName,
      radius: 13,
      onClick: () => { golfRuntime.selectedCourseName = c.name; rerender(); },
    })),
    onViewChange: (lat, lng, z) => { golfRuntime.centerLat = lat; golfRuntime.centerLng = lng; golfRuntime.zoom = z; },
  });

  topActions.querySelector('#golf-add-course-btn')?.addEventListener('click', () => { golfRuntime.showCourseForm = !golfRuntime.showCourseForm; rerender(); });
  topActions.querySelector('#golf-fit-courses-btn')?.addEventListener('click', () => {
    golfRuntime.selectedCourseName = '';
    golfRuntime.centerLat = 22.5;
    golfRuntime.centerLng = 116.5;
    golfRuntime.zoom = 4;
    rerender();
  });

  const listWrap = document.createElement('div');
  listWrap.className = 'golf-list-stack';
  if (!courses.length) {
    listWrap.innerHTML = `<div class="study-card"><div class="muted-small">아직 저장된 라운딩 골프장이 없습니다. 위 <strong>[+ 라운딩 골프장 추가]</strong>를 누르거나 <strong>[스코어 로그북]</strong>에 라운딩을 기록하면 지도에 발자국 핀이 자동으로 찍힙니다.</div></div>`;
  } else {
    for (const c of courses) {
      const avg = c.visits > 0 && c.sum > 0 ? (c.sum / c.visits).toFixed(1) : '-';
      const row = document.createElement('div');
      row.className = `study-card golf-venue-row${golfRuntime.selectedCourseName === c.name ? ' active' : ''}`;
      row.innerHTML = `
        <div class="set-card-head">
          <strong>${esc(c.name)}</strong>
          <span class="collection-pill">${c.visits}회 방문</span>
        </div>
        <div class="muted-small">최고 타수: ${c.best ?? '-'} · 평균: ${avg} · 최근: ${c.lastDate || '-'}</div>
        <div class="equal-btn-grid cols-2">
          <button type="button" class="secondary-btn sm" data-focus="${esc(c.name)}">지도에서 보기</button>
          <a class="secondary-btn sm" style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.name)}" target="_blank" rel="noopener">길찾기 열기</a>
        </div>
      `;
      row.querySelector('[data-focus]')?.addEventListener('click', () => {
        golfRuntime.selectedCourseName = c.name;
        if (c.lat && c.lng) { golfRuntime.centerLat = Number(c.lat); golfRuntime.centerLng = Number(c.lng); golfRuntime.zoom = 12; }
        rerender();
      });
      listWrap.appendChild(row);
    }
  }
  body.appendChild(listWrap);
}

function renderGolfzonFinder(body, data, unit, rerender, ctx) {
  const regBar = document.createElement('div');
  regBar.className = 'equal-pill-grid cols-5';
  const btns = [
    { id: 'gps', label: '내 주변(GPS)' },
    { id: 'seoul', label: '서울·수도권' },
    { id: 'hcmc', label: '호치민' },
    { id: 'hanoi', label: '하노이' },
    { id: 'busan', label: '부산·경남' },
  ];
  for (const r of btns) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `study-pill sub${golfRuntime.golfzonRegion === r.id ? ' active' : ''}`;
    b.textContent = r.label;
    b.addEventListener('click', async () => {
      golfRuntime.golfzonRegion = r.id;
      if (r.id === 'gps') {
        if (!navigator.geolocation) { ctx.showToast?.('이 기기는 위치 측정을 지원하지 않습니다.'); return; }
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            golfRuntime.centerLat = pos.coords.latitude;
            golfRuntime.centerLng = pos.coords.longitude;
            golfRuntime.gpsLat = pos.coords.latitude;
            golfRuntime.gpsLng = pos.coords.longitude;
            golfRuntime.zoom = 13;
            await fetchNearbyGolfzon(pos.coords.latitude, pos.coords.longitude, '');
            rerender();
          },
          () => ctx.showToast?.('위치 권한을 허용해 주세요.'),
          { enableHighAccuracy: true, timeout: 10000 }
        );
      } else {
        const pr = REGION_PRESETS[r.id];
        golfRuntime.centerLat = pr.lat;
        golfRuntime.centerLng = pr.lng;
        golfRuntime.zoom = pr.zoom;
        await fetchNearbyGolfzon(pr.lat, pr.lng, '');
        rerender();
      }
    });
    regBar.appendChild(b);
  }
  body.appendChild(regBar);

  const searchForm = document.createElement('form');
  searchForm.className = 'golf-search-row';
  searchForm.innerHTML = `
    <input id="golfzon-search-input" type="text" class="field-input" placeholder="지역명·골프존 지점명 검색 (예: 강남 골프존, 호치민 골프)">
    <button type="submit" class="lg-dark lg-mini-btn">검색</button>
  `;
  searchForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = (searchForm.querySelector('#golfzon-search-input').value || '').trim();
    if (!q) return;
    await fetchNearbyGolfzon(golfRuntime.centerLat, golfRuntime.centerLng, q);
    rerender();
  });
  body.appendChild(searchForm);

  const mapCard = document.createElement('div');
  mapCard.className = 'golf-map-card';
  body.appendChild(mapCard);

  mountSlippyMap(mapCard, {
    lat: golfRuntime.centerLat,
    lng: golfRuntime.centerLng,
    zoom: golfRuntime.zoom,
    style: 'street',
    height: 270,
    markers: golfRuntime.golfzonItems.map((it, idx) => ({
      lat: it.lat,
      lng: it.lng,
      color: /스크린/.test(it.type) ? '#1e40af' : '#15803d',
      short: String(idx + 1),
      label: it.name.slice(0, 14),
      radius: 12,
      onClick: () => { golfRuntime.centerLat = it.lat; golfRuntime.centerLng = it.lng; rerender(); },
    })),
    onViewChange: (lat, lng, z) => { golfRuntime.centerLat = lat; golfRuntime.centerLng = lng; golfRuntime.zoom = z; },
  });

  const srcBadge = document.createElement('div');
  srcBadge.className = 'muted-small';
  srcBadge.textContent = golfRuntime.golfzonLoading ? '주변 골프존·스크린골프장을 찾는 중...' : `표시 기준: ${golfRuntime.golfzonSourceLabel}`;
  body.appendChild(srcBadge);

  const list = document.createElement('div');
  list.className = 'golf-list-stack';
  const refLat = golfRuntime.gpsLat ?? golfRuntime.centerLat;
  const refLng = golfRuntime.gpsLng ?? golfRuntime.centerLng;
  golfRuntime.golfzonItems.forEach((it, idx) => {
    const dM = haversineM(refLat, refLng, it.lat, it.lng);
    const dTxt = dM >= 1000 ? `${(dM / 1000).toFixed(1)} km` : fmtDist(dM, unit);
    const card = document.createElement('div');
    card.className = 'study-card golf-venue-row';
    card.innerHTML = `
      <div class="set-card-head">
        <strong>${idx + 1}. ${esc(it.name)}</strong>
        <span class="collection-pill">${esc(it.type)} · ${dTxt}</span>
      </div>
      ${it.addr ? `<div class="muted-small">${esc(it.addr)}</div>` : ''}
      <div class="equal-btn-grid cols-2">
        <a class="secondary-btn sm" style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center" href="https://www.google.com/maps/dir/?api=1&destination=${it.lat},${it.lng}" target="_blank" rel="noopener">구글 지도 길찾기</a>
        <button type="button" class="secondary-btn sm" data-log-screen="${idx}">이곳 스코어 기록</button>
      </div>
    `;
    card.querySelector('[data-log-screen]')?.addEventListener('click', () => {
      golfRuntime.mode = 'logbook';
      golfRuntime.showRoundForm = true;
      golfRuntime.editRoundId = null;
      golfRuntime._prefillCourse = { name: it.name, lat: it.lat, lng: it.lng, type: /스크린/.test(it.type) ? 'screen' : 'field' };
      rerender();
    });
    list.appendChild(card);
  });
  body.appendChild(list);
}

function renderLogbook(body, data, unit, save, rerender, ctx) {
  const filterBar = document.createElement('div');
  filterBar.className = 'equal-pill-grid cols-4';
  for (const fl of [
    { id: 'all', label: '전체 기록' },
    { id: 'field', label: '필드 라운딩' },
    { id: 'screen', label: '골프존 스크린' },
    { id: 'clubs', label: '내 클럽 거리표' },
  ]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `study-pill sub${golfRuntime.logFilter === fl.id ? ' active' : ''}`;
    b.textContent = fl.label;
    b.addEventListener('click', () => { golfRuntime.logFilter = fl.id; rerender(); });
    filterBar.appendChild(b);
  }
  body.appendChild(filterBar);

  if (golfRuntime.logFilter === 'clubs') {
    const card = document.createElement('div');
    card.className = 'study-card';
    card.innerHTML = `<div class="set-card-head"><strong>내 클럽별 평균 비거리 (${unit === 'yd' ? '야드' : '미터'})</strong><span class="muted-small">거리 측정기 클럽 추천에 즉시 반영</span></div>`;
    const grid = document.createElement('div');
    grid.className = 'golf-club-grid';
    for (const c of data.golfClubs) {
      if (c.name === 'Putter') continue;
      const val = unit === 'yd' ? Math.round(Number(c.carryM) * YD_PER_M) : Math.round(Number(c.carryM));
      const row = document.createElement('label');
      row.className = 'golf-club-row';
      row.innerHTML = `<strong>${esc(c.name)}</strong><input type="number" min="10" max="380" value="${val}" data-cid="${esc(c.id)}" class="field-input"><span>${unit}</span>`;
      grid.appendChild(row);
    }
    card.appendChild(grid);
    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'lg-dark lg-mini-btn';
    saveBtn.style.marginTop = '10px';
    saveBtn.textContent = '클럽 거리표 저장';
    saveBtn.addEventListener('click', () => {
      grid.querySelectorAll('input[data-cid]').forEach((inp) => {
        const club = data.golfClubs.find((x) => x.id === inp.dataset.cid);
        if (!club) return;
        const v = Number(inp.value);
        if (Number.isFinite(v) && v >= 10) club.carryM = unit === 'yd' ? Math.round(v / YD_PER_M) : Math.round(v);
      });
      save(true);
      ctx.showToast?.('클럽 거리표를 저장했습니다.');
    });
    card.appendChild(saveBtn);
    body.appendChild(card);
    return;
  }

  const allRounds = (data.golfRounds || []).slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const filtered = allRounds.filter((r) => golfRuntime.logFilter === 'all' ? true : (r.type || 'field') === golfRuntime.logFilter);
  const scored = filtered.filter((r) => Number(r.totalScore) > 0);
  const avgScore = scored.length ? (scored.reduce((s, r) => s + Number(r.totalScore), 0) / scored.length).toFixed(1) : '-';
  const bestScore = scored.length ? Math.min(...scored.map((r) => Number(r.totalScore))) : '-';
  const puttRows = filtered.filter((r) => Number(r.totalPutts) > 0);
  const avgPutts = puttRows.length ? (puttRows.reduce((s, r) => s + Number(r.totalPutts), 0) / puttRows.length).toFixed(1) : '-';

  const stats = document.createElement('div');
  stats.className = 'golf-metric-grid cols-4';
  stats.innerHTML = `
    <div class="golf-metric-card"><small>총 라운드</small><strong>${filtered.length}회</strong></div>
    <div class="golf-metric-card primary"><small>평균 타수</small><strong>${avgScore}</strong></div>
    <div class="golf-metric-card"><small>베스트</small><strong>${bestScore}</strong></div>
    <div class="golf-metric-card"><small>평균 퍼트</small><strong>${avgPutts}</strong></div>
  `;
  body.appendChild(stats);

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'lg-shell lg-btn-pill full';
  addBtn.innerHTML = `<span class="lg-dark lg-pill-in center">${golfRuntime.showRoundForm ? '입력 창 닫기' : '+ 새 스코어 로그북 기록'}</span>`;
  addBtn.addEventListener('click', () => {
    golfRuntime.showRoundForm = !golfRuntime.showRoundForm;
    golfRuntime.editRoundId = null;
    if (golfRuntime.showRoundForm && !golfRuntime.roundDraftHoles) golfRuntime.roundDraftHoles = makeDefaultHoles();
    rerender();
  });
  body.appendChild(addBtn);

  if (golfRuntime.showRoundForm) {
    const pre = golfRuntime._prefillCourse || {};
    const editing = golfRuntime.editRoundId ? allRounds.find((r) => r.id === golfRuntime.editRoundId) : null;
    if (!golfRuntime.roundDraftHoles) golfRuntime.roundDraftHoles = editing?.holes ? editing.holes.map((h) => ({ ...h })) : makeDefaultHoles();
    const today = new Date().toISOString().slice(0, 10);

    const form = document.createElement('div');
    form.className = 'study-card golf-form-card';
    form.innerHTML = `
      <strong>${editing ? '스코어 기록 수정' : '새 스코어 기록'}</strong>
      <div class="equal-btn-grid cols-2">
        <select id="gr-type" class="field-input">
          <option value="field"${(editing?.type || pre.type) !== 'screen' ? ' selected' : ''}>필드 라운딩</option>
          <option value="screen"${(editing?.type || pre.type) === 'screen' ? ' selected' : ''}>골프존 스크린</option>
        </select>
        <input id="gr-date" type="date" class="field-input" value="${esc(editing?.date || today)}">
      </div>
      <input id="gr-course" type="text" class="field-input" placeholder="골프장 · 스크린 지점명" value="${esc(editing?.course || pre.name || '')}">
      <div class="equal-btn-grid cols-2">
        <input id="gr-score" type="number" min="40" max="180" class="field-input" placeholder="총 타수 (예: 88)" value="${editing?.totalScore || ''}">
        <input id="gr-putts" type="number" min="10" max="90" class="field-input" placeholder="총 퍼트 수 (예: 33)" value="${editing?.totalPutts || ''}">
      </div>
      <input id="gr-mates" type="text" class="field-input" placeholder="동반자 (선택)" value="${esc(editing?.companions || '')}">
      <input id="gr-memo" type="text" class="field-input" placeholder="라운드 메모 (날씨, 그린 속도, 아쉬운 홀 등)" value="${esc(editing?.memo || '')}">
      <button type="button" id="gr-toggle-18" class="secondary-btn sm">${golfRuntime.holeByHole ? '18홀 세부 스코어카드 접기' : '18홀 홀별 스코어카드 펼치기'}</button>
      <div id="gr-18-wrap" class="${golfRuntime.holeByHole ? '' : 'hidden'}"></div>
      <div class="equal-btn-grid cols-2" style="margin-top:6px">
        <button type="button" id="gr-save-btn" class="lg-dark lg-mini-btn">로그북 저장</button>
        <button type="button" id="gr-cancel-btn" class="secondary-btn sm">취소</button>
      </div>
    `;
    body.appendChild(form);

    const w18 = form.querySelector('#gr-18-wrap');
    const render18 = () => {
      const hs = golfRuntime.roundDraftHoles;
      const outPar = hs.slice(0, 9).reduce((s, h) => s + Number(h.par), 0);
      const outSc = hs.slice(0, 9).reduce((s, h) => s + Number(h.score), 0);
      const inPar = hs.slice(9).reduce((s, h) => s + Number(h.par), 0);
      const inSc = hs.slice(9).reduce((s, h) => s + Number(h.score), 0);
      const totPutt = hs.reduce((s, h) => s + Number(h.putts), 0);
      w18.innerHTML = `
        <div class="golf-18-scroll">
          <table class="golf-18-table">
            <thead><tr><th>홀</th><th>파</th><th>타수</th><th>퍼트</th></tr></thead>
            <tbody>
              ${hs.map((h, i) => `
                <tr>
                  <td>${h.hole}</td>
                  <td><input type="number" min="3" max="5" value="${h.par}" data-hi="${i}" data-hf="par"></td>
                  <td><input type="number" min="1" max="15" value="${h.score}" data-hi="${i}" data-hf="score"></td>
                  <td><input type="number" min="0" max="8" value="${h.putts}" data-hi="${i}" data-hf="putts"></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        <div class="muted-small" style="margin-top:4px">전반 ${outSc}(Par ${outPar}) · 후반 ${inSc}(Par ${inPar}) · 합계 <strong>${outSc + inSc}타</strong> (퍼트 ${totPutt})</div>
      `;
      w18.querySelectorAll('input[data-hi]').forEach((inp) => {
        inp.addEventListener('change', () => {
          const i = Number(inp.dataset.hi);
          golfRuntime.roundDraftHoles[i][inp.dataset.hf] = Math.max(0, Number(inp.value) || 0);
          const scTot = golfRuntime.roundDraftHoles.reduce((s, h) => s + Number(h.score), 0);
          const ptTot = golfRuntime.roundDraftHoles.reduce((s, h) => s + Number(h.putts), 0);
          form.querySelector('#gr-score').value = scTot;
          form.querySelector('#gr-putts').value = ptTot;
          render18();
        });
      });
    };
    if (golfRuntime.holeByHole) render18();

    form.querySelector('#gr-toggle-18')?.addEventListener('click', () => {
      golfRuntime.holeByHole = !golfRuntime.holeByHole;
      w18.classList.toggle('hidden', !golfRuntime.holeByHole);
      form.querySelector('#gr-toggle-18').textContent = golfRuntime.holeByHole ? '18홀 세부 스코어카드 접기' : '18홀 홀별 스코어카드 펼치기';
      if (golfRuntime.holeByHole) render18();
    });
    form.querySelector('#gr-cancel-btn')?.addEventListener('click', () => {
      golfRuntime.showRoundForm = false;
      golfRuntime.editRoundId = null;
      golfRuntime._prefillCourse = null;
      rerender();
    });
    form.querySelector('#gr-save-btn')?.addEventListener('click', () => {
      const course = (form.querySelector('#gr-course').value || '').trim();
      const totalScore = Number(form.querySelector('#gr-score').value || 0);
      const totalPutts = Number(form.querySelector('#gr-putts').value || 0);
      if (!course || totalScore <= 0) { ctx.showToast?.('골프장 이름과 총 타수를 입력해 주세요.'); return; }
      const matchPreset = POPULAR_COURSES.find((p) => p.name.toLowerCase().includes(course.toLowerCase()) || course.toLowerCase().includes(p.name.toLowerCase()));
      const rec = {
        id: editing?.id || `gr_${Date.now()}`,
        type: form.querySelector('#gr-type').value,
        date: form.querySelector('#gr-date').value || today,
        course,
        lat: editing?.lat || pre.lat || matchPreset?.lat || null,
        lng: editing?.lng || pre.lng || matchPreset?.lng || null,
        totalScore,
        totalPutts,
        companions: (form.querySelector('#gr-mates').value || '').trim(),
        memo: (form.querySelector('#gr-memo').value || '').trim(),
        holes: golfRuntime.holeByHole ? golfRuntime.roundDraftHoles.map((h) => ({ ...h })) : (editing?.holes || null),
      };
      if (editing) {
        const idx = data.golfRounds.findIndex((r) => r.id === editing.id);
        if (idx >= 0) data.golfRounds[idx] = rec;
      } else {
        data.golfRounds.push(rec);
      }
      golfRuntime.showRoundForm = false;
      golfRuntime.editRoundId = null;
      golfRuntime._prefillCourse = null;
      golfRuntime.roundDraftHoles = null;
      save(true);
      ctx.showToast?.('스코어 로그북에 저장했습니다.');
      rerender();
    });
  }

  const list = document.createElement('div');
  list.className = 'golf-list-stack';
  if (!filtered.length) {
    list.innerHTML = `<div class="study-card"><div class="muted-small">저장된 스코어 기록이 없습니다. 위 <strong>[+ 새 스코어 로그북 기록]</strong>을 눌러 필드·골프존 스크린 라운딩을 남겨 보세요.</div></div>`;
  } else {
    for (const r of filtered) {
      const card = document.createElement('div');
      card.className = 'study-card golf-venue-row';
      const parDelta = Number(r.totalScore) - 72;
      const deltaTxt = parDelta === 0 ? 'E' : (parDelta > 0 ? `+${parDelta}` : `${parDelta}`);
      card.innerHTML = `
        <div class="set-card-head">
          <div>
            <span class="collection-pill">${r.type === 'screen' ? '골프존' : '필드'}</span>
            <strong style="margin-left:6px">${esc(r.course)}</strong>
          </div>
          <strong class="golf-score-big">${r.totalScore}타 (${deltaTxt})</strong>
        </div>
        <div class="muted-small">${esc(r.date || '')} · 퍼트 ${r.totalPutts || '-'}${r.companions ? ` · 동반: ${esc(r.companions)}` : ''}</div>
        ${r.memo ? `<div class="study-phrase-mean">${esc(r.memo)}</div>` : ''}
        <div class="equal-btn-grid cols-2">
          <button type="button" class="secondary-btn sm" data-edit-r="${esc(r.id)}">수정</button>
          <button type="button" class="danger-btn sm" data-del-r="${esc(r.id)}">삭제</button>
        </div>
      `;
      card.querySelector('[data-edit-r]')?.addEventListener('click', () => {
        golfRuntime.editRoundId = r.id;
        golfRuntime.showRoundForm = true;
        golfRuntime.holeByHole = Array.isArray(r.holes) && r.holes.length === 18;
        golfRuntime.roundDraftHoles = golfRuntime.holeByHole ? r.holes.map((h) => ({ ...h })) : makeDefaultHoles();
        rerender();
      });
      card.querySelector('[data-del-r]')?.addEventListener('click', () => {
        if (!confirm(`"${r.course}" (${r.date}) 기록을 삭제할까요?`)) return;
        data.golfRounds = (data.golfRounds || []).filter((x) => x.id !== r.id);
        save(true);
        rerender();
      });
      list.appendChild(card);
    }
  }
  body.appendChild(list);
}
