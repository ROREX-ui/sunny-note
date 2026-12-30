/** Main application controller for SNotes iPad (Samsung Notes-style web app). */
import {
  PAGE_W, PAGE_H, TEMPLATES, BACKGROUNDS, FOLDER_COLORS, PEN_COLORS, HL_COLORS, COLOR_FAMILIES,
  DEFAULT_CATEGORIES, ensureDefaultCategories,
  uid, isDarkBg, makePage, canUseLocalStorage, loadStateSync, loadState, saveState, saveStateSync, wipeAllLocalState,
  IS_CLEAN_STANDALONE, saveLocalMediaRecording, loadLocalMediaRecordings, deleteLocalMediaRecording,
  formatRelativeDate, plainTextFromHtml,
} from './store.js?v=353';
import {
  setupCanvas, drawTemplate, drawStroke, renderPageStrokes,
  getStrokeBBox, invalidateStrokeBBox, unionBBoxes, clearCanvasRegion,
  createLiveStrokeState, drawLiveStrokeStep, redrawCanvasRegion,
  capsuleBBox, strokeHitsCapsule, splitStrokeByCapsule, punchEraserCapsule,
  strokeHitsCircle, splitStrokeByCircle, pointInPolygon, getStrokesBounds, renderNoteThumbnail,
} from './ink.js?v=353';
import { straightenLine, recognizeNeatShape } from './shapes.js?v=353';
import {
  APP_VERSION, APP_BUILD_ID, DEFAULT_SPEECH_LANGS, SPEECH_LANG_CATALOG,
  resolveEffectiveLang, defaultSpeechCodeForLang, speechItemLabel, trKo, tStr, applyDomTranslations,
  normalizeVjCode, lookupVjFlight, vjRouteDisplay, parseRosterTextLines,
  MAJOR_FLIGHT_ROUTES, IATA_TO_ICAO_MAP, parseExpenseOcrText,
  collectNoteCheckTodos, toggleNoteCheckInHtml, removeNoteCheckInHtml,
  generateIcsContent, generateSingleAlarmIcs, parseIcsContent, buildNotebookLmMarkdown,
  buildTodayBriefing, buildFxInvestmentBriefing,
  EXPENSE_CATEGORIES, MEAL_SLOTS, FOOD_CATEGORY_TABS, FOOD_CALORIE_PRESETS,
  catDisplayLabel, foodGroupDisplay, foodDisplayName,
  inferFoodTags, analyzeChildNutrition, convertToKrw,
} from './extras.js?v=353';
import { STUDY_SUBJECTS, DEFAULT_STUDY_LINKS } from './study_data.js?v=353';
import {
  VOCAB_CATEGORIES, getVocabItemsForSubject, getVocabTotalCount, getVocabCountsByCategory,
} from './vocab_bank.js?v=353';
import { renderStudyTracingPane } from './study_tracing.js?v=353';
import { renderGolfPane, stopGolfResources } from './golf.js?v=353';

const PEN_LABELS = { fountain: '납작 만년필', ballpoint: '볼펜', pencil: '연필', brush: '붓펜' };
const CARD_COLOR_PAGES = [
  ['#ef3b2d', '#ffbe2e', '#ffee1f', '#2ad5b6', '#2f9df4', '#1857eb', '#7b2bf9', '#1f242d'],
  ['#232832', '#0e3b94', '#157340', '#9e1c1c', '#8d5524', '#007987', '#4b1aa6', '#697386'],
  ['#ffe047', '#a8f07e', '#8ce0ff', '#ffb6d9', '#ffd093', '#d7b8ff', '#fabbb9', '#b6cefa'],
];

const state = {
  data: null,
  filter: 'dashboard',    // dashboard | all | schedule | todo | favorites | recordings | video | voice | info | trash | folder:<id>
  infoSubTab: 'fx',       // fx | flight | expense | calorie
  selectedFlightRoute: 'HAN-ICN',
  studySubject: 'en',
  studyMode: 'mindmap',
  studyQuizState: {},
  studyExplainOpen: {},
  mmExpanded: {},
  selectedCatId: null,
  catColorDraft: '#1e64e8',
  lastAutoExpenseId: null,
  expYear: new Date().getFullYear(),
  expMonth: new Date().getMonth() + 1,
  calLogDate: (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  })(),
  calMealSlot: 'breakfast',
  calFoodGroup: '한식',
  calSearchQuery: '',
  recTabMode: 'audio',
  pomo: { totalSec: 1500, remainSec: 1500, running: false, timerId: null, phase: 'focus', taskTitle: '' },
  alarm: { timerId: null, activeItem: null, snoozedUntil: {} },
  lockPinTarget: null,
  shareTarget: null,
  shareDraftPerm: 'edit',
  incomingShares: [],
  outgoingShares: [],
  lastSyncAt: 0,
  fxRefreshing: false,
  flightTrackLast: null,
  search: '',
  activeNoteId: null,
  activeRecordingId: null,
  activePageIndex: 0,
  tool: 'pen',            // keyboard | pen | highlighter | eraser | lasso
  readingMode: false,
  penCardOpen: false,
  cardColorPage: 0,
  cardFavOpen: false,
  zoomOverride: null,     // null = auto fit
  currentScale: 1,
  openPopover: null,
  undoStacks: new Map(),  // pageId -> array of stroke snapshots
  redoStacks: new Map(),
  pdfImgCache: new Map(), // dataUrl -> HTMLImageElement
  lasso: null,            // { pageId, ids: Set<string>, bounds, action }
  ruler: {
    open: false,
    x: null,
    y: null,
    angleDeg: 0,
    width: 740,
    height: 76,
    activeEdge: null,
  },
  easyPad: {
    open: false,
    x: 62,
    y: 236,
    w: 96,
    h: 48,
    strokes: [],
    drawing: false,
    curPoints: null,
    timer: null,
  },
  find: { open: false, query: '', hits: [], idx: -1 },
  audio: { open: false, recording: false, mediaRecorder: null, chunks: [], startTs: 0, timerId: null, playingId: null, audioEl: null },
  templateDraft: { template: 'lined', background: '#ffffff' },
  folderColorDraft: FOLDER_COLORS[0],
  confirmCallback: null,
  saveTimer: null,
  toastTimer: null,
  recordings: [],
  transcribeLang: 'auto',
  resolvedApiBase: null,
  serverReachable: null,
  sandboxBannerDismissed: false,
  unsyncedNoteIds: new Set(),
  needFullServerSync: false,
  lang: 'ko',
  calYear: new Date().getFullYear(),
  calMonth: new Date().getMonth() + 1,
  selectedDate: (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  })(),
  schModalKind: 'flight',
  schModalTab: 'schedule', // 'schedule' | 'duty'
  schBackTarget: null,
  rosterReturnModalId: null,
  categoryTargetNoteId: null,
  pendingAssignFolderToNoteId: null,
  editingSchId: null,
  rosterImageDataUrl: '',
  rosterImageName: '',
  gdocMeta: null,
  deferredInstallPrompt: null,
  pendingSwWorker: null,
  quickRec: {
    active: false,
    mode: 'browser', // 'browser' | 'host'
    mediaKind: 'audio', // 'audio' | 'video'
    id: null,
    title: '',
    mimeType: 'audio/webm',
    startTs: 0,
    timerId: null,
    mediaRecorder: null,
    stream: null,
    wakeLock: null,
    keepAudioCtx: null,
    localChunks: [],
    uploadQueue: Promise.resolve(),
    transcribingIds: new Set(),
  },
};

const GITHUB_PAGES_BASE = 'https://rorex-ui.github.io/sunny-note';
const KNOWN_TUNNEL_BASE = 'https://lap-guam-mambo-employers.trycloudflare.com';
const IS_LOCAL_APK_SERVER = typeof window !== 'undefined' && !!window.__SUNNY_LOCAL_APK_SERVER__;
const IS_STRICT_DEVICE_ONLY = IS_CLEAN_STANDALONE && !IS_LOCAL_APK_SERVER;
const OPEN_VIEW_KEY = IS_CLEAN_STANDALONE ? 'sunny_open_view_clean_v1' : 'sunny_open_view_v1';

function apiBase() {
  if (state.resolvedApiBase !== null) return state.resolvedApiBase;
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    return '';
  }
  return KNOWN_TUNNEL_BASE;
}

function apiUrl(path) {
  return apiBase() + path;
}

function updateSandboxBanner() {
  const banner = $('sandbox-warning-banner');
  if (banner) {
    if (state.sandboxBannerDismissed) {
      banner.classList.add('hidden');
    } else {
      const restricted = !canUseLocalStorage() && state.serverReachable === false;
      banner.classList.toggle('hidden', !restricted);
    }
  }
  updateSaveStatusUI();
}

async function resolveApiBase(isRetry = false) {
  // Complete isolation for clean daughter standalone builds: NEVER touch father's LAN/tunnel server!
  if (IS_CLEAN_STANDALONE && !IS_LOCAL_APK_SERVER) {
    state.resolvedApiBase = '';
    state.serverReachable = false;
    updateSandboxBanner();
    return null;
  }
  const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
  const isOpaque = !isHttp || !canUseLocalStorage();
  const candidates = IS_LOCAL_APK_SERVER ? [''] : [];
  if (!IS_LOCAL_APK_SERVER) {
    if (isHttp) {
      candidates.push('');
    }
    candidates.push(
      KNOWN_TUNNEL_BASE,
      'http://192.168.55.21:18890',
      'http://localhost:18890',
      'https://192.168.55.21:18891',
    );
  }
  const uniq = [...new Set(candidates)];
  const probes = uniq.map(async (base) => {
    const ctrl = new AbortController();
    const isTunnel = base.startsWith('https://') && base.includes('trycloudflare.com');
    const timeoutMs = isTunnel ? 4000 : (isOpaque ? 2200 : 1400);
    const tid = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(`${base}/api/health`, { signal: ctrl.signal });
      if (res.ok) return base;
      throw new Error('not ok');
    } finally {
      clearTimeout(tid);
    }
  });
  try {
    const winner = await Promise.any(probes);
    state.resolvedApiBase = winner;
    state.serverReachable = true;
    updateSandboxBanner();
    return winner;
  } catch (_) {
    state.serverReachable = false;
    state.resolvedApiBase = isHttp ? '' : KNOWN_TUNNEL_BASE;
    updateSandboxBanner();
    if (!isRetry && isOpaque) {
      setTimeout(async () => {
        if (state.serverReachable) return;
        await resolveApiBase(true);
        if (state.serverReachable) {
          try {
            const r = await fetch(apiUrl('/api/ui-state'));
            if (r.ok) {
              const p = await r.json();
              if (p?.state && Array.isArray(p.state.notes)) {
                state.data = mergeAppStates(state.data, p.state);
                saveState(state.data);
              }
            }
          } catch (_) {}
          await loadRecordingsFromServer();
          fetchMcpBundleMeta();
          renderHome();
        }
      }, 1200);
    }
    return state.resolvedApiBase;
  }
}

function parseHashView() {
  const raw = (location.hash || '').replace(/^#/, '');
  if (!raw) return null;
  if (raw === 'home') return { mode: 'home' };
  const params = new URLSearchParams(raw);
  const noteId = params.get('note');
  if (noteId) {
    const pageIdx = parseInt(params.get('page') || '0', 10);
    return { mode: 'note', noteId, pageIdx: Number.isFinite(pageIdx) && pageIdx >= 0 ? pageIdx : 0 };
  }
  const recId = params.get('rec');
  if (recId) return { mode: 'rec', recId };
  return null;
}

function persistOpenViewLock() {
  const scroller = $('pages-scroll');
  let scrollRatioY = 0;
  let scrollRatioX = 0;
  if (scroller && $('editor-view')?.classList.contains('active')) {
    scrollRatioY = scroller.scrollHeight > 0
      ? (scroller.scrollTop + scroller.clientHeight * 0.5) / scroller.scrollHeight
      : 0;
    scrollRatioX = scroller.scrollWidth > 0
      ? (scroller.scrollLeft + scroller.clientWidth * 0.5) / scroller.scrollWidth
      : 0;
  }
  const lock = {
    openNoteId: state.activeNoteId || null,
    openPageIndex: state.activePageIndex || 0,
    openRecordingId: state.activeRecordingId || null,
    openZoomOverride: state.zoomOverride,
    openScrollRatioY: Number(scrollRatioY.toFixed(5)),
    openScrollRatioX: Number(scrollRatioX.toFixed(5)),
    updatedAt: Date.now(),
  };
  if (state.data?.prefs) {
    state.data.prefs.lastTool = state.tool;
    state.data.prefs.openNoteId = lock.openNoteId;
    state.data.prefs.openPageIndex = lock.openPageIndex;
    state.data.prefs.openRecordingId = lock.openRecordingId;
    state.data.prefs.openZoomOverride = lock.openZoomOverride;
    state.data.prefs.openScrollRatioY = lock.openScrollRatioY;
    state.data.prefs.openScrollRatioX = lock.openScrollRatioX;
  }
  try {
    const json = JSON.stringify(lock);
    try { localStorage.setItem(OPEN_VIEW_KEY, json); } catch (_) { /* ignore */ }
    try { sessionStorage.setItem(OPEN_VIEW_KEY, json); } catch (_) { /* ignore */ }
  } catch (_) { /* ignore */ }
  try {
    let nextHash = '#home';
    if (lock.openNoteId) {
      nextHash = `#note=${encodeURIComponent(lock.openNoteId)}&page=${lock.openPageIndex}`;
    } else if (lock.openRecordingId) {
      nextHash = `#rec=${encodeURIComponent(lock.openRecordingId)}`;
    }
    if (location.hash !== nextHash && typeof history?.replaceState === 'function') {
      history.replaceState(null, '', nextHash);
    }
  } catch (_) { /* ignore */ }
}

function readOpenViewLock() {
  const cands = [];
  for (const getter of [() => localStorage, () => sessionStorage]) {
    try {
      const raw = getter().getItem(OPEN_VIEW_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') cands.push(parsed);
      }
    } catch (_) { /* sandboxed iframe blocks storage property access */ }
  }
  if (!cands.length) return null;
  cands.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  return cands[0];
}

function mergeAppStates(localData, remoteData) {
  const localFresh = !localData || !!localData._isFreshDefault || (localData.savedAt || 0) === 0;
  const remoteValid = remoteData && Array.isArray(remoteData.notes);
  if (localFresh && remoteValid) return remoteData;
  if (!remoteValid) return localData;

  const locNotes = Array.isArray(localData.notes) ? localData.notes : [];
  const remNotes = remoteData.notes;
  const noteMap = new Map();
  const order = [];

  for (const n of remNotes) {
    if (!n || !n.id) continue;
    noteMap.set(n.id, { rem: n, loc: null });
    order.push(n.id);
  }
  for (const n of locNotes) {
    if (!n || !n.id) continue;
    if (noteMap.has(n.id)) {
      noteMap.get(n.id).loc = n;
    } else {
      noteMap.set(n.id, { rem: null, loc: n });
      order.unshift(n.id);
    }
  }

  const mergedNotes = [];
  for (const id of order) {
    const { loc, rem } = noteMap.get(id);
    if (loc && !rem) { mergedNotes.push(loc); continue; }
    if (rem && !loc) { mergedNotes.push(rem); continue; }
    const locTs = loc.updatedAt || 0;
    const remTs = rem.updatedAt || 0;
    const primary = locTs >= remTs ? loc : rem;
    const secondary = locTs >= remTs ? rem : loc;
    const merged = { ...primary };
    if (!merged.title && secondary.title) merged.title = secondary.title;
    mergedNotes.push(merged);
  }
  mergedNotes.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

  const folderMap = new Map();
  for (const f of [...(remoteData.folders || []), ...(localData.folders || [])]) {
    if (f && f.id && !folderMap.has(f.id)) folderMap.set(f.id, f);
  }

  const locSavedAt = localData.savedAt || 0;
  const remSavedAt = remoteData.savedAt || 0;
  const base = locSavedAt >= remSavedAt ? localData : remoteData;
  const other = locSavedAt >= remSavedAt ? remoteData : localData;
  const mergedPrefs = { ...(other.prefs || {}), ...(base.prefs || {}) };
  mergedPrefs.toolColors = { ...(other.prefs?.toolColors || {}), ...(base.prefs?.toolColors || {}) };
  mergedPrefs.toolSizes = { ...(other.prefs?.toolSizes || {}), ...(base.prefs?.toolSizes || {}) };
  mergedPrefs.toolBaseIdx = { ...(other.prefs?.toolBaseIdx || {}), ...(base.prefs?.toolBaseIdx || {}) };

  const mergeById = (arrA, arrB) => {
    const map = new Map();
    for (const item of [...(Array.isArray(arrB) ? arrB : []), ...(Array.isArray(arrA) ? arrA : [])]) {
      if (!item || !item.id) continue;
      const prev = map.get(item.id);
      if (!prev || (item.updatedAt || 0) >= (prev.updatedAt || 0)) map.set(item.id, item);
    }
    return Array.from(map.values());
  };

  return {
    ...base,
    savedAt: Math.max(locSavedAt, remSavedAt),
    folders: Array.from(folderMap.values()),
    notes: mergedNotes,
    schedules: mergeById(localData.schedules, remoteData.schedules),
    todos: mergeById(localData.todos, remoteData.todos),
    expenses: mergeById(localData.expenses, remoteData.expenses),
    mealLogs: mergeById(localData.mealLogs, remoteData.mealLogs),
    fxCache: (localData.fxCache?.updatedAt || 0) >= (remoteData.fxCache?.updatedAt || 0)
      ? (localData.fxCache || remoteData.fxCache || null)
      : (remoteData.fxCache || null),
    customFlights: { ...(other.customFlights || {}), ...(base.customFlights || {}) },
    prefs: mergedPrefs,
  };
}

const $ = (id) => document.getElementById(id);

function showToast(msg, ms = 2200) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => el.classList.add('hidden'), ms);
}

function activeNote() {
  if (!state.data || !state.activeNoteId) return null;
  return state.data.notes.find((n) => n.id === state.activeNoteId) || null;
}

function activePage() {
  const note = activeNote();
  if (!note) return null;
  return note.pages[state.activePageIndex] || note.pages[0] || null;
}

function updateSaveStatusUI(mode = 'saved') {
  const pill = $('topbar-save-pill');
  const ind = $('save-indicator');
  const homeStatus = $('storage-status-home');
  const isBlockedPreview = !canUseLocalStorage() && state.serverReachable === false;
  if (isBlockedPreview) {
    if (pill) {
      pill.className = 'topbar-save-pill preview-warn';
      pill.textContent = trKo(state.lang, '임시 화면 · 사파리로 열기', 'Xem trước · Mở bằng Safari', 'Preview · Open in Safari');
    }
    if (ind) ind.textContent = trKo(state.lang, '임시 화면 (사파리 권장)', 'Xem trước (nên dùng Safari)', 'Preview (Safari advised)');
    if (homeStatus) homeStatus.textContent = tStr(state.lang, 'storage_preview_warn', '미리보기 창 — 사파리 사용 권장');
    return;
  }
  if (mode === 'saving') {
    if (pill) {
      pill.className = 'topbar-save-pill saving';
      pill.textContent = tStr(state.lang, 'save_saving', '자동 저장 중...');
    }
    if (ind) ind.textContent = tStr(state.lang, 'save_saving', '자동 저장 중...');
    if (homeStatus) homeStatus.textContent = tStr(state.lang, 'storage_saving', '자동 저장 중...');
    return;
  }
  if (pill) {
    pill.className = 'topbar-save-pill';
    pill.textContent = tStr(state.lang, 'save_saved', '자동 저장됨');
  }
  if (ind) ind.textContent = tStr(state.lang, 'save_saved', '자동 저장됨');
  if (homeStatus) homeStatus.textContent = tStr(state.lang, 'storage_saved', '기기 내 자동 저장됨');
}

let noteSyncTimers = new Map();
function pushActiveNoteToServer(note, immediate = false, useBeacon = false) {
  if (IS_CLEAN_STANDALONE && !IS_LOCAL_APK_SERVER) return;
  if (!note || !note.id || !state.data) return;
  const noteId = note.id;
  const sendNow = () => {
    let body = '';
    try {
      body = JSON.stringify({
        savedAt: state.data.savedAt || Date.now(),
        note,
        prefs: state.data.prefs,
        force: true,
      });
    } catch (_) { return; }
    const url = apiUrl('/api/ui-state/note');
    const blob = new Blob([body], { type: 'text/plain;charset=UTF-8' });
    const under60k = blob.size < 60000;
    if (useBeacon && under60k && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      try {
        if (navigator.sendBeacon(url, blob)) return;
      } catch (_) { /* fallback to fetch */ }
    }
    try {
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body,
        keepalive: under60k,
      }).then((res) => {
        if (res && res.ok) {
          state.unsyncedNoteIds.delete(noteId);
          state.serverReachable = true;
          updateSandboxBanner();
          updateSaveStatusUI('saved');
        }
      }).catch(() => { /* keep in unsyncedNoteIds for 2s retry */ });
    } catch (_) { /* ignore offline */ }
  };

  const prev = noteSyncTimers.get(noteId);
  if (prev) clearTimeout(prev);
  if (immediate || useBeacon) {
    noteSyncTimers.delete(noteId);
    sendNow();
  } else {
    noteSyncTimers.set(noteId, setTimeout(() => {
      noteSyncTimers.delete(noteId);
      sendNow();
    }, 60));
  }
}

function markDirty(immediate = false, opts = {}) {
  const note = activeNote();
  if (note) note.updatedAt = Date.now();
  persistOpenViewLock();

  // Synchronous 0ms tablet persistence: guarantees zero loss on sudden rotation / WebView teardown
  const syncJson = saveStateSync(state.data);
  const fullSync = !!opts.fullSync || !note;
  if (note) state.unsyncedNoteIds.add(note.id);
  if (fullSync) state.needFullServerSync = true;
  updateSaveStatusUI(syncJson || state.serverReachable ? 'saved' : 'saving');

  clearTimeout(state.saveTimer);
  const runAsync = async () => {
    const ok = await saveState(state.data);
    updateSaveStatusUI(ok || state.serverReachable ? 'saved' : 'saving');
  };
  if (immediate) {
    runAsync();
    if (note) pushActiveNoteToServer(note, true, false);
    if (fullSync) pushUiStateToServer(true, false);
    if (note && note._isShared && note._sharePerm === 'edit' && note._shareCode) {
      fetch(cloudApiUrl('/api/share/update-item'), {
        method: 'POST', headers: authHeaders(),
        body: JSON.stringify({ shareCode: note._shareCode, guestKey: state.data?.prefs?.shareGuestKey || '', title: note.title || '공유 노트', payload: { note }, updatedAt: note.updatedAt || Date.now() }),
      }).catch(() => {});
    }
    if (state.data?.prefs?.authToken) { clearTimeout(window.__sunnyCloudSyncT); window.__sunnyCloudSyncT = setTimeout(() => syncAccountVaultNow(true), 1200); }
  } else {
    state.saveTimer = setTimeout(() => {
      runAsync();
      if (note) pushActiveNoteToServer(note, false, false);
      if (fullSync) pushUiStateToServer(false, false);
      if (state.data?.prefs?.authToken) { clearTimeout(window.__sunnyCloudSyncT); window.__sunnyCloudSyncT = setTimeout(() => syncAccountVaultNow(true), 1500); }
    }, 60);
  }
}

let uiSyncTimer = null;
function pushUiStateToServer(immediate = false, useBeacon = false) {
  if (IS_CLEAN_STANDALONE && !IS_LOCAL_APK_SERVER) return;
  if (!state.data) return;
  const sendNow = () => {
    let body = '';
    try {
      body = JSON.stringify({ savedAt: state.data.savedAt || Date.now(), state: state.data });
    } catch (_) { return; }
    const url = apiUrl('/api/ui-state');
    const blob = new Blob([body], { type: 'text/plain;charset=UTF-8' });
    const under60k = blob.size < 60000;
    // text/plain is CORS-safelisted: avoids OPTIONS preflight for cross-origin preview -> tunnel
    if (useBeacon && under60k && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      try {
        if (navigator.sendBeacon(url, blob)) return;
      } catch (_) { /* fallback to fetch */ }
    }
    try {
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body,
        keepalive: under60k,
      }).then((res) => {
        if (res && res.ok) {
          state.needFullServerSync = false;
          state.unsyncedNoteIds.clear();
          state.serverReachable = true;
          updateSandboxBanner();
          updateSaveStatusUI('saved');
        }
      }).catch(() => { /* keep needFullServerSync for retry */ });
    } catch (_) { /* ignore offline */ }
  };

  clearTimeout(uiSyncTimer);
  if (immediate || useBeacon) {
    sendNow();
  } else {
    uiSyncTimer = setTimeout(sendNow, 120);
  }
}

function flushEmergencySave(commitActiveStroke = false) {
  if (!state.data || window.__sunnySuppressSaveOnWipe) return;
  if (commitActiveStroke && activePointer && activePointer.kind === 'draw'
    && activePointer.stroke && Array.isArray(activePointer.stroke.points)
    && activePointer.stroke.points.length >= 2 && activePointer.page) {
    const exists = activePointer.page.strokes.some((s) => s.id === activePointer.stroke.id);
    if (!exists) {
      activePointer.page.strokes.push(activePointer.stroke);
      const note = activeNote();
      if (note) note.updatedAt = Date.now();
    }
  }
  syncAllPageEditorsToData();
  persistOpenViewLock();
  saveStateSync(state.data);
  saveState(state.data);
  const cur = activeNote();
  if (cur) pushActiveNoteToServer(cur, true, true);
  pushUiStateToServer(true, false);
}

function cloneStrokes(strokes) {
  if (!strokes || strokes.length === 0) return [];
  const out = new Array(strokes.length);
  for (let i = 0; i < strokes.length; i++) {
    const s = strokes[i];
    out[i] = { ...s, points: Array.isArray(s.points) ? s.points.slice() : [] };
  }
  return out;
}

function pushUndo(page) {
  if (!page) return;
  let stack = state.undoStacks.get(page.id);
  if (!stack) { stack = []; state.undoStacks.set(page.id, stack); }
  stack.push(cloneStrokes(page.strokes));
  if (stack.length > 50) stack.shift();
  state.redoStacks.set(page.id, []);
  updateUndoRedoButtons();
}

function updateUndoRedoButtons() {
  const page = activePage();
  const u = page ? (state.undoStacks.get(page.id) || []).length : 0;
  const r = page ? (state.redoStacks.get(page.id) || []).length : 0;
  $('undo-btn').disabled = u === 0;
  $('redo-btn').disabled = r === 0;
}

function doUndo() {
  if (state.readingMode) return;
  const page = activePage();
  if (!page) return;
  const uStack = state.undoStacks.get(page.id) || [];
  if (!uStack.length) return;
  let rStack = state.redoStacks.get(page.id);
  if (!rStack) { rStack = []; state.redoStacks.set(page.id, rStack); }
  rStack.push(cloneStrokes(page.strokes));
  page.strokes = uStack.pop();
  clearLasso();
  redrawPageById(page.id);
  updateUndoRedoButtons();
  markDirty();
}

function doRedo() {
  if (state.readingMode) return;
  const page = activePage();
  if (!page) return;
  const rStack = state.redoStacks.get(page.id) || [];
  if (!rStack.length) return;
  let uStack = state.undoStacks.get(page.id);
  if (!uStack) { uStack = []; state.undoStacks.set(page.id, uStack); }
  uStack.push(cloneStrokes(page.strokes));
  page.strokes = rStack.pop();
  clearLasso();
  redrawPageById(page.id);
  updateUndoRedoButtons();
  markDirty();
}

/* ==================== POPOVERS & MODALS ==================== */
function closePenCard() {
  state.penCardOpen = false;
  $('samsung-pen-card')?.classList.add('hidden');
}

function togglePenCard(force) {
  const next = typeof force === 'boolean' ? force : !state.penCardOpen;
  closePopovers();
  state.penCardOpen = next;
  const card = $('samsung-pen-card');
  if (card) card.classList.toggle('hidden', !next);
  if (next) renderSamsungPenCard();
}

function closePopovers() {
  document.querySelectorAll('.popover').forEach((p) => p.classList.add('hidden'));
  state.openPopover = null;
}

function togglePopover(popId, anchorEl) {
  const pop = $(popId);
  if (!pop) return;
  const isSame = state.openPopover === popId && !pop.classList.contains('hidden');
  closePopovers();
  if (isSame) return;

  pop.classList.remove('hidden');
  state.openPopover = popId;

  const rect = anchorEl.getBoundingClientRect();
  const pw = pop.offsetWidth || 256;
  const ph = pop.offsetHeight || 220;
  const dock = state.data.prefs.dock;
  let left = rect.left + rect.width / 2 - pw / 2;
  let top = rect.bottom + 8;

  if (dock === 'bottom') top = rect.top - ph - 8;
  else if (dock === 'left') { left = rect.right + 8; top = rect.top; }
  else if (dock === 'right') { left = rect.left - pw - 8; top = rect.top; }

  left = Math.max(10, Math.min(window.innerWidth - pw - 10, left));
  top = Math.max(10, Math.min(window.innerHeight - ph - 10, top));
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

function openModal(id) {
  closePopovers();
  $(id).classList.remove('hidden');
}

function closeModal(id, skipReturn = false) {
  const el = $(id);
  if (!el) return;
  el.classList.add('hidden');
  if (id === 'roster-capture-modal' && !skipReturn && state.rosterReturnModalId) {
    const prevId = state.rosterReturnModalId;
    state.rosterReturnModalId = null;
    const prevEl = $(prevId);
    if (prevEl) prevEl.classList.remove('hidden');
  }
  if (id === 'roster-capture-modal' && skipReturn) {
    state.rosterReturnModalId = null;
  }
}

function askConfirm(title, message, okLabel, onConfirm) {
  $('confirm-title').textContent = title;
  $('confirm-message').textContent = message;
  $('confirm-ok-btn').textContent = okLabel || '확인';
  state.confirmCallback = onConfirm;
  openModal('confirm-modal');
}

/* ==================== HOME VIEW RENDERING ==================== */
function getFilteredNotes() {
  const notes = state.data.notes || [];
  let list = notes.filter((n) => {
    if (state.filter === 'trash') return n.trashed;
    if (n.trashed) return false;
    if (state.filter === 'favorites') return n.favorite;
    if (state.filter.startsWith('folder:')) {
      return n.folderId === state.filter.slice(7);
    }
    return true;
  });

  const q = state.search.trim().toLowerCase();
  if (q) {
    list = list.filter((n) => {
      if ((n.title || '').toLowerCase().includes(q)) return true;
      return n.pages.some((p) => plainTextFromHtml(p.html).toLowerCase().includes(q));
    });
  }

  const sortBy = state.data.prefs.sortBy || 'updatedDesc';
  list.sort((a, b) => {
    if (sortBy === 'titleAsc') return (a.title || '').localeCompare(b.title || '', 'ko');
    if (sortBy === 'createdDesc') return (b.createdAt || 0) - (a.createdAt || 0);
    return (b.updatedAt || 0) - (a.updatedAt || 0);
  });
  return list;
}

function isVideoRecording(rec) {
  if (!rec) return false;
  if (rec.mediaKind === 'audio') return false;
  const mt = String(rec.mimeType || '').toLowerCase();
  if (mt.startsWith('audio/')) return false;
  if (rec.mediaKind === 'video' || mt.startsWith('video/')) return true;
  if (typeof rec.id === 'string' && rec.id.startsWith('vid_')) return true;
  return /\.(mp4|mov|m4v)$/i.test(rec.filename || '');
}

function updateBottomNavUI() {
  const dock = $('bottom-nav-dock');
  if (!dock) return;
  const f = state.filter;
  const activeKey = (f === 'schedule' || f === 'todo') ? 'skd'
    : (f === 'video') ? 'video'
      : (f === 'voice' || f === 'recordings') ? 'voice'
        : (f === 'info') ? 'info'
          : (f === 'dashboard') ? 'home'
            : 'note';
  dock.querySelectorAll('.bnav-circle[data-bnav]').forEach((b) => {
    b.classList.toggle('active', b.dataset.bnav === activeKey);
  });
  $('note-sub-new-btn')?.classList.toggle('hidden', activeKey !== 'note');
  const recSub = $('rec-sub-action-btn');
  if (recSub && (activeKey === 'video' || activeKey === 'voice')) {
    const isVidMode = activeKey === 'video';
    const isActiveThis = state.quickRec.active && (isVidMode ? state.quickRec.mediaKind === 'video' : state.quickRec.mediaKind !== 'video');
    recSub.classList.toggle('recording', isActiveThis);
    const rubyLbl = $('rec-ruby-label');
    if (rubyLbl) {
      if (isActiveThis) {
        const elapsed = Math.floor((Date.now() - state.quickRec.startTs) / 1000);
        rubyLbl.textContent = `${isVidMode ? trKo(state.lang, '녹화 중지', 'Dừng quay', 'Stop Video') : trKo(state.lang, '녹음 중지', 'Dừng ghi', 'Stop Audio')} ${fmtRecTime(elapsed)}`;
      } else {
        rubyLbl.textContent = isVidMode
          ? trKo(state.lang, '배면 영상 녹화 시작', 'Bắt đầu quay sau', 'Start Rear Video')
          : trKo(state.lang, '음성 녹음 시작', 'Bắt đầu ghi âm', 'Start Audio Rec');
      }
    }
  }
}

function getCollapsedFoldersMap() {
  if (!state.data?.prefs) return {};
  if (!state.data.prefs.collapsedFolders || typeof state.data.prefs.collapsedFolders !== 'object') {
    state.data.prefs.collapsedFolders = {};
  }
  return state.data.prefs.collapsedFolders;
}

function renderInlineNoteFilters() {
  const bar = $('note-inline-filters');
  const foldAllBtn = $('note-tree-fold-all-btn');
  if (!bar) return;
  const allNotes = state.data.notes || [];
  const activeNotes = allNotes.filter((n) => !n.trashed);
  const favCnt = activeNotes.filter((n) => n.favorite).length;
  const trashCnt = allNotes.filter((n) => n.trashed).length;

  bar.innerHTML = '';
  const makePill = (label, filterVal) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `note-filter-pill${state.filter === filterVal ? ' active' : ''}`;
    b.textContent = label;
    b.addEventListener('click', () => {
      state.filter = filterVal;
      renderHome();
    });
    return b;
  };

  bar.appendChild(makePill(`${tStr(state.lang, 'nav_all', '전체 노트')} (${activeNotes.length})`, 'all'));
  bar.appendChild(makePill(`${tStr(state.lang, 'nav_favorites', '즐겨찾기')} (${favCnt})`, 'favorites'));
  bar.appendChild(makePill(`${tStr(state.lang, 'nav_trash', '휴지통')} (${trashCnt})`, 'trash'));

  const addF = document.createElement('button');
  addF.type = 'button';
  addF.className = 'note-filter-pill add-folder';
  addF.textContent = tStr(state.lang, 'nav_new_folder', '+ 새 폴더');
  addF.addEventListener('click', () => $('new-folder-btn')?.click());
  bar.appendChild(addF);

  if (foldAllBtn) {
    const isTreeMode = state.filter === 'all' || state.filter === 'favorites';
    foldAllBtn.classList.toggle('hidden', !isTreeMode);
    if (isTreeMode) {
      const collapsed = getCollapsedFoldersMap();
      const folders = state.data.folders || [];
      const anyExpanded = folders.some((f) => !collapsed[f.id]);
      foldAllBtn.textContent = anyExpanded ? '▾ 전체 접기' : '▸ 전체 펼치기';
      foldAllBtn.dataset.action = anyExpanded ? 'collapse' : 'expand';
    }
  }
}

let _briefingTtsActive = false;
let _lastBriefingTtsText = '';
let _ttsAudioEl = null;
let _ttsWatchdog = null;
let _ttsChunkTimer = null;
let _ttsChunkQueue = [];
let _ttsChunkLang = 'ko';

function _ttsLangTag(shortOrFull) {
  const l = String(shortOrFull || state.lang || 'ko').toLowerCase().split('-')[0];
  if (l === 'vi') return 'vi-VN';
  if (l === 'es') return 'es-ES';
  if (l === 'en') return 'en-US';
  if (l === 'zh') return 'zh-CN';
  return 'ko-KR';
}

function stopBriefingSpeech() {
  _briefingTtsActive = false;
  _ttsChunkQueue = [];
  if (_ttsWatchdog) { clearTimeout(_ttsWatchdog); _ttsWatchdog = null; }
  if (_ttsChunkTimer) { clearTimeout(_ttsChunkTimer); _ttsChunkTimer = null; }
  try { window.SunnyAndroidBridge?.stopSpeak?.(); } catch (_) {}
  try { window.speechSynthesis?.cancel(); } catch (_) {}
  if (_ttsAudioEl) {
    try { _ttsAudioEl.pause(); _ttsAudioEl.currentTime = 0; } catch (_) {}
    _ttsAudioEl = null;
  }
  const btn = $('brief-tts-btn');
  if (btn) {
    btn.classList.remove('speaking');
    btn.textContent = tStr(state.lang, 'brief_listen', '브리핑 듣기');
  }
}

window.__onSunnyNativeTtsDone = () => {
  stopBriefingSpeech();
};

function _playServerTtsFallback(text, langCode, onDone) {
  const shortLang = String(langCode || 'ko').toLowerCase().split('-')[0];
  const url = cloudApiUrl(`/api/tts?lang=${encodeURIComponent(shortLang)}&text=${encodeURIComponent(String(text || '').slice(0, 850))}`);
  try {
    if (_ttsAudioEl) {
      try { _ttsAudioEl.pause(); } catch (_) {}
    }
    const aud = new Audio(url);
    _ttsAudioEl = aud;
    aud.onended = () => { if (onDone) onDone(); else stopBriefingSpeech(); };
    aud.onerror = () => {
      if (onDone) onDone();
      else stopBriefingSpeech();
      showToast(trKo(state.lang, '음성 재생에 실패했습니다. 기기 볼륨과 네트워크를 확인해 주세요.', 'Không phát được âm thanh.', 'Could not play speech audio.'));
    };
    const pr = aud.play();
    if (pr && typeof pr.catch === 'function') {
      pr.catch(() => {
        if (onDone) onDone();
        else stopBriefingSpeech();
      });
    }
    return true;
  } catch (_) {
    if (onDone) onDone();
    else stopBriefingSpeech();
    return false;
  }
}

function _speakNextWebChunk(onDone) {
  if (!_briefingTtsActive || !_ttsChunkQueue.length) {
    if (onDone) onDone();
    else stopBriefingSpeech();
    return;
  }
  const chunk = _ttsChunkQueue.shift();
  const tag = _ttsLangTag(_ttsChunkLang);
  const shortL = tag.split('-')[0];
  try {
    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    const utter = new SpeechSynthesisUtterance(chunk);
    utter.lang = tag;
    utter.rate = 0.98;
    const voices = window.speechSynthesis.getVoices() || [];
    const exact = voices.find((v) => (v.lang || '').toLowerCase() === tag.toLowerCase());
    const prefix = voices.find((v) => (v.lang || '').toLowerCase().startsWith(shortL));
    if (exact || prefix) utter.voice = exact || prefix;
    let started = false;
    if (_ttsWatchdog) clearTimeout(_ttsWatchdog);
    _ttsWatchdog = setTimeout(() => {
      if (!started && _briefingTtsActive) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
        _playServerTtsFallback([chunk, ..._ttsChunkQueue].join(' '), tag, onDone);
        _ttsChunkQueue = [];
      }
    }, 1100);
    utter.onstart = () => {
      started = true;
      if (_ttsWatchdog) { clearTimeout(_ttsWatchdog); _ttsWatchdog = null; }
    };
    utter.onend = () => {
      if (_ttsWatchdog) { clearTimeout(_ttsWatchdog); _ttsWatchdog = null; }
      _ttsChunkTimer = setTimeout(() => _speakNextWebChunk(onDone), 45);
    };
    utter.onerror = () => {
      if (_ttsWatchdog) { clearTimeout(_ttsWatchdog); _ttsWatchdog = null; }
      if (!started && _briefingTtsActive) {
        _playServerTtsFallback([chunk, ..._ttsChunkQueue].join(' '), tag, onDone);
        _ttsChunkQueue = [];
      } else {
        if (onDone) onDone();
        else stopBriefingSpeech();
      }
    };
    window.speechSynthesis.speak(utter);
  } catch (_) {
    _playServerTtsFallback([chunk, ..._ttsChunkQueue].join(' '), tag, onDone);
    _ttsChunkQueue = [];
  }
}

function speakSunnyText(text, langOverride = '', isBriefingBtn = false) {
  let clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return;
  const tag = _ttsLangTag(langOverride || state.lang);
  if (tag.startsWith('zh')) {
    clean = clean.replace(/\s*\([A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙ0-9\s,.!?'’/~:;+-]+\)/g, '').trim() || clean;
  }
  stopBriefingSpeech();
  _briefingTtsActive = true;
  if (isBriefingBtn) {
    const btn = $('brief-tts-btn');
    if (btn) {
      btn.classList.add('speaking');
      btn.textContent = tStr(state.lang, 'brief_stop', '읽기 중지');
    }
  }
  // Layer 1: Native Android TextToSpeech inside APK (#152)
  if (window.SunnyAndroidBridge?.speak) {
    try {
      const ok = window.SunnyAndroidBridge.speak(clean, tag);
      if (ok) return;
    } catch (_) {}
  }
  // Layer 2: Fixed Web SpeechSynthesis (no same-tick cancel race, voice match, chunking, 1.1s watchdog)
  if ('speechSynthesis' in window) {
    const parts = clean.match(/[^.!?。\n]{1,120}[.!?。\n]?/g) || [clean];
    _ttsChunkQueue = parts.map((p) => p.trim()).filter(Boolean);
    _ttsChunkLang = tag;
    try {
      const delay = (window.speechSynthesis.speaking || window.speechSynthesis.pending) ? 80 : 10;
      if (delay > 10) window.speechSynthesis.cancel();
      _ttsChunkTimer = setTimeout(() => _speakNextWebChunk(), delay);
      return;
    } catch (_) {}
  }
  // Layer 3: Server TTS M4A fallback (/api/tts)
  _playServerTtsFallback(clean, tag);
}

function toggleBriefingSpeech() {
  if (_briefingTtsActive) {
    stopBriefingSpeech();
    return;
  }
  const text = _lastBriefingTtsText || $('brief-summary-text')?.textContent || '';
  if (!text.trim()) return;
  speakSunnyText(text, state.lang, true);
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try { window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = () => { try { window.speechSynthesis.getVoices(); } catch (_) {} }; } catch (_) {}
}

function renderDrawer() {
  const allNotes = state.data.notes;
  const activeCount = allNotes.filter((n) => !n.trashed).length;
  const favCount = allNotes.filter((n) => !n.trashed && n.favorite).length;
  const trashCount = allNotes.filter((n) => n.trashed).length;

  const dc = $('count-dashboard');
  if (dc) dc.textContent = tStr(state.lang, 'sch_today', '오늘');
  $('count-all').textContent = activeCount;
  $('count-favorites').textContent = favCount;
  $('count-trash').textContent = trashCount;
  const rc = $('count-recordings');
  if (rc) rc.textContent = (state.recordings || []).length;

  // #72 & #116: Swap mascot (borderless transparent cutout) to Vietjet uniform on Schedule/To-Do screen
  for (const mId of ['drawer-mascot-img', 'header-mascot-img']) {
    const mascotImg = $(mId);
    if (!mascotImg) continue;
    const wantSrc = (state.filter === 'schedule' || state.filter === 'todo')
      ? (mascotImg.dataset.vietjetSrc || mascotImg.src)
      : (mascotImg.dataset.defaultSrc || mascotImg.src);
    if (mascotImg.getAttribute('src') !== wantSrc) {
      mascotImg.setAttribute('src', wantSrc);
    }
  }
  const sc = $('count-schedule');
  if (sc) {
    const todayStr = getTodayStr();
    const activeSch = (state.data.schedules || []).filter((s) => s && !s.deleted);
    const todayCnt = activeSch.filter((s) => s.date === todayStr).length;
    sc.textContent = todayCnt > 0
      ? tStr(state.lang, 'badge_today_n', '오늘 {n}').replace('{n}', todayCnt)
      : String(activeSch.length);
  }
  const tc = $('count-todo');
  if (tc) {
    const openSch = activeSchedules().filter((s) => s.kind !== 'off' && !s.done).length;
    const openManual = (state.data.todos || []).filter((t) => t && !t.deleted && !t.done).length;
    const openNote = collectNoteCheckTodos(allNotes).filter((t) => !t.done).length;
    tc.textContent = String(openSch + openManual + openNote);
  }

  document.querySelectorAll('.drawer-item[data-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === state.filter);
  });

  const list = $('folder-nav-list');
  list.innerHTML = '';
  const folders = [...state.data.folders].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  for (const f of folders) {
    const cnt = allNotes.filter((n) => !n.trashed && n.folderId === f.id).length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `drawer-item${state.filter === `folder:${f.id}` ? ' active' : ''}`;
    btn.innerHTML = `
      <span class="folder-dot" style="background:${f.color}"></span>
      <span class="drawer-label"></span>
      <span class="drawer-count">${cnt}</span>
    `;
    btn.querySelector('.drawer-label').textContent = f.name;
    btn.addEventListener('click', () => {
      state.filter = `folder:${f.id}`;
      closeMobileDrawer();
      renderHome();
    });
    list.appendChild(btn);
  }
  updateBottomNavUI();
}

function renderHome() {
  applyCurrentLanguage();
  renderDrawer();
  const isDashboard = state.filter === 'dashboard';
  const isTrash = state.filter === 'trash';
  const isVideo = state.filter === 'video';
  const isVoice = state.filter === 'voice';
  const isRecordings = state.filter === 'recordings' || isVideo || isVoice;
  const isSchedule = state.filter === 'schedule';
  const isTodo = state.filter === 'todo';
  const isInfo = state.filter === 'info';
  const isSettings = state.filter === 'settings';
  const isStudy = state.filter === 'study';
  const isCategory = state.filter === 'category';
  const isGolf = state.filter === 'golf';

  if (!isGolf) stopGolfResources();
  if (!isDashboard && _briefingTtsActive) stopBriefingSpeech();
  $('home-view')?.classList.toggle('is-briefing-home', isDashboard);

  let title = tStr(state.lang, 'nav_all', '전체 노트');
  if (isDashboard) {
    const now = new Date();
    const wLong = tStr(state.lang, 'weekdays_long', ['일', '월', '화', '수', '목', '금', '토']);
    title = tStr(state.lang, 'dash_today_header_fmt', '{m}월 {d}일 {w}요일')
      .replace('{m}', now.getMonth() + 1)
      .replace('{d}', now.getDate())
      .replace('{w}', wLong[now.getDay()]);
  } else if (state.filter === 'favorites') title = tStr(state.lang, 'nav_favorites', '즐겨찾기');
  else if (isVideo) title = 'MEETING VIDEO';
  else if (isVoice) title = 'MEETING VOICE';
  else if (isStudy) title = trKo(state.lang, '학습', 'Học tập', 'Study');
  else if (isCategory) title = trKo(state.lang, '범주', 'Danh mục', 'Categories');
  else if (isGolf) title = 'Golf';
  else if (isInfo) title = trKo(state.lang, 'INFO · 환율 · 비행 · 가계부 · 영양관리', 'INFO · Tỷ giá · Bay · Chi tiêu · Dinh dưỡng', 'INFO · FX · Flight · Expense · Nutrition');
  else if (state.filter === 'recordings') title = tStr(state.lang, 'nav_recordings', 'BLACK BOX');
  else if (isSchedule) title = trKo(state.lang, 'SKD. · 일정 관리', 'SKD. · Lịch trình', 'SKD. · Schedule');
  else if (isTodo) title = 'SKD. · To-Do';
  else if (isTrash) title = tStr(state.lang, 'nav_trash', '휴지통');
  else if (state.filter.startsWith('folder:')) {
    const f = state.data.folders.find((x) => x.id === state.filter.slice(7));
    title = f ? f.name : tStr(state.lang, 'nav_folders', '폴더');
  }
  $('current-collection-title').textContent = title;
  $('trash-banner').classList.toggle('hidden', !isTrash);
  $('empty-trash-btn').classList.toggle('hidden', !isTrash);

  const dashPane = $('home-dashboard-pane');
  const splitBody = $('home-split-body');
  const schPane = $('home-schedule-pane');
  const todoPane = $('home-todo-pane');
  const infoPane = $('home-info-pane');
  const studyPane = $('home-study-pane');
  const golfPane = $('home-golf-pane');
  const catPane = $('home-category-pane');
  const searchBox = $('home-search-box');
  const sortSel = $('note-sort-select');
  const layoutSeg = $('home-layout-seg');
  const hideNoteControls = isDashboard || isSchedule || isTodo || isRecordings || isInfo || isSettings || isStudy || isCategory || isGolf;
  const setPane = $('home-settings-pane');
  syncDiarySpineAndPrefsUI();
  if (searchBox) searchBox.classList.toggle('hidden', isSchedule || isTodo || isRecordings || isInfo || isStudy || isCategory || isGolf);
  if (sortSel) sortSel.classList.toggle('hidden', hideNoteControls);
  if (layoutSeg) layoutSeg.classList.toggle('hidden', hideNoteControls);

  updateBottomNavUI();

  if (isDashboard) {
    dashPane?.classList.remove('hidden');
    splitBody?.classList.add('hidden');
    schPane?.classList.add('hidden');
    todoPane?.classList.add('hidden');
    infoPane?.classList.add('hidden');
    setPane?.classList.add('hidden');
    studyPane?.classList.add('hidden');
    golfPane?.classList.add('hidden');
    catPane?.classList.add('hidden');
    renderDashboardPane();
    return;
  }
  dashPane?.classList.add('hidden');

  if (isStudy) {
    splitBody?.classList.add('hidden');
    schPane?.classList.add('hidden');
    todoPane?.classList.add('hidden');
    infoPane?.classList.add('hidden');
    setPane?.classList.add('hidden');
    golfPane?.classList.add('hidden');
    catPane?.classList.add('hidden');
    studyPane?.classList.remove('hidden');
    renderStudyPane();
    return;
  }
  studyPane?.classList.add('hidden');

  if (isGolf) {
    splitBody?.classList.add('hidden');
    schPane?.classList.add('hidden');
    todoPane?.classList.add('hidden');
    infoPane?.classList.add('hidden');
    setPane?.classList.add('hidden');
    studyPane?.classList.add('hidden');
    catPane?.classList.add('hidden');
    golfPane?.classList.remove('hidden');
    renderGolfPane(golfPane, {
      getData: () => state.data,
      markDirty: (sync, opts) => markDirty(sync, opts),
      showToast: (msg, ms) => showToast(msg, ms),
    });
    return;
  }
  golfPane?.classList.add('hidden');

  if (isCategory) {
    splitBody?.classList.add('hidden');
    schPane?.classList.add('hidden');
    todoPane?.classList.add('hidden');
    infoPane?.classList.add('hidden');
    setPane?.classList.add('hidden');
    studyPane?.classList.add('hidden');
    golfPane?.classList.add('hidden');
    catPane?.classList.remove('hidden');
    renderCategoryPane();
    return;
  }
  catPane?.classList.add('hidden');

  if (isSettings) {
    dashPane?.classList.add('hidden');
    splitBody?.classList.add('hidden');
    schPane?.classList.add('hidden');
    todoPane?.classList.add('hidden');
    infoPane?.classList.add('hidden');
    setPane?.classList.remove('hidden');
    renderSettingsInlinePane();
    return;
  }
  setPane?.classList.add('hidden');
  if (isInfo) {
    splitBody?.classList.add('hidden');
    schPane?.classList.add('hidden');
    todoPane?.classList.add('hidden');
    infoPane?.classList.remove('hidden');
    $('current-collection-count').textContent = trKo(state.lang, '4개 메뉴', '4 mục', '4 tabs');
    renderInfoPane();
    return;
  }
  infoPane?.classList.add('hidden');

  if (isSchedule) {
    splitBody?.classList.add('hidden');
    todoPane?.classList.add('hidden');
    schPane?.classList.remove('hidden');
    const totalSch = (state.data.schedules || []).filter((s) => s && !s.deleted).length;
    $('current-collection-count').textContent = `${totalSch}${tStr(state.lang, 'count_items', '건')}`;
    renderSchedulePane();
    return;
  }
  if (isTodo) {
    splitBody?.classList.add('hidden');
    schPane?.classList.add('hidden');
    todoPane?.classList.remove('hidden');
    const openSch = activeSchedules().filter((s) => s.kind !== 'off' && !s.done).length;
    const openManual = (state.data.todos || []).filter((t) => t && !t.deleted && !t.done).length;
    const openNote = collectNoteCheckTodos(state.data.notes).filter((t) => !t.done).length;
    $('current-collection-count').textContent = `${openSch + openManual + openNote}${tStr(state.lang, 'count_items', '건')}`;
    renderTodoPane();
    return;
  }

  splitBody?.classList.remove('hidden');
  schPane?.classList.add('hidden');
  todoPane?.classList.add('hidden');

  const notesPane = $('home-notes-pane');
  const notesPaneHead = $('notes-pane-head');
  const notesPaneCount = $('notes-pane-count');

  renderHomeRecordings();

  if (isRecordings) {
    if (notesPane) notesPane.classList.add('hidden');
    const filteredRecs = isVideo
      ? (state.recordings || []).filter(isVideoRecording)
      : isVoice
        ? (state.recordings || []).filter((r) => !isVideoRecording(r))
        : (state.recordings || []);
    $('current-collection-count').textContent = `${filteredRecs.length}${tStr(state.lang, 'count_unit', '개')}`;
    return;
  }
  if (notesPane) notesPane.classList.remove('hidden');
  if (notesPaneHead) notesPaneHead.classList.add('hidden');
  renderInlineNoteFilters();

  const notes = getFilteredNotes();
  $('current-collection-count').textContent = `${notes.length}${tStr(state.lang, 'count_unit', '개')}`;
  if (notesPaneCount) notesPaneCount.textContent = `${notes.length}${tStr(state.lang, 'count_unit', '개')}`;
  $('note-sort-select').value = state.data.prefs.sortBy || 'updatedDesc';

  const layout = state.data.prefs.homeLayout || 'grid';
  $('view-grid-btn').classList.toggle('active', layout === 'grid');
  $('view-list-btn').classList.toggle('active', layout === 'list');

  const container = $('notes-container');
  container.innerHTML = '';

  const emptyEl = $('notes-empty');
  const isTreeMode = (state.filter === 'all' || state.filter === 'favorites') && !state.search.trim();
  if (notes.length === 0 && !isTreeMode) {
    emptyEl.classList.remove('hidden');
    container.classList.add('hidden');
    $('empty-title').textContent = state.search
      ? trKo(state.lang, '검색 결과가 없습니다', 'Không tìm thấy kết quả', 'No matching notes')
      : isTrash
        ? trKo(state.lang, '휴지통이 비어 있습니다', 'Thùng rác đang trống', 'Trash is empty')
        : trKo(state.lang, '아직 노트가 없습니다', 'Chưa có ghi chú nào', 'No notes yet');
    $('empty-sub').textContent = state.search
      ? trKo(state.lang, '다른 검색어로 찾아보세요.', 'Hãy thử từ khóa khác.', 'Try another search term.')
      : isTrash
        ? trKo(state.lang, '삭제한 노트가 여기에 보관됩니다.', 'Ghi chú đã xóa sẽ nằm ở đây.', 'Deleted notes stay here.')
        : trKo(state.lang, '아래 오른쪽 ‘+ 새 노트’를 눌러 바로 타이핑과 필기를 시작해 보세요.', "Nhấn 'Ghi chú mới' để bắt đầu viết tay hoặc gõ ngay.", "Tap 'New Note' to start writing or typing right away.");
    return;
  }

  emptyEl.classList.add('hidden');
  container.classList.remove('hidden');

  const buildNoteCard = (note) => {
    const card = document.createElement('article');
    card.className = 'note-card';
    const folder = state.data.folders.find((f) => f.id === note.folderId);
    const thumbW = layout === 'list' ? 96 : 220;
    const thumbH = layout === 'list' ? 132 : 280;

    card.innerHTML = `
      <div class="note-thumb-wrap">
        <canvas></canvas>
        ${note.pages.length > 1 ? `<span class="note-page-badge">${note.pages.length}쪽</span>` : ''}
      </div>
      <div class="note-card-body">
        <div class="note-card-top">
          <div class="note-card-title"></div>
          <div class="note-card-actions"></div>
        </div>
        <div class="note-card-meta">
          <span class="folder-chip">
            <span class="folder-dot" style="background:${folder ? folder.color : '#8b94a3'};width:7px;height:7px;"></span>
            <span class="folder-chip-text"></span>
          </span>
          <span>${formatRelativeDate(note.updatedAt, state.lang)}</span>
        </div>
      </div>
    `;
    card.querySelector('.note-card-title').textContent = note.title || trKo(state.lang, '제목 없는 노트', 'Ghi chú mới', 'Untitled Note');
    card.querySelector('.folder-chip-text').textContent = folder ? folder.name : trKo(state.lang, '미분류', 'Chưa phân loại', 'Uncategorized');

    const thumbCanvas = card.querySelector('canvas');
    if (note.pages[0]) renderNoteThumbnail(thumbCanvas, note.pages[0], thumbW, thumbH);

    const actions = card.querySelector('.note-card-actions');
    if (note.trashed) {
      const restoreBtn = document.createElement('button');
      restoreBtn.type = 'button';
      restoreBtn.className = 'mini-pill-btn light';
      restoreBtn.textContent = '복원';
      restoreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        note.trashed = false;
        note.updatedAt = Date.now();
        markDirty(true);
        renderHome();
        showToast('노트를 복원했습니다.');
      });
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mini-pill-btn danger';
      delBtn.textContent = '삭제';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        askConfirm('영구 삭제', `'${note.title || '제목 없는 노트'}'를 완전히 삭제할까요? 되돌릴 수 없습니다.`, '영구 삭제', () => {
          state.data.notes = state.data.notes.filter((x) => x.id !== note.id);
          markDirty(true, { fullSync: true });
          renderHome();
          showToast('노트를 완전히 삭제했습니다.');
        });
      });
      actions.append(restoreBtn, delBtn);
    } else {
      const starBtn = document.createElement('button');
      starBtn.type = 'button';
      starBtn.className = `card-icon-btn${note.favorite ? ' starred' : ''}`;
      starBtn.title = '즐겨찾기';
      starBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5-4.7-4.6 6.5-.9L12 3z"/></svg>';
      starBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        note.favorite = !note.favorite;
        markDirty(true);
        renderHome();
      });

      const trashBtn = document.createElement('button');
      trashBtn.type = 'button';
      trashBtn.className = 'card-icon-btn danger';
      trashBtn.title = '휴지통으로 이동';
      trashBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';
      trashBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        note.trashed = true;
        note.updatedAt = Date.now();
        markDirty(true);
        renderHome();
        showToast('휴지통으로 옮겼습니다.');
      });
      const shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.className = `card-icon-btn${isItemSharedOut('note', note.id) ? ' active' : ''}`;
      shareBtn.title = trKo(state.lang, '공유', 'Chia sẻ', 'Share');
      shareBtn.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.4 10.8l7.2-4M8.4 13.2l7.2 4"/></svg>';
      shareBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openShareItemModal('note', note.id, note.title || '공유 노트', { note });
      });

      actions.append(shareBtn, starBtn, trashBtn);
      if (note._isShared || isItemSharedOut('note', note.id)) {
        const metaEl = card.querySelector('.note-card-meta');
        if (metaEl) {
          const sBadge = document.createElement('span');
          sBadge.className = 'diary-shared-badge';
          sBadge.textContent = trKo(state.lang, '공유됨', 'Đã chia sẻ', 'Shared');
          metaEl.appendChild(sBadge);
        }
      }
      // #111: Tapping preview thumbnail or category badge opens category assignment modal
      const thumbWrap = card.querySelector('.note-thumb-wrap');
      if (thumbWrap) {
        thumbWrap.title = '눌러서 카테고리(범주) 지정';
        thumbWrap.style.cursor = 'pointer';
        thumbWrap.addEventListener('click', (e) => {
          e.stopPropagation();
          openNoteCategoryModal(note.id, true);
        });
      }
      const fChip = card.querySelector('.folder-chip');
      if (fChip) {
        fChip.title = '눌러서 카테고리(범주) 변경';
        fChip.style.cursor = 'pointer';
        fChip.addEventListener('click', (e) => {
          e.stopPropagation();
          openNoteCategoryModal(note.id, true);
        });
      }
      card.addEventListener('click', () => openNote(note.id));
    }
    return card;
  };

  if (isTreeMode) {
    container.className = 'notes-tree-container';
    const collapsed = getCollapsedFoldersMap();
    const folders = [...(state.data.folders || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const folderIds = new Set(folders.map((f) => f.id));
    const groups = folders.map((f) => ({
      id: f.id,
      name: f.name,
      color: f.color,
      items: notes.filter((n) => n.folderId === f.id),
    }));
    const uncatItems = notes.filter((n) => !n.folderId || !folderIds.has(n.folderId));
    if (uncatItems.length) {
      groups.push({ id: '__uncat__', name: '미분류', color: '#8b94a3', items: uncatItems });
    }

    for (const grp of groups) {
      const isClosed = !!collapsed[grp.id];
      const sec = document.createElement('div');
      sec.className = `note-tree-group${isClosed ? ' collapsed' : ''}`;
      sec.dataset.folderId = grp.id;

      const hd = document.createElement('div');
      hd.className = 'note-tree-header';
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'note-tree-toggle';
      toggleBtn.innerHTML = `<span class="tree-caret">${isClosed ? '▸' : '▾'}</span><span class="folder-dot" style="background:${grp.color};width:10px;height:10px;"></span><strong class="tree-name"></strong><span class="collection-pill">${grp.items.length}${tStr(state.lang, 'count_unit', '개')}</span>`;
      toggleBtn.querySelector('.tree-name').textContent = grp.name;
      toggleBtn.addEventListener('click', () => {
        const map = getCollapsedFoldersMap();
        map[grp.id] = !map[grp.id];
        markDirty(true);
        renderHome();
      });
      hd.appendChild(toggleBtn);

      if (grp.id !== '__uncat__') {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'note-tree-add-btn';
        addBtn.textContent = trKo(state.lang, '+ 노트', '+ Ghi chú', '+ Note');
        addBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const prevFilter = state.filter;
          state.filter = `folder:${grp.id}`;
          createNewNote();
          state.filter = prevFilter;
        });
        hd.appendChild(addBtn);
      }

      sec.appendChild(hd);
      if (!isClosed) {
        const body = document.createElement('div');
        body.className = `note-tree-body ${layout === 'list' ? 'notes-list' : 'notes-grid'}`;
        if (grp.items.length === 0) {
          const em = document.createElement('div');
          em.className = 'note-tree-empty';
          em.textContent = trKo(state.lang, '이 카테고리에 아직 노트가 없습니다.', 'Chưa có ghi chú trong thư mục này.', 'No notes in this folder yet.');
          body.appendChild(em);
        } else {
          for (const note of grp.items) body.appendChild(buildNoteCard(note));
        }
        sec.appendChild(body);
      }
      container.appendChild(sec);
    }
    return;
  }

  container.className = layout === 'list' ? 'notes-list' : 'notes-grid';
  for (const note of notes) {
    container.appendChild(buildNoteCard(note));
  }
}

function closeMobileDrawer() {
  $('left-drawer').classList.remove('open');
  $('drawer-backdrop').classList.remove('open');
}

/* ==================== OPEN / CLOSE NOTE ==================== */
function makeAutoTimestampLabel(prefixKo, prefixVi, prefixEn, existingList = []) {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const mm = pad(now.getMonth() + 1);
  const dd = pad(now.getDate());
  const hh = pad(now.getHours());
  const mi = pad(now.getMinutes());
  const base = state.lang === 'vi'
    ? `${prefixVi} ${dd}/${mm} ${hh}:${mi}`
    : state.lang === 'en'
      ? `${prefixEn} ${mm}/${dd} ${hh}:${mi}`
      : `${prefixKo} ${mm}.${dd} ${hh}:${mi}`;
  const set = new Set((existingList || []).map((x) => String(x || '').trim()));
  if (!set.has(base)) return base;
  let i = 2;
  while (set.has(`${base} (${i})`)) i += 1;
  return `${base} (${i})`;
}

function makeAutoFolderName() {
  const used = new Set((state.data?.folders || []).map((f) => String(f?.name || '').trim()));
  const prefix = trKo(state.lang, '폴더', 'Thư mục', 'Folder');
  let i = 1;
  while (used.has(`${prefix} ${i}`)) i += 1;
  return `${prefix} ${i}`;
}

function createNewNote() {
  const folderId = state.filter.startsWith('folder:')
    ? state.filter.slice(7)
    : (state.data.folders[0]?.id || null);
  const existingTitles = (state.data.notes || []).filter((n) => !n.trashed).map((n) => n.title);
  const autoTitle = makeAutoTimestampLabel('메모', 'Ghi chú', 'Note', existingTitles);
  const note = {
    id: uid('note'),
    title: autoTitle,
    folderId,
    favorite: false,
    trashed: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    pages: [makePage({ template: 'lined', background: '#ffffff' })],
    audios: [],
  };
  state.data.notes.unshift(note);
  markDirty(true, { fullSync: true });
  // Open immediately ready to write/draw/dictate without blocking keyboard popup (#139)
  openNote(note.id, false);
}

function openNote(noteId, focusTitle = false, pageIdx = 0, restoreOpts = null, silent = false) {
  const note = state.data.notes.find((n) => n.id === noteId && !n.trashed);
  if (!note) return;
  closeMobileDrawer();
  closePopovers();
  clearLasso();
  state.activeNoteId = note.id;
  state.activeRecordingId = null;
  state.activePageIndex = Math.max(0, Math.min(pageIdx || 0, (note.pages?.length || 1) - 1));
  state.tool = state.data.prefs.lastTool || 'pen';
  state.readingMode = false;
  state.zoomOverride = (restoreOpts && restoreOpts.zoomOverride !== undefined) ? restoreOpts.zoomOverride : null;
  state.find = { open: false, query: '', hits: [], idx: -1 };
  $('find-bar').classList.add('hidden');
  $('audio-bar').classList.add('hidden');
  state.audio.open = false;

  $('home-view').classList.remove('active');
  $('recording-view')?.classList.remove('active');
  $('editor-view').classList.add('active');
  $('editor-title-input').value = note.title || '';
  updateStarButton();
  updateAudioBadge();
  applyPrefsToEditor();
  renderEditorPages();
  updateUndoRedoButtons();
  if (restoreOpts && (restoreOpts.scrollRatioY > 0 || restoreOpts.scrollRatioX > 0)) {
    requestAnimationFrame(() => {
      const scroller = $('pages-scroll');
      if (!scroller) return;
      if (restoreOpts.scrollRatioY > 0) {
        scroller.scrollTop = Math.max(0, restoreOpts.scrollRatioY * scroller.scrollHeight - scroller.clientHeight * 0.5);
      }
      if (restoreOpts.scrollRatioX > 0) {
        scroller.scrollLeft = Math.max(0, restoreOpts.scrollRatioX * scroller.scrollWidth - scroller.clientWidth * 0.5);
      }
      if (!silent) persistOpenViewLock();
    });
  }
  if (!silent) {
    markDirty(true);
  }
  if (focusTitle) {
    setTimeout(() => $('editor-title-input').focus(), 40);
  }
}

function goHome() {
  closePopovers();
  clearLasso();
  if (state.easyPad.open) toggleEasyPad(false);
  if (state.ruler.open) toggleRuler(false);
  if (state.audio.recording) stopAudioRecording();
  syncAllPageEditorsToData();
  state.activeNoteId = null;
  state.activeRecordingId = null;
  state.zoomOverride = null;
  if (state.data?.prefs) {
    state.data.prefs.openNoteId = null;
    state.data.prefs.openPageIndex = 0;
    state.data.prefs.openRecordingId = null;
    state.data.prefs.openZoomOverride = null;
    state.data.prefs.openScrollRatioY = 0;
    state.data.prefs.openScrollRatioX = 0;
  }
  markDirty(true);
  $('editor-view').classList.remove('active');
  $('recording-view')?.classList.remove('active');
  $('home-view').classList.add('active');
  renderHome();
}

function updateStarButton() {
  const note = activeNote();
  $('editor-star-btn').classList.toggle('starred', !!(note && note.favorite));
}

function updateAudioBadge() {
  const note = activeNote();
  const count = note && note.audios ? note.audios.length : 0;
  $('audio-toggle-btn').classList.toggle('hidden', count === 0 && !state.audio.open);
  $('audio-count-badge').textContent = count;
  renderAudioClips();
}

/* ==================== PREFERENCES & TOOLBAR STATE ==================== */
const SIZE_MIN = 0.5;
const SIZE_MAX = 5;
const SIZE_STEP = 0.1;
const HL_WIDTH_MUL = 8; // 0.5 -> 4px, 2.5 -> 20px, 5.0 -> 40px

function clampToolSize(rawVal, fallback = 2) {
  const num = Number.isFinite(rawVal) ? rawVal : fallback;
  const clamped = Math.max(SIZE_MIN, Math.min(SIZE_MAX, num));
  return Number((Math.round(clamped * 10) / 10).toFixed(1));
}

function ensureUtensilPrefs() {
  const p = state.data.prefs;
  if (!p.toolColors || typeof p.toolColors !== 'object') {
    p.toolColors = {
      pencil: '#232832',
      fountain: '#1857eb',
      ballpoint: '#1f242d',
      brush: '#1d8f52',
      highlighter: '#ffe047',
    };
  }
  if (!p.toolColors.brush) p.toolColors.brush = '#1d8f52';
  if (!p.toolSizes || typeof p.toolSizes !== 'object') {
    p.toolSizes = {
      pencil: 2.2,
      fountain: 2.2,
      ballpoint: 1.6,
      brush: 2.4,
      highlighter: 2.5,
    };
  }
  if (!Number.isFinite(p.toolSizes.brush)) p.toolSizes.brush = 2.4;
  if (!p.toolBaseIdx || typeof p.toolBaseIdx !== 'object') {
    p.toolBaseIdx = {
      pencil: 0,
      fountain: 7,
      ballpoint: 0,
      brush: 5,
      highlighter: 3,
    };
  }
  if (!Number.isInteger(p.toolBaseIdx.brush)) p.toolBaseIdx.brush = 5;
  if (!p.scaleMax5V1) {
    p.scaleMax5V1 = true;
    const rawHl = Number.isFinite(p.toolSizes.highlighter) ? p.toolSizes.highlighter : 20;
    p.toolSizes.highlighter = rawHl > SIZE_MAX ? clampToolSize(rawHl / HL_WIDTH_MUL, 2.5) : clampToolSize(rawHl, 2.5);
    const rawPrefsHl = Number.isFinite(p.hlSize) ? p.hlSize : 20;
    p.hlSize = rawPrefsHl > SIZE_MAX ? clampToolSize(rawPrefsHl / HL_WIDTH_MUL, 2.5) : clampToolSize(rawPrefsHl, 2.5);
    ['pencil', 'fountain', 'ballpoint', 'brush'].forEach((k) => {
      p.toolSizes[k] = clampToolSize(p.toolSizes[k], k === 'ballpoint' ? 1.6 : 2.2);
    });
    p.penSize = clampToolSize(p.penSize, 2.2);
  }
  if (!p.samsungMinimalUiV1) {
    p.samsungMinimalUiV1 = true;
    p.dock = 'bottom';
  }
  if (!p.unifiedSnapV1) {
    p.unifiedSnapV1 = true;
    p.hlStraight = !!p.shapeSnap;
  }
  if (!p.pencilDarkFixV1) {
    p.pencilDarkFixV1 = true;
    const pc = String(p.toolColors?.pencil || '').toLowerCase();
    if (!pc || pc === '#c5ccd8' || pc === '#e5e8ef' || pc === '#aeb7c6' || pc === '#949fb1') {
      p.toolColors.pencil = '#1f242d';
      if (p.penType === 'pencil') p.penColor = '#1f242d';
    }
    if (!Number.isFinite(p.toolSizes?.pencil) || p.toolSizes.pencil <= 1.1) {
      p.toolSizes.pencil = 2.2;
      if (p.penType === 'pencil') p.penSize = 2.2;
    }
  }
  return p;
}

function activeUtensilKey() {
  if (state.tool === 'highlighter') return 'highlighter';
  if (state.tool === 'pen') return state.data.prefs.penType || 'ballpoint';
  return null;
}

function findColorFamilyIndex(hex) {
  const norm = String(hex || '').toLowerCase();
  if (!norm) return -1;
  for (let i = 0; i < COLOR_FAMILIES.length; i++) {
    const fam = COLOR_FAMILIES[i];
    if (fam.base.toLowerCase() === norm) return i;
    if (fam.shades.some((s) => s.toLowerCase() === norm)) return i;
  }
  return -1;
}

const activeMenuPointers = new Set();
const MENU_ZONE_SEL = '#editor-topbar, #reading-mode-banner, #tool-toolbar, #samsung-pen-card, #format-bar, #find-bar, #audio-bar, #page-nav-bar, #lasso-bar, .easy-pad-head, .popover, .modal-overlay, #reading-float-edit-btn';

function isPointInMenuOrOutsideStage(e) {
  if (e?.target?.closest?.(MENU_ZONE_SEL)) return true;
  const ev = $('editor-view');
  if (ev && ev.classList.contains('active') && !e?.target?.closest?.('#easy-pad-panel')) {
    const sr = $('pages-scroll')?.getBoundingClientRect();
    if (sr && (e.clientY < sr.top + 1 || e.clientY > sr.bottom - 1 || e.clientX < sr.left + 1 || e.clientX > sr.right - 1)) {
      return true;
    }
  }
  return false;
}

function clampClientToStage(clientX, clientY) {
  const sr = $('pages-scroll')?.getBoundingClientRect();
  if (!sr) return { x: clientX, y: clientY };
  return {
    x: Math.max(sr.left + 1, Math.min(sr.right - 1, clientX)),
    y: Math.max(sr.top + 1, Math.min(sr.bottom - 1, clientY)),
  };
}

function syncInlineSizeUI() {
  const p = ensureUtensilPrefs();
  const isHl = state.tool === 'highlighter';
  const min = SIZE_MIN;
  const max = SIZE_MAX;
  const cur = clampToolSize(isHl ? p.hlSize : p.penSize, isHl ? 2.5 : 1.8);
  const pct = Math.max(0, Math.min(100, ((cur - min) / (max - min)) * 100));
  const fill = $('size-slider-fill');
  const thumb = $('size-slider-thumb');
  const valEl = $('inline-size-val');
  const track = $('size-slider-track');
  if (fill) fill.style.width = `${pct}%`;
  if (thumb) thumb.style.left = `${pct}%`;
  if (valEl) valEl.textContent = String(cur);
  if (track) {
    track.setAttribute('aria-valuemin', String(min));
    track.setAttribute('aria-valuemax', String(max));
    track.setAttribute('aria-valuenow', String(cur));
  }
}

function setActiveUtensilSize(rawVal) {
  const p = ensureUtensilPrefs();
  const v = clampToolSize(rawVal);
  if (state.tool === 'highlighter') {
    p.hlSize = v;
    p.toolSizes.highlighter = v;
    if ($('hl-size-slider')) $('hl-size-slider').value = String(v);
    if ($('hl-size-val')) $('hl-size-val').textContent = String(v);
  } else {
    const kind = p.penType || 'ballpoint';
    p.penSize = v;
    p.toolSizes[kind] = v;
    if ($('pen-size-slider')) $('pen-size-slider').value = String(v);
    if ($('pen-size-val')) $('pen-size-val').textContent = String(v);
  }
  syncInlineSizeUI();
  markDirty();
}

function bindInlineSizeSlider() {
  const track = $('size-slider-track');
  if (!track) return;
  let dragPid = null;

  const updateFromClientX = (clientX) => {
    const rect = track.getBoundingClientRect();
    if (rect.width <= 1) return;
    const min = SIZE_MIN;
    const max = SIZE_MAX;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setActiveUtensilSize(min + ratio * (max - min));
  };

  // Prevent iPadOS Safari horizontal Back/Forward page-turn swipe anywhere inside floating pen card
  $('samsung-pen-card')?.addEventListener('touchmove', (e) => {
    e.preventDefault();
  }, { passive: false });

  // Non-passive TouchEvent shield on thickness slider cancels WKWebView edge/page-turn gesture recognizer
  track.addEventListener('touchstart', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.touches && e.touches.length > 0) {
      updateFromClientX(e.touches[0].clientX);
    }
  }, { passive: false });
  track.addEventListener('touchmove', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.touches && e.touches.length > 0) {
      updateFromClientX(e.touches[0].clientX);
    }
  }, { passive: false });
  track.addEventListener('touchend', (e) => {
    e.preventDefault();
    e.stopPropagation();
  }, { passive: false });
  track.addEventListener('touchcancel', (e) => {
    e.preventDefault();
    e.stopPropagation();
  }, { passive: false });

  track.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    activeMenuPointers.add(e.pointerId);
    pendingPenWriteFromKb = null;
    charDragState = null;
    dragPid = e.pointerId;
    try { track.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    updateFromClientX(e.clientX);
  });

  track.addEventListener('pointermove', (e) => {
    if (dragPid !== e.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    updateFromClientX(e.clientX);
  });

  const endDrag = (e) => {
    if (dragPid !== e.pointerId) return;
    e.preventDefault();
    e.stopPropagation();
    dragPid = null;
    try { track.releasePointerCapture(e.pointerId); } catch (_) { /* ignore */ }
  };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);

  $('size-dec-btn')?.addEventListener('click', () => {
    const p = ensureUtensilPrefs();
    const isHl = state.tool === 'highlighter';
    setActiveUtensilSize((isHl ? p.hlSize : p.penSize) - SIZE_STEP);
  });
  $('size-inc-btn')?.addEventListener('click', () => {
    const p = ensureUtensilPrefs();
    const isHl = state.tool === 'highlighter';
    setActiveUtensilSize((isHl ? p.hlSize : p.penSize) + SIZE_STEP);
  });
}

function isLightHex(hex) {
  const s = String(hex || '#000000').replace(/^#/, '');
  const full = s.length === 3 ? s[0]+s[0]+s[1]+s[1]+s[2]+s[2] : s;
  const n = parseInt(full, 16);
  if (!Number.isFinite(n)) return false;
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 186;
}

function renderSamsungPenCard() {
  const card = $('samsung-pen-card');
  if (!card) return;
  const p = ensureUtensilPrefs();
  const isHl = state.tool === 'highlighter';
  const uKey = isHl ? 'highlighter' : (p.penType || 'fountain');
  const curColor = isHl ? p.hlColor : p.penColor;

  const titleEl = $('card-utensil-title');
  if (titleEl) {
    titleEl.textContent = isHl
      ? '형광펜'
      : uKey === 'pencil'
        ? `연필 ${p.pencilLead || 'HB'}`
        : (PEN_LABELS[uKey] || '납작 만년필');
  }

  // Show pen tips stage for pen mode, hide for highlighter mode
  const tipsStage = $('pen-tips-stage');
  if (tipsStage) {
    tipsStage.classList.toggle('hidden', isHl);
    tipsStage.querySelectorAll('.pen-tip-slot').forEach((btn) => {
      const k = btn.dataset.pentool;
      const isActive = !isHl && k === uKey;
      btn.classList.toggle('active', isActive);
      const slotColor = (k === uKey && !isHl) ? curColor : (p.toolColors[k] || curColor);
      btn.style.setProperty('--tip-color', slotColor);
    });
  }

  // Show 4H / HB / 4B lead selector only when pencil is active
  const leadBox = $('pencil-lead-box');
  if (leadBox) {
    leadBox.classList.toggle('hidden', isHl || uKey !== 'pencil');
    const curLead = p.pencilLead || 'HB';
    leadBox.querySelectorAll('.lead-grade-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.lead === curLead);
    });
  }

  // Favorite pens strip collapse state
  const favStrip = $('favorite-pens-strip');
  if (favStrip) favStrip.classList.toggle('hidden', !state.cardFavOpen);

  // Slider & value inside circular thumb
  syncInlineSizeUI();

  // Auto-straighten / shape correction push-button toggle (unified for pen & highlighter)
  const snapLabel = $('card-snap-label');
  const snapSw = $('card-snap-switch');
  const isOn = !!p.shapeSnap;
  p.hlStraight = isOn;
  if (snapLabel) snapLabel.textContent = '직선 · 도형 자동 보정';
  if (snapSw) {
    snapSw.classList.toggle('on', isOn);
    snapSw.setAttribute('aria-checked', String(isOn));
    snapSw.textContent = isOn ? '켜짐 ✓' : '꺼짐';
  }

  // 4-page circular color palette (0: basic, 1: ink, 2: pastel, 3: luminance shades)
  const pageIdx = Math.max(0, Math.min(3, state.cardColorPage || 0));
  let swatches;
  if (pageIdx < 3) {
    swatches = CARD_COLOR_PAGES[pageIdx];
  } else {
    let famIdx = findColorFamilyIndex(curColor);
    if (famIdx < 0) famIdx = Number.isInteger(p.toolBaseIdx[uKey]) ? p.toolBaseIdx[uKey] : (isHl ? 3 : 7);
    const fam = COLOR_FAMILIES[famIdx] || COLOR_FAMILIES[0];
    swatches = fam.shades.slice(1, 9);
  }

  const swBox = $('card-color-swatches');
  if (swBox) {
    swBox.innerHTML = '';
    const normCur = String(curColor || '').toLowerCase();
    swatches.forEach((hex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = hex.toLowerCase() === normCur;
      btn.className = `card-color-dot${active ? ' active' : ''}`;
      btn.dataset.color = hex;
      btn.style.background = hex;
      btn.setAttribute('aria-label', `색상 ${hex}`);
      if (active) {
        const strokeCol = isLightHex(hex) ? '#1f242d' : '#ffffff';
        btn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M5.5 12.5l4.2 4.2L18.5 7.5" fill="none" stroke="${strokeCol}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      }
      btn.addEventListener('click', () => {
        p.toolColors[uKey] = hex;
        const mFam = findColorFamilyIndex(hex);
        if (mFam >= 0) p.toolBaseIdx[uKey] = mFam;
        if (isHl) p.hlColor = hex;
        else p.penColor = hex;
        applyPrefsToEditor();
        markDirty();
      });
      swBox.appendChild(btn);
    });
  }

  const rainbowBtn = $('card-rainbow-btn');
  if (rainbowBtn) rainbowBtn.classList.toggle('active', pageIdx === 3);

  document.querySelectorAll('#card-color-dots .card-dot').forEach((d) => {
    d.classList.toggle('active', Number(d.dataset.cpage) === pageIdx);
  });
}

function syncReadingModeLockDOM() {
  const locked = !!state.readingMode;
  if (locked) {
    if (typeof dictState !== 'undefined' && dictState?.active && dictState.targetId === 'editor') {
      stopDictation(false);
    }
    const ae = document.activeElement;
    if (ae && (ae.id === 'editor-title-input' || ae.closest?.('#pages-track'))) {
      ae.blur();
    }
    if (typeof activePointer !== 'undefined' && activePointer) {
      cancelActivePointer(true);
    }
    if (typeof activePenPointers !== 'undefined') activePenPointers.clear();
    if (typeof lockedScrollPos !== 'undefined') lockedScrollPos = null;
    if (typeof pendingPenWriteFromKb !== 'undefined') pendingPenWriteFromKb = null;
    if (typeof charDragState !== 'undefined') charDragState = null;
  }

  document.querySelectorAll('#pages-track .page-text-editor, #pages-track .floating-text-body, #pages-track .check-text').forEach((el) => {
    el.contentEditable = locked ? 'false' : 'true';
  });
  document.querySelectorAll('#pages-track .check-line input[type="checkbox"]').forEach((cb) => {
    cb.disabled = locked;
  });

  const titleEl = $('editor-title-input');
  if (titleEl) {
    titleEl.readOnly = locked;
    titleEl.classList.toggle('reading-locked', locked);
  }

  $('tool-toolbar')?.classList.toggle('hidden', locked);
  $('editor-dictate-btn')?.classList.toggle('hidden', locked);
  $('attach-menu-btn')?.classList.toggle('hidden', locked);
  $('more-template-btn')?.classList.toggle('hidden', locked);
}

function applyPrefsToEditor() {
  const p = ensureUtensilPrefs();
  const ev = $('editor-view');
  ev.classList.toggle('reading-mode', state.readingMode);
  $('reading-mode-btn')?.classList.toggle('active', state.readingMode);
  $('reading-mode-banner')?.classList.toggle('hidden', !state.readingMode);
  $('reading-float-edit-btn')?.classList.add('hidden');
  const rmLbl = $('reading-mode-menu-label');
  if (rmLbl) {
    const rmKey = state.readingMode ? 'reading_menu_on' : 'reading_menu_off';
    rmLbl.setAttribute('data-i18n', rmKey);
    rmLbl.textContent = tStr(state.lang, rmKey, state.readingMode ? '필기 잠금 해제 (편집으로 전환)' : '필기 잠금 (읽기 모드)');
  }
  syncReadingModeLockDOM();

  // Tool mode classes
  const isDraw = state.tool !== 'keyboard';
  ev.classList.toggle('mode-keyboard', state.tool === 'keyboard');
  ev.classList.toggle('mode-draw', isDraw);
  ev.classList.toggle('mode-eraser', state.tool === 'eraser');
  ev.classList.toggle('mode-lasso', state.tool === 'lasso');
  ev.classList.toggle('pen-only-on', !!p.penOnly);
  ev.classList.toggle('pen-only-off', !p.penOnly);

  $('tool-keyboard-btn')?.classList.toggle('active', state.tool === 'keyboard');
  $('tool-pen-btn')?.classList.toggle('active', state.tool === 'pen');
  $('tool-highlighter-btn')?.classList.toggle('active', state.tool === 'highlighter');
  $('tool-eraser-btn')?.classList.toggle('active', state.tool === 'eraser');
  $('tool-lasso-btn')?.classList.toggle('active', state.tool === 'lasso');

  const penBody = $('pen-dock-body');
  if (penBody) {
    penBody.setAttribute('fill', p.penColor || '#1857eb');
    penBody.setAttribute('stroke', isLightHex(p.penColor) ? '#4a5365' : (p.penColor || '#1857eb'));
  }
  const hlBody = $('hl-dock-body');
  if (hlBody) hlBody.setAttribute('fill', p.hlColor || '#ffe047');

  $('shape-snap-btn')?.classList.toggle('active', !!p.shapeSnap);
  $('tool-ruler-btn')?.classList.toggle('active', !!state.ruler.open);
  $('pen-only-btn')?.classList.toggle('active', !!p.penOnly);
  $('easy-pad-btn')?.classList.toggle('active', state.easyPad.open);
  if (state.readingMode && state.ruler.open) {
    state.ruler.open = false;
    state.ruler.activeEdge = null;
  }
  updateRulerDOM();

  // Show format bar only in keyboard mode (hide in reading mode)
  $('format-bar')?.classList.toggle('hidden', state.readingMode || state.tool !== 'keyboard');

  // Close floating pen card if switched away from pen/highlighter or into reading mode
  if (state.readingMode || (state.tool !== 'pen' && state.tool !== 'highlighter')) {
    closePenCard();
  } else if (state.penCardOpen) {
    renderSamsungPenCard();
  }

  // Dock class (default bottom)
  const body = $('editor-body');
  body.className = `editor-body dock-${p.dock || 'bottom'}`;
  document.querySelectorAll('[data-dock]').forEach((b) => {
    b.classList.toggle('active', b.dataset.dock === (p.dock || 'bottom'));
  });

  // View mode
  const scroller = $('pages-scroll');
  scroller.className = `pages-scroll view-${p.viewMode || 'vertical'}`;
  document.querySelectorAll('[data-viewmode]').forEach((b) => {
    b.classList.toggle('active', b.dataset.viewmode === p.viewMode);
  });
  $('page-nav-bar')?.classList.toggle('hidden', p.viewMode === 'vertical');

  renderFavoritePensStrip();
  syncPopoverControls();
  updatePagePositionBadge();
  if (ev.classList.contains('active')) {
    requestAnimationFrame(() => applyScaleToFrames());
  }
}

function renderFavoritePensStrip() {
  const strip = $('favorite-pens-strip');
  if (!strip) return;
  strip.innerHTML = '';
  const p = state.data.prefs;
  for (const fav of p.favoritePens) {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isActive = state.tool === 'pen' && p.penType === fav.penType && p.penColor === fav.color && Math.abs(p.penSize - fav.size) < 0.1;
    btn.className = `fav-pen-dot${isActive ? ' active' : ''}`;
    btn.title = `${PEN_LABELS[fav.penType] || '펜'} · 굵기 ${fav.size} (우클릭: 삭제)`;
    btn.innerHTML = `<span class="core" style="background:${fav.color}"></span>`;
    btn.addEventListener('click', () => {
      p.penType = fav.penType;
      p.penColor = fav.color;
      p.penSize = fav.size;
      p.penPressure = fav.pressure;
      state.tool = 'pen';
      closePopovers();
      applyPrefsToEditor();
      markDirty();
    });
    btn.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      if (p.favoritePens.length <= 1) return;
      p.favoritePens = p.favoritePens.filter((x) => x.id !== fav.id);
      renderFavoritePensStrip();
      markDirty();
      showToast('즐겨찾기 펜을 지웠습니다.');
    });
    strip.appendChild(btn);
  }
}

function syncPopoverControls() {
  const p = state.data.prefs;
  if ($('eraser-size-slider')) $('eraser-size-slider').value = p.eraserSize;
  if ($('eraser-size-val')) $('eraser-size-val').textContent = p.eraserSize;
  if ($('eraser-hl-only-toggle')) $('eraser-hl-only-toggle').checked = !!p.eraserHlOnly;
  document.querySelectorAll('[data-erasermode]').forEach((b) => {
    b.classList.toggle('active', b.dataset.erasermode === p.eraserMode);
  });
}

function updatePagePositionBadge() {
  const note = activeNote();
  if (!note) return;
  const total = note.pages.length;
  const idx = Math.min(state.activePageIndex, total - 1);
  state.activePageIndex = Math.max(0, idx);
  const label = state.data.prefs.viewMode === 'spread' && idx + 1 < total
    ? `${idx + 1}–${idx + 2} / ${total}`
    : `${idx + 1} / ${total}`;
  $('page-position-badge').textContent = label;
  $('page-nav-label').textContent = label;
  $('prev-page-btn').disabled = idx === 0;
  const step = state.data.prefs.viewMode === 'spread' ? 2 : 1;
  $('next-page-btn').disabled = idx + step >= total;
}

/* ==================== PAGE RENDERING & SCALING ==================== */
function computeFitScale() {
  const scroller = $('pages-scroll');
  const availW = Math.max(300, scroller.clientWidth - 36);
  const viewMode = state.data.prefs.viewMode || 'vertical';
  if (state.zoomOverride !== null) return state.zoomOverride;
  if (viewMode === 'spread') {
    const pairAvail = Math.max(300, availW - 18);
    return Math.min(1.0, pairAvail / (PAGE_W * 2));
  }
  return Math.min(1.08, availW / PAGE_W);
}

function applyScaleToFrames() {
  const scale = computeFitScale();
  state.currentScale = scale;
  const pct = Math.round(scale * 100);
  $('zoom-val').textContent = state.zoomOverride === null ? `맞춤 (${pct}%)` : `${pct}%`;
  const zBtn = $('topbar-zoom-btn');
  if (zBtn) {
    zBtn.textContent = `${pct}%`;
    zBtn.classList.toggle('hidden', state.zoomOverride === null);
  }
  document.querySelectorAll('.page-frame').forEach((frame) => {
    frame.style.width = `${Math.round(PAGE_W * scale)}px`;
    frame.style.height = `${Math.round(PAGE_H * scale)}px`;
    const pageEl = frame.querySelector('.note-page');
    if (pageEl) pageEl.style.transform = `scale(${scale})`;
  });
}

function getPdfImage(dataUrl) {
  if (!dataUrl) return Promise.resolve(null);
  if (state.pdfImgCache.has(dataUrl)) return Promise.resolve(state.pdfImgCache.get(dataUrl));
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      state.pdfImgCache.set(dataUrl, img);
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

function renderEditorPages() {
  const note = activeNote();
  const track = $('pages-track');
  track.innerHTML = '';
  if (!note) return;

  const viewMode = state.data.prefs.viewMode || 'vertical';
  let visibleIndices = [];
  if (viewMode === 'vertical') {
    visibleIndices = note.pages.map((_, i) => i);
  } else if (viewMode === 'single') {
    visibleIndices = [Math.min(state.activePageIndex, note.pages.length - 1)];
  } else {
    const start = Math.floor(state.activePageIndex / 2) * 2;
    state.activePageIndex = start;
    visibleIndices = [start];
    if (start + 1 < note.pages.length) visibleIndices.push(start + 1);
  }

  for (const idx of visibleIndices) {
    const page = note.pages[idx];
    const frame = createPageElement(page, idx);
    track.appendChild(frame);
  }

  applyScaleToFrames();
  updatePagePositionBadge();
  updateEasyPadTargetBox();
  if (state.lasso) renderLassoOverlay();
  syncReadingModeLockDOM();
}

function createPageElement(page, idx) {
  const frame = document.createElement('div');
  frame.className = 'page-frame';
  frame.dataset.pageId = page.id;
  frame.dataset.pageIndex = String(idx);

  const pageEl = document.createElement('div');
  pageEl.className = `note-page${isDarkBg(page.background) ? ' dark-bg' : ''}`;
  pageEl.dataset.pageId = page.id;

  const bgCanvas = document.createElement('canvas');
  bgCanvas.className = 'page-bg-canvas';
  const hlCanvas = document.createElement('canvas');
  hlCanvas.className = 'highlighter-canvas';
  const contentLayer = document.createElement('div');
  contentLayer.className = 'page-content-layer';
  const inkCanvas = document.createElement('canvas');
  inkCanvas.className = 'ink-canvas';
  const liveCanvas = document.createElement('canvas');
  liveCanvas.className = 'live-canvas';

  const editor = document.createElement('div');
  editor.className = 'page-text-editor';
  editor.contentEditable = state.readingMode ? 'false' : 'true';
  editor.spellcheck = false;
  editor.dataset.placeholder = idx === 0
    ? trKo(
        state.lang,
        '여기를 눌러 키보드로 글자를 입력하거나, 하단 펜을 선택해 자유롭게 필기하세요.',
        'Chạm để gõ chữ hoặc chọn bút phía dưới để viết tay tự do.',
        'Tap here to type, or pick a pen below to handwrite freely.'
      )
    : trKo(state.lang, '이어서 입력하거나 필기하세요.', 'Tiếp tục gõ hoặc viết tay.', 'Continue typing or writing.');
  editor.innerHTML = page.html || '';

  // Sync checkbox states inside contenteditable
  editor.addEventListener('change', (e) => {
    if (e.target.matches('input[type="checkbox"]')) {
      const row = e.target.closest('.check-line');
      if (row) row.classList.toggle('checked', e.target.checked);
      page.html = editor.innerHTML;
      markDirty();
    }
  });
  editor.querySelectorAll('.check-line input[type="checkbox"]').forEach((cb) => {
    cb.closest('.check-line')?.classList.toggle('checked', cb.checked);
  });

  const syncPageText = (ev) => {
    if (page.html !== editor.innerHTML) {
      page.html = editor.innerHTML;
      markDirty(ev?.type === 'blur' || ev?.type === 'compositionend');
    }
  };
  editor.addEventListener('input', syncPageText);
  editor.addEventListener('compositionend', syncPageText);
  editor.addEventListener('keyup', syncPageText);
  editor.addEventListener('paste', () => setTimeout(() => syncPageText({ type: 'compositionend' }), 20));
  editor.addEventListener('blur', syncPageText);
  editor.addEventListener('focus', () => {
    state.activePageIndex = idx;
    updatePagePositionBadge();
    updateUndoRedoButtons();
  });

  // Pen auto-switch in keyboard mode is handled centrally by the #pages-scroll capture listener

  contentLayer.appendChild(editor);
  for (const item of page.floating || []) {
    contentLayer.appendChild(createFloatingElement(page, item));
  }

  pageEl.append(bgCanvas, hlCanvas, contentLayer, inkCanvas, liveCanvas);

  const numTag = document.createElement('div');
  numTag.className = 'page-num-tag';
  numTag.textContent = `${idx + 1}`;

  frame.append(pageEl, numTag);

  // Paint background/template/PDF and ink strokes
  const bgCtx = setupCanvas(bgCanvas);
  drawTemplate(bgCtx, page.template, page.background, null);
  if (page.pdfDataUrl) {
    getPdfImage(page.pdfDataUrl).then((img) => {
      if (img) drawTemplate(setupCanvas(bgCanvas), page.template, page.background, img);
    });
  }
  renderPageStrokes(hlCanvas, inkCanvas, page.strokes);

  // Bind ink/eraser/lasso handlers on liveCanvas
  bindLiveCanvas(page, idx, liveCanvas, hlCanvas, inkCanvas);
  return frame;
}

function redrawPageById(pageId) {
  const note = activeNote();
  if (!note) return;
  const page = note.pages.find((p) => p.id === pageId);
  if (!page) return;
  const frame = document.querySelector(`.page-frame[data-page-id="${pageId}"]`);
  if (!frame) return;
  const bgCanvas = frame.querySelector('.page-bg-canvas');
  const hlCanvas = frame.querySelector('.highlighter-canvas');
  const inkCanvas = frame.querySelector('.ink-canvas');
  const pageEl = frame.querySelector('.note-page');
  pageEl.classList.toggle('dark-bg', isDarkBg(page.background));

  const bgCtx = setupCanvas(bgCanvas);
  if (page.pdfDataUrl && state.pdfImgCache.has(page.pdfDataUrl)) {
    drawTemplate(bgCtx, page.template, page.background, state.pdfImgCache.get(page.pdfDataUrl));
  } else {
    drawTemplate(bgCtx, page.template, page.background, null);
  }
  const hiIds = state.lasso && state.lasso.pageId === page.id ? state.lasso.ids : null;
  renderPageStrokes(hlCanvas, inkCanvas, page.strokes, hiIds);
  if (state.lasso && state.lasso.pageId === page.id) renderLassoOverlay();
}

function syncAllPageEditorsToData() {
  const note = activeNote();
  if (!note) return;
  document.querySelectorAll('.page-frame').forEach((frame) => {
    const pid = frame.dataset.pageId;
    const page = note.pages.find((p) => p.id === pid);
    if (!page) return;
    const editor = frame.querySelector('.page-text-editor');
    if (editor) {
      editor.querySelectorAll('.check-line input[type="checkbox"]').forEach((cb) => {
        if (cb.checked) cb.setAttribute('checked', '');
        else cb.removeAttribute('checked');
      });
      page.html = editor.innerHTML;
    }
  });
}

/* ==================== FLOATING TEXTBOXES & IMAGES ==================== */
function createFloatingElement(page, item) {
  const wrap = document.createElement('div');
  wrap.className = `floating-item ${item.type}`;
  wrap.dataset.itemId = item.id;
  wrap.style.left = `${item.x}px`;
  wrap.style.top = `${item.y}px`;
  wrap.style.width = `${item.w}px`;
  wrap.style.height = `${item.h}px`;

  const handle = document.createElement('div');
  handle.className = 'floating-handle';
  handle.innerHTML = `<span>${item.type === 'image' ? '이미지' : '글상자'}</span><button type="button" class="floating-del-btn" title="삭제">✕</button>`;
  handle.querySelector('.floating-del-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    page.floating = page.floating.filter((x) => x.id !== item.id);
    wrap.remove();
    markDirty();
  });

  // Drag move
  handle.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.floating-del-btn')) return;
    e.preventDefault();
    e.stopPropagation();
    handle.setPointerCapture(e.pointerId);
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = item.x;
    const origY = item.y;
    const onMove = (ev) => {
      const s = state.currentScale || 1;
      item.x = Math.max(0, Math.min(PAGE_W - 60, origX + (ev.clientX - startX) / s));
      item.y = Math.max(0, Math.min(PAGE_H - 40, origY + (ev.clientY - startY) / s));
      wrap.style.left = `${item.x}px`;
      wrap.style.top = `${item.y}px`;
    };
    const onUp = () => {
      handle.releasePointerCapture(e.pointerId);
      handle.removeEventListener('pointermove', onMove);
      handle.removeEventListener('pointerup', onUp);
      markDirty();
    };
    handle.addEventListener('pointermove', onMove);
    handle.addEventListener('pointerup', onUp);
  });

  wrap.appendChild(handle);

  if (item.type === 'textbox') {
    const body = document.createElement('div');
    body.className = 'floating-text-body';
    body.contentEditable = state.readingMode ? 'false' : 'true';
    body.spellcheck = false;
    body.innerHTML = item.html || '글상자에 입력';
    const syncFloatText = (ev) => {
      if (item.html !== body.innerHTML) {
        item.html = body.innerHTML;
        markDirty(ev?.type === 'blur' || ev?.type === 'compositionend');
      }
    };
    body.addEventListener('input', syncFloatText);
    body.addEventListener('compositionend', syncFloatText);
    body.addEventListener('keyup', syncFloatText);
    body.addEventListener('blur', syncFloatText);
    wrap.appendChild(body);
  } else if (item.type === 'image') {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = '첨부 이미지';
    wrap.appendChild(img);
  }

  const resize = document.createElement('div');
  resize.className = 'floating-resize';
  resize.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    resize.setPointerCapture(e.pointerId);
    const startX = e.clientX;
    const startY = e.clientY;
    const origW = item.w;
    const origH = item.h;
    const onMove = (ev) => {
      const s = state.currentScale || 1;
      item.w = Math.max(110, Math.min(PAGE_W - item.x, origW + (ev.clientX - startX) / s));
      item.h = Math.max(64, Math.min(PAGE_H - item.y, origH + (ev.clientY - startY) / s));
      wrap.style.width = `${item.w}px`;
      wrap.style.height = `${item.h}px`;
    };
    const onUp = () => {
      resize.releasePointerCapture(e.pointerId);
      resize.removeEventListener('pointermove', onMove);
      resize.removeEventListener('pointerup', onUp);
      markDirty();
    };
    resize.addEventListener('pointermove', onMove);
    resize.addEventListener('pointerup', onUp);
  });
  wrap.appendChild(resize);
  return wrap;
}

function addTextBox() {
  const page = activePage();
  if (!page) return;
  if (state.readingMode) {
    showToast('읽기 모드에서는 추가할 수 없습니다.');
    return;
  }
  state.tool = 'keyboard';
  applyPrefsToEditor();
  const offset = ((page.floating || []).length % 5) * 24;
  const item = {
    id: uid('tb'),
    type: 'textbox',
    x: 420,
    y: 260 + offset,
    w: 290,
    h: 112,
    html: '자유 위치 메모입니다.',
  };
  page.floating.push(item);
  const frame = document.querySelector(`.page-frame[data-page-id="${page.id}"]`);
  if (frame) {
    const el = createFloatingElement(page, item);
    frame.querySelector('.page-content-layer').appendChild(el);
    setTimeout(() => {
      const b = el.querySelector('.floating-text-body');
      if (b) b.focus();
    }, 30);
  }
  markDirty();
  showToast('글상자를 추가했습니다. 파란 막대로 옮길 수 있습니다.');
}

/* ==================== LIVE INK / ERASER / LASSO ENGINE ==================== */
function clientToPage(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) * PAGE_W) / rect.width,
    y: ((clientY - rect.top) * PAGE_H) / rect.height,
  };
}

let activePointer = null;
const activePenPointers = new Set();
let lockedScrollPos = null;
let twoFingerState = null;
let pendingFingerTap = null;
let lastFingerTap = null;
let pendingPenWriteFromKb = null;
let lastDoubleTapTs = 0;
let lastPrimaryPointerType = 'mouse';
let charDragState = null;
let selectionLock = {
  active: false,
  anchorNode: null,
  anchorOffset: 0,
  focusNode: null,
  focusOffset: 0,
  until: 0,
  restoring: false,
};

function readPointerPressure(e) {
  if (e && typeof e.pressure === 'number') {
    if (e.pressure > 0) return e.pressure;
    if (e.pointerType === 'pen') return 0.015;
  }
  return 0.5;
}

function setSelectionLock(anchorNode, anchorOffset, focusNode, focusOffset, durationMs = 260) {
  selectionLock.active = true;
  selectionLock.anchorNode = anchorNode;
  selectionLock.anchorOffset = anchorOffset;
  selectionLock.focusNode = focusNode;
  selectionLock.focusOffset = focusOffset;
  selectionLock.until = Date.now() + durationMs;
}

function applyCharSelection(editor, anchorNode, anchorOffset, focusNode, focusOffset, lockMs = 260) {
  editor.focus({ preventScroll: true });
  const sel = window.getSelection();
  if (!sel) return;
  selectionLock.restoring = true;
  try {
    if (typeof sel.setBaseAndExtent === 'function') {
      sel.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
    } else {
      const r = document.createRange();
      r.setStart(anchorNode, anchorOffset);
      r.setEnd(focusNode, focusOffset);
      sel.removeAllRanges();
      sel.addRange(r);
    }
    setSelectionLock(anchorNode, anchorOffset, focusNode, focusOffset, lockMs);
  } catch (_) {
    // fallback collapsed range
    try {
      const r = document.createRange();
      r.setStart(anchorNode, anchorOffset);
      r.collapse(true);
      sel.removeAllRanges();
      sel.addRange(r);
      setSelectionLock(anchorNode, anchorOffset, anchorNode, anchorOffset, lockMs);
    } catch (__) { /* ignore */ }
  } finally {
    selectionLock.restoring = false;
  }
}

function isLineEmptyElement(el) {
  if (!el || el.nodeType !== Node.ELEMENT_NODE) return true;
  if (el.classList.contains('check-line')) return false;
  return (el.textContent || '').replace(/\u200b/g, '').trim() === '';
}

function normalizeEditorLines(editor) {
  const nodes = Array.from(editor.childNodes);
  for (const node of nodes) {
    if (node.nodeType === Node.TEXT_NODE) {
      if ((node.nodeValue || '').length === 0) {
        node.remove();
        continue;
      }
      const div = document.createElement('div');
      node.replaceWith(div);
      div.appendChild(node);
    } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName === 'BR') {
      const div = document.createElement('div');
      node.replaceWith(div);
      div.appendChild(node);
    }
  }
}

function flashVirtualLine(pageEl, logicalY) {
  pageEl.querySelectorAll('.virtual-line-flash').forEach((el) => el.remove());
  const bar = document.createElement('div');
  bar.className = 'virtual-line-flash';
  const clampedY = Math.max(64, Math.min(PAGE_H - 96, logicalY));
  bar.style.top = `${clampedY}px`;
  pageEl.appendChild(bar);
  setTimeout(() => bar.remove(), 520);
}

/**
 * Hit-test the exact character boundary (or empty virtual line start) across ALL
 * text nodes and wrapped visual lines inside the page editor.
 */
function hitTestCharacterOnPage(frame, page, clientX, clientY, options = {}) {
  const { padEmptyLines = false } = options;
  const pageEl = frame.querySelector('.note-page');
  const editor = frame.querySelector('.page-text-editor');
  if (!pageEl || !editor) return null;

  normalizeEditorLines(editor);

  const pageRect = pageEl.getBoundingClientRect();
  const scale = pageRect.width / PAGE_W || 1;
  const pageY = Math.max(64, Math.min(PAGE_H - 72, (clientY - pageRect.top) / scale));
  const lineH = 32;
  const padTop = 64;
  const targetLineIdx = Math.max(0, Math.min(30, Math.floor((pageY - padTop) / lineH)));
  const targetBottomY = padTop + (targetLineIdx + 1) * lineH;

  if (padEmptyLines) {
    while (editor.lastElementChild && isLineEmptyElement(editor.lastElementChild)) {
      const lb = (editor.lastElementChild.getBoundingClientRect().bottom - pageRect.top) / scale;
      if (lb > targetBottomY + lineH * 0.6) {
        editor.lastElementChild.remove();
      } else {
        break;
      }
    }
    if (!editor.firstElementChild) {
      const d = document.createElement('div');
      d.innerHTML = '<br>';
      editor.appendChild(d);
    }
    let guard = 0;
    while (guard++ < 40) {
      const lastEl = editor.lastElementChild;
      const lastBottom = (lastEl.getBoundingClientRect().bottom - pageRect.top) / scale;
      if (lastBottom + lineH * 0.45 >= targetBottomY || lastBottom >= PAGE_H - 72) break;
      const d = document.createElement('div');
      d.innerHTML = '<br>';
      editor.appendChild(d);
    }
  } else if (!editor.firstElementChild) {
    const d = document.createElement('div');
    d.innerHTML = '<br>';
    editor.appendChild(d);
  }

  // Collect every character rect across ALL text nodes in the editor
  const charPoints = [];
  const walker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT);
  let tn;
  const measureRange = document.createRange();
  while ((tn = walker.nextNode())) {
    const txt = tn.nodeValue || '';
    for (let i = 0; i < txt.length; i++) {
      if (txt[i] === '\n' || txt[i] === '\u200b') continue;
      measureRange.setStart(tn, i);
      measureRange.setEnd(tn, i + 1);
      const rects = measureRange.getClientRects();
      const r = rects && rects.length > 0 ? rects[rects.length - 1] : measureRange.getBoundingClientRect();
      if (!r || (r.width === 0 && r.height === 0)) continue;
      charPoints.push({
        node: tn,
        offset: i,
        left: r.left,
        right: r.right,
        top: r.top,
        bottom: r.bottom,
        midY: (r.top + r.bottom) / 2,
      });
    }
  }

  // Group chars into visual horizontal lines (handles wrapped long paragraphs accurately)
  const visualLines = [];
  for (const cp of charPoints) {
    let line = visualLines.find((l) => Math.abs(l.midY - cp.midY) < 13 * scale);
    if (!line) {
      line = { midY: cp.midY, top: cp.top, bottom: cp.bottom, chars: [] };
      visualLines.push(line);
    }
    line.chars.push(cp);
    line.top = Math.min(line.top, cp.top);
    line.bottom = Math.max(line.bottom, cp.bottom);
    line.midY = line.chars.reduce((acc, c) => acc + c.midY, 0) / line.chars.length;
  }

  let nearestTextLine = null;
  let minTextLineDist = Infinity;
  for (const vl of visualLines) {
    const vDist = clientY < vl.top ? vl.top - clientY : clientY > vl.bottom ? clientY - vl.bottom : 0;
    const centerTie = Math.abs(clientY - vl.midY) * 0.001;
    const score = vDist + centerTie;
    if (score < minTextLineDist) {
      minTextLineDist = score;
      nearestTextLine = { line: vl, vDist };
    }
  }

  if (nearestTextLine && nearestTextLine.vDist <= 19 * scale) {
    const vl = nearestTextLine.line;
    let bestBoundary = {
      node: vl.chars[0].node,
      offset: vl.chars[0].offset,
      dist: Infinity,
    };
    for (const cp of vl.chars) {
      const dl = Math.abs(clientX - cp.left);
      if (dl < bestBoundary.dist) {
        bestBoundary = { node: cp.node, offset: cp.offset, dist: dl };
      }
      const dr = Math.abs(clientX - cp.right);
      if (dr < bestBoundary.dist) {
        bestBoundary = { node: cp.node, offset: cp.offset + 1, dist: dr };
      }
    }
    return {
      editor,
      pageEl,
      node: bestBoundary.node,
      offset: bestBoundary.offset,
      flashY: (vl.top - pageRect.top) / scale,
      onTextRow: true,
      nearGlyph: bestBoundary.dist <= 18 * scale,
    };
  }

  // Empty virtual line: return start of closest line block
  const candidates = [];
  Array.from(editor.children).forEach((child) => {
    if (child.tagName === 'UL' || child.tagName === 'OL') {
      Array.from(child.children).forEach((li) => candidates.push(li));
    } else if (child.classList.contains('check-line')) {
      const span = child.querySelector('.check-text');
      if (span) candidates.push(span);
    } else {
      candidates.push(child);
    }
  });
  let bestBlock = editor.lastElementChild;
  let bestBlockDist = Infinity;
  for (const el of candidates) {
    const r = el.getBoundingClientRect();
    const d = clientY < r.top ? r.top - clientY : clientY > r.bottom ? clientY - r.bottom : 0;
    const tie = Math.abs(clientY - (r.top + r.bottom) / 2);
    const score = d * 1000 + tie;
    if (score < bestBlockDist) {
      bestBlockDist = score;
      bestBlock = el;
    }
  }
  const br = bestBlock.getBoundingClientRect();
  return {
    editor,
    pageEl,
    node: bestBlock.firstChild && bestBlock.firstChild.nodeType === Node.TEXT_NODE ? bestBlock.firstChild : bestBlock,
    offset: 0,
    flashY: (br.top - pageRect.top) / scale,
    onTextRow: false,
    nearGlyph: false,
  };
}

function placeCursorAtVirtualLine(frame, page, clientX, clientY, options = {}) {
  const { showFlash = true, padEmptyLines = true } = options;
  if (state.readingMode) {
    showToast('읽기 모드에서는 편집이 잠겨 있습니다.');
    return false;
  }

  if (state.tool !== 'keyboard') {
    state.tool = 'keyboard';
    clearLasso();
    closePopovers();
    applyPrefsToEditor();
  }
  state.activePageIndex = Number(frame.dataset.pageIndex || 0);
  updatePagePositionBadge();

  const hit = hitTestCharacterOnPage(frame, page, clientX, clientY, { padEmptyLines });
  if (!hit) return false;

  applyCharSelection(hit.editor, hit.node, hit.offset, hit.node, hit.offset, 280);
  if (showFlash) flashVirtualLine(hit.pageEl, hit.flashY);
  page.html = hit.editor.innerHTML;
  markDirty();
  return true;
}

function bindPenMenuTapBridge() {
  const BTN_SEL = 'button, [role="button"], .swatch-btn, .palette-swatch, .base-swatch, .shade-swatch, .fav-pen-dot, .fmt-color-dot, .choice-btn, .menu-item-btn, .drawer-item, .seg-btn, a.mini-pill-btn';
  let lastSynthTarget = null;
  let lastSynthTs = 0;

  window.addEventListener('click', (e) => {
    if (e.isTrusted && lastSynthTarget && (Date.now() - lastSynthTs) < 220) {
      if (e.target === lastSynthTarget || lastSynthTarget.contains(e.target)) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
  }, true);

  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'pen') return;
    if (activePointer) return;
    const btn = e.target.closest?.(BTN_SEL);
    if (!btn || btn.disabled) return;

    const tap = {
      pointerId: e.pointerId,
      target: btn,
      startX: e.clientX,
      startY: e.clientY,
      startTs: Date.now(),
      nativeClicked: false,
    };

    const onWinClick = (ev) => {
      if (ev.target === tap.target || tap.target.contains(ev.target)) {
        tap.nativeClicked = true;
      }
    };
    const cleanup = () => {
      window.removeEventListener('click', onWinClick, true);
      window.removeEventListener('pointerup', onUp, true);
      window.removeEventListener('pointercancel', onCancel, true);
    };
    const onCancel = (ev) => {
      if (ev.pointerId !== tap.pointerId) return;
      cleanup();
    };
    const onUp = (ev) => {
      if (ev.pointerId !== tap.pointerId) return;
      window.removeEventListener('pointerup', onUp, true);
      window.removeEventListener('pointercancel', onCancel, true);
      const dist = Math.hypot(ev.clientX - tap.startX, ev.clientY - tap.startY);
      const dt = Date.now() - tap.startTs;
      setTimeout(() => {
        window.removeEventListener('click', onWinClick, true);
        if (!tap.nativeClicked && dist <= 14 && dt <= 450
          && document.body.contains(tap.target) && !tap.target.disabled) {
          lastSynthTarget = tap.target;
          lastSynthTs = Date.now();
          tap.target.click();
        }
      }, 110);
    };

    window.addEventListener('click', onWinClick, true);
    window.addEventListener('pointerup', onUp, true);
    window.addEventListener('pointercancel', onCancel, true);
  }, true);
}

function bindMenuFingerSwipeShield() {
  const PANEL_SEL = '#samsung-pen-card, #tool-toolbar, #editor-topbar, #lasso-bar, #page-nav-bar, .popover';
  const CTRL_SEL = 'button, [role="button"], [role="switch"], .card-color-dot, .card-cpage-btn, .card-dot, .swatch-btn, .choice-btn, .menu-item-btn';
  const NATIVE_SEL = 'input[type="text"], input[type="search"], select, textarea, input[type="range"], input[type="checkbox"], a[href]';
  let activeTap = null;
  let lastTouchSynthTarget = null;
  let lastTouchSynthTs = 0;

  // Deduplicate synthetic click vs delayed browser click on touch devices
  window.addEventListener('click', (e) => {
    if (e.isTrusted && lastTouchSynthTarget && (Date.now() - lastTouchSynthTs) < 280) {
      if (e.target === lastTouchSynthTarget || lastTouchSynthTarget.contains(e.target)) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
  }, true);

  document.querySelectorAll(PANEL_SEL).forEach((panel) => {
    panel.addEventListener('touchstart', (e) => {
      if (e.target.closest('#size-slider-track')) return; // handled by bindInlineSizeSlider
      if (e.target.closest(NATIVE_SEL)) return;
      const touches = getTouchListArray(e.touches);
      if (touches.length !== 1) return;
      const t = touches[0];
      if (t.touchType === 'stylus') return; // handled by bindPenMenuTapBridge
      const btn = e.target.closest(CTRL_SEL);
      if (btn && !btn.disabled) {
        // Immediately cancel iPadOS WKWebView Back/Forward swipe recognizer on circular/edge controls
        e.preventDefault();
        activeTap = { id: t.identifier, btn, x: t.clientX, y: t.clientY, ts: Date.now(), moved: false };
      } else {
        e.preventDefault();
      }
    }, { capture: true, passive: false });

    panel.addEventListener('touchmove', (e) => {
      if (e.target.closest('#size-slider-track')) return;
      if (e.target.closest('input[type="range"]')) return;
      const touches = getTouchListArray(e.touches);
      if (activeTap && touches.length === 1) {
        const t = touches[0];
        if (Math.hypot(t.clientX - activeTap.x, t.clientY - activeTap.y) > 18) {
          activeTap.moved = true;
        }
      }
      if (!e.target.closest('input[type="text"], input[type="search"], select, textarea')) {
        e.preventDefault();
      }
    }, { capture: true, passive: false });

    panel.addEventListener('touchend', (e) => {
      if (!activeTap) return;
      const changed = getTouchListArray(e.changedTouches);
      const match = changed.find((t) => t.identifier === activeTap.id);
      if (!match) return;
      const tap = activeTap;
      activeTap = null;
      const dist = Math.hypot(match.clientX - tap.x, match.clientY - tap.y);
      if (!tap.moved && dist <= 18 && (Date.now() - tap.ts) <= 650 && !tap.btn.disabled && document.body.contains(tap.btn)) {
        e.preventDefault();
        lastTouchSynthTarget = tap.btn;
        lastTouchSynthTs = Date.now();
        tap.btn.click();
      }
    }, { capture: true, passive: false });

    panel.addEventListener('touchcancel', () => { activeTap = null; }, { capture: true, passive: true });
  });

  // Global screen-edge Back/Forward swipe guard inside editor (34px left/right edge zone)
  document.addEventListener('touchstart', (e) => {
    if (!$('editor-view')?.classList.contains('active')) return;
    if (e.target.closest('a[href], input, select, textarea')) return;
    const touches = getTouchListArray(e.touches);
    if (touches.length !== 1) return;
    const t = touches[0];
    if (t.clientX <= 34 || t.clientX >= (window.innerWidth - 34)) {
      e.preventDefault();
    }
  }, { capture: true, passive: false });
}

function bindSelectionGuard() {
  document.addEventListener('selectionchange', () => {
    if (!selectionLock.active || selectionLock.restoring) return;
    if (Date.now() > selectionLock.until) {
      selectionLock.active = false;
      return;
    }
    const sel = window.getSelection();
    if (!sel) return;
    if (sel.anchorNode === selectionLock.anchorNode
      && sel.anchorOffset === selectionLock.anchorOffset
      && sel.focusNode === selectionLock.focusNode
      && sel.focusOffset === selectionLock.focusOffset) {
      return;
    }
    // Restore exact character-level cursor/selection if iPadOS tried to expand to a full paragraph
    if (!selectionLock.anchorNode?.isConnected || !selectionLock.focusNode?.isConnected) {
      selectionLock.active = false;
      return;
    }
    selectionLock.restoring = true;
    try {
      if (typeof sel.setBaseAndExtent === 'function') {
        sel.setBaseAndExtent(
          selectionLock.anchorNode,
          selectionLock.anchorOffset,
          selectionLock.focusNode,
          selectionLock.focusOffset
        );
      }
    } catch (_) { /* ignore */ } finally {
      selectionLock.restoring = false;
    }
  });
}

function shouldIgnoreTouch(e) {
  if (!state.data.prefs.penOnly) return false;
  return e.pointerType === 'touch';
}

function getTouchListArray(touchList) {
  const out = [];
  if (!touchList) return out;
  for (let i = 0; i < touchList.length; i++) out.push(touchList[i]);
  return out;
}

function isStylusTouchEvent(e) {
  if (activePenPointers.size > 0) return true;
  const all = getTouchListArray(e.touches).concat(getTouchListArray(e.changedTouches));
  return all.some((t) => t.touchType === 'stylus');
}

function cancelActivePointer(preservePenStroke = false) {
  if (!activePointer) return;
  const ap = activePointer;
  if (preservePenStroke && ap.kind === 'draw' && ap.pointerType === 'pen' && ap.stroke.points.length >= 2) {
    finishLivePointer();
    return;
  }
  const ctx = ap.liveCtx || setupCanvas(ap.liveCanvas);
  if (ap.kind === 'draw' && ap.liveState?.dirtyBBox) {
    clearCanvasRegion(ctx, ap.liveState.dirtyBBox);
  } else if (ap.kind === 'erase' && ap.cursorBBox) {
    clearCanvasRegion(ctx, ap.cursorBBox);
  } else {
    ctx.clearRect(0, 0, PAGE_W, PAGE_H);
  }
  if (ap.rulerLock || state.ruler.activeEdge) {
    state.ruler.activeEdge = null;
    $('ruler-draw-len')?.classList.add('hidden');
    updateRulerDOM();
  }
  activePointer = null;
}

function bindLiveCanvas(page, idx, liveCanvas, hlCanvas, inkCanvas) {
  liveCanvas.addEventListener('pointerdown', (e) => {
    if (state.readingMode || state.tool === 'keyboard') return;
    if (activeMenuPointers.has(e.pointerId) || state.openPopover || isPointInMenuOrOutsideStage(e)) return;
    if (e.pointerType === 'touch' && twoFingerState) return;
    if (shouldIgnoreTouch(e)) return; // 1-finger touch never draws in pen-only mode
    if (e.pointerType === 'pen') {
      activePenPointers.add(e.pointerId);
      twoFingerState = null;
    }
    closePopovers();
    state.activePageIndex = idx;
    updatePagePositionBadge();
    startLivePointer(e, page, liveCanvas, hlCanvas, inkCanvas);
  });
}

function bindStageGestures() {
  const scroller = $('pages-scroll');

  const lockScroll = () => {
    lockedScrollPos = { top: scroller.scrollTop, left: scroller.scrollLeft };
  };

  // Top-priority hard gate: menu/card/popover/outside-stage pointers NEVER leak onto note canvas!
  window.addEventListener('pointerdown', (e) => {
    if (state.openPopover) {
      const pop = $(state.openPopover);
      if (pop && !pop.contains(e.target) && !e.target.closest?.('#tool-eraser-btn, #attach-menu-btn, #more-menu-btn')) {
        closePopovers();
        if (e.target.closest?.('#pages-scroll')) {
          activeMenuPointers.add(e.pointerId);
          e.preventDefault();
          e.stopPropagation();
          return;
        }
      }
    }
    if (state.penCardOpen) {
      const card = $('samsung-pen-card');
      if (card && !card.contains(e.target) && !e.target.closest?.('#tool-pen-btn, #tool-highlighter-btn')) {
        closePenCard();
        if (e.target.closest?.('#pages-scroll')) {
          activeMenuPointers.add(e.pointerId);
          e.preventDefault();
          e.stopPropagation();
          return;
        }
      }
    }
    if (isPointInMenuOrOutsideStage(e)) {
      activeMenuPointers.add(e.pointerId);
      pendingPenWriteFromKb = null;
      charDragState = null;
    }
  }, true);

  window.addEventListener('pointerup', (e) => {
    setTimeout(() => activeMenuPointers.delete(e.pointerId), 0);
  }, true);
  window.addEventListener('pointercancel', (e) => {
    setTimeout(() => activeMenuPointers.delete(e.pointerId), 0);
  }, true);

  scroller.addEventListener('pointerdown', (e) => {
    if (activeMenuPointers.has(e.pointerId) || state.openPopover || isPointInMenuOrOutsideStage(e)) return;
    if (state.readingMode) {
      pendingPenWriteFromKb = null;
      charDragState = null;
      return;
    }
    lastPrimaryPointerType = e.pointerType || 'mouse';
    const isUI = !!e.target.closest('button, input, select, a, audio, .floating-handle, .floating-resize');

    if (e.pointerType === 'pen') {
      lastFingerTap = null;
      pendingFingerTap = null;
      activePenPointers.add(e.pointerId);
      twoFingerState = null;
      lockScroll();
      if (!isUI) e.preventDefault();
      // In any drawing mode, guarantee keyboard never stays open or pops up
      if (!isUI && state.tool !== 'keyboard') {
        const ae = document.activeElement;
        if (ae && (ae.classList?.contains('page-text-editor') || ae.classList?.contains('floating-text-body'))) {
          ae.blur();
        }
      }
    }

    if (!state.readingMode && state.tool === 'keyboard' && !isUI) {
      if (e.pointerType === 'touch' && twoFingerState) return;
      const frame = e.target.closest('.page-frame');
      if (frame && !e.target.closest('.floating-item')) {
        const note = activeNote();
        const page = note?.pages.find((p) => p.id === frame.dataset.pageId);
        if (page) {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          e.preventDefault();
          const hit = hitTestCharacterOnPage(frame, page, e.clientX, e.clientY, { padEmptyLines: false });

          // Apple Pencil in keyboard mode: NEVER call focus() on pointerdown!
          if (e.pointerType === 'pen') {
            if (hit && hit.onTextRow && hit.nearGlyph) {
              charDragState = {
                pointerId: e.pointerId,
                pointerType: 'pen',
                isPen: true,
                frame,
                page,
                startX: e.clientX,
                startY: e.clientY,
                anchorNode: hit.node,
                anchorOffset: hit.offset,
                dragging: false,
              };
            } else {
              pendingPenWriteFromKb = {
                pointerId: e.pointerId,
                startEvent: {
                  pointerId: e.pointerId,
                  pointerType: 'pen',
                  clientX: e.clientX,
                  clientY: e.clientY,
                  pressure: readPointerPressure(e),
                  preventDefault() {},
                },
                startX: e.clientX,
                startY: e.clientY,
                frame,
                page,
              };
            }
            return;
          }

          // Finger or mouse in keyboard mode: immediate 1-character cursor / drag selection
          if (hit) {
            state.activePageIndex = Number(frame.dataset.pageIndex || 0);
            updatePagePositionBadge();
            charDragState = {
              pointerId: e.pointerId,
              pointerType: e.pointerType || 'mouse',
              isPen: false,
              frame,
              page,
              startX: e.clientX,
              startY: e.clientY,
              anchorNode: hit.node,
              anchorOffset: hit.offset,
              dragging: false,
            };
            applyCharSelection(hit.editor, hit.node, hit.offset, hit.node, hit.offset, 300);
          }
        }
      }
      return;
    }
  }, true);

  // Block browser native double-click/triple-click paragraph auto-selection inside the text editor
  scroller.addEventListener('mousedown', (e) => {
    if (state.tool === 'keyboard' && !state.readingMode && e.detail >= 2 && e.target.closest('.page-text-editor')) {
      e.preventDefault();
      const frame = e.target.closest('.page-frame');
      const page = activeNote()?.pages.find((p) => p.id === frame?.dataset.pageId);
      if (frame && page) {
        placeCursorAtVirtualLine(frame, page, e.clientX, e.clientY, { showFlash: true, padEmptyLines: false });
      }
    }
  }, true);

  // Global move/up/cancel for ink drawing AND 1-character drag selection
  window.addEventListener('pointermove', (e) => {
    if (activeMenuPointers.has(e.pointerId)) return;
    if (pendingPenWriteFromKb && pendingPenWriteFromKb.pointerId === e.pointerId) {
      const dist = Math.hypot(e.clientX - pendingPenWriteFromKb.startX, e.clientY - pendingPenWriteFromKb.startY);
      if (dist > 6) {
        const pw = pendingPenWriteFromKb;
        pendingPenWriteFromKb = null;
        e.preventDefault();
        const ae = document.activeElement;
        if (ae && ae.blur) ae.blur();
        state.tool = 'pen';
        state.data.prefs.lastTool = 'pen';
        state.activePageIndex = Number(pw.frame.dataset.pageIndex || 0);
        applyPrefsToEditor();
        closePopovers();
        startLivePointer(
          pw.startEvent,
          pw.page,
          pw.frame.querySelector('.live-canvas'),
          pw.frame.querySelector('.highlighter-canvas'),
          pw.frame.querySelector('.ink-canvas')
        );
        moveLivePointer(e);
        markDirty();
      }
      return;
    }

    if (charDragState && charDragState.pointerId === e.pointerId) {
      if (twoFingerState) {
        charDragState = null;
        return;
      }
      const dist = Math.hypot(e.clientX - charDragState.startX, e.clientY - charDragState.startY);
      if (dist > 9) {
        charDragState.dragging = true;
      }
      if (charDragState.dragging) {
        e.preventDefault();
        const hit = hitTestCharacterOnPage(
          charDragState.frame,
          charDragState.page,
          e.clientX,
          e.clientY,
          { padEmptyLines: false }
        );
        if (hit && hit.editor.contains(charDragState.anchorNode)) {
          applyCharSelection(
            hit.editor,
            charDragState.anchorNode,
            charDragState.anchorOffset,
            hit.node,
            hit.offset,
            260
          );
        }
      }
      return;
    }

    if (activePointer && activePointer.pointerId === e.pointerId) {
      if (e.buttons === 0 && e.pointerType === 'mouse') {
        finishLivePointer();
        return;
      }
      const isPen = activePointer.pointerType === 'pen' || e.pointerType === 'pen';
      if (isPen) {
        e.preventDefault();
      }
      const rawEvents = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : null;
      const events = rawEvents && rawEvents.length > 0 ? rawEvents : [e];
      const fallbackTx = Number.isFinite(e.tiltX) ? e.tiltX : 0;
      const fallbackTy = Number.isFinite(e.tiltY) ? e.tiltY : 0;
      if (activePointer.kind === 'draw') {
        let added = false;
        for (const ev of events) {
          if (appendDrawPoint(activePointer, ev, fallbackTx, fallbackTy)) added = true;
        }
        if (added) {
          drawLiveStrokeStep(activePointer.liveCtx, activePointer.stroke, activePointer.liveState);
        }
      } else if (activePointer.kind === 'erase') {
        const ap = activePointer;
        let lastX = ap.lastPt.x;
        let lastY = ap.lastPt.y;
        const sr = ap.stageRect;
        const cr = ap.canvasRect;
        const invW = PAGE_W / Math.max(1, cr.width);
        const invH = PAGE_H / Math.max(1, cr.height);
        for (const ev of events) {
          const cx = sr ? Math.max(sr.left + 1, Math.min(sr.right - 1, ev.clientX)) : ev.clientX;
          const cy = sr ? Math.max(sr.top + 1, Math.min(sr.bottom - 1, ev.clientY)) : ev.clientY;
          const px = (cx - cr.left) * invW;
          const py = (cy - cr.top) * invH;
          if (Math.hypot(px - lastX, py - lastY) < 0.8 && ev !== events[events.length - 1]) continue;
          applyEraserSweep(lastX, lastY, px, py, ev === events[events.length - 1]);
          lastX = px;
          lastY = py;
        }
        ap.lastPt = { x: lastX, y: lastY };
      } else {
        for (const ev of events) {
          moveLivePointer(ev, fallbackTx, fallbackTy);
        }
      }
    }
  }, { capture: true, passive: false });

  window.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'pen') activePenPointers.delete(e.pointerId);
    if (pendingPenWriteFromKb && pendingPenWriteFromKb.pointerId === e.pointerId) {
      const pw = pendingPenWriteFromKb;
      pendingPenWriteFromKb = null;
      placeCursorAtVirtualLine(pw.frame, pw.page, e.clientX, e.clientY, { showFlash: true, padEmptyLines: true });
    }
    if (charDragState && charDragState.pointerId === e.pointerId) {
      const ds = charDragState;
      charDragState = null;
      if (!ds.dragging) {
        const hit = hitTestCharacterOnPage(ds.frame, ds.page, e.clientX, e.clientY, { padEmptyLines: true });
        if (hit) {
          applyCharSelection(hit.editor, hit.node, hit.offset, hit.node, hit.offset, 280);
          if (!hit.onTextRow) flashVirtualLine(hit.pageEl, hit.flashY);
          ds.page.html = hit.editor.innerHTML;
          markDirty();
        }
      } else {
        const sel = window.getSelection();
        if (sel && sel.anchorNode && sel.focusNode) {
          setSelectionLock(sel.anchorNode, sel.anchorOffset, sel.focusNode, sel.focusOffset, 300);
        }
      }
    }
    if (activePointer && activePointer.pointerId === e.pointerId) {
      finishLivePointer();
    }
    if (activePenPointers.size === 0) lockedScrollPos = null;
  }, true);

  window.addEventListener('pointercancel', (e) => {
    if (e.pointerType === 'pen') activePenPointers.delete(e.pointerId);
    if (pendingPenWriteFromKb && pendingPenWriteFromKb.pointerId === e.pointerId) pendingPenWriteFromKb = null;
    if (charDragState && charDragState.pointerId === e.pointerId) charDragState = null;
    if (activePointer && activePointer.pointerId === e.pointerId) {
      cancelActivePointer(true);
    }
    if (activePenPointers.size === 0) lockedScrollPos = null;
  }, true);

  // Keep scroll frozen while pen is touching (secondary safeguard)
  scroller.addEventListener('scroll', () => {
    if (activePenPointers.size > 0 && lockedScrollPos) {
      scroller.scrollTop = lockedScrollPos.top;
      scroller.scrollLeft = lockedScrollPos.left;
    }
  }, { passive: true });

  // Non-passive TouchEvent gate: block ALL 1-finger/stylus scrolling; allow ONLY 2-finger pan & zoom
  const startTwoFinger = (t1, t2) => {
    const rect = scroller.getBoundingClientRect();
    const midX = (t1.clientX + t2.clientX) / 2;
    const midY = (t1.clientY + t2.clientY) / 2;
    const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
    const scale0 = state.currentScale || computeFitScale();
    twoFingerState = {
      dist0: Math.max(1, dist),
      scale0,
      contentX0: (midX - rect.left) + scroller.scrollLeft,
      contentY0: (midY - rect.top) + scroller.scrollTop,
    };
  };

  scroller.addEventListener('touchstart', (e) => {
    if (state.readingMode) {
      const allTouches = getTouchListArray(e.touches);
      if (allTouches.length >= 2) {
        pendingFingerTap = null;
        lastFingerTap = null;
        charDragState = null;
        e.preventDefault();
        startTwoFinger(allTouches[0], allTouches[1]);
      } else {
        twoFingerState = null;
        pendingFingerTap = null;
      }
      return;
    }
    const all = getTouchListArray(e.touches);
    const hasStylus = isStylusTouchEvent(e);
    if (hasStylus) {
      // Pen is down (even if palm also touches!) -> never pan or zoom
      twoFingerState = null;
      lockScroll();
      if (!e.target.closest('button, input, select')) e.preventDefault();
      return;
    }
    const fingers = all.filter((t) => t.touchType !== 'stylus');
    if (fingers.length >= 2) {
      pendingFingerTap = null;
      lastFingerTap = null;
      charDragState = null;
      e.preventDefault();
      // If a brief accidental 1-finger stroke just started, cancel it cleanly before panning/zooming
      if (activePointer && activePointer.pointerType === 'touch') {
        const dt = Date.now() - (activePointer.startedAt || 0);
        const pts = activePointer.stroke ? activePointer.stroke.points : [];
        let moveDist = 0;
        if (pts.length >= 2) {
          moveDist = Math.hypot(pts[pts.length - 1].x - pts[0].x, pts[pts.length - 1].y - pts[0].y);
        }
        if (dt < 220 || moveDist < 24 || activePointer.kind !== 'draw') {
          cancelActivePointer(false);
        }
      }
      startTwoFinger(fingers[0], fingers[1]);
    } else if (fingers.length === 1 && !e.target.closest('button, input, select, .floating-item')) {
      const f = fingers[0];
      pendingFingerTap = {
        id: f.identifier,
        startX: f.clientX,
        startY: f.clientY,
        curX: f.clientX,
        curY: f.clientY,
        startedAt: Date.now(),
        moved: false,
        frame: e.target.closest('.page-frame'),
      };
    } else {
      pendingFingerTap = null;
    }
  }, { capture: true, passive: false });

  scroller.addEventListener('touchmove', (e) => {
    if (state.readingMode) {
      const allTouches = getTouchListArray(e.touches);
      if (allTouches.length >= 2) {
        e.preventDefault();
        if (!twoFingerState) startTwoFinger(allTouches[0], allTouches[1]);
        const rect = scroller.getBoundingClientRect();
        const midX = (allTouches[0].clientX + allTouches[1].clientX) / 2;
        const midY = (allTouches[0].clientY + allTouches[1].clientY) / 2;
        const dist = Math.hypot(allTouches[1].clientX - allTouches[0].clientX, allTouches[1].clientY - allTouches[0].clientY);
        let newScale = twoFingerState.scale0;
        if (twoFingerState.dist0 > 24 && Math.abs(dist - twoFingerState.dist0) > 6) {
          newScale = Math.max(0.45, Math.min(2.4, twoFingerState.scale0 * (dist / twoFingerState.dist0)));
          state.zoomOverride = newScale;
          applyScaleToFrames();
        }
        const ratio = newScale / Math.max(0.01, twoFingerState.scale0);
        scroller.scrollLeft = Math.max(0, twoFingerState.contentX0 * ratio - (midX - rect.left));
        scroller.scrollTop = Math.max(0, twoFingerState.contentY0 * ratio - (midY - rect.top));
      }
      return;
    }
    const all = getTouchListArray(e.touches);
    const hasStylus = isStylusTouchEvent(e);
    if (hasStylus) {
      twoFingerState = null;
      pendingFingerTap = null;
      e.preventDefault();
      return;
    }
    const fingers = all.filter((t) => t.touchType !== 'stylus');
    if (fingers.length >= 2) {
      pendingFingerTap = null;
      lastFingerTap = null;
      charDragState = null;
      e.preventDefault();
      if (!twoFingerState) startTwoFinger(fingers[0], fingers[1]);
      const rect = scroller.getBoundingClientRect();
      const midX = (fingers[0].clientX + fingers[1].clientX) / 2;
      const midY = (fingers[0].clientY + fingers[1].clientY) / 2;
      const dist = Math.hypot(fingers[1].clientX - fingers[0].clientX, fingers[1].clientY - fingers[0].clientY);

      let newScale = twoFingerState.scale0;
      if (twoFingerState.dist0 > 24 && Math.abs(dist - twoFingerState.dist0) > 6) {
        newScale = Math.max(0.45, Math.min(2.4, twoFingerState.scale0 * (dist / twoFingerState.dist0)));
        state.zoomOverride = newScale;
        applyScaleToFrames();
      }
      const ratio = newScale / Math.max(0.01, twoFingerState.scale0);
      scroller.scrollLeft = Math.max(0, twoFingerState.contentX0 * ratio - (midX - rect.left));
      scroller.scrollTop = Math.max(0, twoFingerState.contentY0 * ratio - (midY - rect.top));
      return;
    }
    // Single finger drag NEVER scrolls the page
    if (fingers.length === 1) {
      if (pendingFingerTap && fingers[0].identifier === pendingFingerTap.id) {
        pendingFingerTap.curX = fingers[0].clientX;
        pendingFingerTap.curY = fingers[0].clientY;
        if (Math.hypot(pendingFingerTap.curX - pendingFingerTap.startX, pendingFingerTap.curY - pendingFingerTap.startY) > 14) {
          pendingFingerTap.moved = true;
        }
      }
      e.preventDefault();
    }
  }, { capture: true, passive: false });

  const endTouch = (e) => {
    const all = getTouchListArray(e.touches);
    const changed = getTouchListArray(e.changedTouches);
    const remainingStylus = all.some((t) => t.touchType === 'stylus');
    const changedStylus = changed.some((t) => t.touchType === 'stylus');
    if (!remainingStylus && activePenPointers.size === 0) {
      lockedScrollPos = null;
    }
    // Detect crisp 1-finger double tap on a page to place cursor on nearest virtual line / char
    if (e.type === 'touchend' && !remainingStylus && !changedStylus && all.length === 0 && pendingFingerTap) {
      const tap = pendingFingerTap;
      pendingFingerTap = null;
      const dt = Date.now() - tap.startedAt;
      if (!tap.moved && dt < 350 && tap.frame) {
        const now = Date.now();
        if (lastFingerTap
          && (now - lastFingerTap.time) <= 380
          && Math.hypot(tap.curX - lastFingerTap.x, tap.curY - lastFingerTap.y) <= 36) {
          const note = activeNote();
          const pg = note?.pages.find((p) => p.id === tap.frame.dataset.pageId);
          lastFingerTap = null;
          lastDoubleTapTs = now;
          if (pg) {
            e.preventDefault();
            placeCursorAtVirtualLine(tap.frame, pg, tap.curX, tap.curY);
          }
        } else {
          lastFingerTap = { time: now, x: tap.curX, y: tap.curY };
        }
      } else {
        lastFingerTap = null;
      }
    }
    const fingers = all.filter((t) => t.touchType !== 'stylus');
    if (fingers.length < 2) {
      twoFingerState = null;
    }
  };
  scroller.addEventListener('touchend', endTouch, { capture: true, passive: false });
  scroller.addEventListener('touchcancel', endTouch, { capture: true, passive: false });

  // Desktop mouse double-click mirrors 1-finger double-tap (never triggers after pen taps)
  scroller.addEventListener('dblclick', (e) => {
    if (Date.now() - lastDoubleTapTs < 450) return;
    if (lastPrimaryPointerType === 'pen') return;
    if (e.target.closest('button, input, select, .floating-item')) return;
    const frame = e.target.closest('.page-frame');
    if (!frame) return;
    const note = activeNote();
    const pg = note?.pages.find((p) => p.id === frame.dataset.pageId);
    if (!pg) return;
    e.preventDefault();
    placeCursorAtVirtualLine(frame, pg, e.clientX, e.clientY);
  });

  // Prevent whole-webview bounce drag ONLY inside the paper stage (NEVER lock top menus/toolbars or reading mode!)
  document.addEventListener('touchmove', (e) => {
    if (!state.readingMode
      && isStylusTouchEvent(e)
      && e.target.closest('#pages-scroll')
      && !e.target.closest('button, input, select, a, audio, .floating-handle, .floating-resize')) {
      e.preventDefault();
    }
  }, { capture: true, passive: false });

  // Support Mac trackpad pinch-zoom (ctrl+wheel) smoothly as well
  scroller.addEventListener('wheel', (e) => {
    if (e.ctrlKey) {
      e.preventDefault();
      const base = state.currentScale || computeFitScale();
      const next = Math.max(0.45, Math.min(2.4, base * (1 - e.deltaY * 0.004)));
      state.zoomOverride = next;
      applyScaleToFrames();
    }
  }, { passive: false });
}

function clientToPageFromRect(rect, clientX, clientY) {
  return {
    x: ((clientX - rect.left) * PAGE_W) / Math.max(1, rect.width),
    y: ((clientY - rect.top) * PAGE_H) / Math.max(1, rect.height),
  };
}

function appendDrawPoint(ap, e, fallbackTx = 0, fallbackTy = 0) {
  let pt;
  if (ap.rulerLock) {
    const proj = projectClientToRuler(ap.rulerLock, e.clientX, e.clientY);
    pt = clientToPageFromRect(ap.canvasRect, proj.clientX, proj.clientY);
    const lenEl = $('ruler-draw-len');
    if (lenEl) {
      const cm = Math.abs(proj.along - ap.rulerLock.startAlong) / 37.8;
      lenEl.textContent = `${cm.toFixed(1)}cm`;
      lenEl.classList.remove('hidden');
    }
  } else {
    const sr = ap.stageRect;
    const cx = sr ? Math.max(sr.left + 1, Math.min(sr.right - 1, e.clientX)) : e.clientX;
    const cy = sr ? Math.max(sr.top + 1, Math.min(sr.bottom - 1, e.clientY)) : e.clientY;
    pt = clientToPageFromRect(ap.canvasRect, cx, cy);
  }
  const pts = ap.stroke.points;
  const prev = pts[pts.length - 1];
  if (Math.hypot(pt.x - prev.x, pt.y - prev.y) < 0.45) return false;
  const p = readPointerPressure(e);
  let tx = Number.isFinite(e.tiltX) ? e.tiltX : 0;
  let ty = Number.isFinite(e.tiltY) ? e.tiltY : 0;
  if (tx === 0 && ty === 0) {
    if (fallbackTx !== 0 || fallbackTy !== 0) {
      tx = fallbackTx;
      ty = fallbackTy;
    } else if (prev && (prev.tx || prev.ty)) {
      tx = prev.tx || 0;
      ty = prev.ty || 0;
    }
  }
  pts.push({ x: pt.x, y: pt.y, p, tx, ty, t: performance.now() });
  return true;
}

function startLivePointer(e, page, liveCanvas, hlCanvas, inkCanvas) {
  if (activeMenuPointers.has(e.pointerId) || state.openPopover || isPointInMenuOrOutsideStage(e)) return;
  e.preventDefault();
  try { liveCanvas.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
  const canvasRect = liveCanvas.getBoundingClientRect();
  const stageRect = $('pages-scroll')?.getBoundingClientRect() || null;
  let pt = clientToPageFromRect(canvasRect, e.clientX, e.clientY);
  const p = readPointerPressure(e);
  const now = performance.now();
  const prefs = state.data.prefs;

  if (state.tool === 'pen' || state.tool === 'highlighter') {
    clearLasso();
    const rulerLock = tryCreateRulerLock(e.clientX, e.clientY);
    if (rulerLock) {
      const proj = projectClientToRuler(rulerLock, e.clientX, e.clientY);
      pt = clientToPageFromRect(canvasRect, proj.clientX, proj.clientY);
      state.ruler.activeEdge = rulerLock.side < 0 ? 'top' : 'bottom';
      updateRulerDOM();
    }
    const isHl = state.tool === 'highlighter';
    const tx = Number.isFinite(e.tiltX) ? e.tiltX : 0;
    const ty = Number.isFinite(e.tiltY) ? e.tiltY : 0;
    const stroke = {
      id: uid('st'),
      tool: isHl ? 'highlighter' : 'pen',
      penType: isHl ? 'highlighter' : prefs.penType,
      pencilLead: (!isHl && prefs.penType === 'pencil') ? (prefs.pencilLead || 'HB') : undefined,
      color: isHl ? prefs.hlColor : prefs.penColor,
      size: isHl ? Number((clampToolSize(prefs.hlSize, 2.5) * HL_WIDTH_MUL).toFixed(1)) : clampToolSize(prefs.penSize, 1.8),
      pressureEnabled: isHl ? false : !!prefs.penPressure,
      opacity: isHl ? 0.42 : 1,
      points: [{ x: pt.x, y: pt.y, p, tx, ty, t: now }],
    };
    const liveCtx = setupCanvas(liveCanvas);
    const hlCtx = setupCanvas(hlCanvas);
    const inkCtx = setupCanvas(inkCanvas);
    const liveState = createLiveStrokeState(stroke);
    activePointer = {
      kind: 'draw',
      pointerId: e.pointerId,
      pointerType: e.pointerType || 'mouse',
      startedAt: Date.now(),
      page, liveCanvas, hlCanvas, inkCanvas,
      liveCtx, hlCtx, inkCtx, canvasRect, stageRect,
      stroke, liveState, rulerLock,
    };
    drawLiveStrokeStep(liveCtx, stroke, liveState);
    return;
  }

  if (state.tool === 'eraser') {
    clearLasso();
    const liveCtx = setupCanvas(liveCanvas);
    const hlCtx = setupCanvas(hlCanvas);
    const inkCtx = setupCanvas(inkCanvas);
    activePointer = {
      kind: 'erase',
      pointerId: e.pointerId,
      page, liveCanvas, hlCanvas, inkCanvas,
      liveCtx, hlCtx, inkCtx, canvasRect, stageRect,
      pushedUndo: false,
      lastPt: pt,
      cursorBBox: null,
      dirtyErasedBBox: null,
      erasedHl: false,
      erasedInk: false,
    };
    applyEraserSweep(pt.x, pt.y, pt.x, pt.y, true);
    return;
  }

  if (state.tool === 'lasso') {
    // Check if dragging inside existing lasso bounds or resize corner
    if (state.lasso && state.lasso.pageId === page.id && state.lasso.bounds) {
      const b = state.lasso.bounds;
      const hx = b.x + b.w;
      const hy = b.y + b.h;
      if (Math.hypot(pt.x - hx, pt.y - hy) <= 22) {
        pushUndo(page);
        activePointer = {
          kind: 'lasso-resize',
          pointerId: e.pointerId,
          page, liveCanvas, hlCanvas, inkCanvas,
          liveCtx: setupCanvas(liveCanvas), canvasRect, stageRect,
          startPt: pt,
          origBounds: { ...b },
          origStrokes: cloneStrokes(page.strokes.filter((s) => state.lasso.ids.has(s.id))),
        };
        return;
      }
      if (pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h) {
        pushUndo(page);
        activePointer = {
          kind: 'lasso-move',
          pointerId: e.pointerId,
          page, liveCanvas, hlCanvas, inkCanvas,
          liveCtx: setupCanvas(liveCanvas), canvasRect, stageRect,
          startPt: pt,
          origStrokes: cloneStrokes(page.strokes.filter((s) => state.lasso.ids.has(s.id))),
        };
        return;
      }
    }
    clearLasso();
    activePointer = {
      kind: 'lasso-select',
      pointerId: e.pointerId,
      page, liveCanvas, hlCanvas, inkCanvas,
      liveCtx: setupCanvas(liveCanvas), canvasRect, stageRect,
      poly: [pt],
    };
  }
}

function moveLivePointer(e, fallbackTx = 0, fallbackTy = 0) {
  const ap = activePointer;
  if (!ap) return;
  const sr = ap.stageRect;
  const cx = sr ? Math.max(sr.left + 1, Math.min(sr.right - 1, e.clientX)) : e.clientX;
  const cy = sr ? Math.max(sr.top + 1, Math.min(sr.bottom - 1, e.clientY)) : e.clientY;
  const pt = clientToPageFromRect(ap.canvasRect || ap.liveCanvas.getBoundingClientRect(), cx, cy);

  if (ap.kind === 'draw') {
    if (appendDrawPoint(ap, e, fallbackTx, fallbackTy)) {
      drawLiveStrokeStep(ap.liveCtx, ap.stroke, ap.liveState);
    }
    return;
  }

  if (ap.kind === 'erase') {
    applyEraserSweep(ap.lastPt.x, ap.lastPt.y, pt.x, pt.y, true);
    ap.lastPt = pt;
    return;
  }

  if (ap.kind === 'lasso-select') {
    ap.poly.push(pt);
    const ctx = ap.liveCtx || setupCanvas(ap.liveCanvas);
    ctx.clearRect(0, 0, PAGE_W, PAGE_H);
    ctx.save();
    ctx.strokeStyle = '#1e64e8';
    ctx.fillStyle = 'rgba(30,100,232,0.08)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(ap.poly[0].x, ap.poly[0].y);
    for (let i = 1; i < ap.poly.length; i++) ctx.lineTo(ap.poly[i].x, ap.poly[i].y);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (ap.kind === 'lasso-move') {
    const dx = pt.x - ap.startPt.x;
    const dy = pt.y - ap.startPt.y;
    const origMap = new Map(ap.origStrokes.map((s) => [s.id, s]));
    for (const s of ap.page.strokes) {
      if (!origMap.has(s.id)) continue;
      const o = origMap.get(s.id);
      s.points = o.points.map((q) => ({ ...q, x: q.x + dx, y: q.y + dy }));
      invalidateStrokeBBox(s);
    }
    state.lasso.bounds = getStrokesBounds(ap.page.strokes.filter((s) => state.lasso.ids.has(s.id)));
    renderPageStrokes(ap.hlCanvas, ap.inkCanvas, ap.page.strokes, state.lasso.ids);
    renderLassoOverlay();
    return;
  }

  if (ap.kind === 'lasso-resize') {
    const ob = ap.origBounds;
    const sx = Math.max(0.25, (pt.x - ob.x) / Math.max(20, ob.w));
    const sy = Math.max(0.25, (pt.y - ob.y) / Math.max(20, ob.h));
    const origMap = new Map(ap.origStrokes.map((s) => [s.id, s]));
    for (const s of ap.page.strokes) {
      if (!origMap.has(s.id)) continue;
      const o = origMap.get(s.id);
      s.points = o.points.map((q) => ({
        ...q,
        x: ob.x + (q.x - ob.x) * sx,
        y: ob.y + (q.y - ob.y) * sy,
      }));
      invalidateStrokeBBox(s);
    }
    state.lasso.bounds = getStrokesBounds(ap.page.strokes.filter((s) => state.lasso.ids.has(s.id)));
    renderPageStrokes(ap.hlCanvas, ap.inkCanvas, ap.page.strokes, state.lasso.ids);
    renderLassoOverlay();
  }
}

function finishLivePointer() {
  const ap = activePointer;
  if (!ap) return null;
  const ctx = ap.liveCtx || setupCanvas(ap.liveCanvas);
  let savedStroke = null;

  if (ap.kind === 'draw') {
    const stroke = ap.stroke;
    const prefs = state.data.prefs;
    if (ap.rulerLock) {
      state.ruler.activeEdge = null;
      $('ruler-draw-len')?.classList.add('hidden');
      updateRulerDOM();
    } else if (prefs.shapeSnap && stroke.points.length >= 2) {
      const neat = recognizeNeatShape(stroke.points);
      if (neat) {
        stroke.points = neat.points;
        if (stroke.tool === 'pen') {
          stroke.pressureEnabled = false;
          stroke.sharp = true;
        }
        invalidateStrokeBBox(stroke);
        showToast(
          neat.kind === 'rect' ? '사각형으로 보정했습니다.'
            : neat.kind === 'circle' || neat.kind === 'ellipse' ? '원으로 보정했습니다.'
              : neat.kind === 'triangle' ? '삼각형으로 보정했습니다.'
                : '직선으로 보정했습니다.',
          1300
        );
      }
    }
    pushUndo(ap.page);
    ap.page.strokes.push(stroke);
    savedStroke = stroke;
    // O(1) commit: clear ONLY dirty bbox on liveCanvas and paint ONLY the new stroke onto its target layer
    clearCanvasRegion(ctx, ap.liveState?.dirtyBBox || null);
    const targetCtx = stroke.tool === 'highlighter'
      ? (ap.hlCtx || setupCanvas(ap.hlCanvas))
      : (ap.inkCtx || setupCanvas(ap.inkCanvas));
    drawStroke(targetCtx, stroke);
    setTimeout(() => markDirty(true), 0);
  } else if (ap.kind === 'erase') {
    if (ap.cursorBBox) clearCanvasRegion(ctx, ap.cursorBBox);
    else ctx.clearRect(0, 0, PAGE_W, PAGE_H);
    // For area eraser, reconcile exact vector split strokes inside ONLY the dirty erased region
    if (state.data.prefs.eraserMode !== 'stroke' && ap.dirtyErasedBBox) {
      if (ap.erasedHl) redrawCanvasRegion(ap.hlCanvas, ap.page.strokes, 'highlighter', ap.dirtyErasedBBox);
      if (ap.erasedInk) redrawCanvasRegion(ap.inkCanvas, ap.page.strokes, 'ink', ap.dirtyErasedBBox);
    }
    if (ap.pushedUndo) setTimeout(() => markDirty(true), 0);
  } else if (ap.kind === 'lasso-select') {
    ctx.clearRect(0, 0, PAGE_W, PAGE_H);
    if (ap.poly.length >= 3) {
      const selectedIds = new Set();
      for (const s of ap.page.strokes) {
        const inside = s.points.some((q) => pointInPolygon(q, ap.poly));
        if (inside) selectedIds.add(s.id);
      }
      if (selectedIds.size > 0) {
        const selStrokes = ap.page.strokes.filter((s) => selectedIds.has(s.id));
        state.lasso = { pageId: ap.page.id, ids: selectedIds, bounds: getStrokesBounds(selStrokes) };
        renderPageStrokes(ap.hlCanvas, ap.inkCanvas, ap.page.strokes, selectedIds);
        renderLassoOverlay();
      } else {
        showToast('선택된 손글씨가 없습니다.', 1400);
      }
    }
  } else if (ap.kind === 'lasso-move' || ap.kind === 'lasso-resize') {
    renderLassoOverlay();
    markDirty(true);
  }

  activePointer = null;
  return savedStroke;
}

function applyEraserSweep(ax, ay, bx, by, drawCursor = true) {
  const ap = activePointer;
  if (!ap) return;
  const { page, hlCanvas, inkCanvas } = ap;
  const lctx = ap.liveCtx || setupCanvas(ap.liveCanvas);
  const prefs = state.data.prefs;
  const radius = prefs.eraserSize / 2 + 4;
  const hlOnly = !!prefs.eraserHlOnly;
  const isStrokeMode = prefs.eraserMode === 'stroke';

  if (drawCursor) {
    if (ap.cursorBBox) clearCanvasRegion(lctx, ap.cursorBBox);
    lctx.save();
    lctx.strokeStyle = hlOnly ? '#f59e0b' : '#475569';
    lctx.fillStyle = hlOnly ? 'rgba(255,224,71,0.22)' : 'rgba(148,163,184,0.18)';
    lctx.lineWidth = 1.6;
    lctx.beginPath();
    lctx.arc(bx, by, radius, 0, Math.PI * 2);
    lctx.fill();
    lctx.stroke();
    lctx.restore();
    const pad = radius + 4;
    ap.cursorBBox = {
      x: bx - pad, y: by - pad, w: pad * 2, h: pad * 2,
      minX: bx - pad, minY: by - pad, maxX: bx + pad, maxY: by + pad,
    };
  }

  const sweepBox = capsuleBBox(ax, ay, bx, by, radius + 3);
  let dirtyHl = null;
  let dirtyInk = null;
  let changed = false;
  const strokes = page.strokes;
  let next = null;

  for (let i = 0; i < strokes.length; i++) {
    const s = strokes[i];
    if (hlOnly && s.tool !== 'highlighter') {
      if (next) next.push(s);
      continue;
    }
    if (isStrokeMode) {
      if (strokeHitsCapsule(s, ax, ay, bx, by, radius)) {
        if (!changed) {
          changed = true;
          next = strokes.slice(0, i);
        }
        const sb = getStrokeBBox(s);
        if (s.tool === 'highlighter') dirtyHl = unionBBoxes(dirtyHl, sb);
        else dirtyInk = unionBBoxes(dirtyInk, sb);
      } else if (next) {
        next.push(s);
      }
    } else {
      const res = splitStrokeByCapsule(s, ax, ay, bx, by, radius, () => uid('st'));
      if (res.changed) {
        if (!changed) {
          changed = true;
          next = strokes.slice(0, i);
        }
        const sb = getStrokeBBox(s);
        if (s.tool === 'highlighter') dirtyHl = unionBBoxes(dirtyHl, sb);
        else dirtyInk = unionBBoxes(dirtyInk, sb);
        for (let k = 0; k < res.pieces.length; k++) next.push(res.pieces[k]);
      } else if (next) {
        next.push(s);
      }
    }
  }

  if (!isStrokeMode) {
    // Instant destination-out capsule punch for zero-lag area erasing
    if (dirtyHl || !changed) {
      const hctx = ap.hlCtx || setupCanvas(hlCanvas);
      if (dirtyHl) punchEraserCapsule(hctx, ax, ay, bx, by, radius);
    }
    if (!hlOnly && dirtyInk) {
      const ictx = ap.inkCtx || setupCanvas(inkCanvas);
      punchEraserCapsule(ictx, ax, ay, bx, by, radius);
    }
  }

  if (changed) {
    if (!ap.pushedUndo) {
      pushUndo(page);
      ap.pushedUndo = true;
    }
    page.strokes = next;
    if (isStrokeMode) {
      if (dirtyHl) redrawCanvasRegion(hlCanvas, page.strokes, 'highlighter', dirtyHl);
      if (dirtyInk) redrawCanvasRegion(inkCanvas, page.strokes, 'ink', dirtyInk);
    } else {
      if (dirtyHl) {
        ap.erasedHl = true;
        ap.dirtyErasedBBox = unionBBoxes(ap.dirtyErasedBBox, unionBBoxes(dirtyHl, sweepBox));
      }
      if (dirtyInk) {
        ap.erasedInk = true;
        ap.dirtyErasedBBox = unionBBoxes(ap.dirtyErasedBBox, unionBBoxes(dirtyInk, sweepBox));
      }
    }
  }
}

function applyEraserAt(x, y) {
  applyEraserSweep(x, y, x, y, true);
}

function clearLasso() {
  if (!state.lasso) return;
  const prevPageId = state.lasso.pageId;
  state.lasso = null;
  $('lasso-bar').classList.add('hidden');
  const frame = document.querySelector(`.page-frame[data-page-id="${prevPageId}"]`);
  if (frame) {
    const lctx = setupCanvas(frame.querySelector('.live-canvas'));
    lctx.clearRect(0, 0, PAGE_W, PAGE_H);
    const note = activeNote();
    const page = note?.pages.find((p) => p.id === prevPageId);
    if (page) renderPageStrokes(frame.querySelector('.highlighter-canvas'), frame.querySelector('.ink-canvas'), page.strokes);
  }
}

function renderLassoOverlay() {
  const ls = state.lasso;
  if (!ls || !ls.bounds) {
    $('lasso-bar').classList.add('hidden');
    return;
  }
  const frame = document.querySelector(`.page-frame[data-page-id="${ls.pageId}"]`);
  if (!frame) return;
  const lctx = setupCanvas(frame.querySelector('.live-canvas'));
  lctx.clearRect(0, 0, PAGE_W, PAGE_H);
  const b = ls.bounds;
  lctx.save();
  lctx.strokeStyle = '#1e64e8';
  lctx.fillStyle = 'rgba(30,100,232,0.06)';
  lctx.lineWidth = 2;
  lctx.setLineDash([6, 4]);
  lctx.fillRect(b.x, b.y, b.w, b.h);
  lctx.strokeRect(b.x, b.y, b.w, b.h);
  lctx.setLineDash([]);
  lctx.fillStyle = '#1e64e8';
  lctx.beginPath();
  lctx.arc(b.x + b.w, b.y + b.h, 8, 0, Math.PI * 2);
  lctx.fill();
  lctx.strokeStyle = '#fff';
  lctx.lineWidth = 2;
  lctx.stroke();
  lctx.restore();

  $('lasso-count-label').textContent = `${ls.ids.size}획 선택됨`;
  $('lasso-bar').classList.remove('hidden');
}

function toggleUnifiedAutoSnap() {
  const p = ensureUtensilPrefs();
  const next = !p.shapeSnap;
  p.shapeSnap = next;
  p.hlStraight = next;
  applyPrefsToEditor();
  markDirty();
  showToast(next ? '직선·도형 자동 보정 켜짐 (펜·형광펜)' : '직선·도형 자동 보정 꺼짐 (자유 필기)', 1400);
}

/* ==================== INTERACTIVE ROTATABLE RULER (눈금자) ==================== */
const RULER_PRESETS = [0, 45, 90, -45];
const RULER_SNAP_ANGLES = [-150, -135, -120, -90, -60, -45, -30, 0, 30, 45, 60, 90, 120, 135, 150, 180];

function normalizeAngleDeg(deg) {
  let a = deg % 360;
  if (a > 180) a -= 360;
  if (a <= -180) a += 360;
  if (Object.is(a, -0) || Math.abs(a) < 0.05) return 0;
  if (Math.abs(a + 180) < 0.05) return 180;
  return a;
}

function snapRulerAngle(rawDeg, magnetic = true) {
  let a = normalizeAngleDeg(rawDeg);
  if (magnetic) {
    for (const s of RULER_SNAP_ANGLES) {
      if (Math.abs(a - s) <= 1.2) return s;
    }
  }
  return a;
}

function clampRulerPosition() {
  const stageCol = document.querySelector('.editor-stage-col');
  if (!stageCol) return;
  const r = stageCol.getBoundingClientRect();
  if (r.width < 10 || r.height < 10) return;
  if (!Number.isFinite(state.ruler.x) || !Number.isFinite(state.ruler.y)) {
    state.ruler.x = r.width * 0.5;
    state.ruler.y = r.height * 0.48;
  }
  state.ruler.x = Math.max(40, Math.min(r.width - 40, state.ruler.x));
  state.ruler.y = Math.max(40, Math.min(r.height - 40, state.ruler.y));
}

function updateRulerDOM() {
  const el = $('ruler-overlay');
  if (!el) return;
  el.classList.toggle('hidden', !state.ruler.open);
  $('tool-ruler-btn')?.classList.toggle('active', !!state.ruler.open);
  if (!state.ruler.open) return;
  clampRulerPosition();
  const deg = normalizeAngleDeg(state.ruler.angleDeg || 0);
  el.style.setProperty('--rx', `${state.ruler.x}px`);
  el.style.setProperty('--ry', `${state.ruler.y}px`);
  el.style.setProperty('--ra', `${deg}deg`);
  const lbl = $('ruler-angle-label');
  if (lbl) {
    const rounded = Math.round(deg);
    lbl.textContent = `${Object.is(rounded, -0) ? 0 : rounded}°`;
  }
  $('ruler-glow-top')?.classList.toggle('active', state.ruler.activeEdge === 'top');
  $('ruler-glow-bottom')?.classList.toggle('active', state.ruler.activeEdge === 'bottom');
}

function toggleRuler(force) {
  const next = typeof force === 'boolean' ? force : !state.ruler.open;
  if (next && state.readingMode) {
    showToast('읽기 모드에서는 눈금자를 열 수 없습니다.');
    return;
  }
  state.ruler.open = next;
  state.ruler.activeEdge = null;
  $('ruler-draw-len')?.classList.add('hidden');
  if (next) {
    closePopovers();
    closePenCard();
    const stageCol = document.querySelector('.editor-stage-col');
    const r = stageCol?.getBoundingClientRect();
    if (r && (!Number.isFinite(state.ruler.x) || !Number.isFinite(state.ruler.y))) {
      state.ruler.x = r.width * 0.5;
      state.ruler.y = r.height * 0.48;
    }
  }
  updateRulerDOM();
}

function tryCreateRulerLock(clientX, clientY) {
  if (!state.ruler.open || state.readingMode) return null;
  if (state.tool !== 'pen' && state.tool !== 'highlighter') return null;
  const stageCol = document.querySelector('.editor-stage-col');
  if (!stageCol) return null;
  const scr = stageCol.getBoundingClientRect();
  const rcx = scr.left + state.ruler.x;
  const rcy = scr.top + state.ruler.y;
  const rad = (state.ruler.angleDeg * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const nx = -uy;
  const ny = ux;
  const dx = clientX - rcx;
  const dy = clientY - rcy;
  const along = dx * ux + dy * uy;
  const perp = dx * nx + dy * ny;
  const halfW = state.ruler.width * 0.5;
  const halfH = state.ruler.height * 0.5;
  if (Math.abs(along) > halfW + 36) return null;

  let side = 0;
  if (perp <= -halfH + 12 && perp >= -halfH - 44) side = -1;
  else if (perp >= halfH - 12 && perp <= halfH + 44) side = 1;
  if (side === 0) return null;

  const lockedPerp = side * (halfH + 2.5);
  return { rcx, rcy, ux, uy, nx, ny, lockedPerp, halfW, startAlong: along, side };
}

function projectClientToRuler(lock, clientX, clientY) {
  const along = Math.max(
    -lock.halfW - 30,
    Math.min(lock.halfW + 30, (clientX - lock.rcx) * lock.ux + (clientY - lock.rcy) * lock.uy)
  );
  return {
    clientX: lock.rcx + along * lock.ux + lock.lockedPerp * lock.nx,
    clientY: lock.rcy + along * lock.uy + lock.lockedPerp * lock.ny,
    along,
  };
}

function findPageFrameAtClient(clientX, clientY) {
  const frames = document.querySelectorAll('.page-frame');
  for (const frame of frames) {
    const r = frame.getBoundingClientRect();
    if (clientX >= r.left - 8 && clientX <= r.right + 8 && clientY >= r.top - 8 && clientY <= r.bottom + 8) {
      return frame;
    }
  }
  return frames[0] || null;
}

function buildRulerTicksSvg() {
  const svg = $('ruler-ticks-svg');
  if (!svg) return;
  const W = 740;
  const H = 76;
  const cx = W / 2;
  const pxPerCm = 50; // crisp drafting scale (7 cm each side)
  const parts = [];
  for (let mm = -72; mm <= 72; mm++) {
    const x = cx + mm * (pxPerCm / 10);
    if (x < 6 || x > W - 6) continue;
    const isCm = mm % 10 === 0;
    const isHalf = mm % 5 === 0;
    const len = isCm ? 14 : isHalf ? 9.5 : 5.5;
    const col = isCm ? '#1e3a8a' : '#475569';
    const sw = isCm ? 1.4 : isHalf ? 1.05 : 0.75;
    const op = isCm ? 0.85 : isHalf ? 0.62 : 0.42;
    parts.push(`<line x1="${x.toFixed(1)}" y1="0" x2="${x.toFixed(1)}" y2="${len}" stroke="${col}" stroke-width="${sw}" stroke-opacity="${op}"/>`);
    parts.push(`<line x1="${x.toFixed(1)}" y1="${H}" x2="${x.toFixed(1)}" y2="${H - len}" stroke="${col}" stroke-width="${sw}" stroke-opacity="${op}"/>`);
    if (isCm && mm !== 0) {
      const label = Math.abs(mm / 10);
      parts.push(`<text x="${x.toFixed(1)}" y="24" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155" fill-opacity="0.72" stroke="none">${label}</text>`);
      parts.push(`<text x="${x.toFixed(1)}" y="${H - 16}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155" fill-opacity="0.72" stroke="none">${label}</text>`);
    }
  }
  svg.innerHTML = parts.join('');
}

function bindRulerOverlay() {
  const el = $('ruler-overlay');
  if (!el) return;
  buildRulerTicksSvg();

  let dragMode = null; // 'move' | 'rotate' | null
  let dragPid = null;
  let dragStart = null;
  let twoTouch = null;
  let tapBtn = null;

  $('ruler-rot-ccw-btn')?.addEventListener('click', () => {
    state.ruler.angleDeg = normalizeAngleDeg(Math.round(state.ruler.angleDeg) - 15);
    updateRulerDOM();
  });
  $('ruler-rot-cw-btn')?.addEventListener('click', () => {
    state.ruler.angleDeg = normalizeAngleDeg(Math.round(state.ruler.angleDeg) + 15);
    updateRulerDOM();
  });
  $('ruler-angle-badge')?.addEventListener('click', () => {
    const cur = Math.round(state.ruler.angleDeg);
    const idx = RULER_PRESETS.findIndex((a) => Math.abs(a - cur) <= 2);
    state.ruler.angleDeg = RULER_PRESETS[(idx + 1) % RULER_PRESETS.length];
    updateRulerDOM();
  });
  $('ruler-close-btn')?.addEventListener('click', () => toggleRuler(false));

  // Two-finger twist & pan isolated strictly inside the ruler overlay
  el.addEventListener('touchstart', (e) => {
    e.stopPropagation();
    const touches = getTouchListArray(e.touches);
    if (touches.length >= 2) {
      e.preventDefault();
      tapBtn = null;
      const t1 = touches[0], t2 = touches[1];
      twoTouch = {
        midX0: (t1.clientX + t2.clientX) * 0.5,
        midY0: (t1.clientY + t2.clientY) * 0.5,
        ang0: Math.atan2(t2.clientY - t1.clientY, t2.clientX - t1.clientX) * (180 / Math.PI),
        rx0: state.ruler.x,
        ry0: state.ruler.y,
        ra0: state.ruler.angleDeg,
      };
      el.classList.add('dragging');
      return;
    }
    if (touches.length === 1 && touches[0].touchType !== 'stylus') {
      const btn = e.target.closest('.ruler-step-btn, .ruler-angle-badge, .ruler-close-btn');
      if (btn) {
        e.preventDefault();
        tapBtn = { id: touches[0].identifier, btn, x: touches[0].clientX, y: touches[0].clientY, ts: Date.now() };
      } else {
        e.preventDefault();
      }
    }
  }, { passive: false });

  el.addEventListener('touchmove', (e) => {
    e.stopPropagation();
    e.preventDefault();
    const touches = getTouchListArray(e.touches);
    if (touches.length >= 2) {
      const t1 = touches[0], t2 = touches[1];
      const midX = (t1.clientX + t2.clientX) * 0.5;
      const midY = (t1.clientY + t2.clientY) * 0.5;
      const ang = Math.atan2(t2.clientY - t1.clientY, t2.clientX - t1.clientX) * (180 / Math.PI);
      if (!twoTouch) {
        twoTouch = { midX0: midX, midY0: midY, ang0: ang, rx0: state.ruler.x, ry0: state.ruler.y, ra0: state.ruler.angleDeg };
      }
      state.ruler.x = twoTouch.rx0 + (midX - twoTouch.midX0);
      state.ruler.y = twoTouch.ry0 + (midY - twoTouch.midY0);
      state.ruler.angleDeg = snapRulerAngle(twoTouch.ra0 + (ang - twoTouch.ang0), true);
      updateRulerDOM();
    }
  }, { passive: false });

  el.addEventListener('touchend', (e) => {
    e.stopPropagation();
    const touches = getTouchListArray(e.touches);
    if (touches.length < 2 && twoTouch) {
      twoTouch = null;
      el.classList.remove('dragging');
    }
    if (tapBtn) {
      const changed = getTouchListArray(e.changedTouches);
      const match = changed.find((t) => t.identifier === tapBtn.id);
      if (match) {
        const tb = tapBtn;
        tapBtn = null;
        if (Math.hypot(match.clientX - tb.x, match.clientY - tb.y) <= 18 && (Date.now() - tb.ts) <= 650) {
          e.preventDefault();
          tb.btn.click();
        }
      }
    }
  }, { passive: false });

  el.addEventListener('pointerdown', (e) => {
    if (twoTouch) return;
    if (e.target.closest('.ruler-step-btn, .ruler-angle-badge, .ruler-close-btn')) {
      e.stopPropagation();
      return;
    }

    const stageCol = document.querySelector('.editor-stage-col');
    const scr = stageCol?.getBoundingClientRect();
    if (!scr) return;
    const rcx = scr.left + state.ruler.x;
    const rcy = scr.top + state.ruler.y;

    // Rotation handle drag
    if (e.target.closest('.ruler-rot-handle')) {
      e.preventDefault();
      e.stopPropagation();
      dragMode = 'rotate';
      dragPid = e.pointerId;
      dragStart = {
        rcx, rcy,
        startAng: Math.atan2(e.clientY - rcy, e.clientX - rcx) * (180 / Math.PI),
        ra0: state.ruler.angleDeg,
      };
      el.classList.add('dragging');
      try { el.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      return;
    }

    // Outer 9px graduated bevel rim pass-through: draw straight along the ruler edge!
    const canDraw = (e.pointerType === 'pen' || !state.data.prefs.penOnly)
      && (state.tool === 'pen' || state.tool === 'highlighter')
      && !state.readingMode;
    if (canDraw && !e.target.closest('.ruler-center-hub')) {
      const rad = (state.ruler.angleDeg * Math.PI) / 180;
      const nx = -Math.sin(rad);
      const ny = Math.cos(rad);
      const perp = (e.clientX - rcx) * nx + (e.clientY - rcy) * ny;
      if (Math.abs(perp) >= state.ruler.height * 0.5 - 9) {
        const frame = findPageFrameAtClient(e.clientX, e.clientY);
        const page = activeNote()?.pages.find((pg) => pg.id === frame?.dataset.pageId);
        if (frame && page) {
          e.preventDefault();
          e.stopPropagation();
          if (e.pointerType === 'pen') activePenPointers.add(e.pointerId);
          closePopovers();
          state.activePageIndex = Number(frame.dataset.pageIndex || 0);
          updatePagePositionBadge();
          startLivePointer(
            e,
            page,
            frame.querySelector('.live-canvas'),
            frame.querySelector('.highlighter-canvas'),
            frame.querySelector('.ink-canvas')
          );
          return;
        }
      }
    }

    // Drag ruler body to move position
    e.preventDefault();
    e.stopPropagation();
    dragMode = 'move';
    dragPid = e.pointerId;
    dragStart = { x: e.clientX, y: e.clientY, rx0: state.ruler.x, ry0: state.ruler.y };
    el.classList.add('dragging');
    try { el.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
  });

  el.addEventListener('pointermove', (e) => {
    if (!dragMode || dragPid !== e.pointerId || twoTouch) return;
    e.preventDefault();
    e.stopPropagation();
    if (dragMode === 'move') {
      state.ruler.x = dragStart.rx0 + (e.clientX - dragStart.x);
      state.ruler.y = dragStart.ry0 + (e.clientY - dragStart.y);
      updateRulerDOM();
    } else if (dragMode === 'rotate') {
      const ang = Math.atan2(e.clientY - dragStart.rcy, e.clientX - dragStart.rcx) * (180 / Math.PI);
      state.ruler.angleDeg = snapRulerAngle(dragStart.ra0 + (ang - dragStart.startAng), true);
      updateRulerDOM();
    }
  });

  const endDrag = (e) => {
    if (dragPid !== e.pointerId) return;
    dragMode = null;
    dragPid = null;
    dragStart = null;
    el.classList.remove('dragging');
    try { el.releasePointerCapture(e.pointerId); } catch (_) { /* ignore */ }
  };
  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);
}

/* ==================== EASY WRITING PAD ==================== */
function toggleEasyPad(force) {
  state.easyPad.open = typeof force === 'boolean' ? force : !state.easyPad.open;
  $('easy-pad-panel').classList.toggle('hidden', !state.easyPad.open);
  $('easy-pad-btn').classList.toggle('active', state.easyPad.open);
  if (state.easyPad.open) {
    resizeEasyPadCanvas();
    updateEasyPadTargetBox();
  } else {
    document.querySelectorAll('.ep-target-box').forEach((el) => el.remove());
  }
}

function resizeEasyPadCanvas() {
  const canvas = $('easy-pad-canvas');
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 10 || rect.height < 10) return;
  const ctx = setupCanvas(canvas, rect.width, rect.height);
  ctx.clearRect(0, 0, rect.width, rect.height);
  for (const s of state.easyPad.strokes) drawStroke(ctx, s);
}

function updateEasyPadTargetBox() {
  document.querySelectorAll('.ep-target-box').forEach((el) => el.remove());
  if (!state.easyPad.open) return;
  const page = activePage();
  if (!page) return;
  const frame = document.querySelector(`.page-frame[data-page-id="${page.id}"]`);
  if (!frame) return;
  const box = document.createElement('div');
  box.className = 'ep-target-box';
  box.style.left = `${state.easyPad.x}px`;
  box.style.top = `${state.easyPad.y}px`;
  box.style.width = `${state.easyPad.w}px`;
  box.style.height = `${state.easyPad.h}px`;
  frame.querySelector('.note-page').appendChild(box);
}

function commitEasyPadWord() {
  const ep = state.easyPad;
  const page = activePage();
  if (!page || ep.strokes.length === 0) return;
  const canvas = $('easy-pad-canvas');
  const cw = canvas.clientWidth || 600;
  const ch = canvas.clientHeight || 150;
  const b = getStrokesBounds(ep.strokes);
  if (!b) return;
  const scale = Math.min(ep.w / Math.max(40, b.w), ep.h / Math.max(30, ch * 0.72));

  pushUndo(page);
  for (const s of ep.strokes) {
    page.strokes.push({
      ...s,
      id: uid('st'),
      size: Math.max(0.5, s.size * scale * 0.9),
      points: s.points.map((pt) => ({
        x: ep.x + (pt.x - b.x) * scale + 4,
        y: ep.y + (pt.y - ch * 0.14) * scale,
        p: pt.p,
        tx: pt.tx || 0,
        ty: pt.ty || 0,
      })),
    });
  }
  const advance = Math.max(36, Math.min(ep.w + 10, b.w * scale + 10));
  ep.x += advance;
  if (ep.x + ep.w > PAGE_W - 50) {
    ep.x = 62;
    ep.y += ep.h + 10;
    if (ep.y + ep.h > PAGE_H - 70) ep.y = 236;
  }
  ep.strokes = [];
  resizeEasyPadCanvas();
  redrawPageById(page.id);
  updateEasyPadTargetBox();
  markDirty();
}

function bindEasyPad() {
  const canvas = $('easy-pad-canvas');
  canvas.addEventListener('pointerdown', (e) => {
    if (shouldIgnoreTouch(e)) return;
    e.preventDefault();
    clearTimeout(state.easyPad.timer);
    const rect = canvas.getBoundingClientRect();
    const pt = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      p: e.pressure > 0 ? e.pressure : 0.55,
      tx: Number.isFinite(e.tiltX) ? e.tiltX : 0,
      ty: Number.isFinite(e.tiltY) ? e.tiltY : 0,
    };
    const p = state.data.prefs;
    state.easyPad.drawing = true;
    state.easyPad.curPoints = {
      id: uid('ep'),
      tool: 'pen',
      penType: p.penType,
      pencilLead: p.penType === 'pencil' ? (p.pencilLead || 'HB') : undefined,
      color: p.penColor,
      size: Math.max(4, p.penSize * 1.8),
      pressureEnabled: !!p.penPressure,
      points: [pt],
    };
    state.easyPad.strokes.push(state.easyPad.curPoints);
    resizeEasyPadCanvas();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!state.easyPad.drawing || !state.easyPad.curPoints) return;
    const rect = canvas.getBoundingClientRect();
    state.easyPad.curPoints.points.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      p: e.pressure > 0 ? e.pressure : 0.55,
      tx: Number.isFinite(e.tiltX) ? e.tiltX : 0,
      ty: Number.isFinite(e.tiltY) ? e.tiltY : 0,
    });
    resizeEasyPadCanvas();
  });
  const end = () => {
    if (!state.easyPad.drawing) return;
    state.easyPad.drawing = false;
    state.easyPad.curPoints = null;
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);

  $('ep-next-btn').addEventListener('click', () => {
    if (state.easyPad.strokes.length) commitEasyPadWord();
    else {
      state.easyPad.x = Math.min(PAGE_W - 140, state.easyPad.x + 56);
      updateEasyPadTargetBox();
    }
  });
  $('ep-space-btn').addEventListener('click', () => {
    if (state.easyPad.strokes.length) commitEasyPadWord();
    state.easyPad.x += 26;
    if (state.easyPad.x + state.easyPad.w > PAGE_W - 50) {
      state.easyPad.x = 62;
      state.easyPad.y += state.easyPad.h + 10;
    }
    updateEasyPadTargetBox();
  });
  $('ep-newline-btn').addEventListener('click', () => {
    if (state.easyPad.strokes.length) commitEasyPadWord();
    state.easyPad.x = 62;
    state.easyPad.y = Math.min(PAGE_H - 120, state.easyPad.y + state.easyPad.h + 10);
    updateEasyPadTargetBox();
  });
  $('ep-clear-btn').addEventListener('click', () => {
    state.easyPad.strokes = [];
    resizeEasyPadCanvas();
  });
  $('ep-close-btn').addEventListener('click', () => toggleEasyPad(false));
}

/* ==================== KEYBOARD FORMATTING ==================== */
function execFormat(cmd, value = null) {
  if (state.readingMode) return;
  if (state.tool !== 'keyboard') {
    state.tool = 'keyboard';
    applyPrefsToEditor();
  }
  const active = document.activeElement;
  if (!active || (!active.classList.contains('page-text-editor') && !active.classList.contains('floating-text-body') && !active.classList.contains('check-text'))) {
    const page = activePage();
    const ed = page && document.querySelector(`.page-frame[data-page-id="${page.id}"] .page-text-editor`);
    if (ed) ed.focus();
  }
  document.execCommand(cmd, false, value);
  syncAllPageEditorsToData();
  markDirty();
}

function insertChecklistLine() {
  if (state.readingMode) return;
  const page = activePage();
  if (!page) return;
  const frame = document.querySelector(`.page-frame[data-page-id="${page.id}"]`);
  const editor = frame?.querySelector('.page-text-editor');
  if (!editor) return;

  const row = document.createElement('div');
  row.className = 'check-line';
  row.setAttribute('contenteditable', 'false');
  row.innerHTML = '<input type="checkbox"><span class="check-text" contenteditable="true">할 일 내용을 입력하세요</span>';
  editor.appendChild(row);
  page.html = editor.innerHTML;
  markDirty();
  const span = row.querySelector('.check-text');
  if (span) {
    const range = document.createRange();
    range.selectNodeContents(span);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    span.focus();
  }
}

/* ==================== ATTACHMENTS (IMAGE / PDF / AUDIO / SAMPLE DOC) ==================== */
function insertImageFile(file) {
  if (state.readingMode) {
    showToast('필기 잠금 중입니다. 위쪽 [편집으로 돌아가기]를 눌러 주세요.');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const page = activePage();
    if (!page) return;
    const item = {
      id: uid('img'),
      type: 'image',
      x: 110,
      y: 260,
      w: 320,
      h: 220,
      src: reader.result,
    };
    page.floating.push(item);
    const frame = document.querySelector(`.page-frame[data-page-id="${page.id}"]`);
    if (frame) {
      state.tool = 'keyboard';
      applyPrefsToEditor();
      frame.querySelector('.page-content-layer').appendChild(createFloatingElement(page, item));
    }
    markDirty();
    showToast('이미지를 넣었습니다. 크기를 맞추고 위에 펜으로 필기할 수 있습니다.');
  };
  reader.readAsDataURL(file);
}

async function importPdfFile(file) {
  if (state.readingMode) {
    showToast('필기 잠금 중입니다. 위쪽 [편집으로 돌아가기]를 눌러 주세요.');
    return;
  }
  showToast('PDF 페이지를 불러오는 중입니다...', 4000);
  try {
    const pdfjs = await import('/vendor/pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = '/vendor/pdf.worker.min.mjs';
    const buf = await file.arrayBuffer();
    const doc = await pdfjs.getDocument({ data: buf }).promise;
    const note = activeNote();
    if (!note) return;
    const maxPages = Math.min(doc.numPages, 20);
    for (let i = 1; i <= maxPages; i++) {
      const pdfPage = await doc.getPage(i);
      const vp = pdfPage.getViewport({ scale: 1.5 });
      const c = document.createElement('canvas');
      c.width = vp.width;
      c.height = vp.height;
      await pdfPage.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      note.pages.push(makePage({
        template: 'blank',
        background: '#ffffff',
        pdfDataUrl: c.toDataURL('image/png'),
      }));
    }
    markDirty(true);
    renderEditorPages();
    showToast(`PDF ${maxPages}쪽을 불러왔습니다. 바로 위에 필기하세요.`);
  } catch (err) {
    console.error('PDF import error:', err);
    showToast('PDF를 불러오지 못했습니다. 파일 형식을 확인해 주세요.');
  }
}

function addSampleMeetingPage() {
  const note = activeNote();
  if (!note) return;
  const newPg = makePage({
    template: 'cornell',
    background: '#fcf9f2',
    html: [
      '<div><span style="font-size:22px;"><b>회의록 양식</b></span></div>',
      '<div>일시: 2026-12-27 &nbsp;|&nbsp; 참석자: </div>',
      '<div><br></div>',
      '<div class="check-line" contenteditable="false"><input type="checkbox"><span class="check-text" contenteditable="true">주요 안건 1 정리</span></div>',
      '<div class="check-line" contenteditable="false"><input type="checkbox"><span class="check-text" contenteditable="true">결정 사항 및 담당자 확인</span></div>',
      '<div class="check-line" contenteditable="false"><input type="checkbox"><span class="check-text" contenteditable="true">다음 회의 일정 공유</span></div>',
    ].join(''),
  });
  note.pages.push(newPg);
  state.activePageIndex = note.pages.length - 1;
  markDirty(true);
  renderEditorPages();
  showToast('회의록 양식 페이지를 추가했습니다.');
}

/* ==================== AUDIO RECORDER ==================== */
function formatTimer(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

async function startAudioRecording() {
  const note = activeNote();
  if (!note) return;
  state.audio.recording = true;
  state.audio.startTs = Date.now();
  state.audio.chunks = [];
  $('audio-rec-start-btn').classList.add('recording');
  $('audio-rec-label').textContent = '녹음 중지';
  $('audio-rec-timer').textContent = '00:00';

  state.audio.timerId = setInterval(() => {
    const sec = Math.floor((Date.now() - state.audio.startTs) / 1000);
    $('audio-rec-timer').textContent = formatTimer(sec);
  }, 500);

  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      state.audio.mediaRecorder = mr;
      mr.ondataavailable = (ev) => { if (ev.data.size > 0) state.audio.chunks.push(ev.data); };
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const sec = Math.max(1, Math.floor((Date.now() - state.audio.startTs) / 1000));
        const blob = new Blob(state.audio.chunks, { type: mr.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          note.audios = note.audios || [];
          note.audios.push({
            id: uid('aud'),
            title: `음성 메모 ${note.audios.length + 1}`,
            duration: sec,
            pageIndex: state.activePageIndex,
            dataUrl: reader.result,
            createdAt: Date.now(),
          });
          markDirty(true);
          updateAudioBadge();
          showToast('음성 메모를 저장했습니다.');
        };
        reader.readAsDataURL(blob);
      };
      mr.start();
    } catch (_) {
      state.audio.mediaRecorder = null;
      showToast('마이크 권한이 없어 음성 북마크로 기록합니다.');
    }
  }
}

function stopAudioRecording() {
  clearInterval(state.audio.timerId);
  state.audio.recording = false;
  $('audio-rec-start-btn').classList.remove('recording');
  $('audio-rec-label').textContent = '녹음 시작';
  if (state.audio.mediaRecorder && state.audio.mediaRecorder.state !== 'inactive') {
    state.audio.mediaRecorder.stop();
    state.audio.mediaRecorder = null;
  } else {
    const note = activeNote();
    if (!note) return;
    const sec = Math.max(1, Math.floor((Date.now() - state.audio.startTs) / 1000));
    note.audios = note.audios || [];
    note.audios.push({
      id: uid('aud'),
      title: `음성 북마크 ${note.audios.length + 1}`,
      duration: sec,
      pageIndex: state.activePageIndex,
      dataUrl: null,
      createdAt: Date.now(),
    });
    markDirty(true);
    updateAudioBadge();
    showToast('음성 북마크를 추가했습니다.');
  }
}

function renderAudioClips() {
  const list = $('audio-clips-list');
  list.innerHTML = '';
  const note = activeNote();
  if (!note || !note.audios) return;
  for (const clip of note.audios) {
    const chip = document.createElement('div');
    chip.className = 'audio-clip-chip';
    chip.innerHTML = `
      <button type="button" class="play-clip">${clip.dataUrl ? '▶' : '●'}</button>
      <span>${clip.title} (${formatTimer(clip.duration)})</span>
      <button type="button" class="del-clip" title="삭제">✕</button>
    `;
    chip.querySelector('.play-clip').addEventListener('click', () => {
      if (clip.dataUrl) {
        if (state.audio.audioEl) state.audio.audioEl.pause();
        state.audio.audioEl = new Audio(clip.dataUrl);
        state.audio.audioEl.play().catch(() => {});
      } else {
        state.activePageIndex = clip.pageIndex || 0;
        renderEditorPages();
        showToast(`${(clip.pageIndex || 0) + 1}쪽 위치로 이동했습니다.`);
      }
    });
    chip.querySelector('.del-clip').addEventListener('click', () => {
      note.audios = note.audios.filter((x) => x.id !== clip.id);
      markDirty(true);
      updateAudioBadge();
    });
    list.appendChild(chip);
  }
}

/* ==================== PAGE SORTER & TEMPLATES ==================== */
function openPageSorter() {
  syncAllPageEditorsToData();
  const note = activeNote();
  if (!note) return;
  const grid = $('sorter-grid');
  grid.innerHTML = '';

  note.pages.forEach((pg, idx) => {
    const card = document.createElement('div');
    card.className = `sorter-card${idx === state.activePageIndex ? ' current' : ''}`;
    card.innerHTML = `
      <div class="sorter-thumb">
        <canvas></canvas>
        <span class="sorter-num">${idx + 1}쪽</span>
      </div>
      <div class="sorter-actions">
        <button type="button" class="mv-up" title="앞으로" ${idx === 0 ? 'disabled' : ''}>←</button>
        <button type="button" class="mv-dn" title="뒤로" ${idx === note.pages.length - 1 ? 'disabled' : ''}>→</button>
        <button type="button" class="dup" title="복제">복제</button>
        <button type="button" class="del" title="삭제" ${note.pages.length <= 1 ? 'disabled' : ''}>삭제</button>
      </div>
    `;
    renderNoteThumbnail(card.querySelector('canvas'), pg, 150, 200);
    card.querySelector('.sorter-thumb').addEventListener('click', () => {
      state.activePageIndex = idx;
      renderEditorPages();
      closeModal('page-sorter-modal');
    });
    card.querySelector('.mv-up').addEventListener('click', () => {
      if (idx === 0) return;
      [note.pages[idx - 1], note.pages[idx]] = [note.pages[idx], note.pages[idx - 1]];
      state.activePageIndex = idx - 1;
      markDirty(true);
      openPageSorter();
      renderEditorPages();
    });
    card.querySelector('.mv-dn').addEventListener('click', () => {
      if (idx >= note.pages.length - 1) return;
      [note.pages[idx], note.pages[idx + 1]] = [note.pages[idx + 1], note.pages[idx]];
      state.activePageIndex = idx + 1;
      markDirty(true);
      openPageSorter();
      renderEditorPages();
    });
    card.querySelector('.dup').addEventListener('click', () => {
      const copy = JSON.parse(JSON.stringify(pg));
      copy.id = uid('pg');
      note.pages.splice(idx + 1, 0, copy);
      markDirty(true);
      openPageSorter();
      renderEditorPages();
    });
    card.querySelector('.del').addEventListener('click', () => {
      if (note.pages.length <= 1) return;
      note.pages.splice(idx, 1);
      state.activePageIndex = Math.min(state.activePageIndex, note.pages.length - 1);
      markDirty(true);
      openPageSorter();
      renderEditorPages();
    });
    grid.appendChild(card);
  });

  openModal('page-sorter-modal');
}

function openTemplateModal() {
  const pg = activePage();
  if (!pg) return;
  state.templateDraft = { template: pg.template, background: pg.background };
  renderTemplateModal();
  openModal('template-modal');
}

function renderTemplateModal() {
  const tGrid = $('template-grid');
  tGrid.innerHTML = '';
  for (const tpl of TEMPLATES) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `tpl-card${state.templateDraft.template === tpl.id ? ' active' : ''}`;
    card.innerHTML = `<canvas></canvas><span>${tpl.name}</span>`;
    const c = card.querySelector('canvas');
    drawTemplate(setupCanvas(c, 150, 88), tpl.id, state.templateDraft.background, null, 150, 88);
    card.addEventListener('click', () => {
      state.templateDraft.template = tpl.id;
      renderTemplateModal();
    });
    tGrid.appendChild(card);
  }

  const bGrid = $('bg-color-grid');
  bGrid.innerHTML = '';
  for (const bg of BACKGROUNDS) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `bg-chip${state.templateDraft.background === bg.color ? ' active' : ''}`;
    chip.innerHTML = `<span class="box" style="background:${bg.color}"></span><span>${bg.name}</span>`;
    chip.addEventListener('click', () => {
      state.templateDraft.background = bg.color;
      renderTemplateModal();
    });
    bGrid.appendChild(chip);
  }
}

/* ==================== FIND IN NOTE ==================== */
function clearFindMarks() {
  document.querySelectorAll('mark.find-hit').forEach((m) => {
    m.replaceWith(document.createTextNode(m.textContent));
  });
}

function runFindInNote(query) {
  clearFindMarks();
  state.find.query = query;
  state.find.hits = [];
  state.find.idx = -1;
  const q = query.trim();
  if (!q) {
    $('find-result-count').textContent = '0건';
    return;
  }
  const lower = q.toLowerCase();
  document.querySelectorAll('.page-text-editor').forEach((ed) => {
    const walker = document.createTreeWalker(ed, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue.toLowerCase().includes(lower)) nodes.push(n);
    }
    for (const textNode of nodes) {
      const val = textNode.nodeValue;
      const idx = val.toLowerCase().indexOf(lower);
      if (idx === -1) continue;
      const frag = document.createDocumentFragment();
      frag.appendChild(document.createTextNode(val.slice(0, idx)));
      const mark = document.createElement('mark');
      mark.className = 'find-hit';
      mark.textContent = val.slice(idx, idx + q.length);
      frag.appendChild(mark);
      frag.appendChild(document.createTextNode(val.slice(idx + q.length)));
      textNode.replaceWith(frag);
      state.find.hits.push(mark);
    }
  });
  if (state.find.hits.length > 0) {
    state.find.idx = 0;
    highlightCurrentFindHit();
  } else {
    $('find-result-count').textContent = '0건';
  }
}

function highlightCurrentFindHit() {
  const hits = state.find.hits;
  hits.forEach((m, i) => m.classList.toggle('current', i === state.find.idx));
  const cur = hits[state.find.idx];
  if (cur) cur.scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('find-result-count').textContent = hits.length ? `${state.find.idx + 1} / ${hits.length}` : '0건';
}

/* ==================== EXPORT / IMPORT JSON ==================== */
function exportCurrentNote() {
  const note = activeNote();
  if (!note) return;
  syncAllPageEditorsToData();
  const blob = new Blob([JSON.stringify({ app: 'snotes-ipad', version: 1, note }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${(note.title || 'SUNNY_NOTE').replace(/[\\/:*?"<>|]/g, '_')}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast('노트 백업 파일을 저장했습니다.');
}

function importNoteJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const src = parsed.note || parsed;
      if (!src || !Array.isArray(src.pages)) throw new Error('invalid');
      const imported = {
        ...src,
        id: uid('note'),
        trashed: false,
        updatedAt: Date.now(),
      };
      state.data.notes.unshift(imported);
      markDirty(true);
      renderHome();
      showToast(`'${imported.title || '가져온 노트'}'를 불러왔습니다.`);
    } catch (_) {
      showToast('올바른 노트 백업 파일이 아닙니다.');
    }
  };
  reader.readAsText(file);
}

/* ==================== INIT & EVENT BINDING ==================== */
function buildColorPalettes() {
  const penPal = $('pen-color-palette');
  if (penPal) {
    PEN_COLORS.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch-btn';
      b.dataset.color = c;
      b.style.background = c;
      b.addEventListener('click', () => {
        const p = ensureUtensilPrefs();
        const uKey = p.penType || 'fountain';
        p.penColor = c;
        p.toolColors[uKey] = c;
        const fi = findColorFamilyIndex(c);
        if (fi >= 0) p.toolBaseIdx[uKey] = fi;
        state.tool = 'pen';
        applyPrefsToEditor();
        markDirty();
      });
      penPal.appendChild(b);
    });
  }

  const hlPal = $('hl-color-palette');
  if (hlPal) {
    HL_COLORS.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch-btn';
      b.dataset.color = c;
      b.style.background = c;
      b.addEventListener('click', () => {
        const p = ensureUtensilPrefs();
        p.hlColor = c;
        p.toolColors.highlighter = c;
        const fi = findColorFamilyIndex(c);
        if (fi >= 0) p.toolBaseIdx.highlighter = fi;
        state.tool = 'highlighter';
        applyPrefsToEditor();
        markDirty();
      });
      hlPal.appendChild(b);
    });
  }

  const fPal = $('folder-color-picker');
  if (fPal) {
    FOLDER_COLORS.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `swatch-btn${i === 0 ? ' active' : ''}`;
      b.dataset.color = c;
      b.style.background = c;
      b.addEventListener('click', () => {
        state.folderColorDraft = c;
        fPal.querySelectorAll('.swatch-btn').forEach((s) => s.classList.toggle('active', s.dataset.color === c));
      });
      fPal.appendChild(b);
    });
  }
}

function bindEvents() {
  $('sandbox-banner-close-btn')?.addEventListener('click', () => {
    state.sandboxBannerDismissed = true;
    $('sandbox-warning-banner')?.classList.add('hidden');
  });

  // Home drawer & filters
  $('drawer-toggle-btn').addEventListener('click', () => {
    if (window.innerWidth <= 900) {
      $('left-drawer').classList.toggle('open');
      $('drawer-backdrop').classList.toggle('open');
    } else {
      $('left-drawer').classList.toggle('collapsed');
    }
  });
  $('drawer-close-btn').addEventListener('click', closeMobileDrawer);
  $('drawer-backdrop').addEventListener('click', closeMobileDrawer);

  document.querySelectorAll('.drawer-item[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      closeMobileDrawer();
      renderHome();
    });
  });

  $('new-folder-btn').addEventListener('click', () => {
    $('folder-name-input').value = '';
    openModal('folder-modal');
    setTimeout(() => $('folder-name-input').focus(), 40);
  });
  $('folder-save-btn').addEventListener('click', () => {
    const rawName = $('folder-name-input').value.trim();
    const name = rawName || makeAutoFolderName();
    const newFolder = {
      id: uid('fld'),
      name,
      color: state.folderColorDraft,
      order: state.data.folders.length,
    };
    state.data.folders.push(newFolder);
    if (state.pendingAssignFolderToNoteId) {
      const targetNote = state.data.notes.find((n) => n.id === state.pendingAssignFolderToNoteId);
      if (targetNote) {
        targetNote.folderId = newFolder.id;
        targetNote.updatedAt = Date.now();
      }
      state.pendingAssignFolderToNoteId = null;
    }
    markDirty(true, { fullSync: true });
    closeModal('folder-modal');
    renderMoreCategoryChips();
    renderHome();
    showToast(`'${name}' 범주를 만들었습니다.`);
  });

  $('note-search-input').addEventListener('input', (e) => {
    state.search = e.target.value;
    if (state.search.trim() && state.filter === 'dashboard') {
      state.filter = 'all';
    }
    renderHome();
  });
  $('note-sort-select').addEventListener('change', (e) => {
    state.data.prefs.sortBy = e.target.value;
    markDirty(true);
    renderHome();
  });
  $('view-grid-btn').addEventListener('click', () => {
    state.data.prefs.homeLayout = 'grid';
    markDirty(true);
    renderHome();
  });
  $('view-list-btn').addEventListener('click', () => {
    state.data.prefs.homeLayout = 'list';
    markDirty(true);
    renderHome();
  });
  $('new-note-btn').addEventListener('click', createNewNote);
  $('quick-record-btn').addEventListener('click', toggleQuickRecording);
  $('global-rec-stop-btn').addEventListener('click', () => {
    if (state.quickRec.active) stopQuickRecording();
  });
  $('upload-audio-btn').addEventListener('click', () => $('file-audio-input').click());
  $('rec-guide-btn')?.addEventListener('click', () => openModal('rec-guide-modal'));
  $('transcribe-lang-select')?.addEventListener('change', (e) => {
    state.transcribeLang = e.target.value || 'auto';
  });
  $('file-audio-input').addEventListener('change', (e) => {
    if (e.target.files[0]) uploadAudioFile(e.target.files[0]);
    e.target.value = '';
  });
  const recSec = $('home-recordings-section');
  if (recSec) {
    recSec.addEventListener('dragover', (e) => {
      e.preventDefault();
      recSec.classList.add('drag-over');
    });
    recSec.addEventListener('dragleave', () => recSec.classList.remove('drag-over'));
    recSec.addEventListener('drop', (e) => {
      e.preventDefault();
      recSec.classList.remove('drag-over');
      const file = e.dataTransfer?.files?.[0];
      if (file) uploadAudioFile(file);
    });
  }
  $('empty-trash-btn').addEventListener('click', () => {
    const count = state.data.notes.filter((n) => n.trashed).length;
    if (count === 0) return;
    askConfirm('휴지통 비우기', `휴지통의 노트 ${count}개를 완전히 삭제할까요?`, '모두 삭제', () => {
      state.data.notes = state.data.notes.filter((n) => !n.trashed);
      markDirty(true, { fullSync: true });
      renderHome();
      showToast('휴지통을 비웠습니다.');
    });
  });

  // Home import
  $('home-import-btn').addEventListener('click', () => $('file-json-input').click());
  $('file-json-input').addEventListener('change', (e) => {
    if (e.target.files[0]) importNoteJson(e.target.files[0]);
    e.target.value = '';
  });

  // Editor topbar
  $('back-home-btn').addEventListener('click', goHome);
  $('topbar-save-pill')?.addEventListener('click', () => {
    if (!canUseLocalStorage() && state.serverReachable === false) {
      window.open('http://192.168.55.21:18890', '_blank', 'noopener');
      return;
    }
    flushEmergencySave(false);
    showToast('모든 변경 사항이 자동 저장되어 있습니다.', 1500);
  });
  const syncTitle = (ev) => {
    if (state.readingMode) return;
    const note = activeNote();
    if (!note) return;
    let val = $('editor-title-input').value;
    if (ev?.type === 'blur' && !val.trim()) {
      const existingTitles = (state.data.notes || []).filter((n) => !n.trashed && n.id !== note.id).map((n) => n.title);
      val = makeAutoTimestampLabel('메모', 'Ghi chú', 'Note', existingTitles);
      $('editor-title-input').value = val;
    }
    if (note.title !== val || ev?.type === 'blur' || ev?.type === 'change') {
      note.title = val;
      markDirty(ev?.type === 'blur' || ev?.type === 'change' || ev?.type === 'compositionend');
    }
  };
  $('editor-title-input').addEventListener('input', syncTitle);
  $('editor-title-input').addEventListener('compositionend', syncTitle);
  $('editor-title-input').addEventListener('change', syncTitle);
  $('editor-title-input').addEventListener('blur', syncTitle);
  $('editor-star-btn').addEventListener('click', () => {
    const note = activeNote();
    if (!note) return;
    note.favorite = !note.favorite;
    updateStarButton();
    markDirty(true);
    showToast(note.favorite ? '즐겨찾기에 추가했습니다.' : '즐겨찾기에서 뺐습니다.');
  });
  $('reading-mode-btn').addEventListener('click', () => {
    state.readingMode = !state.readingMode;
    clearLasso();
    if (state.readingMode && state.easyPad.open) toggleEasyPad(false);
    closePopovers();
    applyPrefsToEditor();
  });
  $('reading-float-edit-btn')?.addEventListener('click', () => {
    state.readingMode = false;
    applyPrefsToEditor();
  });
  $('reading-mode-exit-btn')?.addEventListener('click', () => {
    state.readingMode = false;
    applyPrefsToEditor();
  });

  // Find bar
  $('find-toggle-btn').addEventListener('click', () => {
    state.find.open = !state.find.open;
    $('find-bar').classList.toggle('hidden', !state.find.open);
    if (state.find.open) $('find-input').focus();
    else clearFindMarks();
  });
  $('find-input').addEventListener('input', (e) => runFindInNote(e.target.value));
  $('find-prev-btn').addEventListener('click', () => {
    if (!state.find.hits.length) return;
    state.find.idx = (state.find.idx - 1 + state.find.hits.length) % state.find.hits.length;
    highlightCurrentFindHit();
  });
  $('find-next-btn').addEventListener('click', () => {
    if (!state.find.hits.length) return;
    state.find.idx = (state.find.idx + 1) % state.find.hits.length;
    highlightCurrentFindHit();
  });
  $('find-close-btn').addEventListener('click', () => {
    state.find.open = false;
    $('find-bar').classList.add('hidden');
    clearFindMarks();
  });

  // Audio bar
  $('audio-toggle-btn').addEventListener('click', () => {
    state.audio.open = !state.audio.open;
    $('audio-bar').classList.toggle('hidden', !state.audio.open);
    renderAudioClips();
  });
  $('audio-bar-close-btn').addEventListener('click', () => {
    state.audio.open = false;
    $('audio-bar').classList.add('hidden');
  });
  $('audio-rec-start-btn').addEventListener('click', () => {
    if (state.audio.recording) stopAudioRecording();
    else if (state.readingMode) showToast('필기 잠금 중입니다. 위쪽 [편집으로 돌아가기]를 눌러 주세요.');
    else startAudioRecording();
  });

  // Minimalist Samsung Notes bottom dock buttons
  $('tool-keyboard-btn')?.addEventListener('click', () => {
    state.tool = 'keyboard';
    clearLasso();
    closePopovers();
    closePenCard();
    applyPrefsToEditor();
  });
  $('tool-pen-btn')?.addEventListener('click', () => {
    const p = ensureUtensilPrefs();
    if (state.tool === 'pen') {
      togglePenCard();
    } else {
      state.tool = 'pen';
      const kind = p.penType || 'fountain';
      if (p.toolColors[kind]) p.penColor = p.toolColors[kind];
      if (Number.isFinite(p.toolSizes[kind])) p.penSize = clampToolSize(p.toolSizes[kind], 2.2);
      clearLasso();
      closePopovers();
      closePenCard();
      applyPrefsToEditor();
      markDirty();
    }
  });
  $('tool-highlighter-btn')?.addEventListener('click', () => {
    const p = ensureUtensilPrefs();
    if (state.tool === 'highlighter') {
      togglePenCard();
    } else {
      state.tool = 'highlighter';
      if (p.toolColors.highlighter) p.hlColor = p.toolColors.highlighter;
      if (Number.isFinite(p.toolSizes.highlighter)) p.hlSize = clampToolSize(p.toolSizes.highlighter, 2.5);
      clearLasso();
      closePopovers();
      closePenCard();
      applyPrefsToEditor();
      markDirty();
    }
  });

  // Floating Samsung Notes Pen Card controls
  $('pen-card-close-btn')?.addEventListener('click', closePenCard);
  $('card-fav-toggle-btn')?.addEventListener('click', () => {
    state.cardFavOpen = !state.cardFavOpen;
    renderSamsungPenCard();
  });
  document.querySelectorAll('#pen-tips-stage .pen-tip-slot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.pentool;
      if (!kind) return;
      const p = ensureUtensilPrefs();
      state.tool = 'pen';
      p.penType = kind;
      if (p.toolColors[kind]) p.penColor = p.toolColors[kind];
      if (Number.isFinite(p.toolSizes[kind])) p.penSize = clampToolSize(p.toolSizes[kind], 2.2);
      if (kind === 'pencil' || kind === 'fountain' || kind === 'brush') p.penPressure = true;
      clearLasso();
      applyPrefsToEditor();
      markDirty();
    });
  });
  document.querySelectorAll('.lead-grade-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = ensureUtensilPrefs();
      p.pencilLead = btn.dataset.lead || 'HB';
      state.tool = 'pen';
      p.penType = 'pencil';
      p.penPressure = true;
      clearLasso();
      applyPrefsToEditor();
      markDirty();
    });
  });
  $('card-snap-switch')?.addEventListener('click', toggleUnifiedAutoSnap);
  $('card-rainbow-btn')?.addEventListener('click', () => {
    state.cardColorPage = state.cardColorPage === 3 ? 0 : 3;
    renderSamsungPenCard();
  });
  document.querySelectorAll('#card-color-dots .card-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      state.cardColorPage = Number(dot.dataset.cpage) || 0;
      renderSamsungPenCard();
    });
  });
  bindInlineSizeSlider();
  $('tool-eraser-btn')?.addEventListener('click', (e) => {
    if (state.tool === 'eraser') {
      togglePopover('eraser-popover', e.currentTarget);
    } else {
      state.tool = 'eraser';
      clearLasso();
      closePopovers();
      closePenCard();
      applyPrefsToEditor();
    }
  });
  $('tool-lasso-btn')?.addEventListener('click', () => {
    state.tool = 'lasso';
    closePopovers();
    closePenCard();
    applyPrefsToEditor();
  });
  $('shape-snap-btn')?.addEventListener('click', toggleUnifiedAutoSnap);
  $('tool-ruler-btn')?.addEventListener('click', () => toggleRuler());
  $('easy-pad-btn')?.addEventListener('click', () => { closePopovers(); toggleEasyPad(); });
  $('add-textbox-btn')?.addEventListener('click', () => { closePopovers(); addTextBox(); });
  $('attach-menu-btn')?.addEventListener('click', (e) => { closePenCard(); togglePopover('attach-popover', e.currentTarget); });
  $('undo-btn')?.addEventListener('click', doUndo);
  $('redo-btn')?.addEventListener('click', doRedo);
  $('pen-only-btn')?.addEventListener('click', () => {
    state.data.prefs.penOnly = !state.data.prefs.penOnly;
    applyPrefsToEditor();
    markDirty();
    showToast(state.data.prefs.penOnly ? '펜만 필기 모드 (이동·줌은 두 손가락)' : '1손가락 필기 허용 (이동·줌은 두 손가락)');
  });
  $('topbar-zoom-btn')?.addEventListener('click', () => {
    state.zoomOverride = null;
    applyScaleToFrames();
    showToast('화면 맞춤 배율로 되돌렸습니다.');
  });

  $('add-fav-pen-btn')?.addEventListener('click', () => {
    const p = state.data.prefs;
    p.favoritePens.push({ id: uid('fav'), penType: p.penType, color: p.penColor, size: p.penSize, pressure: p.penPressure });
    state.cardFavOpen = true;
    renderFavoritePensStrip();
    renderSamsungPenCard();
    markDirty();
    showToast('즐겨찾기 펜에 추가했습니다.');
  });

  // Eraser
  document.querySelectorAll('[data-erasermode]').forEach((b) => {
    b.addEventListener('click', () => {
      state.data.prefs.eraserMode = b.dataset.erasermode;
      syncPopoverControls();
      markDirty();
    });
  });
  $('eraser-size-slider').addEventListener('input', (e) => {
    state.data.prefs.eraserSize = parseFloat(e.target.value);
    $('eraser-size-val').textContent = state.data.prefs.eraserSize;
    markDirty();
  });
  $('eraser-hl-only-toggle').addEventListener('change', (e) => {
    state.data.prefs.eraserHlOnly = e.target.checked;
    markDirty();
    showToast(e.target.checked ? '형광펜만 지우기 켜짐' : '모든 필기 지우기');
  });
  $('clear-page-ink-btn').addEventListener('click', () => {
    if (state.readingMode) return;
    const pg = activePage();
    if (!pg || pg.strokes.length === 0) return;
    pushUndo(pg);
    pg.strokes = [];
    redrawPageById(pg.id);
    closePopovers();
    markDirty(true);
    showToast('현재 페이지 필기를 지웠습니다. 실행 취소로 되돌릴 수 있습니다.');
  });

  // Attach popover actions
  $('attach-image-btn').addEventListener('click', () => { closePopovers(); $('file-image-input').click(); });
  $('file-image-input').addEventListener('change', (e) => {
    if (e.target.files[0]) insertImageFile(e.target.files[0]);
    e.target.value = '';
  });
  $('attach-pdf-btn').addEventListener('click', () => { closePopovers(); $('file-pdf-input').click(); });
  $('file-pdf-input').addEventListener('change', (e) => {
    if (e.target.files[0]) importPdfFile(e.target.files[0]);
    e.target.value = '';
  });
  $('attach-audio-btn').addEventListener('click', () => {
    closePopovers();
    state.audio.open = true;
    $('audio-bar').classList.remove('hidden');
    $('audio-toggle-btn').classList.remove('hidden');
    renderAudioClips();
  });
  $('attach-sample-doc-btn').addEventListener('click', () => {
    closePopovers();
    addSampleMeetingPage();
  });

  // Format bar
  document.querySelectorAll('.fmt-btn[data-cmd]').forEach((b) => {
    b.addEventListener('mousedown', (e) => e.preventDefault());
    b.addEventListener('click', () => execFormat(b.dataset.cmd));
  });
  $('fmt-size-select').addEventListener('change', (e) => {
    const px = e.target.value;
    execFormat('fontSize', '4');
    const sel = window.getSelection();
    if (sel && sel.rangeCount) {
      document.querySelectorAll('.page-text-editor font[size="4"]').forEach((f) => {
        const span = document.createElement('span');
        span.style.fontSize = `${px}px`;
        span.innerHTML = f.innerHTML;
        f.replaceWith(span);
      });
    }
    syncAllPageEditorsToData();
    markDirty();
  });
  document.querySelectorAll('.fmt-color-dot').forEach((b) => {
    b.addEventListener('mousedown', (e) => e.preventDefault());
    b.addEventListener('click', () => execFormat('foreColor', b.dataset.color));
  });
  $('fmt-bullet-btn').addEventListener('mousedown', (e) => e.preventDefault());
  $('fmt-bullet-btn').addEventListener('click', () => execFormat('insertUnorderedList'));
  $('fmt-number-btn').addEventListener('mousedown', (e) => e.preventDefault());
  $('fmt-number-btn').addEventListener('click', () => execFormat('insertOrderedList'));
  $('fmt-check-btn').addEventListener('mousedown', (e) => e.preventDefault());
  $('fmt-check-btn').addEventListener('click', insertChecklistLine);

  // Lasso mini bar
  document.querySelectorAll('.lasso-color-btn').forEach((b) => {
    b.addEventListener('click', () => {
      if (!state.lasso) return;
      const pg = activeNote()?.pages.find((p) => p.id === state.lasso.pageId);
      if (!pg) return;
      pushUndo(pg);
      for (const s of pg.strokes) {
        if (state.lasso.ids.has(s.id)) s.color = b.dataset.lcolor;
      }
      redrawPageById(pg.id);
      markDirty();
    });
  });
  $('lasso-dup-btn').addEventListener('click', () => {
    if (!state.lasso) return;
    const pg = activeNote()?.pages.find((p) => p.id === state.lasso.pageId);
    if (!pg) return;
    pushUndo(pg);
    const newIds = new Set();
    const clones = pg.strokes
      .filter((s) => state.lasso.ids.has(s.id))
      .map((s) => {
        const c = JSON.parse(JSON.stringify(s));
        c.id = uid('st');
        c.points = c.points.map((pt) => ({ ...pt, x: pt.x + 24, y: pt.y + 24 }));
        newIds.add(c.id);
        return c;
      });
    pg.strokes.push(...clones);
    state.lasso.ids = newIds;
    state.lasso.bounds = getStrokesBounds(clones);
    redrawPageById(pg.id);
    markDirty();
  });
  $('lasso-del-btn').addEventListener('click', () => {
    if (!state.lasso) return;
    const pg = activeNote()?.pages.find((p) => p.id === state.lasso.pageId);
    if (!pg) return;
    pushUndo(pg);
    pg.strokes = pg.strokes.filter((s) => !state.lasso.ids.has(s.id));
    clearLasso();
    redrawPageById(pg.id);
    markDirty();
  });
  $('lasso-clear-btn').addEventListener('click', clearLasso);

  // Page Sorter & nav
  $('page-sorter-btn').addEventListener('click', openPageSorter);
  $('sorter-add-page-btn').addEventListener('click', () => {
    const note = activeNote();
    const cur = activePage();
    if (!note) return;
    note.pages.push(makePage({
      template: cur?.template || 'lined',
      background: cur?.background || '#ffffff',
    }));
    state.activePageIndex = note.pages.length - 1;
    markDirty(true);
    openPageSorter();
    renderEditorPages();
  });
  $('prev-page-btn').addEventListener('click', () => {
    const step = state.data.prefs.viewMode === 'spread' ? 2 : 1;
    state.activePageIndex = Math.max(0, state.activePageIndex - step);
    renderEditorPages();
  });
  $('next-page-btn').addEventListener('click', () => {
    const note = activeNote();
    if (!note) return;
    const step = state.data.prefs.viewMode === 'spread' ? 2 : 1;
    state.activePageIndex = Math.min(note.pages.length - 1, state.activePageIndex + step);
    renderEditorPages();
  });

  // More menu popover (#114: render category chips every time ⋮ opens)
  $('more-menu-btn').addEventListener('click', (e) => {
    renderMoreCategoryChips();
    togglePopover('more-popover', e.currentTarget);
  });
  document.querySelectorAll('[data-viewmode]').forEach((b) => {
    b.addEventListener('click', () => {
      state.data.prefs.viewMode = b.dataset.viewmode;
      state.zoomOverride = null;
      closePopovers();
      applyPrefsToEditor();
      renderEditorPages();
      markDirty();
    });
  });
  document.querySelectorAll('[data-dock]').forEach((b) => {
    b.addEventListener('click', () => {
      state.data.prefs.dock = b.dataset.dock;
      closePopovers();
      applyPrefsToEditor();
      setTimeout(applyScaleToFrames, 30);
      markDirty();
    });
  });
  $('zoom-out-btn').addEventListener('click', () => {
    state.zoomOverride = Math.max(0.45, (state.currentScale || 1) - 0.12);
    applyScaleToFrames();
  });
  $('zoom-fit-btn').addEventListener('click', () => {
    state.zoomOverride = null;
    applyScaleToFrames();
  });
  $('zoom-in-btn').addEventListener('click', () => {
    state.zoomOverride = Math.min(2.0, (state.currentScale || 1) + 0.12);
    applyScaleToFrames();
  });
  $('more-template-btn').addEventListener('click', openTemplateModal);
  $('more-folder-btn').addEventListener('click', () => {
    const note = activeNote();
    if (!note) return;
    closePopovers();
    openNoteCategoryModal(note.id, false);
  });
  $('move-folder-new-btn')?.addEventListener('click', () => {
    state.pendingAssignFolderToNoteId = state.categoryTargetNoteId || null;
    closeModal('move-folder-modal');
    $('folder-name-input').value = '';
    openModal('folder-modal');
    setTimeout(() => $('folder-name-input')?.focus(), 40);
  });
  $('move-folder-open-note-btn')?.addEventListener('click', () => {
    const nid = state.categoryTargetNoteId;
    closeModal('move-folder-modal');
    if (nid) openNote(nid);
  });
  $('more-print-pdf-btn').addEventListener('click', () => {
    closePopovers();
    syncAllPageEditorsToData();
    setTimeout(() => window.print(), 80);
  });
  $('more-export-json-btn').addEventListener('click', () => {
    closePopovers();
    exportCurrentNote();
  });
  $('more-delete-note-btn').addEventListener('click', () => {
    const note = activeNote();
    if (!note) return;
    closePopovers();
    note.trashed = true;
    note.updatedAt = Date.now();
    markDirty(true);
    goHome();
    showToast('휴지통으로 옮겼습니다.');
  });

  // Template modal apply buttons
  $('tpl-apply-current-btn').addEventListener('click', () => {
    const pg = activePage();
    if (!pg) return;
    pg.template = state.templateDraft.template;
    pg.background = state.templateDraft.background;
    redrawPageById(pg.id);
    closeModal('template-modal');
    markDirty(true);
    showToast('현재 페이지 속지와 배경색을 바꿨습니다.');
  });
  $('tpl-apply-all-btn').addEventListener('click', () => {
    const note = activeNote();
    if (!note) return;
    for (const pg of note.pages) {
      pg.template = state.templateDraft.template;
      pg.background = state.templateDraft.background;
    }
    renderEditorPages();
    closeModal('template-modal');
    markDirty(true);
    showToast('모든 페이지 속지와 배경색을 바꿨습니다.');
  });

  // Confirm modal
  $('confirm-ok-btn').addEventListener('click', () => {
    const fn = state.confirmCallback;
    state.confirmCallback = null;
    closeModal('confirm-modal');
    if (fn) fn();
  });

  // Generic modal close
  document.querySelectorAll('[data-close-modal]').forEach((b) => {
    b.addEventListener('click', () => closeModal(b.dataset.closeModal));
  });
  document.querySelectorAll('.modal-overlay').forEach((ov) => {
    ov.addEventListener('click', (e) => {
      if (e.target !== ov) return;
      if (ov.id === 'dictate-popup-modal') {
        stopDictation(false);
        return;
      }
      closeModal(ov.id);
    });
  });

  $('rec-back-home-btn')?.addEventListener('click', closeRecordingDetail);
  $('rec-detail-transcribe-btn')?.addEventListener('click', () => {
    const rec = state.recordings.find((r) => r.id === state.activeRecordingId);
    if (rec) transcribeRecording(rec);
  });
  $('rec-transcript-create-big-btn')?.addEventListener('click', () => {
    const rec = state.recordings.find((r) => r.id === state.activeRecordingId);
    if (rec) transcribeRecording(rec);
  });
  $('rec-delete-btn')?.addEventListener('click', () => {
    const rec = state.recordings.find((r) => r.id === state.activeRecordingId);
    if (rec) deleteRecording(rec);
  });

  // Dismiss popovers on outside click
  document.addEventListener('pointerdown', (e) => {
    if (!state.openPopover) return;
    const pop = $(state.openPopover);
    if (pop && pop.contains(e.target)) return;
    if (e.target.closest('#tool-pen-btn, #tool-highlighter-btn, #tool-eraser-btn, #attach-menu-btn, #more-menu-btn')) return;
    closePopovers();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (!$('editor-view').classList.contains('active')) return;
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === 'z' && state.tool !== 'keyboard') {
      e.preventDefault();
      if (e.shiftKey) doRedo();
      else doUndo();
    } else if (mod && e.key.toLowerCase() === 'f') {
      e.preventDefault();
      state.find.open = true;
      $('find-bar').classList.remove('hidden');
      $('find-input').focus();
    }
  });

  // Responsive resize / iPad orientation change — NEVER leave or reset the open note!
  const handleResizeOrRotate = () => {
    if ($('editor-view').classList.contains('active')) {
      const scroller = $('pages-scroll');
      const centerRatio = (scroller && scroller.scrollHeight > 0)
        ? (scroller.scrollTop + scroller.clientHeight * 0.5) / scroller.scrollHeight
        : 0;
      syncAllPageEditorsToData();
      applyScaleToFrames();
      if (scroller && centerRatio > 0) {
        scroller.scrollTop = Math.max(0, centerRatio * scroller.scrollHeight - scroller.clientHeight * 0.5);
      }
      if (state.easyPad.open) resizeEasyPadCanvas();
      if (state.ruler.open) updateRulerDOM();
      persistOpenViewLock();
      saveStateSync(state.data);
      pushUiStateToServer(true, false);
    }
  };
  window.addEventListener('resize', handleResizeOrRotate);
  window.addEventListener('orientationchange', () => {
    handleResizeOrRotate();
    setTimeout(handleResizeOrRotate, 80);
    setTimeout(handleResizeOrRotate, 260);
  });

  let scrollLockTimer = null;
  $('pages-scroll')?.addEventListener('scroll', () => {
    if (!$('editor-view').classList.contains('active')) return;
    clearTimeout(scrollLockTimer);
    scrollLockTimer = setTimeout(persistOpenViewLock, 150);
  }, { passive: true });

  window.addEventListener('pagehide', () => flushEmergencySave(true));
  window.addEventListener('beforeunload', () => flushEmergencySave(true));

  bindEasyPad();
  bindRulerOverlay();
  bindStageGestures();
  bindSelectionGuard();
  bindPenMenuTapBridge();
  bindMenuFingerSwipeShield();

  // 2-second auto-save watchdog: catches any missed IME/DOM edits & retries unsynced notes
  setInterval(() => {
    if (!state.data) return;
    if ($('editor-view')?.classList.contains('active')) {
      const note = activeNote();
      if (note) {
        let changed = false;
        document.querySelectorAll('.page-frame').forEach((frame) => {
          const pg = note.pages.find((p) => p.id === frame.dataset.pageId);
          const ed = frame.querySelector('.page-text-editor');
          if (pg && ed && pg.html !== ed.innerHTML) {
            pg.html = ed.innerHTML;
            changed = true;
          }
          frame.querySelectorAll('.floating-item').forEach((fi) => {
            const body = fi.querySelector('.floating-text-body');
            if (!body) return;
            const item = (pg?.floating || []).find((x) => x.id === fi.dataset.itemId);
            if (item && item.html !== body.innerHTML) {
              item.html = body.innerHTML;
              changed = true;
            }
          });
        });
        const titleEl = $('editor-title-input');
        if (titleEl && (note.title || '') !== titleEl.value) {
          note.title = titleEl.value;
          changed = true;
        }
        if (changed) markDirty(true);
      }
    }
    if (state.unsyncedNoteIds.size > 0) {
      for (const nid of Array.from(state.unsyncedNoteIds)) {
        const n = (state.data.notes || []).find((x) => x.id === nid);
        if (n) pushActiveNoteToServer(n, true, false);
        else state.unsyncedNoteIds.delete(nid);
      }
    }
    if (state.needFullServerSync) {
      pushUiStateToServer(true, false);
    }
  }, 2000);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      flushEmergencySave(true);
    } else if (document.visibilityState === 'visible' && state.quickRec.active) {
      requestScreenWakeLock();
    }
  });
}

/* ==================== ONE-TAP RECORDER & LOCAL TRANSCRIPTION ==================== */
function fmtRecTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function fmtNowTitle() {
  const d = new Date();
  return `음성 녹음 ${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function pickSupportedAudioMime() {
  if (!window.MediaRecorder) return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/aac',
  ];
  for (const m of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(m)) return m;
    } catch (_) { /* ignore */ }
  }
  return '';
}

async function requestScreenWakeLock() {
  try {
    if ('wakeLock' in navigator && navigator.wakeLock?.request) {
      state.quickRec.wakeLock = await navigator.wakeLock.request('screen');
    }
  } catch (_) { /* optional */ }
}

function releaseScreenWakeLock() {
  try {
    if (state.quickRec.wakeLock) {
      state.quickRec.wakeLock.release().catch(() => {});
      state.quickRec.wakeLock = null;
    }
  } catch (_) { /* ignore */ }
}

function updateQuickRecUI() {
  const qr = state.quickRec;
  const isVid = qr.mediaKind === 'video';
  const btn = $('quick-record-btn');
  const label = $('quick-rec-label');
  const vBtn = $('quick-video-btn');
  const vLabel = $('quick-video-label');
  const bar = $('global-rec-bar');
  const gTitle = $('global-rec-title');
  const gTimer = $('global-rec-timer');
  const gStealth = $('global-rec-stealth-btn');
  const sTimer = $('stealth-timer');
  const elapsed = qr.active ? Math.floor((Date.now() - qr.startTs) / 1000) : 0;

  if (btn && label) {
    btn.classList.toggle('recording', qr.active && !isVid);
    label.textContent = (qr.active && !isVid) ? `중지\n${fmtRecTime(elapsed)}` : tStr(state.lang, 'btn_record', '음성');
  }
  if (vBtn && vLabel) {
    vBtn.classList.toggle('recording', qr.active && isVid);
    vLabel.textContent = (qr.active && isVid) ? `중지\n${fmtRecTime(elapsed)}` : tStr(state.lang, 'btn_video', '영상');
  }
  const recSub = $('rec-sub-action-btn');
  if (recSub && (state.filter === 'video' || state.filter === 'voice')) {
    const isVidMode = state.filter === 'video';
    const isActiveThis = qr.active && (isVidMode ? isVid : !isVid);
    recSub.classList.toggle('recording', isActiveThis);
    const rLbl = $('rec-ruby-label');
    if (rLbl) {
      rLbl.textContent = isActiveThis
        ? `${isVidMode ? '녹화 중지' : '녹음 중지'} ${fmtRecTime(elapsed)}`
        : (isVidMode ? '배면 영상 녹화 시작' : '음성 녹음 시작');
    }
  }
  if (gTitle) gTitle.textContent = isVid ? 'BLACK BOX 영상 녹화 중' : '음성 녹음 중';
  if (gStealth) gStealth.classList.toggle('hidden', !qr.active);
  if (sTimer) sTimer.textContent = fmtRecTime(elapsed);
  if (bar && gTimer) {
    bar.classList.toggle('hidden', !qr.active);
    gTimer.textContent = fmtRecTime(elapsed);
    const noteEl = bar.querySelector('.global-rec-note');
    if (noteEl) {
      noteEl.textContent = qr.mode === 'host'
        ? (isVid ? '연결된 맥 카메라로 계속 녹화 중입니다 (중지 누를 때 파일 저장)' : '연결된 맥 마이크로 계속 녹음 중입니다 (중지 누를 때 파일 저장)')
        : '중지 버튼을 누르기 전까지 계속 유지됩니다 (화면 꺼짐 방지 · 암전 지원)';
    }
  }
}

async function loadRecordingsFromServer() {
  if (IS_STRICT_DEVICE_ONLY) return;
  try {
    const res = await fetch(apiUrl('/api/recordings'));
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.ok && Array.isArray(data.recordings)) {
      state.recordings = data.recordings.map((r) => ({
        ...r,
        audioUrl: r.audioUrl?.startsWith('http') ? r.audioUrl : apiUrl(r.audioUrl || ''),
      }));
      renderDrawer();
      renderHomeRecordings();
      if (state.filter === 'dashboard') renderDashboardPane();
      updateBottomNavUI();
      const colCount = $('current-collection-count');
      if (colCount) {
        if (state.filter === 'video') {
          colCount.textContent = `${state.recordings.filter(isVideoRecording).length}${tStr(state.lang, 'count_unit', '개')}`;
        } else if (state.filter === 'voice') {
          colCount.textContent = `${state.recordings.filter((r) => !isVideoRecording(r)).length}${tStr(state.lang, 'count_unit', '개')}`;
        } else if (state.filter === 'recordings') {
          colCount.textContent = `${state.recordings.length}${tStr(state.lang, 'count_unit', '개')}`;
        }
      }
    }
  } catch (_) {
    // Offline standalone mode keeps local recordings in state.recordings
  }
}

function renderHomeRecordings() {
  const sec = $('home-recordings-section');
  const listEl = $('home-recordings-list');
  const emptyEl = $('home-recordings-empty');
  const countEl = $('rec-section-count');
  const headingEl = $('rec-section-heading');
  const heroBar = $('rec-tab-hero-bar');
  const heroVidBtn = $('rec-hero-start-video-btn');
  const heroVoiceBtn = $('rec-hero-start-voice-btn');
  if (!sec || !listEl) return;

  const isVideo = state.filter === 'video';
  const isVoice = state.filter === 'voice';
  const isRecFilter = state.filter === 'recordings' || isVideo || isVoice;
  sec.classList.toggle('hidden', !isRecFilter);
  sec.classList.toggle('full-page', isRecFilter);
  if (!isRecFilter) return;

  const items = isVideo
    ? (state.recordings || []).filter(isVideoRecording)
    : isVoice
      ? (state.recordings || []).filter((r) => !isVideoRecording(r))
      : (state.recordings || []);

  if (countEl) countEl.textContent = `${items.length}${tStr(state.lang, 'count_unit', '개')}`;
  if (headingEl) headingEl.textContent = 'Black Box';
  const rMode = state.recTabMode || (isVideo ? 'video' : 'audio');
  $('rec-mode-audio-btn')?.classList.toggle('active', rMode === 'audio');
  $('rec-mode-video-btn')?.classList.toggle('active', rMode === 'video');
  const rubyLbl = $('rec-ruby-label');
  if (rubyLbl && !state.quickRec.active) {
    rubyLbl.textContent = rMode === 'video'
      ? trKo(state.lang, '배면 영상 녹화 시작', 'Bắt đầu quay sau', 'Start Rear Video')
      : trKo(state.lang, '음성 녹음 시작', 'Bắt đầu ghi âm', 'Start Audio Rec');
  }
  $('rec-sub-action-btn')?.classList.toggle('recording', state.quickRec.active);
  if (heroBar) heroBar.classList.toggle('hidden', !isRecFilter);
  if (heroVidBtn) heroVidBtn.classList.toggle('hidden', isVoice);
  if (heroVoiceBtn) heroVoiceBtn.classList.toggle('hidden', isVideo);

  listEl.innerHTML = '';
  if (items.length === 0) {
    if (emptyEl) {
      emptyEl.textContent = isVideo
        ? tStr(state.lang, 'rec_empty_video', '아직 저장된 회의·현장 영상이 없습니다. 위 ‘지금 바로 영상 녹화 시작’을 누르면 즉시 녹화됩니다.')
        : isVoice
          ? tStr(state.lang, 'rec_empty_voice', '아직 저장된 회의·음성 파일이 없습니다. 위 ‘지금 바로 음성 녹음 시작’을 누르면 즉시 녹음됩니다.')
          : tStr(state.lang, 'rec_empty');
      emptyEl.classList.remove('hidden');
    }
    return;
  }
  emptyEl?.classList.add('hidden');

  for (const rec of items) {
    const isBusy = state.quickRec.transcribingIds.has(rec.id) || rec.status === 'transcribing';
    const hasTranscript = !!(rec.transcript && rec.transcript.trim());
    const row = document.createElement('div');
    row.className = 'rec-list-row';
    row.setAttribute('role', 'button');
    row.setAttribute('tabindex', '0');
    row.dataset.recId = rec.id;

    let badgeCls = 'rec-status-badge';
    let badgeTxt = '녹취록 없음';
    if (rec.status === 'recording') { badgeCls += ' recording'; badgeTxt = '녹음 중'; }
    else if (isBusy) { badgeCls += ' transcribing'; badgeTxt = '변환 중...'; }
    else if (hasTranscript || rec.status === 'done') {
      badgeCls += ' done';
      const lName = rec.language === 'vi' ? '베트남어 ' : rec.language === 'ko' ? '한국어 ' : rec.language === 'en' ? '영어 ' : '';
      badgeTxt = `${lName}녹취록 완료`;
    }
    else if (rec.status === 'error') { badgeCls += ' error'; badgeTxt = '변환 실패'; }

    const vidFlag = isVideoRecording(rec);
    row.innerHTML = `
      <div class="rec-list-left">
        <span class="rec-list-icon${vidFlag ? ' is-video' : ''}">
          ${vidFlag
            ? '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="13" height="14" rx="2.5"/><path d="M16 10l5-3v10l-5-3"/></svg>'
            : '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg>'}
        </span>
        <div class="rec-list-text">
          <div class="rec-row-title"></div>
          <div class="rec-row-meta">${vidFlag ? '영상 · ' : '음성 · '}${formatRelativeDate(rec.createdAt || Date.now())} · ${fmtRecTime(rec.durationSec || 0)} · ${Math.max(1, Math.round((rec.sizeBytes || 0) / 1024))} KB</div>
        </div>
      </div>
      <div class="rec-list-right">
        <span class="${badgeCls}">${badgeTxt}</span>
      </div>
    `;
    row.querySelector('.rec-row-title').textContent = rec.title || (vidFlag ? '영상 녹화' : '음성 녹음');
    const rightEl = row.querySelector('.rec-list-right');
    const dotsBtn = makeMoreDotsButton(trKo(state.lang, '더보기', 'Thêm tùy chọn', 'More actions'), () => [
      { label: trKo(state.lang, '재생 · 상세 보기', 'Phát · Xem chi tiết', 'Play / Details'), onClick: () => openRecordingDetail(rec.id) },
      { label: trKo(state.lang, '녹음·영상 삭제', 'Xóa bản ghi', 'Delete Recording'), danger: true, sepBefore: true, onClick: () => deleteRecording(rec) },
    ]);
    rightEl.appendChild(dotsBtn);
    row.addEventListener('click', () => openRecordingDetail(rec.id));
    row.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openRecordingDetail(rec.id); } });
    listEl.appendChild(row);
  }
}

function openRecordingDetail(recId) {
  const rec = state.recordings.find((r) => r.id === recId);
  if (!rec) return;
  closeMobileDrawer();
  closePopovers();
  state.activeRecordingId = rec.id;
  state.activeNoteId = null;
  if (state.data?.prefs) {
    state.data.prefs.openRecordingId = rec.id;
    state.data.prefs.openNoteId = null;
  }
  markDirty(true);
  $('home-view').classList.remove('active');
  $('editor-view').classList.remove('active');
  $('recording-view').classList.add('active');
  renderRecordingDetail();
}

function closeRecordingDetail() {
  const audio = $('rec-detail-audio');
  if (audio) {
    try { audio.pause(); } catch (_) { /* ignore */ }
  }
  state.activeRecordingId = null;
  if (state.data?.prefs) state.data.prefs.openRecordingId = null;
  markDirty(true);
  $('recording-view').classList.remove('active');
  $('editor-view').classList.remove('active');
  $('home-view').classList.add('active');
  renderHome();
}

function renderRecordingDetail() {
  const rec = state.recordings.find((r) => r.id === state.activeRecordingId);
  if (!rec) return;

  const isRec = rec.status === 'recording';
  const isBusy = state.quickRec.transcribingIds.has(rec.id) || rec.status === 'transcribing';
  const hasTranscript = !!(rec.transcript && rec.transcript.trim());

  $('rec-detail-title').textContent = rec.title || '음성 녹음';
  $('rec-detail-meta').textContent = `${formatRelativeDate(rec.createdAt || Date.now())} · 재생 길이 ${fmtRecTime(rec.durationSec || 0)} · ${Math.max(1, Math.round((rec.sizeBytes || 0) / 1024))} KB`;

  const stBadge = $('rec-detail-status-badge');
  stBadge.className = `rec-status-badge${isRec ? ' recording' : ''}`;
  stBadge.textContent = isRec ? '녹음 중' : '녹음 완료';

  const isVid = rec.mediaKind === 'video' || (rec.mimeType || '').startsWith('video/') || /\.(mp4|mov)$/i.test(rec.filename || '');
  const audio = $('rec-detail-audio');
  const video = $('rec-detail-video');
  const recHint = $('rec-detail-recording-hint');
  const audioSrc = rec.localUrl || rec.audioUrl;
  if (isRec || !audioSrc) {
    audio.classList.add('hidden');
    audio.removeAttribute('src');
    if (video) { video.classList.add('hidden'); video.removeAttribute('src'); }
    recHint.classList.toggle('hidden', !isRec);
  } else {
    recHint.classList.add('hidden');
    if (isVid && video) {
      audio.classList.add('hidden');
      audio.removeAttribute('src');
      video.classList.remove('hidden');
      if (video.getAttribute('src') !== audioSrc) video.src = audioSrc;
    } else {
      if (video) { video.classList.add('hidden'); video.removeAttribute('src'); }
      audio.classList.remove('hidden');
      if (audio.getAttribute('src') !== audioSrc) audio.src = audioSrc;
    }
  }

  const dlBtn = $('rec-download-btn');
  if (!isRec && audioSrc) {
    dlBtn.classList.remove('hidden');
    dlBtn.href = audioSrc;
    dlBtn.download = `${(rec.title || rec.id).replace(/[\\/:*?"<>|]/g, '_')}.${(rec.filename || 'm4a').split('.').pop()}`;
  } else {
    dlBtn.classList.add('hidden');
  }

  const trBadge = $('rec-detail-badge');
  let bCls = 'rec-status-badge';
  let bTxt = '녹취록 없음';
  if (isBusy) { bCls += ' transcribing'; bTxt = '변환 중...'; }
  else if (hasTranscript) {
    bCls += ' done';
    const lName = rec.language === 'vi' ? '베트남어 ' : rec.language === 'ko' ? '한국어 ' : rec.language === 'en' ? '영어 ' : '';
    bTxt = `${lName}녹취록 완료`;
  } else if (rec.status === 'error') { bCls += ' error'; bTxt = '변환 실패'; }
  trBadge.className = bCls;
  trBadge.textContent = bTxt;

  const trBtn = $('rec-detail-transcribe-btn');
  const bigBtn = $('rec-transcript-create-big-btn');
  trBtn.disabled = isRec || isBusy;
  bigBtn.disabled = isRec || isBusy;
  trBtn.textContent = isBusy ? '변환 중...' : (hasTranscript ? '다시 만들기' : '녹취록 만들기');
  bigBtn.textContent = isBusy ? '녹취록 변환 중...' : '녹취록 만들기';

  const emptyBox = $('rec-transcript-empty');
  const contentBox = $('rec-transcript-content');
  if (hasTranscript) {
    emptyBox.classList.add('hidden');
    contentBox.classList.remove('hidden');
    contentBox.innerHTML = '';
    if (Array.isArray(rec.segments) && rec.segments.length > 0) {
      for (const seg of rec.segments) {
        const line = document.createElement('div');
        line.className = 'rec-seg-line';
        const stamp = document.createElement('button');
        stamp.type = 'button';
        stamp.className = 'rec-seg-stamp';
        stamp.textContent = seg.stamp;
        stamp.title = '이 구간부터 재생';
        stamp.addEventListener('click', () => {
          if (!audio.classList.contains('hidden')) {
            audio.currentTime = Math.max(0, Number(seg.start || 0));
            audio.play().catch(() => {});
          }
        });
        const txt = document.createElement('span');
        txt.textContent = seg.text;
        line.append(stamp, txt);
        contentBox.appendChild(line);
      }
    } else {
      const p = document.createElement('div');
      p.className = 'rec-seg-plain';
      p.textContent = rec.transcript;
      contentBox.appendChild(p);
    }
  } else {
    contentBox.classList.add('hidden');
    emptyBox.classList.remove('hidden');
    emptyBox.querySelector('.rec-transcript-empty-text').innerHTML = isRec
      ? '녹음이 끝난 뒤 바로 이 화면에서<br>‘녹취록 만들기’ 버튼으로 텍스트 변환할 수 있습니다.'
      : isBusy
        ? '전체 음성을 텍스트 녹취록으로 바꾸고 있습니다.<br>잠시만 기다려 주세요.'
        : '아직 녹취록이 만들어지지 않았습니다.<br>아래 버튼을 누르면 녹음 전체를 텍스트 녹취록으로 바꿔 줍니다.';
  }
}

async function toggleQuickRecording() {
  if (state.quickRec.active) {
    await stopQuickRecording();
  } else {
    await startQuickRecording();
  }
}

async function toggleQuickVideoRecording() {
  if (state.quickRec.active) {
    await stopQuickRecording();
  } else {
    await startQuickVideoRecording();
  }
}

function pickSupportedVideoMime() {
  if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return '';
  const list = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
  return list.find((m) => MediaRecorder.isTypeSupported(m)) || '';
}

async function getPreferredVideoStream(facing = 'environment') {
  const attempts = [];
  if (facing === 'environment') {
    // Relaxed ideal constraint first so Android/iOS opens rear camera IMMEDIATELY on 1st tap (#158)
    attempts.push({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: true });
    try {
      const devs = await navigator.mediaDevices.enumerateDevices();
      const rear = devs.find((d) => d.kind === 'videoinput' && /back|rear|environment|후면|배면/i.test(d.label || ''));
      if (rear && rear.deviceId) {
        attempts.push({ video: { deviceId: { exact: rear.deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: true });
      }
    } catch (_) {}
    attempts.push({ video: { facingMode: 'environment' }, audio: true });
  } else {
    attempts.push({ video: { facingMode: { ideal: 'user' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: true });
  }
  attempts.push({ video: true, audio: true });
  attempts.push({ video: true, audio: false });

  let lastErr = null;
  for (const constraints of attempts) {
    try {
      return await navigator.mediaDevices.getUserMedia(constraints);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('camera unavailable');
}

async function startQuickVideoRecording() {
  if (state.quickRec.active) return;
  state.videoFacing = 'environment'; // Always default to REAR camera (#88)!
  const isMobileDevice = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
    if (isMobileDevice) {
      showToast('휴대폰 배면(뒷면) 카메라를 엽니다. 촬영 완료 후 자동 저장됩니다.', 3200);
      $('file-rear-video-input')?.click();
      return;
    }
    const started = await startHostVideoRecording();
    if (!started) showToast('카메라를 열 수 없습니다. 보안 주소(HTTPS) 또는 맥 연결 상태를 확인해 주세요.', 4000);
    return;
  }

  const vBtnImmediate = $('quick-video-btn');
  const vLblImmediate = $('quick-video-label');
  if (vBtnImmediate) vBtnImmediate.classList.add('recording');
  if (vLblImmediate) vLblImmediate.textContent = '연결 중';

  let stream;
  try {
    stream = await getPreferredVideoStream('environment');
  } catch (camErr) {
    if (vBtnImmediate) vBtnImmediate.classList.remove('recording');
    if (vLblImmediate) vLblImmediate.textContent = tStr(state.lang, 'btn_video', '영상');
    if (isMobileDevice && !IS_LOCAL_APK_SERVER) {
      showToast('브라우저 카메라 권한을 허용해 주세요. 기본 카메라로 전환합니다.', 3200);
      $('file-rear-video-input')?.click();
      return;
    }
    const started = await startHostVideoRecording();
    if (started) return;
    showToast('카메라·마이크 권한을 허용해 주세요.', 4000);
    return;
  }

  const mimeType = pickSupportedVideoMime() || 'video/webm';
  const id = `vid_${Date.now()}`;
  const title = `BLACK BOX 영상 ${fmtNowTitle().replace('음성 녹음 ', '')}`;
  const now = Date.now();
  const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';
  const recObj = {
    id, title, filename: `${id}.${ext}`, audioUrl: '', mimeType, mediaKind: 'video',
    createdAt: now, durationSec: 0, sizeBytes: 0, status: 'recording',
    transcript: '', segments: [], language: '', noteId: null,
  };

  let mr;
  try {
    mr = new MediaRecorder(stream, { mimeType });
  } catch (_) {
    mr = new MediaRecorder(stream);
  }
  const qr = state.quickRec;
  qr.active = true;
  qr.mode = 'browser';
  qr.mediaKind = 'video';
  qr.id = id;
  qr.title = title;
  qr.mimeType = mr.mimeType || mimeType;
  qr.startTs = now;
  qr.stream = stream;
  qr.mediaRecorder = mr;
  qr.localChunks = [];
  qr.uploadQueue = Promise.resolve();

  const pip = $('blackbox-pip');
  const pipVid = $('blackbox-pip-video');
  if (pip && pipVid) {
    pipVid.srcObject = stream;
    pip.classList.remove('hidden');
  }

  state.recordings.unshift(recObj);
  updateQuickRecUI();
  renderDrawer();
  renderHomeRecordings();
  if (state.filter === 'dashboard') renderDashboardPane();
  requestScreenWakeLock();

  const startPromise = IS_STRICT_DEVICE_ONLY
    ? Promise.resolve()
    : fetch(apiUrl('/api/recordings/start'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, title, mimeType: recObj.mimeType, mediaKind: 'video', createdAt: now }),
      }).then(async (res) => {
        if (res.ok) {
          const j = await res.json();
          if (j.recording) { recObj.filename = j.recording.filename; recObj.audioUrl = apiUrl(j.recording.audioUrl); }
        }
      }).catch(() => {});
  qr.uploadQueue = startPromise;

  mr.ondataavailable = (ev) => {
    if (!ev.data || ev.data.size === 0) return;
    qr.localChunks.push(ev.data);
    const dur = Math.max(0.5, (Date.now() - qr.startTs) / 1000);
    recObj.durationSec = dur;
    recObj.sizeBytes += ev.data.size;
    if (IS_STRICT_DEVICE_ONLY) return;
    const chunkBlob = ev.data;
    qr.uploadQueue = qr.uploadQueue.then(async () => {
      try {
        await fetch(apiUrl(`/api/recordings/${id}/chunk?duration=${dur.toFixed(1)}`), {
          method: 'POST',
          headers: { 'Content-Type': qr.mimeType || 'application/octet-stream' },
          body: chunkBlob,
        });
      } catch (_) {}
    });
  };

  mr.onstop = async () => {
    const totalDur = Math.max(1, (Date.now() - qr.startTs) / 1000);
    await qr.uploadQueue;
    if (!IS_STRICT_DEVICE_ONLY) {
      try {
        const res = await fetch(apiUrl(`/api/recordings/${id}/stop`), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ durationSec: totalDur }),
        });
        if (res.ok) {
          const j = await res.json();
          if (j.recording) Object.assign(recObj, j.recording, { audioUrl: apiUrl(j.recording.audioUrl), mediaKind: 'video' });
        }
      } catch (_) {}
    }
    if (qr.localChunks.length > 0 && !recObj.audioUrl) {
      const fullBlob = new Blob(qr.localChunks, { type: qr.mimeType });
      recObj.localUrl = URL.createObjectURL(fullBlob);
      recObj.sizeBytes = fullBlob.size;
      recObj.status = 'ready';
      recObj.durationSec = Math.max(recObj.durationSec, totalDur);
      await saveLocalMediaRecording({ ...recObj, localUrl: '' }, fullBlob);
    }
    recObj.status = 'ready';
    recObj.durationSec = Math.max(recObj.durationSec, totalDur);
    stream.getTracks().forEach((t) => t.stop());
    if (pipVid) pipVid.srcObject = null;
    pip?.classList.add('hidden');
    $('blackbox-stealth-overlay')?.classList.add('hidden');
    releaseScreenWakeLock();
    clearInterval(qr.timerId);
    qr.active = false;
    qr.mediaKind = 'audio';
    qr.mediaRecorder = null;
    qr.stream = null;
    updateQuickRecUI();
    renderDrawer();
    renderHomeRecordings();
    if (state.filter === 'dashboard') renderDashboardPane();
    showToast('BLACK BOX 영상 녹화를 파일로 저장했습니다.');
  };

  mr.start(2500);
  qr.timerId = setInterval(() => updateQuickRecUI(), 500);
  showToast('BLACK BOX 영상 녹화를 바로 시작했습니다. 중지를 누를 때 저장됩니다.', 2400);
}

async function startHostVideoRecording() {
  if (IS_STRICT_DEVICE_ONLY) return false;
  const id = `vid_${Date.now()}`;
  const title = `BLACK BOX 영상 ${fmtNowTitle().replace('음성 녹음 ', '')}`;
  const now = Date.now();
  try {
    const res = await fetch(apiUrl('/api/recordings/host-video-start'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, title, createdAt: now }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    if (!data.ok || !data.recording) return false;
    const recObj = { ...data.recording, mediaKind: 'video', audioUrl: apiUrl(data.recording.audioUrl) };
    const qr = state.quickRec;
    qr.active = true;
    qr.mode = 'host';
    qr.mediaKind = 'video';
    qr.id = recObj.id;
    qr.title = recObj.title;
    qr.startTs = now;
    qr.timerId = setInterval(() => updateQuickRecUI(), 500);
    state.recordings.unshift(recObj);
    updateQuickRecUI();
    renderDrawer();
    renderHomeRecordings();
    if (state.filter === 'dashboard') renderDashboardPane();
    showToast('연결된 맥 카메라로 BLACK BOX 영상 녹화를 시작했습니다. 중지를 누를 때 저장됩니다.', 2600);
    return true;
  } catch (_) {
    return false;
  }
}

function langDisplayName(code) {
  if (code === 'ko') return '한국어';
  if (code === 'vi') return '베트남어';
  if (code === 'en') return '영어';
  return '자동 감지';
}

async function startQuickRecording() {
  if (state.quickRec.active) return;

  // NEVER open photo library / video camera / file picker on clicking Record!
  // 1) If browser microphone is unavailable (e.g. Antigravity preview pane or HTTP LAN),
  //    immediately start Mac host microphone recording with ZERO prompts.
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
    const started = await startHostMicRecording();
    if (!started) {
      showToast('첨부 문서 보기 창은 마이크가 잠겨 있습니다. 채팅의 http://localhost:18890 링크로 열면 누르는 즉시 녹음됩니다.', 4500);
    }
    return;
  }

  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (err) {
    const started = await startHostMicRecording();
    if (started) return;
    showToast('마이크 권한을 허용하거나 http://localhost:18890 으로 열어 주세요.', 4000);
    return;
  }

  const mimeType = pickSupportedAudioMime();
  const id = `rec_${Date.now()}`;
  const title = fmtNowTitle();
  const now = Date.now();
  const recObj = {
    id,
    title,
    filename: `${id}.${mimeType.includes('mp4') ? 'm4a' : 'webm'}`,
    audioUrl: '',
    mimeType: mimeType || 'audio/webm',
    createdAt: now,
    durationSec: 0,
    sizeBytes: 0,
    status: 'recording',
    transcript: '',
    segments: [],
    language: '',
    noteId: null,
  };

  const mr = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
  const qr = state.quickRec;
  qr.active = true;
  qr.mode = 'browser';
  qr.id = id;
  qr.title = title;
  qr.mimeType = mr.mimeType || recObj.mimeType;
  qr.startTs = now;
  qr.stream = stream;
  qr.mediaRecorder = mr;
  qr.localChunks = [];
  qr.uploadQueue = Promise.resolve();

  // Flip button UI immediately without waiting on server round-trip
  state.recordings.unshift(recObj);
  updateQuickRecUI();
  renderDrawer();
  renderHomeRecordings();
  requestScreenWakeLock();

  // Notify server asynchronously before first chunk uploads
  const startPromise = IS_STRICT_DEVICE_ONLY
    ? Promise.resolve()
    : fetch(apiUrl('/api/recordings/start'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, title, mimeType: recObj.mimeType, createdAt: now }),
      }).then(async (res) => {
        if (res.ok) {
          const j = await res.json();
          if (j.recording) {
            recObj.filename = j.recording.filename;
            recObj.audioUrl = apiUrl(j.recording.audioUrl);
          }
        }
      }).catch(() => { /* continue locally */ });
  qr.uploadQueue = startPromise;

  mr.ondataavailable = (ev) => {
    if (!ev.data || ev.data.size === 0) return;
    qr.localChunks.push(ev.data);
    const dur = Math.max(0.5, (Date.now() - qr.startTs) / 1000);
    recObj.durationSec = dur;
    recObj.sizeBytes += ev.data.size;
    if (IS_STRICT_DEVICE_ONLY) return;
    const chunkBlob = ev.data;
    qr.uploadQueue = qr.uploadQueue.then(async () => {
      try {
        await fetch(apiUrl(`/api/recordings/${id}/chunk?duration=${dur.toFixed(1)}`), {
          method: 'POST',
          headers: { 'Content-Type': qr.mimeType || 'application/octet-stream' },
          body: chunkBlob,
        });
      } catch (_) { /* keep local copy */ }
    });
  };

  mr.onstop = async () => {
    const totalDur = Math.max(1, (Date.now() - qr.startTs) / 1000);
    await qr.uploadQueue;
    if (!IS_STRICT_DEVICE_ONLY) {
      try {
        const res = await fetch(apiUrl(`/api/recordings/${id}/stop`), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ durationSec: totalDur }),
        });
        if (res.ok) {
          const j = await res.json();
          if (j.recording) {
            Object.assign(recObj, j.recording, { audioUrl: apiUrl(j.recording.audioUrl) });
          }
        }
      } catch (_) { /* local fallback */ }
    }

    if (qr.localChunks.length > 0 && !recObj.audioUrl) {
      const fullBlob = new Blob(qr.localChunks, { type: qr.mimeType || 'audio/webm' });
      recObj.localUrl = URL.createObjectURL(fullBlob);
      recObj.sizeBytes = fullBlob.size;
      recObj.status = 'ready';
      recObj.durationSec = Math.max(recObj.durationSec, totalDur);
      await saveLocalMediaRecording({ ...recObj, localUrl: '' }, fullBlob);
    }
    recObj.status = 'ready';
    recObj.durationSec = Math.max(recObj.durationSec, totalDur);
    stream.getTracks().forEach((t) => t.stop());
    releaseScreenWakeLock();
    clearInterval(qr.timerId);
    qr.active = false;
    qr.mediaRecorder = null;
    qr.stream = null;
    updateQuickRecUI();
    renderDrawer();
    renderHomeRecordings();
    showToast('녹음을 저장했습니다. 옆의 ‘녹취록 만들기’로 글자로 바꿀 수 있습니다.');
  };

  mr.start(3000); // Save chunk to disk every 3 seconds!
  qr.timerId = setInterval(() => {
    updateQuickRecUI();
  }, 500);
  showToast('녹음을 바로 시작했습니다. 다시 눌러 중지하세요.', 1800);
}

async function startHostMicRecording() {
  if (IS_STRICT_DEVICE_ONLY) return false;
  const id = `rec_${Date.now()}`;
  const title = `맥 마이크 ${fmtNowTitle().replace('음성 녹음 ', '')}`;
  const now = Date.now();
  try {
    const res = await fetch(apiUrl('/api/recordings/host-start'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, title, createdAt: now }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    if (!data.ok || !data.recording) return false;
    const recObj = { ...data.recording, audioUrl: apiUrl(data.recording.audioUrl) };
    const qr = state.quickRec;
    qr.active = true;
    qr.mode = 'host';
    qr.id = recObj.id;
    qr.title = recObj.title;
    qr.startTs = now;
    qr.timerId = setInterval(() => updateQuickRecUI(), 500);
    state.recordings.unshift(recObj);
    updateQuickRecUI();
    renderDrawer();
    renderHomeRecordings();
    showToast('연결된 맥 마이크로 바로 녹음을 시작했습니다. 다시 눌러 중지하세요.', 2400);
    return true;
  } catch (_) {
    return false;
  }
}

async function stopQuickRecording() {
  const qr = state.quickRec;
  if (!qr.active) return;

  if (qr.mode === 'host') {
    const recId = qr.id;
    clearInterval(qr.timerId);
    qr.active = false;
    qr.mediaKind = 'audio';
    qr.id = null;
    $('blackbox-stealth-overlay')?.classList.add('hidden');
    updateQuickRecUI();
    try {
      const res = await fetch(apiUrl('/api/recordings/host-stop'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: recId }),
      });
      if (res.ok) {
        const data = await res.json();
        const idx = state.recordings.findIndex((r) => r.id === recId);
        if (idx >= 0 && data.recording) {
          state.recordings[idx] = { ...data.recording, audioUrl: apiUrl(data.recording.audioUrl) };
        }
      }
    } catch (_) { /* ignore */ }
    renderDrawer();
    renderHomeRecordings();
    if (state.filter === 'dashboard') renderDashboardPane();
    showToast('BLACK BOX 파일을 저장했습니다. 열어서 재생하거나 녹취록을 만들 수 있습니다.');
    return;
  }

  if (!qr.mediaRecorder) return;
  try {
    if (qr.mediaRecorder.state !== 'inactive') {
      qr.mediaRecorder.stop();
    }
  } catch (_) {
    qr.active = false;
    updateQuickRecUI();
  }
}

async function uploadAudioFile(file) {
  showToast('음성 파일을 불러오는 중...', 2500);
  if (IS_CLEAN_STANDALONE && !IS_LOCAL_APK_SERVER) {
    const id = `rec_${Date.now()}`;
    const isVid = (file.type || '').startsWith('video/');
    const recObj = {
      id,
      title: file.name || (isVid ? '영상 파일' : '음성 파일'),
      filename: file.name || `${id}.${isVid ? 'mp4' : 'webm'}`,
      audioUrl: '',
      localUrl: URL.createObjectURL(file),
      mimeType: file.type || (isVid ? 'video/mp4' : 'audio/webm'),
      mediaKind: isVid ? 'video' : 'audio',
      createdAt: Date.now(),
      durationSec: 0,
      sizeBytes: file.size || 0,
      status: 'ready',
      transcript: '',
      segments: [],
      language: '',
      noteId: null,
    };
    await saveLocalMediaRecording({ ...recObj, localUrl: '' }, file);
    state.recordings.unshift(recObj);
    renderDrawer();
    renderHomeRecordings();
    showToast('기기에 음성·영상 파일을 저장했습니다.');
    return;
  }
  try {
    const res = await fetch(apiUrl('/api/recordings/upload'), {
      method: 'POST',
      headers: {
        'Content-Type': file.type || 'audio/webm',
        'X-File-Name': encodeURIComponent(file.name || '음성 파일'),
      },
      body: file,
    });
    if (!res.ok) throw new Error('upload failed');
    const data = await res.json();
    if (data.ok && data.recording) {
      state.recordings.unshift({ ...data.recording, audioUrl: apiUrl(data.recording.audioUrl) });
      renderDrawer();
      renderHomeRecordings();
      showToast('음성 파일을 목록에 추가했습니다.');
    }
  } catch (_) {
    showToast('서버에 연결할 수 없어 음성 파일을 올리지 못했습니다.');
  }
}

async function transcribeRecording(rec) {
  if (!rec || state.quickRec.transcribingIds.has(rec.id)) return;
  if (IS_STRICT_DEVICE_ONLY) {
    showToast('개인 수첩 보호 모드에서는 녹음을 외부로 보내지 않습니다. 메모 화면의 마이크 아이콘으로 말하며 바로 받아적어 보세요.', 4000);
    return;
  }
  const selLang = state.data?.prefs?.transcribeLang || state.transcribeLang || 'auto';
  state.quickRec.transcribingIds.add(rec.id);
  rec.status = 'transcribing';
  renderHomeRecordings();
  if (state.activeRecordingId === rec.id) renderRecordingDetail();
  showToast(`전체 음성을 ${langDisplayName(selLang)} 녹취록으로 바꾸는 중입니다...`, 5000);

  try {
    const res = await fetch(
      apiUrl(`/api/recordings/${rec.id}/transcribe?lang=${encodeURIComponent(selLang)}`),
      { method: 'POST' }
    );
    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || '녹취록 변환에 실패했습니다.');
    }
    rec.transcript = data.text || '';
    rec.segments = data.segments || [];
    rec.language = data.language || selLang;
    rec.status = 'done';
    showToast(`${langDisplayName(rec.language)} 녹취록 변환이 완료되었습니다.`, 3000);
  } catch (err) {
    rec.status = 'error';
    showToast(`변환 오류: ${err.message || '서버 상태를 확인해 주세요.'}`, 4000);
  } finally {
    state.quickRec.transcribingIds.delete(rec.id);
    renderHome();
    if (state.activeRecordingId === rec.id) renderRecordingDetail();
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function pruneAutoTranscriptNotes(data) {
  if (!data || !Array.isArray(data.notes)) return false;
  const before = data.notes.length;
  data.notes = data.notes.filter((n) => {
    const isAutoTranscript = typeof n.title === 'string' && n.title.trim().startsWith('[녹취록]');
    if (!isAutoTranscript) return true;
    const hasStrokes = (n.pages || []).some((pg) => Array.isArray(pg.strokes) && pg.strokes.length > 0);
    return hasStrokes;
  });
  if (data.notes.length !== before) {
    if (data.prefs?.openNoteId && !data.notes.some((n) => n.id === data.prefs.openNoteId)) {
      data.prefs.openNoteId = null;
    }
    return true;
  }
  return false;
}

async function deleteRecording(rec) {
  askConfirm('녹음 삭제', `'${rec.title}' 녹음 파일을 삭제할까요?`, '삭제', async () => {
    try {
      if (state.serverReachable && !IS_STRICT_DEVICE_ONLY) {
        await fetch(apiUrl(`/api/recordings/${rec.id}`), { method: 'DELETE' });
      }
    } catch (_) { /* ignore */ }
    await deleteLocalMediaRecording(rec.id);
    state.recordings = state.recordings.filter((x) => x.id !== rec.id);
    if (state.activeRecordingId === rec.id) {
      closeRecordingDetail();
    } else {
      renderDrawer();
      renderHomeRecordings();
    }
    showToast('녹음 파일을 삭제했습니다.');
  });
}

// ==================== V18: I18N, SCHEDULE, VJ FLIGHTS, TO-DO, NOTEBOOKLM & PWA ====================
function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function applyCurrentLanguage() {
  const pref = state.data?.prefs?.lang || 'auto';
  state.lang = resolveEffectiveLang(pref);
  for (const id of ['lang-select', 'settings-lang-select']) {
    const sel = $(id);
    if (sel && sel.value !== pref) sel.value = pref;
  }
  // Auto-align speech dictation language with app/device language unless user manually picked one (#138)
  let explicitUrlLang = false;
  try {
    const ql = new URLSearchParams(location.search).get('lang');
    explicitUrlLang = ql === 'vi' || ql === 'en' || ql === 'ko';
  } catch (_) {}
  if (state.data?.prefs && (!state.data.prefs.speechLangUserChosen || explicitUrlLang)) {
    const targetSpeech = defaultSpeechCodeForLang(state.lang);
    if (!Array.isArray(state.data.prefs.speechLangs)) {
      state.data.prefs.speechLangs = DEFAULT_SPEECH_LANGS.map((x) => ({ ...x }));
    }
    if (!state.data.prefs.speechLangs.some((x) => x.code === targetSpeech)) {
      const catHit = SPEECH_LANG_CATALOG.find((x) => x.code === targetSpeech);
      if (catHit) state.data.prefs.speechLangs.unshift({ ...catHit });
    }
    if (state.data.prefs.activeSpeechLang !== targetSpeech) {
      state.data.prefs.activeSpeechLang = targetSpeech;
    }
  }
  applyDomTranslations(state.lang);
  document.querySelectorAll('#pages-track .page-text-editor').forEach((ed, i) => {
    ed.dataset.placeholder = i === 0
      ? trKo(
          state.lang,
          '여기를 눌러 키보드로 글자를 입력하거나, 하단 펜을 선택해 자유롭게 필기하세요.',
          'Chạm để gõ chữ hoặc chọn bút phía dưới để viết tay tự do.',
          'Tap here to type, or pick a pen below to handwrite freely.'
        )
      : trKo(state.lang, '이어서 입력하거나 필기하세요.', 'Tiếp tục gõ hoặc viết tay.', 'Continue typing or writing.');
  });
  if (typeof syncSpeechLangSelects === 'function') syncSpeechLangSelects();
  if (typeof applyCleanPrivacyIsolationUI === 'function') applyCleanPrivacyIsolationUI();
  if (typeof updateIosCoachLanguage === 'function') updateIosCoachLanguage();
  if (typeof updatePcCoachLanguage === 'function') updatePcCoachLanguage();
}

function activeSchedules() {
  if (!state.data) return [];
  if (!Array.isArray(state.data.schedules)) state.data.schedules = [];
  return state.data.schedules.filter((s) => s && !s.deleted);
}

function activeTodos() {
  if (!state.data) return [];
  if (!Array.isArray(state.data.todos)) state.data.todos = [];
  return state.data.todos.filter((t) => t && !t.deleted);
}

function fetchMcpBundleMeta() {
  if (IS_CLEAN_STANDALONE || !state.serverReachable) return;
  fetch(apiUrl('/api/mcp/bundle')).then((r) => r.ok ? r.json() : null).then((data) => {
    if (data && data.ok && data.gdoc) {
      state.gdocMeta = data.gdoc;
      if (state.data?.prefs && data.gdoc.url && !state.data.prefs.notebookDocUrl) {
        state.data.prefs.notebookDocUrl = data.gdoc.url;
      }
    }
  }).catch(() => {});
}

function openNoteCategoryModal(noteId, fromList = false) {
  const note = (state.data?.notes || []).find((n) => n.id === noteId);
  if (!note) return;
  state.categoryTargetNoteId = note.id;
  const box = $('move-folder-list');
  if (!box) return;
  box.innerHTML = '';
  for (const f of (state.data.folders || [])) {
    const isCur = note.folderId === f.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `option-row${isCur ? ' active' : ''}`;
    btn.innerHTML = `<span class="folder-dot" style="background:${f.color}"></span><span style="flex:1;text-align:left;"></span>${isCur ? '<span class="muted-small" style="color:#1d4ed8;font-weight:800;">✓ 현재</span>' : ''}`;
    btn.querySelectorAll('span')[1].textContent = f.name;
    btn.addEventListener('click', () => {
      note.folderId = f.id;
      note.updatedAt = Date.now();
      markDirty(true, { fullSync: true });
      closeModal('move-folder-modal');
      renderMoreCategoryChips();
      if (!$('editor-view')?.classList.contains('active')) renderHome();
      showToast(`'${f.name}' 범주로 지정했습니다.`);
    });
    box.appendChild(btn);
  }
  const openBtn = $('move-folder-open-note-btn');
  if (openBtn) openBtn.classList.toggle('hidden', !fromList);
  openModal('move-folder-modal');
}

function renderMoreCategoryChips() {
  const wrap = $('more-category-chips');
  const note = activeNote();
  if (!wrap || !note) return;
  wrap.innerHTML = '';
  for (const f of (state.data.folders || [])) {
    const b = document.createElement('button');
    b.type = 'button';
    const isCur = note.folderId === f.id;
    b.className = `more-cat-chip${isCur ? ' active' : ''}`;
    b.innerHTML = `<span class="folder-dot" style="background:${f.color};width:7px;height:7px;"></span><span></span>`;
    b.querySelector('span:last-child').textContent = f.name;
    b.addEventListener('click', () => {
      note.folderId = f.id;
      note.updatedAt = Date.now();
      markDirty(true, { fullSync: true });
      renderMoreCategoryChips();
      showToast(`'${f.name}' 범주로 바꿨습니다.`);
    });
    wrap.appendChild(b);
  }
  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'more-cat-chip add';
  addBtn.textContent = '+ 새 범주';
  addBtn.addEventListener('click', () => {
    state.pendingAssignFolderToNoteId = note.id;
    closePopovers();
    $('folder-name-input').value = '';
    openModal('folder-modal');
    setTimeout(() => $('folder-name-input')?.focus(), 40);
  });
  wrap.appendChild(addBtn);
}

// #102: Unified helper — quick tasks added from HOME or TASK register directly on schedule calendar AND To-Do list!
function addQuickScheduleTask(text, dueDateStr = '', alarmTime = '') {
  const clean = String(text || '').trim();
  if (!clean) return;
  const date = dueDateStr || getTodayStr();
  if (!Array.isArray(state.data.schedules)) state.data.schedules = [];
  state.data.schedules.unshift({
    id: uid('sch'),
    date,
    kind: 'event',
    title: clean,
    startTime: alarmTime || '',
    endTime: '',
    alarmTime: alarmTime || '',
    alarmEnabled: !!alarmTime,
    memo: '',
    done: false,
    updatedAt: Date.now(),
  });
  markDirty(true, { fullSync: true });
  renderDrawer();
  if (state.filter === 'dashboard') renderDashboardPane();
  else if (state.filter === 'todo') renderTodoPane();
  else if (state.filter === 'schedule') renderSchedulePane();
  showToast(`일정 · 할 일에 추가했습니다: ${clean.slice(0, 24)}`);
}

function syncHeaderCollectionCount() {
  const el = $('current-collection-count');
  if (!el) return;
  if (state.filter === 'dashboard') {
    const schCnt = activeSchedules().length;
    const openSch = activeSchedules().filter((s) => s.kind !== 'off' && !s.done).length;
    const openManual = activeTodos().filter((t) => !t.done).length;
    const openNote = collectNoteCheckTodos(state.data.notes).filter((t) => !t.done).length;
    const noteCnt = (state.data.notes || []).filter((n) => n && !n.trashed).length;
    el.textContent = tStr(state.lang, 'dash_summary_fmt', '일정 {s} · 할 일 {t} · 노트 {n}')
      .replace('{s}', schCnt)
      .replace('{t}', openSch + openManual + openNote)
      .replace('{n}', noteCnt);
  } else if (state.filter === 'schedule') {
    const totalSch = activeSchedules().length;
    el.textContent = `${totalSch}${tStr(state.lang, 'count_items', '건')}`;
  } else if (state.filter === 'todo') {
    const openSch = activeSchedules().filter((s) => s.kind !== 'off' && !s.done).length;
    const openManual = activeTodos().filter((t) => !t.done).length;
    const openNote = collectNoteCheckTodos(state.data.notes).filter((t) => !t.done).length;
    el.textContent = `${openSch + openManual + openNote}${tStr(state.lang, 'count_items', '건')}`;
  }
}

function renderDashboardPane() {
  syncHeaderCollectionCount();
  updateBottomNavUI();
  const todayStr = getTodayStr();
  const now = new Date();
  const wLong = tStr(state.lang, 'weekdays_long', ['일', '월', '화', '수', '목', '금', '토']);
  const dateLbl = $('brief-date-label');
  if (dateLbl) {
    const wArr = state.lang === 'vi' ? tStr(state.lang, 'weekdays', wLong) : wLong;
    dateLbl.textContent = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} (${wArr[now.getDay()]})`;
  }

  const brief = buildTodayBriefing(state.data, state.lang, todayStr);
  _lastBriefingTtsText = brief.ttsText;

  // V32 Serif date header + mascot/briefing toggles + layout switch + account pill
  const monthsEn = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const wEnShort = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const ymEl = $('brief-year-month');
  if (ymEl) ymEl.textContent = `${monthsEn[now.getMonth()]}.${now.getFullYear()}`;
  if (dateLbl) dateLbl.textContent = `${now.getDate()}.${wEnShort[now.getDay()]}`;
  const showMascot = state.data?.prefs?.showMascot !== false;
  const showBrief = state.data?.prefs?.showBriefing !== false;
  $('todo-mascot-wrap')?.classList.toggle('hidden', !showMascot);
  $('brief-box-wrap')?.classList.toggle('hidden', !showBrief);
  const compactBrief = $('brief-compact-text');
  if (compactBrief) {
    const firstMom = (brief.momParagraph || '').trim();
    const fxShort = brief.fxBrief?.usdKrw ? `USD ${Math.round(brief.fxBrief.usdKrw).toLocaleString('ko-KR')}` : '';
    compactBrief.textContent = [firstMom.slice(0, 32), fxShort].filter(Boolean).join(' · ') || trKo(state.lang, '오늘 일정 없음', 'Không có lịch hôm nay', 'Clear schedule');
  }
  const todoLayout = state.data?.prefs?.todoLayout || 'list';
  document.querySelectorAll('#todo-layout-seg [data-todolayout]').forEach((b) => {
    b.classList.toggle('active', b.dataset.todolayout === todoLayout);
  });
  const accUser = state.data?.prefs?.authUser;
  if ($('todo-account-dot')) $('todo-account-dot').classList.toggle('online', !!accUser);
  if ($('todo-account-label')) $('todo-account-label').textContent = accUser ? (accUser.name || accUser.email.split('@')[0]).slice(0, 8) : trKo(state.lang, '로그인', 'Đăng nhập', 'Sign In');
  const sharedBanner = $('brief-shared-banner');
  if (sharedBanner) {
    const inCnt = (state.incomingShares || []).length;
    sharedBanner.classList.toggle('hidden', inCnt === 0);
    if (inCnt > 0) sharedBanner.textContent = trKo(state.lang, `가족·친구에게 받은 공유 항목 ${inCnt}건이 함께 표시됩니다.`, `Đang hiển thị ${inCnt} mục được chia sẻ.`, `${inCnt} shared item(s) synced with you.`);
  }

  const sumEl = $('brief-summary-text');
  if (sumEl) {
    const bulletsHtml = (brief.todoBullets || [])
      .map((b) => `<li class="brief-todo-bullet">${escapeHtml(b)}</li>`)
      .join('');
    const moreHtml = brief.todoMoreText
      ? `<div class="brief-todo-more">${escapeHtml(brief.todoMoreText)}</div>`
      : '';
    sumEl.innerHTML = `
      <p class="brief-para brief-para-mom">${escapeHtml(brief.momParagraph || '')}</p>
      <div class="brief-para brief-para-todos">
        <div class="brief-todo-head">${escapeHtml(brief.todoHeader || '')}</div>
        ${bulletsHtml ? `<ul class="brief-todo-ul">${bulletsHtml}</ul>` : ''}
        ${moreHtml}
      </div>`;
  }
  const fxEl = $('brief-fx-advice');
  if (fxEl) {
    if (brief.fxAdviceText) {
      fxEl.classList.remove('hidden', 'buy_usd', 'buy_usd_vnd', 'sell_usd', 'sell_usd_krw', 'sell_usd_vnd', 'hold_dca');
      fxEl.classList.add(brief.fxBrief?.signal || 'hold_dca');
      const fxTag = trKo(state.lang, '[환율 브리핑]', '[Tỷ giá hôm nay]', '[FX Briefing]');
      fxEl.textContent = `${fxTag} ${brief.fxAdviceText}`;
    } else {
      fxEl.classList.add('hidden');
    }
  }
  const subEl = $('brief-sub-hint');
  if (subEl) subEl.textContent = brief.subHintText;
  const ttsBtn = $('brief-tts-btn');
  if (ttsBtn && !_briefingTtsActive) {
    ttsBtn.textContent = tStr(state.lang, 'brief_listen', '브리핑 듣기');
  }
  const iSchLbl = $('instant-sch-label');
  if (iSchLbl) iSchLbl.textContent = trKo(state.lang, '일정', 'Lịch', 'Sched');
  const iNoteLbl = $('instant-note-label');
  if (iNoteLbl) iNoteLbl.textContent = trKo(state.lang, '메모', 'Ghi chú', 'Note');
  const iVid = $('quick-video-label');
  if (iVid && !state.quickRec?.active) iVid.textContent = trKo(state.lang, '영상', 'Video', 'Video');
  const iRec = $('quick-rec-label');
  if (iRec && !state.quickRec?.active) iRec.textContent = trKo(state.lang, '음성', 'Ghi âm', 'Audio');
  const bSet = $('bnav-settings-btn');
  if (bSet) bSet.textContent = tStr(state.lang, 'bnav_settings', '설정');

  const listEl = $('brief-lines-list');
  if (!listEl) return;
  listEl.className = `brief-lines-list layout-${state.data?.prefs?.todoLayout || 'list'}`;
  listEl.innerHTML = '';

  if (!brief.items.length) {
    const empty = document.createElement('div');
    empty.className = 'brief-empty-line';
    empty.textContent = state.lang === 'en'
      ? 'No items yet today. Tap the mic button or add a line below.'
      : state.lang === 'vi'
        ? 'Chưa có lịch hay việc nào hôm nay. Nhấn micro hoặc thêm ở dưới.'
        : '오늘 등록된 일정과 할 일이 없습니다. 위·아래 마이크 버튼으로 말로 남기거나 한 줄 적어 보세요.';
    listEl.appendChild(empty);
    return;
  }

  const refresh = () => { renderDrawer(); renderDashboardPane(); };
  for (const item of brief.items) {
    const row = document.createElement('div');
    row.className = `brief-line-row${item.type === 'schedule' ? ' is-sch' : ''}${item.done ? ' is-done' : ''}`;

    const tag = document.createElement('span');
    tag.className = `brief-line-tag${item.type === 'schedule' ? ` ${item.kind || 'event'}` : item.done ? ' done' : ' todo'}`;
    tag.textContent = item.timeLabel;
    row.appendChild(tag);

    if (item.type === 'schedule') {
      const ev = item.raw;
      const body = document.createElement('div');
      body.className = 'brief-line-body';
      if (item.checkable !== false && ev.kind !== 'off') {
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'brief-line-cb';
        cb.checked = !!ev.done;
        cb.addEventListener('change', () => {
          ev.done = cb.checked;
          ev.updatedAt = Date.now();
          markDirty(true, { fullSync: true });
          refresh();
        });
        body.appendChild(cb);
      }
      const content = document.createElement('button');
      content.type = 'button';
      content.className = 'brief-line-text-btn';
      const titleSpan = document.createElement('span');
      titleSpan.className = `brief-line-title${ev.done ? ' done' : ''}`;
      titleSpan.textContent = `${item.icon} ${item.title}`;
      content.appendChild(titleSpan);
      if (item.meta) {
        const metaSpan = document.createElement('span');
        metaSpan.className = 'brief-line-meta';
        metaSpan.textContent = item.meta;
        content.appendChild(metaSpan);
      }
      content.addEventListener('click', () => {
        state.schBackTarget = { type: 'filter', filter: 'dashboard' };
        state.selectedDate = ev.date || todayStr;
        const [yy, mm] = state.selectedDate.split('-').map(Number);
        if (yy && mm) { state.calYear = yy; state.calMonth = mm; }
        state.data.prefs.schedulePeriod = 'day';
        state.filter = 'schedule';
        renderHome();
      });
      body.appendChild(content);
      row.appendChild(body);
    } else if (item.type === 'manual-todo') {
      const tObj = item.raw;
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'brief-line-cb';
      cb.checked = !!tObj.done;
      cb.addEventListener('change', () => {
        tObj.done = cb.checked;
        tObj.updatedAt = Date.now();
        markDirty(true, { fullSync: true });
        refresh();
      });
      const txt = document.createElement('span');
      txt.className = `brief-line-title${tObj.done ? ' done' : ''}`;
      txt.textContent = tObj.text || '';
      const body = document.createElement('div');
      body.className = 'brief-line-body';
      body.append(cb, txt);
      row.appendChild(body);
    } else {
      const nItem = item.raw;
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'brief-line-cb';
      cb.checked = !!nItem.done;
      cb.addEventListener('change', () => {
        const note = state.data.notes.find((n) => n.id === nItem.noteId);
        if (note && toggleNoteCheckInHtml(note, nItem.pageIdx, nItem.checkIdx, cb.checked)) {
          markDirty(true, { fullSync: true });
          pushActiveNoteToServer(note, true, false);
          refresh();
        }
      });
      const txt = document.createElement('span');
      txt.className = `brief-line-title${nItem.done ? ' done' : ''}`;
      txt.textContent = nItem.text || '';
      const body = document.createElement('div');
      body.className = 'brief-line-body';
      body.append(cb, txt);
      if (nItem.noteTitle) {
        const srcBtn = document.createElement('button');
        srcBtn.type = 'button';
        srcBtn.className = 'brief-line-src';
        srcBtn.textContent = nItem.noteTitle;
        srcBtn.addEventListener('click', () => openNote(nItem.noteId, false, nItem.pageIdx));
        body.appendChild(srcBtn);
      }
      row.appendChild(body);
    }

    // V34 unified '⋯' popover menu (keeps rows uncluttered + adds immediate Delete)
    const actWrap = document.createElement('div');
    actWrap.className = 'diary-todo-actions';
    const rawItem = item.raw;
    const itemTitle = item.type === 'schedule' ? (item.title || '') : (rawItem?.text || item.text || '');
    const itemDate = item.type === 'schedule' ? (rawItem?.date || todayStr) : (rawItem?.dueDate || todayStr);
    const alarmTm = rawItem?.alarmTime || rawItem?.startTime || '';
    if (rawItem && rawItem.alarmEnabled && alarmTm) {
      const ab = document.createElement('span');
      ab.className = 'diary-alarm-badge';
      ab.textContent = alarmTm;
      actWrap.appendChild(ab);
    }
    if (item.raw && item.raw._isShared) {
      const sBdg = document.createElement('span');
      sBdg.className = 'diary-shared-badge';
      sBdg.textContent = trKo(state.lang, '공유됨', 'Đã chia sẻ', 'Shared');
      actWrap.appendChild(sBdg);
    }
    if (item.type !== 'note-todo' && rawItem) {
      const isShOut = isItemSharedOut(item.type === 'schedule' ? 'schedule' : 'todo', rawItem.id);
      actWrap.appendChild(makeMoreDotsButton(trKo(state.lang, '더보기', 'Thêm tùy chọn', 'More actions'), () => [
        { label: trKo(state.lang, '집중 타이머 시작', 'Bắt đầu Pomodoro', 'Start Pomodoro'), onClick: () => openPomodoroModal(itemTitle) },
        { label: trKo(state.lang, '잠금화면 알람 등록', 'Ghim màn hình khóa', 'Lock Screen Alarm'), onClick: () => openLockScreenPinModal({ id: rawItem.id, title: itemTitle, date: itemDate, alarmTime: alarmTm || '19:00', memo: rawItem.memo || '' }) },
        { label: isShOut ? trKo(state.lang, '공유 관리 (공유됨)', 'Quản lý chia sẻ', 'Manage Share') : trKo(state.lang, '가족·친구 공유', 'Chia sẻ', 'Share'), active: isShOut, onClick: () => openShareItemModal(item.type === 'schedule' ? 'schedule' : 'todo', rawItem.id, itemTitle, rawItem) },
        {
          label: trKo(state.lang, '삭제', 'Xóa', 'Delete'),
          danger: true,
          sepBefore: true,
          onClick: () => {
            if (rawItem._isShared && rawItem._shareCode) {
              leaveIncomingShare({ shareCode: rawItem._shareCode });
              return;
            }
            rawItem.deleted = true;
            rawItem.updatedAt = Date.now();
            markDirty(true, { fullSync: true });
            refresh();
            showToast(trKo(state.lang, '항목을 삭제했습니다.', 'Đã xóa mục.', 'Item deleted.'));
          },
        },
      ]));
    } else if (item.type === 'note-todo' && rawItem) {
      actWrap.appendChild(makeMoreDotsButton(trKo(state.lang, '더보기', 'Thêm tùy chọn', 'More actions'), () => [
        { label: trKo(state.lang, '원본 노트 열기', 'Mở ghi chú gốc', 'Open Source Note'), onClick: () => openNote(rawItem.noteId, false, rawItem.pageIdx) },
        {
          label: trKo(state.lang, '원본 노트에서 삭제', 'Xóa khỏi ghi chú gốc', 'Delete from Note'),
          danger: true,
          sepBefore: true,
          onClick: () => {
            const note = state.data.notes.find((n) => n.id === rawItem.noteId);
            if (note && removeNoteCheckInHtml(note, rawItem.pageIdx, rawItem.checkIdx)) {
              markDirty(true, { fullSync: true });
              pushActiveNoteToServer(note, true, false);
              refresh();
              showToast(trKo(state.lang, '노트 체크 항목을 삭제했습니다.', 'Đã xóa mục kiểm tra.', 'Checklist item deleted.'));
            }
          },
        },
      ]));
    }
    row.appendChild(actWrap);
    listEl.appendChild(row);
  }
  // Only append incoming shared items that are NOT already hydrated into schedules/todos
  const existingHydratedCodes = new Set([
    ...(state.data?.schedules || []).filter((s) => s?._isShared && s._shareCode).map((s) => s._shareCode),
    ...(state.data?.todos || []).filter((t) => t?._isShared && t._shareCode).map((t) => t._shareCode),
  ]);
  for (const sh of (state.incomingShares || [])) {
    if (sh.itemType !== 'todo' && sh.itemType !== 'schedule' && sh.itemType !== 'roster') continue;
    if (existingHydratedCodes.has(sh.shareCode)) continue;
    const row = document.createElement('div');
    row.className = 'brief-line-row is-shared';
    const bdg = document.createElement('span');
    bdg.className = 'diary-shared-badge';
    bdg.textContent = trKo(state.lang, '공유됨', 'Đã chia sẻ', 'Shared');
    const txt = document.createElement('div');
    txt.className = 'brief-line-body';
    const tSpan = document.createElement('span');
    tSpan.className = 'brief-line-title';
    tSpan.textContent = `${sh.title || ''}${sh.ownerName ? ` (${sh.ownerName})` : ''}`;
    txt.appendChild(tSpan);
    const shMore = makeMoreDotsButton(trKo(state.lang, '더보기', 'Thêm tùy chọn', 'More actions'), () => [
      { label: trKo(state.lang, '공유 목록에서 삭제', 'Xóa khỏi danh sách chia sẻ', 'Remove Shared Item'), danger: true, onClick: () => leaveIncomingShare(sh) },
    ]);
    row.append(bdg, txt, shMore);
    listEl.appendChild(row);
  }
}

function bindDashboardEvents() {
  $('brief-tts-btn')?.addEventListener('click', toggleBriefingSpeech);
  $('brief-todo-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('brief-todo-input');
    const tmEl = $('brief-todo-alarm-time');
    const text = (inp?.value || '').trim();
    if (!text) return;
    const alarmTime = (tmEl?.value || '').trim();
    inp.value = '';
    if (tmEl) tmEl.value = '';
    addQuickScheduleTask(text, getTodayStr(), alarmTime);
  });
}

function makeScheduleEventCard(ev, onRefresh) {
  const card = document.createElement('div');
  card.className = `sch-event-card ${ev.kind || 'event'}${ev.done ? ' is-done' : ''}`;
  const badgeText = ev.kind === 'flight' ? 'Duty'
    : ev.kind === 'sby' ? 'Standby'
      : ev.kind === 'off' ? 'OFF'
        : tStr(state.lang, 'badge_event', '일정');
  const timeStr = ev.startTime
    ? (ev.endTime ? `${ev.startTime} → ${ev.endTime}` : ev.startTime)
    : '';
  const routeStr = ev.kind === 'sby' && ev.origin
    ? `위치: ${ev.origin}`
    : (ev.origin || ev.dest) ? `${ev.origin || ''}${ev.dest ? ` → ${ev.dest}` : ''}` : '';
  const metaParts = [timeStr, routeStr, ev.tzNote, ev.duration, ev.memo].filter((v) => v && String(v).trim());
  const dedupMeta = metaParts.filter((v, i) => metaParts.indexOf(v) === i);

  const top = document.createElement('div');
  top.className = 'sch-evt-top';
  if (ev.kind !== 'off') {
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.className = 'brief-line-cb';
    cb.checked = !!ev.done;
    cb.addEventListener('change', () => {
      ev.done = cb.checked;
      ev.updatedAt = Date.now();
      markDirty(true, { fullSync: true });
      onRefresh();
    });
    top.appendChild(cb);
  }
  const tSpan = document.createElement('span');
  tSpan.className = `sch-evt-title${ev.done ? ' done' : ''}`;
  tSpan.style.flex = '1';
  tSpan.textContent = `${ev.title || ''}`;
  const badge = document.createElement('span');
  badge.className = 'sch-evt-badge';
  badge.textContent = badgeText;
  const schMoreBtn = makeMoreDotsButton(trKo(state.lang, '더보기', 'Thêm tùy chọn', 'More actions'), () => {
    const items = [];
    if (ev.noteId && state.data.notes.some((n) => n.id === ev.noteId && !n.trashed)) {
      items.push({ label: tStr(state.lang, 'sch_open_note'), onClick: () => openNote(ev.noteId, false, 0) });
    } else if (ev.kind === 'event' || ev.kind === 'flight') {
      items.push({
        label: tStr(state.lang, 'sch_make_note'),
        onClick: () => {
          const folder = state.data.folders[0];
          const newNote = {
            id: uid('note'),
            title: `${ev.date} ${ev.title}`,
            folderId: folder ? folder.id : 'fld_work',
            favorite: false,
            trashed: false,
            createdAt: Date.now(),
            updatedAt: Date.now(),
            pages: [makePage({ template: 'lined', background: '#ffffff', html: `<div><b>${ev.date} ${ev.title}</b></div><div>${dedupMeta.join(' · ')}</div><div><br></div>` })],
            audios: [],
          };
          state.data.notes.unshift(newNote);
          ev.noteId = newNote.id;
          ev.updatedAt = Date.now();
          markDirty(true, { fullSync: true });
          openNote(newNote.id, false, 0);
        },
      });
    }
    if (ev.recordingId && state.recordings.some((r) => r.id === ev.recordingId)) {
      items.push({ label: tStr(state.lang, 'sch_open_rec'), onClick: () => openRecordingDetail(ev.recordingId) });
    }
    items.push({
      label: trKo(state.lang, '잠금화면 알람 등록', 'Ghim màn hình khóa', 'Lock Screen Alarm'),
      onClick: () => openLockScreenPinModal({ id: ev.id, title: ev.title || '일정', date: ev.date, alarmTime: ev.alarmTime || ev.startTime || '09:00', memo: ev.memo || '' }),
    });
    const isShOut = isItemSharedOut('schedule', ev.id);
    items.push({
      label: isShOut ? trKo(state.lang, '공유 관리 (공유됨)', 'Quản lý chia sẻ', 'Manage Share') : trKo(state.lang, '가족·친구 공유', 'Chia sẻ', 'Share'),
      active: isShOut,
      onClick: () => openShareItemModal('schedule', ev.id, ev.title || '일정', ev),
    });
    items.push({
      label: tStr(state.lang, 'sch_delete'),
      danger: true,
      sepBefore: true,
      onClick: () => {
        if (ev._isShared && ev._shareCode) {
          leaveIncomingShare({ shareCode: ev._shareCode });
          return;
        }
        ev.deleted = true;
        ev.updatedAt = Date.now();
        markDirty(true, { fullSync: true });
        onRefresh();
        showToast(trKo(state.lang, '일정을 삭제했습니다.', 'Đã xóa lịch.', 'Schedule deleted.'));
      },
    });
    return items;
  });
  top.append(tSpan, badge, schMoreBtn);
  card.appendChild(top);

  if (dedupMeta.length) {
    const meta = document.createElement('div');
    meta.className = 'sch-evt-meta';
    meta.textContent = dedupMeta.join(' · ');
    card.appendChild(meta);
  }
  return card;
}

function renderSchedulePane() {
  syncHeaderCollectionCount();
  const y = state.calYear;
  const m = state.calMonth;
  const monthsFullEn = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  if ($('cal-serif-year')) $('cal-serif-year').textContent = String(y);
  if ($('cal-serif-month')) $('cal-serif-month').textContent = monthsFullEn[(m - 1 + 12) % 12];
  $('cal-mascot-wrap')?.classList.toggle('hidden', state.data?.prefs?.showMascot === false);
  const period = ['year', 'month', 'week', 'day'].includes(state.data.prefs?.schedulePeriod)
    ? state.data.prefs.schedulePeriod
    : 'month';
  const mode = state.data.prefs?.scheduleViewMode === 'crewMonth' ? 'crewMonth' : 'integrated';
  const bodyGrid = $('sch-body-grid');
  if (bodyGrid) bodyGrid.className = `sch-body-grid ${period === 'month' && mode === 'crewMonth' ? 'mode-crew' : 'mode-integrated'}`;

  // #109: Show ← 뒤로 button on 일간 view (or whenever a back target is recorded)
  const backBtn = $('sch-back-prev-btn');
  if (backBtn) {
    backBtn.classList.toggle('hidden', period !== 'day' && !state.schBackTarget);
  }

  document.querySelectorAll('#home-schedule-pane [data-skdview], #home-todo-pane [data-skdview]').forEach((b) => {
    const v = b.dataset.skdview;
    const isAct = (v === 'today' && state.filter === 'schedule' && period === 'day' && state.selectedDate === getTodayStr())
      || (v === 'week' && state.filter === 'schedule' && period === 'week')
      || (v === 'month' && state.filter === 'schedule' && (period === 'month' || period === 'year'))
      || (v === 'task' && state.filter === 'todo');
    b.classList.toggle('active', isAct);
  });
  const yrBtn = $('sch-year-toggle-btn');
  if (yrBtn) {
    yrBtn.classList.toggle('active', period === 'year');
    yrBtn.classList.toggle('orange', period === 'year');
  }

  const wds = tStr(state.lang, 'weekdays', ['일', '월', '화', '수', '목', '금', '토']);
  const schedules = activeSchedules();
  const todos = activeTodos();
  const todayStr = getTodayStr();
  const pad = (n) => String(n).padStart(2, '0');
  const byDate = new Map();
  for (const s of schedules) {
    if (!byDate.has(s.date)) byDate.set(s.date, []);
    byDate.get(s.date).push(s);
  }
  const todoCntByDate = new Map();
  for (const t of todos) {
    if (t.dueDate && !t.done) todoCntByDate.set(t.dueDate, (todoCntByDate.get(t.dueDate) || 0) + 1);
  }

  const dowRow = $('sch-dow-row');
  const grid = $('sch-days-grid');
  const monthListWrap = $('sch-month-list-wrap');
  const daySummaryWrap = $('sch-day-summary-wrap');
  dowRow.innerHTML = '';
  grid.innerHTML = '';
  if (monthListWrap) { monthListWrap.innerHTML = ''; monthListWrap.classList.add('hidden'); }
  if (daySummaryWrap) { daySummaryWrap.innerHTML = ''; daySummaryWrap.classList.add('hidden'); }

  if (period === 'year') {
    $('sch-month-label').textContent = `${y}년`;
    dowRow.style.display = 'none';
    grid.className = 'sch-year-grid';
    for (let mo = 1; mo <= 12; mo++) {
      const card = document.createElement('div');
      card.className = 'sch-year-card';
      const monthPrefix = `${y}-${pad(mo)}-`;
      const mCnt = schedules.filter((s) => (s.date || '').startsWith(monthPrefix)).length;
      card.innerHTML = `<div class="sch-year-card-head"><span>${mo}월</span><span class="collection-pill">${mCnt}</span></div><div class="sch-year-mini"></div>`;
      const mini = card.querySelector('.sch-year-mini');
      const firstDow = new Date(y, mo - 1, 1).getDay();
      const daysInMo = new Date(y, mo, 0).getDate();
      for (let b = 0; b < firstDow; b++) mini.appendChild(document.createElement('span'));
      for (let d = 1; d <= daysInMo; d++) {
        const dStr = `${y}-${pad(mo)}-${pad(d)}`;
        const sp = document.createElement('span');
        sp.textContent = d;
        const evs = byDate.get(dStr) || [];
        if (dStr === todayStr) sp.classList.add('is-today');
        if (evs.some((e) => e.kind === 'off')) sp.classList.add('has-off');
        else if (evs.length) sp.classList.add('has-ev');
        mini.appendChild(sp);
      }
      card.addEventListener('click', () => {
        state.calMonth = mo;
        state.data.prefs.schedulePeriod = 'month';
        markDirty(true);
        renderSchedulePane();
      });
      grid.appendChild(card);
    }
    return;
  }

  if (period === 'week') {
    const [sy, sm, sd] = state.selectedDate.split('-').map(Number);
    const selDt = new Date(sy, sm - 1, sd);
    const sunday = new Date(sy, sm - 1, sd - selDt.getDay());
    const sat = new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate() + 6);
    $('sch-month-label').textContent = `${sunday.getMonth() + 1}/${sunday.getDate()} ~ ${sat.getMonth() + 1}/${sat.getDate()}`;
    dowRow.style.display = 'none';
    grid.className = 'sch-week-grid';
    for (let i = 0; i < 7; i++) {
      const cur = new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate() + i);
      const dStr = `${cur.getFullYear()}-${pad(cur.getMonth() + 1)}-${pad(cur.getDate())}`;
      const col = document.createElement('div');
      col.className = `sch-week-col${dStr === state.selectedDate ? ' selected' : ''}`;
      const hd = document.createElement('div');
      hd.className = `sch-week-col-hd${i === 0 ? ' sun' : i === 6 ? ' sat' : ''}`;
      hd.innerHTML = `<span>${wds[i]}</span><span>${cur.getMonth() + 1}/${cur.getDate()}</span>`;
      col.appendChild(hd);
      const dayEvs = (byDate.get(dStr) || []).sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));
      for (const ev of dayEvs) {
        const pill = document.createElement('div');
        pill.className = `sch-pill ${ev.kind || 'event'}`;
        pill.style.whiteSpace = 'normal';
        pill.textContent = ev.kind === 'flight' ? `${ev.flightNo || ev.title} ${ev.startTime || ''}` : `${ev.startTime ? `${ev.startTime} ` : ''}${ev.title || ''}`;
        col.appendChild(pill);
      }
      const tdCnt = todoCntByDate.get(dStr) || 0;
      if (tdCnt) {
        const tp = document.createElement('div');
        tp.className = 'sch-pill todo';
        tp.textContent = `${tdCnt}`;
        col.appendChild(tp);
      }
      col.addEventListener('click', () => {
        state.schBackTarget = { type: 'period', period: 'week', selectedDate: state.selectedDate };
        state.selectedDate = dStr;
        state.data.prefs.schedulePeriod = 'day';
        renderSchedulePane();
      });
      grid.appendChild(col);
    }
    return;
  }

  if (period === 'day') {
    const [sy, sm, sd] = state.selectedDate.split('-').map(Number);
    const selDt = new Date(sy, sm - 1, sd);
    $('sch-month-label').textContent = `${sm}월 ${sd}일 (${wds[selDt.getDay()]})`;
    dowRow.style.display = 'none';
    const dayEvs = (byDate.get(state.selectedDate) || []).sort((a, b) => (a.startTime || '99:99').localeCompare(b.startTime || '99:99'));
    const refresh = () => { renderDrawer(); renderSchedulePane(); };

    if (daySummaryWrap) {
      daySummaryWrap.classList.remove('hidden');
      const head = document.createElement('div');
      head.className = 'sch-month-list-head';
      head.innerHTML = `<strong>${sm}월 ${sd}일 (${wds[selDt.getDay()]}) 일정 · 할 일</strong><span class="collection-pill">${dayEvs.length}건</span>`;
      daySummaryWrap.appendChild(head);
      if (!dayEvs.length) {
        const empty = document.createElement('div');
        empty.className = 'muted-small';
        empty.textContent = '이 날짜에 등록된 일정이나 근무가 없습니다.';
        daySummaryWrap.appendChild(empty);
      } else {
        dayEvs.forEach((ev) => daySummaryWrap.appendChild(makeScheduleEventCard(ev, refresh)));
      }
    }

    grid.className = 'sch-day-timeline';
    const allDay = dayEvs.filter((e) => !e.startTime);
    if (allDay.length) {
      const r = document.createElement('div');
      r.className = 'sch-day-hour-row';
      r.innerHTML = '<div class="sch-day-hour-lbl">종일</div><div class="sch-day-hour-slot"></div>';
      const slot = r.querySelector('.sch-day-hour-slot');
      allDay.forEach((ev) => {
        const p = document.createElement('div');
        p.className = `sch-pill ${ev.kind || 'event'}`;
        p.textContent = ev.title;
        slot.appendChild(p);
      });
      grid.appendChild(r);
    }
    for (let h = 0; h < 24; h++) {
      const hh = pad(h);
      const r = document.createElement('div');
      r.className = 'sch-day-hour-row';
      r.innerHTML = `<div class="sch-day-hour-lbl">${hh}:00</div><div class="sch-day-hour-slot"></div>`;
      const slot = r.querySelector('.sch-day-hour-slot');
      const matched = dayEvs.filter((e) => e.startTime && e.startTime.startsWith(`${hh}:`));
      for (const ev of matched) {
        const p = document.createElement('div');
        p.className = `sch-pill ${ev.kind || 'event'}`;
        p.textContent = `${ev.startTime}${ev.endTime ? ` → ${ev.endTime}` : ''} · ${ev.title}`;
        slot.appendChild(p);
      }
      r.style.cursor = 'pointer';
      r.addEventListener('click', () => {
        openScheduleModal('event');
        $('sch-form-start').value = `${hh}:00`;
      });
      grid.appendChild(r);
    }
    return;
  }

  // Default: Full 1-month calendar (#109) + clean monthly list below (#110)
  dowRow.style.display = 'grid';
  grid.className = 'sch-days-grid';
  $('sch-month-label').textContent = tStr(state.lang, 'month_fmt', '{y}년 {m}월')
    .replace('{y}', y).replace('{m}', m);

  wds.forEach((lbl, idx) => {
    const el = document.createElement('div');
    el.className = `sch-dow${idx === 0 ? ' sun' : idx === 6 ? ' sat' : ''}`;
    el.textContent = lbl;
    dowRow.appendChild(el);
  });

  const first = new Date(y, m - 1, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(y, m, 0).getDate();
  const numCells = (startDow + daysInMonth <= 35) ? 35 : 42;
  const startDate = new Date(y, m - 1, 1 - startDow);

  for (let i = 0; i < numCells; i++) {
    const cur = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
    const dStr = `${cur.getFullYear()}-${pad(cur.getMonth() + 1)}-${pad(cur.getDate())}`;
    const isOut = cur.getMonth() !== m - 1;
    const dow = cur.getDay();
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = `sch-day-cell${isOut ? ' out' : ''}${dStr === todayStr ? ' today' : ''}${dStr === state.selectedDate ? ' selected' : ''}`;

    const num = document.createElement('div');
    num.className = `sch-day-num${dow === 0 ? ' sun' : dow === 6 ? ' sat' : ''}`;
    num.textContent = cur.getDate();
    cell.appendChild(num);

    const dayEvs = (byDate.get(dStr) || []).sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));
    const maxShow = mode === 'crewMonth' ? 4 : 2;
    for (const ev of dayEvs.slice(0, maxShow)) {
      const pill = document.createElement('div');
      pill.className = `sch-pill ${ev.kind || 'event'}`;
      if (ev.kind === 'flight') {
        pill.textContent = mode === 'crewMonth'
          ? `${ev.flightNo || ev.title}${ev.startTime ? ` ${ev.startTime}` : ''}${ev.origin && ev.dest ? ` ${ev.origin}→${ev.dest}` : ''}`
          : `${ev.flightNo || ev.title}`;
      } else if (ev.kind === 'off') {
        pill.textContent = 'OFF';
      } else if (ev.kind === 'sby') {
        pill.textContent = 'SBY';
      } else {
        pill.textContent = `${ev.startTime ? `${ev.startTime} ` : ''}${ev.title || ''}`;
      }
      cell.appendChild(pill);
    }
    if (dayEvs.length > maxShow) {
      const more = document.createElement('div');
      more.className = 'sch-pill todo';
      more.textContent = `+${dayEvs.length - maxShow}`;
      cell.appendChild(more);
    }
    const tdCnt = todoCntByDate.get(dStr) || 0;
    if (tdCnt > 0 && mode === 'crewMonth') {
      const tp = document.createElement('div');
      tp.className = 'sch-pill todo';
      tp.textContent = `${tdCnt}`;
      cell.appendChild(tp);
    }
    // #109: Tapping any date cell jumps straight to that date's 일간 screen!
    cell.addEventListener('click', () => {
      state.schBackTarget = { type: 'period', period: 'month', year: y, month: m };
      state.selectedDate = dStr;
      state.calYear = cur.getFullYear();
      state.calMonth = cur.getMonth() + 1;
      state.data.prefs.schedulePeriod = 'day';
      renderSchedulePane();
    });
    grid.appendChild(cell);
  }

  // #110: Clean monthly list ONLY below the 1-month calendar (no mascot/SBY/OFF banner!)
  if (monthListWrap) {
    monthListWrap.classList.remove('hidden');
    const prefix = `${y}-${pad(m)}-`;
    const monthEvents = schedules
      .filter((s) => (s.date || '').startsWith(prefix))
      .sort((a, b) => (`${a.date} ${a.startTime || '99:99'}`).localeCompare(`${b.date} ${b.startTime || '99:99'}`));
    const head = document.createElement('div');
    head.className = 'sch-month-list-head';
    head.innerHTML = `<strong>${state.lang === 'vi' ? `Lịch tháng ${m}` : state.lang === 'en' ? `Month ${m} Schedule` : `${m}월 일정 목록`}</strong><span class="collection-pill">${monthEvents.length}${tStr(state.lang, 'count_items', '건')}</span>`;
    monthListWrap.appendChild(head);
    if (!monthEvents.length) {
      const empty = document.createElement('div');
      empty.className = 'muted-small';
      empty.textContent = trKo(state.lang, '이번 달에 등록된 일정이 없습니다.', 'Chưa có lịch nào trong tháng này.', 'No events registered this month.');
      monthListWrap.appendChild(empty);
    } else {
      const list = document.createElement('div');
      list.className = 'sch-month-list';
      for (const ev of monthEvents) {
        const [, em, ed] = ev.date.split('-').map(Number);
        const dt = new Date(y, em - 1, ed);
        const row = document.createElement('div');
        row.className = `sch-month-list-row${ev.done ? ' is-done' : ''}`;
        if (ev.kind !== 'off') {
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.className = 'brief-line-cb';
          cb.checked = !!ev.done;
          cb.addEventListener('change', () => {
            ev.done = cb.checked;
            ev.updatedAt = Date.now();
            markDirty(true, { fullSync: true });
            renderDrawer();
            renderSchedulePane();
          });
          row.appendChild(cb);
        }
        const tag = document.createElement('span');
        tag.className = `brief-line-tag ${ev.kind || 'event'}`;
        tag.textContent = `${em}/${ed}(${wds[dt.getDay()]})`;
        const txtBtn = document.createElement('button');
        txtBtn.type = 'button';
        txtBtn.className = 'sch-month-row-btn';
        const timePart = ev.startTime ? `${ev.startTime}${ev.endTime ? `→${ev.endTime}` : ''} · ` : '';
        txtBtn.innerHTML = `<span class="sch-month-row-title${ev.done ? ' done' : ''}"></span>`;
        txtBtn.querySelector('span').textContent = `${timePart}${ev.title || ''}`;
        txtBtn.addEventListener('click', () => {
          state.schBackTarget = { type: 'period', period: 'month', year: y, month: m };
          state.selectedDate = ev.date;
          state.data.prefs.schedulePeriod = 'day';
          renderSchedulePane();
        });
        row.append(tag, txtBtn);
        list.appendChild(row);
      }
      monthListWrap.appendChild(list);
    }
  }
}

function renderScheduleDayDetail(dayEvents, wds) {
  const [sy, sm, sd] = state.selectedDate.split('-').map(Number);
  const dt = new Date(sy, sm - 1, sd);
  $('sch-detail-title').textContent = tStr(state.lang, 'day_fmt', '{m}월 {d}일 ({w}) 비행 · 일정')
    .replace('{m}', sm).replace('{d}', sd).replace('{w}', wds[dt.getDay()]);

  const evWrap = $('sch-day-events');
  evWrap.innerHTML = '';
  const sorted = [...dayEvents].sort((a, b) => (a.startTime || '99:99').localeCompare(b.startTime || '99:99'));

  if (sorted.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'muted-small';
    empty.style.padding = '8px 2px';
    empty.textContent = tStr(state.lang, 'sch_day_empty');
    evWrap.appendChild(empty);
  } else {
    for (const ev of sorted) {
      const card = document.createElement('div');
      card.className = `sch-event-card ${ev.kind || 'event'}`;
      const badgeText = ev.kind === 'flight' ? tStr(state.lang, 'badge_flight')
        : ev.kind === 'sby' ? tStr(state.lang, 'badge_sby')
          : ev.kind === 'off' ? tStr(state.lang, 'badge_off')
            : tStr(state.lang, 'badge_event');
      const timeStr = ev.startTime
        ? (ev.endTime ? `${ev.startTime} → ${ev.endTime}` : ev.startTime)
        : '';
      const metaParts = [timeStr, ev.tzNote, ev.duration, ev.memo].filter((v) => v && v.trim());
      const dedupMeta = metaParts.filter((v, i) => metaParts.indexOf(v) === i);

      card.innerHTML = `
        <div class="sch-evt-top">
          <span class="sch-evt-title"></span>
          <span class="sch-evt-badge">${badgeText}</span>
        </div>
        ${dedupMeta.length ? `<div class="sch-evt-meta"></div>` : ''}
        <div class="sch-evt-actions"></div>
      `;
      card.querySelector('.sch-evt-title').textContent = `${ev.title || ''}`;
      if (dedupMeta.length) card.querySelector('.sch-evt-meta').textContent = dedupMeta.join(' · ');

      const act = card.querySelector('.sch-evt-actions');
      if (ev.noteId && state.data.notes.some((n) => n.id === ev.noteId && !n.trashed)) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'chip-action-btn';
        b.textContent = tStr(state.lang, 'sch_open_note');
        b.addEventListener('click', () => openNote(ev.noteId, false, 0));
        act.appendChild(b);
      } else if (ev.kind === 'event' || ev.kind === 'flight') {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'chip-action-btn';
        b.textContent = tStr(state.lang, 'sch_make_note');
        b.addEventListener('click', () => {
          const folder = state.data.folders[0];
          const newNote = {
            id: uid('note'),
            title: `${ev.date} ${ev.title}`,
            folderId: folder ? folder.id : 'fld_work',
            favorite: false,
            trashed: false,
            createdAt: Date.now(),
            updatedAt: Date.now(),
            pages: [makePage({ template: 'lined', background: '#ffffff', html: `<div><b>${ev.date} ${ev.title}</b></div><div>${metaParts.join(' · ')}</div><div><br></div>` })],
            audios: [],
          };
          state.data.notes.unshift(newNote);
          ev.noteId = newNote.id;
          ev.updatedAt = Date.now();
          markDirty(true, { fullSync: true });
          openNote(newNote.id, false, 0);
        });
        act.appendChild(b);
      }
      if (ev.recordingId && state.recordings.some((r) => r.id === ev.recordingId)) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'chip-action-btn';
        b.textContent = tStr(state.lang, 'sch_open_rec');
        b.addEventListener('click', () => openRecordingDetail(ev.recordingId));
        act.appendChild(b);
      }
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'chip-action-btn';
      del.textContent = tStr(state.lang, 'sch_delete');
      del.addEventListener('click', () => {
        ev.deleted = true;
        ev.updatedAt = Date.now();
        markDirty(true, { fullSync: true });
        renderDrawer();
        renderSchedulePane();
      });
      act.appendChild(del);

      evWrap.appendChild(card);
    }
  }

  const dayTodos = activeTodos().filter((t) => t.dueDate === state.selectedDate);
  const tdWrap = $('sch-day-todos');
  if (tdWrap) {
    tdWrap.innerHTML = '';
    if (dayTodos.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'muted-small';
      empty.textContent = tStr(state.lang, 'sch_todo_empty');
      tdWrap.appendChild(empty);
    } else {
      dayTodos.forEach((t) => tdWrap.appendChild(makeManualTodoRow(t, () => {
        renderDrawer();
        renderSchedulePane();
      })));
    }
  }
}

function makeManualTodoRow(t, onRefresh) {
  const row = document.createElement('div');
  row.className = 'todo-item-row';
  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.checked = !!t.done;
  cb.addEventListener('change', () => {
    t.done = cb.checked;
    t.updatedAt = Date.now();
    markDirty(true, { fullSync: true });
    onRefresh();
  });
  const body = document.createElement('div');
  body.className = 'todo-item-body';
  const txt = document.createElement('div');
  txt.className = `todo-item-text${t.done ? ' done' : ''}`;
  txt.textContent = t.text;
  body.appendChild(txt);
  if (t.dueDate) {
    const sub = document.createElement('div');
    sub.className = 'todo-item-sub';
    sub.textContent = t.dueDate;
    body.appendChild(sub);
  }
  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'todo-del-btn';
  del.textContent = '✕';
  del.setAttribute('aria-label', '삭제');
  del.addEventListener('click', () => {
    t.deleted = true;
    t.updatedAt = Date.now();
    markDirty(true, { fullSync: true });
    onRefresh();
  });
  row.append(cb, body, del);
  return row;
}

function makeNoteTodoRow(item, onRefresh) {
  const row = document.createElement('div');
  row.className = 'todo-item-row';
  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.checked = !!item.done;
  cb.addEventListener('change', () => {
    const note = state.data.notes.find((n) => n.id === item.noteId);
    if (note && toggleNoteCheckInHtml(note, item.pageIdx, item.checkIdx, cb.checked)) {
      markDirty(true, { fullSync: true });
      pushActiveNoteToServer(note, true, false);
      onRefresh();
    }
  });
  const body = document.createElement('div');
  body.className = 'todo-item-body';
  const txt = document.createElement('div');
  txt.className = `todo-item-text${item.done ? ' done' : ''}`;
  txt.textContent = item.text;
  const sub = document.createElement('div');
  sub.className = 'todo-item-sub';
  const openBtn = document.createElement('button');
  openBtn.type = 'button';
  openBtn.className = 'mini-text-btn';
  openBtn.textContent = item.noteTitle;
  openBtn.addEventListener('click', () => openNote(item.noteId, false, item.pageIdx));
  sub.appendChild(openBtn);
  body.append(txt, sub);
  row.append(cb, body);
  return row;
}

function makeScheduleTodoRow(ev, onRefresh) {
  const row = document.createElement('div');
  row.className = 'todo-item-row';
  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.checked = !!ev.done;
  cb.addEventListener('change', () => {
    ev.done = cb.checked;
    ev.updatedAt = Date.now();
    markDirty(true, { fullSync: true });
    onRefresh();
  });
  const body = document.createElement('div');
  body.className = 'todo-item-body';
  const txt = document.createElement('div');
  txt.className = `todo-item-text${ev.done ? ' done' : ''}`;
  const ico = '';
  txt.textContent = `${ico}${ev.title || ''}`;
  body.appendChild(txt);
  const metaParts = [ev.date, ev.startTime ? `${ev.startTime}${ev.endTime ? `→${ev.endTime}` : ''}` : ''].filter(Boolean);
  if (metaParts.length) {
    const sub = document.createElement('div');
    sub.className = 'todo-item-sub';
    sub.textContent = metaParts.join(' · ');
    body.appendChild(sub);
  }
  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'todo-del-btn';
  del.textContent = '✕';
  del.setAttribute('aria-label', '삭제');
  del.addEventListener('click', () => {
    ev.deleted = true;
    ev.updatedAt = Date.now();
    markDirty(true, { fullSync: true });
    onRefresh();
  });
  row.append(cb, body, del);
  return row;
}

function renderTodoPane() {
  syncHeaderCollectionCount();
  const todayStr = getTodayStr();
  const schTasks = activeSchedules().filter((s) => s.kind !== 'off');
  const linkedIds = new Set(schTasks.map((s) => s.id));
  const manual = activeTodos().filter((t) => !t.scheduleId || !linkedIds.has(t.scheduleId));
  const noteTodos = collectNoteCheckTodos(state.data.notes);

  const todaySch = schTasks.filter((s) => !s.done && s.date <= todayStr);
  const upcomingSch = schTasks.filter((s) => !s.done && s.date > todayStr)
    .sort((a, b) => a.date.localeCompare(b.date));
  const doneSch = schTasks.filter((s) => s.done);

  const todayManual = manual.filter((t) => !t.done && (!t.dueDate || t.dueDate <= todayStr));
  const noteOpen = noteTodos.filter((t) => !t.done);
  const upcomingManual = manual.filter((t) => !t.done && t.dueDate && t.dueDate > todayStr)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const doneManual = manual.filter((t) => t.done);
  const doneNote = noteTodos.filter((t) => t.done);

  const refresh = () => { renderDrawer(); renderTodoPane(); };
  const fillCol = (listId, cntId, rows) => {
    const el = $(listId);
    $(cntId).textContent = String(rows.length);
    el.innerHTML = '';
    if (!rows.length) {
      const empty = document.createElement('div');
      empty.className = 'muted-small';
      empty.textContent = tStr(state.lang, 'todo_empty_col');
      el.appendChild(empty);
      return;
    }
    rows.forEach((r) => el.appendChild(r));
  };

  fillCol('todo-list-today', 'todo-cnt-today', [
    ...todaySch.map((s) => makeScheduleTodoRow(s, refresh)),
    ...todayManual.map((t) => makeManualTodoRow(t, refresh)),
  ]);
  fillCol('todo-list-notes', 'todo-cnt-notes', noteOpen.map((t) => makeNoteTodoRow(t, refresh)));
  fillCol('todo-list-upcoming', 'todo-cnt-upcoming', [
    ...upcomingSch.map((s) => makeScheduleTodoRow(s, refresh)),
    ...upcomingManual.map((t) => makeManualTodoRow(t, refresh)),
  ]);
  fillCol('todo-list-done', 'todo-cnt-done', [
    ...doneSch.map((s) => makeScheduleTodoRow(s, refresh)),
    ...doneManual.map((t) => makeManualTodoRow(t, refresh)),
    ...doneNote.map((t) => makeNoteTodoRow(t, refresh)),
  ]);
}

function setRowEnabled(rowWrapId, labelId, enabled) {
  const wrap = $(rowWrapId);
  const lbl = $(labelId);
  if (wrap) {
    wrap.classList.toggle('is-disabled-row', !enabled);
    wrap.querySelectorAll('input, select, button, textarea').forEach((el) => {
      el.disabled = !enabled;
    });
  }
  if (lbl) lbl.classList.toggle('is-disabled-row', !enabled);
}

// #104 & #105: 2 top tabs (일정 / 근무) + single unified Duty form with per-kind enable/disable rules
function setScheduleModalMode(tab, dutyKind = null) {
  const nextTab = (tab === 'duty') ? 'duty' : 'schedule';
  state.schModalTab = nextTab;
  if (dutyKind) state.schModalKind = dutyKind;
  else if (nextTab === 'schedule') state.schModalKind = 'event';
  else if (!['flight', 'sby', 'off'].includes(state.schModalKind)) state.schModalKind = 'flight';

  const isDuty = nextTab === 'duty';
  const dKind = state.schModalKind;

  document.querySelectorAll('#schedule-vj-modal [data-schtab]').forEach((b) => {
    b.classList.toggle('active', b.dataset.schtab === nextTab);
  });
  $('sch-duty-subhead')?.classList.toggle('hidden', !isDuty);
  document.querySelectorAll('#schedule-vj-modal .sch-only-event').forEach((el) => {
    el.classList.toggle('hidden', isDuty);
  });
  document.querySelectorAll('#schedule-vj-modal .sch-only-duty').forEach((el) => {
    el.classList.toggle('hidden', !isDuty);
  });
  document.querySelectorAll('#schedule-vj-modal [data-schkind]').forEach((b) => {
    b.classList.toggle('active', b.dataset.schkind === dKind);
  });

  const startLbl = $('sch-start-label');
  const endLbl = $('sch-end-label');
  const originLbl = $('sch-origin-label');
  const originInp = $('sch-form-origin');
  if (startLbl) startLbl.textContent = isDuty ? '출발 시각' : '시작 시각';
  if (endLbl) endLbl.textContent = isDuty ? '도착 시각' : '종료 시각';

  if (!isDuty) {
    // 일반 일정: 모든 기본 칸 활성
    setRowEnabled('sch-start-wrap', 'sch-start-label', true);
    setRowEnabled('sch-end-wrap', 'sch-end-label', true);
    setRowEnabled('sch-note-wrap', 'sch-note-label', true);
    setRowEnabled('sch-rec-wrap', 'sch-rec-label', true);
    setRowEnabled('sch-memo-wrap', 'sch-memo-label', true);
    $('sch-vj-preview')?.classList.add('hidden');
    return;
  }

  // 근무 탭 단일 Duty 양식 (#105):
  // - Duty (flight): 모두 활성
  // - Standby (sby): 날짜, 출발지(=Standby 위치), 시간만 활성 / 나머지 비활성
  // - OFF (off): 날짜 제외 나머지 모두 비활성
  if (dKind === 'flight') {
    if (originLbl) originLbl.textContent = '출발지';
    if (originInp) originInp.placeholder = '예: ICN (인천)';
    setRowEnabled('sch-flight-field-wrap', 'sch-flight-label', true);
    setRowEnabled('sch-origin-wrap', 'sch-origin-label', true);
    setRowEnabled('sch-dest-wrap', 'sch-dest-label', true);
    setRowEnabled('sch-start-wrap', 'sch-start-label', true);
    setRowEnabled('sch-end-wrap', 'sch-end-label', true);
    setRowEnabled('sch-note-wrap', 'sch-note-label', true);
    setRowEnabled('sch-rec-wrap', 'sch-rec-label', true);
    setRowEnabled('sch-memo-wrap', 'sch-memo-label', true);
  } else if (dKind === 'sby') {
    if (originLbl) originLbl.textContent = 'Standby 위치';
    if (originInp) originInp.placeholder = '예: 공항 · 호텔 · 자택';
    setRowEnabled('sch-flight-field-wrap', 'sch-flight-label', false);
    setRowEnabled('sch-origin-wrap', 'sch-origin-label', true);
    setRowEnabled('sch-dest-wrap', 'sch-dest-label', false);
    setRowEnabled('sch-start-wrap', 'sch-start-label', true);
    setRowEnabled('sch-end-wrap', 'sch-end-label', true);
    setRowEnabled('sch-note-wrap', 'sch-note-label', false);
    setRowEnabled('sch-rec-wrap', 'sch-rec-label', false);
    setRowEnabled('sch-memo-wrap', 'sch-memo-label', false);
    $('sch-vj-preview')?.classList.add('hidden');
  } else {
    if (originLbl) originLbl.textContent = '출발지';
    setRowEnabled('sch-flight-field-wrap', 'sch-flight-label', false);
    setRowEnabled('sch-origin-wrap', 'sch-origin-label', false);
    setRowEnabled('sch-dest-wrap', 'sch-dest-label', false);
    setRowEnabled('sch-start-wrap', 'sch-start-label', false);
    setRowEnabled('sch-end-wrap', 'sch-end-label', false);
    setRowEnabled('sch-note-wrap', 'sch-note-label', false);
    setRowEnabled('sch-rec-wrap', 'sch-rec-label', false);
    setRowEnabled('sch-memo-wrap', 'sch-memo-label', false);
    $('sch-vj-preview')?.classList.add('hidden');
  }
}

function setScheduleModalKind(kind) {
  if (kind === 'event') setScheduleModalMode('schedule', 'event');
  else setScheduleModalMode('duty', ['flight', 'sby', 'off'].includes(kind) ? kind : 'flight');
}

function applyVjFlightLookup(rawCode) {
  const code = normalizeVjCode(rawCode);
  $('sch-form-flight').value = code;
  const info = lookupVjFlight(code, state.data.customFlights);
  const box = $('sch-vj-preview');
  if (info) {
    box.classList.remove('hidden');
    box.textContent = `${code} ${info.originName}(${info.origin}) ${info.dep} → ${info.destName}(${info.dest}) ${info.arr}${info.nextDay ? ' (+1일)' : ''} · ${info.tzNote} · ${info.duration}`;
    if ($('sch-form-origin')) $('sch-form-origin').value = `${info.origin} (${info.originName})`;
    if ($('sch-form-dest')) $('sch-form-dest').value = `${info.dest} (${info.destName})`;
    $('sch-form-start').value = info.dep;
    $('sch-form-end').value = info.arr;
    $('sch-form-memo').value = `${info.originName} → ${info.destName}`;
  } else {
    box.classList.remove('hidden');
    box.textContent = `${code || '편명'}: 내장 시간표에 없습니다. 출발지·도착지·시간을 직접 입력해 저장하시면 다음부터 자동 기억됩니다.`;
  }
}

function openScheduleModal(kind = 'event') {
  state.editingSchId = null;
  $('sch-form-date').value = state.selectedDate || getTodayStr();
  $('sch-form-flight').value = '';
  $('sch-form-title').value = '';
  if ($('sch-form-origin')) $('sch-form-origin').value = '';
  if ($('sch-form-dest')) $('sch-form-dest').value = '';
  $('sch-form-start').value = '';
  $('sch-form-end').value = '';
  $('sch-form-memo').value = '';
  $('sch-vj-preview').classList.add('hidden');

  const noteSel = $('sch-form-note');
  noteSel.innerHTML = '<option value="">연결 안 함</option>';
  for (const n of state.data.notes.filter((x) => !x.trashed)) {
    const opt = document.createElement('option');
    opt.value = n.id;
    opt.textContent = n.title || '제목 없는 노트';
    noteSel.appendChild(opt);
  }
  const recSel = $('sch-form-rec');
  recSel.innerHTML = '<option value="">연결 안 함</option>';
  for (const r of state.recordings || []) {
    const opt = document.createElement('option');
    opt.value = r.id;
    opt.textContent = r.title || '녹음 파일';
    recSel.appendChild(opt);
  }
  populateScheduleCategorySelect();
  const crewChk = $('sch-crew-mode-check');
  if (crewChk) crewChk.checked = state.data.prefs?.scheduleViewMode === 'crewMonth';
  setScheduleModalKind(kind);
  openModal('schedule-vj-modal');
}

function openRosterCaptureModal(returnModalId = null) {
  state.rosterReturnModalId = returnModalId || null;
  $('roster-batch-text').value = '';
  $('roster-parse-preview').textContent = '';
  $('roster-preview-img').classList.add('hidden');
  $('roster-send-inbox-btn').classList.add('hidden');
  $('roster-file-status').textContent = '선택된 이미지 없음';
  state.rosterImageDataUrl = '';
  openModal('roster-capture-modal');
}

function openNotebookLmModal() {
  const md = buildNotebookLmMarkdown(state.data, state.recordings || [], state.lang);
  $('nlm-preview-text').value = md;
  const noteCnt = (state.data.notes || []).filter((n) => n && !n.trashed).length;
  const schCnt = activeSchedules().length;
  const tdCnt = activeTodos().length + collectNoteCheckTodos(state.data.notes).length;
  $('nlm-stats-bar').textContent = state.lang === 'vi'
    ? `Dữ liệu: ${noteCnt} ghi chú · ${(state.recordings || []).length} ghi âm · ${schCnt} lịch · ${tdCnt} việc`
    : state.lang === 'en'
      ? `Included: ${noteCnt} notes · ${(state.recordings || []).length} recordings · ${schCnt} events · ${tdCnt} tasks`
      : `포함된 자료: 노트 ${noteCnt}개 · 녹음 녹취록 ${(state.recordings || []).length}개 · 일정·비행 ${schCnt}건 · 할 일 ${tdCnt}건`;
  const gdocUrl = state.gdocMeta?.url || state.data.prefs?.notebookDocUrl || '';
  const gLink = $('nlm-open-gdoc-link');
  if (gLink) {
    if (gdocUrl) {
      gLink.href = gdocUrl;
      gLink.classList.remove('hidden');
    } else {
      gLink.classList.add('hidden');
    }
  }
  renderSpeechLangManager();
  syncSpeechLangSelects();
  const verEl = $('iu-current-version');
  if (verEl) verEl.textContent = `v${APP_VERSION}`;
  const urlEl = $('iu-custom-url-input');
  if (urlEl) urlEl.value = state.data.prefs?.customUpdateUrl || '';
  const isStandalone = window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const stEl = $('iu-install-status');
  if (stEl) {
    stEl.textContent = isStandalone
      ? trKo(state.lang, '현재 독립 앱으로 실행 중입니다 (오프라인 보관 작동).', 'Đang chạy như ứng dụng riêng (hỗ trợ offline).', 'Running as standalone app (offline cache active).')
      : trKo(state.lang, '아이패드와 갤럭시탭 홈 화면에 독립 앱처럼 설치해 인터넷이 꺼져도 바로 열 수 있습니다.', 'Thêm vào màn hình chính để mở nhanh như app riêng cả khi mất mạng.', 'Add to Home Screen to launch like a standalone app even offline.');
  }
  $('iu-galaxy-install-btn')?.classList.toggle('hidden', !state.deferredInstallPrompt);
  const resEl = $('iu-update-result');
  if (resEl) resEl.textContent = '';
  openModal('notebooklm-modal');
  if (!IS_CLEAN_STANDALONE && state.serverReachable && !gdocUrl) {
    fetch(apiUrl('/api/mcp/bundle')).then((r) => r.ok ? r.json() : null).then((data) => {
      if (data?.ok && data.gdoc?.url) {
        state.gdocMeta = data.gdoc;
        if (state.data?.prefs) state.data.prefs.notebookDocUrl = data.gdoc.url;
        const gl = $('nlm-open-gdoc-link');
        if (gl) {
          gl.href = data.gdoc.url;
          gl.classList.remove('hidden');
        }
      }
    }).catch(() => {});
  }
}

function openInstallUpdateModal() {
  openNotebookLmModal();
  setTimeout(() => {
    $('settings-update-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 60);
}

async function runOneClickAppUpdate() {
  if (state._updatingNow) return;
  state._updatingNow = true;
  const btn = $('spine-update-btn');
  btn?.classList.add('is-updating');
  try { flushEmergencySave(true); } catch (_) {}

  const resEl = $('iu-update-result');
  if (resEl) resEl.textContent = '새 판본을 확인하는 중...';
  try {
    const customBase = (state.data?.prefs?.customUpdateUrl || '').trim().replace(/\/+$/, '');
    const bases = customBase
      ? [customBase]
      : (IS_LOCAL_APK_SERVER || IS_CLEAN_STANDALONE ? [GITHUB_PAGES_BASE, KNOWN_TUNNEL_BASE] : ['.', GITHUB_PAGES_BASE]);
    let res = null;
    let usedBase = bases[0];
    for (const base of bases) {
      try {
        const r = await fetch(`${base}/version.json?t=${Date.now()}`, { cache: 'no-store' });
        if (r.ok) {
          res = r;
          usedBase = base;
          break;
        }
      } catch (_) {}
    }
    if (!res) throw new Error('offline');
    const info = await res.json();
    const hasNewer = info.buildId && info.buildId !== APP_BUILD_ID;
    if (IS_LOCAL_APK_SERVER && window.SunnyAndroidBridge?.triggerHotUpdate) {
      showToast(trKo(
        state.lang,
        `저장된 자료는 그대로 남기고 최신 판본(v${info.version || APP_VERSION})을 적용합니다...`,
        'Giữ nguyên dữ liệu và cập nhật bản mới nhất...',
        'Keeping data and applying latest update...'
      ), 3000);
      window.SunnyAndroidBridge.triggerHotUpdate(usedBase === '.' ? GITHUB_PAGES_BASE : usedBase);
      setTimeout(() => { state._updatingNow = false; btn?.classList.remove('is-updating'); }, 4000);
      return;
    }
    if (resEl) {
      resEl.textContent = hasNewer
        ? `새 버전(v${info.version})을 바로 적용합니다 (저장 자료 유지).`
        : `최신 버전(v${info.version || APP_VERSION}) 화면을 새로 받아 적용합니다.`;
    }
    showToast(trKo(
      state.lang,
      hasNewer
        ? `새 판본(v${info.version})을 바로 적용합니다 (저장 자료 유지)...`
        : `최신 판본(v${info.version || APP_VERSION}) 화면을 새로 받아 적용합니다...`,
      'Đang áp dụng phiên bản mới nhất (giữ nguyên dữ liệu)...',
      'Applying latest version (data preserved)...'
    ), 2200);
    if ('serviceWorker' in navigator) {
      try {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister().catch(() => {})));
      } catch (_) {}
    }
    if ('caches' in window) {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      } catch (_) {}
    }
    setTimeout(() => {
      const u = new URL(location.href);
      u.searchParams.set('u', String(Date.now()));
      location.replace(u.toString());
    }, 450);
  } catch (_) {
    state._updatingNow = false;
    btn?.classList.remove('is-updating');
    if (resEl) resEl.textContent = '인터넷 연결을 확인해 주세요. 저장된 수첩 자료는 안전합니다.';
    showToast(trKo(
      state.lang,
      '인터넷 연결을 확인해 주세요. 저장된 수첩 자료는 안전합니다.',
      'Vui lòng kiểm tra mạng. Dữ liệu đã lưu vẫn an toàn.',
      'Please check internet connection. Saved data is safe.'
    ), 3200);
  }
}

async function checkForAppUpdate(manual = false) {
  if (manual) return runOneClickAppUpdate();
  try {
    const customBase = (state.data.prefs?.customUpdateUrl || '').trim().replace(/\/+$/, '');
    const bases = customBase
      ? [customBase]
      : (IS_LOCAL_APK_SERVER || IS_CLEAN_STANDALONE ? [GITHUB_PAGES_BASE, KNOWN_TUNNEL_BASE] : ['.']);
    let res = null;
    for (const base of bases) {
      try {
        const r = await fetch(`${base}/version.json?t=${Date.now()}`, { cache: 'no-store' });
        if (r.ok) { res = r; break; }
      } catch (_) {}
    }
    if (!res) return;
    const info = await res.json();
    const isNewer = info.buildId && info.buildId !== APP_BUILD_ID;
    if (isNewer) {
      $('spine-upd-dot')?.classList.remove('hidden');
      $('app-update-text').textContent = `새 버전 v${info.version} 업데이트가 준비되었습니다.`;
      $('app-update-banner')?.classList.remove('hidden');
    } else {
      $('spine-upd-dot')?.classList.add('hidden');
    }
  } catch (_) {}
}

function setupPwaAndUpdates() {
  window.addEventListener('beforeinstallprompt', (ev) => {
    ev.preventDefault();
    state.deferredInstallPrompt = ev;
    $('iu-galaxy-install-btn')?.classList.remove('hidden');
  });
  window.addEventListener('languagechange', () => {
    if ((state.data?.prefs?.lang || 'auto') === 'auto') {
      applyCurrentLanguage();
      renderHome();
    }
  });
  if (!IS_CLEAN_STANDALONE && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      if (reg.waiting) {
        state.pendingSwWorker = reg.waiting;
        $('spine-upd-dot')?.classList.remove('hidden');
        $('app-update-banner')?.classList.remove('hidden');
      }
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            state.pendingSwWorker = nw;
            $('spine-upd-dot')?.classList.remove('hidden');
            $('app-update-banner')?.classList.remove('hidden');
          }
        });
      });
    }).catch(() => {});
  }
}

function getSpeechLangs() {
  if (!Array.isArray(state.data?.prefs?.speechLangs) || !state.data.prefs.speechLangs.length) {
    return DEFAULT_SPEECH_LANGS.map((x) => ({ ...x }));
  }
  return state.data.prefs.speechLangs;
}

function syncSpeechLangSelects() {
  const langs = getSpeechLangs();
  const active = state.data?.prefs?.activeSpeechLang || langs[0].code;
  const sel = $('settings-dictate-lang');
  if (sel) {
    sel.innerHTML = '';
    for (const l of langs) {
      const opt = document.createElement('option');
      opt.value = l.code;
      opt.textContent = speechItemLabel(l, state.lang);
      if (l.code === active) opt.selected = true;
      sel.appendChild(opt);
    }
  }
  const tSel = $('settings-transcribe-lang');
  if (tSel) {
    tSel.value = state.data?.prefs?.transcribeLang || 'auto';
  }
}

function renderSpeechLangManager() {
  const langs = getSpeechLangs();
  const active = state.data?.prefs?.activeSpeechLang || langs[0].code;
  const chips = $('speech-lang-chips');
  if (chips) {
    chips.innerHTML = '';
    for (const l of langs) {
      const sp = document.createElement('span');
      const isAct = l.code === active;
      sp.className = `speech-chip${isAct ? ' active' : ''}`;
      sp.style.cursor = 'pointer';
      sp.title = '눌러서 받아쓰기 언어로 선택';
      const lbl = document.createElement('span');
      lbl.textContent = `${isAct ? '✓ ' : ''}${speechItemLabel(l, state.lang)} (${l.code})`;
      lbl.addEventListener('click', () => {
        state.data.prefs.activeSpeechLang = l.code;
        state.data.prefs.speechLangUserChosen = true;
        markDirty(true, { fullSync: true });
        syncSpeechLangSelects();
        renderSpeechLangManager();
        showToast(trKo(state.lang, `받아쓰기 언어를 ${l.label}(으)로 바꿨습니다.`, `Đã chuyển giọng nói sang ${speechItemLabel(l, state.lang)}.`, `Dictation switched to ${speechItemLabel(l, state.lang)}.`));
      });
      sp.appendChild(lbl);
      if (langs.length > 1) {
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.textContent = '✕';
        rm.title = '언어 삭제';
        rm.addEventListener('click', (ev) => {
          ev.stopPropagation();
          state.data.prefs.speechLangs = getSpeechLangs().filter((x) => x.code !== l.code);
          if (state.data.prefs.activeSpeechLang === l.code) {
            state.data.prefs.activeSpeechLang = state.data.prefs.speechLangs[0]?.code || 'ko-KR';
          }
          markDirty(true, { fullSync: true });
          syncSpeechLangSelects();
          renderSpeechLangManager();
        });
        sp.appendChild(rm);
      }
      chips.appendChild(sp);
    }
  }
  const cat = $('speech-catalog-select');
  if (cat) {
    cat.innerHTML = '';
    const existing = new Set(langs.map((x) => x.code.toLowerCase()));
    const avail = SPEECH_LANG_CATALOG.filter((x) => !existing.has(x.code.toLowerCase()));
    if (!avail.length) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = trKo(state.lang, '모든 기본 언어 추가됨', 'Đã thêm đủ ngôn ngữ mặc định', 'All default languages added');
      cat.appendChild(opt);
    } else {
      for (const l of avail) {
        const opt = document.createElement('option');
        opt.value = l.code;
        opt.textContent = `${speechItemLabel(l, state.lang)} (${l.code})`;
        cat.appendChild(opt);
      }
    }
  }
}

function mergeSpeechSegments(prev, next) {
  const a = String(prev || '').trim().replace(/\s+/g, ' ');
  const b = String(next || '').trim().replace(/\s+/g, ' ');
  if (!a) return b;
  if (!b) return a;
  if (b.startsWith(a)) return b;
  if (a.startsWith(b) || a.endsWith(b)) return a;
  const maxK = Math.min(a.length, b.length);
  for (let k = maxK; k >= 2; k--) {
    if (a.endsWith(b.slice(0, k))) {
      return (a + b.slice(k)).replace(/\s+/g, ' ').trim();
    }
  }
  return `${a} ${b}`;
}

const dictState = {
  active: false,
  manualStop: false,
  targetId: null,
  btn: null,
  recog: null,
  mr: null,
  stream: null,
  chunks: [],
  initialVal: '',
  priorText: '',
  sessionText: '',
  restartTimer: null,
};

const DICTATE_TARGET_TITLES = {
  'brief-todo-input': '오늘 일정 · 할 일 음성 입력',
  'brief-auto-todo': '오늘 일정 · 할 일 음성 입력',
  'todo-quick-text': '일정 · 할 일 음성 입력',
  editor: '노트 본문 음성기록',
  'sch-form-title': '일정 제목 음성 입력',
  'sch-form-memo': '메모 음성 입력',
  'exp-memo-input': '가계부 내용 음성 입력',
  'cal-food-input': '영양관리 음식 음성 입력',
};

const MIC_DICTATE_SVG = '<svg class="mic-dictate-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4"/></svg>';
const STOP_DICTATE_SVG = '<svg class="mic-dictate-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" stroke="none"/></svg>';

function updateDictatePreview(msg) {
  const ta = $('dictate-popup-textarea');
  if (ta && typeof msg === 'string' && document.activeElement !== ta) {
    ta.value = msg;
  }
}

function setDictateBtnLabel(btnEl, active) {
  if (!btnEl) return;
  btnEl.classList.toggle('listening', active);
  if (btnEl.id === 'editor-dictate-btn' || btnEl.classList.contains('mic-inline-btn')) {
    btnEl.innerHTML = active ? STOP_DICTATE_SVG : MIC_DICTATE_SVG;
  }
}

function insertTextIntoTarget(targetId, text) {
  const clean = String(text || '').trim();
  if (!clean) return;
  if (targetId === 'brief-auto-todo' || targetId === 'brief-todo-input') {
    addQuickScheduleTask(clean, getTodayStr());
    const bi = $('brief-todo-input');
    if (bi) bi.value = '';
    return;
  }
  if (targetId === 'todo-quick-text') {
    const due = $('todo-quick-date')?.value || getTodayStr();
    addQuickScheduleTask(clean, due);
    const ti = $('todo-quick-text');
    if (ti) ti.value = '';
    return;
  }
  if (targetId === 'editor') {
    const editors = document.querySelectorAll('#pages-track .page-text-editor, #pages-track .page-editor');
    let ed = (document.activeElement?.classList?.contains('page-text-editor') || document.activeElement?.classList?.contains('page-editor'))
      ? document.activeElement : editors[0];
    if (ed) {
      ed.focus();
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && ed.contains(sel.anchorNode)) {
        document.execCommand('insertText', false, (clean + ' '));
      } else {
        const div = document.createElement('div');
        div.textContent = clean;
        ed.appendChild(div);
      }
      ed.dispatchEvent(new Event('input', { bubbles: true }));
      markDirty(true);
      showToast(`음성기록 입력됨: ${clean.slice(0, 24)}`);
    }
    return;
  }
  const inp = $(targetId);
  if (inp) {
    inp.value = inp.value ? mergeSpeechSegments(inp.value, clean) : clean;
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.focus();
    showToast(`음성 입력됨: ${clean.slice(0, 24)}`);
  }
}

function stopDictation(commit = true) {
  dictState.manualStop = true;
  if (dictState.restartTimer) {
    clearTimeout(dictState.restartTimer);
    dictState.restartTimer = null;
  }
  const savedTarget = dictState.targetId;
  const savedInitial = dictState.initialVal;
  const taVal = ($('dictate-popup-textarea')?.value || '').trim();
  const savedText = taVal || mergeSpeechSegments(dictState.priorText, dictState.sessionText);

  if (dictState.recog) {
    try { dictState.recog.onend = null; dictState.recog.stop(); } catch (_) {}
    dictState.recog = null;
  }
  if (dictState.mr && dictState.mr.state !== 'inactive') {
    dictState._commitMedia = commit;
    try { dictState.mr.stop(); } catch (_) {}
  } else if (savedTarget) {
    if (savedTarget === 'brief-auto-todo' || savedTarget === 'brief-todo-input' || savedTarget === 'todo-quick-text') {
      if (commit && savedText) insertTextIntoTarget(savedTarget, savedText);
    } else if (savedTarget === 'editor') {
      if (commit && savedText) insertTextIntoTarget('editor', savedText);
    } else {
      const inp = $(savedTarget);
      if (inp) {
        if (!commit) inp.value = savedInitial;
        else if (savedText) {
          inp.value = savedInitial && !savedText.startsWith(savedInitial)
            ? mergeSpeechSegments(savedInitial, savedText)
            : savedText;
          inp.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
    }
  }

  setDictateBtnLabel(dictState.btn, false);
  $('dictate-popup-modal')?.classList.add('hidden');
  dictState.active = false;
  dictState.btn = null;
  dictState.targetId = null;
  dictState.priorText = '';
  dictState.sessionText = '';
  dictState.initialVal = '';
}

async function toggleDictationForTarget(targetId, btnEl) {
  if (targetId === 'editor' && state.readingMode) {
    showToast('필기 잠금 중입니다. 위쪽 [편집으로 돌아가기]를 눌러 주세요.');
    return;
  }
  if (dictState.active) {
    const same = dictState.targetId === targetId;
    stopDictation(true);
    if (same) return;
  }
  const langCode = state.data?.prefs?.activeSpeechLang || 'ko-KR';
  const langShort = (getSpeechLangs().find((x) => x.code === langCode)?.short) || langCode.split('-')[0] || 'auto';
  const isAndroid = /Android/i.test(navigator.userAgent || '');
  dictState.active = true;
  dictState.manualStop = false;
  dictState.targetId = targetId;
  dictState.btn = btnEl || null;
  dictState.priorText = '';
  dictState.sessionText = '';
  const isQuickTask = (targetId === 'editor' || targetId === 'brief-auto-todo' || targetId === 'brief-todo-input' || targetId === 'todo-quick-text');
  dictState.initialVal = !isQuickTask ? ($(targetId)?.value || '').trim() : '';

  setDictateBtnLabel(btnEl, true);
  // #107: Show opaque centered popup right over current screen instead of pushing top bar!
  const DICT_TITLES_VI = {
    'brief-todo-input': 'Nói việc cần làm hôm nay',
    'brief-auto-todo': 'Nói việc cần làm hôm nay',
    'todo-quick-text': 'Nói lịch / việc cần làm',
    editor: 'Đọc vào ghi chú',
    'sch-form-title': 'Nói tên lịch hẹn',
    'sch-form-memo': 'Nói ghi chú',
    'exp-memo-input': 'Nói nội dung chi tiêu',
    'cal-food-input': 'Nói tên món ăn',
  };
  const DICT_TITLES_EN = {
    'brief-todo-input': "Speak Today's Task",
    'brief-auto-todo': "Speak Today's Task",
    'todo-quick-text': 'Speak Event / Task',
    editor: 'Dictate into Note',
    'sch-form-title': 'Speak Event Title',
    'sch-form-memo': 'Speak Memo',
    'exp-memo-input': 'Speak Expense Note',
    'cal-food-input': 'Speak Food Name',
  };
  const titleEl = $('dictate-popup-title');
  if (titleEl) {
    titleEl.textContent = state.lang === 'vi'
      ? (DICT_TITLES_VI[targetId] || 'Nhập bằng giọng nói')
      : state.lang === 'en'
        ? (DICT_TITLES_EN[targetId] || 'Voice Input')
        : (DICTATE_TARGET_TITLES[targetId] || '음성 입력');
  }
  const stEl = $('dictate-popup-state');
  if (stEl) stEl.textContent = trKo(state.lang, '듣는 중', 'Đang nghe', 'Listening');
  const dotEl = $('dictate-popup-dot');
  if (dotEl) dotEl.classList.add('live');
  const ta = $('dictate-popup-textarea');
  if (ta) ta.value = isQuickTask ? '' : dictState.initialVal;
  $('dictate-popup-modal')?.classList.remove('hidden');

  // Layer 0: Native Android speech recognition inside APK (#157)
  if (IS_LOCAL_APK_SERVER && window.SunnyAndroidBridge?.startVoiceRecognition) {
    try {
      window.__onSunnyNativeSpeechResult = (recognizedText, errMsg) => {
        if (recognizedText && String(recognizedText).trim()) {
          const pta = $('dictate-popup-textarea');
          if (pta) pta.value = String(recognizedText).trim();
          stopDictation(true);
        } else {
          if (errMsg) showToast(String(errMsg));
          stopDictation(false);
        }
      };
      const launched = window.SunnyAndroidBridge.startVoiceRecognition(langCode);
      if (launched) return;
    } catch (_) {}
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    try {
      const startSR = () => {
        const r = new SR();
        r.lang = langCode;
        // Android Chrome emits cumulative duplicates when continuous=true; use non-continuous + seamless auto-restart (#93)!
        r.continuous = !isAndroid;
        r.interimResults = true;
        r.onresult = (ev) => {
          let sess = '';
          for (let i = 0; i < ev.results.length; i++) {
            const piece = (ev.results[i]?.[0]?.transcript || '').trim();
            if (piece) sess = mergeSpeechSegments(sess, piece);
          }
          dictState.sessionText = sess;
          const combined = mergeSpeechSegments(dictState.priorText, dictState.sessionText);
          const popupTa = $('dictate-popup-textarea');
          if (popupTa && combined) {
            popupTa.value = dictState.initialVal && !isQuickTask
              ? mergeSpeechSegments(dictState.initialVal, combined)
              : combined;
          }
        };
        r.onerror = (ev) => {
          if (ev?.error === 'not-allowed' || ev?.error === 'service-not-allowed') {
            showToast('마이크 권한을 허용해 주세요.');
            stopDictation(false);
          }
        };
        r.onend = () => {
          if (dictState.active && !dictState.manualStop) {
            dictState.priorText = mergeSpeechSegments(dictState.priorText, dictState.sessionText);
            dictState.sessionText = '';
            dictState.restartTimer = setTimeout(() => {
              if (!dictState.active || dictState.manualStop) return;
              try {
                dictState.recog = startSR();
                dictState.recog.start();
              } catch (_) {}
            }, 120);
          }
        };
        return r;
      };
      const r = startSR();
      dictState.recog = r;
      r.start();
      return;
    } catch (_) { /* fall back to MediaRecorder + Whisper */ }
  }

  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = pickSupportedAudioMime() || 'audio/webm';
      const mr = new MediaRecorder(stream, { mimeType: mime });
      dictState.stream = stream;
      dictState.mr = mr;
      dictState.chunks = [];
      dictState._commitMedia = true;
      mr.ondataavailable = (ev) => { if (ev.data?.size) dictState.chunks.push(ev.data); };
      mr.onstop = async () => {
        const shouldCommit = dictState._commitMedia !== false;
        const savedTarget = targetId;
        const blob = new Blob(dictState.chunks, { type: mime });
        stream.getTracks().forEach((t) => t.stop());
        dictState.stream = null;
        dictState.mr = null;
        if (!shouldCommit) return;
        showToast('음성을 글자로 변환하는 중...', 3000);
        try {
          const res = await fetch(cloudApiUrl(`/api/dictate?lang=${encodeURIComponent(langShort)}`), {
            method: 'POST',
            headers: { 'Content-Type': mime },
            body: blob,
          });
          const data = await res.json();
          if (data?.ok && data.text) insertTextIntoTarget(savedTarget, data.text);
          else showToast('인식된 내용이 없습니다.');
        } catch (_) {
          showToast('받아쓰기 서버에 연결하지 못했습니다.');
        }
      };
      mr.start(1000);
      return;
    } catch (_) {}
  }
  stopDictation(false);
  showToast('이 환경에서는 마이크를 열 수 없습니다. 사파리/크롬 보안 주소에서 이용해 주세요.', 3500);
}

function bindV18ExtrasEvents() {
  bindDashboardEvents();
  syncSpeechLangSelects();
  // Language selectors (header + unified Settings modal)
  for (const lId of ['lang-select', 'settings-lang-select']) {
    $(lId)?.addEventListener('change', (e) => {
      state.data.prefs.lang = e.target.value;
      state.data.prefs.speechLangUserChosen = false;
      applyCurrentLanguage();
      markDirty(true, { fullSync: true });
      renderHome();
      if (state.filter === 'info') renderInfoPane();
    });
  }

  // V23: Bottom 7 Uniform Circular Water-Drop Buttons (#95 #96)
  $('bnav-tab-skd')?.addEventListener('click', () => { state.filter = 'schedule'; renderHome(); });
  $('bnav-tab-note')?.addEventListener('click', () => { state.filter = 'all'; renderHome(); });
  $('bnav-tab-video')?.addEventListener('click', () => { state.filter = 'video'; renderHome(); });
  $('bnav-tab-voice')?.addEventListener('click', () => { state.filter = 'voice'; renderHome(); });
  $('bnav-tab-info')?.addEventListener('click', () => {
    state.filter = 'info';
    state.infoSubTab = state.data?.prefs?.infoSubTab || state.infoSubTab || 'fx';
    renderHome();
    if (!state.data?.fxCache || Date.now() - (state.data.fxCache.updatedAt || 0) > 15 * 60 * 1000) {
      refreshFxRates(false);
    }
  });
  $('bnav-home-btn')?.addEventListener('click', () => { state.filter = 'dashboard'; renderHome(); });
  $('bnav-import-btn')?.addEventListener('click', () => openModal('quick-import-modal'));
  $('bnav-settings-btn')?.addEventListener('click', () => openNotebookLmModal());
  $('brief-fx-advice')?.addEventListener('click', () => {
    state.filter = 'info';
    state.infoSubTab = 'fx';
    if (state.data?.prefs) state.data.prefs.infoSubTab = 'fx';
    renderHome();
  });
  bindInfoPaneEvents();

  // V20: Quick Import Modal actions
  $('qimp-json-btn')?.addEventListener('click', () => { closeModal('quick-import-modal'); $('file-json-input')?.click(); });
  $('qimp-media-btn')?.addEventListener('click', () => { closeModal('quick-import-modal'); $('file-audio-input')?.click(); });
  $('qimp-ics-btn')?.addEventListener('click', () => { closeModal('quick-import-modal'); $('file-ics-input')?.click(); });
  $('qimp-roster-btn')?.addEventListener('click', () => { closeModal('quick-import-modal'); openRosterCaptureModal('quick-import-modal'); });

  // V20: SKD. <-> To-Do sub-switch & MEETING hero record buttons
  $('skd-subtab-cal')?.addEventListener('click', () => { state.filter = 'schedule'; renderHome(); });
  $('skd-subtab-todo')?.addEventListener('click', () => { state.filter = 'todo'; renderHome(); });
  $('todo-subtab-cal')?.addEventListener('click', () => { state.filter = 'schedule'; renderHome(); });
  $('todo-subtab-todo')?.addEventListener('click', () => { state.filter = 'todo'; renderHome(); });
  $('rec-hero-start-video-btn')?.addEventListener('click', toggleQuickVideoRecording);
  $('rec-hero-start-voice-btn')?.addEventListener('click', toggleQuickRecording);

  // V19: AI & Voice Settings moved to left drawer footer (#71)
  $('open-ai-hub-btn')?.addEventListener('click', () => {
    closeMobileDrawer();
    openNotebookLmModal();
  });
  $('more-notebooklm-btn')?.addEventListener('click', () => {
    closePopovers();
    openNotebookLmModal();
  });
  $('open-install-update-btn')?.addEventListener('click', openInstallUpdateModal);

  // V19: Instant BLACK BOX video recording & stealth blackout (#75)
  $('quick-video-btn')?.addEventListener('click', toggleQuickVideoRecording);
  $('global-rec-stealth-btn')?.addEventListener('click', () => {
    $('blackbox-stealth-overlay')?.classList.remove('hidden');
  });
  $('blackbox-stealth-overlay')?.addEventListener('dblclick', () => {
    $('blackbox-stealth-overlay')?.classList.add('hidden');
  });
  $('blackbox-pip-hide-btn')?.addEventListener('click', () => {
    $('blackbox-pip')?.classList.add('hidden');
  });

  // V23: Unified language controls inside Settings (#94)
  $('settings-dictate-lang')?.addEventListener('change', (e) => {
    state.data.prefs.activeSpeechLang = e.target.value;
    state.data.prefs.speechLangUserChosen = true;
    markDirty(true, { fullSync: true });
    syncSpeechLangSelects();
    renderSpeechLangManager();
  });
  $('settings-transcribe-lang')?.addEventListener('change', (e) => {
    state.data.prefs.transcribeLang = e.target.value;
    state.transcribeLang = e.target.value;
    markDirty(true, { fullSync: true });
    showToast(`녹취록 변환 언어를 ${langDisplayName(e.target.value)}(으)로 저장했습니다.`);
  });
  $('editor-dictate-btn')?.addEventListener('click', (e) => toggleDictationForTarget('editor', e.currentTarget));
  document.querySelectorAll('.mic-inline-btn[data-dictate-for]').forEach((btn) => {
    btn.addEventListener('click', () => toggleDictationForTarget(btn.dataset.dictateFor, btn));
  });
  $('speech-add-catalog-btn')?.addEventListener('click', () => {
    const code = $('speech-catalog-select')?.value;
    if (!code) return;
    const item = SPEECH_LANG_CATALOG.find((x) => x.code === code);
    if (!item) return;
    state.data.prefs.speechLangs = [...getSpeechLangs(), { ...item }];
    markDirty(true, { fullSync: true });
    syncSpeechLangSelects();
    renderSpeechLangManager();
    showToast(`${item.label} 받아쓰기 언어를 추가했습니다.`);
  });
  $('speech-add-custom-btn')?.addEventListener('click', () => {
    const code = $('speech-custom-code')?.value.trim();
    const label = $('speech-custom-label')?.value.trim();
    if (!code || !label) { showToast('언어 코드와 이름을 모두 입력해 주세요.'); return; }
    const short = code.split('-')[0].toLowerCase();
    const langs = getSpeechLangs();
    if (!langs.some((x) => x.code.toLowerCase() === code.toLowerCase())) {
      state.data.prefs.speechLangs = [...langs, { code, short, label }];
      markDirty(true, { fullSync: true });
      syncSpeechLangSelects();
      renderSpeechLangManager();
    }
    $('speech-custom-code').value = '';
    $('speech-custom-label').value = '';
    showToast(`${label} 받아쓰기 언어를 추가했습니다.`);
  });

  // Update banner
  $('app-update-later-btn')?.addEventListener('click', () => $('app-update-banner')?.classList.add('hidden'));
  $('app-update-apply-btn')?.addEventListener('click', () => runOneClickAppUpdate());

  // Schedule pane controls (#73: Year / Month / Week / Day)
  const shiftSchedule = (dir) => {
    const period = state.data.prefs?.schedulePeriod || 'month';
    if (period === 'year') {
      state.calYear += dir;
    } else if (period === 'week' || period === 'day') {
      const [sy, sm, sd] = state.selectedDate.split('-').map(Number);
      const dt = new Date(sy, sm - 1, sd + (period === 'week' ? 7 * dir : dir));
      const pad = (n) => String(n).padStart(2, '0');
      state.selectedDate = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
      state.calYear = dt.getFullYear();
      state.calMonth = dt.getMonth() + 1;
    } else {
      state.calMonth += dir;
      if (state.calMonth < 1) { state.calMonth = 12; state.calYear -= 1; }
      if (state.calMonth > 12) { state.calMonth = 1; state.calYear += 1; }
    }
    renderSchedulePane();
  };
  $('sch-prev-month-btn')?.addEventListener('click', () => shiftSchedule(-1));
  $('sch-next-month-btn')?.addEventListener('click', () => shiftSchedule(1));
  $('sch-today-btn')?.addEventListener('click', () => {
    const now = new Date();
    state.calYear = now.getFullYear();
    state.calMonth = now.getMonth() + 1;
    state.selectedDate = getTodayStr();
    renderSchedulePane();
  });
  document.querySelectorAll('#sch-period-seg [data-schperiod]').forEach((b) => {
    b.addEventListener('click', () => {
      state.data.prefs.schedulePeriod = b.dataset.schperiod;
      markDirty(true);
      renderSchedulePane();
    });
  });
  $('sch-mode-crew-btn')?.addEventListener('click', () => {
    state.data.prefs.scheduleViewMode = state.data.prefs?.scheduleViewMode === 'crewMonth' ? 'integrated' : 'crewMonth';
    markDirty(true);
    renderSchedulePane();
  });
  $('sch-add-vj-btn')?.addEventListener('click', () => openScheduleModal('flight'));
  $('sch-add-event-btn')?.addEventListener('click', () => openScheduleModal('event'));
  $('sch-roster-capture-btn')?.addEventListener('click', openRosterCaptureModal);
  $('sch-jump-todo-btn')?.addEventListener('click', () => {
    state.filter = 'todo';
    renderHome();
  });
  $('sch-quick-sby-btn')?.addEventListener('click', () => {
    state.data.schedules.push({ id: uid('sch'), date: state.selectedDate, kind: 'sby', title: 'SBY 대기', updatedAt: Date.now() });
    markDirty(true, { fullSync: true });
    renderDrawer();
    renderSchedulePane();
    showToast(`${state.selectedDate}에 SBY 대기를 추가했습니다.`);
  });
  $('sch-quick-off-btn')?.addEventListener('click', () => {
    state.data.schedules.push({ id: uid('sch'), date: state.selectedDate, kind: 'off', title: 'OFF 휴무', updatedAt: Date.now() });
    markDirty(true, { fullSync: true });
    renderDrawer();
    renderSchedulePane();
    showToast(`${state.selectedDate}에 OFF 휴무를 추가했습니다.`);
  });
  $('sch-inline-todo-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('sch-inline-todo-input');
    const text = inp.value.trim();
    if (!text) return;
    state.data.todos.unshift({ id: uid('todo'), text, dueDate: state.selectedDate, done: false, updatedAt: Date.now() });
    inp.value = '';
    markDirty(true, { fullSync: true });
    renderDrawer();
    renderSchedulePane();
  });

  // .ics Export / Import
  $('sch-ics-export-btn')?.addEventListener('click', () => {
    const ics = generateIcsContent(activeSchedules());
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `SUNNY_NOTE_${getTodayStr()}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast('아이패드·갤럭시탭 달력 파일(.ics)을 저장했습니다.');
  });
  $('sch-ics-import-btn')?.addEventListener('click', () => $('file-ics-input')?.click());
  $('file-ics-input')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const text = await file.text();
    const parsed = parseIcsContent(text);
    if (!parsed.length) {
      showToast('가져올 일정이 없습니다.');
      return;
    }
    const now = Date.now();
    parsed.forEach((ev, idx) => state.data.schedules.push({ id: uid(`ics${idx}`), ...ev, updatedAt: now }));
    markDirty(true, { fullSync: true });
    renderDrawer();
    renderSchedulePane();
    showToast(`달력 일정 ${parsed.length}건을 가져왔습니다.`);
  });

  // #102: To-Do Quick Add -> registers directly in schedules so calendar & task list stay unified!
  $('todo-quick-add-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const txtEl = $('todo-quick-text');
    const dateEl = $('todo-quick-date');
    const text = (txtEl?.value || '').trim();
    if (!text) return;
    txtEl.value = '';
    addQuickScheduleTask(text, dateEl?.value || getTodayStr());
  });

  // V24: Back button on SKD daily view (#109)
  $('sch-back-prev-btn')?.addEventListener('click', () => {
    const bt = state.schBackTarget;
    state.schBackTarget = null;
    if (bt && bt.type === 'filter' && bt.filter) {
      state.filter = bt.filter;
      renderHome();
      return;
    }
    if (bt && bt.type === 'period') {
      if (bt.year) state.calYear = bt.year;
      if (bt.month) state.calMonth = bt.month;
      if (bt.selectedDate) state.selectedDate = bt.selectedDate;
      state.data.prefs.schedulePeriod = bt.period || 'month';
    } else {
      state.data.prefs.schedulePeriod = 'month';
    }
    renderSchedulePane();
  });

  // V22/V24: Instant action circles, sub-menu water-drop buttons, and Settings import actions
  $('instant-sch-btn')?.addEventListener('click', () => openScheduleModal('event'));
  document.querySelectorAll('.skd-add-event-btn').forEach((b) => {
    b.addEventListener('click', () => openScheduleModal('event'));
  });
  $('note-sub-new-btn')?.addEventListener('click', createNewNote);
  $('rec-sub-action-btn')?.addEventListener('click', () => {
    if (state.filter === 'video') toggleQuickVideoRecording();
    else toggleQuickRecording();
  });
  $('set-imp-json-btn')?.addEventListener('click', () => { closeModal('notebooklm-modal'); $('file-json-input')?.click(); });
  $('set-imp-media-btn')?.addEventListener('click', () => { closeModal('notebooklm-modal'); $('file-audio-input')?.click(); });
  $('set-imp-ics-btn')?.addEventListener('click', () => { closeModal('notebooklm-modal'); $('file-ics-input')?.click(); });
  $('set-imp-roster-btn')?.addEventListener('click', () => { closeModal('notebooklm-modal'); openRosterCaptureModal('notebooklm-modal'); });

  // Opaque voice popup controls (#107 #108)
  $('dictate-popup-textarea')?.addEventListener('input', (e) => {
    dictState.priorText = e.target.value;
    dictState.sessionText = '';
  });
  $('global-dictate-stop-btn')?.addEventListener('click', () => stopDictation(true));
  $('global-dictate-cancel-btn')?.addEventListener('click', () => stopDictation(false));

  $('note-tree-fold-all-btn')?.addEventListener('click', (e) => {
    const map = getCollapsedFoldersMap();
    const shouldCollapse = e.currentTarget.dataset.action === 'collapse';
    for (const f of (state.data.folders || [])) {
      map[f.id] = shouldCollapse;
    }
    map.__uncat__ = shouldCollapse;
    markDirty(true);
    renderHome();
  });

  document.querySelectorAll('[data-skdview]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.skdview;
      if (v === 'today') {
        const now = new Date();
        state.selectedDate = getTodayStr();
        state.calYear = now.getFullYear();
        state.calMonth = now.getMonth() + 1;
        state.data.prefs.schedulePeriod = 'day';
        state.filter = 'schedule';
        markDirty(true);
      } else if (v === 'week') {
        state.data.prefs.schedulePeriod = 'week';
        state.filter = 'schedule';
        markDirty(true);
      } else if (v === 'month') {
        state.data.prefs.schedulePeriod = 'month';
        state.filter = 'schedule';
        markDirty(true);
      } else if (v === 'task') {
        state.filter = 'todo';
      }
      renderHome();
    });
  });
  $('sch-year-toggle-btn')?.addEventListener('click', () => {
    state.data.prefs.schedulePeriod = state.data.prefs?.schedulePeriod === 'year' ? 'month' : 'year';
    markDirty(true);
    renderSchedulePane();
  });
  $('sch-crew-mode-check')?.addEventListener('change', (e) => {
    state.data.prefs.scheduleViewMode = e.target.checked ? 'crewMonth' : 'integrated';
    markDirty(true);
    if (state.filter === 'schedule') renderSchedulePane();
  });

  // Calendar SYNC modal (#87)
  document.querySelectorAll('.skd-sync-open-btn').forEach((b) => {
    b.addEventListener('click', () => {
      const msg = $('sync-status-msg');
      if (msg) msg.textContent = '';
      openModal('calendar-sync-modal');
    });
  });
  $('sync-gcal-pull-btn')?.addEventListener('click', async () => {
    if (IS_CLEAN_STANDALONE) return;
    const msg = $('sync-status-msg');
    if (msg) msg.textContent = 'Google Calendar 일정을 불러오는 중...';
    try {
      const res = await fetch(apiUrl('/api/mcp/gcal-events'));
      if (!res.ok) throw new Error('fetch failed');
      const data = await res.json();
      const evs = Array.isArray(data.events) ? data.events : [];
      if (!Array.isArray(state.data.schedules)) state.data.schedules = [];
      let added = 0;
      const now = Date.now();
      for (const ev of evs) {
        const gid = `gcal_${ev.id || `${ev.date}_${ev.summary}`}`;
        const existing = state.data.schedules.find((s) => s.id === gid);
        if (existing) {
          existing.date = ev.date;
          existing.title = ev.summary || existing.title;
          existing.startTime = ev.startTime || '';
          existing.endTime = ev.endTime || '';
          existing.memo = ev.memo || '';
          existing.deleted = false;
          existing.updatedAt = now;
        } else {
          state.data.schedules.push({
            id: gid, date: ev.date, kind: 'event',
            title: ev.summary || '일정', startTime: ev.startTime || '', endTime: ev.endTime || '',
            memo: ev.memo || 'Google Calendar', updatedAt: now,
          });
          added++;
        }
      }
      markDirty(true, { fullSync: true });
      renderDrawer();
      if (state.filter === 'schedule') renderSchedulePane();
      if (msg) msg.textContent = `동기화 완료! Google Calendar 일정 ${evs.length}건 확인 (신규 ${added}건 추가).`;
      showToast(`Google Calendar 일정 ${evs.length}건을 동기화했습니다.`);
    } catch (_) {
      if (msg) msg.textContent = '맥 서버와 연결되어 있지 않아 구글 캘린더를 불러오지 못했습니다.';
    }
  });
  $('sync-copy-feed-btn')?.addEventListener('click', async () => {
    const feedUrl = `${(state.apiBase || location.origin).replace(/\/+$/, '')}/api/calendar.ics`;
    try {
      await navigator.clipboard.writeText(feedUrl);
      showToast('달력 구독 주소를 복사했습니다.');
    } catch (_) {
      showToast(feedUrl, 4500);
    }
    const msg = $('sync-status-msg');
    if (msg) msg.textContent = `구독 주소: ${feedUrl}`;
  });
  $('sync-ics-export-btn')?.addEventListener('click', () => {
    const ics = generateIcsContent(activeSchedules());
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `SUNNY_NOTE_${getTodayStr()}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast('달력 파일(.ics)을 저장했습니다.');
  });
  $('sync-ics-import-btn')?.addEventListener('click', () => {
    closeModal('calendar-sync-modal');
    $('file-ics-input')?.click();
  });

  // Rear camera native capture fallback & PIP camera flip (#88)
  $('file-rear-video-input')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (file) uploadAudioFile(file);
  });
  $('blackbox-pip-flip-btn')?.addEventListener('click', async () => {
    if (!state.quickRec.active || state.quickRec.mediaKind !== 'video' || state.quickRec.mode !== 'browser') return;
    const nextFacing = state.videoFacing === 'environment' ? 'user' : 'environment';
    try {
      const nextStream = await getPreferredVideoStream(nextFacing);
      const oldTrack = state.quickRec.stream?.getVideoTracks?.()[0];
      const newTrack = nextStream.getVideoTracks()[0];
      if (oldTrack && newTrack && state.quickRec.stream) {
        state.quickRec.stream.removeTrack(oldTrack);
        oldTrack.stop();
        state.quickRec.stream.addTrack(newTrack);
        const pipVid = $('blackbox-pip-video');
        if (pipVid) pipVid.srcObject = state.quickRec.stream;
        state.videoFacing = nextFacing;
        showToast(nextFacing === 'environment' ? '배면(뒷면) 카메라로 전환했습니다.' : '전면 카메라로 전환했습니다.');
      }
      nextStream.getAudioTracks().forEach((t) => t.stop());
    } catch (_) {
      showToast('이 기기에서 카메라 전환을 지원하지 않습니다.');
    }
  });

  // Schedule / Unified Duty Modal (#103 #104 #105)
  document.querySelectorAll('#schedule-vj-modal [data-schtab]').forEach((b) => {
    b.addEventListener('click', () => setScheduleModalMode(b.dataset.schtab));
  });
  document.querySelectorAll('#schedule-vj-modal [data-schkind]').forEach((b) => {
    b.addEventListener('click', () => setScheduleModalMode('duty', b.dataset.schkind));
  });
  $('sch-open-roster-btn')?.addEventListener('click', () => {
    closeModal('schedule-vj-modal');
    openRosterCaptureModal('schedule-vj-modal');
  });
  document.querySelectorAll('#sch-vj-quick-chips [data-vjcode]').forEach((b) => {
    b.addEventListener('click', () => applyVjFlightLookup(b.dataset.vjcode));
  });
  $('sch-vj-lookup-btn')?.addEventListener('click', () => applyVjFlightLookup($('sch-form-flight').value));
  $('sch-form-flight')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); applyVjFlightLookup(e.target.value); }
  });
  $('sch-form-save-btn')?.addEventListener('click', () => {
    const isDuty = state.schModalTab === 'duty';
    const kind = isDuty ? (state.schModalKind || 'flight') : 'event';
    const date = $('sch-form-date').value || state.selectedDate || getTodayStr();
    const flightNo = isDuty && kind === 'flight' ? normalizeVjCode($('sch-form-flight').value) : '';
    const originVal = isDuty && (kind === 'flight' || kind === 'sby') ? ($('sch-form-origin')?.value || '').trim() : '';
    const destVal = isDuty && kind === 'flight' ? ($('sch-form-dest')?.value || '').trim() : '';
    let title = '';
    if (!isDuty) {
      title = $('sch-form-title').value.trim();
      if (!title) {
        const [, sm, sd] = date.split('-');
        const stTxt = ($('sch-form-start').value || '').trim();
        const existingSch = activeSchedules().filter((s) => s.date === date).map((s) => s.title);
        const base = state.lang === 'vi'
          ? `Lịch hẹn ${sd}/${sm}${stTxt ? ' ' + stTxt : ''}`
          : state.lang === 'en'
            ? `Event ${sm}/${sd}${stTxt ? ' ' + stTxt : ''}`
            : `일정 ${sm}.${sd}${stTxt ? ' ' + stTxt : ''}`;
        title = base;
        let idx = 2;
        while (existingSch.includes(title)) { title = `${base} (${idx++})`; }
      }
    } else if (kind === 'off') {
      title = 'OFF 휴무';
    } else if (kind === 'sby') {
      title = originVal ? `Standby (${originVal})` : 'Standby 대기';
    } else {
      const route = (originVal && destVal) ? `${originVal.split(' ')[0]} → ${destVal.split(' ')[0]}` : '';
      title = [flightNo, route].filter(Boolean).join(' ') || 'Duty 근무';
    }
    const startTime = kind === 'off' ? '' : ($('sch-form-start').value || '');
    const endTime = kind === 'off' ? '' : ($('sch-form-end').value || '');
    const alarmEnabled = kind === 'off' ? false : !!$('sch-form-alarm-enabled')?.checked;
    const alarmTime = kind === 'off' ? '' : (($('sch-form-alarm-time')?.value || '').trim() || startTime);
    const memo = (kind === 'off' || kind === 'sby') ? '' : $('sch-form-memo').value.trim();
    const noteId = (kind === 'off' || kind === 'sby') ? null : ($('sch-form-note').value || null);
    const recordingId = (kind === 'off' || kind === 'sby') ? null : ($('sch-form-rec').value || null);
    const info = kind === 'flight' ? lookupVjFlight(flightNo, state.data.customFlights) : null;
    if (kind === 'flight' && flightNo && !info && startTime) {
      state.data.customFlights[flightNo] = {
        origin: originVal || '출발',
        originName: originVal || '출발',
        dest: destVal || '도착',
        destName: destVal || '도착',
        dep: startTime,
        arr: endTime || '',
        tzNote: '직접 등록',
        duration: '',
      };
    }
    if (!Array.isArray(state.data.schedules)) state.data.schedules = [];
    const schCatId = $('sch-form-folder')?.value || '';
    const newSchObj = {
      id: uid('sch'),
      date,
      kind,
      flightNo,
      origin: originVal || info?.origin || '',
      dest: destVal || info?.dest || '',
      tzNote: info?.tzNote || '',
      duration: info?.duration || '',
      title,
      startTime,
      endTime,
      alarmTime,
      alarmEnabled,
      memo,
      folderId: schCatId && schCatId !== '__new__' ? schCatId : '',
      noteId,
      recordingId,
      done: false,
      updatedAt: Date.now(),
    };
    state.data.schedules.push(newSchObj);
    if (state.data.prefs?.googleDriveToken && state.data.prefs?.gcalSyncEnabled !== false) {
      pushScheduleToGoogleCalendar(newSchObj).catch(() => {});
    }
    state.selectedDate = date;
    const [ny, nm] = date.split('-').map(Number);
    state.calYear = ny;
    state.calMonth = nm;
    markDirty(true, { fullSync: true });
    closeModal('schedule-vj-modal');
    renderDrawer();
    if (state.filter === 'schedule') renderSchedulePane();
    else if (state.filter === 'todo') renderTodoPane();
    else if (state.filter === 'dashboard') renderDashboardPane();
    showToast(trKo(state.lang, `'${title}'을(를) 달력과 할 일 목록에 저장했습니다.`, `Đã lưu '${title}' vào lịch & việc cần làm.`, `Saved '${title}' to calendar & tasks.`));
  });

  // Roster Capture Modal
  $('roster-pick-file-btn')?.addEventListener('click', () => $('file-roster-input')?.click());
  $('file-roster-input')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.rosterImageDataUrl = String(reader.result || '');
      state.rosterImageName = file.name || 'roster.png';
      $('roster-preview-img').src = state.rosterImageDataUrl;
      $('roster-preview-img').classList.remove('hidden');
      $('roster-send-inbox-btn').classList.remove('hidden');
      $('roster-file-status').textContent = file.name;
    };
    reader.readAsDataURL(file);
  });
  $('roster-send-inbox-btn')?.addEventListener('click', async () => {
    if (IS_CLEAN_STANDALONE) return;
    if (!state.rosterImageDataUrl) return;
    try {
      const res = await fetch(apiUrl('/api/mcp/roster-inbox'), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({ imageDataUrl: state.rosterImageDataUrl, fileName: state.rosterImageName }),
      });
      if (!res.ok) throw new Error('upload failed');
      const data = await res.json();
      showToast(`안티그래비티 보관함에 저장했습니다 (${data.file}).`);
    } catch (_) {
      showToast('맥 서버 연결 시 보관함에 저장됩니다. 아래 붙여넣기 칸으로 즉시 등록도 가능합니다.');
    }
  });
  $('roster-batch-text')?.addEventListener('input', (e) => {
    const items = parseRosterTextLines(e.target.value, state.calYear, state.calMonth, state.data.customFlights);
    $('roster-parse-preview').textContent = items.length
      ? `인식된 일정 ${items.length}건: ${items.map((x) => `${x.date.slice(5)} ${x.title}`).slice(0, 6).join(', ')}${items.length > 6 ? ' ...' : ''}`
      : '';
  });
  $('roster-apply-batch-btn')?.addEventListener('click', () => {
    const items = parseRosterTextLines($('roster-batch-text').value, state.calYear, state.calMonth, state.data.customFlights);
    if (!items.length) {
      showToast('인식된 일정이 없습니다. 예: 12/28 VJ862 형식으로 입력해 주세요.');
      return;
    }
    const now = Date.now();
    items.forEach((ev, idx) => state.data.schedules.push({ id: uid(`rst${idx}`), ...ev, updatedAt: now }));
    markDirty(true, { fullSync: true });
    closeModal('roster-capture-modal', true);
    renderDrawer();
    renderSchedulePane();
    showToast(`근무 일정 ${items.length}건을 달력에 일괄 추가했습니다.`);
  });

  // NotebookLM Hub Modal
  $('nlm-copy-btn')?.addEventListener('click', async () => {
    const text = $('nlm-preview-text').value;
    try {
      await navigator.clipboard.writeText(text);
      showToast('통합 지식 문서 전체를 복사했습니다.');
    } catch (_) {
      $('nlm-preview-text').select();
      document.execCommand('copy');
      showToast('통합 지식 문서를 복사했습니다.');
    }
  });
  $('nlm-download-md-btn')?.addEventListener('click', () => {
    const md = $('nlm-preview-text').value;
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `SUNNY_NOTE_통합_지식장_${getTodayStr()}.md`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast('NotebookLM용 통합 지식 문서(.md)를 저장했습니다.');
  });
  $('nlm-sync-server-btn')?.addEventListener('click', async () => {
    if (IS_CLEAN_STANDALONE) return;
    const md = $('nlm-preview-text').value;
    try {
      const res = await fetch(apiUrl('/api/mcp/knowledge-pack'), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify({ markdown: md }),
      });
      if (!res.ok) throw new Error('failed');
      const data = await res.json();
      if (data.gdoc?.url) {
        state.gdocMeta = data.gdoc;
        $('nlm-open-gdoc-link').href = data.gdoc.url;
        $('nlm-open-gdoc-link').classList.remove('hidden');
      }
      showToast('맥 통합 지식 문서 갱신 완료! (안티그래비티·구글 문서 연동 준비됨)');
    } catch (_) {
      showToast('맥 서버가 연결되어 있지 않습니다. 파일(.md) 저장 버튼을 이용해 주세요.');
    }
  });

  // Install & Update controls (now inside Settings modal #95)
  $('iu-galaxy-install-btn')?.addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) return;
    state.deferredInstallPrompt.prompt();
    try { await state.deferredInstallPrompt.userChoice; } catch (_) {}
    state.deferredInstallPrompt = null;
    $('iu-galaxy-install-btn').classList.add('hidden');
  });
  $('iu-check-update-btn')?.addEventListener('click', () => checkForAppUpdate(true));
  $('iu-save-url-btn')?.addEventListener('click', () => {
    state.data.prefs.customUpdateUrl = $('iu-custom-url-input').value.trim();
    markDirty(true, { fullSync: true });
    showToast('업데이트 주소를 저장했습니다.');
  });
}

// ==================== V23: INFO HUB (FX, FLIGHT TRACKING, EXPENSE LEDGER, DAUGHTER CALORIES) ====================
const IATA_TO_ICAO_JS = {
  VJ: 'VJC', VN: 'HVN', QH: 'BAV', KE: 'KAL', OZ: 'AAR',
  '7C': 'JJA', LJ: 'JNA', TW: 'TWB', BX: 'ABL', RS: 'ASV',
  TG: 'THA', FD: 'AIQ', SQ: 'SIA',
};

function fmtNum(n, digits = 0) {
  return Number(n || 0).toLocaleString('ko-KR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function fmtCurrencyAmount(amount, cur) {
  const v = Number(amount) || 0;
  if (cur === 'USD') return `$${v.toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
  if (cur === 'VND') return `${Math.round(v).toLocaleString('ko-KR')}동`;
  if (cur === 'THB') return `${v.toLocaleString('ko-KR', { maximumFractionDigits: 2 })}바트`;
  return `${Math.round(v).toLocaleString('ko-KR')}원`;
}

async function fetchFxDirectlyFromBrowser() {
  const latestRes = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json');
  if (!latestRes.ok) throw new Error('fx cdn failed');
  const latestCdn = await latestRes.json();
  const asOfDate = latestCdn.date || getTodayStr();
  let spotRates = null;
  try {
    const spotRes = await fetch('https://open.er-api.com/v6/latest/USD');
    if (spotRes.ok) spotRates = (await spotRes.json()).rates || null;
  } catch (_) {}

  const toPt = (ds, u) => {
    const krw = Number(u?.krw || u?.KRW || 0);
    const thb = Number(u?.thb || u?.THB || 0);
    const vnd = Number(u?.vnd || u?.VND || 0);
    if (krw <= 0 || thb <= 0 || vnd <= 0) return null;
    return {
      date: ds,
      usdKrw: Math.round(krw * 100) / 100,
      thbKrw: Math.round((krw / thb) * 100) / 100,
      vnd100Krw: Math.round((krw / vnd) * 10000) / 100,
      usdVnd: Math.round(vnd * 10) / 10,
      usdThb: Math.round(thb * 100) / 100,
    };
  };
  const todayPt = toPt(asOfDate, spotRates) || toPt(asOfDate, latestCdn.usd);
  if (!todayPt) throw new Error('invalid fx payload');

  const baseMs = new Date(`${asOfDate}T12:00:00Z`).getTime();
  const offsets = [1, 3, 7, 14, 21, 30];
  const hist = [todayPt];
  await Promise.all(offsets.map(async (off) => {
    const d = new Date(baseMs - off * 86400000);
    const ds = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
    try {
      const r = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${ds}/v1/currencies/usd.min.json`);
      if (!r.ok) return;
      const jd = await r.json();
      const pt = toPt(jd.date || ds, jd.usd);
      if (pt) hist.push(pt);
    } catch (_) {}
  }));
  const stat = (key) => {
    const vals = hist.map((p) => p[key]).filter((v) => typeof v === 'number');
    return [
      Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 100) / 100,
      Math.round(Math.max(...vals) * 100) / 100,
      Math.round(Math.min(...vals) * 100) / 100,
    ];
  };
  const [avgUsdKrw, highUsdKrw, lowUsdKrw] = stat('usdKrw');
  const [avgThbKrw, highThbKrw, lowThbKrw] = stat('thbKrw');
  const [avgVnd100Krw, highVnd100Krw, lowVnd100Krw] = stat('vnd100Krw');
  const [avgUsdVnd, highUsdVnd, lowUsdVnd] = stat('usdVnd');
  return {
    ok: true,
    updatedAt: Date.now(),
    asOfDate,
    today: todayPt,
    stats30: { avgUsdKrw, highUsdKrw, lowUsdKrw, avgThbKrw, highThbKrw, lowThbKrw, avgVnd100Krw, highVnd100Krw, lowVnd100Krw, avgUsdVnd, highUsdVnd, lowUsdVnd },
    history: hist.sort((a, b) => a.date.localeCompare(b.date)),
    cachedOffline: false,
  };
}

async function refreshFxRates(force = false) {
  if (state.fxRefreshing) return;
  state.fxRefreshing = true;
  try {
    let fx = null;
    if (state.serverReachable) {
      try {
        const res = await fetch(apiUrl(`/api/info/fx${force ? '?refresh=1' : ''}`));
        if (res.ok) {
          const jd = await res.json();
          if (jd?.ok && jd.today) fx = jd;
        }
      } catch (_) {}
    }
    if (!fx) {
      fx = await fetchFxDirectlyFromBrowser();
    }
    if (fx && fx.today && state.data) {
      state.data.fxCache = fx;
      saveStateSync(state.data);
      if (state.filter === 'dashboard') renderDashboardPane();
      if (state.filter === 'info') {
        if (state.infoSubTab === 'fx') renderInfoFxPanel();
        else if (state.infoSubTab === 'expense') renderInfoExpensePanel();
      }
      if (force) showToast('최신 환율 정보를 새로고침했습니다.');
    }
  } catch (_) {
    if (force) showToast('환율 서버에 연결하지 못했습니다. 저장된 최근 환율을 표시합니다.');
  } finally {
    state.fxRefreshing = false;
  }
}

function updateFxConverterFrom(sourceCur) {
  const fx = state.data?.fxCache?.today;
  if (!fx) return;
  const usdKrw = Number(fx.usdKrw) || 1334;
  const thbKrw = Number(fx.thbKrw) || 39.3;
  const vnd100Krw = Number(fx.vnd100Krw) || 5.14;
  const krwEl = $('fx-calc-krw');
  const usdEl = $('fx-calc-usd');
  const vndEl = $('fx-calc-vnd');
  const thbEl = $('fx-calc-thb');
  if (!krwEl || !usdEl || !vndEl || !thbEl) return;

  const val = parseFloat(
    sourceCur === 'KRW' ? krwEl.value
      : sourceCur === 'USD' ? usdEl.value
        : sourceCur === 'VND' ? vndEl.value
          : thbEl.value
  );
  if (!Number.isFinite(val)) {
    if (sourceCur !== 'KRW') krwEl.value = '';
    if (sourceCur !== 'USD') usdEl.value = '';
    if (sourceCur !== 'VND') vndEl.value = '';
    if (sourceCur !== 'THB') thbEl.value = '';
    return;
  }
  const krwVal = sourceCur === 'KRW' ? val
    : sourceCur === 'USD' ? val * usdKrw
      : sourceCur === 'VND' ? (val / 100) * vnd100Krw
        : val * thbKrw;
  if (sourceCur !== 'KRW') krwEl.value = Math.round(krwVal);
  if (sourceCur !== 'USD') usdEl.value = (krwVal / usdKrw).toFixed(2);
  if (sourceCur !== 'VND') vndEl.value = Math.round((krwVal / vnd100Krw) * 100);
  if (sourceCur !== 'THB') thbEl.value = (krwVal / thbKrw).toFixed(2);
}

function renderInfoFxPanel() {
  const fx = state.data?.fxCache;
  const prefs = state.data?.prefs || {};
  const buyIn = $('fx-target-buy-krw');
  const sellIn = $('fx-target-sell-krw');
  if (buyIn && document.activeElement !== buyIn) buyIn.value = prefs.fxBuyKrw || '';
  if (sellIn && document.activeElement !== sellIn) sellIn.value = prefs.fxSellKrw || '';

  const brief = buildFxInvestmentBriefing(fx, prefs, state.lang);
  const badge = $('info-fx-signal-badge');
  const card = $('info-fx-advice-card');
  const advTxt = $('info-fx-advice-text');
  const advDet = $('info-fx-advice-detail');
  const updEl = $('info-fx-updated');
  if (badge) badge.textContent = brief.badge;
  if (card) {
    card.className = `info-fx-advice-card ${brief.signal || 'pending'}`;
  }
  if (advTxt) advTxt.textContent = brief.sentence || '환율 정보를 불러오는 중입니다. 잠시만 기다려 주세요.';
  if (advDet) advDet.textContent = brief.detail || '';
  if (updEl) {
    updEl.textContent = fx?.updatedAt
      ? `기준 ${fx.asOfDate || ''} · ${formatRelativeDate(fx.updatedAt)}${fx.cachedOffline ? ' (저장본)' : ''}`
      : '';
  }

  if (fx?.today) {
    const t = fx.today;
    const s = fx.stats30 || {};
    $('fx-val-usdkrw').textContent = `${fmtNum(t.usdKrw, 2)} 원`;
    $('fx-stat-usdkrw').textContent = `30일 평균 ${fmtNum(s.avgUsdKrw, 1)}원 (${fmtNum(s.lowUsdKrw, 0)}~${fmtNum(s.highUsdKrw, 0)})`;
    $('fx-val-thbkrw').textContent = `${fmtNum(t.thbKrw, 2)} 원`;
    $('fx-stat-thbkrw').textContent = `30일 평균 ${fmtNum(s.avgThbKrw, 2)}원 (${fmtNum(s.lowThbKrw, 2)}~${fmtNum(s.highThbKrw, 2)})`;
    $('fx-val-vndkrw').textContent = `${fmtNum(t.vnd100Krw, 2)} 원`;
    $('fx-stat-vndkrw').textContent = `30일 평균 ${fmtNum(s.avgVnd100Krw, 2)}원 (${fmtNum(s.lowVnd100Krw, 2)}~${fmtNum(s.highVnd100Krw, 2)})`;
    $('fx-val-usdvnd').textContent = `${fmtNum(t.usdVnd, 0)} 동`;
    $('fx-stat-usdvnd').textContent = `30일 평균 ${fmtNum(s.avgUsdVnd, 0)}동 (${fmtNum(s.lowUsdVnd, 0)}~${fmtNum(s.highUsdVnd, 0)})`;

    const usdEl = $('fx-calc-usd');
    if (usdEl && !usdEl.value && !$('fx-calc-krw').value) {
      usdEl.value = '100';
      updateFxConverterFrom('USD');
    }
  }
}

async function trackFlightCode(rawCode) {
  const clean = String(rawCode || '').toUpperCase().replace(/\s+/g, '');
  if (!clean) { showToast('추적할 편명을 입력해 주세요.'); return; }
  const code = /^\d+$/.test(clean) ? `VJ${clean}` : clean;
  const inp = $('info-flight-input');
  if (inp) inp.value = code;

  const box = $('info-flight-result');
  if (!box) return;
  box.classList.remove('hidden');
  const routeInfo = lookupVjFlight(code, state.data?.customFlights || {});
  const renderRouteHeader = (rObj) => {
    if (!rObj) {
      return `<div class="info-flight-route"><strong>${escapeHtml(code)}</strong><span>운항 노선과 실시간 상공 신호를 함께 조회하는 중입니다...</span></div>`;
    }
    const al = rObj.airline ? `${escapeHtml(rObj.airline)} · ` : '';
    const timeLine = rObj.dep
      ? `출발 ${escapeHtml(rObj.dep)} → 도착 ${escapeHtml(rObj.arr || '')}${rObj.nextDay ? ' (+1일)' : ''}${rObj.duration ? ` · ${escapeHtml(rObj.duration)}` : ''}${rObj.tzNote ? ` · ${escapeHtml(rObj.tzNote)}` : ''}`
      : (rObj.originAirport || rObj.destAirport ? `${escapeHtml(rObj.originAirport || '')} → ${escapeHtml(rObj.destAirport || '')}` : '전 세계 실시간 노선 정보');
    return `<div class="info-flight-route"><strong>${al}${escapeHtml(code)} · ${escapeHtml(rObj.originName || rObj.origin)}(${escapeHtml(rObj.origin)}) → ${escapeHtml(rObj.destName || rObj.dest)}(${escapeHtml(rObj.dest)})</strong><span>${timeLine}</span></div>`;
  };
  box.innerHTML = `${renderRouteHeader(routeInfo)}<div id="info-flight-live-box" class="info-flight-live-box">실시간 위치 신호를 확인하는 중...</div>`;

  let live = null;
  if (state.serverReachable && !IS_LOCAL_APK_SERVER) {
    try {
      const r = await fetch(apiUrl(`/api/info/flight-track?flight=${encodeURIComponent(code)}`));
      if (r.ok) live = await r.json();
    } catch (_) {}
  }
  if (!live) {
    const m2 = code.match(/^([A-Z0-9]{2})(\d+[A-Z]?)$/);
    const icao = m2 ? `${IATA_TO_ICAO_MAP[m2[1]] || m2[1]}${m2[2]}` : code;
    let extRoute = null;
    try {
      const rr = await fetch(`https://api.adsbdb.com/v0/callsign/${encodeURIComponent(icao)}`);
      if (rr.ok) {
        const rd = await rr.json();
        const fr = rd?.response?.flightroute;
        if (fr && (fr.origin || fr.destination)) {
          extRoute = {
            airline: fr.airline?.name || '',
            origin: fr.origin?.iata_code || '',
            originName: fr.origin?.municipality || fr.origin?.name || '',
            originAirport: fr.origin?.name || '',
            dest: fr.destination?.iata_code || '',
            destName: fr.destination?.municipality || fr.destination?.name || '',
            destAirport: fr.destination?.name || '',
          };
        }
      }
    } catch (_) {}
    try {
      const r = await fetch(`https://api.adsb.lol/v2/callsign/${encodeURIComponent(icao)}`);
      if (r.ok) {
        const jd = await r.json();
        const a = (jd.ac || [])[0];
        if (a) {
          const onGround = a.alt_baro === 'ground';
          const altFt = typeof a.alt_baro === 'number' ? a.alt_baro : 0;
          const gsKt = typeof a.gs === 'number' ? a.gs : 0;
          live = {
            ok: true, query: code, icaoCallsign: icao, seen: true, airborne: !onGround, route: extRoute,
            aircraft: {
              callsign: String(a.flight || icao).trim(), reg: a.r || '', type: a.t || '',
              lat: a.lat, lon: a.lon, altFeet: Math.round(altFt), altMeters: Math.round(altFt * 0.3048),
              speedKmh: Math.round(gsKt * 1.852), track: a.track, onGround,
            },
          };
        } else {
          live = { ok: true, query: code, icaoCallsign: icao, seen: false, airborne: false, aircraft: null, route: extRoute };
        }
      } else if (extRoute) {
        live = { ok: true, query: code, icaoCallsign: icao, seen: false, airborne: false, aircraft: null, route: extRoute };
      }
    } catch (_) {
      if (extRoute) live = { ok: true, query: code, icaoCallsign: icao, seen: false, airborne: false, aircraft: null, route: extRoute };
    }
  }

  // Upgrade route header if global route lookup returned airline/airports for non-VJ flight (#156)
  const finalRoute = routeInfo
    ? { ...routeInfo, airline: routeInfo.airline || live?.route?.airline || '' }
    : live?.route || null;
  if (finalRoute) {
    const hdrEl = box.querySelector('.info-flight-route');
    if (hdrEl) hdrEl.outerHTML = renderRouteHeader(finalRoute);
  } else {
    const hdrEl = box.querySelector('.info-flight-route');
    if (hdrEl) hdrEl.innerHTML = `<strong>${escapeHtml(code)}</strong><span>내장 시간표에 없는 편명입니다. 아래 레이더 링크로 즉시 조회할 수 있습니다.</span>`;
  }

  state.flightTrackLast = { code, live };
  const liveBox = $('info-flight-live-box');
  if (!liveBox) return;

  const frUrl = `https://www.flightradar24.com/${encodeURIComponent(code)}`;
  const faUrl = `https://www.flightaware.com/live/flight/${encodeURIComponent(live?.icaoCallsign || code)}`;
  let statusHtml = '';
  if (live?.seen && live.aircraft) {
    const ac = live.aircraft;
    const coord = (typeof ac.lat === 'number' && typeof ac.lon === 'number')
      ? `${ac.lat.toFixed(3)}, ${ac.lon.toFixed(3)}` : '좌표 수신 중';
    const osmUrl = (typeof ac.lat === 'number' && typeof ac.lon === 'number')
      ? `https://www.openstreetmap.org/?mlat=${ac.lat}&mlon=${ac.lon}#map=6/${ac.lat}/${ac.lon}` : frUrl;
    statusHtml = `
      <div class="flight-live-status airborne">
        <strong>${live.airborne ? '● 현재 상공 비행 중' : '● 지상 이동 / 대기 중'} (${escapeHtml(ac.callsign)})</strong>
        <div class="flight-live-metrics">
          <span>고도: ${fmtNum(ac.altMeters)} m (${fmtNum(ac.altFeet)} ft)</span>
          <span>속도: ${fmtNum(ac.speedKmh)} km/h</span>
          <span>현재 좌표: ${escapeHtml(coord)}</span>
          ${ac.type || ac.reg ? `<span>기종: ${escapeHtml(ac.type || '-')} · 등록번호: ${escapeHtml(ac.reg || '-')}</span>` : ''}
        </div>
      </div>
      <div class="info-flight-links">
        <a class="waterdrop-pill sm" href="${osmUrl}" target="_blank" rel="noopener">지도에서 현재 위치 보기</a>
        <a class="waterdrop-pill sm" href="${frUrl}" target="_blank" rel="noopener">Flightradar24 열기</a>
        <a class="waterdrop-pill sm" href="${faUrl}" target="_blank" rel="noopener">FlightAware 열기</a>
      </div>`;
  } else {
    statusHtml = `
      <div class="flight-live-status idle">
        <strong>현재 공항 대기 중이거나 운항 시간 전·후입니다 (실시간 상공 신호 없음)</strong>
        <div class="muted-small">호출부호 ${escapeHtml(live?.icaoCallsign || code)} 기준으로 지금 떠 있는 비행기가 잡히지 않았습니다. 아래 링크에서 예정·지연·도착 현황을 바로 볼 수 있습니다.</div>
      </div>
      <div class="info-flight-links">
        <a class="waterdrop-pill sm" href="${frUrl}" target="_blank" rel="noopener">Flightradar24 실시간 지도</a>
        <a class="waterdrop-pill sm" href="${faUrl}" target="_blank" rel="noopener">FlightAware 운항 현황</a>
      </div>`;
  }
  liveBox.innerHTML = statusHtml;
}

function renderInfoFlightPanel() {
  const wrap = $('info-flight-skd-list');
  const routeTabs = $('info-flight-route-tabs');
  const chipsWrap = $('info-flight-quick-chips');
  if (routeTabs) {
    routeTabs.innerHTML = '';
    for (const rt of MAJOR_FLIGHT_ROUTES) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `route-tab-pill${state.selectedFlightRoute === rt.id ? ' active' : ''}`;
      b.textContent = state.lang === 'vi' ? rt.labelVi : state.lang === 'en' ? rt.labelEn : rt.label;
      b.addEventListener('click', () => {
        state.selectedFlightRoute = rt.id;
        renderInfoFlightPanel();
      });
      routeTabs.appendChild(b);
    }
  }
  if (chipsWrap) {
    const rt = MAJOR_FLIGHT_ROUTES.find((r) => r.id === state.selectedFlightRoute) || MAJOR_FLIGHT_ROUTES[1];
    chipsWrap.innerHTML = '';
    for (const c of rt.codes) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `chip-action-btn ${c.startsWith('VJ') ? 'blue' : ''}`;
      b.textContent = c;
      b.addEventListener('click', () => trackFlightCode(c));
      chipsWrap.appendChild(b);
    }
  }
  if (!wrap) return;
  const today = getTodayStr();
  const flights = activeSchedules()
    .filter((s) => s.kind === 'flight' && s.date >= today)
    .sort((a, b) => (a.date + (a.startTime || '')).localeCompare(b.date + (b.startTime || '')))
    .slice(0, 6);
  wrap.innerHTML = '';
  if (!flights.length) {
    wrap.innerHTML = `<div class="muted-small">${trKo(state.lang, '일정에 등록된 예정 비행편이 없습니다. 아래 5대 주요 항로나 편명을 직접 눌러 바로 조회하세요.', 'Chưa có chuyến bay sắp tới trong lịch. Chọn tuyến hoặc nhập mã chuyến bay bên dưới.', 'No upcoming flights in schedule. Select a major route or enter any airline code below.')}</div>`;
    return;
  }
  for (const fl of flights) {
    const code = normalizeVjCode(fl.flightNo || fl.title || '');
    const row = document.createElement('div');
    row.className = 'info-flight-skd-row';
    row.innerHTML = `<div class="info-flight-skd-meta"><strong>${escapeHtml(fl.title || code)}</strong><span>${escapeHtml(fl.date)}${fl.startTime ? ` · ${escapeHtml(fl.startTime)}${fl.endTime ? ` → ${escapeHtml(fl.endTime)}` : ''}` : ''}</span></div>`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'waterdrop-pill sm';
    btn.textContent = trKo(state.lang, '실시간 추적', 'Theo dõi', 'Track Live');
    btn.addEventListener('click', () => trackFlightCode(code));
    row.appendChild(btn);
    wrap.appendChild(row);
  }
}

function renderInfoExpensePanel() {
  if (!Array.isArray(state.data.expenses)) state.data.expenses = [];
  const catSel = $('exp-cat-select');
  if (catSel) {
    const prevVal = catSel.value || 'food';
    catSel.innerHTML = '';
    for (const c of EXPENSE_CATEGORIES) {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = catDisplayLabel(EXPENSE_CATEGORIES, c.id, state.lang);
      catSel.appendChild(opt);
    }
    catSel.value = prevVal;
  }
  const dateIn = $('exp-date-input');
  if (dateIn && !dateIn.value) dateIn.value = getTodayStr();

  const todayStr = getTodayStr();
  const monthPrefix = `${state.expYear}-${String(state.expMonth).padStart(2, '0')}`;
  $('exp-month-title').textContent = state.lang === 'vi'
    ? `Tổng chi tháng ${state.expMonth}/${state.expYear} (KRW)`
    : state.lang === 'en'
      ? `Spending ${state.expMonth}/${state.expYear} (KRW eq.)`
      : `${state.expYear}년 ${state.expMonth}월 총 지출 (원화 환산)`;

  const fxToday = state.data?.fxCache?.today || null;
  const allExp = state.data.expenses.filter((e) => e && !e.deleted);
  const todayExp = allExp.filter((e) => e.date === todayStr);
  const monthExp = allExp.filter((e) => (e.date || '').startsWith(monthPrefix))
    .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || 0) - (a.createdAt || 0));

  const todayKrw = Math.round(todayExp.reduce((s, e) => s + convertToKrw(e.amount, e.currency, fxToday), 0));
  const monthKrw = Math.round(monthExp.reduce((s, e) => s + convertToKrw(e.amount, e.currency, fxToday), 0));
  $('exp-today-krw').textContent = `${fmtNum(todayKrw)} 원`;
  $('exp-month-krw').textContent = `${fmtNum(monthKrw)} 원`;

  const byCur = { KRW: 0, VND: 0, USD: 0, THB: 0 };
  for (const e of monthExp) {
    if (byCur[e.currency] !== undefined) byCur[e.currency] += Number(e.amount) || 0;
  }
  const curParts = Object.entries(byCur).filter(([, v]) => v > 0).map(([c, v]) => fmtCurrencyAmount(v, c));
  $('exp-currency-breakdown').textContent = curParts.length
    ? curParts.join(' · ')
    : trKo(state.lang, '이번 달 기록된 지출이 없습니다.', 'Chưa có chi tiêu trong tháng này.', 'No expenses logged this month.');

  const barsWrap = $('exp-cat-bars');
  barsWrap.innerHTML = '';
  const catSums = EXPENSE_CATEGORIES.map((c) => {
    const sum = Math.round(monthExp.filter((e) => e.category === c.id).reduce((s, e) => s + convertToKrw(e.amount, e.currency, fxToday), 0));
    return { ...c, labelDisp: catDisplayLabel(EXPENSE_CATEGORIES, c.id, state.lang), sum };
  }).filter((x) => x.sum > 0).sort((a, b) => b.sum - a.sum);
  if (!catSums.length) {
    barsWrap.innerHTML = `<div class="muted-small">${trKo(state.lang, '지출을 기록하면 항목별 비중이 막대로 표시됩니다.', 'Biểu đồ tỷ trọng sẽ hiện sau khi bạn ghi chi tiêu.', 'Category breakdown appears once you log expenses.')}</div>`;
  } else {
    for (const c of catSums) {
      const pct = monthKrw > 0 ? Math.min(100, Math.round((c.sum / monthKrw) * 100)) : 0;
      const row = document.createElement('div');
      row.className = 'exp-cat-bar-row';
      row.innerHTML = `
        <div class="exp-cat-bar-head"><span>${escapeHtml(c.labelDisp)}</span><strong>${fmtNum(c.sum)} ${trKo(state.lang, '원', 'KRW', 'KRW')} (${pct}%)</strong></div>
        <div class="exp-cat-track"><div class="exp-cat-fill" style="width:${pct}%;background:${c.color};"></div></div>`;
      barsWrap.appendChild(row);
    }
  }

  $('exp-list-count').textContent = `${monthExp.length}${tStr(state.lang, 'count_items', '건')}`;
  const listEl = $('exp-list');
  listEl.innerHTML = '';
  if (!monthExp.length) {
    listEl.innerHTML = `<div class="muted-small">${trKo(state.lang, '아직 기록된 지출이 없습니다. 위 칸에 금액을 넣고 ‘지출 기록’을 눌러 보세요.', 'Chưa có khoản chi nào. Nhập số tiền ở trên rồi nhấn Ghi chi tiêu.', 'No expenses yet. Enter an amount above and tap Add Expense.')}</div>`;
    return;
  }
  for (const e of monthExp) {
    const cat = EXPENSE_CATEGORIES.find((c) => c.id === e.category) || EXPENSE_CATEGORIES[4];
    const catLbl = catDisplayLabel(EXPENSE_CATEGORIES, cat.id, state.lang);
    const krwEq = Math.round(convertToKrw(e.amount, e.currency, fxToday));
    const row = document.createElement('div');
    row.className = 'info-record-row';
    row.innerHTML = `
      <span class="info-rec-dot" style="background:${cat.color};"></span>
      <div class="info-rec-body">
        <strong>${escapeHtml(e.memo || catLbl)}</strong>
        <span>${escapeHtml(e.date)} · ${escapeHtml(catLbl)}</span>
      </div>
      <div class="info-rec-val">
        <strong>${escapeHtml(fmtCurrencyAmount(e.amount, e.currency))}</strong>
        ${e.currency !== 'KRW' ? `<span>≈ ${fmtNum(krwEq)}원</span>` : ''}
      </div>`;
    row.appendChild(makeMoreDotsButton(trKo(state.lang, '더보기', 'Thêm tùy chọn', 'More actions'), () => [
      {
        label: trKo(state.lang, '금액 · 내용 수정', 'Sửa số tiền · ghi chú', 'Edit Expense'),
        onClick: () => {
          if ($('exp-date-input')) $('exp-date-input').value = e.date || getTodayStr();
          if ($('exp-cat-select')) $('exp-cat-select').value = e.category || 'etc';
          if ($('exp-cur-select')) $('exp-cur-select').value = e.currency || 'KRW';
          if ($('exp-amt-input')) $('exp-amt-input').value = e.amount || '';
          if ($('exp-memo-input')) $('exp-memo-input').value = e.memo || '';
          e.deleted = true;
          e.updatedAt = Date.now();
          markDirty(true, { fullSync: true });
          renderInfoExpensePanel();
          $('exp-amt-input')?.focus();
        },
      },
      {
        label: trKo(state.lang, '지출 내역 삭제', 'Xóa khoản chi', 'Delete Expense'),
        danger: true,
        sepBefore: true,
        onClick: () => {
          e.deleted = true;
          e.updatedAt = Date.now();
          markDirty(true, { fullSync: true });
          renderInfoExpensePanel();
          showToast(trKo(state.lang, '지출 내역을 삭제했습니다.', 'Đã xóa khoản chi.', 'Expense deleted.'));
        },
      },
    ]));
    listEl.appendChild(row);
  }
}

function addMealLogEntry(name, kcal, foodGroup = '', tags = null) {
  if (!Array.isArray(state.data.mealLogs)) state.data.mealLogs = [];
  const slotLbl = catDisplayLabel(MEAL_SLOTS, state.calMealSlot || 'snack', state.lang);
  state.data.mealLogs.unshift({
    id: uid('meal'),
    date: state.calLogDate || getTodayStr(),
    mealType: state.calMealSlot || 'snack',
    foodName: name,
    foodGroup: foodGroup || '',
    tags: Array.isArray(tags) && tags.length ? tags : inferFoodTags(name),
    kcal,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  });
  markDirty(true, { fullSync: true });
  renderInfoCaloriePanel();
  showToast(`영양관리 (${slotLbl}): ${name} (${fmtNum(kcal)} kcal)`);
}

function renderInfoCaloriePanel() {
  if (!Array.isArray(state.data.mealLogs)) state.data.mealLogs = [];
  const todayStr = getTodayStr();
  const targetDate = state.calLogDate || todayStr;
  const prefs = state.data.prefs || {};
  const profile = prefs.childProfile || { age: '', heightCm: '', weightKg: '' };

  const allMeals = state.data.mealLogs.filter((m) => m && !m.deleted);
  const dayMeals = allMeals.filter((m) => m.date === targetDate)
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  const savedGoal = Math.max(500, Number(prefs.dailyCalorieGoal) || 1800);
  const analysis = analyzeChildNutrition(profile, dayMeals, savedGoal, state.lang);
  const goal = analysis.goal;
  const totalKcal = analysis.totalKcal;
  const pct = Math.round((totalKcal / goal) * 100);
  const barW = Math.min(100, pct);

  const profPill = $('nutri-profile-pill-label');
  if (profPill) {
    profPill.textContent = analysis.hasProfile
      ? `${profile.age}${trKo(state.lang, '세', 't', 'y')} · ${profile.heightCm}cm · ${profile.weightKg}kg`
      : trKo(state.lang, '신체 기준 입력', 'Nhập số đo', 'Body Profile');
  }
  const goalIn = $('cal-goal-input');
  if (goalIn && document.activeElement !== goalIn) goalIn.value = goal;
  const ageIn = $('nutri-age-input');
  const hIn = $('nutri-height-input');
  const wIn = $('nutri-weight-input');
  if (ageIn && document.activeElement !== ageIn) ageIn.value = profile.age || '';
  if (hIn && document.activeElement !== hIn) hIn.value = profile.heightCm || '';
  if (wIn && document.activeElement !== wIn) wIn.value = profile.weightKg || '';

  const isToday = targetDate === todayStr;
  const [ty, tm, td] = targetDate.split('-').map(Number);
  if ($('cal-date-label')) {
    $('cal-date-label').textContent = isToday
      ? (state.lang === 'vi' ? `Hôm nay (${td}/${tm})` : state.lang === 'en' ? `Today (${tm}/${td})` : `${tm}. ${td} (${trKo(state.lang, '오늘', 'Hôm nay', 'Today')})`)
      : `${tm}. ${td}`;
  }
  if ($('cal-log-heading')) {
    $('cal-log-heading').textContent = isToday
      ? trKo(state.lang, '오늘 식단표 (4끼)', 'Thực đơn hôm nay', "Today's 4-Meal Diary")
      : `${tm}.${td}`;
  }
  if ($('cal-total-num')) $('cal-total-num').textContent = fmtNum(totalKcal);
  if ($('cal-goal-denom')) $('cal-goal-denom').textContent = `/ ${fmtNum(goal)} kcal`;
  if ($('cal-pct-badge')) $('cal-pct-badge').textContent = `${pct}%`;

  const fill = $('cal-progress-fill');
  if (fill) {
    fill.style.width = `${barW}%`;
    fill.className = `cal-progress-fill${pct > 105 ? ' over' : pct >= 80 ? ' good' : pct >= 40 ? ' mid' : ' low'}`;
  }
  const badge = $('nutri-bmi-badge');
  if (badge) {
    badge.className = `nutri-bmi-badge ${analysis.statusTone}`;
    badge.textContent = analysis.statusLabel;
  }
  if ($('nutri-profile-summary')) $('nutri-profile-summary').textContent = analysis.profileSummary;

  const balWrap = $('nutri-balance-pills');
  if (balWrap) {
    const carbStatus = analysis.carbCnt > 0 ? trKo(state.lang, '적정', 'Đủ', 'Good') : trKo(state.lang, '대기', 'Chờ', '—');
    const protOk = analysis.proteinCnt >= 1;
    const calcVegOk = analysis.calciumCnt >= 1 && analysis.vegCnt >= 1;
    balWrap.innerHTML = `
      <div class="nutri-bal-cell"><span>${trKo(state.lang, '탄수화물', 'Tinh bột', 'Carbs')}</span><strong class="${analysis.friedSaltyCnt >= 2 ? 'warn' : 'ok'}">${carbStatus}</strong></div>
      <div class="nutri-bal-cell"><span>${trKo(state.lang, '단백질', 'Đạm', 'Protein')}</span><strong class="${protOk ? 'ok' : 'low'}">${protOk ? trKo(state.lang, '적정', 'Đủ', 'Good') : trKo(state.lang, '부족', 'Thiếu', 'Low')}</strong></div>
      <div class="nutri-bal-cell"><span>${trKo(state.lang, '칼슘 · 채소', 'Canxi · Rau', 'Calcium · Veg')}</span><strong class="${calcVegOk ? 'ok' : 'warn'}">${calcVegOk ? trKo(state.lang, '적정', 'Đủ', 'Good') : trKo(state.lang, '보충', 'Cần thêm', 'Add')}</strong></div>`;
  }
  const advEl = $('nutri-daily-advice');
  if (advEl) advEl.textContent = analysis.dailyAdvice;
  const recoWrap = $('nutri-reco-chips');
  if (recoWrap) {
    recoWrap.innerHTML = '';
    for (const r of (analysis.recommendedFoods || []).slice(0, 3)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nutri-reco-chip';
      const rDisp = r.displayName || foodDisplayName(r.name, state.lang);
      btn.textContent = `+ ${rDisp} ${fmtNum(r.kcal)}`;
      btn.addEventListener('click', () => addMealLogEntry(r.name, r.kcal, r.group, r.tags));
      recoWrap.appendChild(btn);
    }
  }

  if ($('cal-log-count')) $('cal-log-count').textContent = `${dayMeals.length}${tStr(state.lang, 'count_items', '건')}`;
  const tableEl = $('nutri-four-meal-table');
  if (tableEl) {
    tableEl.innerHTML = '';
    for (const slot of MEAL_SLOTS) {
      const slotMeals = dayMeals.filter((m) => (m.mealType || 'snack') === slot.id);
      const slotKcal = slotMeals.reduce((s, m) => s + (Number(m.kcal) || 0), 0);
      const row = document.createElement('div');
      row.className = 'nutri-meal-row';

      const slotCol = document.createElement('div');
      slotCol.className = 'nutri-slot-col';
      slotCol.textContent = catDisplayLabel(MEAL_SLOTS, slot.id, state.lang);

      const foodCol = document.createElement('div');
      foodCol.className = 'nutri-food-col';
      if (!slotMeals.length) {
        const em = document.createElement('div');
        em.className = 'nutri-slot-sub';
        em.textContent = trKo(state.lang, '기록 없음', 'Chưa ghi', 'No entry');
        foodCol.appendChild(em);
      } else {
        for (const m of slotMeals) {
          const ln = document.createElement('div');
          ln.className = 'nutri-entry-line';
          const nameSpan = document.createElement('span');
          nameSpan.textContent = `${foodDisplayName(m.foodName || '', state.lang)} (${fmtNum(m.kcal)})`;
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'nutri-entry-del';
          del.textContent = '×';
          del.addEventListener('click', () => {
            m.deleted = true;
            m.updatedAt = Date.now();
            markDirty(true, { fullSync: true });
            renderInfoCaloriePanel();
          });
          ln.append(nameSpan, del);
          foodCol.appendChild(ln);
        }
        const sub = document.createElement('div');
        sub.className = 'nutri-slot-sub';
        sub.textContent = `${fmtNum(slotKcal)} kcal`;
        foodCol.appendChild(sub);
      }

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'nutri-slot-add-btn';
      addBtn.textContent = '+';
      addBtn.setAttribute('aria-label', `${catDisplayLabel(MEAL_SLOTS, slot.id, state.lang)} 추가`);
      addBtn.addEventListener('click', () => openNutriMealModal(slot.id));

      row.append(slotCol, foodCol, addBtn);
      tableEl.appendChild(row);
    }
  }
  renderNutriModalMenuGrid();
}

function renderNutriModalMenuGrid() {
  document.querySelectorAll('#cal-slot-bar [data-mealslot]').forEach((b) => {
    b.classList.toggle('active', b.dataset.mealslot === state.calMealSlot);
    b.textContent = catDisplayLabel(MEAL_SLOTS, b.dataset.mealslot, state.lang);
  });
  document.querySelectorAll('#cal-group-bar [data-foodgrp]').forEach((b) => {
    b.classList.toggle('active', b.dataset.foodgrp === state.calFoodGroup);
    b.textContent = foodGroupDisplay(b.dataset.foodgrp, state.lang);
  });
  const chipsWrap = $('cal-preset-chips');
  if (!chipsWrap) return;
  chipsWrap.innerHTML = '';
  const q = String(state.calSearchQuery || '').trim().toLowerCase();
  const baseList = q
    ? FOOD_CALORIE_PRESETS.filter((f) =>
        f.name.toLowerCase().includes(q) ||
        (f.nameVi || '').toLowerCase().includes(q) ||
        (f.nameEn || '').toLowerCase().includes(q))
    : FOOD_CALORIE_PRESETS.filter((f) => f.group === (state.calFoodGroup || '한식'));
  const grid = document.createElement('div');
  grid.className = 'nutri-cat-items-grid';
  for (const f of baseList) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cal-preset-chip';
    btn.textContent = `${foodDisplayName(f, state.lang)} · ${f.kcal} kcal`;
    btn.addEventListener('click', () => {
      addMealLogEntry(f.name, f.kcal, f.group, f.tags);
      closeModal('nutri-meal-modal');
    });
    grid.appendChild(btn);
  }
  if (!baseList.length) {
    const em = document.createElement('div');
    em.className = 'muted-small';
    em.textContent = trKo(state.lang, '검색 결과가 없습니다. 위 추가 버튼을 눌러 직접 기록하세요.', 'Không tìm thấy món. Nhấn Thêm để tự lưu.', 'No dishes matched. Tap Add to log custom.');
    chipsWrap.appendChild(em);
    return;
  }
  chipsWrap.appendChild(grid);
}

function openNutriMealModal(slotId = 'breakfast') {
  state.calMealSlot = slotId || 'breakfast';
  state.calSearchQuery = '';
  if (!state.calFoodGroup) state.calFoodGroup = '한식';
  if ($('cal-food-input')) $('cal-food-input').value = '';
  if ($('cal-kcal-input')) $('cal-kcal-input').value = '';
  renderNutriModalMenuGrid();
  openModal('nutri-meal-modal');
}

function renderInfoPane() {
  const tab = state.infoSubTab || state.data?.prefs?.infoSubTab || 'fx';
  document.querySelectorAll('#home-info-pane [data-infotab]').forEach((b) => {
    b.classList.toggle('active', b.dataset.infotab === tab);
  });
  $('info-panel-fx')?.classList.toggle('hidden', tab !== 'fx');
  $('info-panel-flight')?.classList.toggle('hidden', tab !== 'flight');
  $('info-panel-expense')?.classList.toggle('hidden', tab !== 'expense');
  $('info-panel-calorie')?.classList.toggle('hidden', tab !== 'calorie');
  if (tab === 'fx') renderInfoFxPanel();
  else if (tab === 'flight') renderInfoFlightPanel();
  else if (tab === 'expense') renderInfoExpensePanel();
  else if (tab === 'calorie') renderInfoCaloriePanel();
}

function bindInfoPaneEvents() {
  document.querySelectorAll('#home-info-pane [data-infotab]').forEach((b) => {
    b.addEventListener('click', () => {
      state.infoSubTab = b.dataset.infotab;
      if (state.data?.prefs) state.data.prefs.infoSubTab = state.infoSubTab;
      markDirty(true);
      renderInfoPane();
    });
  });

  // ① FX & Converter
  $('info-fx-refresh-btn')?.addEventListener('click', () => refreshFxRates(true));
  $('fx-calc-krw')?.addEventListener('input', () => updateFxConverterFrom('KRW'));
  $('fx-calc-usd')?.addEventListener('input', () => updateFxConverterFrom('USD'));
  $('fx-calc-vnd')?.addEventListener('input', () => updateFxConverterFrom('VND'));
  $('fx-calc-thb')?.addEventListener('input', () => updateFxConverterFrom('THB'));
  $('fx-target-save-btn')?.addEventListener('click', () => {
    const buyVal = Math.max(0, Number($('fx-target-buy-krw')?.value) || 0);
    const sellVal = Math.max(0, Number($('fx-target-sell-krw')?.value) || 0);
    state.data.prefs.fxBuyKrw = buyVal;
    state.data.prefs.fxSellKrw = sellVal;
    markDirty(true, { fullSync: true });
    renderInfoFxPanel();
    showToast('달러 매수 · 매도 기준가를 저장했습니다. 브리핑에 바로 반영됩니다.');
  });

  // ② Flight Tracking
  $('info-flight-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    trackFlightCode($('info-flight-input')?.value || '');
  });
  document.querySelectorAll('#info-flight-quick-chips [data-trackcode]').forEach((b) => {
    b.addEventListener('click', () => trackFlightCode(b.dataset.trackcode));
  });

  // ③ Multi-Currency Expense Ledger
  $('exp-prev-month-btn')?.addEventListener('click', () => {
    state.expMonth -= 1;
    if (state.expMonth < 1) { state.expMonth = 12; state.expYear -= 1; }
    renderInfoExpensePanel();
  });
  $('exp-next-month-btn')?.addEventListener('click', () => {
    state.expMonth += 1;
    if (state.expMonth > 12) { state.expMonth = 1; state.expYear += 1; }
    renderInfoExpensePanel();
  });
  $('info-expense-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const amt = parseFloat($('exp-amt-input')?.value || '');
    if (!Number.isFinite(amt) || amt <= 0) {
      showToast('지출 금액을 정확히 입력해 주세요.');
      return;
    }
    const date = $('exp-date-input')?.value || getTodayStr();
    const category = $('exp-cat-select')?.value || 'food';
    const currency = $('exp-cur-select')?.value || 'KRW';
    const memo = ($('exp-memo-input')?.value || '').trim();
    if (!Array.isArray(state.data.expenses)) state.data.expenses = [];
    state.data.expenses.unshift({
      id: uid('exp'),
      date,
      category,
      currency,
      amount: amt,
      memo,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    const [yy, mm] = date.split('-').map(Number);
    if (yy && mm) { state.expYear = yy; state.expMonth = mm; }
    $('exp-amt-input').value = '';
    $('exp-memo-input').value = '';
    markDirty(true, { fullSync: true });
    renderInfoExpensePanel();
    showToast(`지출 기록됨: ${fmtCurrencyAmount(amt, currency)}`);
  });

  // ④ Nutrition Manager & Growth Recommendation (#121 #122 #123)
  const applyChildProfile = (applyGoal = false) => {
    const ageVal = ($('nutri-age-input')?.value || '').trim();
    const hVal = ($('nutri-height-input')?.value || '').trim();
    const wVal = ($('nutri-weight-input')?.value || '').trim();
    if (!state.data.prefs) state.data.prefs = {};
    state.data.prefs.childProfile = { age: ageVal, heightCm: hVal, weightKg: wVal };
    const check = analyzeChildNutrition(state.data.prefs.childProfile, [], state.data.prefs.dailyCalorieGoal);
    if (applyGoal && check.hasProfile && check.recommendedKcal > 0) {
      state.data.prefs.dailyCalorieGoal = check.recommendedKcal;
      markDirty(true, { fullSync: true });
      renderInfoCaloriePanel();
      showToast(`신체 기준 권장 목표 ${fmtNum(check.recommendedKcal)} kcal · 맞춤 추천을 적용했습니다.`);
      return;
    }
    markDirty(true, { fullSync: true });
    renderInfoCaloriePanel();
    if (applyGoal && !check.hasProfile) {
      showToast('나이(1~200세), 키(50~250cm), 몸무게(5~250kg)를 모두 입력해 주세요.');
    }
  };
  $('nutri-profile-apply-btn')?.addEventListener('click', () => applyChildProfile(true));
  ['nutri-age-input', 'nutri-height-input', 'nutri-weight-input'].forEach((id) => {
    $(id)?.addEventListener('change', () => applyChildProfile(false));
  });

  const shiftCalDay = (delta) => {
    const [yy, mm, dd] = (state.calLogDate || getTodayStr()).split('-').map(Number);
    const dt = new Date(yy, mm - 1, dd + delta);
    state.calLogDate = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
    renderInfoCaloriePanel();
  };
  $('cal-prev-day-btn')?.addEventListener('click', () => shiftCalDay(-1));
  $('cal-next-day-btn')?.addEventListener('click', () => shiftCalDay(1));
  $('cal-goal-input')?.addEventListener('change', (e) => {
    const g = Math.max(500, Math.min(5000, Math.round(Number(e.target.value) || 1800)));
    state.data.prefs.dailyCalorieGoal = g;
    markDirty(true, { fullSync: true });
    renderInfoCaloriePanel();
  });
  document.querySelectorAll('#cal-slot-bar [data-mealslot]').forEach((b) => {
    b.addEventListener('click', () => {
      state.calMealSlot = b.dataset.mealslot;
      renderNutriModalMenuGrid();
    });
  });
  document.querySelectorAll('#cal-group-bar [data-foodgrp]').forEach((b) => {
    b.addEventListener('click', () => {
      const grp = b.dataset.foodgrp;
      state.calFoodGroup = grp;
      state.calSearchQuery = '';
      renderNutriModalMenuGrid();
    });
  });
  $('cal-food-input')?.addEventListener('input', (e) => {
    const q = (e.target.value || '').trim().toLowerCase();
    if (!q || $('cal-kcal-input').value) return;
    const matched = FOOD_CALORIE_PRESETS.find((f) => f.name.toLowerCase().includes(q) || q.includes(f.name.split(' ')[0].toLowerCase()));
    if (matched) $('cal-kcal-input').value = matched.kcal;
    state.calSearchQuery = q;
    renderNutriModalMenuGrid();
  });
  $('info-cal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    let name = ($('cal-food-input')?.value || '').trim();
    let kcal = Math.round(parseFloat($('cal-kcal-input')?.value || '') || 0);
    if (!name) {
      const slotLbl = catDisplayLabel(MEAL_SLOTS, state.calMealSlot || 'snack', state.lang);
      const now = new Date();
      name = `${slotLbl} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    }
    const matchedPreset = FOOD_CALORIE_PRESETS.find((f) =>
      f.name.toLowerCase() === name.toLowerCase() ||
      (f.nameVi && f.nameVi.toLowerCase() === name.toLowerCase()) ||
      (f.nameEn && f.nameEn.toLowerCase() === name.toLowerCase())
    );
    if (kcal <= 0) kcal = matchedPreset?.kcal || 350;
    addMealLogEntry(matchedPreset ? matchedPreset.name : name, kcal, matchedPreset?.group || '직접 입력', matchedPreset?.tags || inferFoodTags(name));
    $('cal-food-input').value = '';
    $('cal-kcal-input').value = '';
    state.calSearchQuery = '';
    closeModal('nutri-meal-modal');
  });
}

function applyCleanPrivacyIsolationUI() {
  if (!IS_CLEAN_STANDALONE) return;
  const hideIds = [
    'sync-gcal-pull-btn',
    'sync-copy-feed-btn',
    'roster-send-inbox-btn',
    'nlm-sync-server-btn',
    'sandbox-open-lan',
    'sandbox-open-tunnel',
    'mic-https-banner',
  ];
  for (const id of hideIds) {
    $(id)?.classList.add('hidden');
  }
  document.querySelectorAll('#calendar-sync-modal a[href*="calendar.google.com"]').forEach((el) => {
    el.classList.add('hidden');
  });
  const syncTitle = $('calendar-sync-modal')?.querySelector('.rec-guide-card strong');
  if (syncTitle) {
    syncTitle.textContent = trKo(
      state.lang,
      '1. 사생활 보호 모드 (외부 계정 연결 차단됨)',
      '1. Chế độ riêng tư (Đã chặn tài khoản ngoài)',
      '1. Privacy Mode (External Sync Blocked)'
    );
  }
  const syncNote = $('calendar-sync-modal')?.querySelector('.rec-guide-card .muted-small');
  if (syncNote) {
    syncNote.textContent = trKo(
      state.lang,
      '이 수첩은 개인 전용이라 다른 사람의 구글 캘린더나 외부 컴퓨터와 연결되지 않습니다. 아래 파일(.ics)로만 내 일정을 따로 백업·불러오기 할 수 있습니다.',
      'Sổ tay này chỉ lưu trên máy của bạn và không kết nối Google Calendar của người khác. Dùng tệp (.ics) bên dưới để sao lưu.',
      'This notebook is private to your device and never connects to someone else’s Google Calendar. Use .ics files below to back up.'
    );
  }
  const badge = $('clean-privacy-badge');
  if (badge) badge.classList.remove('hidden');
  const guideBtn = $('clean-show-ios-guide-btn');
  if (guideBtn) {
    guideBtn.classList.toggle('hidden', !IS_STRICT_DEVICE_ONLY);
    if (!guideBtn.dataset.bound) {
      guideBtn.dataset.bound = '1';
      guideBtn.addEventListener('click', () => {
        closeModal('notebooklm-modal');
        try { sessionStorage.removeItem('sunny_ios_coach_dismissed'); } catch (_) {}
        showIosInstallCoach(true);
      });
    }
  }
}

let _iosCoachMode = 'ipad';

function detectIosBrowserEnv() {
  let params;
  try { params = new URLSearchParams(location.search); } catch (_) { params = new URLSearchParams(); }
  const forceGuide = params.get('guide');
  const forceInapp = params.get('inapp') === '1';
  const ua = navigator.userAgent || '';
  const isIphone = forceGuide === 'iphone' || /iPhone|iPod/i.test(ua);
  const isIpad = forceGuide === 'ipad' || /iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const isIos = isIphone || isIpad || forceGuide === '1';
  const isKnownInApp = /KAKAOTALK|Zalo|Pinterest|FBAN|FBAV|Instagram|Line\/|MicroMessenger|NAVER|DaumApps/i.test(ua);
  const isIosMissingSafari = (/iPhone|iPod|iPad/i.test(ua)) && !/Safari/i.test(ua);
  const isInApp = forceInapp || (isIos && (isKnownInApp || isIosMissingSafari));
  const mode = isInApp ? 'inapp' : (isIphone && forceGuide !== 'ipad' ? 'iphone' : 'ipad');
  return { isIos, isIphone, isIpad, isInApp, forceGuide, mode };
}

function updateIosCoachLanguage() {
  const coach = $('ios-install-coach');
  if (!coach) return;
  const lang = state.lang === 'vi' ? 'vi' : state.lang === 'en' ? 'en' : 'ko';
  document.querySelectorAll('#ios-install-coach .ios-lang-pill').forEach((b) => {
    b.classList.toggle('active', b.dataset.coachlang === lang);
  });

  const copy = {
    vi: {
      heading: _iosCoachMode === 'inapp' ? 'Mở bằng Safari trước!' : 'Cài sổ tay ra màn hình chính',
      sub: _iosCoachMode === 'inapp' ? 'Trình duyệt trong app không có nút cài' : 'Không cần vào Cài đặt!',
      arrowTop: _iosCoachMode === 'inapp' ? '⬆️ Nhấn [•••] ở trên!' : '⬆️ Nhấn nút này!',
      arrowBottom: '⬇️ Nhấn [⬆️] ở dưới!',
      s1_inapp: 'Nhấn [•••] ở góc trên bên phải → chọn [Mở bằng Safari]',
      s2_inapp: 'Khi mở trong Safari, nhấn nút Chia sẻ [⬆️]',
      s3_inapp: 'Chọn [⌄ Thêm] → [Thêm vào MH chính] → [Thêm]!',
      s1_ipad: 'Nhấn nút [⬆️] ở góc trên bên phải',
      s1_iphone: 'Nhấn nút [⬆️] ở giữa cạnh dưới màn hình',
      s2: 'Nhấn nút tròn [⌄ Thêm] ở góc dưới phải khung mở ra',
      s3: 'Chọn [Thêm vào MH chính] → [Thêm] là xong!',
      copyBtn: '📋 Sao chép liên kết để dán vào Safari',
      priv: '🔒 Mọi ghi chú, lịch và ghi âm chỉ lưu riêng trên máy của bạn',
      later: 'Dùng ngay, cài đặt sau',
    },
    en: {
      heading: _iosCoachMode === 'inapp' ? 'Open in Safari first!' : 'Add App to Home Screen',
      sub: _iosCoachMode === 'inapp' ? 'In-app browsers cannot install apps' : 'No Settings app needed!',
      arrowTop: _iosCoachMode === 'inapp' ? '⬆️ Tap [•••] above!' : '⬆️ Tap here!',
      arrowBottom: '⬇️ Tap [⬆️] below!',
      s1_inapp: 'Tap [•••] at top right → choose [Open in Safari]',
      s2_inapp: 'In Safari, tap the Share [⬆️] button',
      s3_inapp: 'Tap [⌄ More] → [Add to Home Screen] → [Add]!',
      s1_ipad: 'Tap the Share [⬆️] button at top right',
      s1_iphone: 'Tap the Share [⬆️] button at the bottom bar',
      s2: 'Tap [⌄ More] at the bottom right of the popup',
      s3: 'Tap [Add to Home Screen] → [Add] — done!',
      copyBtn: '📋 Copy link to paste in Safari',
      priv: '🔒 All notes, schedules & audio stay private on your device only',
      later: 'Skip for now & start using',
    },
    ko: {
      heading: _iosCoachMode === 'inapp' ? '먼저 Safari로 열어 주세요!' : '내 수첩 앱 바탕화면에 깔기',
      sub: _iosCoachMode === 'inapp' ? '앱 내장 창에서는 설치 메뉴가 없어요' : '설정 앱 없이 바로 추가!',
      arrowTop: _iosCoachMode === 'inapp' ? '⬆️ 위 [•••] 누르기!' : '⬆️ 여기를 눌러요!',
      arrowBottom: '⬇️ 아래 [⬆️] 버튼을 눌러요!',
      s1_inapp: '오른쪽 위 [•••] → [Safari로 열기]를 눌러요',
      s2_inapp: 'Safari가 열리면 [⬆️] 공유 버튼을 눌러요',
      s3_inapp: '[⌄ 더 보기] → [홈 화면에 추가] → [추가] 끝!',
      s1_ipad: '바로 위 오른쪽 [⬆️] 버튼을 눌러요',
      s1_iphone: '화면 맨 아래 [⬆️] 공유 버튼을 눌러요',
      s2: '열린 창 오른쪽 아래 [⌄ 더 보기]를 눌러요',
      s3: '[홈 화면에 추가] → [추가] 누르면 끝!',
      copyBtn: '📋 주소 복사해서 Safari에 붙여넣기',
      priv: '🔒 내가 쓰는 모든 글·일정·녹음은 내 기기에만 비밀로 저장돼요',
      later: '나중에 깔고 지금 바로 쓰기',
    },
  }[lang];

  if ($('ios-coach-heading')) $('ios-coach-heading').textContent = copy.heading;
  if ($('ios-coach-sub')) $('ios-coach-sub').textContent = copy.sub;
  if ($('ios-coach-arrow-top-pill')) $('ios-coach-arrow-top-pill').textContent = copy.arrowTop;
  if ($('ios-coach-arrow-bottom-pill')) $('ios-coach-arrow-bottom-pill').textContent = copy.arrowBottom;
  if ($('ios-coach-step1-text')) {
    $('ios-coach-step1-text').textContent = _iosCoachMode === 'inapp' ? copy.s1_inapp : (_iosCoachMode === 'iphone' ? copy.s1_iphone : copy.s1_ipad);
  }
  if ($('ios-coach-step2-text')) $('ios-coach-step2-text').textContent = _iosCoachMode === 'inapp' ? copy.s2_inapp : copy.s2;
  if ($('ios-coach-step3-text')) $('ios-coach-step3-text').textContent = _iosCoachMode === 'inapp' ? copy.s3_inapp : copy.s3;
  if ($('ios-coach-copy-btn')) {
    $('ios-coach-copy-btn').textContent = copy.copyBtn;
    $('ios-coach-copy-btn').classList.toggle('hidden', _iosCoachMode !== 'inapp');
  }
  if ($('ios-coach-privacy')) $('ios-coach-privacy').textContent = copy.priv;
  if ($('ios-coach-later-btn')) $('ios-coach-later-btn').textContent = copy.later;
}

function showIosInstallCoach(forceShow = false) {
  const coach = $('ios-install-coach');
  if (!coach) return;
  const env = detectIosBrowserEnv();
  const isStandalone = !!window.navigator.standalone || !!window.matchMedia?.('(display-mode: standalone)').matches;
  if (!forceShow) {
    if (!IS_STRICT_DEVICE_ONLY && !env.forceGuide) return;
    if (isStandalone && !env.forceGuide) return;
    if (!env.isIos) return;
    try {
      if (sessionStorage.getItem('sunny_ios_coach_dismissed') === '1') return;
    } catch (_) {}
  }
  _iosCoachMode = env.mode;
  coach.classList.toggle('mode-inapp', env.mode === 'inapp');
  coach.classList.toggle('mode-iphone', env.mode === 'iphone');
  coach.classList.toggle('mode-ipad', env.mode === 'ipad');
  updateIosCoachLanguage();
  coach.classList.remove('hidden');
}

function initIosInstallCoach() {
  const coach = $('ios-install-coach');
  if (!coach) return;
  const dismiss = () => {
    coach.classList.add('hidden');
    try { sessionStorage.setItem('sunny_ios_coach_dismissed', '1'); } catch (_) {}
  };
  $('ios-coach-close-btn')?.addEventListener('click', dismiss);
  $('ios-coach-later-btn')?.addEventListener('click', dismiss);
  document.querySelectorAll('#ios-install-coach .ios-lang-pill').forEach((b) => {
    b.addEventListener('click', () => {
      const next = b.dataset.coachlang;
      if (!state.data?.prefs) return;
      state.data.prefs.lang = next;
      state.data.prefs.speechLangUserChosen = false;
      applyCurrentLanguage();
      markDirty(true);
      renderHome();
      if (state.filter === 'info') renderInfoPane();
    });
  });
  $('ios-coach-copy-btn')?.addEventListener('click', async () => {
    const cleanUrl = `${location.origin}/clean/?lang=${state.lang}`;
    try { await navigator.clipboard.writeText(cleanUrl); } catch (_) {}
    showToast(trKo(state.lang, '주소를 복사했습니다! Safari 주소창에 붙여넣어 열어 주세요.', 'Đã sao chép liên kết! Dán vào Safari để mở.', 'Link copied! Paste it into Safari.'));
  });
  showIosInstallCoach(false);
}

function updatePcCoachLanguage() {
  const coach = $('pc-install-coach');
  if (!coach) return;
  const lang = state.lang === 'vi' ? 'vi' : state.lang === 'en' ? 'en' : 'ko';
  if ($('pc-coach-heading')) $('pc-coach-heading').textContent = trKo(lang, '이 컴퓨터에 앱으로 바로 설치', 'Cài đặt ứng dụng lên máy tính', 'Install App on This Computer');
  if ($('pc-coach-sub')) $('pc-coach-sub').textContent = trKo(lang, '권한 오류 없이 1초 설치!', 'Không lỗi quyền truy cập!', 'Zero permission warnings!');
  if ($('pc-install-now-btn')) $('pc-install-now-btn').textContent = trKo(lang, '💻 바탕화면 · Dock에 앱으로 바로 설치', '💻 Cài ngay vào Dock / Màn hình', '💻 Install to Dock / Desktop');
  if ($('pc-install-hint')) {
    $('pc-install-hint').textContent = state.deferredInstallPrompt
      ? trKo(lang, '아래 파란 버튼 → [설치] 한 번만 누르면 바로 깔립니다!', 'Nhấn nút xanh bên dưới → [Cài đặt] là xong!', 'Click the blue button below → [Install] to finish!')
      : trKo(lang, 'Chrome/Edge 주소창 오른쪽 [설치] 아이콘을 누르거나, Safari 메뉴 [파일 → Dock에 추가]를 누르세요.', 'Nhấn biểu tượng Cài đặt trên thanh địa chỉ Chrome/Edge, hoặc Safari: Tệp → Thêm vào Dock.', 'Click the Install icon in Chrome/Edge address bar, or Safari: File → Add to Dock.');
  }
}

function initPcInstallCoach() {
  const coach = $('pc-install-coach');
  if (!coach) return;
  let wantsPc = false;
  try { wantsPc = new URLSearchParams(location.search).get('install_pc') === '1'; } catch (_) {}
  if (!wantsPc) return;
  updatePcCoachLanguage();
  coach.classList.remove('hidden');
  $('pc-coach-close-btn')?.addEventListener('click', () => coach.classList.add('hidden'));
  $('pc-install-now-btn')?.addEventListener('click', async () => {
    if (state.deferredInstallPrompt) {
      try {
        state.deferredInstallPrompt.prompt();
        await state.deferredInstallPrompt.userChoice;
        coach.classList.add('hidden');
      } catch (_) {}
    } else {
      updatePcCoachLanguage();
      showToast(trKo(state.lang, '주소창 오른쪽 설치 아이콘 또는 Safari [파일 → Dock에 추가]를 눌러 주세요.', 'Nhấn biểu tượng Cài đặt trên thanh địa chỉ hoặc Safari [Tệp → Thêm vào Dock].', 'Use the address-bar Install icon or Safari [File → Add to Dock].'), 4000);
    }
  });
}


// ==================== V32: DIARY SPINE, POMODORO, ALARMS, LOCK SCREEN, AUTH SYNC & SELECTIVE SHARING ====================
function syncDiarySpineAndPrefsUI() {
  const hv = $('home-view');
  if (hv) hv.classList.toggle('right-tabs', state.data?.prefs?.tabSide === 'right');
  const f = state.filter;
  const activeTab = (f === 'schedule' || f === 'todo') ? 'cal'
    : (f === 'video' || f === 'voice' || f === 'recordings') ? 'rec'
      : (f === 'study') ? 'study'
        : (f === 'category') ? 'cat'
          : (f === 'golf') ? 'golf'
            : (f === 'info' || f === 'settings') ? 'more'
              : (f === 'dashboard') ? 'todo'
                : 'note';
  document.querySelectorAll('#diary-spine .dtab[data-dtab]').forEach((b) => {
    b.classList.toggle('active', b.dataset.dtab === activeTab);
  });
  document.querySelectorAll('#diary-spine .dtab span').forEach((sp) => {
    sp.classList.toggle('is-hangul', /[가-힣]/.test(sp.textContent || ''));
  });
}

function cloudApiUrl(path) {
  const custom = (state.data?.prefs?.cloudSyncUrl || '').trim().replace(/\/+$/, '');
  if (custom) return custom + path;
  if (!IS_STRICT_DEVICE_ONLY && !IS_LOCAL_APK_SERVER && (location.protocol === 'http:' || location.protocol === 'https:')) {
    return path;
  }
  if (state.resolvedApiBase && state.serverReachable && !IS_LOCAL_APK_SERVER) {
    return state.resolvedApiBase.replace(/\/+$/, '') + path;
  }
  return KNOWN_TUNNEL_BASE + path;
}

function authHeaders(extra = {}) {
  const tok = state.data?.prefs?.authToken || '';
  const h = { 'Content-Type': 'application/json;charset=UTF-8', ...extra };
  if (tok) h.Authorization = `Bearer ${tok}`;
  return h;
}

function isItemSharedOut(itemType, itemId) {
  return (state.outgoingShares || []).some((s) => s.active && s.itemType === itemType && String(s.itemId) === String(itemId));
}

function renderSettingsInlinePane() {
  const p = state.data?.prefs || {};
  const user = p.authUser || null;
  const loggedIn = !!(user && p.authToken);
  const badge = $('auth-status-badge');
  if (badge) {
    badge.className = `nutri-bmi-badge ${loggedIn ? 'good' : 'none'}`;
    badge.textContent = loggedIn ? trKo(state.lang, '동기화 중', 'Đang đồng bộ', 'Synced') : trKo(state.lang, '비로그인', 'Chưa đăng nhập', 'Local only');
  }
  $('auth-logged-out-box')?.classList.toggle('hidden', loggedIn);
  $('auth-logged-in-box')?.classList.toggle('hidden', !loggedIn);
  if (loggedIn && user) {
    if ($('auth-user-avatar')) $('auth-user-avatar').textContent = (user.name || user.email || 'S').slice(0, 1).toUpperCase();
    if ($('auth-user-name')) $('auth-user-name').textContent = user.name || user.email;
    if ($('auth-user-email')) $('auth-user-email').textContent = user.email || '';
    if ($('auth-sync-time')) {
      const locale = state.lang === 'vi' ? 'vi-VN' : state.lang === 'en' ? 'en-US' : 'ko-KR';
      $('auth-sync-time').textContent = state.lastSyncAt
        ? `${trKo(state.lang, '최근 동기화', 'Đồng bộ lúc', 'Last sync')}: ${new Date(state.lastSyncAt).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })}`
        : trKo(state.lang, '연결됨', 'Đã kết nối', 'Connected');
    }
  }
  if ($('auth-google-cid-input') && document.activeElement !== $('auth-google-cid-input')) {
    $('auth-google-cid-input').value = p.googleClientId || '';
  }
  $('pref-mascot-switch')?.setAttribute('aria-checked', p.showMascot !== false ? 'true' : 'false');
  $('pref-brief-switch')?.setAttribute('aria-checked', p.showBriefing !== false ? 'true' : 'false');
  if ($('pref-tabside-label')) {
    $('pref-tabside-label').textContent = p.tabSide === 'right'
      ? `${trKo(state.lang, '오른쪽 탭', 'Bên phải', 'Right')} ›`
      : `${trKo(state.lang, '왼쪽 탭', 'Bên trái', 'Left')} ›`;
  }
  if ($('set-cur-lang-label')) {
    $('set-cur-lang-label').textContent = `${state.lang === 'vi' ? 'Tiếng Việt' : state.lang === 'en' ? 'English' : '한국어'} ›`;
  }
  if ($('set-cur-ver-label')) $('set-cur-ver-label').textContent = `v${APP_VERSION} ›`;
  if ($('set-gcal-status-label')) {
    const isHost = Boolean(user?.isHost);
    const hasGtok = !!(p.googleDriveToken);
    $('set-gcal-status-label').textContent = (hasGtok || (loggedIn && isHost))
      ? `${trKo(state.lang, '자동 연동 중', 'Đang đồng bộ', 'Auto-Sync ON')} ›`
      : `${trKo(state.lang, '연결 대기', 'Chờ kết nối', 'Tap to link')} ›`;
  }
  const inWrap = $('set-incoming-shares');
  if (inWrap) {
    const list = state.incomingShares || [];
    inWrap.innerHTML = '';
    if (!list.length) {
      inWrap.innerHTML = `<div class="muted-small">${trKo(state.lang, '아직 받은 공유 항목이 없습니다.', 'Chưa có mục được chia sẻ.', 'No shared items received.')}</div>`;
    } else {
      for (const sh of list) {
        const row = document.createElement('div');
        row.className = 'set-share-row';
        const info = document.createElement('div');
        info.innerHTML = `<strong>${escapeHtml(sh.title || '')}</strong><div class="muted-small">${escapeHtml(sh.ownerName || sh.ownerEmail || '')} · ${sh.permission === 'edit' ? trKo(state.lang, '함께 수정', 'Cùng sửa', 'Edit') : trKo(state.lang, '보기만 허용', 'Chỉ xem', 'View')}</div>`;
        const more = makeMoreDotsButton(trKo(state.lang, '더보기', 'Thêm tùy chọn', 'More actions'), () => [
          { label: trKo(state.lang, '공유 목록에서 삭제', 'Xóa khỏi danh sách chia sẻ', 'Remove from Shared List'), danger: true, onClick: () => leaveIncomingShare(sh) },
        ]);
        row.append(info, more);
        inWrap.appendChild(row);
      }
    }
  }
  const outWrap = $('set-outgoing-shares');
  if (outWrap) {
    const list = state.outgoingShares || [];
    outWrap.innerHTML = '';
    if (!list.length) {
      outWrap.innerHTML = `<div class="muted-small">${trKo(state.lang, '아직 공유 중인 항목이 없습니다.', 'Chưa chia sẻ mục nào.', 'Not sharing any items yet.')}</div>`;
    } else {
      for (const sh of list) {
        const row = document.createElement('div');
        row.className = 'set-share-row';
        const info = document.createElement('div');
        info.innerHTML = `<strong>${escapeHtml(sh.title || '')}</strong><div class="muted-small">${escapeHtml(sh.shareCode || '')} · ${sh.permission === 'edit' ? trKo(state.lang, '함께 수정', 'Cùng sửa', 'Edit') : trKo(state.lang, '보기만 허용', 'Chỉ xem', 'View')}</div>`;
        const more = makeMoreDotsButton(trKo(state.lang, '더보기', 'Thêm tùy chọn', 'More actions'), () => [
          {
            label: trKo(state.lang, '공유 코드 복사', 'Sao chép mã chia sẻ', 'Copy Share Code'),
            onClick: async () => {
              try { await navigator.clipboard.writeText(sh.shareCode || ''); } catch (_) {}
              showToast(`공유 코드 ${sh.shareCode || ''} 복사됨!`);
            },
          },
          {
            label: trKo(state.lang, '초대 링크 복사', 'Sao chép liên kết mời', 'Copy Invite Link'),
            onClick: async () => {
              const link = `${location.origin}/?share=${encodeURIComponent(sh.shareCode || '')}`;
              try { await navigator.clipboard.writeText(link); } catch (_) {}
              showToast('공유 초대 링크를 복사했습니다.');
            },
          },
          { label: trKo(state.lang, '공유 끄기 (삭제)', 'Tắt chia sẻ', 'Stop Sharing'), danger: true, sepBefore: true, onClick: () => stopShareById(sh.shareId, sh.shareCode) },
        ]);
        row.append(info, more);
        outWrap.appendChild(row);
      }
    }
  }
}

async function syncAccountVaultNow(silent = true) {
  const tok = state.data?.prefs?.authToken;
  if (!tok) return false;
  try {
    const cleanCopy = JSON.parse(JSON.stringify(state.data));
    if (cleanCopy.prefs) {
      delete cleanCopy.prefs.authToken;
      delete cleanCopy.prefs.googleDriveToken;
      delete cleanCopy.prefs.authUser;
    }
    const res = await fetch(cloudApiUrl('/api/sync/state'), {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ state: cleanCopy }),
    });
    if (res.status === 401) {
      state.data.prefs.authToken = '';
      state.data.prefs.authUser = null;
      markDirty(true);
      if (state.filter === 'settings') renderSettingsInlinePane();
      return false;
    }
    if (!res.ok) throw new Error('sync failed');
    const data = await res.json();
    if (data?.ok && data.state) {
      const keepAuth = {
        authToken: state.data.prefs.authToken,
        authUser: state.data.prefs.authUser,
        googleDriveToken: state.data.prefs.googleDriveToken,
        googleClientId: state.data.prefs.googleClientId,
      };
      state.data = mergeAppStates(state.data, data.state);
      Object.assign(state.data.prefs, keepAuth);
      saveState(state.data);
      state.lastSyncAt = Date.now();
      renderHome();
      if (!silent) showToast(trKo(state.lang, '모든 기기 동기화를 마쳤습니다.', 'Đã đồng bộ xong!', 'Synced across devices!'));
      return true;
    }
  } catch (_) {
    if (!silent) showToast(trKo(state.lang, '동기화 서버에 연결하지 못했습니다.', 'Không kết nối được máy chủ đồng bộ.', 'Sync server unreachable.'));
  }
  return false;
}

async function refreshSharedItemsNow() {
  const p = state.data?.prefs || {};
  if (!p.authToken && !(p.joinedShareCodes || []).length && !(state.outgoingShares || []).length) return;
  try {
    const q = encodeURIComponent(p.shareGuestKey || '');
    const res = await fetch(cloudApiUrl(`/api/share/list?guestKey=${q}`), {
      headers: authHeaders(),
    });
    if (!res.ok) return;
    const data = await res.json();
    if (!data?.ok) return;
    state.incomingShares = Array.isArray(data.incoming) ? data.incoming : [];
    state.outgoingShares = Array.isArray(data.outgoing) ? data.outgoing : [];
    // Hydrate incoming shared items directly into recipient Notes / Calendar / Todo / Nutrition views (#151)
    if (state.data) {
      const activeCodes = new Set(state.incomingShares.map((s) => s.shareCode));
      state.data.notes = (state.data.notes || []).filter((n) => !n?._isShared || activeCodes.has(n._shareCode));
      state.data.schedules = (state.data.schedules || []).filter((s) => !s?._isShared || activeCodes.has(s._shareCode));
      state.data.todos = (state.data.todos || []).filter((t) => !t?._isShared || activeCodes.has(t._shareCode));
      state.data.mealLogs = (state.data.mealLogs || []).filter((m) => !m?._isShared || activeCodes.has(m._shareCode));

      for (const sh of state.incomingShares) {
        const meta = { _isShared: true, _shareCode: sh.shareCode, _sharePerm: sh.permission || 'view', _shareOwner: sh.ownerName || sh.ownerEmail || '' };
        if (sh.itemType === 'note' && sh.payload?.note?.id) {
          const nObj = { ...sh.payload.note, ...meta, trashed: false };
          const idx = state.data.notes.findIndex((x) => x.id === nObj.id);
          if (idx >= 0) {
            if ((nObj.updatedAt || 0) >= (state.data.notes[idx].updatedAt || 0)) state.data.notes[idx] = nObj;
          } else {
            state.data.notes.unshift(nObj);
          }
        } else if (sh.itemType === 'schedule' && sh.payload?.id) {
          const sObj = { ...sh.payload, ...meta, deleted: false };
          const idx = state.data.schedules.findIndex((x) => x.id === sObj.id);
          if (idx >= 0) state.data.schedules[idx] = sObj;
          else state.data.schedules.push(sObj);
        } else if (sh.itemType === 'roster' && Array.isArray(sh.payload?.schedules)) {
          for (const rawS of sh.payload.schedules) {
            if (!rawS || !rawS.id) continue;
            const sObj = { ...rawS, ...meta, deleted: false };
            const idx = state.data.schedules.findIndex((x) => x.id === sObj.id);
            if (idx >= 0) state.data.schedules[idx] = sObj;
            else state.data.schedules.push(sObj);
          }
        } else if (sh.itemType === 'todo' && sh.payload?.id) {
          const tObj = { ...sh.payload, ...meta, deleted: false };
          const idx = state.data.todos.findIndex((x) => x.id === tObj.id);
          if (idx >= 0) state.data.todos[idx] = tObj;
          else state.data.todos.push(tObj);
        } else if (sh.itemType === 'nutrition' && Array.isArray(sh.payload?.meals)) {
          for (const rawM of sh.payload.meals) {
            if (!rawM || !rawM.id) continue;
            const mObj = { ...rawM, ...meta, deleted: false };
            const idx = state.data.mealLogs.findIndex((x) => x.id === mObj.id);
            if (idx >= 0) state.data.mealLogs[idx] = mObj;
            else state.data.mealLogs.push(mObj);
          }
        }
      }
      renderHome();
    }
  } catch (_) {}
}

function openShareItemModal(itemType, itemId, title, payload) {
  state.shareTarget = { itemType, itemId: String(itemId), title: title || '공유 항목', payload: payload || {} };
  if ($('share-item-summary')) $('share-item-summary').textContent = title || '공유 항목';
  const existing = (state.outgoingShares || []).find((s) => s.active && s.itemType === itemType && String(s.itemId) === String(itemId));
  if ($('share-emails-input')) $('share-emails-input').value = existing ? (existing.targetEmails || []).join(', ') : '';
  const perm = existing ? existing.permission : 'edit';
  state.shareDraftPerm = perm;
  document.querySelectorAll('#share-item-modal [data-shareperm]').forEach((b) => {
    b.classList.toggle('active', b.dataset.shareperm === perm);
  });
  const box = $('share-result-box');
  if (existing && box) {
    box.classList.remove('hidden');
    $('share-code-value').textContent = existing.shareCode;
  } else {
    box?.classList.add('hidden');
  }
  openModal('share-item-modal');
}

async function stopShareById(shareId, shareCode) {
  try {
    const res = await fetch(cloudApiUrl('/api/share/stop'), {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ shareId, shareCode, guestKey: state.data?.prefs?.shareGuestKey || '' }),
    });
    if (res.ok) {
      showToast(trKo(state.lang, '공유를 껐습니다.', 'Đã tắt chia sẻ.', 'Sharing stopped.'));
      await refreshSharedItemsNow();
      closeModal('share-item-modal');
      if (state.filter === 'dashboard') renderDashboardPane();
    }
  } catch (_) {
    showToast(trKo(state.lang, '공유 해제를 실패했습니다.', 'Không thể tắt chia sẻ.', 'Failed to stop sharing.'));
  }
}

async function joinShareByCode(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) return;
  try {
    const res = await fetch(cloudApiUrl('/api/share/join'), {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ shareCode: code, guestKey: state.data?.prefs?.shareGuestKey || '' }),
    });
    const data = await res.json();
    if (!res.ok || !data?.ok) {
      if ($('join-share-msg')) $('join-share-msg').textContent = data?.error || '유효하지 않은 코드입니다.';
      return;
    }
    const list = state.data.prefs.joinedShareCodes || [];
    if (!list.includes(code)) list.push(code);
    state.data.prefs.joinedShareCodes = list;
    markDirty(true);
    await refreshSharedItemsNow();
    if ($('join-share-msg')) $('join-share-msg').textContent = `'${data.share.title}' 공유 항목을 연결했습니다!`;
    showToast(trKo(state.lang, `공유 항목 '${data.share.title}'을(를) 받았습니다.`, `Đã nhận mục '${data.share.title}'.`, `Joined '${data.share.title}'.`));
    setTimeout(() => closeModal('join-share-modal'), 650);
  } catch (_) {
    if ($('join-share-msg')) $('join-share-msg').textContent = '서버에 연결하지 못했습니다.';
  }
}

function playGentleChime(freq = 660) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.68);
  } catch (_) {}
}

function renderPomodoroUI() {
  const sec = Math.max(0, state.pomo.remainSec);
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  if ($('pomo-time-display')) $('pomo-time-display').textContent = `${mm}:${ss}`;
  if ($('pomo-phase-label')) $('pomo-phase-label').textContent = state.pomo.phase === 'break' ? 'BREAK' : 'FOCUS';
  if ($('pomo-task-label')) $('pomo-task-label').textContent = state.pomo.taskTitle || trKo(state.lang, '집중 타이머', 'Đồng hồ Pomodoro', 'Pomodoro Timer');
  if ($('pomo-toggle-label')) $('pomo-toggle-label').textContent = state.pomo.running ? trKo(state.lang, '일시정지', 'Tạm dừng', 'Pause') : trKo(state.lang, '시작', 'Bắt đầu', 'Start');
  const ring = $('pomo-ring-progress');
  if (ring) {
    const pct = state.pomo.totalSec > 0 ? sec / state.pomo.totalSec : 0;
    ring.setAttribute('stroke-dashoffset', String(490 * (1 - pct)));
  }
  const activeMin = Math.round(state.pomo.totalSec / 60);
  document.querySelectorAll('#pomodoro-modal [data-pomomin]').forEach((b) => {
    b.classList.toggle('active', Number(b.dataset.pomomin) === activeMin && state.pomo.phase === 'focus');
  });
}

function setPomodoroMinutes(min, phase = 'focus') {
  clearInterval(state.pomo.timerId);
  state.pomo.timerId = null;
  state.pomo.running = false;
  state.pomo.phase = phase;
  state.pomo.totalSec = Math.max(60, Math.round(min) * 60);
  state.pomo.remainSec = state.pomo.totalSec;
  if (phase === 'focus' && state.data?.prefs) state.data.prefs.pomoMinutes = Math.round(min);
  renderPomodoroUI();
}

function openPomodoroModal(taskTitle = '') {
  state.pomo.taskTitle = taskTitle || '';
  if (!state.pomo.running) {
    setPomodoroMinutes(Number(state.data?.prefs?.pomoMinutes) || 25, 'focus');
  } else {
    renderPomodoroUI();
  }
  openModal('pomodoro-modal');
}

function startAlarmChecker() {
  if (state.alarm.timerId) return;
  state.alarm.timerId = setInterval(() => {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const today = getTodayStr();
    const hhmm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const fired = (state.data?.prefs?.firedAlarms) || {};
    const checkList = [
      ...activeSchedules().filter((s) => !s.done && s.date === today && s.alarmEnabled),
      ...activeTodos().filter((t) => !t.done && (!t.dueDate || t.dueDate === today) && t.alarmEnabled),
    ];
    for (const item of checkList) {
      const tm = item.alarmTime || item.startTime;
      if (!tm) continue;
      const snoozeAt = state.alarm.snoozedUntil[item.id] || 0;
      const isSnoozeDue = snoozeAt > 0 && Date.now() >= snoozeAt;
      const key = `${item.id}_${today}_${tm}`;
      if ((tm === hhmm && !fired[key]) || isSnoozeDue) {
        if (isSnoozeDue) delete state.alarm.snoozedUntil[item.id];
        fired[key] = true;
        if (state.data?.prefs) state.data.prefs.firedAlarms = fired;
        triggerAlarmModal(item, hhmm);
        break;
      }
    }
  }, 10000);
}

function triggerAlarmModal(item, hhmm) {
  state.alarm.activeItem = item;
  if ($('alarm-ring-clock')) $('alarm-ring-clock').textContent = hhmm;
  if ($('alarm-ring-text')) $('alarm-ring-text').textContent = item.title || item.text || '등록하신 일정 시각입니다.';
  openModal('alarm-ring-modal');
  playGentleChime(784);
  setTimeout(() => playGentleChime(880), 320);
  if ('Notification' in window && Notification.permission === 'granted') {
    try { new Notification('SUNNY NOTE', { body: `${hhmm} · ${item.title || item.text || ''}` }); } catch (_) {}
  }
}

function openLockScreenPinModal(target) {
  state.lockPinTarget = target;
  if ($('lockpin-item-title')) $('lockpin-item-title').textContent = `${target.title || '일정'} · ${target.date || getTodayStr()} ${target.alarmTime || ''}`.trim();
  openModal('lockscreen-pin-modal');
}

function bindV32Events() {
  document.querySelectorAll('#diary-spine .dtab[data-dtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.dtab;
      if (tab === 'todo') state.filter = 'dashboard';
      else if (tab === 'cal') state.filter = 'schedule';
      else if (tab === 'note') state.filter = 'all';
      else if (tab === 'rec') state.filter = state.recTabMode === 'video' ? 'video' : 'voice';
      else if (tab === 'study') {
        state.filter = 'study';
        state.studyPage = 'main';
        state.studyEditCats = false;
      }
      else if (tab === 'cat') state.filter = 'category';
      else if (tab === 'golf') state.filter = 'golf';
      else if (tab === 'more') state.filter = 'info';
      renderHome();
      if (tab === 'more' && (!state.data?.fxCache || Date.now() - (state.data.fxCache.updatedAt || 0) > 15 * 60 * 1000)) {
        refreshFxRates(false);
      }
    });
  });

  $('brief-expand-btn')?.addEventListener('click', () => {
    const b = $('brief-expand-body');
    if (!b) return;
    const hide = !b.classList.contains('hidden');
    b.classList.toggle('hidden', hide);
    $('brief-expand-btn').textContent = hide ? trKo(state.lang, '보기', 'Xem', 'More') : trKo(state.lang, '접기', 'Thu', 'Hide');
  });
  $('open-pomodoro-btn')?.addEventListener('click', () => openPomodoroModal(''));
  $('open-join-share-btn')?.addEventListener('click', () => {
    if ($('join-share-msg')) $('join-share-msg').textContent = '';
    openModal('join-share-modal');
  });
  $('todo-account-pill-btn')?.addEventListener('click', () => { state.filter = 'settings'; renderHome(); });
  $('todo-fab-add-btn')?.addEventListener('click', () => openScheduleModal('event'));
  document.querySelectorAll('#todo-layout-seg [data-todolayout]').forEach((b) => {
    b.addEventListener('click', () => {
      state.data.prefs.todoLayout = b.dataset.todolayout;
      markDirty(true);
      renderDashboardPane();
    });
  });

  $('skd-share-roster-btn')?.addEventListener('click', () => {
    const roster = activeSchedules().filter((s) => s.kind === 'flight' || s.kind === 'sby' || s.kind === 'off');
    openShareItemModal('roster', 'mom_roster', trKo(state.lang, '엄마 비행 근무표', 'Lịch bay của Mẹ', "Mom's Flight Roster"), { schedules: roster });
  });

  $('note-fab-add-btn')?.addEventListener('click', createNewNote);
  $('editor-reading-lock-btn')?.addEventListener('click', () => {
    state.readingMode = !state.readingMode;
    syncReadingModeLockDOM();
    showToast(state.readingMode ? trKo(state.lang, '필기 잠금을 켰습니다.', 'Đã khóa viết.', 'Ink locked.') : trKo(state.lang, '필기 잠금을 풀었습니다.', 'Đã mở khóa viết.', 'Ink unlocked.'));
  });
  $('editor-share-note-btn')?.addEventListener('click', () => {
    const n = activeNote();
    if (!n) return;
    openShareItemModal('note', n.id, n.title || '공유 노트', { note: n });
  });

  $('rec-mode-audio-btn')?.addEventListener('click', () => {
    state.recTabMode = 'audio';
    state.filter = 'voice';
    renderHome();
  });
  $('rec-mode-video-btn')?.addEventListener('click', () => {
    state.recTabMode = 'video';
    state.filter = 'video';
    renderHome();
  });

  $('more-switch-settings-btn')?.addEventListener('click', () => { state.filter = 'settings'; renderHome(); });
  $('more-switch-info-btn')?.addEventListener('click', () => { state.filter = 'info'; renderHome(); });

  $('pref-mascot-switch')?.addEventListener('click', () => {
    state.data.prefs.showMascot = !(state.data.prefs.showMascot !== false);
    markDirty(true);
    renderSettingsInlinePane();
    renderDashboardPane();
  });
  $('pref-brief-switch')?.addEventListener('click', () => {
    state.data.prefs.showBriefing = !(state.data.prefs.showBriefing !== false);
    markDirty(true);
    renderSettingsInlinePane();
    renderDashboardPane();
  });
  $('pref-tabside-btn')?.addEventListener('click', () => {
    state.data.prefs.tabSide = state.data.prefs.tabSide === 'right' ? 'left' : 'right';
    markDirty(true);
    syncDiarySpineAndPrefsUI();
    renderSettingsInlinePane();
  });
  $('set-open-lang-btn')?.addEventListener('click', openNotebookLmModal);
  $('spine-update-btn')?.addEventListener('click', () => runOneClickAppUpdate());
  $('set-open-update-btn')?.addEventListener('click', () => runOneClickAppUpdate());
  $('set-gcal-sync-btn')?.addEventListener('click', () => syncGoogleCalendarAuto(false));
  $('set-gcal-guide-btn')?.addEventListener('click', () => $('set-gcal-guide-box')?.classList.toggle('hidden'));
  $('set-data-retention-btn')?.addEventListener('click', () => openModal('data-retention-modal'));
  $('data-ret-keep-btn')?.addEventListener('click', async () => {
    closeModal('data-retention-modal');
    if (IS_LOCAL_APK_SERVER && window.SunnyAndroidBridge?.resetAppData) {
      window.SunnyAndroidBridge.resetAppData(true);
      return;
    }
    if ('caches' in window) {
      const ks = await caches.keys();
      await Promise.all(ks.map((k) => caches.delete(k)));
    }
    showToast(trKo(state.lang, '저장된 자료는 그대로 두고 앱만 새로고침합니다.', 'Giữ dữ liệu và tải lại ứng dụng.', 'Keeping data and refreshing app.'));
    setTimeout(() => location.reload(), 600);
  });
  $('data-ret-wipe-btn')?.addEventListener('click', async () => {
    if (!confirm(trKo(state.lang, '정말로 저장된 노트·일정·가계부·녹음 자료까지 모두 삭제할까요?', 'Xóa toàn bộ dữ liệu trên máy?', 'Delete all saved notes, schedules, expenses, and recordings?'))) return;
    closeModal('data-retention-modal');
    if (IS_LOCAL_APK_SERVER && window.SunnyAndroidBridge?.resetAppData) {
      window.SunnyAndroidBridge.resetAppData(false);
      return;
    }
    window.__sunnySuppressSaveOnWipe = true;
    await wipeAllLocalState();
    if ('caches' in window) {
      try {
        const ks = await caches.keys();
        await Promise.all(ks.map((k) => caches.delete(k)));
      } catch (_) {}
    }
    showToast(trKo(state.lang, '모든 저장 자료를 삭제했습니다. 빈 수첩으로 다시 엽니다.', 'Đã xóa sạch dữ liệu.', 'All saved data cleared.'));
    setTimeout(() => location.reload(), 500);
  });
  $('set-open-files-btn')?.addEventListener('click', openNotebookLmModal);
  $('set-join-share-btn')?.addEventListener('click', () => openModal('join-share-modal'));

  // V33 #155: Expense Receipt Camera & Card SMS Auto-Recognition
  $('exp-ocr-camera-btn')?.addEventListener('click', () => $('exp-camera-input')?.click());
  $('exp-ocr-upload-btn')?.addEventListener('click', () => $('exp-gallery-input')?.click());
  $('exp-ocr-paste-btn')?.addEventListener('click', () => {
    $('exp-ocr-paste-box')?.classList.toggle('hidden');
    if (!$('exp-ocr-paste-box')?.classList.contains('hidden')) $('exp-ocr-paste-text')?.focus();
  });
  $('exp-camera-input')?.addEventListener('change', (e) => { handleExpenseImageFiles(e.target.files); e.target.value = ''; });
  $('exp-gallery-input')?.addEventListener('change', (e) => { handleExpenseImageFiles(e.target.files); e.target.value = ''; });
  $('exp-ocr-paste-submit')?.addEventListener('click', () => handleExpensePasteText($('exp-ocr-paste-text')?.value || ''));

  // V35: Study Pane controls & Top 학습설정 Modal
  try {
    if (new URLSearchParams(location.search).get('golf_scan') === '1') {
      state.filter = 'golf';
    }
  } catch (_) {}
  $('study-open-settings-btn')?.addEventListener('click', () => {
    renderStudySettingsModal();
    openModal('study-link-modal');
  });
  $('study-add-file-btn')?.addEventListener('click', () => $('study-local-file-input')?.click());
  $('study-clear-files-btn')?.addEventListener('click', () => {
    const subj = state.studySubject || 'en';
    const cnt = (state.data?.studyFiles || []).filter((x) => x && x.subject === subj).length;
    if (!cnt) { showToast('삭제할 교재 파일이 없습니다.'); return; }
    if (!confirm('이 과목에 올린 휴대폰 교재 파일을 모두 삭제할까요?')) return;
    state.data.studyFiles = (state.data.studyFiles || []).filter((x) => x.subject !== subj);
    markDirty(true, { fullSync: true });
    renderStudySettingsModal();
    showToast('올린 교재 파일을 모두 삭제했습니다.');
  });
  $('study-local-file-input')?.addEventListener('change', (e) => {
    handleStudyFileUpload(e.target.files);
    e.target.value = '';
    renderStudySettingsModal();
  });
  $('study-bind-nlm-btn')?.addEventListener('click', () => {
    renderStudySettingsModal();
    openModal('study-link-modal');
  });
  $('study-nlm-url-save-btn')?.addEventListener('click', () => {
    const subj = state.studySubject || 'en';
    const url = ($('study-nlm-url-input')?.value || '').trim();
    if (!state.data.prefs.studyLinks) state.data.prefs.studyLinks = {};
    if (url) {
      state.data.prefs.studyLinks[subj] = { ...(state.data.prefs.studyLinks[subj] || {}), nlmUrl: url };
    } else {
      delete state.data.prefs.studyLinks[subj];
    }
    markDirty(true, { fullSync: true });
    closeModal('study-link-modal');
    renderStudyPane();
    showToast(trKo(state.lang, 'NotebookLM 세션을 연결했습니다.', 'Đã kết nối phiên NotebookLM.', 'NotebookLM session linked.'));
  });
  $('study-nlm-url-reset-btn')?.addEventListener('click', () => {
    const subj = state.studySubject || 'en';
    if (state.data?.prefs?.studyLinks) delete state.data.prefs.studyLinks[subj];
    if ($('study-nlm-url-input')) $('study-nlm-url-input').value = DEFAULT_STUDY_LINKS[subj]?.nlmUrl || '';
    markDirty(true, { fullSync: true });
    closeModal('study-link-modal');
    renderStudyPane();
    showToast(trKo(state.lang, '기본 STUDY 노트북 주소로 초기화했습니다.', 'Đã đặt lại về sổ STUDY mặc định.', 'Reset to default STUDY notebook.'));
  });
  $('study-cat-edit-toggle-btn')?.addEventListener('click', () => {
    state.studyEditCats = !state.studyEditCats;
    renderStudyPane();
  });
  $('study-cat-add-open-btn')?.addEventListener('click', () => {
    const form = $('study-cat-add-form');
    if (!form) return;
    form.classList.remove('hidden');
    $('study-cat-add-open-btn')?.classList.add('hidden');
    setTimeout(() => $('study-cat-add-input')?.focus(), 20);
  });
  $('study-cat-add-cancel')?.addEventListener('click', () => {
    $('study-cat-add-form')?.classList.add('hidden');
    $('study-cat-add-open-btn')?.classList.remove('hidden');
    if ($('study-cat-add-input')) $('study-cat-add-input').value = '';
  });
  $('study-cat-add-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nm = ($('study-cat-add-input')?.value || '').trim();
    if (!nm) return;
    const groups = ensureStudyGroups();
    const ng = { id: uid('sgrp'), title: nm, titleVi: nm, titleEn: nm, subjects: [] };
    groups.push(ng);
    if ($('study-cat-add-input')) $('study-cat-add-input').value = '';
    $('study-cat-add-form')?.classList.add('hidden');
    $('study-cat-add-open-btn')?.classList.remove('hidden');
    markDirty(true, { fullSync: true });
    renderStudyPane();
    showToast(`‘${nm}’ 분류를 추가했습니다.`);
  });
  $('study-back-main-btn')?.addEventListener('click', () => {
    state.studyPage = 'main';
    state.studyEditCats = false;
    $('study-subj-add-form')?.classList.add('hidden');
    renderStudyPane();
  });
  $('study-add-subj-open-btn')?.addEventListener('click', () => {
    const form = $('study-subj-add-form');
    if (!form) return;
    form.classList.toggle('hidden');
    if (!form.classList.contains('hidden')) {
      setTimeout(() => $('study-subj-add-name')?.focus(), 20);
    }
  });
  $('study-subj-add-cancel')?.addEventListener('click', () => {
    $('study-subj-add-form')?.classList.add('hidden');
    if ($('study-subj-add-name')) $('study-subj-add-name').value = '';
    if ($('study-subj-add-nlm')) $('study-subj-add-nlm').value = '';
  });
  $('study-subj-add-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nm = ($('study-subj-add-name')?.value || '').trim();
    if (!nm) return;
    const nlmUrl = ($('study-subj-add-nlm')?.value || '').trim();
    const groups = ensureStudyGroups();
    const grp = groups.find((g) => g.id === state.studyActiveGroupId) || groups[0];
    if (!grp) return;
    const cId = uid('csubj');
    state.data.prefs.customStudySubjects[cId] = {
      id: cId,
      title: nm,
      nlmUrl: nlmUrl || 'https://notebook.google.com/notebook/e5c2b4d4-b794-4f61-bf8f-637c3cc3c49b',
      docUrl: '',
      notesText: '',
      cards: [],
      createdAt: Date.now(),
    };
    if (nlmUrl) {
      if (!state.data.prefs.studyLinks) state.data.prefs.studyLinks = {};
      state.data.prefs.studyLinks[cId] = { nlmUrl };
    }
    if (!Array.isArray(grp.subjects)) grp.subjects = [];
    grp.subjects.push(cId);
    state.studySubject = cId;
    state.studyMode = 'materials';
    if ($('study-subj-add-name')) $('study-subj-add-name').value = '';
    if ($('study-subj-add-nlm')) $('study-subj-add-nlm').value = '';
    $('study-subj-add-form')?.classList.add('hidden');
    markDirty(true, { fullSync: true });
    renderStudyPane();
    showToast(`‘${nm}’ 과목을 추가했습니다.`);
  });
  $('study-custom-subj-delete-btn')?.addEventListener('click', () => {
    const subjId = state.studySubject;
    const cs = state.data?.prefs?.customStudySubjects?.[subjId];
    if (!cs) return;
    if (!confirm(`‘${cs.title}’ 과목과 연결된 메모·암기카드를 삭제할까요?`)) return;
    delete state.data.prefs.customStudySubjects[subjId];
    const groups = ensureStudyGroups();
    for (const g of groups) {
      if (Array.isArray(g.subjects)) g.subjects = g.subjects.filter((id) => id !== subjId);
    }
    if (state.data?.prefs?.studyLinks) delete state.data.prefs.studyLinks[subjId];
    state.data.studyFiles = (state.data.studyFiles || []).filter((x) => x.subject !== subjId);
    state.studySubject = null;
    closeModal('study-link-modal');
    markDirty(true, { fullSync: true });
    renderStudyPane();
    showToast(`‘${cs.title}’ 과목을 삭제했습니다.`);
  });

  // V33 #160: Category Pane controls
  $('cat-add-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nm = ($('cat-add-name-input')?.value || '').trim();
    if (!nm) { showToast('추가할 범주 이름을 입력해 주세요.'); return; }
    if (!Array.isArray(state.data.folders)) state.data.folders = [];
    const newCat = { id: uid('fld'), name: nm, color: state.catColorDraft || '#1e64e8', order: state.data.folders.length };
    state.data.folders.push(newCat);
    $('cat-add-name-input').value = '';
    markDirty(true, { fullSync: true });
    renderDrawer();
    renderCategoryPane();
    showToast(`범주 '${nm}'을(를) 추가했습니다.`);
  });
  $('cat-detail-close-btn')?.addEventListener('click', () => {
    state.selectedCatId = null;
    $('cat-detail-card')?.classList.add('hidden');
  });
  $('sch-form-folder')?.addEventListener('change', (e) => {
    if (e.target.value === '__new__') {
      const nm = prompt(trKo(state.lang, '새 범주 이름을 입력하세요:', 'Nhập tên danh mục mới:', 'Enter new category name:'));
      if (nm && nm.trim()) {
        const nf = { id: uid('fld'), name: nm.trim(), color: FOLDER_COLORS[(state.data.folders || []).length % FOLDER_COLORS.length], order: (state.data.folders || []).length };
        state.data.folders.push(nf);
        markDirty(true, { fullSync: true });
        populateScheduleCategorySelect(nf.id);
        renderDrawer();
      } else {
        e.target.value = '';
      }
    }
  });

  $('nutri-profile-pill-btn')?.addEventListener('click', () => openModal('nutri-profile-modal'));
  $('nutri-fab-add-btn')?.addEventListener('click', () => openNutriMealModal('snack'));
  $('nutri-share-btn')?.addEventListener('click', () => {
    const today = state.calLogDate || getTodayStr();
    const meals = (state.data.mealLogs || []).filter((m) => m && !m.deleted && m.date === today);
    openShareItemModal('nutrition', `nutri_${today}`, `${today} ${trKo(state.lang, '영양 식단표', 'Thực đơn', 'Meal Diary')}`, { date: today, meals });
  });

  document.querySelectorAll('#pomodoro-modal [data-pomomin]').forEach((b) => {
    b.addEventListener('click', () => setPomodoroMinutes(Number(b.dataset.pomomin), 'focus'));
  });
  $('pomo-minus5-btn')?.addEventListener('click', () => setPomodoroMinutes(Math.max(5, Math.round(state.pomo.remainSec / 60) - 5), state.pomo.phase));
  $('pomo-plus5-btn')?.addEventListener('click', () => setPomodoroMinutes(Math.min(180, Math.round(state.pomo.remainSec / 60) + 5), state.pomo.phase));
  $('pomo-break5-btn')?.addEventListener('click', () => setPomodoroMinutes(5, 'break'));
  $('pomo-reset-btn')?.addEventListener('click', () => setPomodoroMinutes(Math.round(state.pomo.totalSec / 60), state.pomo.phase));
  $('pomo-toggle-btn')?.addEventListener('click', () => {
    if (state.pomo.running) {
      clearInterval(state.pomo.timerId);
      state.pomo.timerId = null;
      state.pomo.running = false;
    } else {
      state.pomo.running = true;
      state.pomo.timerId = setInterval(() => {
        if (state.pomo.remainSec > 0) {
          state.pomo.remainSec -= 1;
          renderPomodoroUI();
        } else {
          clearInterval(state.pomo.timerId);
          state.pomo.timerId = null;
          state.pomo.running = false;
          playGentleChime(660);
          showToast(trKo(state.lang, '집중 시간 완료! 잠시 휴식하세요.', 'Hoàn tất phiên tập trung!', 'Focus session complete!'));
          renderPomodoroUI();
        }
      }, 1000);
    }
    renderPomodoroUI();
  });

  $('alarm-dismiss-btn')?.addEventListener('click', () => closeModal('alarm-ring-modal'));
  $('alarm-snooze-btn')?.addEventListener('click', () => {
    if (state.alarm.activeItem?.id) {
      state.alarm.snoozedUntil[state.alarm.activeItem.id] = Date.now() + 5 * 60 * 1000;
    }
    closeModal('alarm-ring-modal');
    showToast(trKo(state.lang, '5분 뒤 다시 알려 드립니다.', 'Sẽ báo lại sau 5 phút.', 'Snoozed for 5 minutes.'));
  });

  $('lockpin-ics-btn')?.addEventListener('click', () => {
    if (!state.lockPinTarget) return;
    const ics = generateSingleAlarmIcs(state.lockPinTarget, state.lang);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `SUNNY_ALARM_${state.lockPinTarget.date || getTodayStr()}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast(trKo(state.lang, '달력 정각 알람 파일을 저장했습니다. 아이폰에서 열어 추가하세요.', 'Đã tải tệp báo thức (.ics). Mở trên iPhone để lưu.', 'Saved alarm (.ics) file. Open it to add to Calendar.'));
  });
  $('lockpin-reminder-btn')?.addEventListener('click', async () => {
    if (!state.lockPinTarget) return;
    const txt = `${state.lockPinTarget.title} (${state.lockPinTarget.date || getTodayStr()} ${state.lockPinTarget.alarmTime || ''})`.trim();
    if (navigator.share) {
      try { await navigator.share({ title: 'SUNNY NOTE', text: txt }); return; } catch (_) {}
    }
    try { await navigator.clipboard.writeText(txt); } catch (_) {}
    showToast(trKo(state.lang, '내용을 복사했습니다. 아이폰 미리 알림(Nhắc nhở)에 붙여넣어 주세요.', 'Đã sao chép! Dán vào ứng dụng Nhắc nhở.', 'Copied! Paste into iPhone Reminders.'));
  });

  $('auth-email-submit-btn')?.addEventListener('click', async () => {
    const email = ($('auth-email-input')?.value || '').trim();
    const password = ($('auth-password-input')?.value || '');
    const name = ($('auth-name-input')?.value || '').trim();
    const msg = $('auth-feedback-msg');
    if (msg) msg.textContent = '연결 중...';
    try {
      const res = await fetch(cloudApiUrl('/api/auth/email'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        if (msg) msg.textContent = data?.error || '로그인에 실패했습니다.';
        return;
      }
      state.data.prefs.authUser = data.user;
      state.data.prefs.authToken = data.sessionToken;
      saveState(state.data);
      if (msg) msg.textContent = '로그인 완료! 내 모든 기기를 동기화하는 중...';
      await syncAccountVaultNow(false);
      await refreshSharedItemsNow();
      if (msg) msg.textContent = trKo(state.lang, '동기화 완료! 내 모든 기기가 연결되어 있습니다.', 'Đã đồng bộ xong mọi thiết bị!', 'Synced across your devices!');
      renderSettingsInlinePane();
      renderHome();
    } catch (_) {
      if (msg) msg.textContent = '동기화 서버에 연결하지 못했습니다.';
    }
  });
  $('auth-sync-now-btn')?.addEventListener('click', async () => {
    await syncAccountVaultNow(false);
    await refreshSharedItemsNow();
    renderSettingsInlinePane();
  });
  $('auth-logout-btn')?.addEventListener('click', async () => {
    try { await fetch(cloudApiUrl('/api/auth/logout'), { method: 'POST', headers: authHeaders() }); } catch (_) {}
    state.data.prefs.authUser = null;
    state.data.prefs.authToken = '';
    saveState(state.data);
    renderSettingsInlinePane();
    renderHome();
    showToast(trKo(state.lang, '로그아웃했습니다. 이 기기의 글은 그대로 안전합니다.', 'Đã đăng xuất. Dữ liệu trên máy vẫn an toàn.', 'Signed out. Local data remains safe.'));
  });
  $('auth-google-btn')?.addEventListener('click', async () => {
    const cid = ($('auth-google-cid-input')?.value || '').trim();
    if (cid) {
      state.data.prefs.googleClientId = cid;
      markDirty(true);
      try {
        await fetch(cloudApiUrl('/api/auth/config'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json;charset=UTF-8' },
          body: JSON.stringify({ googleClientId: cid }),
        });
      } catch (_) {}
    }
    const useCid = cid || state.data.prefs.googleClientId || '';
    if (!useCid) {
      $('set-gcal-guide-box')?.classList.remove('hidden');
      if ($('auth-feedback-msg')) $('auth-feedback-msg').textContent = '구글 무료 앱 등록 번호를 위 칸에 한 번만 저장하면 모든 기기에서 자동 연결됩니다. 아래 4단계 안내를 눌러 확인하세요.';
      return;
    }
    const redirectUri = IS_LOCAL_APK_SERVER ? 'sunnynote://oauth' : `${location.origin}${location.pathname}`;
    const scope = 'openid email profile https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/drive.appdata';
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(useCid)}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token&scope=${encodeURIComponent(scope)}&include_granted_scopes=true`;
    if (IS_LOCAL_APK_SERVER && window.SunnyAndroidBridge?.openExternalBrowser) {
      window.SunnyAndroidBridge.openExternalBrowser(authUrl);
      return;
    }
    location.href = authUrl;
  });

  document.querySelectorAll('#share-item-modal [data-shareperm]').forEach((b) => {
    b.addEventListener('click', () => {
      state.shareDraftPerm = b.dataset.shareperm;
      document.querySelectorAll('#share-item-modal [data-shareperm]').forEach((x) => x.classList.toggle('active', x === b));
    });
  });
  $('share-save-btn')?.addEventListener('click', async () => {
    if (!state.shareTarget) return;
    const emails = ($('share-emails-input')?.value || '').split(/[,;\s]+/).map((s) => s.trim()).filter(Boolean);
    try {
      const res = await fetch(cloudApiUrl('/api/share/upsert'), {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          guestKey: state.data?.prefs?.shareGuestKey || '',
          itemType: state.shareTarget.itemType,
          itemId: state.shareTarget.itemId,
          title: state.shareTarget.title,
          permission: state.shareDraftPerm || 'edit',
          targetEmails: emails,
          payload: state.shareTarget.payload || {},
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        showToast(data?.error || '공유 저장 실패');
        return;
      }
      $('share-code-value').textContent = data.share.shareCode;
      $('share-result-box')?.classList.remove('hidden');
      await refreshSharedItemsNow();
      showToast(`공유 코드 ${data.share.shareCode} 생성 완료!`);
    } catch (_) {
      showToast('공유 서버에 연결하지 못했습니다.');
    }
  });
  $('share-copy-code-btn')?.addEventListener('click', async () => {
    const code = $('share-code-value')?.textContent || '';
    try { await navigator.clipboard.writeText(code); } catch (_) {}
    showToast(`공유 코드 ${code} 복사됨!`);
  });
  $('share-copy-link-btn')?.addEventListener('click', async () => {
    const code = $('share-code-value')?.textContent || '';
    const link = `${location.origin}/?share=${encodeURIComponent(code)}`;
    try { await navigator.clipboard.writeText(link); } catch (_) {}
    showToast('공유 초대 링크를 복사했습니다.');
  });
  $('share-stop-btn')?.addEventListener('click', () => {
    const code = $('share-code-value')?.textContent || '';
    stopShareById('', code);
  });
  $('join-share-submit-btn')?.addEventListener('click', () => joinShareByCode($('join-share-code-input')?.value || ''));

  window.__onSunnyOAuthToken = async (at) => {
    if (!at) return;
    try {
      const r = await fetch(cloudApiUrl('/api/auth/google'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        body: JSON.stringify({ accessToken: at }),
      });
      const data = await r.json();
      if (data?.ok) {
        state.data.prefs.authUser = data.user;
        state.data.prefs.authToken = data.sessionToken;
        state.data.prefs.googleDriveToken = at;
        saveState(state.data);
        await syncAccountVaultNow(false);
        await refreshSharedItemsNow();
        await syncGoogleCalendarAuto(true);
        renderHome();
      }
    } catch (_) {}
  };

  if (location.hash && location.hash.includes('access_token=')) {
    const hp = new URLSearchParams(location.hash.slice(1));
    const at = hp.get('access_token');
    if (at) window.__onSunnyOAuthToken(at);
  }
  loadCentralGoogleConfig();

  try {
    const sp = new URLSearchParams(location.search).get('share');
    if (sp) {
      if ($('join-share-code-input')) $('join-share-code-input').value = sp.toUpperCase();
      setTimeout(() => openModal('join-share-modal'), 450);
    }
  } catch (_) {}

  startAlarmChecker();
  setInterval(() => {
    if (state.data?.prefs?.authToken) syncAccountVaultNow(true);
    refreshSharedItemsNow();
  }, 25000);
}

// ==================== V34 HELPERS: UNIFIED '⋯' POPOVER MENU & SHARE LEAVE ====================
function closeRowActionMenu() {
  document.getElementById('row-action-popover')?.remove();
  document.getElementById('row-action-backdrop')?.remove();
  document.querySelectorAll('.more-dots-btn.is-open').forEach((b) => b.classList.remove('is-open'));
}

function openRowActionMenu(anchorEl, items = []) {
  const validItems = (items || []).filter(Boolean);
  if (!anchorEl || !validItems.length) return;
  const wasOpen = anchorEl.classList.contains('is-open');
  closeRowActionMenu();
  if (wasOpen) return;

  const backdrop = document.createElement('div');
  backdrop.id = 'row-action-backdrop';
  backdrop.addEventListener('click', (e) => { e.stopPropagation(); closeRowActionMenu(); });

  const pop = document.createElement('div');
  pop.id = 'row-action-popover';
  pop.setAttribute('role', 'menu');
  validItems.forEach((it) => {
    if (it.sepBefore) {
      const sep = document.createElement('div');
      sep.className = 'row-action-sep';
      pop.appendChild(sep);
    }
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'menuitem');
    b.className = `row-action-item${it.danger ? ' danger' : ''}${it.active ? ' active' : ''}`;
    b.textContent = it.label || '';
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      closeRowActionMenu();
      if (typeof it.onClick === 'function') it.onClick();
    });
    pop.appendChild(b);
  });

  document.body.append(backdrop, pop);
  anchorEl.classList.add('is-open');

  const r = anchorEl.getBoundingClientRect();
  const pr = pop.getBoundingClientRect();
  const pad = 12;
  let left = r.right - pr.width;
  if (left < pad) left = pad;
  if (left + pr.width > window.innerWidth - pad) left = window.innerWidth - pr.width - pad;
  let top = r.bottom + 6;
  const bottomLimit = window.innerHeight - 96;
  if (top + pr.height > bottomLimit && r.top - pr.height - 6 > pad) {
    top = r.top - pr.height - 6;
  }
  if (top < pad) top = pad;
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
}

function makeMoreDotsButton(ariaLabel, getItems) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'more-dots-btn';
  b.setAttribute('aria-label', ariaLabel || '더보기');
  b.setAttribute('aria-haspopup', 'menu');
  b.title = ariaLabel || '더보기';
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18.5" cy="12" r="2"/></svg>';
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    const list = typeof getItems === 'function' ? getItems() : (getItems || []);
    openRowActionMenu(b, list);
  });
  return b;
}

if (!window.__sunnyRowMenuKeyBound) {
  window.__sunnyRowMenuKeyBound = true;
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeRowActionMenu(); });
  window.addEventListener('resize', () => closeRowActionMenu());
}

async function leaveIncomingShare(sh) {
  if (!sh) return;
  const code = String(sh.shareCode || '').toUpperCase();
  const shareId = sh.shareId || '';
  try {
    await fetch(cloudApiUrl('/api/share/leave'), {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        guestKey: state.data?.prefs?.shareGuestKey || '',
        shareId,
        shareCode: code,
      }),
    });
  } catch (_) {}
  if (code) {
    state.incomingShares = (state.incomingShares || []).filter((x) => String(x.shareCode || '').toUpperCase() !== code);
    if (Array.isArray(state.data?.schedules)) {
      state.data.schedules = state.data.schedules.filter((s) => !(s?._isShared && String(s._shareCode || '').toUpperCase() === code));
    }
    if (Array.isArray(state.data?.todos)) {
      state.data.todos = state.data.todos.filter((t) => !(t?._isShared && String(t._shareCode || '').toUpperCase() === code));
    }
    markDirty(true, { fullSync: true });
  }
  await refreshSharedItemsNow();
  renderHome();
  showToast(trKo(state.lang, '공유 목록에서 삭제했습니다.', 'Đã xóa khỏi danh sách chia sẻ.', 'Removed from shared list.'));
}

// ==================== V33 HELPERS: GCAL AUTO-SYNC (#153), EXPENSE OCR (#155), STUDY (#159/#161), CATEGORIES (#160) ====================
async function loadCentralGoogleConfig() {
  try {
    const r = await fetch(cloudApiUrl('/api/auth/config'));
    if (!r.ok) return;
    const d = await r.json();
    if (d?.ok && d.googleClientId && state.data?.prefs) {
      if (!state.data.prefs.googleClientId) {
        state.data.prefs.googleClientId = d.googleClientId;
        saveState(state.data);
      }
      if ($('auth-google-cid-input') && !document.activeElement?.isSameNode($('auth-google-cid-input'))) {
        $('auth-google-cid-input').value = state.data.prefs.googleClientId || d.googleClientId;
      }
    }
  } catch (_) {}
}

async function syncGoogleCalendarAuto(silent = true) {
  const p = state.data?.prefs || {};
  const gTok = p.googleDriveToken || '';
  const isHost = Boolean(p.authUser?.isHost);
  let added = 0;

  if (gTok) {
    try {
      const now = new Date();
      const timeMin = new Date(now.getTime() - 90 * 86400000).toISOString();
      const timeMax = new Date(now.getTime() + 90 * 86400000).toISOString();
      const url = `https://www.googleapis.com/calendar/v3/calendars/primary/events?singleEvents=true&orderBy=startTime&maxResults=200&timeMin=${encodeURIComponent(timeMin)}&timeMax=${encodeURIComponent(timeMax)}`;
      const r = await fetch(url, { headers: { Authorization: `Bearer ${gTok}` } });
      if (r.ok) {
        const jd = await r.json();
        if (!Array.isArray(state.data.schedules)) state.data.schedules = [];
        for (const ev of (jd.items || [])) {
          const stRaw = ev.start?.dateTime || ev.start?.date || '';
          if (!stRaw) continue;
          const date = stRaw.slice(0, 10);
          const startTime = stRaw.includes('T') ? stRaw.slice(11, 16) : '';
          const enRaw = ev.end?.dateTime || '';
          const endTime = enRaw.includes('T') ? enRaw.slice(11, 16) : '';
          const gid = `gcal_${ev.id}`;
          const exists = state.data.schedules.find((s) => s.id === gid || s.gcalEventId === ev.id);
          if (exists) {
            exists.title = ev.summary || exists.title;
            exists.date = date;
            exists.startTime = startTime;
            exists.endTime = endTime;
            exists.memo = ev.description || exists.memo || '';
          } else {
            state.data.schedules.push({
              id: gid, gcalEventId: ev.id, date, kind: 'event',
              title: ev.summary || '구글 일정', startTime, endTime,
              alarmTime: startTime, alarmEnabled: !!startTime,
              memo: ev.description || 'Google Calendar', done: false, updatedAt: Date.now(),
            });
            added += 1;
          }
        }
        markDirty(true, { fullSync: true });
        renderHome();
        if (!silent) showToast(`구글 캘린더 자동 연동 완료! (신규 ${added}건)`);
        return true;
      }
    } catch (_) {}
  }

  if (isHost && p.authToken) {
    try {
      const r = await fetch(cloudApiUrl('/api/gcal/host-events'), { headers: authHeaders() });
      if (r.ok) {
        const d = await r.json();
        const evs = Array.isArray(d?.events) ? d.events : [];
        if (!Array.isArray(state.data.schedules)) state.data.schedules = [];
        for (const ev of evs) {
          if (!ev.date) continue;
          const gid = `gcal_${ev.id || `${ev.date}_${ev.summary}`}`;
          if (!state.data.schedules.some((s) => s.id === gid)) {
            state.data.schedules.push({
              id: gid, date: ev.date, kind: ev.kind || 'event',
              title: ev.summary || ev.title || '구글 일정',
              startTime: ev.startTime || '', endTime: ev.endTime || '',
              memo: ev.memo || 'Google Calendar', done: false, updatedAt: Date.now(),
            });
            added += 1;
          }
        }
        markDirty(true, { fullSync: true });
        renderHome();
        if (!silent) showToast(`본인 구글 캘린더 일정 ${evs.length}건 확인 (신규 ${added}건 추가)`);
        return true;
      }
    } catch (_) {}
  }

  if (!silent) {
    const icsTok = p.authUser?.icsToken || '';
    if (icsTok) {
      const feedUrl = `${cloudApiUrl(`/api/calendar.ics?token=${encodeURIComponent(icsTok)}`)}`;
      try { await navigator.clipboard.writeText(feedUrl); } catch (_) {}
      showToast('내 전용 달력 구독 주소를 복사했습니다! 구글 캘린더 [URL로 추가]에 붙여넣거나 위 Google 공식 로그인을 완료하세요.', 4500);
    } else {
      $('set-gcal-guide-box')?.classList.remove('hidden');
      showToast('위 Google 공식 로그인으로 연결하거나 4단계 무료 등록 번호를 저장해 주세요.', 4000);
    }
  }
  return false;
}

async function pushScheduleToGoogleCalendar(sch) {
  const gTok = state.data?.prefs?.googleDriveToken;
  if (!gTok || !sch?.date) return false;
  const body = {
    summary: sch.title || 'SUNNY NOTE 일정',
    description: sch.memo || '',
  };
  if (sch.startTime) {
    body.start = { dateTime: `${sch.date}T${sch.startTime}:00+09:00`, timeZone: 'Asia/Seoul' };
    const endH = sch.endTime || sch.startTime;
    body.end = { dateTime: `${sch.date}T${endH}:00+09:00`, timeZone: 'Asia/Seoul' };
  } else {
    body.start = { date: sch.date };
    body.end = { date: sch.date };
  }
  try {
    const r = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
      method: 'POST',
      headers: { Authorization: `Bearer ${gTok}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (r.ok) {
      const ev = await r.json();
      if (ev?.id) { sch.gcalEventId = ev.id; saveState(state.data); }
      return true;
    }
  } catch (_) {}
  return false;
}

function showExpenseOcrBanner(msgHtml, isErr = false, undoId = null) {
  const b = $('exp-ocr-result-banner');
  if (!b) return;
  b.classList.remove('hidden', 'err');
  if (isErr) b.classList.add('err');
  b.innerHTML = '';
  const txt = document.createElement('span');
  txt.textContent = msgHtml;
  b.appendChild(txt);
  if (undoId) {
    const act = document.createElement('div');
    act.style.display = 'flex';
    act.style.gap = '6px';
    const undoBtn = document.createElement('button');
    undoBtn.type = 'button';
    undoBtn.className = 'secondary-btn sm';
    undoBtn.textContent = trKo(state.lang, '실행 취소', 'Hoàn tác', 'Undo');
    undoBtn.addEventListener('click', () => {
      state.data.expenses = (state.data.expenses || []).filter((x) => x.id !== undoId);
      markDirty(true, { fullSync: true });
      renderInfoExpensePanel();
      b.classList.add('hidden');
      showToast(trKo(state.lang, '자동 입력을 취소했습니다.', 'Đã hoàn tác.', 'Undone.'));
    });
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'secondary-btn sm';
    editBtn.textContent = trKo(state.lang, '수정', 'Sửa', 'Edit');
    editBtn.addEventListener('click', () => {
      const found = (state.data.expenses || []).find((x) => x.id === undoId);
      if (!found) return;
      if ($('exp-date-input')) $('exp-date-input').value = found.date;
      if ($('exp-cat-select')) $('exp-cat-select').value = found.category;
      if ($('exp-cur-select')) $('exp-cur-select').value = found.currency;
      if ($('exp-amt-input')) $('exp-amt-input').value = found.amount;
      if ($('exp-memo-input')) $('exp-memo-input').value = found.memo;
      state.data.expenses = (state.data.expenses || []).filter((x) => x.id !== undoId);
      markDirty(true, { fullSync: true });
      renderInfoExpensePanel();
      $('exp-amt-input')?.focus();
    });
    act.append(editBtn, undoBtn);
    b.appendChild(act);
  }
}

function applyParsedExpenses(items, sourceLabel = '자동 인식') {
  if (!Array.isArray(items) || !items.length) {
    showExpenseOcrBanner('금액을 찾지 못했습니다. 사진이 선명한지 확인하거나 결제 문자를 붙여넣어 주세요.', true);
    return;
  }
  if (!Array.isArray(state.data.expenses)) state.data.expenses = [];
  let lastAdded = null;
  for (const it of items) {
    const rec = {
      id: uid('exp'),
      date: it.date || getTodayStr(),
      category: it.category || 'etc',
      currency: it.currency || 'KRW',
      amount: Number(it.amount) || 0,
      memo: it.memo || sourceLabel,
      source: sourceLabel,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    if (rec.amount <= 0) continue;
    state.data.expenses.unshift(rec);
    lastAdded = rec;
    const [yy, mm] = rec.date.split('-').map(Number);
    if (yy && mm) { state.expYear = yy; state.expMonth = mm; }
  }
  if (!lastAdded) {
    showExpenseOcrBanner('인식된 유효 금액이 없습니다.', true);
    return;
  }
  state.lastAutoExpenseId = lastAdded.id;
  markDirty(true, { fullSync: true });
  renderInfoExpensePanel();
  const catName = catDisplayLabel(EXPENSE_CATEGORIES, lastAdded.category, state.lang);
  showExpenseOcrBanner(
    `${sourceLabel} 완료 · ${lastAdded.date} · ${lastAdded.memo} · ${fmtCurrencyAmount(lastAdded.amount, lastAdded.currency)} (${catName})`,
    false,
    lastAdded.id
  );
  showToast(`가계부에 자동 등록됨: ${fmtCurrencyAmount(lastAdded.amount, lastAdded.currency)}`);
}

async function handleExpenseImageFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  showExpenseOcrBanner(`사진 ${files.length}장을 읽고 있습니다...`);
  for (const file of files) {
    try {
      const b64 = await new Promise((resolve, reject) => {
        const rd = new FileReader();
        rd.onload = () => resolve(String(rd.result || ''));
        rd.onerror = () => reject(new Error('read failed'));
        rd.readAsDataURL(file);
      });
      const r = await fetch(cloudApiUrl('/api/expense/ocr'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        body: JSON.stringify({ imageBase64: b64, today: getTodayStr() }),
      });
      const d = await r.json();
      if (d?.ok && Array.isArray(d.items) && d.items.length) {
        applyParsedExpenses(d.items, '영수증 · 문자 인식');
      } else {
        showExpenseOcrBanner(d?.error || '글자에서 결제 금액을 찾지 못했습니다. 결제 문자를 직접 붙여넣어 보세요.', true);
      }
    } catch (_) {
      showExpenseOcrBanner('사진 문자 인식 서버에 연결하지 못했습니다. [결제 문자 붙여넣기]를 이용해 주세요.', true);
    }
  }
}

async function handleExpensePasteText(rawText) {
  const txt = String(rawText || '').trim();
  if (!txt) { showToast('결제 문자를 붙여넣어 주세요.'); return; }
  let items = parseExpenseOcrText(txt, getTodayStr());
  if (!items.length) {
    try {
      const r = await fetch(cloudApiUrl('/api/expense/ocr'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        body: JSON.stringify({ text: txt, today: getTodayStr() }),
      });
      const d = await r.json();
      if (d?.ok && Array.isArray(d.items)) items = d.items;
    } catch (_) {}
  }
  applyParsedExpenses(items, '문자 자동 입력');
  if (items.length && $('exp-ocr-paste-text')) $('exp-ocr-paste-text').value = '';
}

function populateScheduleCategorySelect(selectedId = '') {
  const sel = $('sch-form-folder');
  if (!sel) return;
  ensureDefaultCategories(state.data);
  const prev = selectedId || sel.value || '';
  sel.innerHTML = `<option value="">${trKo(state.lang, '선택 안 함', 'Không chọn', 'None')}</option>`;
  for (const f of (state.data.folders || [])) {
    const opt = document.createElement('option');
    opt.value = f.id;
    opt.textContent = (state.lang === 'vi' && f.nameVi) ? f.nameVi : (state.lang === 'en' && f.nameEn) ? f.nameEn : f.name;
    sel.appendChild(opt);
  }
  const addOpt = document.createElement('option');
  addOpt.value = '__new__';
  addOpt.textContent = trKo(state.lang, '+ 새 범주 직접 추가...', '+ Thêm danh mục mới...', '+ Add new category...');
  sel.appendChild(addOpt);
  if (prev && prev !== '__new__') sel.value = prev;
}

function renderCategoryPane() {
  ensureDefaultCategories(state.data);
  const folders = state.data.folders || [];
  if ($('cat-total-badge')) $('cat-total-badge').textContent = `${folders.length}${trKo(state.lang, '개', ' mục', ' items')}`;

  const dotsWrap = $('cat-color-dots');
  if (dotsWrap) {
    dotsWrap.innerHTML = '';
    for (const c of FOLDER_COLORS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `cat-dot-btn${state.catColorDraft === c ? ' active' : ''}`;
      b.style.background = c;
      b.setAttribute('aria-label', c);
      b.addEventListener('click', () => { state.catColorDraft = c; renderCategoryPane(); });
      dotsWrap.appendChild(b);
    }
  }

  const grid = $('cat-list-grid');
  if (!grid) return;
  grid.innerHTML = '';
  for (const f of folders) {
    const dispName = (state.lang === 'vi' && f.nameVi) ? f.nameVi : (state.lang === 'en' && f.nameEn) ? f.nameEn : f.name;
    const nCnt = (state.data.notes || []).filter((n) => !n.trashed && n.folderId === f.id).length;
    const sCnt = activeSchedules().filter((s) => s.folderId === f.id).length;
    const card = document.createElement('div');
    card.className = 'cat-card';
    card.innerHTML = `
      <div class="cat-card-head">
        <span class="cat-swatch" style="background:${escapeHtml(f.color || '#1e64e8')}"></span>
        <span class="cat-card-name">${escapeHtml(dispName)}</span>
      </div>
      <div class="cat-card-meta">${trKo(state.lang, `노트 ${nCnt} · 일정 ${sCnt}`, `Ghi chú ${nCnt} · Lịch ${sCnt}`, `Notes ${nCnt} · Events ${sCnt}`)}</div>
    `;
    const openCatDetail = () => {
      state.selectedCatId = f.id;
      const dCard = $('cat-detail-card');
      const dTitle = $('cat-detail-title');
      const dItems = $('cat-detail-items');
      if (!dCard || !dItems) return;
      dCard.classList.remove('hidden');
      if (dTitle) dTitle.textContent = dispName;
      dItems.innerHTML = '';
      const notesIn = (state.data.notes || []).filter((n) => !n.trashed && n.folderId === f.id);
      const schIn = activeSchedules().filter((s) => s.folderId === f.id);
      if (!notesIn.length && !schIn.length) {
        dItems.innerHTML = `<div class="muted-small">${trKo(state.lang, '아직 이 범주에 담긴 항목이 없습니다. 노트나 일정에서 이 범주를 지정해 보세요.', 'Chưa có mục nào trong danh mục này.', 'No items in this category yet.')}</div>`;
        return;
      }
      for (const n of notesIn) {
        const r = document.createElement('div');
        r.className = 'cat-detail-row';
        r.innerHTML = `<span>${escapeHtml(n.title || '제목 없는 노트')}</span><span class="collection-pill">${trKo(state.lang, '노트', 'Ghi chú', 'Note')}</span>`;
        r.style.cursor = 'pointer';
        r.addEventListener('click', () => openNote(n.id));
        dItems.appendChild(r);
      }
      for (const s of schIn) {
        const r = document.createElement('div');
        r.className = 'cat-detail-row';
        r.innerHTML = `<span>${escapeHtml(s.date)} · ${escapeHtml(s.title)}</span><span class="collection-pill">${trKo(state.lang, '일정', 'Lịch', 'Event')}</span>`;
        dItems.appendChild(r);
      }
    };
    const headEl = card.querySelector('.cat-card-head');
    if (headEl) {
      headEl.appendChild(makeMoreDotsButton(trKo(state.lang, '더보기', 'Thêm tùy chọn', 'More actions'), () => [
        { label: trKo(state.lang, '담긴 항목 보기', 'Xem mục bên trong', 'View Items'), onClick: openCatDetail },
        {
          label: trKo(state.lang, '범주 이름 수정', 'Đổi tên danh mục', 'Rename Category'),
          onClick: () => {
            const nn = prompt(trKo(state.lang, '새 범주 이름:', 'Tên mới:', 'New name:'), f.name);
            if (nn && nn.trim()) {
              f.name = nn.trim();
              delete f.nameVi;
              delete f.nameEn;
              markDirty(true, { fullSync: true });
              renderDrawer();
              renderCategoryPane();
            }
          },
        },
        {
          label: trKo(state.lang, '범주 삭제', 'Xóa danh mục', 'Delete Category'),
          danger: true,
          sepBefore: true,
          onClick: () => {
            if (!confirm(`'${dispName}' 범주를 삭제할까요? (안에 있는 노트는 전체 보기에 남습니다)`)) return;
            state.data.folders = (state.data.folders || []).filter((x) => x.id !== f.id);
            markDirty(true, { fullSync: true });
            renderDrawer();
            renderCategoryPane();
            showToast(trKo(state.lang, '범주를 삭제했습니다.', 'Đã xóa danh mục.', 'Category deleted.'));
          },
        },
      ]));
    }
    card.addEventListener('click', openCatDetail);
    grid.appendChild(card);
  }
}

function handleStudyFileUpload(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  if (!Array.isArray(state.data.studyFiles)) state.data.studyFiles = [];
  const subj = state.studySubject || 'en';
  for (const f of files) {
    state.data.studyFiles.unshift({
      id: uid('stf'),
      subject: subj,
      name: f.name,
      sizeBytes: f.size || 0,
      type: f.type || '',
      addedAt: Date.now(),
    });
  }
  markDirty(true, { fullSync: true });
  renderStudyPane();
  showToast(trKo(state.lang, `교재 파일 ${files.length}개를 연결했습니다.`, `Đã thêm ${files.length} tệp tài liệu.`, `Added ${files.length} study file(s).`));
}

const DEFAULT_STUDY_GROUPS = [
  { id: 'grp_lang', title: '언어', titleVi: 'Ngôn ngữ', titleEn: 'Languages', subjects: ['en', 'ko', 'vi', 'es', 'zh'] },
  { id: 'grp_school', title: '학교', titleVi: 'Trường học', titleEn: 'School', subjects: [] },
  { id: 'grp_cert', title: '자격증', titleVi: 'Chứng chỉ', titleEn: 'Certificates', subjects: ['arch_mech'] },
];

function ensureStudyGroups() {
  if (!state.data.prefs) state.data.prefs = {};
  if (!state.data.prefs.customStudySubjects || typeof state.data.prefs.customStudySubjects !== 'object') {
    state.data.prefs.customStudySubjects = {};
  }
  if (!Array.isArray(state.data.prefs.studyGroups) || !state.data.prefs.studyGroups.length) {
    state.data.prefs.studyGroups = DEFAULT_STUDY_GROUPS.map((g) => ({ ...g, subjects: g.subjects.slice() }));
  } else {
    // Ensure Chinese ('zh') is present under default Language group for existing profiles
    const langGrp = state.data.prefs.studyGroups.find((g) => g.id === 'grp_lang');
    if (langGrp && Array.isArray(langGrp.subjects) && !langGrp.subjects.includes('zh')) {
      langGrp.subjects.push('zh');
    }
  }
  return state.data.prefs.studyGroups;
}

function getStudyGroupTitle(grp) {
  if (!grp) return '';
  return state.lang === 'vi' ? (grp.titleVi || grp.title) : state.lang === 'en' ? (grp.titleEn || grp.title) : grp.title;
}

function getSubjectDescriptor(subjId) {
  if (!subjId) return null;
  if (STUDY_SUBJECTS[subjId]) return STUDY_SUBJECTS[subjId];
  const cs = state.data?.prefs?.customStudySubjects?.[subjId];
  if (!cs) return null;
  return {
    id: subjId,
    isCustom: true,
    title: cs.title,
    titleVi: cs.title,
    titleEn: cs.title,
    nlmUrl: cs.nlmUrl || '',
    docUrl: cs.docUrl || '',
    notesText: cs.notesText || '',
    cards: Array.isArray(cs.cards) ? cs.cards : [],
  };
}

function renderStudySettingsModal() {
  ensureStudyGroups();
  const subj = getSubjectDescriptor(state.studySubject) || STUDY_SUBJECTS.en;
  if (!subj) return;
  const subjId = subj.id;
  const customLink = state.data?.prefs?.studyLinks?.[subjId] || null;
  const baseLink = subj.isCustom
    ? { nlmUrl: subj.nlmUrl || 'https://notebook.google.com/notebook/e5c2b4d4-b794-4f61-bf8f-637c3cc3c49b', docUrl: subj.docUrl || '' }
    : (DEFAULT_STUDY_LINKS[subjId] || {});
  const linkInfo = { ...baseLink, ...(customLink || {}) };
  const sLabel = state.lang === 'vi' ? subj.titleVi : state.lang === 'en' ? subj.titleEn : subj.title;
  if ($('study-zone-title')) $('study-zone-title').textContent = `${sLabel} · ${trKo(state.lang, '학습설정', 'Cài đặt học', 'Study Settings')}`;
  if ($('study-nlm-url-input')) $('study-nlm-url-input').value = linkInfo.nlmUrl || '';
  const nlmA = $('study-open-nlm-link');
  if (nlmA) nlmA.href = linkInfo.nlmUrl || 'https://notebook.google.com/notebook/e5c2b4d4-b794-4f61-bf8f-637c3cc3c49b';
  const docA = $('study-open-doc-link');
  if (docA) {
    if (linkInfo.docUrl) { docA.href = linkInfo.docUrl; docA.classList.remove('hidden'); }
    else docA.classList.add('hidden');
  }
  $('study-custom-subj-actions')?.classList.toggle('hidden', !subj.isCustom);
  const files = (state.data?.studyFiles || []).filter((x) => x && x.subject === subjId);
  if ($('study-files-count-badge')) $('study-files-count-badge').textContent = `${files.length}개`;
  const clrBtn = $('study-clear-files-btn');
  if (clrBtn) clrBtn.disabled = files.length === 0;
  const filesWrap = $('study-local-files-list');
  if (filesWrap) {
    filesWrap.innerHTML = '';
    if (!files.length) {
      const empty = document.createElement('div');
      empty.className = 'muted-small';
      empty.textContent = '아직 추가한 휴대폰 교재 파일이 없습니다.';
      filesWrap.appendChild(empty);
    } else {
      for (const sf of files) {
        const row = document.createElement('div');
        row.className = 'study-local-file-row';
        const nm = document.createElement('span');
        nm.textContent = `${sf.name} (${Math.max(1, Math.round((sf.sizeBytes || 0) / 1024))} KB)`;
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'danger-btn sm';
        del.textContent = '삭제';
        del.addEventListener('click', () => {
          state.data.studyFiles = (state.data.studyFiles || []).filter((x) => x.id !== sf.id);
          markDirty(true, { fullSync: true });
          renderStudySettingsModal();
          showToast('교재 파일을 삭제했습니다.');
        });
        row.append(nm, del);
        filesWrap.appendChild(row);
      }
    }
  }
}

function getStudyDoneMap(subjId) {
  if (!state.data.prefs.studyDoneUnits || typeof state.data.prefs.studyDoneUnits !== 'object') state.data.prefs.studyDoneUnits = {};
  if (!state.data.prefs.studyDoneUnits[subjId]) state.data.prefs.studyDoneUnits[subjId] = {};
  return state.data.prefs.studyDoneUnits[subjId];
}

function getVocabLearnedMap(subjId) {
  if (!state.data.prefs.vocabLearned || typeof state.data.prefs.vocabLearned !== 'object') state.data.prefs.vocabLearned = {};
  if (!state.data.prefs.vocabLearned[subjId]) state.data.prefs.vocabLearned[subjId] = {};
  return state.data.prefs.vocabLearned[subjId];
}

function renderCustomStudySubjectPane(area, grp, subj) {
  const cs = state.data.prefs.customStudySubjects[subj.id];
  if (!cs) return;
  const modeWrap = $('study-mode-tabs');
  const modes = [
    { id: 'materials', label: '교재 · 자료' },
    { id: 'notes', label: '학습 요약 · 필기' },
    { id: 'cards', label: '암기 카드' },
  ];
  if (!modes.some((m) => m.id === state.studyMode)) state.studyMode = 'materials';
  if (modeWrap) {
    modeWrap.className = 'study-mode-tabs cols-3';
    modeWrap.innerHTML = '';
    for (const m of modes) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `study-pill${state.studyMode === m.id ? ' active' : ''}`;
      b.textContent = m.label;
      b.addEventListener('click', () => { state.studyMode = m.id; renderStudyPane(); });
      modeWrap.appendChild(b);
    }
  }
  $('study-submode-tabs')?.classList.add('hidden');
  area.innerHTML = '';

  if (state.studyMode === 'materials') {
    const customLink = state.data?.prefs?.studyLinks?.[subj.id] || {};
    const nlmUrl = customLink.nlmUrl || cs.nlmUrl || 'https://notebook.google.com/notebook/e5c2b4d4-b794-4f61-bf8f-637c3cc3c49b';
    const files = (state.data?.studyFiles || []).filter((x) => x && x.subject === subj.id);
    const card = document.createElement('div');
    card.className = 'study-card';
    card.innerHTML = `
      <div class="set-card-head">
        <strong>${escapeHtml(subj.title)} · 교재 &amp; NotebookLM</strong>
        <span class="collection-pill">${files.length}개 파일</span>
      </div>
      <div class="muted-small">휴대폰·아이패드에 저장된 교재 파일을 올리거나 NotebookLM 세션을 연결해 바로 공부할 수 있습니다.</div>
      <div class="equal-btn-grid cols-2" style="margin-top:6px">
        <a class="lg-shell lg-btn-pill" href="${escapeHtml(nlmUrl)}" target="_blank" rel="noopener"><span class="lg-dark lg-pill-in center">NotebookLM 열기</span></a>
        <button type="button" id="csubj-add-file-btn" class="lg-shell lg-btn-pill"><span class="lg-white lg-pill-in center">+ 교재 파일 추가</span></button>
      </div>
    `;
    card.querySelector('#csubj-add-file-btn')?.addEventListener('click', () => $('study-local-file-input')?.click());
    area.appendChild(card);

    if (files.length) {
      const fList = document.createElement('div');
      fList.className = 'study-card';
      for (const sf of files) {
        const row = document.createElement('div');
        row.className = 'study-local-file-row';
        const nm = document.createElement('span');
        nm.textContent = `${sf.name} (${Math.max(1, Math.round((sf.sizeBytes || 0) / 1024))} KB)`;
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'danger-btn sm';
        del.textContent = '삭제';
        del.addEventListener('click', () => {
          state.data.studyFiles = (state.data.studyFiles || []).filter((x) => x.id !== sf.id);
          markDirty(true, { fullSync: true });
          renderStudyPane();
        });
        row.append(nm, del);
        fList.appendChild(row);
      }
      area.appendChild(fList);
    }
    return;
  }

  if (state.studyMode === 'notes') {
    const card = document.createElement('div');
    card.className = 'study-card';
    card.innerHTML = `
      <div class="set-card-head">
        <strong>${escapeHtml(subj.title)} · 핵심 요약 메모</strong>
        <button type="button" id="csubj-open-handnote-btn" class="secondary-btn sm">+ 필기 노트 열기</button>
      </div>
      <textarea id="csubj-notes-ta" class="study-custom-notes-area" placeholder="수업 요약, 중요 공식, 시험 포인트를 적어 두세요. (자동 저장)">${escapeHtml(cs.notesText || '')}</textarea>
    `;
    card.querySelector('#csubj-notes-ta')?.addEventListener('input', (e) => {
      cs.notesText = e.target.value;
      markDirty(false);
    });
    card.querySelector('#csubj-open-handnote-btn')?.addEventListener('click', () => {
      const folderId = state.data.folders[0]?.id || null;
      const note = {
        id: uid('note'),
        title: `[${grp.title}] ${subj.title}`,
        folderId,
        favorite: false,
        trashed: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        pages: [makePage({ template: 'lined', background: '#ffffff' })],
        audios: [],
      };
      state.data.notes.unshift(note);
      markDirty(true, { fullSync: true });
      openNote(note.id, false);
    });
    area.appendChild(card);
    return;
  }

  // Flashcards
  if (!Array.isArray(cs.cards)) cs.cards = [];
  const formCard = document.createElement('form');
  formCard.className = 'study-card study-inline-form';
  formCard.innerHTML = `
    <strong>암기 카드 추가 (${cs.cards.length}장)</strong>
    <input id="csubj-card-q" type="text" class="field-input" placeholder="질문 또는 단어 (앞면)">
    <input id="csubj-card-a" type="text" class="field-input" placeholder="정답 또는 핵심 해설 (뒷면)">
    <button type="submit" class="primary-btn sm">카드 추가</button>
  `;
  formCard.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = (formCard.querySelector('#csubj-card-q')?.value || '').trim();
    const a = (formCard.querySelector('#csubj-card-a')?.value || '').trim();
    if (!q || !a) return;
    cs.cards.unshift({ id: uid('crd'), q, a });
    markDirty(true, { fullSync: true });
    renderStudyPane();
  });
  area.appendChild(formCard);

  if (!cs.cards.length) {
    const empty = document.createElement('div');
    empty.className = 'study-card';
    empty.innerHTML = '<div class="muted-small">아직 등록한 암기 카드가 없습니다. 위에서 질문과 정답을 추가해 보세요.</div>';
    area.appendChild(empty);
    return;
  }
  for (const crd of cs.cards) {
    const fc = document.createElement('div');
    fc.className = 'study-card study-flash-card';
    fc.innerHTML = `
      <div class="set-card-head">
        <strong>${escapeHtml(crd.q)}</strong>
        <button type="button" class="danger-btn sm" data-del-card="${escapeHtml(crd.id)}">삭제</button>
      </div>
      <div class="muted-small">눌러서 정답 확인</div>
      <div class="study-flash-ans hidden">${escapeHtml(crd.a)}</div>
    `;
    fc.addEventListener('click', (e) => {
      if (e.target.closest('[data-del-card]')) return;
      fc.querySelector('.study-flash-ans')?.classList.toggle('hidden');
    });
    fc.querySelector('[data-del-card]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      cs.cards = cs.cards.filter((x) => x.id !== crd.id);
      markDirty(true, { fullSync: true });
      renderStudyPane();
    });
    area.appendChild(fc);
  }
}

function renderStudyPane() {
  const groups = ensureStudyGroups();
  if (!state.studyPage) state.studyPage = 'main';
  const mainPage = $('study-main-page');
  const detailPage = $('study-detail-page');
  const isDetail = state.studyPage === 'detail';
  if (mainPage) mainPage.classList.toggle('hidden', isDetail);
  if (detailPage) detailPage.classList.toggle('hidden', !isDetail);

  // ==================== PAGE 1: Study Main Screen (Left Categories + Right 3D Mascot) ====================
  if (!isDetail) {
    const editLbl = $('study-cat-edit-toggle-label');
    if (editLbl) editLbl.textContent = state.studyEditCats ? '완료' : '분류 관리';
    const catList = $('study-main-cat-list');
    if (catList) {
      catList.innerHTML = '';
      for (const g of groups) {
        const row = document.createElement('div');
        row.className = 'study-main-cat-row';
        const validSubjs = (g.subjects || []).map(getSubjectDescriptor).filter(Boolean);
        const subText = validSubjs.length
          ? validSubjs.slice(0, 6).map((s) => state.lang === 'vi' ? s.titleVi : state.lang === 'en' ? s.titleEn : s.title).join(' · ')
          : '눌러서 과목을 추가해 보세요';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'study-main-cat-btn';
        btn.innerHTML = `
          <div class="study-cat-btn-text">
            <div class="study-cat-btn-title">${escapeHtml(getStudyGroupTitle(g))}</div>
            <div class="study-cat-btn-sub">${escapeHtml(subText)}</div>
          </div>
          <span class="study-cat-btn-arrow" aria-hidden="true">›</span>
        `;
        btn.addEventListener('click', () => {
          state.studyActiveGroupId = g.id;
          state.studyPage = 'detail';
          state.studyEditCats = false;
          if (validSubjs.length && !validSubjs.some((s) => s.id === state.studySubject)) {
            state.studySubject = validSubjs[0].id;
            state.studyMode = validSubjs[0].isCustom ? 'materials' : 'mindmap';
          }
          state.studyGrammarChapter = 'all';
          state.studyVocabCat = 'all';
          state.studyVocabPage = 0;
          renderStudyPane();
          const scroller = $('home-study-pane')?.closest('.home-main') || document.scrollingElement;
          if (scroller) scroller.scrollTop = 0;
        });
        row.appendChild(btn);

        if (state.studyEditCats) {
          const eRow = document.createElement('div');
          eRow.className = 'equal-btn-grid cols-2';
          const renBtn = document.createElement('button');
          renBtn.type = 'button';
          renBtn.className = 'secondary-btn sm';
          renBtn.textContent = '이름 변경';
          renBtn.addEventListener('click', () => {
            const nextName = prompt('새 분류 이름을 입력하세요.', g.title);
            if (!nextName || !nextName.trim()) return;
            g.title = nextName.trim();
            g.titleVi = g.title;
            g.titleEn = g.title;
            markDirty(true, { fullSync: true });
            renderStudyPane();
          });
          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'danger-btn sm';
          delBtn.textContent = '분류 삭제';
          delBtn.addEventListener('click', () => {
            if (groups.length <= 1) { showToast('최소 1개 분류는 남겨 두어야 합니다.'); return; }
            const hasBuiltIn = (g.subjects || []).some((sid) => !!STUDY_SUBJECTS[sid]);
            const msg = hasBuiltIn
              ? `‘${g.title}’ 분류를 화면에서 삭제할까요? (기본 과목 학습 자료는 안전하게 보관됩니다)`
              : `‘${g.title}’ 분류를 삭제할까요?`;
            if (!confirm(msg)) return;
            state.data.prefs.studyGroups = groups.filter((x) => x.id !== g.id);
            markDirty(true, { fullSync: true });
            renderStudyPane();
          });
          eRow.append(renBtn, delBtn);
          row.appendChild(eRow);
        }
        catList.appendChild(row);
      }
    }
    return;
  }

  // ==================== PAGE 2: Separate Detail Page for Selected Category ====================
  const activeGrp = groups.find((g) => g.id === state.studyActiveGroupId) || groups[0];
  state.studyActiveGroupId = activeGrp.id;
  if ($('study-detail-cat-title')) $('study-detail-cat-title').textContent = getStudyGroupTitle(activeGrp);

  const validSubjs = (activeGrp.subjects || []).map(getSubjectDescriptor).filter(Boolean);
  const pillsWrap = $('study-subject-pills');
  const modeWrap = $('study-mode-tabs');
  const subWrap = $('study-submode-tabs');
  const area = $('study-content-area');
  if (!area) return;

  if (!validSubjs.length) {
    pillsWrap?.classList.add('hidden');
    modeWrap?.classList.add('hidden');
    subWrap?.classList.add('hidden');
    $('study-open-settings-btn')?.classList.add('hidden');
    area.innerHTML = '';
    const empty = document.createElement('div');
    empty.className = 'study-card';
    empty.innerHTML = `
      <strong style="font-size:16px">${escapeHtml(getStudyGroupTitle(activeGrp))}에 아직 등록된 과목이 없습니다</strong>
      <div class="muted-small">원하는 과목이나 수업 이름을 추가하면 휴대폰 교재 파일, NotebookLM 학습 세션, 요약 메모, 암기 카드를 이 페이지에서 바로 관리할 수 있습니다.</div>
      <div style="margin-top:8px">
        <button type="button" id="study-empty-add-subj-btn" class="primary-btn sm">+ 첫 학습 과목 만들기</button>
      </div>
    `;
    empty.querySelector('#study-empty-add-subj-btn')?.addEventListener('click', () => {
      $('study-subj-add-form')?.classList.remove('hidden');
      setTimeout(() => $('study-subj-add-name')?.focus(), 20);
    });
    area.appendChild(empty);
    return;
  }

  pillsWrap?.classList.remove('hidden');
  modeWrap?.classList.remove('hidden');
  $('study-open-settings-btn')?.classList.remove('hidden');

  let subj = validSubjs.find((s) => s.id === state.studySubject) || validSubjs[0];
  state.studySubject = subj.id;
  const subjId = subj.id;
  const isArch = subjId === 'arch_mech';
  const hasTracing = subjId === 'ko' || subjId === 'zh';

  if (pillsWrap) {
    pillsWrap.className = `study-subject-pills cols-${Math.min(6, Math.max(1, validSubjs.length))}`;
    pillsWrap.innerHTML = '';
    for (const s of validSubjs) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `study-pill${s.id === subjId ? ' active' : ''}`;
      b.textContent = state.lang === 'vi' ? s.titleVi : state.lang === 'en' ? s.titleEn : s.title;
      b.addEventListener('click', () => {
        state.studySubject = s.id;
        state.studyMode = s.isCustom ? 'materials' : 'mindmap';
        state.studyGrammarChapter = 'all';
        state.studyVocabCat = 'all';
        state.studyVocabPage = 0;
        renderStudyPane();
      });
      pillsWrap.appendChild(b);
    }
  }

  // Keep settings modal synced if open
  const settingsBtnLabel = $('study-settings-btn-label');
  if (settingsBtnLabel) settingsBtnLabel.textContent = trKo(state.lang, '학습설정', 'Cài đặt học', 'Study Settings');
  if (!$('study-link-modal')?.classList.contains('hidden')) renderStudySettingsModal();

  if (subj.isCustom) {
    renderCustomStudySubjectPane(area, activeGrp, subj);
    return;
  }

  // Top mode bar (equal-width grid)
  const modes = isArch
    ? [
        { id: 'mindmap', label: trKo(state.lang, '마인드맵 트리', 'Sơ đồ tư duy', 'Mind Map Tree') },
        { id: 'chapters', label: trKo(state.lang, '공식 · 이론 전권', 'Công thức · Lý thuyết', 'Full Theory') },
        { id: 'examQuiz', label: trKo(state.lang, '기출 실전 시험', 'Đề thi trắc nghiệm', 'Practice Exam') },
      ]
    : hasTracing
      ? [
          { id: 'mindmap', label: trKo(state.lang, '마인드맵 트리', 'Sơ đồ tư duy', 'Mind Map Tree') },
          { id: 'vocabBook', label: trKo(state.lang, '단어장', 'Từ vựng', 'Vocabulary') },
          { id: 'tracing', label: trKo(state.lang, '따라쓰기', 'Tập viết', 'Tracing') },
          { id: 'grammar', label: trKo(state.lang, '문법 교육', 'Ngữ pháp', 'Grammar') },
          { id: 'conversation', label: trKo(state.lang, '회화', 'Hội thoại', 'Conversation') },
          { id: 'vocabQuiz', label: trKo(state.lang, '단어 시험', 'Kiểm tra từ', 'Vocab Quiz') },
          { id: 'grammarQuiz', label: trKo(state.lang, '문법 시험', 'Kiểm tra ngữ pháp', 'Grammar Quiz') },
        ]
      : [
          { id: 'mindmap', label: trKo(state.lang, '마인드맵 트리', 'Sơ đồ tư duy', 'Mind Map Tree') },
          { id: 'vocabBook', label: trKo(state.lang, '단어장', 'Từ vựng', 'Vocabulary') },
          { id: 'grammar', label: trKo(state.lang, '문법 교육', 'Ngữ pháp', 'Grammar') },
          { id: 'conversation', label: trKo(state.lang, '회화', 'Hội thoại', 'Conversation') },
          { id: 'vocabQuiz', label: trKo(state.lang, '단어 시험', 'Kiểm tra từ', 'Vocab Quiz') },
          { id: 'grammarQuiz', label: trKo(state.lang, '문법 시험', 'Kiểm tra ngữ pháp', 'Grammar Quiz') },
        ];
  if (!modes.some((m) => m.id === state.studyMode)) state.studyMode = modes[0].id;

  if (modeWrap) {
    modeWrap.className = `study-mode-tabs ${isArch ? 'cols-3' : hasTracing ? 'cols-7' : 'cols-6'}`;
    modeWrap.innerHTML = '';
    for (const m of modes) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `study-pill${state.studyMode === m.id ? ' active' : ''}`;
      b.textContent = m.label;
      b.addEventListener('click', () => {
        state.studyMode = m.id;
        renderStudyPane();
      });
      modeWrap.appendChild(b);
    }
  }

  // Conversation Subgroups (#176): 일상 회화 · 시장 · 쇼핑 · 식당
  if (subWrap) {
    if (!isArch && state.studyMode === 'conversation') {
      subWrap.className = 'study-submode-tabs cols-4';
      subWrap.innerHTML = '';
      const subItems = [
        { id: 'conv', label: trKo(state.lang, '일상 회화', 'Hàng ngày', 'Daily') },
        { id: 'market', label: trKo(state.lang, '시장', 'Chợ', 'Market') },
        { id: 'shopping', label: trKo(state.lang, '쇼핑', 'Mua sắm', 'Shopping') },
        { id: 'dining', label: trKo(state.lang, '식당', 'Nhà hàng', 'Dining') },
      ];
      if (!subItems.some((s) => s.id === state.studyConvSub)) state.studyConvSub = 'conv';
      for (const sm of subItems) {
        const sb = document.createElement('button');
        sb.type = 'button';
        sb.className = `study-pill sub${state.studyConvSub === sm.id ? ' active' : ''}`;
        sb.textContent = sm.label;
        sb.addEventListener('click', () => {
          state.studyConvSub = sm.id;
          renderStudyPane();
        });
        subWrap.appendChild(sb);
      }
    } else {
      subWrap.className = 'study-submode-tabs hidden';
      subWrap.innerHTML = '';
    }
  }

  area.innerHTML = '';

  const curChapters = subj.curriculumChapters || [];
  const allUnits = isArch ? (subj.chapters || []) : (subj.grammar || []);
  const unitById = new Map(allUnits.map((u) => [u.id, u]));
  const doneMap = getStudyDoneMap(subjId);

  // 1) Textbook TOC & Prerequisite Sequence Mind Map Tree (#174)
  if (state.studyMode === 'mindmap') {
    if (!state.mmExpanded) state.mmExpanded = {};
    if (!state.mmExpanded[subjId]) {
      const init = {};
      curChapters.forEach((ch, idx) => { init[ch.id] = idx < 2; });
      state.mmExpanded[subjId] = init;
    }
    if (!state.mmUnitOpen) state.mmUnitOpen = {};
    const expMap = state.mmExpanded[subjId];
    const totalUnits = allUnits.length;
    const doneUnits = allUnits.filter((u) => !!doneMap[u.id]).length;
    const pct = totalUnits > 0 ? Math.round((doneUnits / totalUnits) * 100) : 0;
    const allOpen = curChapters.length > 0 && curChapters.every((ch) => !!expMap[ch.id]);

    const wrap = document.createElement('div');
    wrap.className = 'mm-tree-wrap';

    // Sequential Prerequisite Flow Map (#190: dark navy hero banner removed, toggle moved cleanly here)
    const seqPanel = document.createElement('div');
    seqPanel.className = 'mm-seq-panel';
    const seqTop = document.createElement('div');
    seqTop.className = 'mm-seq-head-row';
    const seqHead = document.createElement('div');
    seqHead.className = 'mm-seq-head';
    seqHead.textContent = `학습 필수 순서도 (${doneUnits}/${totalUnits}단원 완료 · 앞 단원부터 순서대로 따라가세요)`;
    const toggleAllBtn = document.createElement('button');
    toggleAllBtn.type = 'button';
    toggleAllBtn.id = 'mm-toggle-all-btn';
    toggleAllBtn.className = 'secondary-btn sm';
    toggleAllBtn.style.flexShrink = '0';
    toggleAllBtn.textContent = allOpen ? '전체 접기' : '전체 펼치기';
    toggleAllBtn.addEventListener('click', () => {
      const next = !allOpen;
      curChapters.forEach((ch) => { expMap[ch.id] = next; });
      renderStudyPane();
    });
    seqTop.append(seqHead, toggleAllBtn);
    seqPanel.appendChild(seqTop);
    const seqFlow = document.createElement('div');
    seqFlow.className = 'mm-seq-flow';
    curChapters.forEach((ch, idx) => {
      const cUnits = (ch.unitIds || []).map((id) => unitById.get(id)).filter(Boolean);
      const cDone = cUnits.filter((u) => !!doneMap[u.id]).length;
      const isComplete = cUnits.length > 0 && cDone === cUnits.length;
      const nodeBtn = document.createElement('button');
      nodeBtn.type = 'button';
      nodeBtn.className = `mm-seq-node${expMap[ch.id] ? ' active' : ''}${isComplete ? ' done' : ''}`;
      nodeBtn.innerHTML = `
        <div class="mm-seq-num"><span>${escapeHtml(ch.stage)}${idx < curChapters.length - 1 ? ' →' : ''}</span><span>${cDone}/${cUnits.length}</span></div>
        <div class="mm-seq-name">${escapeHtml(ch.title)}</div>
      `;
      nodeBtn.addEventListener('click', () => {
        expMap[ch.id] = true;
        renderStudyPane();
        setTimeout(() => {
          document.getElementById(`mm-ch-${ch.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      });
      seqFlow.appendChild(nodeBtn);
    });
    seqPanel.appendChild(seqFlow);
    wrap.appendChild(seqPanel);

    // Branching Trunk Tree
    const trunk = document.createElement('div');
    trunk.className = 'mm-tree-trunk';
    curChapters.forEach((ch, idx) => {
      const isOpen = !!expMap[ch.id];
      const cUnits = (ch.unitIds || []).map((id) => unitById.get(id)).filter(Boolean);
      const cDone = cUnits.filter((u) => !!doneMap[u.id]).length;

      const node = document.createElement('div');
      node.className = `mm-stage-node${isOpen ? ' open' : ''}`;
      node.id = `mm-ch-${ch.id}`;

      const tog = document.createElement('button');
      tog.type = 'button';
      tog.className = 'mm-stage-toggle';
      tog.innerHTML = `
        <div class="mm-stage-head-left">
          <div class="mm-stage-title-row">
            <span class="mm-stage-badge">${escapeHtml(ch.stage)} · 순서 ${idx + 1}</span>
            <span class="mm-stage-name">${escapeHtml(ch.title)}</span>
            <span class="collection-pill">${cDone}/${cUnits.length}</span>
          </div>
          ${ch.whyFirst ? `<div class="mm-stage-why">${escapeHtml(ch.whyFirst)}</div>` : ''}
          <div class="mm-prereq-ribbon">
            <span class="mm-prereq-chip">선수: ${escapeHtml(ch.prereqFrom || '기초')}</span>
            <span class="mm-prereq-chip next">연결: ${escapeHtml(ch.leadsTo || '다음 단원')}</span>
          </div>
        </div>
        <span class="mm-stage-chev" aria-hidden="true">›</span>
      `;
      tog.addEventListener('click', () => {
        expMap[ch.id] = !expMap[ch.id];
        renderStudyPane();
      });
      node.appendChild(tog);

      if (isOpen) {
        const uGrid = document.createElement('div');
        uGrid.className = 'mm-unit-grid';
        for (const u of cUnits) {
          const isDone = !!doneMap[u.id];
          const isUnitOpen = !!state.mmUnitOpen[u.id];
          const uNode = document.createElement('div');
          uNode.className = `mm-unit-node${isDone ? ' is-done' : ''}`;

          const uHead = document.createElement('button');
          uHead.type = 'button';
          uHead.className = 'mm-unit-head';
          uHead.innerHTML = `
            <div class="mm-unit-head-left">
              <span class="mm-unit-code">${escapeHtml(u.unitCode || '')}</span>
              <span class="mm-unit-title">${escapeHtml(u.title || '')}</span>
            </div>
            <span class="mm-stage-chev" style="${isUnitOpen ? 'transform:rotate(90deg)' : ''}">›</span>
          `;
          uHead.addEventListener('click', () => {
            state.mmUnitOpen[u.id] = !state.mmUnitOpen[u.id];
            renderStudyPane();
          });
          uNode.appendChild(uHead);

          if (isUnitOpen) {
            const ub = document.createElement('div');
            ub.className = 'mm-unit-body';
            if (isArch) {
              if (u.summary) ub.innerHTML += `<div class="study-phrase-mean">${escapeHtml(u.summary)}</div>`;
              for (const fm of (u.formulas || [])) {
                ub.innerHTML += `<div class="study-formula-row"><strong>${escapeHtml(fm.name)}</strong><code>${escapeHtml(fm.formula)}</code><div class="muted-small">${escapeHtml(fm.note || '')}</div></div>`;
              }
            } else {
              if (u.pattern) ub.innerHTML += `<code class="mm-branch-formula">${escapeHtml(u.pattern)}</code>`;
              const expTxt = state.lang === 'vi' ? u.explainVi : state.lang === 'en' ? u.explainEn : u.explainKo;
              if (expTxt) ub.innerHTML += `<div class="mm-branch-point">${escapeHtml(expTxt)}</div>`;
              if (u.pitfall) ub.innerHTML += `<div class="mm-pitfall-box"><strong>함정 주의:</strong> ${escapeHtml(u.pitfall)}</div>`;
              for (const ex of (u.examples || []).slice(0, 2)) {
                const exRow = document.createElement('div');
                exRow.className = 'mm-branch-ex';
                const exTxt = document.createElement('div');
                exTxt.className = 'mm-branch-ex-txt';
                exTxt.innerHTML = `<strong>${escapeHtml(ex.text)}</strong><small>${escapeHtml(state.lang === 'vi' ? ex.vi : state.lang === 'en' ? ex.en : ex.ko)}</small>`;
                const sp = document.createElement('button');
                sp.type = 'button';
                sp.className = 'lg-dark lg-mini-btn';
                sp.textContent = trKo(state.lang, '발음 듣기', 'Nghe', 'Listen');
                sp.addEventListener('click', () => speakSunnyText(ex.text, subj.ttsLang, false));
                exRow.append(exTxt, sp);
                ub.appendChild(exRow);
              }
            }
            const foot = document.createElement('div');
            foot.className = 'equal-btn-grid cols-2';
            const doneBtn = document.createElement('button');
            doneBtn.type = 'button';
            doneBtn.className = `mm-done-btn${isDone ? ' is-done' : ''}`;
            doneBtn.textContent = isDone ? '학습 완료됨 ✓' : '학습 완료 표시';
            doneBtn.addEventListener('click', () => {
              if (doneMap[u.id]) delete doneMap[u.id];
              else doneMap[u.id] = 1;
              markDirty(false);
              renderStudyPane();
            });
            const goBtn = document.createElement('button');
            goBtn.type = 'button';
            goBtn.className = 'secondary-btn sm';
            goBtn.textContent = isArch ? '이 장 이론 보기 →' : '이 장 문법 보기 →';
            goBtn.addEventListener('click', () => {
              state.studyGrammarChapter = ch.id;
              state.studyMode = isArch ? 'chapters' : 'grammar';
              renderStudyPane();
            });
            foot.append(doneBtn, goBtn);
            ub.appendChild(foot);
            uNode.appendChild(ub);
          }
          uGrid.appendChild(uNode);
        }
        node.appendChild(uGrid);
      }
      trunk.appendChild(node);
    });
    wrap.appendChild(trunk);
    area.appendChild(wrap);
    return;
  }

  // 1.5) Korean & Chinese Handwriting Tracing Studio (#188)
  if (!isArch && hasTracing && state.studyMode === 'tracing') {
    renderStudyTracingPane(area, {
      state,
      subjId,
      subj,
      vocabItems: getVocabItemsForSubject(subjId),
      vocabCategories: VOCAB_CATEGORIES,
      speak: speakSunnyText,
      markDirty,
      showToast,
      trKo,
      escapeHtml,
    });
    return;
  }

  // 2) 5,000+ Categorized Vocabulary Book (#175)
  if (!isArch && state.studyMode === 'vocabBook') {
    const allVocab = getVocabItemsForSubject(subjId);
    const counts = getVocabCountsByCategory();
    const learnedMap = getVocabLearnedMap(subjId);
    const learnedTotal = allVocab.filter((w) => !!learnedMap[w.id]).length;
    const catId = state.studyVocabCat || 'all';
    const filterMode = state.studyVocabFilter || 'all'; // all | todo | learned
    const q = (state.studyVocabSearch || '').trim().toLowerCase();
    const pageSize = 50;

    // Optional mini-quiz built from current category
    if (state.studyVocabMiniQuiz && state.studyVocabMiniQuiz.subjId === subjId && state.studyVocabMiniQuiz.items.length) {
      const mq = state.studyVocabMiniQuiz;
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'secondary-btn sm';
      backBtn.textContent = '← 단어장으로 돌아가기';
      backBtn.addEventListener('click', () => { state.studyVocabMiniQuiz = null; renderStudyPane(); });
      area.appendChild(backBtn);
      renderQuizIntoArea(`vmini_${mq.cat}`, mq.items);
      return;
    }

    const toolbar = document.createElement('div');
    toolbar.className = 'study-card vocab-toolbar';
    toolbar.innerHTML = `
      <div class="set-card-head">
        <strong>구분별 단어장 (전체 ${allVocab.length.toLocaleString()}단어)</strong>
        <span class="collection-pill">외움 ${learnedTotal.toLocaleString()} / ${allVocab.length.toLocaleString()}</span>
      </div>
      <div class="vocab-search-row">
        <input id="vocab-search-inp" type="search" class="field-input" placeholder="단어·병음·뜻 검색 (영어·한국어·중국어·베트남어·스페인어)" value="${escapeHtml(state.studyVocabSearch || '')}">
        <button type="button" id="vocab-search-clear" class="secondary-btn sm">초기화</button>
      </div>
    `;
    const fBar = document.createElement('div');
    fBar.className = 'equal-pill-grid cols-4';
    for (const fm of [
      { id: 'all', label: '전체 보기' },
      { id: 'todo', label: '안 외운 단어' },
      { id: 'learned', label: '외운 단어' },
      { id: 'quiz20', label: '이 구분 20문제' },
    ]) {
      const fb = document.createElement('button');
      fb.type = 'button';
      fb.className = `study-pill sub${filterMode === fm.id ? ' active' : ''}`;
      fb.textContent = fm.label;
      fb.addEventListener('click', () => {
        if (fm.id === 'quiz20') {
          const pool = allVocab.filter((w) => catId === 'all' ? true : w.cat === catId);
          if (pool.length < 4) return;
          const shuffled = pool.slice().sort(() => Math.random() - 0.5);
          const picks = shuffled.slice(0, Math.min(20, shuffled.length));
          const items = picks.map((w) => {
            const wrongs = pool.filter((x) => x.id !== w.id).sort(() => Math.random() - 0.5).slice(0, 3);
            const opts = [w, ...wrongs].sort(() => Math.random() - 0.5);
            const ansIdx = opts.findIndex((o) => o.id === w.id);
            const dispMean = (o) => subjId === 'ko' ? `${o.en} (${o.vi})` : (state.lang === 'vi' ? o.vi : state.lang === 'en' ? o.en : o.ko);
            return {
              q: `[${w.pos}] "${w.word}"의 뜻으로 알맞은 것은?`,
              ttsText: w.tts,
              choices: opts.map(dispMean),
              answer: ansIdx,
              explain: `${w.word}${w.pron ? ` (${w.pron})` : ''} = 한: ${w.ko} / 영: ${w.en} / 베: ${w.vi} / 스: ${w.es}${w.zh ? ` / 중: ${w.zh}(${w.py || ''})` : ''}`,
              choiceNotes: opts.map((o) => `${o.word} (${o.pos}): 한 ${o.ko} · 베 ${o.vi} · 영 ${o.en}${o.zh ? ` · 중 ${o.zh}` : ''}`),
            };
          });
          state.studyVocabMiniQuiz = { subjId, cat: catId, items };
          renderStudyPane();
          return;
        }
        state.studyVocabFilter = fm.id;
        state.studyVocabPage = 0;
        renderStudyPane();
      });
      fBar.appendChild(fb);
    }
    toolbar.appendChild(fBar);

    const catGrid = document.createElement('div');
    catGrid.className = 'vocab-cat-grid';
    const catList = [{ id: 'all', ko: '전체 구분', vi: 'Tất cả', en: 'All' }, ...VOCAB_CATEGORIES];
    for (const c of catList) {
      const cb = document.createElement('button');
      cb.type = 'button';
      cb.className = `vocab-cat-btn${catId === c.id ? ' active' : ''}`;
      const lbl = state.lang === 'vi' ? c.vi : state.lang === 'en' ? c.en : c.ko;
      cb.innerHTML = `<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(lbl)}</span><span class="vocab-cat-cnt">${(counts[c.id] || 0).toLocaleString()}</span>`;
      cb.addEventListener('click', () => {
        state.studyVocabCat = c.id;
        state.studyVocabPage = 0;
        renderStudyPane();
      });
      catGrid.appendChild(cb);
    }
    toolbar.appendChild(catGrid);
    area.appendChild(toolbar);

    toolbar.querySelector('#vocab-search-inp')?.addEventListener('input', (e) => {
      state.studyVocabSearch = e.target.value;
      state.studyVocabPage = 0;
      renderVocabRowsOnly();
    });
    toolbar.querySelector('#vocab-search-clear')?.addEventListener('click', () => {
      state.studyVocabSearch = '';
      state.studyVocabPage = 0;
      renderStudyPane();
    });

    const listHost = document.createElement('div');
    listHost.className = 'vocab-list';
    const pagerHost = document.createElement('div');
    pagerHost.className = 'vocab-pager';
    area.append(listHost, pagerHost);

    const renderVocabRowsOnly = () => {
      const sq = (state.studyVocabSearch || '').trim().toLowerCase();
      const filtered = allVocab.filter((w) => {
        if (catId !== 'all' && w.cat !== catId) return false;
        if (filterMode === 'todo' && learnedMap[w.id]) return false;
        if (filterMode === 'learned' && !learnedMap[w.id]) return false;
        if (sq && !`${w.en} ${w.ko} ${w.vi} ${w.es} ${w.zh || ''} ${w.py || ''}`.toLowerCase().includes(sq)) return false;
        return true;
      });
      const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      const pg = Math.max(0, Math.min(totalPages - 1, state.studyVocabPage || 0));
      state.studyVocabPage = pg;
      const slice = filtered.slice(pg * pageSize, (pg + 1) * pageSize);

      listHost.innerHTML = '';
      if (!slice.length) {
        listHost.innerHTML = `<div class="study-card"><div class="muted-small">조건에 맞는 단어가 없습니다.</div></div>`;
      } else {
        for (const w of slice) {
          const isLearned = !!learnedMap[w.id];
          const row = document.createElement('div');
          row.className = `vocab-row${isLearned ? ' is-learned' : ''}`;
          const m = document.createElement('div');
          m.className = 'vocab-row-main';
          m.innerHTML = `
            <div class="vocab-word-line">
              <span class="vocab-headword">${escapeHtml(w.word)}</span>
              ${w.pron ? `<span class="vocab-pinyin">${escapeHtml(w.pron)}</span>` : ''}
              <span class="vocab-pos">${escapeHtml(w.pos)}</span>
            </div>
            <div class="vocab-mean">${escapeHtml(
              subjId === 'en' ? `한 ${w.ko} · 베 ${w.vi} · 스 ${w.es}${w.zh ? ` · 중 ${w.zh}` : ''}`
                : subjId === 'ko' ? `영 ${w.en} · 베 ${w.vi} · 스 ${w.es}${w.zh ? ` · 중 ${w.zh}` : ''}`
                  : subjId === 'vi' ? `한 ${w.ko} · 영 ${w.en} · 스 ${w.es}${w.zh ? ` · 중 ${w.zh}` : ''}`
                    : subjId === 'zh' ? `한 ${w.ko} · 영 ${w.en} · 베 ${w.vi} · 스 ${w.es}`
                      : `한 ${w.ko} · 영 ${w.en} · 베 ${w.vi}${w.zh ? ` · 중 ${w.zh}` : ''}`
            )}</div>
          `;
          const acts = document.createElement('div');
          acts.className = 'vocab-row-acts';
          const sp = document.createElement('button');
          sp.type = 'button';
          sp.className = 'lg-dark lg-mini-btn';
          sp.textContent = trKo(state.lang, '발음', 'Nghe', 'Audio');
          sp.addEventListener('click', () => speakSunnyText(w.tts, subj.ttsLang, false));
          acts.appendChild(sp);
          if (hasTracing) {
            const trBtn = document.createElement('button');
            trBtn.type = 'button';
            trBtn.className = 'secondary-btn sm';
            trBtn.textContent = trKo(state.lang, '따라쓰기', 'Tập viết', 'Trace');
            trBtn.addEventListener('click', () => {
              state.studyTracingJump = {
                text: w.word,
                pron: w.pron || '',
                mean: subjId === 'zh' ? `한 ${w.ko} · 영 ${w.en}` : `영 ${w.en} · 베 ${w.vi}`,
              };
              state.studyMode = 'tracing';
              renderStudyPane();
            });
            acts.appendChild(trBtn);
          }
          const lk = document.createElement('button');
          lk.type = 'button';
          lk.className = `mm-done-btn${isLearned ? ' is-done' : ''}`;
          lk.textContent = isLearned ? '외움 ✓' : '체크';
          lk.addEventListener('click', () => {
            if (learnedMap[w.id]) delete learnedMap[w.id];
            else learnedMap[w.id] = 1;
            markDirty(false);
            renderVocabRowsOnly();
          });
          acts.appendChild(lk);
          row.append(m, acts);
          listHost.appendChild(row);
        }
      }

      pagerHost.innerHTML = `
        <button type="button" id="vp-prev" class="secondary-btn sm"${pg <= 0 ? ' disabled' : ''}>← 이전 50개</button>
        <div class="vocab-pager-info">${pg + 1} / ${totalPages} (${filtered.length.toLocaleString()}단어)</div>
        <button type="button" id="vp-next" class="secondary-btn sm"${pg >= totalPages - 1 ? ' disabled' : ''}>다음 50개 →</button>
      `;
      pagerHost.querySelector('#vp-prev')?.addEventListener('click', () => { state.studyVocabPage = Math.max(0, pg - 1); renderVocabRowsOnly(); });
      pagerHost.querySelector('#vp-next')?.addEventListener('click', () => { state.studyVocabPage = Math.min(totalPages - 1, pg + 1); renderVocabRowsOnly(); });
    };
    renderVocabRowsOnly();
    return;
  }

  function renderQuizIntoArea(quizKey, list) {
    const sk = `${subjId}:${quizKey}`;
    if (!state.studyQuizState[sk]) state.studyQuizState[sk] = {};
    if (!state.studyExplainOpen) state.studyExplainOpen = {};
    if (!state.studyExplainOpen[sk]) state.studyExplainOpen[sk] = {};
    const answers = state.studyQuizState[sk];
    const expOpen = state.studyExplainOpen[sk];
    const correctCnt = list.filter((it, idx) => answers[idx] === it.answer).length;
    const answeredCnt = Object.keys(answers).length;
    const head = document.createElement('div');
    head.className = 'study-card';
    head.innerHTML = `<strong>${trKo(state.lang, `진행 ${answeredCnt}/${list.length} · 정답 ${correctCnt}개`, `Đã làm ${answeredCnt}/${list.length} · Đúng ${correctCnt}`, `Done ${answeredCnt}/${list.length} · Score ${correctCnt}`)}</strong>`;
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'secondary-btn sm';
    resetBtn.textContent = trKo(state.lang, '처음부터 다시 풀기', 'Làm lại từ đầu', 'Retry All');
    resetBtn.addEventListener('click', () => { state.studyQuizState[sk] = {}; state.studyExplainOpen[sk] = {}; renderStudyPane(); });
    head.appendChild(resetBtn);
    area.appendChild(head);

    list.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'study-card';
      const top = document.createElement('div');
      top.className = 'study-phrase-top';
      const qEl = document.createElement('div');
      qEl.className = 'study-phrase-main';
      qEl.textContent = `${idx + 1}. ${item.q}`;
      top.appendChild(qEl);
      if (item.ttsText) {
        const sp = document.createElement('button');
        sp.type = 'button';
        sp.className = 'lg-dark lg-mini-btn';
        sp.textContent = trKo(state.lang, '발음 듣기', 'Nghe', 'Listen');
        sp.addEventListener('click', () => speakSunnyText(item.ttsText, subj.ttsLang, false));
        top.appendChild(sp);
      }
      card.appendChild(top);
      const chWrap = document.createElement('div');
      chWrap.className = 'study-quiz-choices';
      const picked = answers[idx];
      item.choices.forEach((cTxt, cIdx) => {
        const cb = document.createElement('button');
        cb.type = 'button';
        cb.className = 'study-choice-btn';
        cb.textContent = `${cIdx + 1}) ${cTxt}`;
        if (picked !== undefined) {
          if (cIdx === item.answer) cb.classList.add('correct');
          else if (cIdx === picked && picked !== item.answer) cb.classList.add('wrong');
        }
        cb.addEventListener('click', () => {
          answers[idx] = cIdx;
          expOpen[idx] = true;
          renderStudyPane();
        });
        chWrap.appendChild(cb);
      });
      card.appendChild(chWrap);

      const isExpShown = !!expOpen[idx];
      const actRow = document.createElement('div');
      actRow.className = 'study-quiz-actions-row';
      const expToggleBtn = document.createElement('button');
      expToggleBtn.type = 'button';
      expToggleBtn.className = 'study-explain-toggle-btn';
      expToggleBtn.textContent = isExpShown
        ? trKo(state.lang, '해설 접기', 'Ẩn giải thích', 'Hide Explanation')
        : trKo(state.lang, '해설 보기', 'Xem giải thích', 'Show Explanation');
      expToggleBtn.addEventListener('click', () => { expOpen[idx] = !expOpen[idx]; renderStudyPane(); });
      actRow.appendChild(expToggleBtn);
      card.appendChild(actRow);

      if (isExpShown) {
        const ex = document.createElement('div');
        const statusCls = picked === undefined ? '' : (picked === item.answer ? ' is-correct' : ' is-wrong');
        ex.className = `study-quiz-explain-box${statusCls}`;
        const statusTxt = picked === undefined
          ? `정답: ${item.answer + 1}번 · 문제 해설`
          : picked === item.answer
            ? `정답입니다! (${item.answer + 1}번)`
            : `오답입니다 (내 답 ${picked + 1}번 / 정답 ${item.answer + 1}번)`;
        const hd = document.createElement('div');
        hd.className = 'study-explain-head';
        hd.textContent = statusTxt;
        ex.appendChild(hd);
        if (item.explain) {
          const core = document.createElement('div');
          core.innerHTML = `<strong>핵심 원리 · 풀이:</strong> ${escapeHtml(item.explain)}`;
          ex.appendChild(core);
        }
        if (Array.isArray(item.choiceNotes) && item.choiceNotes.length) {
          const cWrap = document.createElement('div');
          cWrap.className = 'study-choice-notes';
          item.choiceNotes.forEach((nTxt, cIdx) => {
            const cn = document.createElement('div');
            const cls = cIdx === item.answer ? ' is-correct' : (picked === cIdx ? ' is-wrong' : '');
            cn.className = `study-choice-note${cls}`;
            cn.textContent = `${cIdx + 1}) ${nTxt}`;
            cWrap.appendChild(cn);
          });
          ex.appendChild(cWrap);
        }
        card.appendChild(ex);
      }
      area.appendChild(card);
    });
  }

  // 3) Full Textbook Chapters (Structural Mechanics) or Grammar Units (4 Languages)
  if ((isArch && state.studyMode === 'chapters') || (!isArch && state.studyMode === 'grammar')) {
    const selCh = state.studyGrammarChapter || 'all';
    const gSearch = (state.studyGrammarSearch || '').trim().toLowerCase();

    const fCard = document.createElement('div');
    fCard.className = 'study-card vocab-toolbar';
    fCard.innerHTML = `
      <div class="set-card-head">
        <strong>${isArch ? `건축기사 구조역학 전권 (${allUnits.length}단원)` : `${subj.title} 정규 문법 전권 (${allUnits.length}단원)`}</strong>
        <span class="collection-pill">${curChapters.length}개 대단원</span>
      </div>
      <div class="vocab-search-row">
        <input id="grammar-search-inp" type="search" class="field-input" placeholder="단원명·공식·핵심 키워드 검색" value="${escapeHtml(state.studyGrammarSearch || '')}">
        <button type="button" id="grammar-search-clr" class="secondary-btn sm">전체</button>
      </div>
    `;
    const chPills = document.createElement('div');
    chPills.className = 'study-chapter-pills';
    const allPill = document.createElement('button');
    allPill.type = 'button';
    allPill.className = `study-pill sub${selCh === 'all' ? ' active' : ''}`;
    allPill.textContent = `전체 (${allUnits.length})`;
    allPill.addEventListener('click', () => { state.studyGrammarChapter = 'all'; renderStudyPane(); });
    chPills.appendChild(allPill);
    for (const ch of curChapters) {
      const pb = document.createElement('button');
      pb.type = 'button';
      pb.className = `study-pill sub${selCh === ch.id ? ' active' : ''}`;
      pb.textContent = ch.stage;
      pb.title = ch.title;
      pb.addEventListener('click', () => { state.studyGrammarChapter = ch.id; renderStudyPane(); });
      chPills.appendChild(pb);
    }
    fCard.appendChild(chPills);
    area.appendChild(fCard);

    fCard.querySelector('#grammar-search-inp')?.addEventListener('input', (e) => {
      state.studyGrammarSearch = e.target.value;
      renderUnitCards();
    });
    fCard.querySelector('#grammar-search-clr')?.addEventListener('click', () => {
      state.studyGrammarSearch = '';
      state.studyGrammarChapter = 'all';
      renderStudyPane();
    });

    const unitsHost = document.createElement('div');
    unitsHost.className = 'vocab-list';
    area.appendChild(unitsHost);

    const renderUnitCards = () => {
      unitsHost.innerHTML = '';
      const sq = (state.studyGrammarSearch || '').trim().toLowerCase();
      const filtered = allUnits.filter((u) => {
        if (selCh !== 'all' && u.chapterId !== selCh) return false;
        if (sq) {
          const hay = JSON.stringify(u).toLowerCase();
          if (!hay.includes(sq)) return false;
        }
        return true;
      });
      if (!filtered.length) {
        unitsHost.innerHTML = `<div class="study-card"><div class="muted-small">검색 조건에 맞는 단원이 없습니다.</div></div>`;
        return;
      }
      for (const u of filtered) {
        const isDone = !!doneMap[u.id];
        const card = document.createElement('div');
        card.className = 'study-card';
        const chMeta = curChapters.find((c) => c.id === u.chapterId);
        const top = document.createElement('div');
        top.className = 'set-card-head';
        top.innerHTML = `<div class="mm-stage-title-row"><span class="mm-unit-code">${escapeHtml(chMeta?.stage || '')} · ${escapeHtml(u.unitCode || '')}</span><span class="study-phrase-main">${escapeHtml(u.title)}</span></div>`;
        const dBtn = document.createElement('button');
        dBtn.type = 'button';
        dBtn.className = `mm-done-btn${isDone ? ' is-done' : ''}`;
        dBtn.textContent = isDone ? '완료 ✓' : '완료 표시';
        dBtn.addEventListener('click', () => {
          if (doneMap[u.id]) delete doneMap[u.id];
          else doneMap[u.id] = 1;
          markDirty(false);
          renderUnitCards();
        });
        top.appendChild(dBtn);
        card.appendChild(top);

        if (isArch) {
          if (u.summary) card.innerHTML += `<div class="study-phrase-pron">${escapeHtml(u.summary)}</div>`;
          for (const fm of (u.formulas || [])) {
            const fr = document.createElement('div');
            fr.className = 'study-formula-row';
            fr.innerHTML = `<strong>${escapeHtml(fm.name)}</strong><code>${escapeHtml(fm.formula)}</code><div class="muted-small">${escapeHtml(fm.note || '')}</div>`;
            card.appendChild(fr);
          }
          if (u.workedExample) {
            const ex = document.createElement('div');
            ex.className = 'study-quiz-explain';
            ex.innerHTML = `<strong>예제: ${escapeHtml(u.workedExample.q)}</strong><br>${(u.workedExample.steps || []).map((st) => escapeHtml(st)).join('<br>')}<br><strong>답: ${escapeHtml(u.workedExample.ans || '')}</strong>`;
            card.appendChild(ex);
          }
        } else {
          const expTxt = state.lang === 'vi' ? u.explainVi : state.lang === 'en' ? u.explainEn : u.explainKo;
          const fr = document.createElement('div');
          fr.className = 'study-formula-row';
          fr.innerHTML = `<code>${escapeHtml(u.pattern || '')}</code><div class="study-phrase-mean">${escapeHtml(expTxt || u.explainKo || '')}</div>`;
          card.appendChild(fr);
          if (u.pitfall) {
            const pf = document.createElement('div');
            pf.className = 'mm-pitfall-box';
            pf.innerHTML = `<strong>함정 주의:</strong> ${escapeHtml(u.pitfall)}`;
            card.appendChild(pf);
          }
          for (const ex of (u.examples || [])) {
            const row = document.createElement('div');
            row.className = 'study-phrase-top';
            const txtDiv = document.createElement('div');
            txtDiv.innerHTML = `<strong>${escapeHtml(ex.text)}</strong><div class="muted-small">${escapeHtml(state.lang === 'vi' ? ex.vi : state.lang === 'en' ? ex.en : ex.ko)}</div>`;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'lg-dark lg-mini-btn';
            btn.textContent = trKo(state.lang, '발음 듣기', 'Nghe', 'Listen');
            btn.addEventListener('click', () => speakSunnyText(ex.text, subj.ttsLang, false));
            row.append(txtDiv, btn);
            card.appendChild(row);
          }
        }
        unitsHost.appendChild(card);
      }
    };
    renderUnitCards();
    return;
  }

  // 4) Quizzes
  if (isArch && state.studyMode === 'examQuiz') {
    renderQuizIntoArea('examQuiz', subj.examQuiz || []);
    return;
  }
  if (state.studyMode === 'vocabQuiz' || state.studyMode === 'grammarQuiz') {
    renderQuizIntoArea(state.studyMode, subj[state.studyMode] || []);
    return;
  }

  // 5) Conversation Subgroups (#176)
  const subKey = state.studyConvSub || 'conv';
  const phrases = subj.phrases?.[subKey] || [];
  const headCard = document.createElement('div');
  headCard.className = 'study-card';
  const subTitles = { conv: '일상 회화', market: '시장 회화', shopping: '쇼핑 회화', dining: '식당 회화' };
  headCard.innerHTML = `<strong>${subTitles[subKey] || '회화'} (${phrases.length}문장)</strong>`;
  area.appendChild(headCard);

  for (const ph of phrases) {
    const card = document.createElement('div');
    card.className = 'study-card';
    const top = document.createElement('div');
    top.className = 'study-phrase-top';
    const main = document.createElement('div');
    main.innerHTML = `<div class="study-phrase-main">${escapeHtml(ph.text)}</div><div class="study-phrase-pron">${escapeHtml(ph.pron || '')}</div>`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lg-dark lg-mini-btn';
    btn.textContent = trKo(state.lang, '발음 듣기', 'Nghe', 'Listen');
    btn.addEventListener('click', () => speakSunnyText(ph.text, subj.ttsLang, false));
    if (hasTracing) {
      const pActs = document.createElement('div');
      pActs.className = 'vocab-row-acts';
      const trBtn = document.createElement('button');
      trBtn.type = 'button';
      trBtn.className = 'secondary-btn sm';
      trBtn.textContent = trKo(state.lang, '따라쓰기', 'Tập viết', 'Trace');
      trBtn.addEventListener('click', () => {
        state.studyTracingJump = { text: ph.text, pron: ph.pron || '', mean: ph.ko || ph.en || '' };
        state.studyMode = 'tracing';
        renderStudyPane();
      });
      pActs.append(btn, trBtn);
      top.append(main, pActs);
    } else {
      top.append(main, btn);
    }
    const mean = document.createElement('div');
    mean.className = 'study-phrase-mean';
    mean.textContent = state.lang === 'vi'
      ? `${ph.vi || ''}  (${ph.en || ph.ko || ''})`
      : state.lang === 'en'
        ? `${ph.en || ''}  (${ph.ko || ph.vi || ''})`
        : `${ph.ko || ''}  (${ph.en || ph.vi || ''})`;
    card.append(top, mean);
    area.appendChild(card);
  }
}

async function init() {
  buildColorPalettes();
  // 0ms synchronous boot: NEVER block initial render on IndexedDB or network!
  state.data = loadStateSync();
  let pruned = pruneAutoTranscriptNotes(state.data);
  bindEvents();
  applyCurrentLanguage();
  applyCleanPrivacyIsolationUI();
  initIosInstallCoach();
  initPcInstallCoach();

  // Immediately restore open note from local cache BEFORE awaiting IndexedDB or network (zero Home flash on rotate!)
  const earlyHash = parseHashView();
  const earlyLock = readOpenViewLock();
  const earlyNoteId = earlyHash?.mode === 'note'
    ? earlyHash.noteId
    : earlyHash?.mode === 'home'
      ? null
      : (earlyLock?.openNoteId || state.data.prefs?.openNoteId || null);
  const earlyPageIdx = earlyHash?.mode === 'note'
    ? (earlyHash.pageIdx || 0)
    : (earlyLock?.openPageIndex ?? state.data.prefs?.openPageIndex ?? 0);
  const earlyRestoreOpts = {
    zoomOverride: earlyLock?.openZoomOverride ?? state.data.prefs?.openZoomOverride ?? null,
    scrollRatioY: earlyLock?.openScrollRatioY ?? state.data.prefs?.openScrollRatioY ?? 0,
    scrollRatioX: earlyLock?.openScrollRatioX ?? state.data.prefs?.openScrollRatioX ?? 0,
  };

  state.tool = state.data.prefs?.lastTool || 'pen';
  renderHome();
  const earlyNoteExists = earlyNoteId && state.data.notes.some((n) => n.id === earlyNoteId && !n.trashed);
  if (earlyNoteExists) {
    openNote(earlyNoteId, false, earlyPageIdx, earlyRestoreOpts, true);
  }

  // Run IndexedDB load & parallel server probe in background
  setupPwaAndUpdates();
  bindV18ExtrasEvents();
  bindV32Events();
  try {
    const usp = new URLSearchParams(location.search);
    if (usp.has('u')) {
      usp.delete('u');
      const qs = usp.toString();
      history.replaceState(null, '', location.pathname + (qs ? `?${qs}` : '') + location.hash);
      setTimeout(() => showToast(trKo(state.lang, `최신 버전(v${APP_VERSION}) 업데이트 적용 완료!`, `Đã cập nhật lên bản mới nhất (v${APP_VERSION})!`, `Updated to latest version (v${APP_VERSION})!`), 2800), 250);
    }
  } catch (_) {}
  const [idbState] = await Promise.all([
    loadState().catch(() => null),
    resolveApiBase(),
  ]);

  let stateUpdated = false;
  if (idbState && Array.isArray(idbState.notes) && !idbState._isFreshDefault) {
    const mergedIdb = mergeAppStates(state.data, idbState);
    if (mergedIdb !== state.data) {
      const defaults = { lastTool: 'pen', openNoteId: null, openPageIndex: 0, openRecordingId: null };
      mergedIdb.prefs = { ...defaults, ...(mergedIdb.prefs || {}) };
      state.data = mergedIdb;
      stateUpdated = true;
    }
  }
  applyCurrentLanguage();

  if (state.serverReachable) {
    try {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 4500);
      const res = await fetch(apiUrl('/api/ui-state'), { signal: ctrl.signal });
      clearTimeout(tid);
      if (res.ok) {
        const payload = await res.json();
        if (payload && payload.state && Array.isArray(payload.state.notes)) {
          const merged = mergeAppStates(state.data, payload.state);
          const defaults = { lastTool: 'pen', openNoteId: null, openPageIndex: 0, openRecordingId: null };
          merged.prefs = { ...defaults, ...(merged.prefs || {}) };
          state.data = merged;
          if (pruneAutoTranscriptNotes(state.data)) pruned = true;
          saveState(state.data);
          stateUpdated = true;
        }
      }
    } catch (_) { /* offline */ }
  }

  updateSandboxBanner();
  if (pruned) markDirty(true);

  if (stateUpdated) {
    state.tool = state.data.prefs?.lastTool || 'pen';
    renderHome();
  }
  if (state.serverReachable) {
    await loadRecordingsFromServer();
    fetchMcpBundleMeta();
  } else {
    const localRecs = await loadLocalMediaRecordings();
    if (localRecs.length > 0) {
      state.recordings = localRecs;
      renderDrawer();
      renderHomeRecordings();
      if (state.filter === 'dashboard') renderDashboardPane();
      updateBottomNavUI();
    }
  }
  if (!state.data.fxCache || Date.now() - (state.data.fxCache.updatedAt || 0) > 15 * 60 * 1000) {
    refreshFxRates(false);
  }
  if (state.data.prefs?.authToken) {
    syncAccountVaultNow(true);
  }
  refreshSharedItemsNow();

  // Android native back-button handler (#130)
  window.__sunnyHandleAndroidBack = () => {
    const dictPopup = $('dictate-popup-modal');
    if (dictPopup && !dictPopup.classList.contains('hidden')) {
      stopDictation(false);
      return true;
    }
    const openModal = document.querySelector('.modal-overlay:not(.hidden)');
    if (openModal) {
      openModal.classList.add('hidden');
      return true;
    }
    if (state.openPopover) {
      closePopovers();
      return true;
    }
    if (state.penCardOpen) {
      closePenCard();
      return true;
    }
    if ($('editor-view')?.classList.contains('active') || $('recording-view')?.classList.contains('active')) {
      goHome();
      return true;
    }
    if (state.filter !== 'dashboard') {
      state.filter = 'dashboard';
      renderHome();
      return true;
    }
    return false;
  };

  const hashView = parseHashView();
  const viewLock = readOpenViewLock();
  let targetNoteId = null;
  let targetPageIdx = 0;
  let targetRecId = null;

  if (hashView?.mode === 'note') {
    targetNoteId = hashView.noteId;
    targetPageIdx = hashView.pageIdx || 0;
  } else if (hashView?.mode === 'rec') {
    targetRecId = hashView.recId;
  } else if (hashView?.mode === 'home') {
    targetNoteId = null;
    targetRecId = null;
  } else if (viewLock?.openNoteId) {
    targetNoteId = viewLock.openNoteId;
    targetPageIdx = viewLock.openPageIndex || 0;
  } else if (viewLock?.openRecordingId) {
    targetRecId = viewLock.openRecordingId;
  } else if (state.data.prefs?.openNoteId) {
    targetNoteId = state.data.prefs.openNoteId;
    targetPageIdx = state.data.prefs.openPageIndex || 0;
  } else if (state.data.prefs?.openRecordingId) {
    targetRecId = state.data.prefs.openRecordingId;
  }

  const targetNoteExists = targetNoteId && state.data.notes.some((n) => n.id === targetNoteId && !n.trashed);
  const restoreOpts = {
    zoomOverride: viewLock?.openZoomOverride ?? state.data.prefs?.openZoomOverride ?? null,
    scrollRatioY: viewLock?.openScrollRatioY ?? state.data.prefs?.openScrollRatioY ?? 0,
    scrollRatioX: viewLock?.openScrollRatioX ?? state.data.prefs?.openScrollRatioX ?? 0,
  };

  if (targetNoteExists) {
    if (state.activeNoteId !== targetNoteId || !$('editor-view').classList.contains('active')) {
      openNote(targetNoteId, false, targetPageIdx, restoreOpts);
    } else if (stateUpdated) {
      // Refresh merged strokes/content in place without kicking user out of the editor!
      const curNote = activeNote();
      if (curNote && document.activeElement !== $('editor-title-input')) {
        $('editor-title-input').value = curNote.title || '';
      }
      renderEditorPages();
      if (restoreOpts.scrollRatioY > 0 || restoreOpts.scrollRatioX > 0) {
        const scroller = $('pages-scroll');
        if (scroller && restoreOpts.scrollRatioY > 0) {
          scroller.scrollTop = Math.max(0, restoreOpts.scrollRatioY * scroller.scrollHeight - scroller.clientHeight * 0.5);
        }
      }
    }
  } else if (targetRecId && state.recordings.some((r) => r.id === targetRecId)) {
    openRecordingDetail(targetRecId);
  }
}

init();
