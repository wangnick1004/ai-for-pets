import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Aftercare, ApiResult, NoteEntry, Observation, VisitSummary } from '../shared/types';
import { demoAftercare, demoNote, demoSummary } from './demo';
import { generateJson, hasKey, type MediaPart } from './gemini';
import { filterDeep } from './safety';
import { AFTERCARE_PROMPT, aftercareSchema, NOTE_PROMPT, noteSchema, SUMMARY_PROMPT, summarySchema } from './schemas';

const app = express();
app.use(express.json({ limit: '20mb' }));

const mode = (): 'gemini' | 'demo' => (hasKey() ? 'gemini' : 'demo');

function send<T>(res: express.Response, data: T) {
  const { value, hits } = filterDeep(data);
  const body: ApiResult<T> = { data: value, filtered: hits, mode: mode() };
  res.json(body);
}

function parseMedia(list: unknown): MediaPart[] {
  if (!Array.isArray(list)) return [];
  return list.flatMap((dataUrl) => {
    const m = /^data:((image|audio)\/[\w.+-]+)(;[^,]*)?;base64,(.+)$/.exec(String(dataUrl));
    return m ? [{ kind: m[2] as 'image' | 'audio', mimeType: m[1], data: m[4] }] : [];
  });
}

app.get('/api/health', (_req, res) => res.json({ ok: true, mode: mode() }));

// 隨手記：文字／語音／照片 → 結構化觀察
app.post('/api/note', async (req, res, next) => {
  try {
    const { text = '', media = [], now = new Date().toISOString() } = req.body ?? {};
    if (!hasKey()) return send(res, demoNote(text, now));
    const out = await generateJson<{ transcript: string; observations: Observation[] }>({
      system: NOTE_PROMPT,
      text: `現在時間：${now}\n飼主輸入：${text || '（見附件）'}`,
      media: parseMedia(media),
      schema: noteSchema,
    });
    send(res, out);
  } catch (e) {
    next(e);
  }
});

// 看診摘要：多筆紀錄 → 一頁摘要
app.post('/api/summary', async (req, res, next) => {
  try {
    const entries: NoteEntry[] = req.body?.entries ?? [];
    if (!hasKey()) return send(res, demoSummary);
    const records = entries.map(({ attachments: _a, ...rest }) => rest);
    const out = await generateJson<VisitSummary>({
      system: SUMMARY_PROMPT,
      text: `寵物：${req.body?.pet ?? '未提供'}\n觀察紀錄（JSON）：\n${JSON.stringify(records)}`,
      schema: summarySchema,
    });
    send(res, out);
  } catch (e) {
    next(e);
  }
});

// 診後照護：藥袋／醫囑照片或錄音 → 用藥時程
app.post('/api/aftercare', async (req, res, next) => {
  try {
    const { text = '', media = [] } = req.body ?? {};
    if (!hasKey()) return send(res, demoAftercare);
    const out = await generateJson<Aftercare>({
      system: AFTERCARE_PROMPT,
      text: `今天日期：${new Date().toISOString().slice(0, 10)}\n補充說明：${text || '無'}`,
      media: parseMedia(media),
      schema: aftercareSchema,
    });
    send(res, out);
  } catch (e) {
    next(e);
  }
});

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'AI 整理失敗，請稍後再試' });
});

if (process.env.NODE_ENV === 'production') {
  const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

const port = Number(process.env.PORT) || 8787;
app.listen(port, () => console.log(`PawNote API on :${port}（${mode() === 'gemini' ? 'Gemini' : '示範模式：未設定 GEMINI_API_KEY'}）`));
