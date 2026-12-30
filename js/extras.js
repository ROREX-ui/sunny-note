/** SUNNY NOTE V18 modular extras: i18n (KO/EN/VI), VJ flight lookup, roster parser,
 *  2-way note checklist <-> To-Do sync, .ics export/import, NotebookLM knowledge bundle.
 */

export const APP_VERSION = '35.1.0';
export const APP_BUILD_ID = '20261230-v35.1';

export const DEFAULT_SPEECH_LANGS = [
  { code: 'ko-KR', short: 'ko', label: '한국어' },
  { code: 'vi-VN', short: 'vi', label: '베트남어 (Tiếng Việt)' },
  { code: 'en-US', short: 'en', label: '영어 (English)' },
];

export const SPEECH_LANG_CATALOG = [
  ...DEFAULT_SPEECH_LANGS,
  { code: 'ja-JP', short: 'ja', label: '일본어 (日本語)' },
  { code: 'zh-CN', short: 'zh', label: '중국어 간체 (中文)' },
  { code: 'th-TH', short: 'th', label: '태국어 (ไทย)' },
  { code: 'id-ID', short: 'id', label: '인도네시아어 (Indonesia)' },
  { code: 'es-ES', short: 'es', label: '스페인어 (Español)' },
  { code: 'fr-FR', short: 'fr', label: '프랑스어 (Français)' },
  { code: 'de-DE', short: 'de', label: '독일어 (Deutsch)' },
  { code: 'ru-RU', short: 'ru', label: '러시아어 (Русский)' },
];

// ==================== #60 MULTILINGUAL SYSTEM (KO / EN / VI) ====================
export const I18N_DICT = {
  ko: {
    brand_sub: '아이패드 · 갤럭시탭 노트',
    nav_dashboard: '다이어리 홈',
    dash_cal_title: '이달의 달력 · 일정',
    dash_todo_title: '오늘의 할 일',
    dash_notes_title: '최근 필기 노트',
    dash_recs_title: '최근 BLACK BOX (음성 · 영상)',
    dash_view_all: '전체 보기 →',
    dash_todo_quick_ph: '오늘 할 일을 바로 적어 보세요',
    dash_no_events: '선택한 날에 등록된 비행·일정이 없습니다.',
    dash_summary_fmt: '일정 {s} · 할 일 {t} · 노트 {n}',
    dash_today_header_fmt: '{m}월 {d}일 {w}요일',
    weekdays_long: ['일', '월', '화', '수', '목', '금', '토'],
    nav_all: '전체 노트',
    nav_schedule: '일정 관리',
    nav_todo: 'To-Do',
    nav_favorites: '즐겨찾기',
    nav_recordings: 'BLACK BOX',
    nav_folders: '폴더',
    nav_new_folder: '+ 새 폴더',
    nav_trash: '휴지통',
    btn_import_note: '노트 파일 불러오기',
    btn_ai_manage: 'AI 연결 관리',
    btn_install_update: '앱 설치 · 업데이트',
    btn_record: '음성',
    btn_recording_stop: '녹음 중지',
    btn_video: '영상',
    btn_video_stop: '녹화 중지',
    btn_dictate: '음성기록',
    btn_dictate_listening: '듣는 중...',
    btn_new_note: '새 노트',
    btn_notebooklm: 'AI 연결 관리',
    search_placeholder: '노트 제목·내용 검색',
    sort_updated: '수정일순',
    sort_created: '생성일순',
    sort_title: '제목순',
    storage_saved: '기기 내 자동 저장됨',
    storage_saving: '자동 저장 중...',
    storage_preview_warn: '미리보기 창 — 사파리 사용 권장',
    notes_section: '노트',
    recordings_section: 'BLACK BOX',
    rec_guide: '기본 녹음기 연결 안내',
    rec_import: '음성 · 영상 파일 가져오기',
    rec_empty: '아직 저장된 파일이 없습니다. 오른쪽 위 ‘음성’ 또는 ‘영상’ 버튼을 누르면 바로 시작됩니다.',
    trash_banner: '휴지통의 노트는 복원하거나 영구 삭제할 수 있습니다.',
    empty_trash: '휴지통 비우기',
    sch_view_integrated: '월간',
    sch_view_crew: '근무표',
    sch_view_year: '년간',
    sch_view_month: '월간',
    sch_view_week: '주간',
    sch_view_day: '일간',
    sch_today: '오늘',
    sch_add_event: '+ 일정 추가',
    sch_add_vj: ' VJ 비행편',
    sch_roster_capture: ' 근무표 캡처',
    sch_ics_export: ' 달력 내보내기',
    sch_ics_import: '달력 가져오기',
    sch_day_empty: '선택한 날짜에 등록된 일정이나 비행이 없습니다.',
    sch_today_todo: '오늘의 To-Do',
    sch_todo_empty: '선택한 날짜의 할 일이 없습니다.',
    sch_open_note: ' 노트 열기',
    sch_make_note: '+ 연결 노트',
    sch_open_rec: ' 녹취록',
    sch_quick_sby: 'SBY 대기 추가',
    sch_quick_off: 'OFF 휴무 추가',
    sch_delete: '삭제',
    todo_placeholder: '새 할 일을 입력해 보세요 (예: 하노이 공항 픽업 확인)',
    todo_add_btn: '추가',
    todo_col_today: '오늘 할 일',
    todo_col_notes: '노트에서 모인 할 일',
    todo_col_upcoming: '예정됨',
    todo_col_done: '완료됨',
    todo_empty_col: '항목이 없습니다',
    lang_auto: ' 자동',
    lang_ko: '한국어',
    lang_en: 'English',
    lang_vi: 'Tiếng Việt',
    update_available: '새 버전 업데이트가 준비되었습니다.',
    update_apply: '지금 업데이트',
    update_later: '나중에',
    weekdays: ['일', '월', '화', '수', '목', '금', '토'],
    month_fmt: '{y}년 {m}월',
    day_fmt: '{m}월 {d}일 ({w}) 비행 · 일정',
    count_unit: '개',
    count_items: '건',
    badge_today_n: '오늘 {n}',
    badge_flight: '와이프 비행',
    badge_sby: 'SBY 대기',
    badge_off: 'OFF 휴무',
    badge_event: '일정',
    more_notebooklm: 'NotebookLM · 비서로 보내기',
    back_list: '목록',
    save_saved: '자동 저장됨',
    save_saving: '자동 저장 중...',
    brief_title: 'TODAY BRIEFING',
    brief_listen: '브리핑 듣기',
    brief_stop: '읽기 중지',
    brief_voice_memo: '말로 할 일',
    brief_rec_voice: '음성 녹음',
    brief_rec_video: '영상 녹화',
    brief_list_head: '오늘 일정 · 해야 할 일',
    brief_input_ph: '오늘 해야 할 일을 적거나 음성으로 추가하세요',
    bnav_home: 'HOME',
    bnav_info: 'INFO',
    bnav_import: '불러오기',
    bnav_update: 'UPDATE',
    bnav_settings: '설정',
    tab_skd_sub: '일정 · 할 일',
    tab_note_sub: '{n}개',
    tab_video_sub: '{n}개',
    tab_voice_sub: '{n}개',
    skd_sub_cal: ' 일정 달력',
    skd_sub_todo: ' To-Do 보드',
    rec_hero_video: '지금 바로 영상 녹화 시작',
    rec_hero_voice: '지금 바로 음성 녹음 시작',
    rec_empty_video: '아직 저장된 회의·현장 영상이 없습니다. 위 ‘지금 바로 영상 녹화 시작’을 누르면 즉시 녹화됩니다.',
    rec_empty_voice: '아직 저장된 회의·음성 파일이 없습니다. 위 ‘지금 바로 음성 녹음 시작’을 누르면 즉시 녹음됩니다.',
    reading_banner_msg: ' 필기 잠금 중 · 한 손가락으로 넘겨 읽기',
    reading_exit_btn: '편집으로 돌아가기',
    reading_menu_off: '필기 잠금 (읽기 모드)',
    reading_menu_on: '필기 잠금 해제 (편집으로 전환)',
  },
  en: {
    brand_sub: 'iPad · Galaxy Tab Notes',
    nav_dashboard: 'Diary Home',
    dash_cal_title: 'Calendar & Schedule',
    dash_todo_title: "Today's To-Do",
    dash_notes_title: 'Recent Notes',
    dash_recs_title: 'Recent BLACK BOX (Audio · Video)',
    dash_view_all: 'View all →',
    dash_todo_quick_ph: 'Add a task for today...',
    dash_no_events: 'No flights or events on this day.',
    dash_summary_fmt: 'Events {s} · To-Do {t} · Notes {n}',
    dash_today_header_fmt: '{w}, {m}/{d}',
    weekdays_long: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    nav_all: 'All Notes',
    nav_schedule: 'Schedule',
    nav_todo: 'To-Do',
    nav_favorites: 'Favorites',
    nav_recordings: 'BLACK BOX',
    nav_folders: 'Folders',
    nav_new_folder: '+ New Folder',
    nav_trash: 'Trash',
    btn_import_note: 'Import Note File',
    btn_ai_manage: 'AI & Voice Settings',
    btn_install_update: 'Install · Update',
    btn_record: 'Audio',
    btn_recording_stop: 'Stop',
    btn_video: 'Video',
    btn_video_stop: 'Stop Video',
    btn_dictate: 'Dictate',
    btn_dictate_listening: 'Listening...',
    btn_new_note: 'New Note',
    btn_notebooklm: 'AI & Voice Settings',
    search_placeholder: 'Search notes',
    sort_updated: 'Last edited',
    sort_created: 'Created date',
    sort_title: 'Title',
    storage_saved: 'Auto-saved on device',
    storage_saving: 'Saving...',
    storage_preview_warn: 'Preview mode — open in Safari',
    notes_section: 'Notes',
    recordings_section: 'BLACK BOX',
    rec_guide: 'Recorder Guide',
    rec_import: 'Import Audio · Video',
    rec_empty: 'No BLACK BOX files yet. Tap Audio or Video at top right to start immediately.',
    trash_banner: 'Notes in Trash can be restored or permanently deleted.',
    empty_trash: 'Empty Trash',
    sch_view_integrated: 'Month',
    sch_view_crew: 'Crew',
    sch_view_year: 'Year',
    sch_view_month: 'Month',
    sch_view_week: 'Week',
    sch_view_day: 'Day',
    sch_today: 'Today',
    sch_add_event: '+ Event',
    sch_add_vj: ' VJ Flight',
    sch_roster_capture: ' Roster Import',
    sch_ics_export: ' Export .ics',
    sch_ics_import: 'Import .ics',
    sch_day_empty: 'No flights or events on this date.',
    sch_today_todo: 'To-Do for this day',
    sch_todo_empty: 'No tasks for this day.',
    sch_open_note: ' Open Note',
    sch_make_note: '+ Link Note',
    sch_open_rec: ' Transcript',
    sch_quick_sby: 'Add SBY',
    sch_quick_off: 'Add OFF',
    sch_delete: 'Delete',
    todo_placeholder: 'Add a task (e.g. Check Hanoi airport pickup)',
    todo_add_btn: '+ Add',
    todo_col_today: 'Today',
    todo_col_notes: 'From Notes',
    todo_col_upcoming: 'Upcoming',
    todo_col_done: 'Completed',
    todo_empty_col: 'Nothing here',
    lang_auto: ' Auto',
    lang_ko: '한국어',
    lang_en: 'English',
    lang_vi: 'Tiếng Việt',
    update_available: 'A new app update is available.',
    update_apply: 'Update Now',
    update_later: 'Later',
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    month_fmt: '{m}/{y}',
    day_fmt: '{m}/{d} ({w}) Flights & Events',
    count_unit: '',
    count_items: '',
    badge_today_n: 'Today {n}',
    badge_flight: 'VJ Flight',
    badge_sby: 'SBY',
    badge_off: 'OFF',
    badge_event: 'Event',
    more_notebooklm: 'Send to NotebookLM · AI',
    back_list: 'List',
    save_saved: 'Auto-saved',
    save_saving: 'Saving...',
    brief_title: 'TODAY BRIEFING',
    brief_listen: 'Listen',
    brief_stop: 'Stop',
    brief_voice_memo: 'Speak To-Do',
    brief_rec_voice: 'Voice Rec',
    brief_rec_video: 'Video Rec',
    brief_list_head: "Today's Schedule & To-Do",
    brief_input_ph: 'Type a task for today or tap mic to speak',
    bnav_home: 'HOME',
    bnav_import: 'Import',
    bnav_info: 'INFO',
    bnav_update: 'UPDATE',
    bnav_settings: 'Settings',
    tab_skd_sub: 'Schedule · To-Do',
    tab_note_sub: '{n} notes',
    tab_video_sub: '{n} videos',
    tab_voice_sub: '{n} audio',
    skd_sub_cal: ' Calendar',
    skd_sub_todo: ' To-Do Board',
    rec_hero_video: 'Start Video Recording Now',
    rec_hero_voice: 'Start Voice Recording Now',
    rec_empty_video: 'No meeting videos saved yet. Tap "Start Video Recording Now" above to begin.',
    rec_empty_voice: 'No voice recordings saved yet. Tap "Start Voice Recording Now" above to begin.',
    reading_banner_msg: ' Reading Lock · 1-finger scroll',
    reading_exit_btn: 'Back to Edit',
    reading_menu_off: 'Reading Lock (View Only)',
    reading_menu_on: 'Unlock Editing (Back to Edit)',
  },
  vi: {
    brand_sub: 'Ghi chú iPad · Galaxy Tab',
    nav_dashboard: 'Trang nhật ký',
    dash_cal_title: 'Lịch & Chuyến bay',
    dash_todo_title: 'Việc cần làm hôm nay',
    dash_notes_title: 'Ghi chú gần đây',
    dash_recs_title: 'BLACK BOX gần đây (Âm thanh · Video)',
    dash_view_all: 'Xem tất cả →',
    dash_todo_quick_ph: 'Thêm việc cần làm hôm nay...',
    dash_no_events: 'Chưa có lịch hoặc chuyến bay.',
    dash_summary_fmt: 'Lịch {s} · Việc {t} · Ghi chú {n}',
    dash_today_header_fmt: '{w}, {d}/{m}',
    weekdays_long: ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'],
    nav_all: 'Tất cả ghi chú',
    nav_schedule: 'Lịch trình',
    nav_todo: 'Việc cần làm',
    nav_favorites: 'Yêu thích',
    nav_recordings: 'BLACK BOX',
    nav_folders: 'Thư mục',
    nav_new_folder: '+ Thư mục mới',
    nav_trash: 'Thùng rác',
    btn_import_note: 'Nhập tệp ghi chú',
    btn_ai_manage: 'Quản lý AI & Giọng nói',
    btn_install_update: 'Cài đặt · Cập nhật',
    btn_record: 'Âm thanh',
    btn_recording_stop: 'Dừng',
    btn_video: 'Quay video',
    btn_video_stop: 'Dừng quay',
    btn_dictate: 'Nhập giọng nói',
    btn_dictate_listening: 'Đang nghe...',
    btn_new_note: 'Ghi chú mới',
    btn_notebooklm: 'Quản lý AI & Giọng nói',
    search_placeholder: 'Tìm tiêu đề, nội dung',
    sort_updated: 'Mới sửa',
    sort_created: 'Ngày tạo',
    sort_title: 'Theo tên',
    storage_saved: 'Đã tự động lưu trên máy',
    storage_saving: 'Đang lưu...',
    storage_preview_warn: 'Chế độ xem trước — nên mở bằng Safari',
    notes_section: 'Ghi chú',
    recordings_section: 'BLACK BOX',
    rec_guide: 'Hướng dẫn ghi âm',
    rec_import: 'Nhập âm thanh · video',
    rec_empty: 'Chưa có tệp BLACK BOX. Nhấn Âm thanh hoặc Quay video để bắt đầu ngay.',
    trash_banner: 'Ghi chú trong thùng rác có thể khôi phục hoặc xóa vĩnh viễn.',
    empty_trash: 'Dọn thùng rác',
    sch_view_integrated: 'Tháng',
    sch_view_crew: 'Lịch bay',
    sch_view_year: 'Năm',
    sch_view_month: 'Tháng',
    sch_view_week: 'Tuần',
    sch_view_day: 'Ngày',
    sch_today: 'Hôm nay',
    sch_add_event: '+ Thêm lịch',
    sch_add_vj: ' Chuyến VJ',
    sch_roster_capture: ' Ảnh lịch bay',
    sch_ics_export: ' Xuất lịch (.ics)',
    sch_ics_import: 'Nhập lịch',
    sch_day_empty: 'Chưa có chuyến bay hoặc lịch trình trong ngày này.',
    sch_today_todo: 'Việc cần làm trong ngày',
    sch_todo_empty: 'Không có việc cần làm trong ngày.',
    sch_open_note: ' Mở ghi chú',
    sch_make_note: '+ Tạo ghi chú',
    sch_open_rec: ' Bản chép lời',
    sch_quick_sby: 'Thêm SBY',
    sch_quick_off: 'Thêm OFF',
    sch_delete: 'Xóa',
    todo_placeholder: 'Thêm việc cần làm (vd: Kiểm tra giờ đón sân bay)',
    todo_add_btn: '+ Thêm',
    todo_col_today: 'Hôm nay',
    todo_col_notes: 'Từ ghi chú',
    todo_col_upcoming: 'Sắp tới',
    todo_col_done: 'Đã xong',
    todo_empty_col: 'Chưa có mục nào',
    lang_auto: ' Tự động',
    lang_ko: '한국어',
    lang_en: 'English',
    lang_vi: 'Tiếng Việt',
    update_available: 'Đã có phiên bản cập nhật mới.',
    update_apply: 'Cập nhật ngay',
    update_later: 'Để sau',
    weekdays: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    month_fmt: 'Tháng {m}/{y}',
    day_fmt: '{d}/{m} ({w}) Chuyến bay · Lịch trình',
    count_unit: '',
    count_items: '',
    badge_today_n: 'Hôm nay {n}',
    badge_flight: 'Chuyến VJ',
    badge_sby: 'SBY trực',
    badge_off: 'OFF nghỉ',
    badge_event: 'Lịch hẹn',
    more_notebooklm: 'Gửi tới NotebookLM · AI',
    back_list: 'Danh sách',
    save_saved: 'Đã tự lưu',
    save_saving: 'Đang lưu...',
    brief_title: 'TODAY BRIEFING',
    brief_listen: 'Nghe tóm tắt',
    brief_stop: 'Dừng đọc',
    brief_voice_memo: 'Nói việc cần làm',
    brief_rec_voice: 'Ghi âm',
    brief_rec_video: 'Quay video',
    brief_list_head: 'Lịch & Việc hôm nay',
    brief_input_ph: 'Nhập việc cần làm hôm nay hoặc nhấn micro để nói',
    bnav_home: 'HOME',
    bnav_info: 'INFO',
    bnav_import: 'Nhập tệp',
    bnav_update: 'UPDATE',
    bnav_settings: 'Cài đặt',
    tab_skd_sub: 'Lịch · Việc',
    tab_note_sub: '{n} tệp',
    tab_video_sub: '{n} video',
    tab_voice_sub: '{n} âm thanh',
    skd_sub_cal: ' Lịch trình',
    skd_sub_todo: ' Bảng To-Do',
    rec_hero_video: 'Bắt đầu quay video ngay',
    rec_hero_voice: 'Bắt đầu ghi âm ngay',
    rec_empty_video: 'Chưa có video nào. Nhấn nút quay phía trên để bắt đầu ngay.',
    rec_empty_voice: 'Chưa có bản ghi âm nào. Nhấn nút ghi âm phía trên để bắt đầu ngay.',
    reading_banner_msg: ' Đang khóa viết · Vuốt 1 ngón',
    reading_exit_btn: 'Quay lại sửa',
    reading_menu_off: 'Khóa viết (Chế độ đọc)',
    reading_menu_on: 'Mở khóa viết (Quay lại sửa)',
  },
};

export function defaultSpeechCodeForLang(lang = 'ko') {
  if (lang === 'vi') return 'vi-VN';
  if (lang === 'en') return 'en-US';
  return 'ko-KR';
}

export function trKo(lang, ko, vi, en = '') {
  if (lang === 'vi') return vi || ko;
  if (lang === 'en') return en || vi || ko;
  return ko;
}

export function speechItemLabel(item, lang = 'ko') {
  if (!item) return '';
  if (lang === 'ko') return item.label || item.code || '';
  const map = {
   'ko-KR': '한국어',
   'vi-VN': 'Tiếng Việt',
   'en-US': 'English',
   'ja-JP': '日本語',
   'zh-CN': '中文',
   'th-TH': 'ไทย',
   'id-ID': 'Bahasa Indonesia',
   'es-ES': 'Español',
   'fr-FR': 'Français',
   'de-DE': 'Deutsch',
   'ru-RU': 'Русский',
  };
  return map[item.code] || item.label || item.code || '';
}

export function resolveEffectiveLang(prefLang = 'auto') {
  try {
    if (typeof window !== 'undefined') {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'ko' || q === 'en' || q === 'vi') return q;
    }
  } catch (_) { /* ignore */ }
  if (prefLang === 'ko' || prefLang === 'en' || prefLang === 'vi') return prefLang;
  try {
    const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'ko']);
    for (const raw of langs) {
      const low = String(raw || '').toLowerCase();
      if (low.startsWith('vi')) return 'vi';
      if (low.startsWith('ko')) return 'ko';
      if (low.startsWith('en')) return 'en';
    }
  } catch (_) { /* ignore */ }
  return 'ko';
}

export function tStr(lang, key, fallback = '') {
  const dict = I18N_DICT[lang] || I18N_DICT.ko;
  if (dict[key] !== undefined) return dict[key];
  if (I18N_DICT.ko[key] !== undefined) return I18N_DICT.ko[key];
  return fallback || key;
}

export const KO_UI_MAP = {
  "(아이패드·갤럭시 사진에서 글자 복사 후 붙여넣기)": {
    "vi": "(Sao chép chữ từ ảnh trên iPad / Galaxy rồi dán vào đây)",
    "en": "(Copy text from a photo on iPad / Galaxy and paste here)"
  },
  "(전송 방식: 파일 보내기)를 아래 주소로 지정하면, 기본 음성 메모에서": {
    "vi": "(chọn Gửi tệp) tới địa chỉ bên dưới để gửi từ Ghi âm gốc",
    "en": "(POST file) to the URL below to upload from Voice Memos"
  },
  "+ 새 범주": {
    "vi": "+ Danh mục mới",
    "en": "+ New Category"
  },
  "+ 새 페이지 추가": {
    "vi": "+ Thêm trang mới",
    "en": "+ Add Page"
  },
  "+ 새 폴더": {
    "vi": "+ Thư mục mới",
    "en": "+ New Folder"
  },
  "+ 언어 추가": {
    "vi": "+ Thêm ngôn ngữ",
    "en": "+ Add Language"
  },
  "- 동": {
    "vi": "- VND",
    "en": "- VND"
  },
  "- 원": {
    "vi": "- KRW",
    "en": "- KRW"
  },
  "0 원": {
    "vi": "0 KRW",
    "en": "0 KRW"
  },
  "0개": {
    "vi": "0 mục",
    "en": "0"
  },
  "0건": {
    "vi": "0 mục",
    "en": "0"
  },
  "0획 선택됨": {
    "vi": "Đã chọn 0 nét",
    "en": "0 strokes selected"
  },
  "1. Google Calendar 자동 연동": {
    "vi": "1. Kết nối Google Calendar",
    "en": "1. Google Calendar Sync"
  },
  "1. 근무표 화면 캡처 보관 (추후 안티그래비티 자동 판독 연결)": {
    "vi": "1. Lưu ảnh chụp lịch bay (kết nối tự đọc sau)",
    "en": "1. Save Crew Roster Screenshot (for auto-read)"
  },
  "1. 번호": {
    "vi": "1. Số",
    "en": "1. List"
  },
  "1. 아이패드 기본 ‘음성 메모’ 앱 연결 (장시간·화면 꺼짐 추천)": {
    "vi": "1. Dùng app Ghi âm gốc trên iPad (ghi lâu · tắt màn hình)",
    "en": "1. Apple Voice Memos (best for long/screen-off recording)"
  },
  "2. 삼성 · 애플 · 일반 달력 파일(.ics)": {
    "vi": "2. Tệp lịch Samsung · Apple · chung (.ics)",
    "en": "2. Samsung · Apple · Calendar File (.ics)"
  },
  "2. 아이패드 ‘단축어’ 한 번으로 자동 전송": {
    "vi": "2. Tự gửi bằng Phím tắt iPad",
    "en": "2. Auto-send via iPad Shortcuts"
  },
  "2. 여러 날짜 한 번에 붙여넣기 (즉시 달력 등록)": {
    "vi": "2. Dán nhiều ngày cùng lúc (thêm ngay vào lịch)",
    "en": "2. Paste Multiple Dates at Once"
  },
  "3. 아이패드 자체 마이크로 바로 녹음하기": {
    "vi": "3. Ghi âm trực tiếp bằng mic iPad",
    "en": "3. Record Directly with iPad Mic"
  },
  "4개 통화 동시 환산기 (원 · 달러 · 동 · 바트)": {
    "vi": "Quy đổi 4 tiền tệ (KRW · USD · VND · THB)",
    "en": "4-Currency Converter (KRW · USD · VND · THB)"
  },
  "AI 연결 관리": {
    "vi": "Quản lý AI & Giọng nói",
    "en": "AI & Voice"
  },
  "BLACK BOX 녹화 유지 중": {
    "vi": "BLACK BOX đang ghi hình",
    "en": "BLACK BOX Recording"
  },
  "KRW (한국 원)": {
    "vi": "KRW (Won Hàn)",
    "en": "KRW (Korean Won)"
  },
  "NotebookLM · 비서로 보내기": {
    "vi": "Gửi tới NotebookLM · AI",
    "en": "Send to NotebookLM · AI"
  },
  "PDF 불러와서 위에 필기": {
    "vi": "Nhập PDF & viết tay lên trên",
    "en": "Import PDF & Annotate"
  },
  "PDF로 인쇄 · 저장": {
    "vi": "In · Lưu thành PDF",
    "en": "Print · Save as PDF"
  },
  "SUNNY NOTE — 아이패드 필기·타이핑": {
    "vi": "SUNNY NOTE — Sổ tay cá nhân",
    "en": "SUNNY NOTE — Personal Notes"
  },
  "THB (타이바트)": {
    "vi": "THB (Baht Thái)",
    "en": "THB (Thai Baht)"
  },
  "URL 내용 가져오기": {
    "vi": "Lấy nội dung URL",
    "en": "Get Contents of URL"
  },
  "USD (미국 달러)": {
    "vi": "USD (Đô la Mỹ)",
    "en": "USD (US Dollar)"
  },
  "VND (베트남동)": {
    "vi": "VND (Đồng Việt Nam)",
    "en": "VND (Vietnamese Dong)"
  },
  "· 갤럭시탭 · 안드로이드: 크롬/삼성 인터넷 메뉴": {
    "vi": "· Galaxy Tab · Android: Menu Chrome/Samsung Internet",
    "en": "· Galaxy Tab · Android: Chrome/Samsung Internet menu"
  },
  "· 아이패드: 사파리": {
    "vi": "· iPad: Safari",
    "en": "· iPad: Safari"
  },
  "— 모든 노트·일정·음성·영상이 다른 컴퓨터와 연결되지 않고 이 기기 안에만 저장됩니다.": {
    "vi": "— Mọi ghi chú, lịch, ghi âm và video chỉ lưu riêng trên máy này, không gửi ra ngoài.",
    "en": "— All notes, schedules, audio & video stay strictly on this device only."
  },
  "‘아이패드 음성 메모 · 파일 가져오기’": {
    "vi": "'Nhập tệp âm thanh · video'",
    "en": "'Import Audio · Video'"
  },
  "• 목록": {
    "vi": "• Danh sách",
    "en": "• Bullet"
  },
  "← 뒤로": {
    "vi": "← Quay lại",
    "en": "← Back"
  },
  "← 이전 쪽": {
    "vi": "← Trang trước",
    "en": "← Prev"
  },
  "■ 중지": {
    "vi": "■ Dừng",
    "en": "■ Stop"
  },
  "▾ 전체 접기": {
    "vi": "▾ Thu gọn",
    "en": "▾ Collapse All"
  },
  " 체크리스트": {
    "vi": "Việc cần làm",
    "en": "Checklist"
  },
  " 설정 · 언어 · AI 연결 관리": {
    "vi": "Cài đặt · Ngôn ngữ · AI",
    "en": "Settings · Language · AI"
  },
  "가로 두 쪽": {
    "vi": "2 trang",
    "en": "Spread"
  },
  "간식": {
    "vi": "Ăn vặt",
    "en": "Snack"
  },
  "갤럭시탭 홈 화면에 바로 설치": {
    "vi": "Cài app lên màn hình chính",
    "en": "Install to Home Screen"
  },
  "공유 → 파일에 저장": {
    "vi": "Chia sẻ → Lưu vào Tệp",
    "en": "Share → Save to Files"
  },
  "공유 → 홈 화면에 추가": {
    "vi": "Chia sẻ → Thêm vào MH chính",
    "en": "Share → Add to Home Screen"
  },
  "공유 시트에서 받기": {
    "vi": "Nhận từ Bảng chia sẻ",
    "en": "Receive from Share Sheet"
  },
  "공유 한 번": {
    "vi": "1 lần Chia sẻ",
    "en": "1-tap Share"
  },
  "공유(□↑) → 홈 화면에 추가": {
    "vi": "Chia sẻ (□↑) → Thêm vào MH chính",
    "en": "Share (□↑) → Add to Home Screen"
  },
  "구글 캘린더 연결 열기": {
    "vi": "Mở Google Calendar",
    "en": "Open Google Calendar"
  },
  "구분": {
    "vi": "Loại",
    "en": "Type"
  },
  "근무": {
    "vi": "Ca trực / Bay",
    "en": "Duty"
  },
  "근무표": {
    "vi": "Lịch bay",
    "en": "Roster"
  },
  "근무표 캡처 · 일괄 등록": {
    "vi": "Nhập ảnh lịch bay",
    "en": "Roster Import"
  },
  "글상자 추가": {
    "vi": "Thêm hộp văn bản",
    "en": "Add Text Box"
  },
  "기기 내 자동 저장됨": {
    "vi": "Đã tự lưu trên máy",
    "en": "Auto-saved on device"
  },
  "기본": {
    "vi": "Cơ bản",
    "en": "Basic"
  },
  "기본 녹음기 연결 · 녹취록 사용 안내": {
    "vi": "Hướng dẫn ghi âm & bản chép lời",
    "en": "Recorder & Transcript Guide"
  },
  "기준 저장": {
    "vi": "Lưu mốc",
    "en": "Save Targets"
  },
  "기준 적용": {
    "vi": "Áp dụng",
    "en": "Apply"
  },
  "꺼짐": {
    "vi": "Tắt",
    "en": "Off"
  },
  "나이(세)": {
    "vi": "Tuổi",
    "en": "Age"
  },
  "나중에": {
    "vi": "Để sau",
    "en": "Later"
  },
  "나중에 깔고 지금 바로 쓰기": {
    "vi": "Dùng ngay, cài đặt sau",
    "en": "Skip for now & start"
  },
  "날짜": {
    "vi": "Ngày",
    "en": "Date"
  },
  "납작 만년필": {
    "vi": "Bút máy dẹt",
    "en": "Fountain Pen"
  },
  "내 달러 매수 · 매도 기준가 설정 (브리핑 자동 반영)": {
    "vi": "Mốc giá mua · bán USD (tự động đưa vào tóm tắt)",
    "en": "USD Buy / Sell Target Rates (for daily briefing)"
  },
  "내 수첩 앱 바탕화면에 깔기": {
    "vi": "Cài sổ tay ra màn hình chính",
    "en": "Add SUNNY NOTE to Home"
  },
  "년간": {
    "vi": "Năm",
    "en": "Year"
  },
  "노트": {
    "vi": "Ghi chú",
    "en": "Notes"
  },
  "노트 · 녹취록 · 일정 · VJ 비행 · To-Do · 가계부 · 영양관리를 한 문서로 묶습니다.": {
    "vi": "Gộp ghi chú, bản chép lời, lịch, chuyến bay, việc, chi tiêu & dinh dưỡng thành 1 tệp.",
    "en": "Bundles notes, transcripts, schedule, flights, tasks, expenses & nutrition."
  },
  "노트 범주(카테고리) 지정": {
    "vi": "Chọn danh mục ghi chú",
    "en": "Assign Note Category"
  },
  "노트 파일 내보내기 (백업)": {
    "vi": "Xuất tệp ghi chú (Sao lưu)",
    "en": "Export Note (Backup)"
  },
  "노트 파일 불러오기": {
    "vi": "Nhập tệp ghi chú",
    "en": "Import Note File"
  },
  "노트 파일(.json) 등록": {
    "vi": "Nhập ghi chú (.json)",
    "en": "Import Note (.json)"
  },
  "노트 폴더 변경": {
    "vi": "Đổi thư mục ghi chú",
    "en": "Move to Folder"
  },
  "노트에 추가하기": {
    "vi": "Thêm vào ghi chú",
    "en": "Insert into Note"
  },
  "노트에서 모인 할 일": {
    "vi": "Từ ghi chú",
    "en": "From Notes"
  },
  "녹음 · 영상 녹취록 변환 언어": {
    "vi": "Ngôn ngữ chép lời ghi âm/video",
    "en": "Transcript Language"
  },
  "녹음 시작": {
    "vi": "Bắt đầu ghi âm",
    "en": "Start Recording"
  },
  "녹음 안내": {
    "vi": "Hướng dẫn",
    "en": "Guide"
  },
  "녹음 완료": {
    "vi": "Đã ghi xong",
    "en": "Recorded"
  },
  "녹음 중": {
    "vi": "Đang ghi",
    "en": "Recording"
  },
  "녹취록": {
    "vi": "Bản chép lời",
    "en": "Transcript"
  },
  "녹취록 만들기": {
    "vi": "Tạo bản chép lời",
    "en": "Transcribe"
  },
  "녹취록 없음": {
    "vi": "Chưa có bản chép lời",
    "en": "No transcript"
  },
  "다음 쪽 →": {
    "vi": "Trang sau →",
    "en": "Next →"
  },
  "다음 칸 →": {
    "vi": "Ô tiếp →",
    "en": "Next box →"
  },
  "다이어리 홈": {
    "vi": "Trang nhật ký",
    "en": "Diary Home"
  },
  "닫기": {
    "vi": "Đóng",
    "en": "Close"
  },
  "달러 매도 목표 (원 이상)": {
    "vi": "Mục tiêu bán USD (KRW ≥)",
    "en": "Sell USD Target (KRW ≥)"
  },
  "달러 매수 목표 (원 이하)": {
    "vi": "Mục tiêu mua USD (KRW ≤)",
    "en": "Buy USD Target (KRW ≤)"
  },
  "달력 파일(.ics) 등록": {
    "vi": "Nhập tệp lịch (.ics)",
    "en": "Import Calendar (.ics)"
  },
  "달력에 저장": {
    "vi": "Lưu vào lịch",
    "en": "Save to Calendar"
  },
  "도구 막대 위치": {
    "vi": "Vị trí thanh công cụ",
    "en": "Toolbar Position"
  },
  "도착지": {
    "vi": "Điểm đến",
    "en": "Arrival"
  },
  "듣는 중": {
    "vi": "Đang nghe",
    "en": "Listening"
  },
  "띄어쓰기": {
    "vi": "Dấu cách",
    "en": "Space"
  },
  "로 실행해 주세요.": {
    "vi": "để mở app.",
    "en": "to run as an app."
  },
  "를 누르거나 이 영역으로 바로 끌어다 놓으세요.": {
    "vi": "hoặc kéo thả tệp vào đây.",
    "en": "or drag & drop the file here."
  },
  "만들기": {
    "vi": "Tạo",
    "en": "Create"
  },
  "말씀하시는 내용이 아래 칸에 적힙니다. 손으로 직접 고치거나 덧붙여도 됩니다.": {
    "vi": "Lời bạn nói sẽ hiện ở khung dưới. Bạn có thể tự sửa hoặc thêm chữ.",
    "en": "Your speech appears below. You can also edit or type directly."
  },
  "맞춤": {
    "vi": "Vừa",
    "en": "Fit"
  },
  "맥·안티그래비티 보관함에 저장": {
    "vi": "Lưu vào hộp thư máy Mac",
    "en": "Save to Mac Inbox"
  },
  "멈춤 · 입력 완료": {
    "vi": "Dừng · Hoàn tất",
    "en": "Stop · Done"
  },
  "메모": {
    "vi": "Ghi chú",
    "en": "Note"
  },
  "명암": {
    "vi": "Sắc độ",
    "en": "Shades"
  },
  "모든 페이지에 적용": {
    "vi": "Áp dụng tất cả trang",
    "en": "Apply to All Pages"
  },
  "목록": {
    "vi": "Danh sách",
    "en": "List"
  },
  "몸무게(kg)": {
    "vi": "Cân nặng(kg)",
    "en": "Weight(kg)"
  },
  "미국 달러 (USD)": {
    "vi": "Đô la Mỹ (USD)",
    "en": "US Dollar (USD)"
  },
  "미리보기 창 안내:": {
    "vi": "Lưu ý xem trước:",
    "en": "Preview notice:"
  },
  "배경 색상": {
    "vi": "Màu nền giấy",
    "en": "Paper Color"
  },
  "범주 구분 (카테고리 지정)": {
    "vi": "Chọn danh mục",
    "en": "Category"
  },
  "베트남동 (VND)": {
    "vi": "Đồng Việt Nam (VND)",
    "en": "Vietnamese Dong (VND)"
  },
  "베트남동 / 달러 (1 USD)": {
    "vi": "VND / USD (1 USD)",
    "en": "VND / USD (1 USD)"
  },
  "베트남식": {
    "vi": "Món Việt",
    "en": "Vietnamese"
  },
  "보기 방식": {
    "vi": "Kiểu xem",
    "en": "View Mode"
  },
  "보안 주소로 열기": {
    "vi": "Mở địa chỉ bảo mật",
    "en": "Open Secure URL"
  },
  "보통 (17)": {
    "vi": "Vừa (17)",
    "en": "Normal (17)"
  },
  "복제": {
    "vi": "Nhân đôi",
    "en": "Duplicate"
  },
  "브리핑 듣기": {
    "vi": "Nghe tóm tắt",
    "en": "Listen"
  },
  "비행편명": {
    "vi": "Số hiệu bay",
    "en": "Flight No."
  },
  "사생활 보호 단독 수첩": {
    "vi": "Sổ tay cá nhân bảo mật",
    "en": "Private Standalone Notebook"
  },
  "삭제": {
    "vi": "Xóa",
    "en": "Delete"
  },
  "상단": {
    "vi": "Trên",
    "en": "Top"
  },
  "새 메모": {
    "vi": "Ghi chú mới",
    "en": "New Note"
  },
  "새 버전 업데이트가 준비되었습니다.": {
    "vi": "Đã có bản cập nhật mới.",
    "en": "New update available."
  },
  "새 폴더 만들기": {
    "vi": "Tạo thư mục mới",
    "en": "New Folder"
  },
  "새로고침": {
    "vi": "Làm mới",
    "en": "Refresh"
  },
  "생성일순": {
    "vi": "Ngày tạo",
    "en": "Created"
  },
  "선택된 이미지 없음": {
    "vi": "Chưa chọn ảnh",
    "en": "No image selected"
  },
  "설정": {
    "vi": "Cài đặt",
    "en": "Settings"
  },
  "속지 무늬": {
    "vi": "Mẫu giấy",
    "en": "Paper Template"
  },
  "속지 서식 · 배경색 설정": {
    "vi": "Mẫu giấy · Màu nền",
    "en": "Template & Color"
  },
  "수정일순": {
    "vi": "Mới sửa",
    "en": "Updated"
  },
  "쉬운 입력 패드": {
    "vi": "Bảng viết tay lớn",
    "en": "Easy Writing Pad"
  },
  "쉬운 입력 패드 열기": {
    "vi": "Mở bảng viết tay lớn",
    "en": "Open Easy Writing Pad"
  },
  "시작 시각": {
    "vi": "Giờ bắt đầu",
    "en": "Start Time"
  },
  "식사 기록": {
    "vi": "Lưu món ăn",
    "en": "Log Meal"
  },
  "신체 기준 바른 성장 · 맞춤 음식 추천": {
    "vi": "Chuẩn tăng trưởng · Gợi ý món ăn",
    "en": "Growth Profile · Food Coaching"
  },
  "신체 정보 미입력": {
    "vi": "Chưa nhập số đo",
    "en": "No profile yet"
  },
  "실시간 조회": {
    "vi": "Tra trực tiếp",
    "en": "Track Live"
  },
  "실시간 환율과 최근 한 달 흐름을 불러오는 중입니다...": {
    "vi": "Đang tải tỷ giá thực tế và xu hướng 30 ngày...",
    "en": "Loading live rates and 30-day trend..."
  },
  "아래 버튼을 누르면 녹음 전체를 텍스트 녹취록으로 바꿔 줍니다.": {
    "vi": "Nhấn nút dưới để chuyển toàn bộ ghi âm thành văn bản.",
    "en": "Tap below to transcribe the recording into text."
  },
  "아래 언어를 눌러 바로 전환하거나 새 언어를 추가할 수 있습니다.": {
    "vi": "Nhấn ngôn ngữ bên dưới để chuyển ngay hoặc thêm mới.",
    "en": "Tap a language below to switch or add a new one."
  },
  "아래 칸에 크게 쓰면 위 페이지 파란 상자 위치에 작고 깔끔하게 들어갑니다.": {
    "vi": "Viết chữ lớn ở khung dưới để tự thu nhỏ vào ô xanh phía trên.",
    "en": "Write big below and it inserts neatly into the blue box above."
  },
  "아이패드 · 갤럭시탭 노트": {
    "vi": "Ghi chú iPad · Galaxy Tab",
    "en": "iPad · Galaxy Tab Notes"
  },
  "아이패드 기본": {
    "vi": "Gốc iPad",
    "en": "iPad built-in"
  },
  "아이패드 기본 단축어 앱에서": {
    "vi": "Trong app Phím tắt trên iPad:",
    "en": "In iPad Shortcuts app:"
  },
  "아이패드 바탕화면 설치 안내 보기": {
    "vi": "Xem hướng dẫn cài lên màn hình chính",
    "en": "Show Home Screen Install Guide"
  },
  "아이패드 사파리에서 마이크 녹음을 쓰려면 보안 주소로 열어 주세요.": {
    "vi": "Mở địa chỉ bảo mật để dùng micro trên Safari.",
    "en": "Open secure HTTPS address to use the mic in Safari."
  },
  "아이패드와 갤럭시탭 홈 화면에 독립 앱처럼 설치해 인터넷이 꺼져도 바로 열 수 있습니다.": {
    "vi": "Thêm vào màn hình chính để dùng như app riêng, cả khi không có mạng.",
    "en": "Add to Home Screen to run standalone even offline."
  },
  "아직 노트가 없습니다": {
    "vi": "Chưa có ghi chú nào",
    "en": "No notes yet"
  },
  "아직 녹취록이 만들어지지 않았습니다.": {
    "vi": "Chưa có bản chép lời.",
    "en": "No transcript yet."
  },
  "아직 저장된 파일이 없습니다. 위 버튼을 누르면 바로 시작됩니다.": {
    "vi": "Chưa có tệp nào. Nhấn nút phía trên để bắt đầu.",
    "en": "No files yet. Tap the button above to start."
  },
  "아침": {
    "vi": "Bữa sáng",
    "en": "Breakfast"
  },
  "안티그래비티 미리보기 창에서는 맥 마이크가 대신 작동합니다. 아이패드 자체 마이크로 바로 녹음하려면 사파리에서 아래 주소를 열고": {
    "vi": "Để ghi âm bằng mic của chính iPad, hãy mở địa chỉ dưới bằng Safari và chọn",
    "en": "To record with the iPad's own mic, open the URL below in Safari and tap"
  },
  "앱 설치 / 홈 화면에 추가": {
    "vi": "Cài đặt ứng dụng / Thêm vào MH chính",
    "en": "Install App / Add to Home Screen"
  },
  "앱 설치 · 업데이트": {
    "vi": "Cài đặt · Cập nhật",
    "en": "Install · Update"
  },
  "앱 업데이트 · 홈 화면 설치 관리 (": {
    "vi": "Cập nhật & Cài đặt ứng dụng (",
    "en": "App Update & Install ("
  },
  "앱 화면 표시 언어": {
    "vi": "Ngôn ngữ hiển thị ứng dụng",
    "en": "App Display Language"
  },
  "앱은 화면을 완전히 꺼 두거나 다른 교과서를 보며 오래 녹음해도 절대 끊기지 않습니다. 녹음이 끝나면": {
    "vi": "ghi âm liên tục dù tắt màn hình. Khi xong chọn",
    "en": "records continuously even with screen off. When done, tap"
  },
  "언어 통합 설정 (화면 · 음성 받아쓰기 · 녹취록)": {
    "vi": "Cài đặt ngôn ngữ (Giao diện · Giọng nói · Chép lời)",
    "en": "Language Settings (UI · Dictation · Transcript)"
  },
  "여기에 크게 써 보세요": {
    "vi": "Hãy viết lớn tại đây",
    "en": "Write big here"
  },
  "연결 노트": {
    "vi": "Ghi chú liên kết",
    "en": "Linked Note"
  },
  "연결 녹음": {
    "vi": "Ghi âm liên kết",
    "en": "Linked Audio"
  },
  "연결된 구글 문서를 NotebookLM에 한 번만 원본 자료로 추가해 두면, Gemini 개인 비서와 안티그래비티가 같은 내용을 계속 함께 봅니다.": {
    "vi": "Bạn có thể xuất tệp (.md) bên trên để thêm vào NotebookLM / Gemini.",
    "en": "Add the exported .md file or Google Doc to NotebookLM for Gemini."
  },
  "연결된 구글 캘린더 일정을 SUNNY NOTE 달력으로 가져오거나, 아래 구독 주소로 구글·삼성·아이폰 달력에 바로 연동할 수 있습니다.": {
    "vi": "Nhập lịch Google Calendar hoặc dùng liên kết đăng ký bên dưới.",
    "en": "Pull Google Calendar events or copy the subscription URL below."
  },
  "연속 스크롤": {
    "vi": "Cuộn dọc",
    "en": "Scroll"
  },
  "연필심 강도": {
    "vi": "Độ cứng chì",
    "en": "Pencil Lead"
  },
  "영상": {
    "vi": "Video",
    "en": "Video"
  },
  "영양관리": {
    "vi": "Dinh dưỡng",
    "en": "Nutrition"
  },
  "영역 지우개": {
    "vi": "Tẩy vùng",
    "en": "Area"
  },
  "예:": {
    "vi": "VD:",
    "en": "e.g.:"
  },
  "예정됨": {
    "vi": "Sắp tới",
    "en": "Upcoming"
  },
  "오늘": {
    "vi": "Hôm nay",
    "en": "Today"
  },
  "오늘 더 챙기거나 가볍게 바꿀 추천 음식 (누르면 바로 기록)": {
    "vi": "Món nên ăn thêm hôm nay (nhấn để ghi ngay)",
    "en": "Recommended foods for today (tap to log)"
  },
  "오늘 먹은 기록": {
    "vi": "Các món đã ăn hôm nay",
    "en": "Today's Meals"
  },
  "오늘 섭취 0 kcal / 목표 1,800 kcal (0%)": {
    "vi": "Đã ăn 0 kcal / Mục tiêu 1,800 kcal (0%)",
    "en": "Intake 0 kcal / Goal 1,800 kcal (0%)"
  },
  "오늘 지출 (원화 환산)": {
    "vi": "Chi tiêu hôm nay (quy đổi KRW)",
    "en": "Today's Spending (KRW eq.)"
  },
  "오늘 할 일": {
    "vi": "Hôm nay",
    "en": "Today"
  },
  "오른쪽": {
    "vi": "Phải",
    "en": "Right"
  },
  "오른쪽 위 ‘새 노트’를 눌러 바로 타이핑과 필기를 시작해 보세요.": {
    "vi": "Nhấn 'Ghi chú mới' để bắt đầu gõ chữ hoặc viết tay ngay.",
    "en": "Tap 'New Note' to start typing or handwriting right away."
  },
  "완료됨": {
    "vi": "Đã xong",
    "en": "Completed"
  },
  "외부 보안 주소로 열기": {
    "vi": "Mở liên kết bảo mật ngoài",
    "en": "Open External HTTPS Link"
  },
  "왼쪽": {
    "vi": "Trái",
    "en": "Left"
  },
  "원 / 달러 (1 USD)": {
    "vi": "KRW / USD (1 USD)",
    "en": "KRW / USD (1 USD)"
  },
  "원 / 베트남동 (100 VND)": {
    "vi": "KRW / VND (100 VND)",
    "en": "KRW / VND (100 VND)"
  },
  "원 / 타이바트 (1 THB)": {
    "vi": "KRW / THB (1 THB)",
    "en": "KRW / THB (1 THB)"
  },
  "월간": {
    "vi": "Tháng",
    "en": "Month"
  },
  "월간 달력을 승무원 큰 근무표 형식으로 보기": {
    "vi": "Xem lịch tháng theo dạng bảng lịch bay lớn",
    "en": "Show monthly calendar as crew roster view"
  },
  "으로 업로드와 녹취록 변환이 동시에 끝납니다.": {
    "vi": "để tải lên và chép lời tự động.",
    "en": "to upload & transcribe."
  },
  "음성": {
    "vi": "Ghi âm",
    "en": "Audio"
  },
  "음성 · 영상 기록": {
    "vi": "Bản ghi âm · video",
    "en": "Audio · Video Recording"
  },
  "음성 · 영상 파일 등록": {
    "vi": "Nhập âm thanh · video",
    "en": "Import Audio · Video"
  },
  "음성 녹음 메모": {
    "vi": "Ghi chú giọng nói",
    "en": "Voice Memo"
  },
  "음성 메모": {
    "vi": "Ghi âm",
    "en": "Voice Memos"
  },
  "음성 받아쓰기 현재 사용 언어": {
    "vi": "Ngôn ngữ nhập giọng nói hiện tại",
    "en": "Active Dictation Language"
  },
  "음성 입력": {
    "vi": "Nhập bằng giọng nói",
    "en": "Voice Input"
  },
  "음식 종류 선택 (누르면 카테고리별 메뉴 펼침)": {
    "vi": "Chọn nhóm món ăn (nhấn để mở danh sách món)",
    "en": "Food Categories (tap to expand menu)"
  },
  "이 노트 열기": {
    "vi": "Mở ghi chú này",
    "en": "Open This Note"
  },
  "이 창에서는 태블릿을 돌릴 때 화면이 새로 열리며 저장이 막힐 수 있습니다. 사파리에서 여시면 자동 저장되고 회전해도 그대로 유지됩니다.": {
    "vi": "Mở bằng Safari để tự động lưu và giữ nguyên khi xoay màn hình.",
    "en": "Open in Safari for reliable auto-save and rotation persistence."
  },
  "이미지·사진 넣기": {
    "vi": "Chèn ảnh",
    "en": "Insert Image"
  },
  "이번 달 총 지출 (원화 환산)": {
    "vi": "Tổng chi tháng này (KRW)",
    "en": "Monthly Spending (KRW eq.)"
  },
  "이번 달 항목별 비중": {
    "vi": "Tỷ trọng theo danh mục",
    "en": "Spending Breakdown"
  },
  "일식": {
    "vi": "Món Nhật",
    "en": "Japanese"
  },
  "일정": {
    "vi": "Lịch",
    "en": "Sched"
  },
  "일정 · 근무 추가": {
    "vi": "Thêm lịch · Ca bay",
    "en": "Add Event · Duty"
  },
  "일정 관리": {
    "vi": "Lịch trình",
    "en": "Schedule"
  },
  "일정 제목": {
    "vi": "Tên lịch hẹn",
    "en": "Event Title"
  },
  "일정 추가": {
    "vi": "Thêm lịch",
    "en": "Add Event"
  },
  "일정에 등록된 비행편 (눌러서 바로 추적)": {
    "vi": "Chuyến bay trong lịch (nhấn để theo dõi)",
    "en": "Scheduled Flights (tap to track)"
  },
  "입력한 일정 달력에 일괄 추가": {
    "vi": "Thêm tất cả vào lịch",
    "en": "Add All to Calendar"
  },
  "자동 (기기 설정 언어)": {
    "vi": "Tự động (Theo ngôn ngữ máy)",
    "en": "Auto (Device Language)"
  },
  "자동 감지 (한·베·영)": {
    "vi": "Tự nhận diện (Hàn · Việt · Anh)",
    "en": "Auto Detect (KO · VI · EN)"
  },
  "자동 저장 상태": {
    "vi": "Trạng thái lưu",
    "en": "Save Status"
  },
  "자동 저장됨": {
    "vi": "Đã tự lưu",
    "en": "Auto-saved"
  },
  "작게 (14)": {
    "vi": "Nhỏ (14)",
    "en": "Small (14)"
  },
  "저녁": {
    "vi": "Bữa tối",
    "en": "Dinner"
  },
  "저장": {
    "vi": "Lưu",
    "en": "Save"
  },
  "저장됨": {
    "vi": "Đã lưu",
    "en": "Saved"
  },
  "전체 노트": {
    "vi": "Tất cả ghi chú",
    "en": "All Notes"
  },
  "점심": {
    "vi": "Bữa trưa",
    "en": "Lunch"
  },
  "제목 (28)": {
    "vi": "Tiêu đề (28)",
    "en": "Title (28)"
  },
  "제목순": {
    "vi": "Theo tên",
    "en": "Title"
  },
  "조회": {
    "vi": "Tra cứu",
    "en": "Lookup"
  },
  "종료 시각": {
    "vi": "Giờ kết thúc",
    "en": "End Time"
  },
  "주간": {
    "vi": "Tuần",
    "en": "Week"
  },
  "줄바꿈 ↵": {
    "vi": "Xuống dòng ↵",
    "en": "New line ↵"
  },
  "중식": {
    "vi": "Món Trung",
    "en": "Chinese"
  },
  "중지 버튼을 누르기 전까지 계속 유지됩니다 (화면 꺼짐 방지 작동)": {
    "vi": "Giữ nguyên cho đến khi nhấn Dừng (chống tắt màn hình)",
    "en": "Stays active until you tap Stop (screen kept awake)"
  },
  "즐겨찾기": {
    "vi": "Yêu thích",
    "en": "Favorites"
  },
  "지금 업데이트": {
    "vi": "Cập nhật ngay",
    "en": "Update Now"
  },
  "지금 업데이트 확인": {
    "vi": "Kiểm tra cập nhật",
    "en": "Check Updates"
  },
  "지우개 방식": {
    "vi": "Chế độ tẩy",
    "en": "Eraser Mode"
  },
  "지우개 크기": {
    "vi": "Cỡ tẩy",
    "en": "Eraser Size"
  },
  "지출 가계부": {
    "vi": "Chi tiêu",
    "en": "Expenses"
  },
  "지출 기록": {
    "vi": "Ghi chi tiêu",
    "en": "Add Expense"
  },
  "지출 내역 빠르게 기록": {
    "vi": "Ghi nhanh khoản chi",
    "en": "Quick Add Expense"
  },
  "지출 목록": {
    "vi": "Danh sách chi tiêu",
    "en": "Expense List"
  },
  "직선 · 도형 자동 보정": {
    "vi": "Tự nắn thẳng · hình khối",
    "en": "Auto-straighten & Shapes"
  },
  "직접 음식 입력 (말로 적기 가능)": {
    "vi": "Tự nhập món ăn (có thể nói)",
    "en": "Custom Food Entry (voice ready)"
  },
  "직접 추가": {
    "vi": "Thêm mới",
    "en": "Add Custom"
  },
  "집 와이파이 사파리로 열기": {
    "vi": "Mở bằng Safari (Wi-Fi nhà)",
    "en": "Open in Safari (Home Wi-Fi)"
  },
  "찾기": {
    "vi": "Tìm",
    "en": "Find"
  },
  "최근 30일 불러오는 중": {
    "vi": "Đang tải TB 30 ngày",
    "en": "Loading 30d avg"
  },
  "축소 (-)": {
    "vi": "Nhỏ (-)",
    "en": "Zoom Out (-)"
  },
  "출발지": {
    "vi": "Điểm đi",
    "en": "Departure"
  },
  "취소": {
    "vi": "Hủy",
    "en": "Cancel"
  },
  "치킨·버거·간식": {
    "vi": "Gà · Burger · Ăn vặt",
    "en": "Chicken · Burger · Snacks"
  },
  "칸 비우기": {
    "vi": "Xóa ô",
    "en": "Clear"
  },
  "캡처 이미지 선택": {
    "vi": "Chọn ảnh chụp lịch bay",
    "en": "Choose Image"
  },
  "크게 (22)": {
    "vi": "Lớn (22)",
    "en": "Large (22)"
  },
  "키(cm)": {
    "vi": "Cao(cm)",
    "en": "Height(cm)"
  },
  "타이바트 (THB)": {
    "vi": "Baht Thái (THB)",
    "en": "Thai Baht (THB)"
  },
  "태국식": {
    "vi": "Món Thái",
    "en": "Thai"
  },
  "통화별 합계 없음": {
    "vi": "Chưa có khoản chi",
    "en": "No spending yet"
  },
  "파스텔": {
    "vi": "Pastel",
    "en": "Pastel"
  },
  "파일 가져오기": {
    "vi": "Nhập tệp",
    "en": "Import File"
  },
  "파일 등록 · 불러오기": {
    "vi": "Nhập · Đăng ký tệp",
    "en": "Import Files"
  },
  "파일 저장": {
    "vi": "Lưu tệp",
    "en": "Download"
  },
  "페이지 관리": {
    "vi": "Quản lý trang",
    "en": "Pages"
  },
  "편집으로 돌아가기": {
    "vi": "Quay lại sửa",
    "en": "Back to Edit"
  },
  "폴더": {
    "vi": "Thư mục",
    "en": "Folders"
  },
  "폴더 색상": {
    "vi": "Màu thư mục",
    "en": "Folder Color"
  },
  "폴더 이름": {
    "vi": "Tên thư mục",
    "en": "Folder Name"
  },
  "필기": {
    "vi": "Viết tay",
    "en": "Ink"
  },
  "필기 잠금 (읽기 모드)": {
    "vi": "Khóa viết (Chế độ đọc)",
    "en": "Reading Lock (View Only)"
  },
  "하단": {
    "vi": "Dưới",
    "en": "Bottom"
  },
  "하루 목표": {
    "vi": "Mục tiêu ngày",
    "en": "Daily Goal"
  },
  "한 페이지": {
    "vi": "1 trang",
    "en": "Single"
  },
  "한국 원 (KRW)": {
    "vi": "Won Hàn (KRW)",
    "en": "Korean Won (KRW)"
  },
  "한식": {
    "vi": "Món Hàn",
    "en": "Korean"
  },
  "항공편 실시간 위치 조회": {
    "vi": "Tra vị trí chuyến bay trực tiếp",
    "en": "Live Flight Tracking"
  },
  "항공편 추적": {
    "vi": "Chuyến bay",
    "en": "Flights"
  },
  "해제": {
    "vi": "Bỏ chọn",
    "en": "Clear"
  },
  "현재 녹음이 진행 중입니다. 상단 ‘녹음 중지’를 누르면 재생과 녹취록 만들기가 활성화됩니다.": {
    "vi": "Đang ghi. Nhấn Dừng ở phía trên để nghe lại và chép lời.",
    "en": "Recording in progress. Tap Stop above to play and transcribe."
  },
  "현재 페이지 필기 전체 지우기": {
    "vi": "Xóa hết nét viết trang này",
    "en": "Clear All Ink on Page"
  },
  "현재 페이지에 적용": {
    "vi": "Áp dụng trang này",
    "en": "Apply to This Page"
  },
  "형광펜만 지우기": {
    "vi": "Chỉ xóa bút dạ quang",
    "en": "Erase Highlighter Only"
  },
  "화면 맞춤": {
    "vi": "Vừa màn hình",
    "en": "Fit Screen"
  },
  "화면 크기": {
    "vi": "Thu phóng",
    "en": "Zoom"
  },
  "화면을 두 번 누르면 원래 화면으로 돌아옵니다": {
    "vi": "Chạm đúp màn hình để quay lại",
    "en": "Double-tap screen to return"
  },
  "확대 (+)": {
    "vi": "Lớn (+)",
    "en": "Zoom In (+)"
  },
  "확인": {
    "vi": "OK",
    "en": "OK"
  },
  "환율 · 투자": {
    "vi": "Tỷ giá · Đầu tư",
    "en": "FX · Invest"
  },
  "환율 확인 중": {
    "vi": "Đang tải tỷ giá",
    "en": "Loading FX"
  },
  "회사 승무원 근무표(AIMS 등) 캡처 이미지를 올리면 맥 안티그래비티 보관함에 저장되어, 바로 달력과 구글 캘린더에 반영하도록 연결할 수 있습니다.": {
    "vi": "Tải ảnh lịch bay (AIMS...) lên để lưu hoặc dán trực tiếp bên dưới.",
    "en": "Upload a crew roster screenshot (AIMS, etc.) or paste lines below."
  },
  "회의록 양식 페이지 추가": {
    "vi": "Thêm trang mẫu họp",
    "en": "Add Meeting Notes Template"
  },
  "획 지우개": {
    "vi": "Tẩy nét",
    "en": "Stroke"
  },
  "후 위": {
    "vi": "rồi chọn",
    "en": "then tap"
  },
  "휴지통": {
    "vi": "Thùng rác",
    "en": "Trash"
  },
  "휴지통 비우기": {
    "vi": "Dọn thùng rác",
    "en": "Empty Trash"
  },
  "휴지통으로 이동": {
    "vi": "Chuyển vào thùng rác",
    "en": "Move to Trash"
  },
  "휴지통의 노트는 복원하거나 영구 삭제할 수 있습니다.": {
    "vi": "Ghi chú trong thùng rác có thể khôi phục hoặc xóa vĩnh viễn.",
    "en": "Notes in Trash can be restored or permanently deleted."
  },
  " 암전 화면": {
    "vi": "Tắt sáng màn hình",
    "en": "Stealth Screen"
  },
  " 음성 ·  영상 파일 가져오기": {
    "vi": "Nhập tệp Âm thanh ·  Video",
    "en": "Import Audio ·  Video"
  },
  " 외부 일정 가져오기 (.ics)": {
    "vi": "Nhập lịch (.ics)",
    "en": "Import Calendar (.ics)"
  },
  " 연결된 구글 문서 열기": {
    "vi": "Mở Google Doc liên kết",
    "en": "Open Linked Google Doc"
  },
  " 통합 문서 파일(.md) 저장": {
    "vi": "Tải tệp tổng hợp (.md)",
    "en": "Download Summary (.md)"
  },
  " 달력 일정 파일 (.ics) 가져오기": {
    "vi": "Nhập tệp lịch (.ics)",
    "en": "Import Calendar (.ics)"
  },
  " 전체 내용 복사": {
    "vi": "Sao chép toàn bộ",
    "en": "Copy All"
  },
  " 노트 백업 파일 (.json) 불러오기": {
    "vi": "Nhập tệp sao lưu ghi chú (.json)",
    "en": "Import Note Backup (.json)"
  },
  " 내 일정 내보내기 (.ics)": {
    "vi": "Xuất lịch của tôi (.ics)",
    "en": "Export My Calendar (.ics)"
  },
  " Google Calendar 일정 불러와 합치기": {
    "vi": "Nhập từ Google Calendar",
    "en": "Pull from Google Calendar"
  },
  " 파일 불러오기": {
    "vi": "Nhập tệp",
    "en": "Import Files"
  },
  " 승무원 근무표 캡처 · 일괄 입력": {
    "vi": "Ảnh lịch bay · Nhập hàng loạt",
    "en": "Roster Capture · Batch Import"
  },
  " 회사 근무표 캡처 등록 · 일괄 입력": {
    "vi": "Ảnh lịch bay · Nhập hàng loạt",
    "en": "Roster Screenshot · Batch Import"
  },
  " 달력 SYNC · 외부 캘린더 통합 연동": {
    "vi": "Đồng bộ lịch · Tệp .ics",
    "en": "Calendar SYNC · External"
  },
  " 통합 지식 문서 갱신 (맥 저장)": {
    "vi": "Cập nhật lên máy Mac",
    "en": "Sync to Mac"
  },
  " 필기 잠금 중 · 한 손가락으로 넘겨 읽기": {
    "vi": "Đang khóa viết · Vuốt 1 ngón",
    "en": "Reading Lock · 1-finger scroll"
  },
  " 구독 주소 복사": {
    "vi": "Sao chép liên kết",
    "en": "Copy Feed URL"
  },
  " NotebookLM 열기": {
    "vi": "Mở NotebookLM",
    "en": "Open NotebookLM"
  },
  "노트 제목·내용 검색": {
    "vi": "Tìm ghi chú...",
    "en": "Search notes..."
  },
  "오늘 일정을 적고 엔터 또는 음성으로 바로 추가": {
    "vi": "Nhập việc hôm nay rồi nhấn Enter hoặc mic",
    "en": "Type a task & press Enter or tap mic"
  },
  "일정 · 할 일을 적고 엔터 또는 음성으로 바로 추가": {
    "vi": "Nhập lịch / việc rồi Enter hoặc nhấn mic",
    "en": "Add event / task & press Enter or mic"
  },
  "예: 현장 주간회의, 병원 예약": {
    "vi": "VD: Họp, khám bệnh (để trống tự đặt tên)",
    "en": "e.g. Meeting, doctor (auto-named if blank)"
  },
  "예: 프로젝트 메모": {
    "vi": "VD: Học tập (để trống tự đặt tên)",
    "en": "e.g. Study (auto-named if blank)"
  },
  "예: ICN (인천)": {
    "vi": "VD: ICN (Incheon)",
    "en": "e.g. ICN (Incheon)"
  },
  "예: HAN (하노이)": {
    "vi": "VD: HAN (Hà Nội)",
    "en": "e.g. HAN (Hanoi)"
  },
  "예: VJ862": {
    "vi": "VD: VJ862",
    "en": "e.g. VJ862"
  },
  "편명 입력 (예: VJ862, VJ863, KE683)": {
    "vi": "Nhập số hiệu bay (VD: VJ862, KE683)",
    "en": "Flight code (e.g. VJ862, KE683)"
  },
  "금액 입력": {
    "vi": "Nhập số tiền",
    "en": "Enter amount"
  },
  "내용 메모 (예: 가족 저녁 쌀국수, 딸 간식)": {
    "vi": "Ghi chú (VD: Phở tối, ăn vặt)",
    "en": "Memo (e.g. Dinner, snack)"
  },
  "음식 이름 (예: 라면, 분보훼, 옥수수)": {
    "vi": "Tên món (VD: Bún bò Huế, bắp ngô)",
    "en": "Food name (e.g. Ramen, corn)"
  },
  "칼로리 (kcal, 자동 추천됨)": {
    "vi": "Calo (kcal, tự gợi ý)",
    "en": "Calories (kcal, auto-filled)"
  },
  "예: 1320 (0이면 자동)": {
    "vi": "VD: 1320 (0 = tự động)",
    "en": "e.g. 1320 (0 = auto)"
  },
  "예: 1380 (0이면 자동)": {
    "vi": "VD: 1380 (0 = tự động)",
    "en": "e.g. 1380 (0 = auto)"
  },
  "예: 11": {
    "vi": "VD: 11",
    "en": "e.g. 11"
  },
  "예: 145": {
    "vi": "VD: 145",
    "en": "e.g. 145"
  },
  "예: 38": {
    "vi": "VD: 38",
    "en": "e.g. 38"
  },
  "제목": {
    "vi": "Tiêu đề",
    "en": "Title"
  },
  "메모 입력": {
    "vi": "Ghi chú thêm",
    "en": "Memo"
  },
  "말씀하세요...": {
    "vi": "Hãy nói vào micro...",
    "en": "Speak now..."
  },
  "현재 노트에서 찾을 글자 입력": {
    "vi": "Tìm trong ghi chú này",
    "en": "Find in this note"
  },
  "직접 코드 (예: ja-JP)": {
    "vi": "Mã (VD: ja-JP)",
    "en": "Code (e.g. ja-JP)"
  },
  "표시 이름 (예: 일본어)": {
    "vi": "Tên hiển thị (VD: Tiếng Nhật)",
    "en": "Label (e.g. Japanese)"
  },
  "업데이트 주소 (선택: https://아이디.github.io/sunny-note/)": {
    "vi": "Địa chỉ cập nhật (tùy chọn)",
    "en": "Update URL (optional)"
  },
  "눌러서 환율 · 투자 자세히 보기": {
    "vi": "Nhấn để xem chi tiết tỷ giá",
    "en": "Tap for FX details"
  },
  "음성으로 바로 추가": {
    "vi": "Thêm bằng giọng nói",
    "en": "Add by voice"
  },
  "말로 받아적기": {
    "vi": "Nhập bằng giọng nói",
    "en": "Dictate"
  },
  "말로 노트에 기록하기": {
    "vi": "Đọc để ghi vào ghi chú",
    "en": "Dictate into note"
  },
  "음성기록": {
    "vi": "Giọng nói",
    "en": "Dictate"
  },
  "음성으로 입력": {
    "vi": "Nhập bằng giọng nói",
    "en": "Voice input"
  },
  "작성하는 즉시 자동 저장됩니다": {
    "vi": "Tự động lưu ngay khi viết",
    "en": "Auto-saves instantly"
  },
  "펜": {
    "vi": "Bút",
    "en": "Pen"
  },
  "형광펜": {
    "vi": "Bút dạ quang",
    "en": "Highlighter"
  },
  "지우개": {
    "vi": "Tẩy",
    "en": "Eraser"
  },
  "올가미 선택": {
    "vi": "Chọn vùng nét",
    "en": "Lasso"
  },
  "눈금자": {
    "vi": "Thước kẻ",
    "en": "Ruler"
  },
  "실행 취소": {
    "vi": "Hoàn tác",
    "en": "Undo"
  },
  "다시 실행": {
    "vi": "Làm lại",
    "en": "Redo"
  },
  "키보드 입력": {
    "vi": "Bàn phím",
    "en": "Keyboard"
  },
  "더보기": {
    "vi": "Thêm",
    "en": "More"
  },
  "추가": {
    "vi": "Thêm",
    "en": "Add"
  },
  "카메라 전환": {
    "vi": "Đổi camera",
    "en": "Flip camera"
  },
  "미리보기 접기": {
    "vi": "Thu nhỏ",
    "en": "Minimize"
  },
  "목록으로 돌아가기": {
    "vi": "Quay lại danh sách",
    "en": "Back to list"
  },
  "안내 닫기": {
    "vi": "Đóng",
    "en": "Close"
  },
  "찾기 닫기": {
    "vi": "Đóng tìm kiếm",
    "en": "Close find"
  },
  "볼펜": {
    "vi": "Bút bi",
    "en": "Ballpoint"
  },
  "연필": {
    "vi": "Bút chì",
    "en": "Pencil"
  },
  "붓펜": {
    "vi": "Bút lông",
    "en": "Brush"
  },
  "굵게": {
    "vi": "Đậm",
    "en": "Bold"
  },
  "기울임": {
    "vi": "Nghiêng",
    "en": "Italic"
  },
  "밑줄": {
    "vi": "Gạch chân",
    "en": "Underline"
  },
  "취소선": {
    "vi": "Gạch ngang",
    "en": "Strikethrough"
  },
  "왼쪽 정렬": {
    "vi": "Căn trái",
    "en": "Align left"
  },
  "가운데 정렬": {
    "vi": "Căn giữa",
    "en": "Align center"
  },
  "오른쪽 정렬": {
    "vi": "Căn phải",
    "en": "Align right"
  },
  "지출 삭제": {
    "vi": "Xóa khoản chi",
    "en": "Delete expense"
  },
  "식사 기록 삭제": {
    "vi": "Xóa món ăn",
    "en": "Delete meal"
  },
  "이전 달": {
    "vi": "Tháng trước",
    "en": "Prev month"
  },
  "다음 달": {
    "vi": "Tháng sau",
    "en": "Next month"
  },
  "이전 날짜": {
    "vi": "Ngày trước",
    "en": "Prev day"
  },
  "다음 날짜": {
    "vi": "Ngày sau",
    "en": "Next day"
  },
  "이전": {
    "vi": "Trước",
    "en": "Prev"
  },
  "다음": {
    "vi": "Sau",
    "en": "Next"
  },
  "집중 타이머": {"vi": "Đồng hồ Pomodoro", "en": "Pomodoro Timer"},
  "시작": {"vi": "Bắt đầu", "en": "Start"},
  "일시정지": {"vi": "Tạm dừng", "en": "Pause"},
  "초기화": {"vi": "Đặt lại", "en": "Reset"},
  "5분 휴식": {"vi": "Nghỉ 5 phút", "en": "5m Break"},
  "알람 시각": {"vi": "Giờ báo thức", "en": "Alarm Time"},
  "정각 알람 켜기": {"vi": "Bật báo đúng giờ", "en": "Enable Exact Alarm"},
  "잠금화면 등록": {"vi": "Ghim màn hình khóa", "en": "Lock Screen Alert"},
  "5분 뒤 다시 알림": {"vi": "Báo lại sau 5p", "en": "Snooze 5m"},
  "알람 끄기": {"vi": "Tắt báo thức", "en": "Dismiss"},
  "카드": {"vi": "Thẻ", "en": "Cards"},
  "보드": {"vi": "Bảng", "en": "Board"},
  "음성 녹음": {"vi": "Ghi âm", "en": "Audio"},
  "배면 영상": {"vi": "Quay sau", "en": "Rear Video"},
  "신체 기준 입력": {"vi": "Nhập số đo", "en": "Body Profile"},
  "식단 추가": {"vi": "Thêm món ăn", "en": "Add Meal"},
  "기록 없음": {"vi": "Chưa ghi", "en": "No entry"},
  "탄수화물": {"vi": "Tinh bột", "en": "Carbs"},
  "단백질": {"vi": "Đạm", "en": "Protein"},
  "칼슘 · 채소": {"vi": "Canxi · Rau", "en": "Calcium · Veg"},
  "적정": {"vi": "Đủ", "en": "Good"},
  "부족": {"vi": "Thiếu", "en": "Low"},
  "보충": {"vi": "Cần thêm", "en": "Add"},
  "계정 로그인 · 모든 기기 자동 동기화": {"vi": "Đăng nhập & Đồng bộ mọi thiết bị", "en": "Sign In & Cross-Device Sync"},
  "로그인": {"vi": "Đăng nhập", "en": "Sign In"},
  "로그아웃": {"vi": "Đăng xuất", "en": "Sign Out"},
  "지금 동기화": {"vi": "Đồng bộ ngay", "en": "Sync Now"},
  "Google 공식 로그인": {"vi": "Đăng nhập bằng Google", "en": "Sign in with Google"},
  "이메일로 로그인 · 자동 가입": {"vi": "Đăng nhập / Tạo tài khoản email", "en": "Email Sign In / Auto Sign Up"},
  "공유": {"vi": "Chia sẻ", "en": "Share"},
  "공유됨": {"vi": "Đã chia sẻ", "en": "Shared"},
  "함께 수정": {"vi": "Cùng sửa", "en": "Can Edit"},
  "보기만 허용": {"vi": "Chỉ xem", "en": "View Only"},
  "공유 코드 받기": {"vi": "Nhập mã chia sẻ", "en": "Join Share"},
  "공유 끄기": {"vi": "Tắt chia sẻ", "en": "Stop Sharing"},
  "엄마 근무표 공유": {"vi": "Chia sẻ lịch bay", "en": "Share Roster"},
  "3D 유리 캐릭터 표시": {"vi": "Hiện nhân vật 3D", "en": "Show 3D Mascot"},
  "첫 화면 한 줄 브리핑": {"vi": "Hiện tóm tắt đầu trang", "en": "Show Daily Briefing"},
  "다이어리 탭 위치": {"vi": "Vị trí tab sổ tay", "en": "Diary Tab Side"},
  "왼쪽 탭": {"vi": "Bên trái", "en": "Left"},
  "오른쪽 탭": {"vi": "Bên phải", "en": "Right"},
  "필기 잠금": {"vi": "Khóa viết", "en": "Lock Ink"},
  "완료": {"vi": "Xong", "en": "Done"},
  "외부 연동": {"vi": "Đồng bộ", "en": "Sync"},
  "일간": {"vi": "Ngày", "en": "Day"},
  "환율 · 가계부": {"vi": "Tỷ giá · Chi tiêu", "en": "FX · Ledger"},
  "항공편": {"vi": "Chuyến bay", "en": "Flights"},
  "가계부": {"vi": "Chi tiêu", "en": "Ledger"},
  "다이어리 화면 맞춤": {"vi": "Tùy chỉnh giao diện sổ tay", "en": "Diary Appearance"},
  "계정 · 동기화": {"vi": "Tài khoản · Đồng bộ", "en": "Account · Sync"},
  "선택 항목 공유": {"vi": "Chia sẻ mục đã chọn", "en": "Share Item"},
  "공유 코드 참여": {"vi": "Tham gia bằng mã chia sẻ", "en": "Join by Share Code"},
  "아이폰 잠금화면 · 미리 알림 등록": {"vi": "Ghim màn hình khóa · Nhắc nhở", "en": "iPhone Lock Screen & Reminders"},
  "미리 알림(Nhắc nhở)으로 보내기": {"vi": "Gửi tới Nhắc nhở", "en": "Send to Reminders"},
  "달력 정각 알람 파일(.ics) 추가": {"vi": "Thêm báo thức Lịch (.ics)", "en": "Add Calendar Alarm (.ics)"},
  "음식 이름 검색 또는 직접 입력": {"vi": "Tìm hoặc tự nhập tên món", "en": "Search or type food name"},
  "예: 6자리 코드 (SNABCD)": {"vi": "VD: mã 6 ký tự (SNABCD)", "en": "e.g. 6-char code (SNABCD)"},
  "구글 이메일 주소 (쉼표로 여러 명 가능)": {"vi": "Email Google (cách nhau dấu phẩy)", "en": "Google emails (comma-separated)"},
  "함께 쓰는 사람": {"vi": "Chia sẻ với", "en": "Share with"},
  "권한": {"vi": "Quyền", "en": "Permission"},
  "내 공유 코드 생성 · 저장": {"vi": "Tạo mã chia sẻ · Lưu", "en": "Create Code & Save"},
  "코드 복사": {"vi": "Sao chép mã", "en": "Copy Code"},
  "링크 복사": {"vi": "Sao chép link", "en": "Copy Link"},
  "코드로 공유 항목 받기": {"vi": "Nhận mục chia sẻ", "en": "Join Shared Item"},
  "받은 공유 항목": {"vi": "Mục được chia sẻ với bạn", "en": "Shared With Me"},
  "내가 공유 중인 항목": {"vi": "Mục bạn đang chia sẻ", "en": "Sharing Out"},
  "비밀번호 (4자 이상)": {"vi": "Mật khẩu (tối thiểu 4 ký tự)", "en": "Password (min 4 chars)"},
  "이메일": {"vi": "Email", "en": "Email"},
  "표시 이름 (선택)": {"vi": "Tên hiển thị (tùy chọn)", "en": "Display name (optional)"},
  "새 할 일을 적고 엔터 또는 음성 입력": {"vi": "Nhập việc mới rồi Enter hoặc nhấn mic", "en": "Add a task & press Enter or mic"},
  "동기화 대기": {"vi": "Chờ đồng bộ", "en": "Waiting to sync"},
  "동기화 중": {"vi": "Đang đồng bộ", "en": "Synced"},
  "연결됨": {"vi": "Đã kết nối", "en": "Connected"},
  "비로그인": {"vi": "Chưa đăng nhập", "en": "Local only"},
  "Google 무료 앱 등록 번호 (선택)": {"vi": "Mã ứng dụng Google (tùy chọn)", "en": "Google Client ID (optional)"},
  "구글 이메일 주소 (예: name@gmail.com)": {"vi": "Email Google (vd: name@gmail.com)", "en": "Google email (e.g. name@gmail.com)"},
  "학습": {"vi": "Học tập", "en": "Study"},
  "범주": {"vi": "Danh mục", "en": "Category"},
  "영수증 촬영": {"vi": "Chụp hóa đơn", "en": "Scan Receipt"},
  "카드문자 · 캡처 올리기": {"vi": "Tải ảnh tin nhắn / hóa đơn", "en": "Upload SMS / Receipt"},
  "결제 문자 붙여넣기": {"vi": "Dán tin nhắn thẻ", "en": "Paste Card SMS"},
  "분석 후 자동 입력": {"vi": "Nhận diện & tự nhập", "en": "Parse & Auto-Add"},
  "호치민-하노이": {"vi": "TP.HCM - Hà Nội", "en": "SGN - HAN"},
  "하노이-인천": {"vi": "Hà Nội - Incheon", "en": "HAN - ICN"},
  "하노이-방콕 수완나품": {"vi": "Hà Nội - Bangkok (BKK)", "en": "HAN - BKK"},
  "호치민-방콕 수완나품": {"vi": "TP.HCM - Bangkok (BKK)", "en": "SGN - BKK"},
  "호치민-인천": {"vi": "TP.HCM - Incheon", "en": "SGN - ICN"},
  "영어": {"vi": "Tiếng Anh", "en": "English"},
  "한국어": {"vi": "Tiếng Hàn", "en": "Korean"},
  "베트남어": {"vi": "Tiếng Việt", "en": "Vietnamese"},
  "스페인어": {"vi": "Tiếng Tây Ban Nha", "en": "Spanish"},
  "건축기사 구조역학": {"vi": "Cơ học kết cấu", "en": "Structural Mechanics"},
  "새 범주 추가": {"vi": "Thêm danh mục mới", "en": "Add Category"},
  "새 범주 이름 입력 (예: 현장 점검, 영어 단어)": {"vi": "Nhập tên danh mục mới (vd: Kiểm tra, Từ vựng)", "en": "Enter new category name (e.g. Field Check, Vocab)"},
  "저장된 자료는 남기고 앱만 새로고침": {"vi": "Giữ dữ liệu và tải lại ứng dụng", "en": "Keep data & refresh app"},
  "저장된 자료까지 모두 삭제": {"vi": "Xóa cả ứng dụng và toàn bộ dữ liệu", "en": "Delete all saved data"},
  "앱 초기화 · 재설치 자료 관리": {"vi": "Quản lý dữ liệu khi cài lại / xóa", "en": "Reset / Uninstall Data Options"},
  "구글 캘린더 지금 연동": {"vi": "Đồng bộ Google Calendar ngay", "en": "Sync Google Calendar now"},
  "최신 버전 확인 · 무삭제 즉시 업데이트": {"vi": "Kiểm tra & cập nhật không mất dữ liệu", "en": "Check & Update Without Uninstall"},
  "발음 듣기": {"vi": "Nghe phát âm", "en": "Listen"},
  "NotebookLM 학습존 열기": {"vi": "Mở NotebookLM", "en": "Open NotebookLM"},
  "교재 원본 문서 열기": {"vi": "Mở tài liệu gốc", "en": "Open Textbook Doc"},
  "내 휴대폰 교재 파일 추가": {"vi": "Thêm tệp tài liệu từ máy", "en": "Add Local Study File"},
  "마인드맵 트리": {"vi": "Sơ đồ tư duy", "en": "Mind Map Tree"},
  "학습설정": {"vi": "Cài đặt học", "en": "Study Settings"},
  "단어장": {"vi": "Từ vựng 5.000", "en": "Vocabulary"},
  "회화": {"vi": "Hội thoại", "en": "Conversation"},
  "Update": {"vi": "Update", "en": "Update"},
  "전체 펼치기": {"vi": "Mở rộng tất cả", "en": "Expand All"},
  "전체 접기": {"vi": "Thu gọn tất cả", "en": "Collapse All"},
  "해설 보기": {"vi": "Xem giải thích", "en": "Show Explanation"},
  "해설 접기": {"vi": "Ẩn giải thích", "en": "Hide Explanation"},
  "보기별 상세 해설": {"vi": "Giải thích từng đáp án", "en": "Option-by-option Explanation"},
  "더보기": {"vi": "Thêm tùy chọn", "en": "More actions"},
  "기본 STUDY 주소로 초기화": {"vi": "Đặt lại về sổ STUDY mặc định", "en": "Reset to default STUDY notebook"}
};

export function applyDomTranslations(lang) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = tStr(lang, key, el.textContent);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', tStr(lang, key, el.getAttribute('placeholder') || ''));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    if (key) el.setAttribute('title', tStr(lang, key, el.getAttribute('title') || ''));
  });

  if (!document.body) return;
  const skipSelector = 'script, style, textarea, #pages-track, #notes-container, #brief-lines-list, #home-recordings-list, #exp-list, #cal-log-list, #ios-install-coach';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || parent.closest(skipSelector)) continue;
    const orig = node.__origKo !== undefined ? node.__origKo : node.nodeValue;
    if (!orig) continue;
    const trimmed = orig.replace(/\s+/g, ' ').trim();
    if (!trimmed) continue;
    const entry = KO_UI_MAP[trimmed];
    if (!entry) continue;
    if (node.__origKo === undefined) node.__origKo = orig;
    if (lang === 'ko') {
      node.nodeValue = orig;
    } else {
      const lead = (orig.match(/^\s*/) || [''])[0];
      const trail = (orig.match(/\s*$/) || [''])[0];
      node.nodeValue = lead + (entry[lang] || entry.en || trimmed) + trail;
    }
  }

  document.querySelectorAll('[placeholder], [title], [aria-label]').forEach((el) => {
    if (el.closest('#pages-track, #notes-container, #ios-install-coach')) return;
    for (const [attr, prop] of [['placeholder', '__origKoPh'], ['title', '__origKoTitle'], ['aria-label', '__origKoAria']]) {
      if (!el.hasAttribute(attr)) continue;
      const orig = el[prop] !== undefined ? el[prop] : el.getAttribute(attr);
      if (!orig) continue;
      const entry = KO_UI_MAP[orig.trim()];
      if (!entry) continue;
      if (el[prop] === undefined) el[prop] = orig;
      el.setAttribute(attr, lang === 'ko' ? orig : (entry[lang] || entry.en || orig));
    }
  });

  if (lang === 'vi') document.title = 'SUNNY NOTE — Sổ tay cá nhân';
  else if (lang === 'en') document.title = 'SUNNY NOTE — Personal Notes';
  else document.title = 'SUNNY NOTE — 아이패드 필기·타이핑';
}

export const MAJOR_FLIGHT_ROUTES = [
  { id: 'SGN-HAN', label: '호치민-하노이', labelVi: 'TP.HCM - Hà Nội', labelEn: 'SGN - HAN', codes: ['VJ120', 'VJ121', 'VJ130', 'VJ131', 'VN208', 'VN209', 'QH202'] },
  { id: 'HAN-ICN', label: '하노이-인천', labelVi: 'Hà Nội - Incheon', labelEn: 'HAN - ICN', codes: ['VJ862', 'VJ863', 'VJ960', 'VJ961', 'KE480', 'OZ734', 'VN416'] },
  { id: 'HAN-BKK', label: '하노이-방콕 수완나품', labelVi: 'Hà Nội - Bangkok (BKK)', labelEn: 'HAN - BKK', codes: ['VJ901', 'VJ902', 'VJ903', 'VJ904', 'TG561', 'VN611', 'VZ961'] },
  { id: 'SGN-BKK', label: '호치민-방콕 수완나품', labelVi: 'TP.HCM - Bangkok (BKK)', labelEn: 'SGN - BKK', codes: ['VJ801', 'VJ802', 'VJ803', 'VJ804', 'TG551', 'VN601', 'VZ969'] },
  { id: 'SGN-ICN', label: '호치민-인천', labelVi: 'TP.HCM - Incheon', labelEn: 'SGN - ICN', codes: ['VJ860', 'VJ861', 'VJ864', 'VJ865', 'KE470', 'OZ736', 'VN408'] },
];

export const IATA_TO_ICAO_MAP = {
  VJ: 'VJC', VZ: 'TVJ', VN: 'HVN', QH: 'BAV', VU: 'VAG', BL: 'PIC',
  KE: 'KAL', OZ: 'AAR', '7C': 'JJA', LJ: 'JNA', TW: 'TWB', BX: 'ABL',
  RS: 'ASV', YP: 'APZ', ZE: 'ESR', RF: 'EOK', '4V': 'FGW',
  TG: 'THA', PG: 'BKP', FD: 'AIQ', DD: 'NOK', SL: 'TLM', WE: 'THD',
  SQ: 'SIA', TR: 'TGW', MH: 'MAS', AK: 'AXM', D7: 'XAX', GA: 'GIA',
  CX: 'CPA', HX: 'CRK', UO: 'HKE', BR: 'EVA', CI: 'CAL', JX: 'SJX',
  IT: 'TTW', JL: 'JAL', NH: 'ANA', MM: 'APJ', GK: 'JJP', ZG: 'TZP',
  PR: 'PAL', '5J': 'CEB', CA: 'CCA', MU: 'CES', CZ: 'CSN', HU: 'CHH',
  ZH: 'CSZ', MF: 'CXA', HO: 'DKH', SC: 'CDG', FM: 'CSH', '3U': 'CSC',
  EK: 'UAE', QR: 'QTR', EY: 'ETD', TK: 'THY', SV: 'SVA', FZ: 'FDB',
  AI: 'AIC', '6E': 'IGO', QF: 'QFA', JQ: 'JST', VA: 'VOZ', NZ: 'ANZ',
  AA: 'AAL', UA: 'UAL', DL: 'DAL', AS: 'ASA', B6: 'JBU', WN: 'SWA',
  AC: 'ACA', WS: 'WJA', AF: 'AFR', KL: 'KLM', LH: 'DLH', BA: 'BAW',
  LX: 'SWR', OS: 'AUA', AZ: 'ITY', IB: 'IBE', VY: 'VLG', AY: 'FIN',
  SK: 'SAS', LO: 'LOT', SU: 'AFL', S7: 'SBI', KC: 'KZR', HY: 'UZB',
  BI: 'RBA', K6: 'KHV', QV: 'LAO', UB: 'UBA', '8M': 'MMA',
};

// ==================== #66 / #156 VIETJET (DEFAULT) & PARTNER AIRLINES ====================
export const VJ_ROUTES = {
  // 호치민 <-> 인천 (SGN-ICN)
  VJ860: { airline: 'Vietjet Air', origin: 'ICN', originName: '인천', dest: 'SGN', destName: '호치민', dep: '20:55', arr: '00:25', nextDay: true, tzNote: '시차 -2시간', duration: '5시간 30분' },
  VJ861: { airline: 'Vietjet Air', origin: 'SGN', originName: '호치민', dest: 'ICN', destName: '인천', dep: '12:50', arr: '19:55', nextDay: false, tzNote: '시차 +2시간', duration: '5시간 05분' },
  VJ864: { airline: 'Vietjet Air', origin: 'ICN', originName: '인천', dest: 'SGN', destName: '호치민', dep: '11:40', arr: '15:05', nextDay: false, tzNote: '시차 -2시간', duration: '5시간 25분' },
  VJ865: { airline: 'Vietjet Air', origin: 'SGN', originName: '호치민', dest: 'ICN', destName: '인천', dep: '02:35', arr: '09:40', nextDay: false, tzNote: '시차 +2시간', duration: '5시간 05분' },
  // 하노이 <-> 인천 (HAN-ICN)
  VJ862: { airline: 'Vietjet Air', origin: 'ICN', originName: '인천', dest: 'HAN', destName: '하노이', dep: '06:25', arr: '09:10', nextDay: false, tzNote: '시차 -2시간', duration: '4시간 45분' },
  VJ863: { airline: 'Vietjet Air', origin: 'HAN', originName: '하노이', dest: 'ICN', destName: '인천', dep: '23:15', arr: '05:25', nextDay: true, tzNote: '시차 +2시간', duration: '4시간 10분' },
  VJ960: { airline: 'Vietjet Air', origin: 'ICN', originName: '인천', dest: 'HAN', destName: '하노이', dep: '07:10', arr: '09:50', nextDay: false, tzNote: '시차 -2시간', duration: '4시간 40분' },
  VJ961: { airline: 'Vietjet Air', origin: 'HAN', originName: '하노이', dest: 'ICN', destName: '인천', dep: '00:05', arr: '06:10', nextDay: false, tzNote: '시차 +2시간', duration: '4시간 05분' },
  VJ962: { airline: 'Vietjet Air', origin: 'ICN', originName: '인천', dest: 'HAN', destName: '하노이', dep: '11:05', arr: '13:45', nextDay: false, tzNote: '시차 -2시간', duration: '4시간 40분' },
  VJ963: { airline: 'Vietjet Air', origin: 'HAN', originName: '하노이', dest: 'ICN', destName: '인천', dep: '15:50', arr: '21:55', nextDay: false, tzNote: '시차 +2시간', duration: '4시간 05분' },
  // 호치민 <-> 하노이 (SGN-HAN)
  VJ120: { airline: 'Vietjet Air', origin: 'SGN', originName: '호치민', dest: 'HAN', destName: '하노이', dep: '06:00', arr: '08:10', nextDay: false, tzNote: '베트남 국내선', duration: '2시간 10분' },
  VJ121: { airline: 'Vietjet Air', origin: 'HAN', originName: '하노이', dest: 'SGN', destName: '호치민', dep: '09:00', arr: '11:10', nextDay: false, tzNote: '베트남 국내선', duration: '2시간 10분' },
  VJ130: { airline: 'Vietjet Air', origin: 'SGN', originName: '호치민', dest: 'HAN', destName: '하노이', dep: '10:30', arr: '12:40', nextDay: false, tzNote: '베트남 국내선', duration: '2시간 10분' },
  VJ131: { airline: 'Vietjet Air', origin: 'HAN', originName: '하노이', dest: 'SGN', destName: '호치민', dep: '13:30', arr: '15:40', nextDay: false, tzNote: '베트남 국내선', duration: '2시간 10분' },
  // 하노이 <-> 방콕 수완나품 (HAN-BKK)
  VJ901: { airline: 'Vietjet Air', origin: 'HAN', originName: '하노이', dest: 'BKK', destName: '방콕 수완나품', dep: '11:10', arr: '13:05', nextDay: false, tzNote: '동일 시간대', duration: '1시간 55분' },
  VJ902: { airline: 'Vietjet Air', origin: 'BKK', originName: '방콕 수완나품', dest: 'HAN', destName: '하노이', dep: '14:00', arr: '15:50', nextDay: false, tzNote: '동일 시간대', duration: '1시간 50분' },
  VJ903: { airline: 'Vietjet Air', origin: 'HAN', originName: '하노이', dest: 'BKK', destName: '방콕 수완나품', dep: '15:55', arr: '17:50', nextDay: false, tzNote: '동일 시간대', duration: '1시간 55분' },
  VJ904: { airline: 'Vietjet Air', origin: 'BKK', originName: '방콕 수완나품', dest: 'HAN', destName: '하노이', dep: '18:50', arr: '20:40', nextDay: false, tzNote: '동일 시간대', duration: '1시간 50분' },
  // 호치민 <-> 방콕 수완나품 (SGN-BKK)
  VJ801: { airline: 'Vietjet Air', origin: 'SGN', originName: '호치민', dest: 'BKK', destName: '방콕 수완나품', dep: '08:35', arr: '10:05', nextDay: false, tzNote: '동일 시간대', duration: '1시간 30분' },
  VJ802: { airline: 'Vietjet Air', origin: 'BKK', originName: '방콕 수완나품', dest: 'SGN', destName: '호치민', dep: '11:30', arr: '13:00', nextDay: false, tzNote: '동일 시간대', duration: '1시간 30분' },
  VJ803: { airline: 'Vietjet Air', origin: 'SGN', originName: '호치민', dest: 'BKK', destName: '방콕 수완나품', dep: '11:15', arr: '12:45', nextDay: false, tzNote: '동일 시간대', duration: '1시간 30분' },
  VJ804: { airline: 'Vietjet Air', origin: 'BKK', originName: '방콕 수완나품', dest: 'SGN', destName: '호치민', dep: '13:45', arr: '15:15', nextDay: false, tzNote: '동일 시간대', duration: '1시간 30분' },
  // Other Vietjet routes
  VJ868: { airline: 'Vietjet Air', origin: 'PUS', originName: '부산', dest: 'SGN', destName: '호치민', dep: '08:05', arr: '11:15', nextDay: false, tzNote: '시차 -2시간', duration: '5시간 10분' },
  VJ869: { airline: 'Vietjet Air', origin: 'SGN', originName: '호치민', dest: 'PUS', destName: '부산', dep: '00:40', arr: '07:05', nextDay: false, tzNote: '시차 +2시간', duration: '4시간 25분' },
  VJ874: { airline: 'Vietjet Air', origin: 'ICN', originName: '인천', dest: 'DAD', destName: '다낭', dep: '22:45', arr: '01:40', nextDay: true, tzNote: '시차 -2시간', duration: '4시간 55분' },
  VJ875: { airline: 'Vietjet Air', origin: 'DAD', originName: '다낭', dest: 'ICN', destName: '인천', dep: '15:30', arr: '21:50', nextDay: false, tzNote: '시차 +2시간', duration: '4시간 20분' },
  VJ878: { airline: 'Vietjet Air', origin: 'ICN', originName: '인천', dest: 'DAD', destName: '다낭', dep: '06:55', arr: '09:50', nextDay: false, tzNote: '시차 -2시간', duration: '4시간 55분' },
  VJ879: { airline: 'Vietjet Air', origin: 'DAD', originName: '다낭', dest: 'ICN', destName: '인천', dep: '23:45', arr: '06:00', nextDay: true, tzNote: '시차 +2시간', duration: '4시간 15분' },
  VJ836: { airline: 'Vietjet Air', origin: 'ICN', originName: '인천', dest: 'CXR', destName: '나트랑', dep: '01:50', arr: '04:55', nextDay: false, tzNote: '시차 -2시간', duration: '5시간 05분' },
  VJ837: { airline: 'Vietjet Air', origin: 'CXR', originName: '나트랑', dest: 'ICN', destName: '인천', dep: '18:20', arr: '00:50', nextDay: true, tzNote: '시차 +2시간', duration: '4시간 30분' },
  VJ838: { airline: 'Vietjet Air', origin: 'ICN', originName: '인천', dest: 'CXR', destName: '나트랑', dep: '07:30', arr: '10:35', nextDay: false, tzNote: '시차 -2시간', duration: '5시간 05분' },
  VJ839: { airline: 'Vietjet Air', origin: 'CXR', originName: '나트랑', dest: 'ICN', destName: '인천', dep: '21:30', arr: '04:00', nextDay: true, tzNote: '시차 +2시간', duration: '4시간 30분' },
  VJ872: { airline: 'Vietjet Air', origin: 'ICN', originName: '인천', dest: 'PQC', destName: '푸꾸옥', dep: '01:30', arr: '05:15', nextDay: false, tzNote: '시차 -2시간', duration: '5시간 45분' },
  VJ873: { airline: 'Vietjet Air', origin: 'PQC', originName: '푸꾸옥', dest: 'ICN', destName: '인천', dep: '17:20', arr: '00:30', nextDay: true, tzNote: '시차 +2시간', duration: '5시간 10분' },
  VJ982: { airline: 'Vietjet Air', origin: 'PUS', originName: '부산', dest: 'HAN', destName: '하노이', dep: '08:00', arr: '10:35', nextDay: false, tzNote: '시차 -2시간', duration: '4시간 35분' },
  VJ983: { airline: 'Vietjet Air', origin: 'HAN', originName: '하노이', dest: 'PUS', destName: '부산', dep: '01:05', arr: '07:00', nextDay: false, tzNote: '시차 +2시간', duration: '3시간 55분' },
  // Partner Airlines on 5 Major Routes
  VN208: { airline: 'Vietnam Airlines', origin: 'SGN', originName: '호치민', dest: 'HAN', destName: '하노이', dep: '07:00', arr: '09:10', nextDay: false, tzNote: '베트남 국내선', duration: '2시간 10분' },
  VN209: { airline: 'Vietnam Airlines', origin: 'HAN', originName: '하노이', dest: 'SGN', destName: '호치민', dep: '08:00', arr: '10:15', nextDay: false, tzNote: '베트남 국내선', duration: '2시간 15분' },
  QH202: { airline: 'Bamboo Airways', origin: 'SGN', originName: '호치민', dest: 'HAN', destName: '하노이', dep: '06:30', arr: '08:40', nextDay: false, tzNote: '베트남 국내선', duration: '2시간 10분' },
  KE480: { airline: 'Korean Air', origin: 'HAN', originName: '하노이', dest: 'ICN', destName: '인천', dep: '23:10', arr: '05:25', nextDay: true, tzNote: '시차 +2시간', duration: '4시간 15분' },
  OZ734: { airline: 'Asiana Airlines', origin: 'HAN', originName: '하노이', dest: 'ICN', destName: '인천', dep: '22:50', arr: '05:05', nextDay: true, tzNote: '시차 +2시간', duration: '4시간 15분' },
  VN416: { airline: 'Vietnam Airlines', origin: 'HAN', originName: '하노이', dest: 'ICN', destName: '인천', dep: '23:35', arr: '05:50', nextDay: true, tzNote: '시차 +2시간', duration: '4시간 15분' },
  TG561: { airline: 'Thai Airways', origin: 'HAN', originName: '하노이', dest: 'BKK', destName: '방콕 수완나품', dep: '10:35', arr: '12:25', nextDay: false, tzNote: '동일 시간대', duration: '1시간 50분' },
  VN611: { airline: 'Vietnam Airlines', origin: 'HAN', originName: '하노이', dest: 'BKK', destName: '방콕 수완나품', dep: '08:50', arr: '10:45', nextDay: false, tzNote: '동일 시간대', duration: '1시간 55분' },
  VZ961: { airline: 'Thai Vietjet', origin: 'HAN', originName: '하노이', dest: 'BKK', destName: '방콕 수완나품', dep: '13:10', arr: '15:00', nextDay: false, tzNote: '동일 시간대', duration: '1시간 50분' },
  TG551: { airline: 'Thai Airways', origin: 'SGN', originName: '호치민', dest: 'BKK', destName: '방콕 수완나품', dep: '10:15', arr: '11:45', nextDay: false, tzNote: '동일 시간대', duration: '1시간 30분' },
  VN601: { airline: 'Vietnam Airlines', origin: 'SGN', originName: '호치민', dest: 'BKK', destName: '방콕 수완나품', dep: '08:40', arr: '10:15', nextDay: false, tzNote: '동일 시간대', duration: '1시간 35분' },
  VZ969: { airline: 'Thai Vietjet', origin: 'SGN', originName: '호치민', dest: 'BKK', destName: '방콕 수완나품', dep: '14:10', arr: '15:40', nextDay: false, tzNote: '동일 시간대', duration: '1시간 30분' },
  KE470: { airline: 'Korean Air', origin: 'SGN', originName: '호치민', dest: 'ICN', destName: '인천', dep: '23:55', arr: '06:55', nextDay: true, tzNote: '시차 +2시간', duration: '5시간 00분' },
  OZ736: { airline: 'Asiana Airlines', origin: 'SGN', originName: '호치민', dest: 'ICN', destName: '인천', dep: '23:30', arr: '06:35', nextDay: true, tzNote: '시차 +2시간', duration: '5시간 05분' },
  VN408: { airline: 'Vietnam Airlines', origin: 'SGN', originName: '호치민', dest: 'ICN', destName: '인천', dep: '23:50', arr: '06:50', nextDay: true, tzNote: '시차 +2시간', duration: '5시간 00분' },
};

export function normalizeVjCode(raw) {
  const s = String(raw || '').toUpperCase().replace(/\s+/g, '');
  if (!s) return '';
  if (/^\d{2,4}$/.test(s)) return `VJ${s}`;
  return s;
}

export function lookupVjFlight(raw, customFlights = {}) {
  const code = normalizeVjCode(raw);
  if (!code) return null;
  if (customFlights && customFlights[code]) {
    return { code, ...customFlights[code], isCustom: true };
  }
  if (VJ_ROUTES[code]) {
    return { code, ...VJ_ROUTES[code], isCustom: false };
  }
  return null;
}

export function parseExpenseOcrText(rawText, todayStr = '') {
  const today = todayStr || new Date().toISOString().slice(0, 10);
  const nowYear = today.slice(0, 4);
  const text = String(rawText || '').replace(/\r/g, '\n');
  const lines = text.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (!lines.length) return [];

  let dateVal = today;
  const mFull = text.match(/(20\d{2})\s*[-./년]\s*(\d{1,2})\s*[-./월]\s*(\d{1,2})/);
  if (mFull) {
    const [, y, mo, da] = mFull;
    if (+mo >= 1 && +mo <= 12 && +da >= 1 && +da <= 31) {
      dateVal = `${y}-${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')}`;
    }
  } else {
    const mDm = text.match(/\b(\d{1,2})\s*\/\s*(\d{1,2})\b/);
    if (mDm) {
      const a = +mDm[1], b = +mDm[2];
      const isVi = /vnd|đ|tổng|thành tiền|thanh toán/i.test(text);
      const [mo, da] = (isVi && a > 12 && b <= 12) ? [b, a] : [a, b];
      if (mo >= 1 && mo <= 12 && da >= 1 && da <= 31) {
        dateVal = `${nowYear}-${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')}`;
      }
    }
  }

  let currency = 'KRW';
  if (/\bVND\b|\bVNĐ\b|₫|\bđ\b|tổng cộng|thành tiền|thanh toán/i.test(text)) currency = 'VND';
  else if (/\bUSD\b|\$\s*\d|\d\s*USD\b/i.test(text)) currency = 'USD';
  else if (/\bTHB\b|฿|\bbaht\b|บาท/i.test(text)) currency = 'THB';
  else if (/원|\bKRW\b|₩|승인|일시불|할부|신한|삼성|현대|국민|kb|비씨|우리|하나|롯데|농협/i.test(text)) currency = 'KRW';

  const parseNum = (ns) => {
    let s = String(ns || '').replace(/[^\d.,]/g, '');
    if (!s) return 0;
    if (currency === 'KRW' || currency === 'VND') {
      if (/[.,]\d{3}(?:\b|$)/.test(s)) s = s.replace(/[.,]/g, '');
      else s = s.replace(/,/g, '').split('.')[0];
      return parseInt(s, 10) || 0;
    }
    if (s.includes(',') && s.includes('.')) {
      s = s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    } else if (s.includes(',') && s.split(',').pop().length === 2) s = s.replace(',', '.');
    else s = s.replace(/,/g, '');
    return parseFloat(s) || 0;
  };

  const skipPat = /누적|잔액|한도|포인트|적립|할인|거스름돈|잔돈|số dư|lũy kế|tiền thối|balance|available|limit|change/i;
  const totalPat = /합계|총\s*액|결제\s*금액|승인\s*금액|받을\s*금액|청구\s*금액|카드\s*결제|total|grand\s*total|amount|tổng\s*cộng|tổng\s*tiền|thành\s*tiền|thanh\s*toán|gd\s*:/i;
  const cands = [];
  for (const ln of lines) {
    if (skipPat.test(ln)) continue;
    const cl = ln.replace(/20\d{2}[-./]\d{1,2}[-./]\d{1,2}/g, ' ').replace(/\b\d{1,2}[:/]\d{2}(?:[:/]\d{2})?\b/g, ' ').replace(/\(\d{4}\)/g, ' ').replace(/\b0\d{1,2}-\d{3,4}-\d{4}\b/g, ' ');
    const tagRe = /(?:-\s*)?(?:[$₩₫฿]|KRW|VND|VNĐ|USD|THB)?\s*(\d{1,3}(?:[.,]\d{3})+|\d+(?:[.,]\d{1,2})?)\s*(?:원|KRW|VND|VNĐ|đ|₫|동|USD|\$|THB|฿|바트)/gi;
    let m, hit = false;
    while ((m = tagRe.exec(cl))) {
      const v = parseNum(m[1]);
      if (v > 0) { cands.push({ p: totalPat.test(ln) ? 3 : 2, v }); hit = true; }
    }
    if (!hit && totalPat.test(ln)) {
      const nums = cl.match(/\d{1,3}(?:[.,]\d{3})+|\d+(?:[.,]\d{1,2})?/g) || [];
      for (const n of nums) {
        const v = parseNum(n);
        if (v > 0 && (currency === 'USD' || currency === 'THB' || v >= 100)) cands.push({ p: 3, v });
      }
    }
  }
  let amount = 0;
  if (cands.length) {
    cands.sort((a, b) => (b.p - a.p) || (b.v - a.v));
    amount = cands[0].v;
  }
  if (amount <= 0) return [];

  const metaPat = /^(\[web발신\]|web발신|승인|취소|일시불|할부|\d+개월|신한카드|삼성카드|현대카드|국민카드|kb국민|비씨카드|우리카드|하나카드|롯데카드|농협카드|결제|카드|합계|총액|금액|영수증|사업자|주소|tel|전화|대표|주문|날짜|일시|누적|잔액|감사|thank|total|subtotal|tax|vat|tổng|cảm ơn)/i;
  let merchant = '';
  const mSms = text.match(/(?:일시불|\d+개월\s*할부|해외승인)\s+([^\d\n]{2,36}?)(?:\s+누적|\s+잔액|\s*$|\n)/);
  if (mSms && mSms[1] && !metaPat.test(mSms[1].trim())) merchant = mSms[1].trim();
  if (!merchant) {
    for (const ln of lines) {
      const cl = ln.replace(/\[Web발신\]/gi, '').replace(/(\d{1,2}\/\d{1,2}|\d{1,2}:\d{2}|\d{1,3}(?:[.,]\d{3})+\s*(?:원|VND|đ|KRW)?)/gi, '').trim();
      if (cl.length >= 2 && !metaPat.test(cl) && !/^[\d\s\-.:/*]+$/.test(cl)) { merchant = cl.slice(0, 40); break; }
    }
  }
  if (!merchant) merchant = '영수증 · 카드 자동 입력';

  const low = `${merchant} ${text}`.toLowerCase();
  let category = 'etc';
  if (/학원|유치원|어린이집|학교|교재|문구|장난감|키즈|소아과|교육|học|trường|sách|bút|đồ chơi|sữa|school|tuition|book|kids/.test(low)) category = 'daughter';
  else if (/스타벅스|커피|카페|식당|음식|쌀국수|치킨|피자|햄버거|김밥|라면|반미|분짜|맥도날드|롯데리아|배달|배민|쿠팡이츠|요기요|외식|베이커리|빵|phở|bún|cơm|cà phê|trà sữa|nhà hàng|highlands|kfc|jollibee|starbucks|cafe|coffee|restaurant|dining|food/.test(low)) category = 'food';
  else if (/이마트|홈플러스|롯데마트|하나로|편의점|gs25|cu|세븐일레븐|마켓컬리|쿠팡|다이소|마트|슈퍼|장보기|약국|병원|winmart|coop|circle k|familymart|aeon|mart|grocery|supermarket|pharmacy/.test(low)) category = 'grocery';
  else if (/택시|카카오t|버스|지하철|ktx|주유|주차|하이패스|톨게이트|항공|비행기|비엣젯|대한항공|아시아나|그랩|grab|xanh sm|taxi|flight|airlines|vietjet|airport|fuel|gas|parking/.test(low)) category = 'transport';

  return [{
    date: dateVal,
    currency,
    amount: (currency === 'KRW' || currency === 'VND') ? Math.round(amount) : Math.round(amount * 100) / 100,
    memo: merchant,
    category,
  }];
}

export function parseRosterTextLines(rawText, defaultYear, defaultMonth, customFlights = {}) {
  const lines = String(rawText || '').split(/\r?\n|[,;]+/);
  const results = [];
  const pad = (n) => String(n).padStart(2, '0');

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    let dateStr = '';
    let rest = line;
    const mFull = line.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\s+(.+)$/);
    const mMd = !mFull ? line.match(/^(\d{1,2})[-/.](\d{1,2})\s+(.+)$/) : null;
    const mDay = (!mFull && !mMd) ? line.match(/^(\d{1,2})(?:일)?\s+(.+)$/) : null;

    if (mFull) {
      dateStr = `${mFull[1]}-${pad(mFull[2])}-${pad(mFull[3])}`;
      rest = mFull[4].trim();
    } else if (mMd) {
      dateStr = `${defaultYear}-${pad(mMd[1])}-${pad(mMd[2])}`;
      rest = mMd[3].trim();
    } else if (mDay) {
      const d = Number(mDay[1]);
      if (d >= 1 && d <= 31) {
        dateStr = `${defaultYear}-${pad(defaultMonth)}-${pad(d)}`;
        rest = mDay[2].trim();
      }
    }
    if (!dateStr) continue;

    const up = rest.toUpperCase();
    if (/\bOFF\b|휴무/.test(up)) {
      results.push({ date: dateStr, kind: 'off', title: 'OFF 휴무', startTime: '', endTime: '', memo: '' });
      continue;
    }
    if (/\bSBY\b|대기/.test(up)) {
      const mt = rest.match(/(\d{1,2}:\d{2})\s*[-~→]\s*(\d{1,2}:\d{2})/);
      results.push({
        date: dateStr,
        kind: 'sby',
        title: 'SBY 대기',
        startTime: mt ? mt[1] : '',
        endTime: mt ? mt[2] : '',
        memo: '',
      });
      continue;
    }

    const mvj = up.match(/(VJ\s*\d{2,4})/);
    if (mvj) {
      const code = normalizeVjCode(mvj[1]);
      const mt = rest.match(/(\d{1,2}:\d{2})\s*[-~→]\s*(\d{1,2}:\d{2})/);
      const info = lookupVjFlight(code, customFlights);
      const mr = up.match(/\b([A-Z]{3})\s*[-~→/]\s*([A-Z]{3})\b/);
      const origin = mr ? mr[1] : (info?.origin || '');
      const dest = mr ? mr[2] : (info?.dest || '');
      results.push({
        date: dateStr,
        kind: 'flight',
        flightNo: code,
        origin,
        dest,
        originName: info?.originName || origin,
        destName: info?.destName || dest,
        startTime: mt ? mt[1] : (info?.dep || ''),
        endTime: mt ? mt[2] : (info?.arr || ''),
        tzNote: info?.tzNote || '',
        duration: info?.duration || '',
        title: origin && dest ? `${code} ${origin} → ${dest}` : code,
        memo: info ? '기본 시간표 자동 입력 (수정 가능)' : '시간 확인 필요',
      });
      continue;
    }

    const mt = rest.match(/(\d{1,2}:\d{2})(?:\s*[-~→]\s*(\d{1,2}:\d{2}))?/);
    results.push({
      date: dateStr,
      kind: 'event',
      title: rest.replace(/(\d{1,2}:\d{2})(?:\s*[-~→]\s*(\d{1,2}:\d{2}))?/, '').trim() || rest,
      startTime: mt ? mt[1] : '',
      endTime: mt && mt[2] ? mt[2] : '',
      memo: '',
    });
  }
  return results;
}

// ==================== #65 2-WAY NOTE CHECKLIST <-> TO-DO SYNC ====================
export function collectNoteCheckTodos(notes = []) {
  const items = [];
  if (typeof document === 'undefined') return items;
  for (const note of notes) {
    if (!note || note.trashed || !Array.isArray(note.pages)) continue;
    note.pages.forEach((pg, pageIdx) => {
      if (!pg || !pg.html || !pg.html.includes('check-line')) return;
      const tmp = document.createElement('div');
      tmp.innerHTML = pg.html;
      const rows = tmp.querySelectorAll('.check-line');
      rows.forEach((row, checkIdx) => {
        const cb = row.querySelector('input[type="checkbox"]');
        const txtEl = row.querySelector('.check-text') || row;
        const text = (txtEl.textContent || '').trim();
        if (!text) return;
        const done = !!(cb && (cb.checked || cb.hasAttribute('checked')));
        items.push({
          key: `${note.id}:${pageIdx}:${checkIdx}`,
          noteId: note.id,
          noteTitle: note.title || '제목 없는 노트',
          pageIdx,
          checkIdx,
          text,
          done,
          updatedAt: note.updatedAt || 0,
        });
      });
    });
  }
  return items;
}

export function toggleNoteCheckInHtml(note, pageIdx, checkIdx, nextDone) {
  if (!note || !Array.isArray(note.pages) || !note.pages[pageIdx]) return false;
  const pg = note.pages[pageIdx];
  const tmp = document.createElement('div');
  tmp.innerHTML = pg.html || '';
  const rows = tmp.querySelectorAll('.check-line');
  const row = rows[checkIdx];
  if (!row) return false;
  const cb = row.querySelector('input[type="checkbox"]');
  if (!cb) return false;
  if (nextDone) {
    cb.checked = true;
    cb.setAttribute('checked', 'checked');
  } else {
    cb.checked = false;
    cb.removeAttribute('checked');
  }
  pg.html = tmp.innerHTML;
  note.updatedAt = Date.now();
  return true;
}

export function removeNoteCheckInHtml(note, pageIdx, checkIdx) {
  if (!note || !Array.isArray(note.pages) || !note.pages[pageIdx]) return false;
  const pg = note.pages[pageIdx];
  const tmp = document.createElement('div');
  tmp.innerHTML = pg.html || '';
  const rows = tmp.querySelectorAll('.check-line');
  const row = rows[checkIdx];
  if (!row) return false;
  row.remove();
  pg.html = tmp.innerHTML;
  note.updatedAt = Date.now();
  return true;
}

// ==================== #65 STANDARD CALENDAR .ICS EXPORT / IMPORT ====================
function escIcs(s) {
  return String(s || '')
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function addOneDay(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d + 1);
  return `${dt.getFullYear()}${String(dt.getMonth() + 1).padStart(2, '0')}${String(dt.getDate()).padStart(2, '0')}`;
}

export function generateIcsContent(schedules = []) {
  const lines = [
   'BEGIN:VCALENDAR',
   'VERSION:2.0',
   'PRODID:-//SUNNY NOTE//Schedule V18//KO',
   'CALSCALE:GREGORIAN',
   'X-WR-CALNAME:SUNNY NOTE',
  ];
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  for (const ev of schedules) {
    if (!ev || ev.deleted || !ev.date) continue;
    const dCompact = ev.date.replace(/-/g, '');
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${ev.id}@sunnynote.local`);
    lines.push(`DTSTAMP:${nowStamp}`);
    if (ev.startTime && /^\d{1,2}:\d{2}$/.test(ev.startTime)) {
      const [sh, sm] = ev.startTime.split(':').map((x) => x.padStart(2, '0'));
      lines.push(`DTSTART:${dCompact}T${sh}${sm}00`);
      if (ev.endTime && /^\d{1,2}:\d{2}$/.test(ev.endTime)) {
        const [eh, em] = ev.endTime.split(':').map((x) => x.padStart(2, '0'));
        const endDate = (Number(eh) < Number(sh)) ? addOneDay(ev.date) : dCompact;
        lines.push(`DTEND:${endDate}T${eh}${em}00`);
      } else {
        const nh = String((Number(sh) + 1) % 24).padStart(2, '0');
        lines.push(`DTEND:${dCompact}T${nh}${sm}00`);
      }
    } else {
      lines.push(`DTSTART;VALUE=DATE:${dCompact}`);
      lines.push(`DTEND;VALUE=DATE:${addOneDay(ev.date)}`);
    }
    const summaryPrefix = ev.kind === 'flight' ? '[VJ] ' : ev.kind === 'off' ? '[OFF] ' : ev.kind === 'sby' ? '[SBY] ' : '';
    lines.push(`SUMMARY:${escIcs(summaryPrefix + (ev.title || '일정'))}`);
    const descParts = [];
    if (ev.tzNote) descParts.push(ev.tzNote);
    if (ev.duration) descParts.push(`비행 시간: ${ev.duration}`);
    if (ev.memo) descParts.push(ev.memo);
    if (descParts.length) lines.push(`DESCRIPTION:${escIcs(descParts.join(' / '))}`);
    if (ev.alarmEnabled || (ev.startTime && /^\d{1,2}:\d{2}$/.test(ev.startTime))) {
      const preMin = Math.max(0, Number(ev.alarmPreMin) || 0);
      lines.push('BEGIN:VALARM');
      lines.push('ACTION:DISPLAY');
      lines.push(`DESCRIPTION:${escIcs(ev.title || 'SUNNY NOTE')}`);
      lines.push(`TRIGGER:${preMin > 0 ? `-PT${preMin}M` : '-PT0M'}`);
      lines.push('END:VALARM');
    }
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function generateSingleAlarmIcs(item, lang = 'ko') {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const dateStr = (item && (item.date || item.dueDate)) || todayStr;
  const dCompact = dateStr.replace(/-/g, '').slice(0, 8);
  const rawTime = (item && (item.alarmTime || item.startTime)) || `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const [sh, sm] = rawTime.split(':').map((x) => pad(Number(x) || 0));
  const title = (item && (item.title || item.text)) || (lang === 'vi' ? 'Nhắc nhở SUNNY NOTE' : lang === 'en' ? 'SUNNY NOTE Reminder' : 'SUNNY NOTE 알림');
  const desc = (item && item.memo) || (lang === 'vi' ? 'Nhắc nhở từ sổ tay SUNNY NOTE' : lang === 'en' ? 'Reminder from SUNNY NOTE' : 'SUNNY NOTE에서 등록한 알림');
  const nowStamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const endH = pad((Number(sh) + 1) % 24);
  const preMin = Math.max(0, Number(item?.alarmPreMin) || 0);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SUNNY NOTE//Alarm V32//KO',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${(item?.id || 'alarm_' + Date.now())}@sunnynote.local`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${dCompact}T${sh}${sm}00`,
    `DTEND:${dCompact}T${endH}${sm}00`,
    `SUMMARY:${escIcs(title)}`,
    `DESCRIPTION:${escIcs(desc)}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escIcs(title)}`,
    `TRIGGER:${preMin > 0 ? `-PT${preMin}M` : '-PT0M'}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n');
}

export function parseIcsContent(icsText) {
  const unfolded = String(icsText || '').replace(/\r?\n[ \t]/g, '');
  const blocks = unfolded.split(/BEGIN:VEVENT/i).slice(1);
  const events = [];
  for (const blk of blocks) {
    const body = blk.split(/END:VEVENT/i)[0] || '';
    const getVal = (key) => {
      const m = body.match(new RegExp(`^${key}(?:;[^:]*)?:(.*)$`, 'mi'));
      return m ? m[1].trim() : '';
    };
    const dtStart = getVal('DTSTART');
    const dtEnd = getVal('DTEND');
    const summary = getVal('SUMMARY').replace(/\\n/g, ' ').replace(/\\,/g, ',').replace(/\\;/g, ';').trim();
    const desc = getVal('DESCRIPTION').replace(/\\n/g, '\n').replace(/\\,/g, ',').replace(/\\;/g, ';').trim();
    if (!dtStart || !summary) continue;

    const md = dtStart.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/);
    if (!md) continue;
    const date = `${md[1]}-${md[2]}-${md[3]}`;
    const startTime = md[4] ? `${md[4]}:${md[5]}` : '';
    let endTime = '';
    const me = dtEnd.match(/T(\d{2})(\d{2})/);
    if (me) endTime = `${me[1]}:${me[2]}`;

    const up = summary.toUpperCase();
    const kind = /VJ\s*\d{2,4}/.test(up) ? 'flight' : /\bOFF\b|휴무/.test(up) ? 'off' : /\bSBY\b|대기/.test(up) ? 'sby' : 'event';
    events.push({ date, startTime, endTime, title: summary.replace(/^[\u2708\uFE0F\u{1F33F}\u{1F7E1}]\s*/u, ''), memo: desc, kind });
  }
  return events;
}

// ==================== #67 NOTEBOOKLM & GEMINI PERSONAL ASSISTANT BUNDLE ====================
export function buildNotebookLmMarkdown(appData, recordings = [], lang = 'ko') {
  const locale = lang === 'vi' ? 'vi-VN' : lang === 'en' ? 'en-US' : 'ko-KR';
  const nowStr = new Date().toLocaleString(locale, { hour12: false });
  const notes = (appData?.notes || []).filter((n) => n && !n.trashed);
  const folders = appData?.folders || [];
  const schedules = (appData?.schedules || []).filter((s) => s && !s.deleted).sort((a, b) => (a.date + (a.startTime || '')).localeCompare(b.date + (b.startTime || '')));
  const todos = (appData?.todos || []).filter((t) => t && !t.deleted);
  const noteTodos = collectNoteCheckTodos(notes);

  if (lang === 'vi' || lang === 'en') {
    const isVi = lang === 'vi';
    const out = [
      isVi ? '# SUNNY NOTE — Bản tổng hợp dữ liệu' : '# SUNNY NOTE — Knowledge Summary',
     '',
      isVi ? `- Cập nhật: ${nowStr}` : `- Updated: ${nowStr}`,
      isVi
        ? `- Tổng: ${notes.length} ghi chú · ${recordings.length} ghi âm · ${schedules.length} lịch · ${todos.length + noteTodos.length} việc`
        : `- Totals: ${notes.length} notes · ${recordings.length} recordings · ${schedules.length} events · ${todos.length + noteTodos.length} tasks`,
     '',
     '---',
     '',
      isVi ? '## 1. Lịch trình & Việc cần làm' : '## 1. Schedule & Tasks',
     '',
    ];
    if (!schedules.length) out.push(isVi ? '- Chưa có lịch trình nào.' : '- No scheduled events.');
    else for (const s of schedules) out.push(`- ${s.date} ${s.startTime || ''} ${s.title || ''}`.trim());
    out.push('', isVi ? '## 2. Ghi chú' : '## 2. Notes', '');
    if (!notes.length) out.push(isVi ? '- Chưa có ghi chú nào.' : '- No notes yet.');
    else for (const n of notes) out.push(`- ${n.title || (isVi ? 'Ghi chú mới' : 'Untitled Note')}`);
    return out.join('\n');
  }

  const lines = [
   '# SUNNY NOTE 통합 지식장 (NotebookLM · Gemini 개인 비서 · 안티그래비티 공용)',
   '',
    `- 최종 업데이트: ${nowStr}`,
    `- 포함된 자료: 노트 ${notes.length}개 · 녹음 녹취록 ${recordings.length}개 · 일정·VJ 비행 ${schedules.length}건 · 할 일 ${todos.length + noteTodos.length}건`,
   '',
   '---',
   '',
   '## 1. 일정 관리 및 와이프 비엣젯항공(VJ) 비행 스케줄',
   '',
  ];

  if (schedules.length === 0) {
    lines.push('- 현재 등록된 일정 또는 비행 스케줄이 없습니다.');
  } else {
    lines.push('| 날짜 | 구분 | 시간 | 내용 | 메모 |');
    lines.push('| --- | --- | --- | --- | --- |');
    for (const s of schedules) {
      const kindLabel = s.kind === 'flight' ? '비행(VJ)' : s.kind === 'sby' ? '대기(SBY)' : s.kind === 'off' ? '휴무(OFF)' : '일정';
      const timeStr = s.startTime ? (s.endTime ? `${s.startTime} → ${s.endTime}` : s.startTime) : '종일';
      const memo = [s.tzNote, s.duration, s.memo].filter(Boolean).join(' · ') || '-';
      lines.push(`| ${s.date} | ${kindLabel} | ${timeStr} | ${(s.title || '').replace(/\|/g, ' ')} | ${memo.replace(/\|/g, ' ')} |`);
    }
  }

  lines.push('', '## 2. 할 일 (To-Do)', '');
  const openManual = todos.filter((t) => !t.done);
  const openNote = noteTodos.filter((t) => !t.done);
  const doneAll = [
    ...todos.filter((t) => t.done).map((t) => ({ text: t.text, src: t.dueDate || '할 일' })),
    ...noteTodos.filter((t) => t.done).map((t) => ({ text: t.text, src: `노트: ${t.noteTitle}` })),
  ];

  if (openManual.length === 0 && openNote.length === 0 && doneAll.length === 0) {
    lines.push('- 등록된 할 일이 없습니다.');
  } else {
    for (const t of openManual) lines.push(`- [ ] ${t.text}${t.dueDate ? ` (기한: ${t.dueDate})` : ''}`);
    for (const t of openNote) lines.push(`- [ ] ${t.text} (출처 노트: ${t.noteTitle})`);
    for (const t of doneAll) lines.push(`- [x] ${t.text} (${t.src} · 완료)`);
  }

  lines.push('', '## 3. 노트 본문 및 손글씨 메모 요약', '');
  if (notes.length === 0) {
    lines.push('- 저장된 노트가 없습니다.');
  } else {
    for (const n of notes) {
      const folder = folders.find((f) => f.id === n.folderId);
      const strokes = (n.pages || []).reduce((acc, p) => acc + ((p.strokes || []).length), 0);
      const updated = n.updatedAt ? new Date(n.updatedAt).toLocaleString('ko-KR', { hour12: false }) : '';
      lines.push(`### ${n.title || '제목 없는 노트'}`);
      lines.push(`- 폴더: ${folder ? folder.name : '미분류'} · 쪽수: ${(n.pages || []).length}쪽 · 손글씨 획 수: ${strokes}획${updated ? ` · 수정: ${updated}` : ''}`);
      const pageTexts = [];
      (n.pages || []).forEach((pg, idx) => {
        if (!pg?.html) return;
        const tmp = document.createElement('div');
        tmp.innerHTML = pg.html;
        // Convert checkboxes cleanly
        tmp.querySelectorAll('.check-line').forEach((row) => {
          const cb = row.querySelector('input[type="checkbox"]');
          const mark = (cb && (cb.checked || cb.hasAttribute('checked'))) ? '[완료] ' : '[할일] ';
          const txt = (row.querySelector('.check-text')?.textContent || row.textContent || '').trim();
          row.textContent = `\n- ${mark}${txt}\n`;
        });
        const clean = (tmp.innerText || tmp.textContent || '').replace(/\n{3,}/g, '\n\n').trim();
        if (clean) pageTexts.push(n.pages.length > 1 ? `[${idx + 1}쪽]\n${clean}` : clean);
      });
      lines.push(pageTexts.length ? '\n' + pageTexts.join('\n\n') : '\n(텍스트 없음 — 손글씨 전용 노트)');
      lines.push('');
    }
  }

  lines.push('## 4. 녹음 파일 및 녹취록', '');
  if (!recordings || recordings.length === 0) {
    lines.push('- 저장된 녹음 파일이 없습니다.');
  } else {
    for (const r of recordings) {
      const dt = r.createdAt ? new Date(r.createdAt).toLocaleString('ko-KR', { hour12: false }) : '';
      lines.push(`### ${r.title || '녹음 파일'}`);
      lines.push(`- 기록 시각: ${dt || '미상'} · 길이: ${Math.round(r.duration || 0)}초 · 언어: ${r.detectedLang || r.language || '자동'}`);
      if (Array.isArray(r.segments) && r.segments.length > 0) {
        lines.push('');
        for (const seg of r.segments) {
          lines.push(`- [${seg.stamp || '00:00'}] ${seg.text}`);
        }
      } else if (r.transcript) {
        lines.push('', r.transcript.trim());
      } else {
        lines.push('', '(아직 녹취록이 생성되지 않았습니다.)');
      }
      lines.push('');
    }
  }

  lines.push('## 5. 최근 가계부 지출 및 영양관리 현황', '');
  const expenses = (appData?.expenses || []).filter((e) => e && !e.deleted);
  const mealLogs = (appData?.mealLogs || []).filter((m) => m && !m.deleted);
  const todayStr = (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  })();
  const monthPrefix = todayStr.slice(0, 7);
  const fx = appData?.fxCache?.today || {};
  const toKrw = (amt, cur) => {
    const v = Number(amt) || 0;
    if (cur === 'USD') return v * (fx.usdKrw || 1334);
    if (cur === 'THB') return v * (fx.thbKrw || 39.3);
    if (cur === 'VND') return (v / 100) * (fx.vnd100Krw || 5.14);
    return v;
  };
  const monthExp = expenses.filter((e) => (e.date || '').startsWith(monthPrefix));
  const monthKrw = Math.round(monthExp.reduce((s, e) => s + toKrw(e.amount, e.currency), 0));
  lines.push(`- 이번 달(${monthPrefix}) 지출 건수: ${monthExp.length}건 · 원화 환산 합계: 약 ${monthKrw.toLocaleString('ko-KR')}원`);
  const todayMeals = mealLogs.filter((m) => m.date === todayStr);
  const todayKcal = todayMeals.reduce((s, m) => s + (Number(m.kcal) || 0), 0);
  const calGoal = Number(appData?.prefs?.dailyCalorieGoal) || 1800;
  const cp = appData?.prefs?.childProfile || {};
  if (Number(cp.age) > 0 && Number(cp.heightCm) > 0 && Number(cp.weightKg) > 0) {
    lines.push(`- 성장 신체 기준: ${cp.age}세 · ${cp.heightCm}cm · ${cp.weightKg}kg`);
  }
  lines.push(`- 영양관리 오늘(${todayStr}) 섭취량: ${todayKcal.toLocaleString('ko-KR')} kcal / 목표 ${calGoal.toLocaleString('ko-KR')} kcal (${todayMeals.length}끼·간식)`);
  if (appData?.fxCache?.today) {
    const fxAdvice = buildFxInvestmentBriefing(appData.fxCache, appData.prefs, 'ko');
    if (fxAdvice.sentence) lines.push(`- 오늘 환율 브리핑: ${fxAdvice.sentence}`);
  }
  lines.push('');

  return lines.join('\n');
}

// ==================== V23: FAMILY EXPENSE CATEGORIES & DAUGHTER FOOD PRESETS (#100) ====================
export const EXPENSE_CATEGORIES = [
  { id: 'food', label: '식비 · 외식', labelVi: 'Ăn uống', labelEn: 'Dining', color: '#ef4444' },
  { id: 'daughter', label: '딸 교육 · 간식 · 육아', labelVi: 'Con gái · Học & Ăn vặt', labelEn: 'Child · School & Snacks', color: '#ec4899' },
  { id: 'grocery', label: '장보기 · 생활', labelVi: 'Đi chợ · Sinh hoạt', labelEn: 'Groceries & Living', color: '#22c55e' },
  { id: 'transport', label: '교통 · 항공', labelVi: 'Đi lại · Vé máy bay', labelEn: 'Transport & Flights', color: '#3b82f6' },
  { id: 'etc', label: '환전 · 기타', labelVi: 'Đổi tiền · Khác', labelEn: 'FX & Others', color: '#8b5cf6' },
];

export const MEAL_SLOTS = [
  { id: 'breakfast', label: '아침', labelVi: 'Bữa sáng', labelEn: 'Breakfast' },
  { id: 'lunch', label: '점심', labelVi: 'Bữa trưa', labelEn: 'Lunch' },
  { id: 'dinner', label: '저녁', labelVi: 'Bữa tối', labelEn: 'Dinner' },
  { id: 'snack', label: '간식', labelVi: 'Ăn vặt', labelEn: 'Snack' },
];

export const FOOD_CATEGORY_TABS = [
  { id: '한식', label: '한식', labelVi: 'Món Hàn', labelEn: 'Korean' },
  { id: '베트남식', label: '베트남식', labelVi: 'Món Việt', labelEn: 'Vietnamese' },
  { id: '중식', label: '중식', labelVi: 'Món Trung', labelEn: 'Chinese' },
  { id: '일식', label: '일식', labelVi: 'Món Nhật', labelEn: 'Japanese' },
  { id: '태국식', label: '태국식', labelVi: 'Món Thái', labelEn: 'Thai' },
  { id: '치킨·버거·간식', label: '치킨 · 버거 · 간식', labelVi: 'Gà · Burger · Ăn vặt', labelEn: 'Chicken · Burger · Snacks' },
];

export function catDisplayLabel(list, id, lang = 'ko') {
  const item = (list || []).find((x) => x.id === id);
  if (!item) return id || '';
  if (lang === 'vi') return item.labelVi || item.label;
  if (lang === 'en') return item.labelEn || item.label;
  return item.label;
}

export function foodGroupDisplay(grp, lang = 'ko') {
  if (!grp) return '';
  if (grp === '직접 입력') return trKo(lang, '직접 입력', 'Tự nhập', 'Custom');
  return catDisplayLabel(FOOD_CATEGORY_TABS, grp, lang);
}

export function foodDisplayName(nameOrObj, lang = 'ko') {
  if (!nameOrObj) return '';
  if (typeof nameOrObj === 'object') {
    if (lang === 'vi') return nameOrObj.nameVi || nameOrObj.name;
    if (lang === 'en') return nameOrObj.nameEn || nameOrObj.name;
    return nameOrObj.name;
  }
  const low = String(nameOrObj).toLowerCase();
  const hit = FOOD_CALORIE_PRESETS.find((f) =>
    f.name.toLowerCase() === low ||
    (f.nameVi && f.nameVi.toLowerCase() === low) ||
    (f.nameEn && f.nameEn.toLowerCase() === low)
  );
  if (!hit) return String(nameOrObj);
  if (lang === 'vi') return hit.nameVi || hit.name;
  if (lang === 'en') return hit.nameEn || hit.name;
  return hit.name;
}

export function vjRouteDisplay(info, lang = 'ko') {
  if (!info || lang === 'ko') return info;
  const cityMap = {
   '인천': ['Incheon', 'Incheon'],
   '호치민': ['TP.HCM', 'Ho Chi Minh'],
   '하노이': ['Hà Nội', 'Hanoi'],
   '다낭': ['Đà Nẵng', 'Da Nang'],
   '나트랑': ['Nha Trang', 'Nha Trang'],
   '푸꾸옥': ['Phú Quốc', 'Phu Quoc'],
   '부산': ['Busan', 'Busan'],
   '출발': ['Điểm đi', 'Origin'],
   '도착': ['Điểm đến', 'Destination'],
  };
  const idx = lang === 'vi' ? 0 : 1;
  const mapCity = (s) => (cityMap[s] ? cityMap[s][idx] : s);
  const tz = String(info.tzNote || '')
    .replace('시차 ', lang === 'vi' ? 'Lệch ' : 'TZ ')
    .replace('시간', lang === 'vi' ? ' giờ' : 'h')
    .replace('베트남 국내선', lang === 'vi' ? 'Nội địa VN' : 'VN Domestic')
    .replace('직접 등록', lang === 'vi' ? 'Tự lưu' : 'Custom');
  const dur = String(info.duration || '')
    .replace('시간 ', lang === 'vi' ? 'g ' : 'h ')
    .replace('분', lang === 'vi' ? 'p' : 'm');
  return {
    ...info,
    originName: mapCity(info.originName),
    destName: mapCity(info.destName),
    tzNote: tz,
    duration: dur,
  };
}

export const FOOD_CALORIE_PRESETS = [
  // 한식
  { group: '한식', name: '라면 1봉', nameVi: "Mì gói Hàn (1 gói)", nameEn: "Korean Ramen (1 pack)", kcal: 500, tags: ['carb', 'fried_salty'] },
  { group: '한식', name: '쌀밥 반 공기', nameVi: "Cơm trắng (nửa chén)", nameEn: "Steamed Rice (half bowl)", kcal: 150, tags: ['carb'] },
  { group: '한식', name: '쌀밥 한 공기', nameVi: "Cơm trắng (1 chén)", nameEn: "Steamed Rice (1 bowl)", kcal: 300, tags: ['carb'] },
  { group: '한식', name: '잡곡밥 한 공기', nameVi: "Cơm ngũ cốc (1 chén)", nameEn: "Multigrain Rice (1 bowl)", kcal: 290, tags: ['carb', 'veg'] },
  { group: '한식', name: '김밥 1줄', nameVi: "Kimbap (1 cuộn)", nameEn: "Kimbap (1 roll)", kcal: 450, tags: ['carb', 'veg'] },
  { group: '한식', name: '한식 볶음밥', nameVi: "Cơm chiên Hàn Quốc", nameEn: "Korean Fried Rice", kcal: 490, tags: ['carb'] },
  { group: '한식', name: '떡볶이 1인분', nameVi: "Tokbokki (1 phần)", nameEn: "Tteokbokki (1 serving)", kcal: 420, tags: ['carb', 'fried_salty', 'sweet'] },
  { group: '한식', name: '불고기 1인분', nameVi: "Thịt bò Bulgogi", nameEn: "Bulgogi Beef", kcal: 340, tags: ['protein'] },
  { group: '한식', name: '삼겹살 · 돼지갈비', nameVi: "Thịt ba chỉ / sườn nướng", nameEn: "Pork Belly / Ribs", kcal: 480, tags: ['protein', 'fried_salty'] },
  { group: '한식', name: '계란말이', nameVi: "Trứng cuộn", nameEn: "Rolled Omelet", kcal: 170, tags: ['protein'] },
  { group: '한식', name: '생선구이 1토막', nameVi: "Cá nướng (1 khúc)", nameEn: "Grilled Fish", kcal: 190, tags: ['protein'] },
  { group: '한식', name: '된장찌개 · 두부', nameVi: "Canh tương đậu phụ", nameEn: "Doenjang Tofu Stew", kcal: 160, tags: ['protein', 'calcium', 'veg'] },
  { group: '한식', name: '소고기 미역국', nameVi: "Canh rong biển thịt bò", nameEn: "Beef Seaweed Soup", kcal: 180, tags: ['protein', 'calcium', 'veg'] },
  { group: '한식', name: '떡국 · 만둣국', nameVi: "Canh bánh gạo / sủi cảo", nameEn: "Rice Cake / Dumpling Soup", kcal: 450, tags: ['carb', 'protein'] },
  { group: '한식', name: '시금치 · 나물무침', nameVi: "Rau bina · Rau trộn Hàn", nameEn: "Seasoned Greens", kcal: 75, tags: ['veg', 'calcium'] },
  // 베트남식
  { group: '베트남식', name: '라이스페이퍼 무침 (반짱쫀)', nameVi: "Bánh tráng trộn", nameEn: "Rice Paper Salad (Bánh tráng trộn)", kcal: 330, tags: ['carb', 'fried_salty'] },
  { group: '베트남식', name: '분보훼', nameVi: "Bún bò Huế", nameEn: "Bún bò Huế", kcal: 540, tags: ['carb', 'protein', 'fried_salty'] },
  { group: '베트남식', name: '분떰맘똠', nameVi: "Bún đậu mắm tôm", nameEn: "Bún đậu mắm tôm", kcal: 620, tags: ['protein', 'carb', 'fried_salty'] },
  { group: '베트남식', name: '쌀국수 (퍼보)', nameVi: "Phở bò", nameEn: "Beef Pho (Phở bò)", kcal: 420, tags: ['carb', 'protein'] },
  { group: '베트남식', name: '분짜', nameVi: "Bún chả", nameEn: "Bún chả", kcal: 520, tags: ['carb', 'protein'] },
  { group: '베트남식', name: '반미 샌드위치', nameVi: "Bánh mì", nameEn: "Bánh mì Sandwich", kcal: 390, tags: ['carb', 'protein'] },
  { group: '베트남식', name: '껌승 (돼지갈비 덮밥)', nameVi: "Cơm sườn", nameEn: "Broken Rice Pork (Cơm sườn)", kcal: 590, tags: ['carb', 'protein'] },
  { group: '베트남식', name: '반쎄오', nameVi: "Bánh xèo", nameEn: "Bánh xèo", kcal: 460, tags: ['carb', 'fried_salty'] },
  { group: '베트남식', name: '월남쌈 (고이꾸온 3개)', nameVi: "Gỏi cuốn (3 cuốn)", nameEn: "Fresh Spring Rolls (3 pcs)", kcal: 195, tags: ['protein', 'veg'] },
  { group: '베트남식', name: '짜조 튀김 3개', nameVi: "Chả giò chiên (3 cuốn)", nameEn: "Fried Spring Rolls (3 pcs)", kcal: 240, tags: ['fried_salty'] },
  { group: '베트남식', name: '모닝글로리 볶음', nameVi: "Rau muống xào", nameEn: "Stir-fried Morning Glory", kcal: 120, tags: ['veg'] },
  // 중식
  { group: '중식', name: '짜장면', nameVi: "Mì tương đen Jajangmyeon", nameEn: "Jajangmyeon", kcal: 650, tags: ['carb', 'fried_salty'] },
  { group: '중식', name: '짬뽕', nameVi: "Mì hải sản cay Jjamppong", nameEn: "Jjamppong", kcal: 620, tags: ['carb', 'fried_salty'] },
  { group: '중식', name: '탕수육 (1인분)', nameVi: "Thịt heo chua ngọt", nameEn: "Sweet & Sour Pork", kcal: 480, tags: ['protein', 'fried_salty', 'sweet'] },
  { group: '중식', name: '중식 계란볶음밥', nameVi: "Cơm chiên trứng", nameEn: "Egg Fried Rice", kcal: 550, tags: ['carb', 'protein'] },
  { group: '중식', name: '마라탕 1그릇', nameVi: "Lẩu cay Malatang", nameEn: "Malatang Bowl", kcal: 680, tags: ['carb', 'fried_salty'] },
  { group: '중식', name: '만두 · 딤섬 4개', nameVi: "Há cảo · Dimsum (4 cái)", nameEn: "Dumplings / Dim Sum (4 pcs)", kcal: 260, tags: ['protein', 'carb'] },
  { group: '중식', name: '토마토 계란볶음', nameVi: "Trứng xào cà chua", nameEn: "Tomato Egg Stir-fry", kcal: 220, tags: ['protein', 'veg'] },
  // 일식
  { group: '일식', name: '초밥 8피스', nameVi: "Sushi (8 miếng)", nameEn: "Sushi (8 pcs)", kcal: 440, tags: ['carb', 'protein'] },
  { group: '일식', name: '돈까스 1인분', nameVi: "Thịt heo chiên xù Tonkatsu", nameEn: "Pork Tonkatsu", kcal: 560, tags: ['protein', 'fried_salty'] },
  { group: '일식', name: '일본 라멘', nameVi: "Mì Ramen Nhật", nameEn: "Japanese Ramen", kcal: 580, tags: ['carb', 'fried_salty'] },
  { group: '일식', name: '우동 1그릇', nameVi: "Mì Udon", nameEn: "Udon Noodle Soup", kcal: 420, tags: ['carb'] },
  { group: '일식', name: '규동 · 가츠동', nameVi: "Cơm bò Gyudon / Katsudon", nameEn: "Gyudon / Katsudon", kcal: 610, tags: ['carb', 'protein'] },
  { group: '일식', name: '연어구이 · 사시미', nameVi: "Cá hồi nướng · Sashimi", nameEn: "Grilled Salmon / Sashimi", kcal: 240, tags: ['protein'] },
  { group: '일식', name: '주먹밥 (오니기리)', nameVi: "Cơm nắm Onigiri", nameEn: "Onigiri Rice Ball", kcal: 190, tags: ['carb'] },
  { group: '일식', name: '타코야끼 6알', nameVi: "Bánh bạch tuộc Takoyaki (6 viên)", nameEn: "Takoyaki (6 pcs)", kcal: 320, tags: ['carb', 'fried_salty'] },
  { group: '일식', name: '일본식 카레라이스', nameVi: "Cơm cà ri Nhật", nameEn: "Japanese Curry Rice", kcal: 540, tags: ['carb'] },
  // 태국식
  { group: '태국식', name: '팟타이', nameVi: "Pad Thái", nameEn: "Pad Thai", kcal: 540, tags: ['carb', 'protein'] },
  { group: '태국식', name: '똠얌국수 · 똠얌꿍', nameVi: "Mì / Canh Tom Yum", nameEn: "Tom Yum Soup / Noodles", kcal: 390, tags: ['protein', 'fried_salty'] },
  { group: '태국식', name: '푸팟퐁커리', nameVi: "Cua cà ri Thái", nameEn: "Thai Crab Curry", kcal: 620, tags: ['protein', 'fried_salty'] },
  { group: '태국식', name: '그린커리', nameVi: "Cà ri xanh Thái", nameEn: "Thai Green Curry", kcal: 470, tags: ['protein'] },
  { group: '태국식', name: '카오팟 (태국 볶음밥)', nameVi: "Cơm chiên Thái (Khao Pad)", nameEn: "Thai Fried Rice", kcal: 520, tags: ['carb'] },
  { group: '태국식', name: '쏨땀 (파파야 샐러드)', nameVi: "Gỏi đu đủ Somtam", nameEn: "Green Papaya Salad (Somtam)", kcal: 150, tags: ['veg'] },
  { group: '태국식', name: '무핑 · 사테 꼬치 3개', nameVi: "Thịt xiên nướng (3 xiên)", nameEn: "Grilled Skewers (3 pcs)", kcal: 270, tags: ['protein'] },
  { group: '태국식', name: '망고 스티키 라이스', nameVi: "Xôi xoài", nameEn: "Mango Sticky Rice", kcal: 390, tags: ['carb', 'sweet', 'veg'] },
  // 치킨 · 버거 · 간식
  { group: '치킨·버거·간식', name: '치킨 (3~4조각)', nameVi: "Gà rán (3~4 miếng)", nameEn: "Fried Chicken (3-4 pcs)", kcal: 460, tags: ['protein', 'fried_salty'] },
  { group: '치킨·버거·간식', name: '구운 치킨 · 닭가슴살', nameVi: "Gà nướng · Ức gà", nameEn: "Grilled Chicken / Breast", kcal: 240, tags: ['protein'] },
  { group: '치킨·버거·간식', name: '햄버거 1개', nameVi: "Hamburger (1 cái)", nameEn: "Hamburger (1 pc)", kcal: 520, tags: ['carb', 'protein', 'fried_salty'] },
  { group: '치킨·버거·간식', name: '햄버거 세트', nameVi: "Combo Hamburger", nameEn: "Burger Combo Meal", kcal: 840, tags: ['carb', 'fried_salty'] },
  { group: '치킨·버거·간식', name: '옥수수 (삶은·구운 것 1개)', nameVi: "Bắp ngô luộc / nướng (1 trái)", nameEn: "Boiled / Grilled Corn (1 ear)", kcal: 165, tags: ['carb', 'veg'] },
  { group: '치킨·버거·간식', name: '버터구이 옥수수', nameVi: "Bắp nướng bơ", nameEn: "Butter Grilled Corn", kcal: 250, tags: ['carb', 'fried_salty'] },
  { group: '치킨·버거·간식', name: '피자 1조각', nameVi: "Pizza (1 miếng)", nameEn: "Pizza (1 slice)", kcal: 285, tags: ['carb', 'fried_salty'] },
  { group: '치킨·버거·간식', name: '흰우유 1컵', nameVi: "Sữa tươi (1 ly)", nameEn: "Milk (1 cup)", kcal: 135, tags: ['protein', 'calcium'] },
  { group: '치킨·버거·간식', name: '플레인 요거트', nameVi: "Sữa chua không đường", nameEn: "Plain Yogurt", kcal: 115, tags: ['protein', 'calcium'] },
  { group: '치킨·버거·간식', name: '치즈 2장', nameVi: "Phô mai (2 lát)", nameEn: "Cheese (2 slices)", kcal: 110, tags: ['protein', 'calcium'] },
  { group: '치킨·버거·간식', name: '삶은 계란 1개', nameVi: "Trứng luộc (1 quả)", nameEn: "Boiled Egg (1 pc)", kcal: 80, tags: ['protein'] },
  { group: '치킨·버거·간식', name: '찐 고구마 1개', nameVi: "Khoai lang hấp (1 củ)", nameEn: "Steamed Sweet Potato", kcal: 155, tags: ['carb', 'veg'] },
  { group: '치킨·버거·간식', name: '바나나 1개', nameVi: "Chuối (1 quả)", nameEn: "Banana (1 pc)", kcal: 95, tags: ['veg'] },
  { group: '치킨·버거·간식', name: '망고 · 사과 · 토마토', nameVi: "Xoài · Táo · Cà chua", nameEn: "Mango · Apple · Tomato", kcal: 85, tags: ['veg'] },
  { group: '치킨·버거·간식', name: '아이스크림 · 과자', nameVi: "Kem · Bánh snack", nameEn: "Ice Cream · Snacks", kcal: 220, tags: ['sweet', 'fried_salty'] },
];

export function inferFoodTags(foodName) {
  const raw = String(foodName || '').trim();
  const low = raw.toLowerCase();
  const exact = FOOD_CALORIE_PRESETS.find((f) =>
    f.name.toLowerCase() === low ||
    (f.nameVi && f.nameVi.toLowerCase() === low) ||
    (f.nameEn && f.nameEn.toLowerCase() === low)
  );
  if (exact && Array.isArray(exact.tags)) return [...exact.tags];
  const tags = new Set();
  if (/라면|라멘|면|국수|밥|떡|빵|옥수수|라이스페이퍼|반짱쫀|분보훼|파스타|우동|피자|버거|김밥|주먹밥|카레|팟타이|반쎄오|mì|bún|phở|cơm|bánh|xôi|bắp|ngô|khoai|noodle|rice|ramen|burger|pizza|corn/.test(low)) tags.add('carb');
  if (/치킨|햄버거|버거|튀김|라면|라멘|마라|짜장|짬뽕|떡볶이|분떰맘똠|라이스페이퍼|반짱쫀|돈까스|피자|타코야끼|반쎄오|삼겹살|탕수육|짜조|버터구이|rán|chiên|xào bơ|mì gói|bánh tráng trộn|bún đậu|hamburger|pizza|snack|fried|malatang/.test(low)) tags.add('fried_salty');
  if (/계란|달걀|두부|생선|연어|불고기|치킨|닭|고기|우유|치즈|요거트|분짜|분보훼|분떰맘똠|새우|사시미|초밥|규동|꼬치|만두|햄버거|thịt|gà|bò|heo|cá|tôm|trứng|đậu phụ|sữa|phô mai|sữa chua|egg|beef|pork|chicken|fish|tofu|milk|cheese/.test(low)) tags.add('protein');
  if (/우유|치즈|요거트|미역|두부|시금치|sữa|phô mai|sữa chua|rong biển|đậu phụ|rau bina|milk|cheese|yogurt|tofu|seaweed/.test(low)) tags.add('calcium');
  if (/나물|채소|샐러드|모닝글로리|쏨땀|토마토|사과|바나나|망고|과일|월남쌈|고이꾸온|옥수수|고구마|미역|시금치|잡곡|rau|gỏi|salad|cà chua|táo|chuối|xoài|trái cây|bắp|ngô|khoai|veg|fruit|apple|banana|mango/.test(low)) tags.add('veg');
  if (/과자|쿠키|아이스크림|초코|콜라|사이다|주스|케이크|사탕|탕수육|떡볶이|망고 스티키|kem|kẹo|bánh ngọt|nước ngọt|trà sữa|sô cô la|xôi xoài|ice cream|cake|candy|snack|sweet/.test(low)) tags.add('sweet');
  return Array.from(tags);
}

export function analyzeChildNutrition(profile, dayMeals, currentGoal = 0, lang = 'ko') {
  const age = Number(profile?.age) || 0;
  const heightCm = Number(profile?.heightCm) || 0;
  const weightKg = Number(profile?.weightKg) || 0;
  const hasProfile = age >= 1 && age <= 200 && heightCm >= 50 && heightCm <= 250 && weightKg >= 5 && weightKg <= 250;

  let bmi = 0;
  let statusTone = 'none';
  let statusLabel = trKo(lang, '신체 정보 미입력', 'Chưa nhập số đo', 'No profile yet');
  let recommendedKcal = 0;
  let proteinGoalG = 40;
  let profileSummary = trKo(
    lang,
   '나이(1~200세) · 키 · 몸무게를 입력하고 [기준 적용]을 누르면 연령에 맞는 하루 권장량과 맞춤 추천 음식을 계산해 드립니다.',
   'Nhập tuổi (1~200), chiều cao và cân nặng rồi nhấn [Áp dụng] để tính lượng calo & món ăn phù hợp.',
   'Enter age (1–200), height & weight and tap [Apply] to get personalized daily targets & food picks.'
  );

  if (hasProfile) {
    const hm = heightCm / 100;
    bmi = weightKg / (hm * hm);
    const isAdult = age >= 19;
    let lowBmi, highBmi, idealWeight, isOver, isLow, rawKcal;
    if (isAdult) {
      lowBmi = 18.5;
      highBmi = 24.9;
      idealWeight = (hm * hm) * 21.5;
      isOver = bmi > highBmi;
      isLow = bmi < lowBmi;
      const effW = isOver ? (weightKg * 0.4 + idealWeight * 0.6) : weightKg;
      const ageAdj = Math.min(age, 100);
      // Mifflin-St Jeor unisex average with light-moderate daily activity (x1.45)
      const bmr = 10 * effW + 6.25 * heightCm - 5 * ageAdj - 78;
      rawKcal = bmr * 1.45;
      if (isOver) rawKcal -= 250;
      else if (isLow) rawKcal += 200;
      recommendedKcal = Math.max(1200, Math.min(3200, Math.round(rawKcal / 50) * 50));
      proteinGoalG = Math.max(45, Math.round(idealWeight * 1.1));
    } else {
      lowBmi = age <= 6 ? 13.9 : age <= 9 ? 14.5 : age <= 12 ? 15.6 : age <= 15 ? 17.0 : 18.0;
      highBmi = age <= 6 ? 17.4 : age <= 9 ? 19.2 : age <= 12 ? 21.5 : age <= 15 ? 23.0 : 23.5;
      idealWeight = (hm * hm) * ((lowBmi + highBmi) / 2);
      isOver = bmi > highBmi;
      isLow = bmi < lowBmi;
      const effW = isOver ? (weightKg * 0.35 + idealWeight * 0.65) : weightKg;
      if (age <= 5) rawKcal = 22 * effW + 5.0 * heightCm + 140;
      else if (age <= 8) rawKcal = 19 * effW + 5.5 * heightCm + 210;
      else if (age <= 11) rawKcal = 16.5 * effW + 6.0 * heightCm + 260;
      else if (age <= 14) rawKcal = 14.5 * effW + 6.2 * heightCm + 320;
      else rawKcal = 13.5 * effW + 5.8 * heightCm + 300;
      if (isOver) rawKcal -= 100;
      recommendedKcal = Math.max(1000, Math.min(2400, Math.round(rawKcal / 50) * 50));
      if (isOver) recommendedKcal = Math.max(1100, recommendedKcal);
      proteinGoalG = Math.max(25, Math.round(idealWeight * 1.15));
    }

    const kcalStr = recommendedKcal.toLocaleString('ko-KR');
    const goalWordKo = isAdult ? '하루 권장' : '키 성장 권장';
    if (isOver) {
      statusTone = 'warn';
      statusLabel = trKo(lang, '체중 조절 필요', 'Cần điều chỉnh cân', 'Watch Weight');
      profileSummary = lang === 'vi'
        ? `${age} tuổi · ${heightCm}cm · ${weightKg}kg (BMI ${bmi.toFixed(1)}) — Khuyến nghị ${kcalStr} kcal · Đạm ${proteinGoalG}g (giảm đồ chiên/mì)`
        : lang === 'en'
          ? `${age} yrs · ${heightCm}cm · ${weightKg}kg (BMI ${bmi.toFixed(1)}) — Target ${kcalStr} kcal · Protein ${proteinGoalG}g (limit fried/noodles)`
          : `${age}세 · ${heightCm}cm · ${weightKg}kg (체질량 ${bmi.toFixed(1)}) — ${goalWordKo} ${kcalStr} kcal · 단백질 ${proteinGoalG}g (튀김·면 줄이기)`;
    } else if (isLow) {
      statusTone = 'low';
      statusLabel = trKo(lang, '저체중 · 보충 필요', 'Nhẹ cân · Cần bổ sung', 'Underweight');
      profileSummary = lang === 'vi'
        ? `${age} tuổi · ${heightCm}cm · ${weightKg}kg (BMI ${bmi.toFixed(1)}) — Khuyến nghị ${kcalStr} kcal · Đạm ${proteinGoalG}g (bổ sung đều dinh dưỡng)`
        : lang === 'en'
          ? `${age} yrs · ${heightCm}cm · ${weightKg}kg (BMI ${bmi.toFixed(1)}) — Target ${kcalStr} kcal · Protein ${proteinGoalG}g (add balanced nutrition)`
          : `${age}세 · ${heightCm}cm · ${weightKg}kg (체질량 ${bmi.toFixed(1)}) — ${goalWordKo} ${kcalStr} kcal · 단백질 ${proteinGoalG}g (영양 고르게 채우기)`;
    } else {
      statusTone = 'good';
      statusLabel = isAdult
        ? trKo(lang, '표준 체중', 'Cân nặng chuẩn', 'Healthy Weight')
        : trKo(lang, '표준 성장', 'Phát triển chuẩn', 'Healthy Growth');
      profileSummary = lang === 'vi'
        ? `${age} tuổi · ${heightCm}cm · ${weightKg}kg (BMI ${bmi.toFixed(1)}) — Khuyến nghị ${kcalStr} kcal · Đạm ${proteinGoalG}g`
        : lang === 'en'
          ? `${age} yrs · ${heightCm}cm · ${weightKg}kg (BMI ${bmi.toFixed(1)}) — Target ${kcalStr} kcal · Protein ${proteinGoalG}g`
          : `${age}세 · ${heightCm}cm · ${weightKg}kg (체질량 ${bmi.toFixed(1)}) — ${goalWordKo} ${kcalStr} kcal · 단백질 ${proteinGoalG}g`;
    }
  }

  const meals = Array.isArray(dayMeals) ? dayMeals : [];
  let totalKcal = 0;
  let proteinCnt = 0;
  let calciumCnt = 0;
  let vegCnt = 0;
  let carbCnt = 0;
  let friedSaltyCnt = 0;
  let sweetCnt = 0;
  for (const m of meals) {
    totalKcal += Number(m.kcal) || 0;
    const tags = Array.isArray(m.tags) && m.tags.length ? m.tags : inferFoodTags(m.foodName);
    if (tags.includes('protein')) proteinCnt += 1;
    if (tags.includes('calcium')) calciumCnt += 1;
    if (tags.includes('veg')) vegCnt += 1;
    if (tags.includes('carb')) carbCnt += 1;
    if (tags.includes('fried_salty')) friedSaltyCnt += 1;
    if (tags.includes('sweet')) sweetCnt += 1;
  }

  const goal = Math.max(500, Number(currentGoal) || recommendedKcal || 1800);
  const remainKcal = goal - totalKcal;
  const REASON_MAP = {
   '저열량 채소': ['Rau ít calo', 'Low-cal greens'],
   '가벼운 단백질': ['Đạm nhẹ nhàng', 'Light protein'],
   '가벼운 비타민': ['Vitamin nhẹ', 'Fresh vitamins'],
   '식이섬유 보충': ['Bổ sung chất xơ', 'Fiber boost'],
   '칼슘 보충': ['Bổ sung canxi', 'Calcium boost'],
   '칼슘 · 장 건강': ['Canxi · tiêu hóa', 'Calcium & gut'],
   '칼슘 · 국물': ['Canxi · món canh', 'Calcium soup'],
   '깔끔한 단백질': ['Đạm sạch ít béo', 'Lean protein'],
   '식물성 단백질': ['Đạm thực vật', 'Plant protein'],
   '성장 단백질': ['Đạm tăng trưởng', 'Growth protein'],
   '가벼운 단백질·채소': ['Đạm & rau tươi', 'Protein & greens'],
   '튀기지 않은 단백질': ['Đạm không chiên', 'Non-fried protein'],
   '채소 보충': ['Bổ sung rau xanh', 'Add greens'],
   '신선한 채소': ['Rau tươi mát', 'Fresh veggies'],
   '철분 · 채소': ['Sắt & rau xanh', 'Iron & greens'],
   '부담 적은 단백질': ['Đạm nhẹ bụng', 'Easy protein'],
   '채소 · 단백질 균형': ['Cân bằng rau & đạm', 'Balanced pick'],
   '고단백 반찬': ['Giàu đạm', 'High protein'],
   '뼈 · 키 성장': ['Xương & chiều cao', 'Bones & height'],
   '든든한 에너지': ['Năng lượng tốt', 'Steady energy'],
   '간편 과일 간식': ['Trái cây tiện lợi', 'Easy fruit snack'],
   '칼슘 · 채소': ['Canxi · rau xanh', 'Calcium & greens'],
   '단백질 · 칼슘': ['Đạm · canxi', 'Protein & calcium'],
  };
  const trReason = (r) => {
    if (lang === 'ko' || !REASON_MAP[r]) return r;
    return REASON_MAP[r][lang === 'vi' ? 0 : 1];
  };
  const pickPreset = (name, reason) => {
    const p = FOOD_CALORIE_PRESETS.find((f) => f.name === name);
    return p ? { group: p.group, name: p.name, displayName: foodDisplayName(p, lang), kcal: p.kcal, tags: p.tags, reason: trReason(reason) } : null;
  };

  let dailyAdvice = '';
  let adviceTone = 'mid';
  const recommendedFoods = [];
  const pushFood = (name, reason) => {
    if (recommendedFoods.length >= 5) return;
    if (recommendedFoods.some((x) => x.name === name)) return;
    const item = pickPreset(name, reason);
    if (item) recommendedFoods.push(item);
  };

  if (totalKcal > goal * 1.05 || (meals.length > 0 && remainKcal <= 50)) {
    adviceTone = 'over';
    const overDiff = Math.max(0, totalKcal - goal);
    const overStr = overDiff.toLocaleString('ko-KR');
    dailyAdvice = overDiff > 0
      ? trKo(
          lang,
          `오늘 권장량을 ${overStr} kcal 넘게 먹었습니다. 라면·튀김·야식·단 간식은 멈추고, 배가 많이 고프면 물이나 아래 저열량 채소·단백질로만 가볍게 조절하세요.`,
          `Hôm nay đã vượt mức ${overStr} kcal. Hãy tạm ngưng mì gói, đồ chiên & ăn vặt ngọt; nếu đói chỉ nên uống nước hoặc ăn nhẹ rau/trứng bên dưới.`,
          `Exceeded today's goal by ${overStr} kcal. Pause ramen, fried & sweet snacks; stick to water and light greens/egg below.`
        )
      : trKo(
          lang,
         '오늘 권장량을 거의 다 채웠습니다. 추가 간식이나 야식 대신 물과 가벼운 채소 위주로 마무리하세요.',
         'Hôm nay gần đủ mức calo rồi. Hãy hạn chế ăn thêm đồ ngọt hoặc ăn khuya, ưu tiên nước và rau nhẹ.',
         'Almost at today’s calorie target. Skip late snacks and finish with water and light veggies.'
        );
    pushFood('시금치 · 나물무침', '저열량 채소');
    pushFood('삶은 계란 1개', '가벼운 단백질');
    pushFood('망고 · 사과 · 토마토', '가벼운 비타민');
    pushFood('모닝글로리 볶음', '식이섬유 보충');
  } else if (friedSaltyCnt >= 1 || (carbCnt >= 2 && (proteinCnt === 0 || calciumCnt === 0 || vegCnt === 0))) {
    adviceTone = 'warn';
    const lacks = [];
    if (proteinCnt === 0) lacks.push(trKo(lang, '단백질', 'đạm', 'protein'));
    if (calciumCnt === 0) lacks.push(trKo(lang, '칼슘(뼈·키 성장)', 'canxi (xương & chiều cao)', 'calcium (bone/height)'));
    if (vegCnt === 0) lacks.push(trKo(lang, '채소·비타민', 'rau & vitamin', 'greens & vitamins'));
    const lackTxt = lacks.length ? lacks.join(' · ') : trKo(lang, '채소 · 칼슘', 'rau & canxi', 'greens & calcium');
    const remStr = Math.max(0, remainKcal).toLocaleString('ko-KR');
    dailyAdvice = lang === 'vi'
      ? `Hôm nay có món mì/chiên/đậm vị. Trong ${remStr} kcal còn lại, hãy ưu tiên bổ sung ${lackTxt} cho chiều cao.`
      : lang === 'en'
        ? `Today included noodles/fried items. Use the remaining ${remStr} kcal to fill in ${lackTxt}.`
        : `오늘은 면·튀김·양념 위주 식사가 있었습니다. 남은 ${remStr} kcal 안에서 키 성장에 부족한 ${lackTxt} 음식을 먼저 챙겨 주세요.`;
    if (calciumCnt === 0) {
      pushFood('흰우유 1컵', '칼슘 보충');
      pushFood('플레인 요거트', '칼슘 · 장 건강');
      pushFood('소고기 미역국', '칼슘 · 국물');
    }
    if (proteinCnt === 0) {
      pushFood('생선구이 1토막', '깔끔한 단백질');
      pushFood('된장찌개 · 두부', '식물성 단백질');
      pushFood('계란말이', '성장 단백질');
      pushFood('월남쌈 (고이꾸온 3개)', '가벼운 단백질·채소');
      pushFood('구운 치킨 · 닭가슴살', '튀기지 않은 단백질');
    }
    if (vegCnt === 0) {
      pushFood('모닝글로리 볶음', '채소 보충');
      pushFood('쏨땀 (파파야 샐러드)', '신선한 채소');
      pushFood('시금치 · 나물무침', '철분 · 채소');
    }
    pushFood('삶은 계란 1개', '부담 적은 단백질');
    pushFood('월남쌈 (고이꾸온 3개)', '채소 · 단백질 균형');
  } else if (statusTone === 'warn') {
    adviceTone = 'mid';
    const remStr = Math.max(0, remainKcal).toLocaleString('ko-KR');
    dailyAdvice = trKo(
      lang,
      `바른 성장을 위해 튀김·면 대신 단백질·칼슘·채소 위주로 남은 ${remStr} kcal를 채워 주세요.`,
      `Để tăng trưởng tốt, hãy dùng ${remStr} kcal còn lại cho đạm, canxi & rau xanh thay vì đồ chiên/mì.`,
      `For healthy growth, fill the remaining ${remStr} kcal with protein, calcium & greens instead of fried foods.`
    );
    pushFood('불고기 1인분', '성장 단백질');
    pushFood('된장찌개 · 두부', '단백질 · 칼슘');
    pushFood('생선구이 1토막', '고단백 반찬');
    pushFood('월남쌈 (고이꾸온 3개)', '채소 · 단백질 균형');
    pushFood('흰우유 1컵', '뼈 · 키 성장');
  } else {
    adviceTone = meals.length === 0 ? 'mid' : 'good';
    const remStr = Math.max(0, remainKcal).toLocaleString('ko-KR');
    dailyAdvice = meals.length === 0
      ? trKo(
          lang,
         '아직 오늘 식사 기록이 없습니다. 아래 성장 균형 음식으로 든든하게 시작해 보세요.',
         'Chưa có bữa ăn nào hôm nay. Chọn món cân bằng bên dưới để bắt đầu nhé.',
         'No meals logged yet today. Start with one of the balanced growth picks below.'
        )
      : trKo(
          lang,
          `지금까지 균형 있게 잘 먹고 있습니다. 남은 ${remStr} kcal는 아래 부족한 영양소 위주로 채워 보세요.`,
          `Hôm nay đang ăn khá cân bằng! Dùng ${remStr} kcal còn lại bổ sung các nhóm còn thiếu bên dưới nhé.`,
          `Great balance so far! Use the remaining ${remStr} kcal for the picks below.`
        );
    if (calciumCnt === 0) pushFood('흰우유 1컵', '칼슘 보충');
    if (proteinCnt === 0) pushFood('불고기 1인분', '성장 단백질');
    if (vegCnt === 0) pushFood('소고기 미역국', '칼슘 · 채소');
    pushFood('잡곡밥 한 공기', '든든한 에너지');
    pushFood('바나나 1개', '간편 과일 간식');
  }

  return {
    hasProfile,
    bmi,
    statusTone,
    statusLabel,
    recommendedKcal,
    proteinGoalG,
    profileSummary,
    totalKcal,
    goal,
    remainKcal,
    proteinCnt,
    calciumCnt,
    vegCnt,
    carbCnt,
    friedSaltyCnt,
    sweetCnt,
    adviceTone,
    dailyAdvice,
    recommendedFoods,
  };
}

export function convertToKrw(amount, currency, fxToday = null) {
  const v = Number(amount) || 0;
  if (!v) return 0;
  const usdKrw = Number(fxToday?.usdKrw) || 1334;
  const thbKrw = Number(fxToday?.thbKrw) || 39.3;
  const vnd100Krw = Number(fxToday?.vnd100Krw) || 5.14;
  if (currency === 'USD') return v * usdKrw;
  if (currency === 'THB') return v * thbKrw;
  if (currency === 'VND') return (v / 100) * vnd100Krw;
  return v;
}

// ==================== V23: FX INVESTMENT BRIEFING (#98) ====================
export function buildFxInvestmentBriefing(fxData, prefs = {}, lang = 'ko') {
  if (!fxData || !fxData.today || !Number(fxData.today.usdKrw)) {
    return {
      signal: 'pending',
      badge: lang === 'en' ? 'FX loading' : lang === 'vi' ? 'Đang tải tỷ giá' : '환율 확인 중',
      sentence: '',
      detail: '',
    };
  }
  const usdKrw = Number(fxData.today.usdKrw);
  const usdVnd = Number(fxData.today.usdVnd) || 0;
  const vnd100Krw = Number(fxData.today.vnd100Krw) || 0;
  const stats = fxData.stats30 || {};
  const avgKrw = Number(stats.avgUsdKrw) || usdKrw;
  const hiKrw = Number(stats.highUsdKrw) || usdKrw;
  const loKrw = Number(stats.lowUsdKrw) || usdKrw;
  const avgVnd = Number(stats.avgUsdVnd) || usdVnd;

  const diffKrwPct = avgKrw > 0 ? (usdKrw - avgKrw) / avgKrw : 0;
  const posKrw = hiKrw > loKrw ? (usdKrw - loKrw) / (hiKrw - loKrw) : 0.5;
  const diffVndPct = avgVnd > 0 ? (usdVnd - avgVnd) / avgVnd : 0;

  const buyTarget = Number(prefs?.fxBuyKrw) || 0;
  const sellTarget = Number(prefs?.fxSellKrw) || 0;

  const fmtK = (n) => Math.round(n).toLocaleString('ko-KR');
  const krwStr = fmtK(usdKrw);
  const vndStr = fmtK(usdVnd);
  const avgKrwStr = fmtK(avgKrw);
  const hiKrwStr = fmtK(hiKrw);
  const loKrwStr = fmtK(loKrw);

  let signal = 'hold_dca';
  let badge = lang === 'en' ? 'Split Buy USD' : lang === 'vi' ? 'Mua dần USD' : '분할 매수 · 관망';
  let sentence = '';

  if (buyTarget > 0 && usdKrw <= buyTarget) {
    signal = 'buy_usd';
    badge = lang === 'en' ? 'Buy USD (Target)' : lang === 'vi' ? 'Nên mua USD' : '달러 매입 적기';
    sentence = lang === 'en'
      ? `KRW rate hit your target (${krwStr} KRW/USD). Good time to buy USD with KRW.`
      : lang === 'vi'
        ? `Tỷ giá KRW đạt mục tiêu (${krwStr} KRW/USD). Nên mua USD bằng KRW hôm nay.`
        : `오늘 원화 환율이 목표가 이하로 좋아(1달러 ${krwStr}원) 원화로 달러를 매입할 때입니다.`;
  } else if (sellTarget > 0 && usdKrw >= sellTarget) {
    signal = 'sell_usd';
    badge = lang === 'en' ? 'Sell USD (Target)' : lang === 'vi' ? 'Chốt lời USD' : '달러 매도 · 환전';
    sentence = lang === 'en'
      ? `USD reached your sell target (${krwStr} KRW/USD). Consider selling some USD for KRW or VND.`
      : lang === 'vi'
        ? `USD đạt mục tiêu bán (${krwStr} KRW/USD). Có thể bán bớt USD để giữ KRW hoặc VND.`
        : `오늘 달러 환율이 목표가 이상(${krwStr}원)으로 올라, 달러를 일부 팔아 원화·베트남동을 확보할 때입니다.`;
  } else if (diffKrwPct <= -0.003 || posKrw <= 0.35) {
    signal = 'buy_usd';
    badge = lang === 'en' ? 'Good to Buy USD' : lang === 'vi' ? 'Giá tốt mua USD' : '달러 매입 유리';
    sentence = lang === 'en'
      ? `KRW is favorable today (${krwStr} KRW/USD vs 30d avg ${avgKrwStr}). Good time to accumulate USD.`
      : lang === 'vi'
        ? `Tỷ giá KRW hôm nay khá tốt (${krwStr} KRW/USD, TB 30 ngày ${avgKrwStr}). Nên mua tích lũy USD.`
        : `오늘 원화 환율이 최근 평균보다 좋아(1달러 ${krwStr}원) 원화로 달러를 매입해 모을 때입니다.`;
  } else if (diffKrwPct >= 0.005 || posKrw >= 0.72) {
    signal = 'sell_usd_krw';
    badge = lang === 'en' ? 'Sell USD → KRW' : lang === 'vi' ? 'Bán USD giữ KRW' : '달러 → 원화 유리';
    sentence = lang === 'en'
      ? `USD/KRW is near its 30-day high (${krwStr} KRW/USD). Consider selling some USD to secure KRW.`
      : lang === 'vi'
        ? `USD/KRW gần đỉnh 30 ngày (${krwStr} KRW/USD). Cân nhắc bán bớt USD lấy KRW.`
        : `오늘 달러 환율이 최근 한 달 고점 부근(1달러 ${krwStr}원)이라, 달러를 일부 팔아 원화를 확보하기 좋은 때입니다.`;
  } else if (diffVndPct >= 0.004) {
    signal = 'sell_usd_vnd';
    badge = lang === 'en' ? 'Sell USD → VND' : lang === 'vi' ? 'Bán USD giữ VND' : '달러 → 동 유리';
    sentence = lang === 'en'
      ? `USD/VND is elevated (${vndStr} VND/USD · ${krwStr} KRW). Favorable to sell USD to secure VND.`
      : lang === 'vi'
        ? `USD/VND đang cao (${vndStr} VND/USD). Có lợi khi bán USD để giữ VND.`
        : `오늘 달러 대비 베트남동 환율이 높아(1달러 ${vndStr}동 · ${krwStr}원), 달러를 팔아 베트남동을 확보하기 유리합니다.`;
  } else if (diffVndPct <= -0.002) {
    signal = 'buy_usd_vnd';
    badge = lang === 'en' ? 'VND → USD Good' : lang === 'vi' ? 'Dùng VND mua USD' : '여유 동 · 원 → 달러';
    sentence = lang === 'en'
      ? `USD/VND is low today (${krwStr} KRW · ${vndStr} VND). Good time to buy USD in tranches with spare VND or KRW.`
      : lang === 'vi'
        ? `Hôm nay 1 USD = ${krwStr} KRW · ${vndStr} VND (VND mạnh). Có thể dùng VND/KRW mua dần USD.`
        : `오늘 1달러 ${krwStr}원 · ${vndStr}동(베트남동 강세)으로, 여유 베트남동·원화로 달러를 분할 매입하기 좋은 때입니다.`;
  } else {
    signal = 'hold_dca';
    badge = lang === 'en' ? 'Split Buy USD' : lang === 'vi' ? 'Trung bình 30 ngày' : '평균 환율 · 분할매수';
    sentence = lang === 'en'
      ? `Today is near the 30-day average (${krwStr} KRW · ${vndStr} VND per USD). Good for small gradual USD purchases.`
      : lang === 'vi'
        ? `Hôm nay gần mức TB 30 ngày (1 USD = ${krwStr} KRW · ${vndStr} VND). Phù hợp mua dần USD.`
        : `오늘 환율은 1달러 ${krwStr}원 · ${vndStr}동(100동 ${vnd100Krw.toFixed(2)}원)으로 최근 평균 수준이니, 달러를 조금씩 분할 매수하며 지켜보기 좋습니다.`;
  }

  const detail = lang === 'en'
    ? `30d USD/KRW: avg ${avgKrwStr} (low ${loKrwStr} ~ high ${hiKrwStr})`
    : lang === 'vi'
      ? `30 ngày USD/KRW: TB ${avgKrwStr} (${loKrwStr} ~ ${hiKrwStr})`
      : `최근 30일 달러 범위: 최저 ${loKrwStr}원 · 평균 ${avgKrwStr}원 · 최고 ${hiKrwStr}원`;

  return { signal, badge, sentence, detail, usdKrw, usdVnd, vnd100Krw, avgKrw, hiKrw, loKrw };
}

// ==================== V20: TODAY BRIEFING BUILDER (#77 #78 #98) ====================
export function buildTodayBriefing(appData, lang = 'ko', todayStr = '') {
  const pad = (n) => String(n).padStart(2, '0');
  const now = new Date();
  const today = todayStr || `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  const schedules = (appData?.schedules || []).filter((s) => s && !s.deleted);
  const todaySchedules = schedules
    .filter((s) => s.date === today)
    .sort((a, b) => (a.startTime || '99:99').localeCompare(b.startTime || '99:99'));
  const openScheduleTasks = schedules
    .filter((s) => s.kind !== 'off' && !s.done && s.date <= today)
    .sort((a, b) => (`${a.date} ${a.startTime || '99:99'}`).localeCompare(`${b.date} ${b.startTime || '99:99'}`));
  const doneSchedulesToday = schedules
    .filter((s) => s.kind !== 'off' && s.done && s.date === today);
  const linkedSchIds = new Set(schedules.map((s) => s.id));

  const limitDt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7);
  const limitStr = `${limitDt.getFullYear()}-${pad(limitDt.getMonth() + 1)}-${pad(limitDt.getDate())}`;
  const upcomingSchedules = schedules
    .filter((s) => s.date > today && s.date <= limitStr)
    .sort((a, b) => (`${a.date} ${a.startTime || '99:99'}`).localeCompare(`${b.date} ${b.startTime || '99:99'}`));

  const manualTodos = (appData?.todos || []).filter((t) => t && !t.deleted && (!t.scheduleId || !linkedSchIds.has(t.scheduleId)));
  const openManualTodos = manualTodos.filter((t) => !t.done && (!t.dueDate || t.dueDate <= today));
  const noteTodos = collectNoteCheckTodos(appData?.notes || []);
  const openNoteTodos = noteTodos.filter((t) => !t.done);
  const totalOpenTodos = openScheduleTasks.length + openManualTodos.length + openNoteTodos.length;

  const doneManual = manualTodos.filter((t) => t.done && (!t.dueDate || t.dueDate === today));
  const doneNote = noteTodos.filter((t) => t.done);
  const doneItems = [
    ...doneSchedulesToday.slice(0, 2).map((ev) => ({ type: 'schedule', kind: ev.kind || 'event', checkable: true, done: true, icon: '', title: ev.title || '', meta: '', raw: ev })),
    ...doneManual.slice(0, 2).map((t) => ({ type: 'manual-todo', done: true, text: t.text, sourceLabel: '', raw: t })),
    ...doneNote.slice(0, 2).map((t) => ({ type: 'note-todo', done: true, text: t.text, sourceLabel: t.noteTitle || '', raw: t })),
  ].slice(0, 3);

  const items = [];
  for (const ev of openScheduleTasks) {
    const timeLabel = ev.date < today
      ? ev.date.slice(5).replace('-', '/')
      : ev.startTime
        ? (ev.endTime ? `${ev.startTime}~${ev.endTime}` : ev.startTime)
        : (ev.kind === 'sby' ? 'SBY' : (lang === 'en' ? 'Task' : lang === 'vi' ? 'Lịch' : '일정'));
    const icon = '';
    const meta = [ev.tzNote, ev.memo].filter((v) => v && String(v).trim()).join(' · ');
    items.push({ type: 'schedule', kind: ev.kind || 'event', checkable: true, done: false, timeLabel, icon, title: ev.title || '', meta, raw: ev });
  }
  for (const ev of todaySchedules.filter((s) => s.kind === 'off')) {
    items.push({ type: 'schedule', kind: 'off', checkable: false, done: false, timeLabel: 'OFF', icon: '', title: ev.title || 'OFF 휴무', meta: '', raw: ev });
  }
  const todoTag = lang === 'en' ? 'To-Do' : lang === 'vi' ? 'Việc' : '할 일';
  for (const t of openManualTodos) {
    items.push({ type: 'manual-todo', timeLabel: todoTag, done: false, text: t.text || '', sourceLabel: '', raw: t });
  }
  for (const t of openNoteTodos) {
    items.push({ type: 'note-todo', timeLabel: todoTag, done: false, text: t.text || '', sourceLabel: t.noteTitle || '', raw: t });
  }
  const doneTag = lang === 'en' ? 'Done' : lang === 'vi' ? 'Xong' : '완료';
  for (const d of doneItems) {
    items.push({ ...d, timeLabel: doneTag });
  }

  // #127 #128: Separate Mom's crew duties (flight / sby / off) from general schedules & todos into crisp paragraphs
  const isMomDuty = (s) => s && (s.kind === 'flight' || s.kind === 'sby' || s.kind === 'off');
  const todayMomDuties = todaySchedules.filter(isMomDuty);
  const upcomingMomDuties = upcomingSchedules.filter(isMomDuty);
  const openGeneralSchedules = openScheduleTasks.filter((s) => !isMomDuty(s));

  const generalTaskLines = [
    ...openGeneralSchedules.map((s) => {
      const t = s.startTime ? `${s.startTime}${s.endTime ? '~' + s.endTime : ''} ` : '';
      return `${t}${s.title || ''}`.trim();
    }),
    ...openManualTodos.map((t) => (t.text || '').trim()),
    ...openNoteTodos.map((t) => (t.text || '').trim()),
  ].filter(Boolean);
  const generalTaskCount = generalTaskLines.length;
  const todoBullets = generalTaskLines.slice(0, 3).map((s) => (s.length > 34 ? `${s.slice(0, 34)}…` : s));

  let momParagraph = '';
  let todoHeader = '';
  let todoMoreText = '';
  let subHintText = '';

  if (lang === 'en') {
    if (todayMomDuties.length > 0) {
      if (todayMomDuties.length === 1 && todayMomDuties[0].kind === 'off') {
        momParagraph = ' Mom’s schedule today is OFF. Enjoy time together around Mom’s schedule.';
      } else {
        const descs = todayMomDuties.map((d) => {
          if (d.kind === 'off') return 'OFF';
          const tm = d.startTime ? ` (${d.startTime}${d.endTime ? '~' + d.endTime : ''})` : '';
          if (d.kind === 'sby') return `${d.origin ? d.origin + ' ' : ''}Standby duty${tm}`;
          return `${d.title || d.flightNo || 'Flight'}${tm} flight duty`;
        });
        const icon = '';
        momParagraph = `Mom’s schedule today is ${descs.join(', ')}. Plan your day around Mom’s schedule.`;
      }
    } else if (upcomingMomDuties.length > 0) {
      const u = upcomingMomDuties[0];
      momParagraph = ` No flight or crew duty registered for Mom today. (Next: ${u.date.slice(5)} ${u.title}${u.startTime ? ' ' + u.startTime : ''})`;
    } else {
      momParagraph = ' No flight or crew duty registered for Mom today.';
    }
    todoHeader = generalTaskCount > 0 ? ` Tasks to check today (${generalTaskCount}):` : ' All tasks for today are clear.';
    todoMoreText = generalTaskCount > 3 ? `+ ${generalTaskCount - 3} more` : '';
    if (todaySchedules.length === 0 && upcomingSchedules.length > 0 && !upcomingMomDuties.length) {
      const u = upcomingSchedules[0];
      subHintText = `Next up: ${u.date.slice(5)} ${u.title}${u.startTime ? ' · ' + u.startTime : ''}`;
    } else {
      subHintText = 'Tap Listen to hear your briefing, or use the quick buttons below.';
    }
  } else if (lang === 'vi') {
    if (todayMomDuties.length > 0) {
      if (todayMomDuties.length === 1 && todayMomDuties[0].kind === 'off') {
        momParagraph = ' Lịch của mẹ hôm nay là nghỉ OFF. Hãy sắp xếp thời gian bên mẹ nhé.';
      } else {
        const descs = todayMomDuties.map((d) => {
          if (d.kind === 'off') return 'nghỉ OFF';
          const tm = d.startTime ? ` (${d.startTime}${d.endTime ? '~' + d.endTime : ''})` : '';
          if (d.kind === 'sby') return `trực Standby${d.origin ? ' ' + d.origin : ''}${tm}`;
          return `chuyến bay ${d.title || d.flightNo || ''}${tm}`;
        });
        const icon = '';
        momParagraph = `Lịch của mẹ hôm nay là ${descs.join(', ')}. Hãy sắp xếp theo lịch của mẹ nhé.`;
      }
    } else if (upcomingMomDuties.length > 0) {
      const u = upcomingMomDuties[0];
      momParagraph = ` Hôm nay mẹ chưa có lịch bay hay ca trực nào. (Lịch tiếp theo: ${u.date.slice(5)} ${u.title}${u.startTime ? ' ' + u.startTime : ''})`;
    } else {
      momParagraph = ' Hôm nay mẹ chưa có lịch bay hay ca trực nào.';
    }
    todoHeader = generalTaskCount > 0 ? ` Việc cần làm hôm nay (${generalTaskCount}):` : ' Hôm nay không còn việc tồn đọng.';
    todoMoreText = generalTaskCount > 3 ? `và ${generalTaskCount - 3} mục khác` : '';
    if (todaySchedules.length === 0 && upcomingSchedules.length > 0 && !upcomingMomDuties.length) {
      const u = upcomingSchedules[0];
      subHintText = `Lịch sắp tới: ${u.date.slice(5)} ${u.title}${u.startTime ? ' · ' + u.startTime : ''}`;
    } else {
      subHintText = 'Nhấn Nghe tóm tắt hoặc dùng các nút bên dưới để ghi nhanh.';
    }
  } else {
    if (todayMomDuties.length > 0) {
      if (todayMomDuties.length === 1 && todayMomDuties[0].kind === 'off') {
        momParagraph = ' 오늘 엄마의 일정은 OFF(휴무)입니다. 엄마 일정에 맞춰 함께할 시간을 챙기세요.';
      } else {
        const descs = todayMomDuties.map((d) => {
          if (d.kind === 'off') return 'OFF(휴무)';
          const tm = d.startTime ? ` (${d.startTime}${d.endTime ? '~' + d.endTime : ''})` : '';
          if (d.kind === 'sby') return `${d.origin ? d.origin + ' ' : ''}스탠바이 대기 근무${tm}`;
          return `${d.title || d.flightNo || '비행'}${tm} 비행 근무`;
        });
        const icon = '';
        momParagraph = `오늘 엄마의 일정은 ${descs.join(', ')}입니다. 엄마 일정에 맞춰 움직이세요.`;
      }
    } else if (upcomingMomDuties.length > 0) {
      const u = upcomingMomDuties[0];
      momParagraph = ` 오늘 등록된 엄마의 비행·근무 일정은 없습니다. (다음 엄마 일정: ${u.date.slice(5).replace('-', '/')} ${u.title}${u.startTime ? ' ' + u.startTime : ''})`;
    } else {
      momParagraph = ' 오늘 등록된 엄마의 비행·근무 일정은 없습니다.';
    }
    todoHeader = generalTaskCount > 0 ? ` 해야 할 일은 ${generalTaskCount}건입니다.` : ' 오늘 남은 일정·할 일은 없습니다.';
    todoMoreText = generalTaskCount > 3 ? `외 ${generalTaskCount - 3}건 더 있습니다.` : '';
    if (todaySchedules.length === 0 && upcomingSchedules.length > 0 && !upcomingMomDuties.length) {
      const u = upcomingSchedules[0];
      subHintText = `다가오는 일정: ${u.date.slice(5).replace('-', '/')} · ${u.title}${u.startTime ? ' ' + u.startTime : ''}`;
    } else {
      subHintText = '브리핑 듣기를 누르거나, 아래 일정·메모·영상·음성 버튼으로 바로 기록하세요.';
    }
  }

  const summaryText = [momParagraph, todoHeader, ...todoBullets.map((b) => `• ${b}`), todoMoreText].filter(Boolean).join('\n');
  const fxBrief = buildFxInvestmentBriefing(appData?.fxCache, appData?.prefs, lang);
  const fxAdviceText = fxBrief.sentence || '';
  const stripLeadIcon = (s) => String(s || '').replace(/^[]\s*/u, '').trim();
  const ttsParts = [
    stripLeadIcon(momParagraph),
    stripLeadIcon(todoHeader),
    ...todoBullets,
    todoMoreText,
    fxAdviceText,
  ].filter(Boolean);

  return {
    today,
    todaySchedules,
    upcomingSchedules,
    openManualTodos,
    openNoteTodos,
    doneItems,
    totalOpenTodos,
    items,
    momParagraph,
    todoHeader,
    todoBullets,
    todoMoreText,
    summaryText,
    fxBrief,
    fxAdviceText,
    subHintText,
    ttsText: ttsParts.join(' ').trim(),
  };
}
