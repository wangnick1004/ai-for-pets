// 虛構示範資料：9 歲的貓「小橘」
import type { NoteEntry } from '../shared/types';

export const PET = { name: '小橘', species: '貓', age: 9 };

export const SEED_ENTRIES: NoteEntry[] = [
  {
    id: 'seed-1',
    rawText: '早上七點吐了一次，裡面有毛球，早餐有吃完',
    attachments: [],
    occurredAt: '2026-12-08T07:00',
    symptom: '嘔吐，嘔吐物有毛團',
    count: 1,
    appetite: '早餐吃完',
    water: null,
    excretion: null,
    energy: '正常',
  },
  {
    id: 'seed-2',
    rawText: '晚上又吐一次，今天喝水好像比較多',
    attachments: [],
    occurredAt: '2026-12-09T21:30',
    symptom: '嘔吐',
    count: 1,
    appetite: null,
    water: '比平常多',
    excretion: null,
    energy: '正常',
  },
  {
    id: 'seed-3',
    rawText: '早上跟晚上各吐一次，晚餐只吃一半，便便正常',
    attachments: [],
    occurredAt: '2026-12-10T19:00',
    symptom: '嘔吐（早、晚各 1 次）',
    count: 2,
    appetite: '晚餐吃一半',
    water: null,
    excretion: '排便正常',
    energy: '正常',
  },
];
