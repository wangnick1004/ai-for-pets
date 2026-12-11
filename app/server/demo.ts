// 沒有 GEMINI_API_KEY 時使用的示範回應（資料皆為虛構）
import type { Aftercare, Observation, VisitSummary } from '../shared/types';

export function demoNote(text: string, now: string): { transcript: string; observations: Observation[] } {
  return {
    transcript: '',
    observations: [
      {
        occurredAt: now.slice(0, 16),
        symptom: text.trim() || '（示範）嘔吐一次，嘔吐物有毛團',
        count: 1,
        appetite: '晚餐吃一半',
        water: null,
        excretion: null,
        energy: '正常',
      },
    ],
  };
}

export const demoSummary: VisitSummary = {
  overview: '（示範）12/8–12/10 共記錄嘔吐 4 次，其中 2 次嘔吐物有毛團；12/10 晚餐只吃一半，精神正常。',
  timeline: [
    { date: '2026-12-08', text: '早上嘔吐 1 次，有毛團；食慾正常。' },
    { date: '2026-12-09', text: '晚上嘔吐 1 次；喝水量看起來比平常多。' },
    { date: '2026-12-10', text: '早上、晚上各嘔吐 1 次；晚餐吃一半。' },
  ],
  trends: ['嘔吐由每日 1 次增為 2 次', '12/10 食量減少約一半'],
  questions: ['需要做哪些檢查？', '這幾天飲食要怎麼調整？', '出現什麼狀況要馬上回診？'],
};

export const demoAftercare: Aftercare = {
  medications: [
    { name: '（示範）胃腸藥 A', dose: '1/2 顆', times: ['08:00', '20:00'], days: 5, notes: '飯後餵' },
    { name: '（示範）止吐藥 B', dose: '0.5 ml', times: ['08:00'], days: 3, notes: '' },
  ],
  followUpDate: '2026-12-17',
  watchList: ['每天嘔吐次數', '食量與喝水量', '排便狀況'],
};
