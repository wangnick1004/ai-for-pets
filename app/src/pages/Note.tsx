import { useState } from 'react';
import type { NoteEntry, Observation } from '../../shared/types';
import { fmtTime, post } from '../api';
import MediaInput from '../components/MediaInput';
import { SEED_ENTRIES } from '../seed';
import { useStored } from '../storage';

const FIELDS: [keyof Observation, string][] = [
  ['appetite', '食慾'],
  ['water', '飲水'],
  ['excretion', '排泄'],
  ['energy', '精神'],
];

export default function NotePage() {
  const [entries, setEntries] = useStored<NoteEntry[]>('entries', SEED_ENTRIES);
  const [text, setText] = useState('');
  const [media, setMedia] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit() {
    setBusy(true);
    setError('');
    try {
      const now = new Date();
      const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString();
      const { data } = await post<{ transcript: string; observations: Observation[] }>('/api/note', { text, media, now: local });
      const photos = media.filter((m) => m.startsWith('data:image'));
      const added = data.observations.map((o, i) => ({
        ...o,
        id: `${Date.now()}-${i}`,
        rawText: text || data.transcript,
        attachments: i === 0 ? photos : [],
      }));
      setEntries([...entries, ...added]);
      setText('');
      setMedia([]);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const sorted = [...entries].sort((a, b) => b.occurredAt.localeCompare(a.occurredAt));

  return (
    <section>
      <h2>隨手記</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="例：早上七點吐一次，有毛球，晚上又吐，晚餐只吃一半"
        rows={3}
      />
      <MediaInput media={media} onChange={setMedia} />
      <button className="btn" disabled={busy || (!text && media.length === 0)} onClick={submit}>
        {busy ? 'AI 整理中…' : '送出並整理'}
      </button>
      {error && <p className="error">{error}</p>}

      <h3>時間軸</h3>
      <ol className="timeline">
        {sorted.map((e) => (
          <li key={e.id}>
            <time>{fmtTime(e.occurredAt)}</time>
            <div className="card">
              <strong>
                {e.symptom}
                {e.count != null && `（${e.count} 次）`}
              </strong>
              <dl>
                {FIELDS.filter(([k]) => e[k]).map(([k, label]) => (
                  <div key={k}>
                    <dt>{label}</dt>
                    <dd>{String(e[k])}</dd>
                  </div>
                ))}
              </dl>
              {e.attachments.map((a, i) => (
                <img key={i} src={a} alt="" className="attach" />
              ))}
              <button className="link" onClick={() => setEntries(entries.filter((x) => x.id !== e.id))}>刪除</button>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
