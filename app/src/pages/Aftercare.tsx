import { useState } from 'react';
import type { Aftercare } from '../../shared/types';
import { post } from '../api';
import MediaInput from '../components/MediaInput';
import { useStored } from '../storage';

export default function AftercarePage() {
  const [plan, setPlan] = useStored<Aftercare | null>('aftercare', null);
  const [done, setDone] = useStored<Record<string, boolean>>('aftercare-done', {});
  const [media, setMedia] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function generate() {
    setBusy(true);
    setError('');
    try {
      const { data } = await post<Aftercare>('/api/aftercare', { text, media });
      setPlan(data);
      setDone({});
      setMedia([]);
      setText('');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const doses = (plan?.medications ?? [])
    .flatMap((m) => m.times.map((t) => ({ key: `${today}|${m.name}|${t}`, time: t, med: m })))
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <section>
      <h2>診後照護</h2>
      <p className="muted">拍下藥袋或醫囑單；錄下醫師說明前請先徵得同意。</p>
      <MediaInput media={media} onChange={setMedia} />
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="補充說明（可留白）" rows={2} />
      <button className="btn" disabled={busy || (media.length === 0 && !text)} onClick={generate}>
        {busy ? 'AI 整理中…' : '整理成照護計畫'}
      </button>
      {error && <p className="error">{error}</p>}

      {plan && (
        <>
          <h3>今天的餵藥提醒</h3>
          <ul className="checklist">
            {doses.map((d) => (
              <li key={d.key}>
                <label>
                  <input type="checkbox" checked={!!done[d.key]} onChange={(e) => setDone({ ...done, [d.key]: e.target.checked })} />
                  <time>{d.time}</time> {d.med.name} {d.med.dose}
                  {d.med.notes && <small>（{d.med.notes}）</small>}
                </label>
              </li>
            ))}
          </ul>
          <h3>用藥時程</h3>
          <table>
            <thead>
              <tr><th>藥名</th><th>劑量</th><th>時間</th><th>天數</th></tr>
            </thead>
            <tbody>
              {plan.medications.map((m) => (
                <tr key={m.name}>
                  <td>{m.name}</td><td>{m.dose}</td><td>{m.times.join('、')}</td><td>{m.days ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {plan.followUpDate && <p className="followup">回診日：<strong>{plan.followUpDate}</strong></p>}
          <h3>回家要觀察</h3>
          <ul>{plan.watchList.map((w) => <li key={w}>{w}</li>)}</ul>
        </>
      )}
    </section>
  );
}
