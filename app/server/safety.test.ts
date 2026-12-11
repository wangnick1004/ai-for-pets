import { describe, expect, it } from 'vitest';
import { filterDeep, filterText, REPLACEMENT } from './safety';

describe('規則層', () => {
  it('替換診斷式用語並計數', () => {
    const r = filterText('疑似確診腎臟病，需要治療');
    expect(r.hits).toBe(2);
    expect(r.text).not.toMatch(/確診|治療/);
    expect(r.text).toContain(REPLACEMENT);
  });

  it('「診斷為」只算一次', () => {
    expect(filterText('診斷為毛球症').hits).toBe(1);
  });

  it('觀察描述原樣保留', () => {
    const s = '早上 7 點嘔吐 1 次，有毛球，晚餐吃一半';
    expect(filterText(s)).toEqual({ text: s, hits: 0 });
  });

  it('遞迴處理巢狀物件與陣列', () => {
    const r = filterDeep({ a: ['保證有效', { b: '精神正常' }], n: 3, z: null });
    expect(r.hits).toBe(1);
    expect(r.value).toEqual({ a: [`${REPLACEMENT}有效`, { b: '精神正常' }], n: 3, z: null });
  });
});
