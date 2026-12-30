/** Local IndexedDB storage & default starter data for SNotes iPad. */

export const PAGE_W = 794;
export const PAGE_H = 1123;

export const TEMPLATES = [
  { id: 'blank', name: '무지', nameVi: 'Trắng trơn', nameEn: 'Blank' },
  { id: 'lined', name: '줄노트', nameVi: 'Kẻ ngang', nameEn: 'Lined' },
  { id: 'grid', name: '모눈종이', nameVi: 'Ô vuông', nameEn: 'Grid' },
  { id: 'dot', name: '점선', nameVi: 'Chấm bi', nameEn: 'Dotted' },
  { id: 'cornell', name: '코넬식', nameVi: 'Cornell', nameEn: 'Cornell' },
  { id: 'planner', name: '계획표', nameVi: 'Kế hoạch', nameEn: 'Planner' },
];

export const BACKGROUNDS = [
  { id: 'white', name: '순백색', nameVi: 'Trắng tinh', nameEn: 'White', color: '#ffffff', dark: false },
  { id: 'cream', name: '미색', nameVi: 'Kem nhạt', nameEn: 'Cream', color: '#fcf9f2', dark: false },
  { id: 'yellow', name: '연노랑', nameVi: 'Vàng nhạt', nameEn: 'Light Yellow', color: '#fff8d6', dark: false },
  { id: 'mint', name: '연민트', nameVi: 'Xanh bạc hà', nameEn: 'Mint', color: '#effaf3', dark: false },
  { id: 'dark', name: '어두운', nameVi: 'Tối', nameEn: 'Dark', color: '#222934', dark: true },
];

export const FOLDER_COLORS = [
  '#ff6b2c', '#1e64e8', '#1d8f52', '#e53935', '#6e56cf', '#656e7d',
];

export const DEFAULT_CATEGORIES = [
  { id: 'cat_work', name: '업무', nameVi: 'Công việc', nameEn: 'Work', color: '#1e64e8', order: 0, builtIn: true },
  { id: 'cat_personal', name: '가족 · 개인', nameVi: 'Gia đình · Cá nhân', nameEn: 'Family & Personal', color: '#1d8f52', order: 1, builtIn: true },
  { id: 'cat_study', name: '학교 · 학습', nameVi: 'Học tập', nameEn: 'Study', color: '#6e56cf', order: 2, builtIn: true },
  { id: 'cat_idea', name: '아이디어 · 메모', nameVi: 'Ý tưởng', nameEn: 'Ideas & Notes', color: '#ff6b2c', order: 3, builtIn: true },
  { id: 'cat_emergency', name: '비상 · 증빙', nameVi: 'Khẩn cấp · Bằng chứng', nameEn: 'Emergency & Proof', color: '#e53935', order: 4, builtIn: true },
];

export function ensureDefaultCategories(data) {
  if (!data) return false;
  if (!Array.isArray(data.folders)) data.folders = [];
  if (data.folders.length === 0) {
    data.folders = DEFAULT_CATEGORIES.map((c) => ({ ...c }));
    return true;
  }
  return false;
}

export const PEN_COLORS = [
  '#1f242d', '#1e64e8', '#e53935', '#1d8f52',
  '#ff6b2c', '#6e56cf', '#795548', '#f1f4f9',
];

export const HL_COLORS = [
  '#ffe047', '#a8f07e', '#8ce0ff', '#ffb6d9', '#ffd093', '#d7b8ff',
];

export const PENCIL_LEADS = ['4H', 'HB', '4B'];

export const COLOR_FAMILIES = [
  { id: 'graphite', name: '흑연·검정', base: '#2b303a', defaultPenStep: 7, defaultPencilStep: 7, defaultHlStep: 1, shades: ['#e2e6ee', '#c5ccd8', '#a6b0c0', '#8792a4', '#697386', '#4f5768', '#383f4d', '#232832', '#12151b'] },
  { id: 'red', name: '빨강', base: '#e53935', defaultPenStep: 4, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#fde2e1', '#fabbb9', '#f68e8b', '#f0625e', '#e53935', '#c62828', '#9e1c1c', '#751212', '#4a0a0a'] },
  { id: 'orange', name: '주황', base: '#ff6b2c', defaultPenStep: 4, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#ffe6db', '#ffc5ab', '#ffa077', '#ff834f', '#ff6b2c', '#db5016', '#b03c0c', '#822a06', '#541a03'] },
  { id: 'yellow', name: '노랑', base: '#f5b800', defaultPenStep: 5, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#fff8d6', '#ffef9e', '#ffe047', '#ffd000', '#f5b800', '#cc9600', '#9e7300', '#705100', '#473300'] },
  { id: 'lime', name: '연두', base: '#7cb305', defaultPenStep: 4, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#eef9d6', '#d6f09e', '#b7e35f', '#98cc29', '#7cb305', '#618f00', '#486b00', '#314a00', '#1d2c00'] },
  { id: 'green', name: '초록', base: '#1d8f52', defaultPenStep: 4, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#dcf5e7', '#b0e6c8', '#7dd4a5', '#47b57b', '#1d8f52', '#157340', '#0e572f', '#083d20', '#042412'] },
  { id: 'teal', name: '청록', base: '#0097a7', defaultPenStep: 4, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#d9f5f8', '#aae8ef', '#71d6e2', '#33b8c7', '#0097a7', '#007987', '#005c66', '#003f47', '#00262b'] },
  { id: 'blue', name: '파랑', base: '#1e64e8', defaultPenStep: 4, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#dde8fd', '#b6cefa', '#86aef6', '#528af0', '#1e64e8', '#154ec0', '#0e3b94', '#082869', '#041740'] },
  { id: 'indigo', name: '남색', base: '#3f51b5', defaultPenStep: 4, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#e2e5f8', '#bdc4ee', '#919de2', '#6575d1', '#3f51b5', '#303f9f', '#232f7a', '#171f54', '#0c1130'] },
  { id: 'purple', name: '보라', base: '#7c3aed', defaultPenStep: 4, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#ede4fe', '#d3bdfc', '#b48ff9', '#9764f4', '#7c3aed', '#6326cf', '#4b1aa6', '#341078', '#1f084a'] },
  { id: 'pink', name: '분홍', base: '#e91e8c', defaultPenStep: 4, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#fce0ef', '#f8b5da', '#f384c1', '#ee51a7', '#e91e8c', '#c21572', '#960e57', '#6b083d', '#420425'] },
  { id: 'brown', name: '갈색', base: '#8d5524', defaultPenStep: 4, defaultPencilStep: 4, defaultHlStep: 2, shades: ['#f5e8dc', '#e5c8ad', '#d1a379', '#b37b4a', '#8d5524', '#70421a', '#543012', '#3b200b', '#241305'] },
];

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function isDarkBg(color) {
  return color === '#222934';
}

export function makePage(overrides = {}) {
  return {
    id: uid('pg'),
    template: 'lined',
    background: '#ffffff',
    html: '',
    pdfDataUrl: null,
    strokes: [],
    floating: [],
    ...overrides,
  };
}

export const IS_CLEAN_STANDALONE = typeof window !== 'undefined' && (
  !!window.__SUNNY_CLEAN_STANDALONE__ ||
  (typeof location !== 'undefined' && /\.github\.io$/i.test(location.hostname || ''))
);

function detectInitialSpeechCode() {
  try {
    if (typeof window !== 'undefined') {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'vi') return 'vi-VN';
      if (q === 'en') return 'en-US';
      if (q === 'ko') return 'ko-KR';
      const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'ko']);
      for (const raw of langs) {
        const low = String(raw || '').toLowerCase();
        if (low.startsWith('vi')) return 'vi-VN';
        if (low.startsWith('ko')) return 'ko-KR';
        if (low.startsWith('en')) return 'en-US';
      }
    }
  } catch (_) { /* ignore */ }
  return 'ko-KR';
}

export function createDefaultState() {
  const now = Date.now();
  const folderWork = { id: 'fld_work', name: '업무 회의', color: '#ff6b2c', order: 0 };
  const folderPersonal = { id: 'fld_personal', name: '개인 메모', color: '#1e64e8', order: 1 };
  const folderIdea = { id: 'fld_idea', name: '아이디어', color: '#1d8f52', order: 2 };

  const samplePage = makePage({
    template: 'lined',
    background: '#ffffff',
    html: [
      '<div><span style="font-size:24px;"><b>SUNNY NOTE 아이패드 메모</b></span></div>',
      '<div><br></div>',
      '<div>키보드로 바로 글자를 입력하고, 위나 옆 빈 공간에 애플펜슬로 바로 필기할 수 있습니다.</div>',
      '<div>페이지 이동과 화면 확대·축소는 <b>두 손가락 터치</b>로만 작동해 필기 중 화면이 흔들리지 않습니다.</div>',
      '<div><br></div>',
      '<div class="check-line" contenteditable="false"><input type="checkbox" checked><span class="check-text" contenteditable="true">키보드 타이핑과 손글씨 한 페이지에 함께 쓰기</span></div>',
      '<div class="check-line" contenteditable="false"><input type="checkbox"><span class="check-text" contenteditable="true">형광펜 밑줄 긋고 \'형광펜만 지우기\'로 정리하기</span></div>',
      '<div class="check-line" contenteditable="false"><input type="checkbox"><span class="check-text" contenteditable="true">올가미로 손글씨를 감싸서 위치 옮기기</span></div>',
    ].join(''),
    strokes: [
      {
        id: uid('st'),
        tool: 'highlighter',
        penType: 'highlighter',
        color: '#ffe047',
        size: 20,
        pressureEnabled: false,
        opacity: 0.44,
        points: [
          { x: 60, y: 170, p: 0.5 },
          { x: 420, y: 170, p: 0.5 },
        ],
      },
      {
        id: uid('st'),
        tool: 'pen',
        penType: 'fountain',
        color: '#1e64e8',
        size: 3.2,
        pressureEnabled: true,
        points: [
          { x: 520, y: 152, p: 0.4 },
          { x: 538, y: 148, p: 0.65 },
          { x: 558, y: 156, p: 0.72 },
          { x: 576, y: 149, p: 0.58 },
          { x: 598, y: 154, p: 0.62 },
          { x: 620, y: 146, p: 0.45 },
        ],
      },
      {
        id: uid('st'),
        tool: 'pen',
        penType: 'ballpoint',
        color: '#e53935',
        size: 2.5,
        pressureEnabled: false,
        points: [
          { x: 56, y: 108, p: 0.5 },
          { x: 356, y: 108, p: 0.5 },
          { x: 356, y: 62, p: 0.5 },
          { x: 56, y: 62, p: 0.5 },
          { x: 56, y: 108, p: 0.5 },
        ],
      },
    ],
  });

  const sampleNote = {
    id: 'note_welcome',
    title: 'SUNNY NOTE · 빠른 사용법',
    folderId: folderWork.id,
    favorite: true,
    trashed: false,
    createdAt: now - 3600 * 1000,
    updatedAt: now - 60 * 1000,
    pages: [samplePage],
    audios: [],
  };

  return {
    version: 1,
    folders: IS_CLEAN_STANDALONE ? DEFAULT_CATEGORIES.map((c) => ({ ...c })) : [folderWork, folderPersonal, folderIdea, ...DEFAULT_CATEGORIES.filter((c) => c.id === 'cat_study' || c.id === 'cat_emergency').map((c) => ({ ...c }))],
    notes: IS_CLEAN_STANDALONE ? [] : [sampleNote],
    schedules: [],
    todos: [],
    expenses: [],
    mealLogs: [],
    studyFiles: [],
    golfRounds: [],
    golfCourses: [],
    golfClubs: [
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
    ],
    fxCache: null,
    customFlights: {},
    prefs: {
      lang: 'auto',
      transcribeLang: 'auto',
      dailyCalorieGoal: 1800,
      childProfile: { age: '', heightCm: '', weightKg: '' },
      fxBuyKrw: 0,
      fxSellKrw: 0,
      infoSubTab: 'fx',
      scheduleViewMode: 'integrated',
      schedulePeriod: 'month',
      tabSide: 'left',
      showMascot: true,
      showBriefing: true,
      mascotBriefDefaultOnV351: true,
      vocabLearned: {},
      studyDoneUnits: {},
      golfUnit: 'm',
      golfStimp: 2.8,
      todoLayout: 'list',
      pomoMinutes: 25,
      googleClientId: '',
      gcalSyncEnabled: true,
      studyLinks: {},
      cloudSyncUrl: '',
      authUser: null,
      authToken: '',
      googleDriveToken: '',
      shareGuestKey: uid('guest'),
      joinedShareCodes: [],
      firedAlarms: {},
      activeSpeechLang: detectInitialSpeechCode(),
      speechLangUserChosen: false,
      speechLangs: [
        { code: 'ko-KR', short: 'ko', label: '한국어' },
        { code: 'vi-VN', short: 'vi', label: '베트남어 (Tiếng Việt)' },
        { code: 'en-US', short: 'en', label: '영어 (English)' },
      ],
      notebookDocUrl: '',
      customUpdateUrl: '',
      viewMode: 'vertical',     // vertical | single | spread
      dock: 'bottom',           // top | bottom | left | right
      homeLayout: 'grid',       // grid | list
      sortBy: 'updatedDesc',
      penOnly: true,
      penType: 'fountain',
      pencilLead: 'HB',
      penColor: '#1857eb',
      penSize: 2.2,
      penPressure: true,
      hlColor: '#ffe047',
      hlSize: 2.5,
      hlStraight: false,
      eraserMode: 'stroke',     // stroke | area
      eraserSize: 18,
      eraserHlOnly: false,
      shapeSnap: false,
      lastTool: 'pen',
      openNoteId: null,
      openPageIndex: 0,
      openRecordingId: null,
      scaleMax5V1: true,
      samsungMinimalUiV1: true,
      toolColors: {
        pencil: '#1f242d',
        fountain: '#1857eb',
        ballpoint: '#1f242d',
        brush: '#1d8f52',
        highlighter: '#ffe047',
      },
      toolSizes: {
        pencil: 2.2,
        fountain: 2.2,
        ballpoint: 1.6,
        brush: 2.4,
        highlighter: 2.5,
      },
      toolBaseIdx: {
        pencil: 0,
        fountain: 7,
        ballpoint: 0,
        brush: 5,
        highlighter: 3,
      },
      favoritePens: [
        { id: 'fav_1', penType: 'ballpoint', color: '#1f242d', size: 2.5, pressure: false },
        { id: 'fav_2', penType: 'fountain', color: '#1e64e8', size: 3.5, pressure: true },
        { id: 'fav_3', penType: 'ballpoint', color: '#e53935', size: 2.5, pressure: false },
      ],
    },
  };
}

const DB_NAME = IS_CLEAN_STANDALONE ? 'snotes_personal_clean_v1' : 'snotes_ipad_v1';
const DB_STORE = 'state';
const STATE_KEY = 'app_state';
const STATE_WIN_PREFIX = IS_CLEAN_STANDALONE ? 'SUNNY_CLEAN_STATE:' : 'SUNNY_STATE:';
const MEDIA_DB_NAME = IS_CLEAN_STANDALONE ? 'snotes_clean_media_v1' : 'snotes_media_v1';
const MEDIA_STORE = 'media';
let memoryFallbackState = null;

function isOpaqueSandboxOrigin() {
  try {
    if (typeof window === 'undefined') return true;
    const proto = String(location.protocol || '');
    if (proto === 'about:' || proto === 'data:' || proto === 'blob:') return true;
    if (typeof window.origin === 'string' && window.origin === 'null') return true;
  } catch (_) {
    return true;
  }
  return false;
}

export function canUseLocalStorage() {
  try {
    const testKey = '__sunny_ls_probe__';
    localStorage.setItem(testKey, '1');
    localStorage.removeItem(testKey);
    return true;
  } catch (_) {
    return false;
  }
}

function openDb(timeoutMs = 350) {
  return new Promise((resolve, reject) => {
    if (isOpaqueSandboxOrigin() || !('indexedDB' in window) || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        reject(new Error('IndexedDB open timeout'));
      }
    }, timeoutMs);
    let req;
    try {
      req = indexedDB.open(DB_NAME, 1);
    } catch (err) {
      clearTimeout(timer);
      settled = true;
      reject(err);
      return;
    }
    req.onupgradeneeded = () => {
      try {
        const db = req.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE);
        }
      } catch (_) { /* ignore */ }
    };
    req.onsuccess = () => {
      clearTimeout(timer);
      const db = req.result;
      try { db.onversionchange = () => { try { db.close(); } catch (_) {} }; } catch (_) {}
      if (!settled) {
        settled = true;
        resolve(db);
      } else {
        try { db.close(); } catch (_) {}
      }
    };
    req.onerror = () => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        reject(req.error || new Error('IndexedDB open error'));
      }
    };
    req.onblocked = () => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        reject(new Error('IndexedDB blocked'));
      }
    };
  });
}

function parseSavedJson(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.notes) && Array.isArray(parsed.folders)) return parsed;
  } catch (_) { /* ignore */ }
  return null;
}

function readWindowNameState() {
  try {
    if (typeof window !== 'undefined' && typeof window.name === 'string' && window.name.startsWith(STATE_WIN_PREFIX)) {
      return parseSavedJson(window.name.slice(STATE_WIN_PREFIX.length));
    }
  } catch (_) { /* ignore */ }
  return null;
}

function normalizeLoadedState(chosen) {
  const defaults = createDefaultState().prefs;
  const prevPrefs = chosen.prefs || {};
  chosen.prefs = { ...defaults, ...prevPrefs };
  chosen.prefs.toolColors = { ...defaults.toolColors, ...(prevPrefs.toolColors || {}) };
  chosen.prefs.toolSizes = { ...defaults.toolSizes, ...(prevPrefs.toolSizes || {}) };
  chosen.prefs.toolBaseIdx = { ...defaults.toolBaseIdx, ...(prevPrefs.toolBaseIdx || {}) };
  if (!PENCIL_LEADS.includes(chosen.prefs.pencilLead)) {
    chosen.prefs.pencilLead = 'HB';
  }
  if (!Array.isArray(chosen.prefs.favoritePens)) {
    chosen.prefs.favoritePens = defaults.favoritePens;
  }
  if (!Array.isArray(chosen.schedules)) chosen.schedules = [];
  if (!Array.isArray(chosen.todos)) chosen.todos = [];
  if (!Array.isArray(chosen.expenses)) chosen.expenses = [];
  if (!Array.isArray(chosen.mealLogs)) chosen.mealLogs = [];
  if (!Array.isArray(chosen.studyFiles)) chosen.studyFiles = [];
  if (!Array.isArray(chosen.golfRounds)) chosen.golfRounds = [];
  if (!Array.isArray(chosen.golfCourses)) chosen.golfCourses = [];
  if (!Array.isArray(chosen.golfClubs) || chosen.golfClubs.length === 0) {
    chosen.golfClubs = defaults.golfClubs || [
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
  }
  ensureDefaultCategories(chosen);
  if (!chosen.fxCache || typeof chosen.fxCache !== 'object') chosen.fxCache = null;
  if (!chosen.customFlights || typeof chosen.customFlights !== 'object') chosen.customFlights = {};
  if (!chosen.prefs.transcribeLang) chosen.prefs.transcribeLang = 'auto';
  if (typeof chosen.prefs.gcalSyncEnabled !== 'boolean') chosen.prefs.gcalSyncEnabled = true;
  if (!chosen.prefs.studyLinks || typeof chosen.prefs.studyLinks !== 'object') chosen.prefs.studyLinks = {};
  if (!chosen.prefs.vocabLearned || typeof chosen.prefs.vocabLearned !== 'object') chosen.prefs.vocabLearned = {};
  if (!chosen.prefs.studyDoneUnits || typeof chosen.prefs.studyDoneUnits !== 'object') chosen.prefs.studyDoneUnits = {};
  if (chosen.prefs.golfUnit !== 'yd' && chosen.prefs.golfUnit !== 'm') chosen.prefs.golfUnit = 'm';
  const gs = Number(chosen.prefs.golfStimp);
  chosen.prefs.golfStimp = (Number.isFinite(gs) && gs >= 2.0 && gs <= 4.2) ? gs : 2.8;
  const calGoal = Number(chosen.prefs.dailyCalorieGoal);
  chosen.prefs.dailyCalorieGoal = (Number.isFinite(calGoal) && calGoal >= 500 && calGoal <= 5000) ? Math.round(calGoal) : 1800;
  if (!['fx', 'flight', 'expense', 'calorie'].includes(chosen.prefs.infoSubTab)) chosen.prefs.infoSubTab = 'fx';
  if (!['year', 'month', 'week', 'day'].includes(chosen.prefs.schedulePeriod)) {
    chosen.prefs.schedulePeriod = 'month';
  }
  if (!['left', 'right'].includes(chosen.prefs.tabSide)) chosen.prefs.tabSide = 'left';
  if (typeof chosen.prefs.showMascot !== 'boolean') chosen.prefs.showMascot = true;
  if (typeof chosen.prefs.showBriefing !== 'boolean') chosen.prefs.showBriefing = true;
  if (prevPrefs.mascotBriefDefaultOnV351 !== true) {
    chosen.prefs.showMascot = true;
    chosen.prefs.showBriefing = true;
    chosen.prefs.mascotBriefDefaultOnV351 = true;
  }
  if (!['list', 'cards', 'board'].includes(chosen.prefs.todoLayout)) chosen.prefs.todoLayout = 'list';
  const pm = Number(chosen.prefs.pomoMinutes);
  chosen.prefs.pomoMinutes = (Number.isFinite(pm) && pm >= 1 && pm <= 180) ? Math.round(pm) : 25;
  if (typeof chosen.prefs.googleClientId !== 'string') chosen.prefs.googleClientId = '';
  if (typeof chosen.prefs.cloudSyncUrl !== 'string') chosen.prefs.cloudSyncUrl = '';
  if (typeof chosen.prefs.authToken !== 'string') chosen.prefs.authToken = '';
  if (typeof chosen.prefs.googleDriveToken !== 'string') chosen.prefs.googleDriveToken = '';
  if (!chosen.prefs.shareGuestKey) chosen.prefs.shareGuestKey = uid('guest');
  if (!Array.isArray(chosen.prefs.joinedShareCodes)) chosen.prefs.joinedShareCodes = [];
  if (!chosen.prefs.firedAlarms || typeof chosen.prefs.firedAlarms !== 'object') chosen.prefs.firedAlarms = {};
  if (!Array.isArray(chosen.prefs.speechLangs) || chosen.prefs.speechLangs.length === 0) {
    chosen.prefs.speechLangs = defaults.speechLangs;
  }
  if (!chosen.prefs.activeSpeechLang) {
    chosen.prefs.activeSpeechLang = chosen.prefs.speechLangs[0].code;
  }
  memoryFallbackState = chosen;
  return chosen;
}

export async function wipeAllLocalState() {
  memoryFallbackState = null;
  try { localStorage.clear(); } catch (_) {}
  try { sessionStorage.clear(); } catch (_) {}
  try { window.name = ''; } catch (_) {}
  try {
    const db = await openDb(800);
    await new Promise((resolve) => {
      try {
        const tx = db.transaction(DB_STORE, 'readwrite');
        tx.objectStore(DB_STORE).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
        tx.onabort = () => resolve();
      } catch (_) { resolve(); }
    });
    try { db.close(); } catch (_) {}
  } catch (_) {}
  if (typeof indexedDB !== 'undefined' && indexedDB) {
    const del = (name) => new Promise((resolve) => {
      try {
        const r = indexedDB.deleteDatabase(name);
        r.onsuccess = () => resolve();
        r.onerror = () => resolve();
        r.onblocked = () => resolve();
        setTimeout(resolve, 600);
      } catch (_) { resolve(); }
    });
    await Promise.all([del(DB_NAME), del(MEDIA_DB_NAME)]);
  }
}

export function loadStateSync() {
  const candidates = [];
  if (memoryFallbackState) candidates.push(memoryFallbackState);

  try {
    const ls = parseSavedJson(localStorage.getItem(DB_NAME));
    if (ls) candidates.push(ls);
  } catch (_) { /* ignore */ }

  try {
    const ss = parseSavedJson(sessionStorage.getItem(DB_NAME));
    if (ss) candidates.push(ss);
  } catch (_) { /* ignore */ }

  const wn = readWindowNameState();
  if (wn) candidates.push(wn);

  if (candidates.length > 0) {
    candidates.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
    return normalizeLoadedState(candidates[0]);
  }

  const fresh = createDefaultState();
  fresh.savedAt = 0;
  fresh._isFreshDefault = true;
  memoryFallbackState = fresh;
  return fresh;
}

export async function loadState() {
  const candidates = [];
  const syncState = loadStateSync();
  if (syncState && !syncState._isFreshDefault) candidates.push(syncState);

  try {
    const db = await openDb(350);
    const idbData = await new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          reject(new Error('IndexedDB read timeout'));
        }
      }, 300);
      try {
        const tx = db.transaction(DB_STORE, 'readonly');
        const req = tx.objectStore(DB_STORE).get(STATE_KEY);
        req.onsuccess = () => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(req.result || null);
          }
        };
        req.onerror = () => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(req.error || new Error('IndexedDB read error'));
          }
        };
      } catch (err) {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          reject(err);
        }
      }
    });
    if (idbData && Array.isArray(idbData.notes) && Array.isArray(idbData.folders)) {
      candidates.push(idbData);
    }
  } catch (_) { /* fallback to syncState */ }

  if (candidates.length > 0) {
    candidates.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
    return normalizeLoadedState(candidates[0]);
  }

  return syncState;
}

export function saveStateSync(state) {
  if (!state) return '';
  delete state._isFreshDefault;
  state.savedAt = Date.now();
  memoryFallbackState = state;

  let rawJson = '';
  try { rawJson = JSON.stringify(state); } catch (_) { rawJson = ''; }

  if (rawJson) {
    try { localStorage.setItem(DB_NAME, rawJson); } catch (_) { /* ignore */ }
    try { sessionStorage.setItem(DB_NAME, rawJson); } catch (_) { /* ignore */ }
    try {
      if (rawJson.length < 1500000) window.name = STATE_WIN_PREFIX + rawJson;
    } catch (_) { /* ignore */ }
  }
  return rawJson;
}

export async function saveState(state) {
  if (!state) return false;
  saveStateSync(state);

  try {
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readwrite');
      const req = tx.objectStore(DB_STORE).put(state, STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (_) { /* keep secondary fallbacks */ }

  return true;
}

function openMediaDb(timeoutMs = 500) {
  return new Promise((resolve, reject) => {
    if (isOpaqueSandboxOrigin() || !('indexedDB' in window) || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) { settled = true; reject(new Error('Media DB timeout')); }
    }, timeoutMs);
    let req;
    try { req = indexedDB.open(MEDIA_DB_NAME, 1); } catch (err) {
      clearTimeout(timer); settled = true; reject(err); return;
    }
    req.onupgradeneeded = () => {
      try {
        const db = req.result;
        if (!db.objectStoreNames.contains(MEDIA_STORE)) {
          db.createObjectStore(MEDIA_STORE, { keyPath: 'id' });
        }
      } catch (_) { /* ignore */ }
    };
    req.onsuccess = () => { clearTimeout(timer); if (!settled) { settled = true; resolve(req.result); } };
    req.onerror = () => { clearTimeout(timer); if (!settled) { settled = true; reject(req.error); } };
  });
}

export async function saveLocalMediaRecording(recMeta, blob) {
  if (!recMeta || !recMeta.id || !blob) return false;
  try {
    const db = await openMediaDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE, 'readwrite');
      const req = tx.objectStore(MEDIA_STORE).put({ ...recMeta, blob });
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    return true;
  } catch (_) {
    return false;
  }
}

export async function loadLocalMediaRecordings() {
  try {
    const db = await openMediaDb();
    const rows = await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE, 'readonly');
      const req = tx.objectStore(MEDIA_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    return rows
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
      .map(({ blob, ...meta }) => ({
        ...meta,
        localUrl: blob ? URL.createObjectURL(blob) : (meta.localUrl || ''),
      }));
  } catch (_) {
    return [];
  }
}

export async function deleteLocalMediaRecording(id) {
  if (!id) return;
  try {
    const db = await openMediaDb();
    await new Promise((resolve) => {
      const tx = db.transaction(MEDIA_STORE, 'readwrite');
      const req = tx.objectStore(MEDIA_STORE).delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    });
  } catch (_) { /* ignore */ }
}

export function formatRelativeDate(ts, lang = 'ko') {
  const diff = Date.now() - ts;
  if (diff < 60 * 1000) return lang === 'vi' ? 'Vừa xong' : lang === 'en' ? 'Just now' : '방금 전';
  if (diff < 3600 * 1000) {
    const m = Math.floor(diff / 60000);
    return lang === 'vi' ? `${m} phút trước` : lang === 'en' ? `${m}m ago` : `${m}분 전`;
  }
  const d = new Date(ts);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) {
    const hhmm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    return lang === 'vi' ? `Hôm nay ${hhmm}` : lang === 'en' ? `Today ${hhmm}` : `오늘 ${hhmm}`;
  }
  if (lang === 'vi') {
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  }
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
}

export function plainTextFromHtml(html) {
  if (!html) return '';
  const div = document.createElement('div');
  div.innerHTML = html;
  return (div.textContent || div.innerText || '').trim();
}
