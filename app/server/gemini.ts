import { GoogleGenAI } from '@google/genai';

export interface MediaPart {
  kind: 'image' | 'audio';
  mimeType: string;
  data: string; // base64，不含 data: 前綴
}

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
let client: GoogleGenAI | null = null;

export const hasKey = () => Boolean(process.env.GEMINI_API_KEY);

/** 呼叫 Gemini，依 JSON Schema 回傳結構化結果。 */
export async function generateJson<T>(opts: {
  system: string;
  text: string;
  media?: MediaPart[];
  schema: object;
}): Promise<T> {
  client ??= new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const input = [
    { type: 'text' as const, text: opts.text },
    ...(opts.media ?? []).map((m) => ({ type: m.kind, data: m.data, mime_type: m.mimeType })),
  ];
  const interaction = await client.interactions.create({
    model: MODEL,
    system_instruction: opts.system,
    input,
    response_format: { type: 'text', mime_type: 'application/json', schema: opts.schema },
  });
  const out = (interaction as { output_text?: string }).output_text;
  if (!out) throw new Error('Gemini 沒有回傳內容');
  return JSON.parse(out) as T;
}
