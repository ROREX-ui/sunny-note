/* SUNNY NOTE v35.2.0 — Korean (Hangul) & Chinese (Hanzi) Calligraphy Tracing Studio */

const TRACE_BASICS_KO = [
  { id: 'ko_b01', chars: 'ㄱ', pron: '기역 [g/k]', mean: '기본 자음 1', tip: '1획: 왼쪽→오른쪽으로 그은 뒤 꺾어 위→아래로 내립니다.' },
  { id: 'ko_b02', chars: 'ㄴ', pron: '니은 [n]', mean: '기본 자음 2', tip: '1획: 위→아래로 내린 뒤 꺾어 왼쪽→오른쪽으로 긋습니다.' },
  { id: 'ko_b03', chars: 'ㄷ', pron: '디귿 [d/t]', mean: '기본 자음 3', tip: '2획: ① 윗 가로획 ② 세로로 내려 오른쪽 가로획으로 연결합니다.' },
  { id: 'ko_b04', chars: 'ㄹ', pron: '리을 [r/l]', mean: '기본 자음 4', tip: '3획: ① ㄱ 모양 ② 가운데 가로획 ③ ㄴ 모양으로 마무리합니다.' },
  { id: 'ko_b05', chars: 'ㅁ', pron: '미음 [m]', mean: '기본 자음 5', tip: '3획: ① 왼쪽 세로획 ② 윗 가로획+오른쪽 세로획 ③ 아래 가로획.' },
  { id: 'ko_b06', chars: 'ㅂ', pron: '비읍 [b/p]', mean: '기본 자음 6', tip: '4획: ① 왼쪽 세로 ② 오른쪽 세로 ③ 가운데 가로 ④ 아래 가로.' },
  { id: 'ko_b07', chars: 'ㅅ', pron: '시옷 [s]', mean: '기본 자음 7', tip: '2획: ① 왼쪽 비스듬한 획 ② 오른쪽 비스듬한 획을 내려 긋습니다.' },
  { id: 'ko_b08', chars: 'ㅇ', pron: '이응 [ng/무음]', mean: '기본 자음 8', tip: '1획: 위쪽에서 반시계 방향으로 둥글게 한 번에 닫습니다.' },
  { id: 'ko_b09', chars: 'ㅈ', pron: '지읒 [j]', mean: '기본 자음 9', tip: '2획: ① 윗 가로획에서 왼쪽으로 내려 긋기 ② 오른쪽으로 내려 긋기.' },
  { id: 'ko_b10', chars: 'ㅊ', pron: '치읓 [ch]', mean: '기본 자음 10', tip: '3획: ① 맨 위 짧은 점·가로획 ② ㅈ 모양으로 마무리합니다.' },
  { id: 'ko_b11', chars: 'ㅋ', pron: '키읔 [k]', mean: '기본 자음 11', tip: '2획: ① ㄱ 모양 ② 가운데 가로획을 왼쪽→오른쪽으로 긋습니다.' },
  { id: 'ko_b12', chars: 'ㅌ', pron: '티읕 [t]', mean: '기본 자음 12', tip: '3획: ① 윗 가로획 ② 가운데 가로획 ③ 세로획+아래 가로획.' },
  { id: 'ko_b13', chars: 'ㅍ', pron: '피읖 [p]', mean: '기본 자음 13', tip: '4획: ① 윗 가로 ② 왼쪽 세로 ③ 오른쪽 세로 ④ 아래 가로.' },
  { id: 'ko_b14', chars: 'ㅎ', pron: '히읗 [h]', mean: '기본 자음 14', tip: '3획: ① 맨 위 짧은 획 ② 긴 가로획 ③ 아래 동그라미.' },
  { id: 'ko_b15', chars: 'ㅏ', pron: '아 [a]', mean: '기본 모음 1', tip: '2획: ① 긴 세로획 ② 가운데 오른쪽 짧은 가로획.' },
  { id: 'ko_b16', chars: 'ㅑ', pron: '야 [ya]', mean: '기본 모음 2', tip: '3획: ① 긴 세로획 ② 위쪽 짧은 가로획 ③ 아래쪽 짧은 가로획.' },
  { id: 'ko_b17', chars: 'ㅓ', pron: '어 [eo]', mean: '기본 모음 3', tip: '2획: ① 가운데 왼쪽 짧은 가로획 ② 긴 세로획.' },
  { id: 'ko_b18', chars: 'ㅕ', pron: '여 [yeo]', mean: '기본 모음 4', tip: '3획: ① 위쪽 짧은 가로획 ② 아래쪽 짧은 가로획 ③ 긴 세로획.' },
  { id: 'ko_b19', chars: 'ㅗ', pron: '오 [o]', mean: '기본 모음 5', tip: '2획: ① 가운데 위→아래 짧은 세로획 ② 아래 긴 가로획.' },
  { id: 'ko_b20', chars: 'ㅛ', pron: '요 [yo]', mean: '기본 모음 6', tip: '3획: ① 왼쪽 짧은 세로 ② 오른쪽 짧은 세로 ③ 아래 긴 가로획.' },
  { id: 'ko_b21', chars: 'ㅜ', pron: '우 [u]', mean: '기본 모음 7', tip: '2획: ① 위 긴 가로획 ② 가운데 아래 짧은 세로획.' },
  { id: 'ko_b22', chars: 'ㅠ', pron: '유 [yu]', mean: '기본 모음 8', tip: '3획: ① 위 긴 가로획 ② 왼쪽 짧은 세로 ③ 오른쪽 짧은 세로.' },
  { id: 'ko_b23', chars: 'ㅡ', pron: '으 [eu]', mean: '기본 모음 9', tip: '1획: 왼쪽→오른쪽으로 수평선을 반듯하게 긋습니다.' },
  { id: 'ko_b24', chars: 'ㅣ', pron: '이 [i]', mean: '기본 모음 10', tip: '1획: 위→아래로 수직선을 반듯하게 내립니다.' },
  { id: 'ko_b25', chars: '가', pron: 'ga', mean: '기본 음절 ㄱ+ㅏ', tip: '왼쪽 칸에 ㄱ을 쓰고 오른쪽 칸에 ㅏ를 균형 있게 붙입니다.' },
  { id: 'ko_b26', chars: '나', pron: 'na', mean: '기본 음절 ㄴ+ㅏ', tip: 'ㄴ을 왼쪽에 작게 두고 ㅏ를 오른쪽 중심선 가까이 배치합니다.' },
  { id: 'ko_b27', chars: '다', pron: 'da', mean: '기본 음절 ㄷ+ㅏ', tip: 'ㄷ의 아랫획과 ㅏ의 짧은 획 높이를 비슷하게 맞춥니다.' },
  { id: 'ko_b28', chars: '라', pron: 'ra/la', mean: '기본 음절 ㄹ+ㅏ', tip: 'ㄹ을 3획 순서대로 꺾고 ㅏ의 긴 세로획을 반듯하게 내립니다.' },
  { id: 'ko_b29', chars: '마', pron: 'ma', mean: '기본 음절 ㅁ+ㅏ', tip: 'ㅁ의 네모 균형을 잡은 뒤 오른쪽에 ㅏ를 붙입니다.' },
  { id: 'ko_b30', chars: '바', pron: 'ba', mean: '기본 음절 ㅂ+ㅏ', tip: 'ㅂ의 세로 두 줄을 나란히 세우고 ㅏ를 옆에 씁니다.' },
  { id: 'ko_b31', chars: '사', pron: 'sa', mean: '기본 음절 ㅅ+ㅏ', tip: 'ㅅ의 두 획이 왼쪽 칸에 고르게 퍼지도록 씁니다.' },
  { id: 'ko_b32', chars: '아', pron: 'a', mean: '기본 음절 ㅇ+ㅏ', tip: 'ㅇ은 왼쪽 중앙, ㅏ의 짧은 획은 ㅇ의 중심 높이에 맞춥니다.' },
  { id: 'ko_b33', chars: '자', pron: 'ja', mean: '기본 음절 ㅈ+ㅏ', tip: 'ㅈ의 윗획을 수평으로 그은 뒤 아래 두 획을 뻗어 줍니다.' },
  { id: 'ko_b34', chars: '차', pron: 'cha', mean: '기본 음절 ㅊ+ㅏ', tip: 'ㅊ의 꼭지점을 짧게 먼저 쓰고 ㅈ+ㅏ 순서로 마무리합니다.' },
  { id: 'ko_b35', chars: '카', pron: 'ka', mean: '기본 음절 ㅋ+ㅏ', tip: 'ㄱ을 쓴 뒤 가운데 가로획을 추가하고 오른쪽에 ㅏ를 씁니다.' },
  { id: 'ko_b36', chars: '타', pron: 'ta', mean: '기본 음절 ㅌ+ㅏ', tip: '가로획 세 개 간격을 일정하게 유지한 뒤 ㅏ를 붙입니다.' },
  { id: 'ko_b37', chars: '파', pron: 'pa', mean: '기본 음절 ㅍ+ㅏ', tip: '위·아래 가로획 사이에 세로 두 획을 나란히 내립니다.' },
  { id: 'ko_b38', chars: '하', pron: 'ha', mean: '기본 음절 ㅎ+ㅏ', tip: 'ㅎ의 꼭지-가로선-ㅇ을 위에서 아래로 쌓은 뒤 ㅏ를 씁니다.' },
  { id: 'ko_b39', chars: '한', pron: 'han', mean: '받침 음절 · 크다/하나', tip: '위쪽 ㅎ+ㅏ를 간결하게 쓰고 아랫칸에 받침 ㄴ을 받칩니다.' },
  { id: 'ko_b40', chars: '글', pron: 'geul', mean: '받침 음절 · 문자/글', tip: 'ㄱ+ㅡ를 위쪽에 얹고 아랫칸 중앙에 ㄹ 받침을 넣습니다.' },
  { id: 'ko_b41', chars: '꽃', pron: 'kkot', mean: '쌍자음+받침 · 꽃', tip: 'ㄲ을 좁게 나란히 쓰고 ㅗ 아래에 ㅊ 받침을 얹습니다.' },
  { id: 'ko_b42', chars: '삶', pron: 'sam', mean: '겹받침 · 삶/인생', tip: 'ㅅ+ㅏ 아래 왼쪽에 ㄹ, 오른쪽에 ㅁ을 균형 있게 채웁니다.' },
  { id: 'ko_b43', chars: '빛', pron: 'bit', mean: '받침 음절 · 빛', tip: 'ㅂ+ㅣ 아래에 ㅊ 받침을 넉넉한 여백과 함께 받칩니다.' },
  { id: 'ko_b44', chars: '꿈', pron: 'kkum', mean: '쌍자음+받침 · 꿈', tip: 'ㄲ+ㅜ를 위·가운데에 쓰고 아래에 ㅁ 받침을 닫습니다.' },
];

const TRACE_BASICS_ZH = [
  { id: 'zh_b01', chars: '一', pron: 'yī', mean: '하나 (1)', tip: '총 1획: 왼쪽→오른쪽 가로획(横)을 약간 오른쪽 위로 기울여 힘차게 긋습니다.' },
  { id: 'zh_b02', chars: '二', pron: 'èr', mean: '둘 (2)', tip: '총 2획: ① 짧은 윗 가로획 ② 더 긴 아랫 가로획.' },
  { id: 'zh_b03', chars: '三', pron: 'sān', mean: '셋 (3)', tip: '총 3획: ① 위 가로 ② 가운데 가장 짧은 가로 ③ 아래 가장 긴 가로.' },
  { id: 'zh_b04', chars: '十', pron: 'shí', mean: '열 (10)', tip: '총 2획: ① 가로획(横) 먼저 ② 정중앙 세로획(竖)을 위→아래로 내립니다.' },
  { id: 'zh_b05', chars: '八', pron: 'bā', mean: '여덟 (8)', tip: '총 2획: ① 왼쪽 삐침(撇) ② 오른쪽 파임(捺). 위를 살짝 띄워 균형을 잡습니다.' },
  { id: 'zh_b06', chars: '人', pron: 'rén', mean: '사람', tip: '총 2획: ① 가운데서 왼쪽으로 삐침 ② 첫 획 중간에서 오른쪽으로 파임.' },
  { id: 'zh_b07', chars: '入', pron: 'rù', mean: '들어가다', tip: '총 2획: ① 짧은 왼쪽 삐침 ② 더 높은 곳에서 시작하는 오른쪽 파임.' },
  { id: 'zh_b08', chars: '大', pron: 'dà', mean: '크다', tip: '총 3획: ① 가로획 ② 가운데서 내려오는 삐침 ③ 오른쪽 파임.' },
  { id: 'zh_b09', chars: '天', pron: 'tiān', mean: '하늘/날', tip: '총 4획: ① 짧은 가로 ② 긴 가로 ③ 삐침 ④ 파임.' },
  { id: 'zh_b10', chars: '口', pron: 'kǒu', mean: '입', tip: '총 3획: ① 왼쪽 세로 ② 윗 가로+오른쪽 세로(꺾기) ③ 아래 닫는 가로.' },
  { id: 'zh_b11', chars: '日', pron: 'rì', mean: '해/날', tip: '총 4획: ① 왼쪽 세로 ② 위+오른쪽 꺾기 ③ 가운데 가로 ④ 아래 닫기.' },
  { id: 'zh_b12', chars: '月', pron: 'yuè', mean: '달/월', tip: '총 4획: ① 왼쪽 삐침 세로 ② 위+오른쪽 갈고리 ③·④ 안쪽 가로 두 줄.' },
  { id: 'zh_b13', chars: '水', pron: 'shuǐ', mean: '물', tip: '총 4획: ① 가운데 세로 갈고리 ② 왼쪽 꺾어 삐침 ③ 오른쪽 짧은 삐침 ④ 파임.' },
  { id: 'zh_b14', chars: '火', pron: 'huǒ', mean: '불', tip: '총 4획: ① 왼쪽 점 ② 오른쪽 짧은 삐침 ③ 가운데 긴 삐침 ④ 파임.' },
  { id: 'zh_b15', chars: '木', pron: 'mù', mean: '나무', tip: '총 4획: ① 가로 ② 중앙 세로 ③ 왼쪽 삐침 ④ 오른쪽 파임.' },
  { id: 'zh_b16', chars: '金', pron: 'jīn', mean: '쇠/금/돈', tip: '총 8획: ①·② 人 지붕 ③·④ 가로 두 줄 ⑤ 세로 ⑥·⑦ 양쪽 점 ⑧ 아래 긴 가로.' },
  { id: 'zh_b17', chars: '土', pron: 'tǔ', mean: '흙', tip: '총 3획: ① 위 짧은 가로 ② 중앙 세로 ③ 아래 긴 가로.' },
  { id: 'zh_b18', chars: '山', pron: 'shān', mean: '산', tip: '총 3획: ① 가운데 긴 세로 ② 왼쪽 내려 오른쪽 꺾기 ③ 오른쪽 짧은 세로.' },
  { id: 'zh_b19', chars: '川', pron: 'chuān', mean: '내/강', tip: '총 3획: ① 왼쪽 삐침 세로 ② 가운데 짧은 세로 ③ 오른쪽 긴 세로.' },
  { id: 'zh_b20', chars: '中', pron: 'zhōng', mean: '가운데/중국', tip: '총 4획: ①·②·③ 口(입) 모양 먼저 완성 ④ 정중앙 세로획으로 관통.' },
  { id: 'zh_b21', chars: '国', pron: 'guó', mean: '나라', tip: '총 8획: ①·② 바깥 틀 왼쪽·위오른쪽 ③~⑦ 안쪽 玉 채우기 ⑧ 맨 아래 닫기.' },
  { id: 'zh_b22', chars: '好', pron: 'hǎo', mean: '좋다', tip: '총 6획: 왼쪽 女(3획) → 오른쪽 子(3획) 순서로 좌우 균형을 맞춥니다.' },
  { id: 'zh_b23', chars: '我', pron: 'wǒ', mean: '나/저', tip: '총 7획: ① 짧은 삐침 ② 가로 ③ 세로 갈고리 ④ 치켜올리기 ⑤ 사선 갈고리 ⑥ 삐침 ⑦ 점.' },
  { id: 'zh_b24', chars: '你', pron: 'nǐ', mean: '너/당신', tip: '총 7획: 왼쪽 亻(2획) 먼저 쓰고 오른쪽 尔(5획)을 붙입니다.' },
  { id: 'zh_b25', chars: '他', pron: 'tā', mean: '그(남자)', tip: '총 5획: 왼쪽 亻(2획) → 오른쪽 也(3획: 꺾기·세로·아래 갈고리).' },
  { id: 'zh_b26', chars: '她', pron: 'tā', mean: '그녀(여자)', tip: '총 6획: 왼쪽 女(3획) → 오른쪽 也(3획).' },
  { id: 'zh_b27', chars: '们', pron: 'men', mean: '복수 접미사(~들)', tip: '총 5획: 왼쪽 亻(2획) → 오른쪽 门(점·왼쪽 세로·위오른쪽 갈고리).' },
  { id: 'zh_b28', chars: '是', pron: 'shì', mean: '~이다/맞다', tip: '총 9획: 위쪽 日(4획) → 긴 가로 → 아래 삐침·파임으로 안정감 있게 받칩니다.' },
  { id: 'zh_b29', chars: '有', pron: 'yǒu', mean: '있다/가지다', tip: '총 6획: ① 가로 ② 긴 삐침 ③~⑥ 아래쪽 月 채우기.' },
  { id: 'zh_b30', chars: '在', pron: 'zài', mean: '~에 있다', tip: '총 6획: ① 가로 ② 긴 삐침 ③ 왼쪽 세로 ④~⑥ 안쪽 土.' },
  { id: 'zh_b31', chars: '来', pron: 'lái', mean: '오다', tip: '총 7획: 위 가로 → 양쪽 점·삐침 → 아래 가로 → 중앙 세로 → 삐침·파임.' },
  { id: 'zh_b32', chars: '去', pron: 'qù', mean: '가다', tip: '총 5획: 위쪽 土(3획) → 아래쪽 厶(꺾어 가로·오른쪽 점).' },
  { id: 'zh_b33', chars: '吃', pron: 'chī', mean: '먹다', tip: '총 6획: 왼쪽 口(3획) → 오른쪽 乞(3획: 삐침·가로·휘어 갈고리).' },
  { id: 'zh_b34', chars: '喝', pron: 'hē', mean: '마시다', tip: '총 12획: 왼쪽 口(3획) → 오른쪽 曷(위 日 → 아래 勹·人·乚).' },
  { id: 'zh_b35', chars: '看', pron: 'kàn', mean: '보다', tip: '총 9획: 위쪽 手 변형(4획) → 아래쪽 目(5획).' },
  { id: 'zh_b36', chars: '听', pron: 'tīng', mean: '듣다', tip: '총 7획: 왼쪽 口(3획) → 오른쪽 斤(4획: 삐침·삐침·가로·세로).' },
  { id: 'zh_b37', chars: '说', pron: 'shuō', mean: '말하다', tip: '총 9획: 왼쪽 讠(2획) → 오른쪽 兑(7획: 두 점·口·儿).' },
  { id: 'zh_b38', chars: '写', pron: 'xiě', mean: '쓰다', tip: '총 5획: 위 冖(2획) → 가로 → 꺾어 갈고리 → 긴 가로획.' },
  { id: 'zh_b39', chars: '爱', pron: 'ài', mean: '사랑하다', tip: '총 10획: 위 爫(4획) → 冖(2획) → 아래 友(4획).' },
  { id: 'zh_b40', chars: '学', pron: 'xué', mean: '배우다', tip: '총 8획: 위 세 점 → 冖 지붕 → 아래 子(3획).' },
  { id: 'zh_b41', chars: '家', pron: 'jiā', mean: '집/가족', tip: '총 10획: 위 宀 지붕(3획) → 아래 豕(7획) 중심선을 맞춥니다.' },
  { id: 'zh_b42', chars: '书', pron: 'shū', mean: '책', tip: '총 4획: ① 위 꺾기 ② 긴 꺾어 갈고리 ③ 정중앙 세로 ④ 오른쪽 위 점.' },
  { id: 'zh_b43', chars: '车', pron: 'chē', mean: '차', tip: '총 4획: ① 가로 ② 비스듬히 내려 꺾기 ③ 긴 가로 ④ 중앙 세로.' },
  { id: 'zh_b44', chars: '钱', pron: 'qián', mean: '돈', tip: '총 10획: 왼쪽 钅(5획) → 오른쪽 戋(5획: 가로 둘·사선 갈고리·삐침·점).' },
];

function cleanTraceChars(raw, subjId, maxLen = 10) {
  const s = String(raw || '').replace(/\([^)]*\)/g, '');
  const re = subjId === 'zh'
    ? /[\u4e00-\u9fff]/g
    : /[ㄱ-ㅎㅏ-ㅣ가-힣]/g;
  const matched = s.match(re) || [];
  if (matched.length) return matched.slice(0, maxLen);
  return Array.from(s.replace(/\s+/g, '')).filter((ch) => /[a-zA-Z0-9\u4e00-\u9fff가-힣ㄱ-ㅎㅏ-ㅣ]/.test(ch)).slice(0, maxLen);
}

function getTracingDoneMap(state, subjId) {
  if (!state.data.prefs.tracingDone || typeof state.data.prefs.tracingDone !== 'object') {
    state.data.prefs.tracingDone = {};
  }
  if (!state.data.prefs.tracingDone[subjId]) {
    state.data.prefs.tracingDone[subjId] = {};
  }
  return state.data.prefs.tracingDone[subjId];
}

function fontForSubj(subjId) {
  return subjId === 'zh'
    ? '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Heiti SC", sans-serif'
    : '"Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif';
}

function computeCellScore(ch, strokes, cssSize, subjId) {
  if (!strokes.length || !strokes.some((st) => st.length >= 2)) return 0;
  const S = 128;
  const scale = S / cssSize;

  const refCore = document.createElement('canvas');
  refCore.width = S; refCore.height = S;
  const rc = refCore.getContext('2d');
  rc.font = `700 ${Math.round(S * 0.72)}px ${fontForSubj(subjId)}`;
  rc.textAlign = 'center';
  rc.textBaseline = 'middle';
  rc.fillStyle = '#000';
  rc.fillText(ch, S / 2, S / 2 + S * 0.03);

  const refZone = document.createElement('canvas');
  refZone.width = S; refZone.height = S;
  const rz = refZone.getContext('2d');
  rz.font = rc.font;
  rz.textAlign = 'center';
  rz.textBaseline = 'middle';
  rz.strokeStyle = '#000';
  rz.lineWidth = 14;
  rz.lineJoin = 'round';
  rz.lineCap = 'round';
  rz.strokeText(ch, S / 2, S / 2 + S * 0.03);
  rz.fillStyle = '#000';
  rz.fillText(ch, S / 2, S / 2 + S * 0.03);

  const usr = document.createElement('canvas');
  usr.width = S; usr.height = S;
  const uc = usr.getContext('2d');
  uc.strokeStyle = '#000';
  uc.lineCap = 'round';
  uc.lineJoin = 'round';
  for (const st of strokes) {
    if (st.length < 2) {
      const p = st[0];
      uc.beginPath();
      uc.arc(p.x * scale, p.y * scale, 6, 0, Math.PI * 2);
      uc.fillStyle = '#000';
      uc.fill();
      continue;
    }
    uc.lineWidth = 12;
    uc.beginPath();
    uc.moveTo(st[0].x * scale, st[0].y * scale);
    for (let i = 1; i < st.length; i++) {
      uc.lineTo(st[i].x * scale, st[i].y * scale);
    }
    uc.stroke();
  }

  const coreData = rc.getImageData(0, 0, S, S).data;
  const zoneData = rz.getImageData(0, 0, S, S).data;
  const usrData = uc.getImageData(0, 0, S, S).data;

  let coreTotal = 0;
  let coreHit = 0;
  let usrTotal = 0;
  let usrInZone = 0;
  for (let i = 3; i < coreData.length; i += 4) {
    const isCore = coreData[i] > 60;
    const isZone = zoneData[i] > 40;
    const isUsr = usrData[i] > 40;
    if (isCore) {
      coreTotal++;
      if (isUsr) coreHit++;
    }
    if (isUsr) {
      usrTotal++;
      if (isZone) usrInZone++;
    }
  }
  if (usrTotal < 12 || coreTotal < 10) return 0;
  const recall = coreHit / coreTotal;
  const precision = usrInZone / usrTotal;
  const blended = 0.62 * recall + 0.38 * precision;
  return Math.max(0, Math.min(100, Math.round(blended * 120)));
}

export function renderStudyTracingPane(area, ctx) {
  const { state, subjId, subj, vocabItems, vocabCategories, speak, markDirty, showToast, trKo, escapeHtml } = ctx;
  const isZh = subjId === 'zh';
  const doneMap = getTracingDoneMap(state, subjId);

  if (state.tracingShowGhost === undefined) state.tracingShowGhost = true;
  if (!state.tracingStage) state.tracingStage = 'basics';
  if (!state.tracingIndexByKey) state.tracingIndexByKey = {};
  if (!state.tracingVocabCat) state.tracingVocabCat = 'basic';
  if (state.tracingVocabSearch === undefined) state.tracingVocabSearch = '';
  if (!state.tracingSentSub) state.tracingSentSub = 'conv';
  if (state.tracingCustomText === undefined) state.tracingCustomText = isZh ? '你好世界' : '안녕하세요';

  // Jump from Vocab / Conversation "따라쓰기" button
  if (state.studyTracingJump && state.studyTracingJump.text) {
    const j = state.studyTracingJump;
    state.tracingStage = 'custom';
    state.tracingCustomText = String(j.text || '').trim();
    state.tracingCustomMeta = { pron: j.pron || '', mean: j.mean || '' };
    state.studyTracingJump = null;
  }

  const rerender = () => renderStudyTracingPane(area, ctx);
  area.innerHTML = '';

  const stageBar = document.createElement('div');
  stageBar.className = 'study-submode-tabs cols-4';
  const stages = [
    { id: 'basics', label: trKo(state.lang, '기초 글자·획', 'Nét cơ bản', 'Basics') },
    { id: 'words', label: trKo(state.lang, '필수 단어', 'Từ vựng', 'Words') },
    { id: 'sentences', label: trKo(state.lang, '생활 문장', 'Câu mẫu', 'Sentences') },
    { id: 'custom', label: trKo(state.lang, '직접 입력', 'Tự nhập', 'Custom') },
  ];
  for (const st of stages) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `study-pill sub${state.tracingStage === st.id ? ' active' : ''}`;
    b.textContent = st.label;
    b.addEventListener('click', () => {
      state.tracingStage = st.id;
      state.tracingLastResult = null;
      rerender();
    });
    stageBar.appendChild(b);
  }
  area.appendChild(stageBar);

  // Build current item list based on stage
  let items = [];
  if (state.tracingStage === 'basics') {
    items = isZh ? TRACE_BASICS_ZH : TRACE_BASICS_KO;
  } else if (state.tracingStage === 'words') {
    const cat = state.tracingVocabCat || 'basic';
    const sq = (state.tracingVocabSearch || '').trim().toLowerCase();
    items = (vocabItems || []).filter((w) => {
      if (cat !== 'all' && w.cat !== cat) return false;
      if (sq && !`${w.word} ${w.pron || ''} ${w.ko} ${w.en} ${w.vi}`.toLowerCase().includes(sq)) return false;
      return cleanTraceChars(w.word, subjId, 8).length >= 1;
    }).slice(0, 120).map((w) => ({
      id: `${subjId}_vw_${w.id}`,
      chars: w.word,
      pron: w.pron || (isZh ? w.py : ''),
      mean: isZh ? `한 ${w.ko} · 영 ${w.en}` : `영 ${w.en} · 베 ${w.vi}`,
      tip: isZh ? `품사: ${w.pos} · 한자 뜻(${w.ko})과 성조(${w.py || ''})를 떠올리며 네모 칸에 맞춰 쓰세요.` : `품사: ${w.pos} · 받침과 모음의 균형을 맞추어 네모 칸 안에 써 보세요.`,
    }));
  } else if (state.tracingStage === 'sentences') {
    const subKey = state.tracingSentSub || 'conv';
    const phrases = subj.phrases?.[subKey] || [];
    items = phrases.map((ph, idx) => ({
      id: `${subjId}_sn_${subKey}_${idx}`,
      chars: ph.text,
      pron: ph.pron || '',
      mean: state.lang === 'vi' ? (ph.vi || ph.ko) : state.lang === 'en' ? (ph.en || ph.ko) : ph.ko,
      tip: isZh ? '문장 부호를 뺀 한자를 순서대로 칸마다 반듯하게 따라 써 보세요.' : '문장 부호를 뺀 한글 음절을 왼쪽에서 오른쪽 순서로 또박또박 써 보세요.',
    }));
  } else {
    const cText = (state.tracingCustomText || '').trim() || (isZh ? '你好' : '안녕');
    const meta = state.tracingCustomMeta || {};
    items = [{
      id: `${subjId}_custom_${cText}`,
      chars: cText,
      pron: meta.pron || '',
      mean: meta.mean || '직접 입력한 연습 글자',
      tip: isZh ? '원하는 한자를 입력해 십자 보조선 위에서 자유롭게 연습하세요.' : '원하는 한글 단어나 문장을 입력해 원고지 보조선 위에서 연습하세요.',
    }];
  }

  // Filter / Input controls for Words, Sentences, Custom
  if (state.tracingStage === 'words') {
    const fCard = document.createElement('div');
    fCard.className = 'study-card vocab-toolbar';
    fCard.innerHTML = `
      <div class="vocab-search-row">
        <select id="trace-cat-sel" class="field-input" style="max-width:170px">
          <option value="all"${state.tracingVocabCat === 'all' ? ' selected' : ''}>전체 구분</option>
          ${(vocabCategories || []).map((c) => `<option value="${escapeHtml(c.id)}"${state.tracingVocabCat === c.id ? ' selected' : ''}>${escapeHtml(c.ko)}</option>`).join('')}
        </select>
        <input id="trace-word-q" type="search" class="field-input" placeholder="단어·병음·뜻 검색" value="${escapeHtml(state.tracingVocabSearch || '')}">
      </div>
    `;
    fCard.querySelector('#trace-cat-sel')?.addEventListener('change', (e) => {
      state.tracingVocabCat = e.target.value;
      state.tracingIndexByKey[`${subjId}:words`] = 0;
      state.tracingLastResult = null;
      rerender();
    });
    fCard.querySelector('#trace-word-q')?.addEventListener('change', (e) => {
      state.tracingVocabSearch = e.target.value;
      state.tracingIndexByKey[`${subjId}:words`] = 0;
      state.tracingLastResult = null;
      rerender();
    });
    area.appendChild(fCard);
  } else if (state.tracingStage === 'sentences') {
    const subBar = document.createElement('div');
    subBar.className = 'equal-pill-grid cols-4';
    for (const sm of [
      { id: 'conv', label: '일상 회화' },
      { id: 'market', label: '시장' },
      { id: 'shopping', label: '쇼핑' },
      { id: 'dining', label: '식당' },
    ]) {
      const sb = document.createElement('button');
      sb.type = 'button';
      sb.className = `study-pill sub${state.tracingSentSub === sm.id ? ' active' : ''}`;
      sb.textContent = sm.label;
      sb.addEventListener('click', () => {
        state.tracingSentSub = sm.id;
        state.tracingIndexByKey[`${subjId}:sentences`] = 0;
        state.tracingLastResult = null;
        rerender();
      });
      subBar.appendChild(sb);
    }
    area.appendChild(subBar);
  } else if (state.tracingStage === 'custom') {
    const cCard = document.createElement('div');
    cCard.className = 'study-card';
    cCard.innerHTML = `
      <div class="vocab-search-row">
        <input id="trace-custom-inp" type="text" class="field-input" maxlength="20" placeholder="${isZh ? '예: 你好, 谢谢, 我爱你' : '예: 안녕하세요, 감사합니다'}" value="${escapeHtml(state.tracingCustomText || '')}">
        <button type="button" id="trace-custom-apply" class="primary-btn sm" style="flex-shrink:0">칸 만들기</button>
      </div>
    `;
    const applyFn = () => {
      const val = (cCard.querySelector('#trace-custom-inp')?.value || '').trim();
      if (!val) return;
      state.tracingCustomText = val;
      state.tracingCustomMeta = null;
      state.tracingLastResult = null;
      rerender();
    };
    cCard.querySelector('#trace-custom-apply')?.addEventListener('click', applyFn);
    cCard.querySelector('#trace-custom-inp')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') applyFn();
    });
    area.appendChild(cCard);
  }

  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'study-card';
    empty.innerHTML = '<div class="muted-small">검색 조건에 맞는 따라쓰기 항목이 없습니다.</div>';
    area.appendChild(empty);
    return;
  }

  const key = `${subjId}:${state.tracingStage}`;
  const curIdx = Math.max(0, Math.min(items.length - 1, state.tracingIndexByKey[key] || 0));
  state.tracingIndexByKey[key] = curIdx;
  const curItem = items[curIdx];
  const charList = cleanTraceChars(curItem.chars, subjId, 10);
  const completedCount = items.filter((it) => (doneMap[it.id] || 0) >= 55).length;
  const bestScore = doneMap[curItem.id] || 0;

  // Info Card
  const infoCard = document.createElement('div');
  infoCard.className = 'study-card trace-info-card';
  infoCard.innerHTML = `
    <div class="trace-info-top">
      <div class="trace-info-main">
        <div class="trace-word-line">
          <span class="trace-target-word">${escapeHtml(curItem.chars)}</span>
          ${curItem.pron ? `<span class="vocab-pinyin">${escapeHtml(curItem.pron)}</span>` : ''}
          ${bestScore >= 55 ? `<span class="trace-done-badge">완료 ✓ ${bestScore}점</span>` : ''}
        </div>
        <div class="trace-target-mean">${escapeHtml(curItem.mean || '')}</div>
      </div>
      <div class="trace-info-right">
        <span class="collection-pill">${completedCount}/${items.length}</span>
        <button type="button" id="trace-speak-btn" class="lg-dark lg-mini-btn">${trKo(state.lang, '발음 듣기', 'Nghe', 'Listen')}</button>
      </div>
    </div>
    <div class="trace-tip-box" id="trace-tip-box"><strong>쓰기 안내:</strong> ${escapeHtml(curItem.tip || '')}</div>
  `;
  infoCard.querySelector('#trace-speak-btn')?.addEventListener('click', () => {
    speak(curItem.chars, subj.ttsLang, false);
  });
  area.appendChild(infoCard);

  // Canvas Grid Card
  const padCard = document.createElement('div');
  padCard.className = 'study-card trace-pad-card';
  const grid = document.createElement('div');
  const len = Math.max(1, charList.length);
  grid.className = `trace-cells-grid${len === 1 ? ' is-single' : len === 2 ? ' is-pair' : ''}`;
  padCard.appendChild(grid);

  const cellControllers = [];
  const dpr = Math.min(2.5, window.devicePixelRatio || 1);
  const cssSize = len === 1 ? 228 : len === 2 ? 156 : 120;
  let lastActiveCell = 0;

  charList.forEach((ch, idx) => {
    const cellWrap = document.createElement('div');
    cellWrap.className = 'trace-cell-card';
    const lbl = document.createElement('div');
    lbl.className = 'trace-cell-lbl';
    lbl.innerHTML = `<span>${idx + 1}</span><strong>${escapeHtml(ch)}</strong>`;
    const canvas = document.createElement('canvas');
    canvas.className = 'trace-cell-canvas';
    canvas.width = Math.round(cssSize * dpr);
    canvas.height = Math.round(cssSize * dpr);
    canvas.style.width = `${cssSize}px`;
    canvas.style.height = `${cssSize}px`;
    canvas.setAttribute('aria-label', `${ch} 따라쓰기 칸 ${idx + 1}`);
    cellWrap.append(lbl, canvas);
    grid.appendChild(cellWrap);

    const ctx2d = canvas.getContext('2d');
    const strokes = [];
    let drawing = false;
    let curStroke = null;
    let guideOverlayAlpha = 0;

    const redraw = () => {
      ctx2d.save();
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Paper fill
      ctx2d.fillStyle = '#fffdf8';
      ctx2d.fillRect(0, 0, cssSize, cssSize);

      // Rice-grid (米字格 / 원고지 십자 보조선)
      ctx2d.strokeStyle = 'rgba(225, 29, 72, 0.24)';
      ctx2d.lineWidth = 1;
      ctx2d.setLineDash([4, 4]);
      ctx2d.beginPath();
      ctx2d.moveTo(cssSize / 2, 0); ctx2d.lineTo(cssSize / 2, cssSize);
      ctx2d.moveTo(0, cssSize / 2); ctx2d.lineTo(cssSize, cssSize / 2);
      ctx2d.stroke();

      ctx2d.strokeStyle = 'rgba(225, 29, 72, 0.14)';
      ctx2d.beginPath();
      ctx2d.moveTo(0, 0); ctx2d.lineTo(cssSize, cssSize);
      ctx2d.moveTo(cssSize, 0); ctx2d.lineTo(0, cssSize);
      ctx2d.stroke();
      ctx2d.setLineDash([]);

      // Ghost guide glyph
      if (state.tracingShowGhost !== false) {
        ctx2d.font = `700 ${Math.round(cssSize * 0.72)}px ${fontForSubj(subjId)}`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillStyle = 'rgba(30, 41, 59, 0.19)';
        ctx2d.fillText(ch, cssSize / 2, cssSize / 2 + cssSize * 0.03);
      }

      // Animated red demonstration highlight
      if (guideOverlayAlpha > 0) {
        ctx2d.font = `700 ${Math.round(cssSize * 0.72)}px ${fontForSubj(subjId)}`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillStyle = `rgba(225, 29, 72, ${guideOverlayAlpha.toFixed(2)})`;
        ctx2d.fillText(ch, cssSize / 2, cssSize / 2 + cssSize * 0.03);
      }

      // User ink strokes
      ctx2d.strokeStyle = '#111827';
      ctx2d.fillStyle = '#111827';
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      for (const st of strokes) {
        if (!st.length) continue;
        if (st.length === 1) {
          ctx2d.beginPath();
          ctx2d.arc(st[0].x, st[0].y, st[0].w * 0.55, 0, Math.PI * 2);
          ctx2d.fill();
          continue;
        }
        for (let i = 1; i < st.length; i++) {
          const p0 = st[i - 1];
          const p1 = st[i];
          ctx2d.lineWidth = (p0.w + p1.w) * 0.5;
          ctx2d.beginPath();
          ctx2d.moveTo(p0.x, p0.y);
          ctx2d.lineTo(p1.x, p1.y);
          ctx2d.stroke();
        }
      }
      ctx2d.restore();
    };

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      const baseW = len === 1 ? 11 : len === 2 ? 8.5 : 7;
      const pres = (e.pointerType === 'pen' && e.pressure > 0) ? Math.min(1.5, Math.max(0.45, e.pressure * 1.45)) : 1;
      return {
        x: Math.max(0, Math.min(cssSize, e.clientX - r.left)),
        y: Math.max(0, Math.min(cssSize, e.clientY - r.top)),
        w: baseW * pres,
      };
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      drawing = true;
      lastActiveCell = idx;
      curStroke = [getPos(e)];
      strokes.push(curStroke);
      redraw();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing || !curStroke) return;
      e.preventDefault();
      curStroke.push(getPos(e));
      redraw();
    });
    const endDraw = () => {
      drawing = false;
      curStroke = null;
    };
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);
    canvas.addEventListener('pointerleave', endDraw);

    redraw();
    cellControllers.push({
      ch,
      strokes,
      redraw,
      clear: () => { strokes.length = 0; redraw(); },
      undo: () => {
        if (!strokes.length) return false;
        strokes.pop();
        redraw();
        return true;
      },
      flashGuide: () => {
        let step = 0;
        const tick = () => {
          step++;
          guideOverlayAlpha = step <= 10 ? 0.52 * (step / 10) : Math.max(0, 0.52 * (1 - (step - 10) / 14));
          redraw();
          if (step < 24) setTimeout(tick, 35);
          else { guideOverlayAlpha = 0; redraw(); }
        };
        tick();
      },
    });
  });

  // Result Banner
  const resBox = document.createElement('div');
  resBox.id = 'trace-score-box';
  resBox.className = 'trace-score-box hidden';
  const showScoreBanner = (avg, perChar) => {
    const ok = avg >= 55;
    resBox.className = `trace-score-box${ok ? ' is-pass' : ' is-retry'}`;
    const detail = perChar.length > 1 ? ` (${perChar.map((p) => `${p.ch} ${p.s}점`).join(' · ')})` : '';
    resBox.textContent = ok
      ? `참 잘 쓰셨어요! ${avg}점${detail} · 따라쓰기 완료 ✓`
      : `획을 조금 더 꼼꼼히 따라 써 보세요 (${avg}점${detail} · 55점 이상 완료)`;
  };
  if (state.tracingLastResult && state.tracingLastResult.itemId === curItem.id) {
    showScoreBanner(state.tracingLastResult.avg, state.tracingLastResult.perChar);
  }
  padCard.appendChild(resBox);

  // Equal-width Action Bar 1 (4 buttons)
  const act1 = document.createElement('div');
  act1.className = 'equal-btn-grid cols-4';
  const undoBtn = document.createElement('button');
  undoBtn.type = 'button';
  undoBtn.className = 'secondary-btn sm';
  undoBtn.textContent = '한 획 취소';
  undoBtn.addEventListener('click', () => {
    if (!cellControllers[lastActiveCell]?.undo()) {
      for (let i = cellControllers.length - 1; i >= 0; i--) {
        if (cellControllers[i].undo()) { lastActiveCell = i; break; }
      }
    }
  });
  const clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.className = 'secondary-btn sm';
  clearBtn.textContent = '다시 쓰기';
  clearBtn.addEventListener('click', () => {
    cellControllers.forEach((c) => c.clear());
    resBox.className = 'trace-score-box hidden';
    state.tracingLastResult = null;
  });
  const ghostBtn = document.createElement('button');
  ghostBtn.type = 'button';
  ghostBtn.className = 'secondary-btn sm';
  ghostBtn.textContent = state.tracingShowGhost !== false ? '밑글자 끔' : '밑글자 켬';
  ghostBtn.addEventListener('click', () => {
    state.tracingShowGhost = !(state.tracingShowGhost !== false);
    ghostBtn.textContent = state.tracingShowGhost ? '밑글자 끔' : '밑글자 켬';
    cellControllers.forEach((c) => c.redraw());
  });
  const checkBtn = document.createElement('button');
  checkBtn.type = 'button';
  checkBtn.className = 'primary-btn sm';
  checkBtn.textContent = '검사 · 완료';
  checkBtn.addEventListener('click', () => {
    const perChar = cellControllers.map((c) => ({
      ch: c.ch,
      s: computeCellScore(c.ch, c.strokes, cssSize, subjId),
    }));
    const avg = Math.round(perChar.reduce((acc, x) => acc + x.s, 0) / Math.max(1, perChar.length));
    state.tracingLastResult = { itemId: curItem.id, avg, perChar };
    showScoreBanner(avg, perChar);
    if (avg >= 55) {
      doneMap[curItem.id] = Math.max(doneMap[curItem.id] || 0, avg);
      markDirty(false);
      showToast(`따라쓰기 완료! (${avg}점)`);
      const badge = infoCard.querySelector('.collection-pill');
      if (badge) {
        const nc = items.filter((it) => (doneMap[it.id] || 0) >= 55).length;
        badge.textContent = `${nc}/${items.length}`;
      }
    }
  });
  act1.append(undoBtn, clearBtn, ghostBtn, checkBtn);
  padCard.appendChild(act1);

  // Equal-width Action Bar 2 (3 buttons)
  const act2 = document.createElement('div');
  act2.className = 'equal-btn-grid cols-3';
  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'secondary-btn sm';
  prevBtn.textContent = '← 이전';
  prevBtn.disabled = curIdx <= 0;
  prevBtn.addEventListener('click', () => {
    state.tracingIndexByKey[key] = Math.max(0, curIdx - 1);
    state.tracingLastResult = null;
    rerender();
  });
  const demoBtn = document.createElement('button');
  demoBtn.type = 'button';
  demoBtn.className = 'secondary-btn sm';
  demoBtn.textContent = '시범 보기';
  demoBtn.addEventListener('click', () => {
    cellControllers.forEach((c, i) => setTimeout(() => c.flashGuide(), i * 240));
    const tipEl = infoCard.querySelector('#trace-tip-box');
    if (tipEl) {
      tipEl.classList.add('is-flash');
      setTimeout(() => tipEl.classList.remove('is-flash'), 900);
    }
  });
  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'secondary-btn sm';
  nextBtn.textContent = '다음 →';
  nextBtn.disabled = curIdx >= items.length - 1;
  nextBtn.addEventListener('click', () => {
    state.tracingIndexByKey[key] = Math.min(items.length - 1, curIdx + 1);
    state.tracingLastResult = null;
    rerender();
  });
  act2.append(prevBtn, demoBtn, nextBtn);
  padCard.appendChild(act2);
  area.appendChild(padCard);

  // Quick picker grid (for basics / words / sentences)
  if (items.length > 1) {
    const pickerCard = document.createElement('div');
    pickerCard.className = 'study-card';
    const pHead = document.createElement('div');
    pHead.className = 'set-card-head';
    pHead.innerHTML = `<strong>${state.tracingStage === 'basics' ? (isZh ? '기초 한자 44자 바로 선택' : '기초 한글 44자 바로 선택') : '목록에서 바로 선택'}</strong><span class="muted-small">${curIdx + 1} / ${items.length}</span>`;
    pickerCard.appendChild(pHead);
    const pGrid = document.createElement('div');
    pGrid.className = 'trace-picker-grid';
    const windowStart = state.tracingStage === 'basics' ? 0 : Math.max(0, Math.min(items.length - 12, curIdx - 4));
    const windowEnd = state.tracingStage === 'basics' ? items.length : Math.min(items.length, windowStart + 12);
    for (let i = windowStart; i < windowEnd; i++) {
      const it = items[i];
      const isDone = (doneMap[it.id] || 0) >= 55;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `trace-picker-btn${i === curIdx ? ' active' : ''}${isDone ? ' is-done' : ''}`;
      const shortTxt = it.chars.length > 4 ? `${it.chars.slice(0, 4)}…` : it.chars;
      chip.textContent = isDone ? `${shortTxt}✓` : shortTxt;
      chip.title = `${it.chars} ${it.pron ? `(${it.pron})` : ''} ${it.mean || ''}`;
      chip.addEventListener('click', () => {
        state.tracingIndexByKey[key] = i;
        state.tracingLastResult = null;
        rerender();
      });
      pGrid.appendChild(chip);
    }
    pickerCard.appendChild(pGrid);
    area.appendChild(pickerCard);
  }
}
