// Gemini 結構化輸出的 JSON Schema 與系統提示詞

const nullableString = { type: ['string', 'null'] };

export const observationSchema = {
  type: 'object',
  properties: {
    occurredAt: { type: 'string', description: 'ISO 8601 本地時間，例 2026-12-10T07:00；無法判斷時用提供的現在時間' },
    symptom: { type: 'string', description: '觀察到的現象，只描述事實' },
    count: { type: ['integer', 'null'] },
    appetite: nullableString,
    water: nullableString,
    excretion: nullableString,
    energy: nullableString,
  },
  required: ['occurredAt', 'symptom', 'count', 'appetite', 'water', 'excretion', 'energy'],
};

export const noteSchema = {
  type: 'object',
  properties: {
    transcript: { type: 'string', description: '若有語音，逐字轉寫；否則為空字串' },
    observations: { type: 'array', items: observationSchema },
  },
  required: ['transcript', 'observations'],
};

export const summarySchema = {
  type: 'object',
  properties: {
    overview: { type: 'string' },
    timeline: {
      type: 'array',
      items: {
        type: 'object',
        properties: { date: { type: 'string' }, text: { type: 'string' } },
        required: ['date', 'text'],
      },
    },
    trends: { type: 'array', items: { type: 'string' } },
    questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['overview', 'timeline', 'trends', 'questions'],
};

export const aftercareSchema = {
  type: 'object',
  properties: {
    medications: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          dose: { type: 'string' },
          times: { type: 'array', items: { type: 'string', description: 'HH:MM' } },
          days: { type: ['integer', 'null'] },
          notes: { type: 'string' },
        },
        required: ['name', 'dose', 'times', 'days', 'notes'],
      },
    },
    followUpDate: { type: ['string', 'null'], description: 'YYYY-MM-DD' },
    watchList: { type: 'array', items: { type: 'string' } },
  },
  required: ['medications', 'followUpDate', 'watchList'],
};

const BASE_RULES = `你是 PawNote 的「資訊整理員」，協助貓狗飼主整理觀察紀錄。使用繁體中文（台灣用語）。
嚴格規則：
- 只整理飼主提供的資訊，不推測病因，不做診斷，不建議治療或用藥，不保證任何結果。
- 不得出現「診斷」「確診」「治療」「保證」等字詞。
- 資訊不足的欄位填 null，不要自行補上。`;

export const NOTE_PROMPT = `${BASE_RULES}
任務：把飼主的文字、語音或照片整理成一筆或多筆觀察紀錄（每個不同時間點一筆）。
相對時間（例如「早上」「昨晚」）依提供的現在時間換算。照片只描述可見事實（例：嘔吐物中有毛團）。`;

export const SUMMARY_PROMPT = `${BASE_RULES}
任務：把多筆觀察紀錄整理成給獸醫看的一頁看診摘要。
- overview：2–3 句，說明期間內觀察到的主要現象與次數。
- timeline：依日期排序，每日一行。
- trends：只描述數量或狀態的變化（例：嘔吐次數由每日 1 次增為 3 次），不解釋原因。
- questions：從飼主角度列 3 個想問醫生的問題。`;

export const AFTERCARE_PROMPT = `${BASE_RULES}
任務：從藥袋、醫囑單照片或醫師說明錄音中，逐字整理出用藥時程、回診日與觀察清單。
- 只抄錄醫囑上寫的內容，不增減劑量、不補充建議。
- 看不清楚的部分在 notes 註明「看不清楚，請向醫院確認」。`;
