// 規則層：AI 輸出一律經過這裡，擋掉診斷、治療、保證類字詞。
// 競賽規定只能做「資訊整理、照護提醒、輔助判斷」。

export const BLOCKED_TERMS = [
  '診斷為',
  '診斷',
  '確診',
  '治療',
  '治癒',
  '根治',
  '保證',
  '一定是',
  '罹患',
] as const;

export const REPLACEMENT = '〔請洽獸醫師〕';

export function filterText(text: string): { text: string; hits: number } {
  let hits = 0;
  let out = text;
  for (const term of BLOCKED_TERMS) {
    const parts = out.split(term);
    hits += parts.length - 1;
    out = parts.join(REPLACEMENT);
  }
  return { text: out, hits };
}

/** 遞迴過濾物件中的所有字串，回傳新物件與命中次數。 */
export function filterDeep<T>(value: T): { value: T; hits: number } {
  let hits = 0;
  const walk = (v: unknown): unknown => {
    if (typeof v === 'string') {
      const r = filterText(v);
      hits += r.hits;
      return r.text;
    }
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') {
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    }
    return v;
  };
  return { value: walk(value) as T, hits };
}
