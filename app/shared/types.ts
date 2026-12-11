// 前後端共用的資料型別

export interface Observation {
  occurredAt: string; // ISO 時間，例 2026-12-10T07:00
  symptom: string; // 只描述觀察到的現象
  count: number | null; // 次數
  appetite: string | null; // 食慾
  water: string | null; // 飲水
  excretion: string | null; // 排泄
  energy: string | null; // 精神
}

export interface NoteEntry extends Observation {
  id: string;
  rawText: string; // 飼主原始輸入（或語音轉寫）
  attachments: string[]; // 照片 data URL（只存在本機）
}

export interface VisitSummary {
  overview: string; // 2–3 句觀察摘要
  timeline: { date: string; text: string }[];
  trends: string[]; // 變化趨勢（只描述，不解釋原因）
  questions: string[]; // 飼主想問醫生的問題
}

export interface Medication {
  name: string;
  dose: string;
  times: string[]; // 例 ["08:00", "20:00"]
  days: number | null;
  notes: string;
}

export interface Aftercare {
  medications: Medication[];
  followUpDate: string | null; // YYYY-MM-DD
  watchList: string[]; // 回家要觀察的項目（照醫囑原文整理）
}

export interface ApiResult<T> {
  data: T;
  filtered: number; // 規則層過濾掉的字詞數
  mode: 'gemini' | 'demo';
}

export const DISCLAIMER =
  '本作品提供之資訊僅供輔助參考，不能取代獸醫師之診斷、治療或專業建議。貓犬之健康與營養需求可能因個體狀況而異，如有健康疑慮或需要調整飲食與照護方式，請諮詢合格獸醫師。';
