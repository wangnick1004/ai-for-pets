import { useState } from 'react';
import type { NoteEntry, VisitSummary } from '../../shared/types';
import { post } from '../api';
import { PET, SEED_ENTRIES } from '../seed';
import { useStored } from '../storage';

export default function SummaryPage() {
  const [entries] = useStored<NoteEntry[]>('entries', SEED_ENTRIES);
  const dates = entries.map((e) => e.occurredAt.slice(0, 10)).sort();
  const [from, setFrom] = useState(dates[0] ?? '');
  const [to, setTo] = useState(dates.at(-1) ?? '');
  const [summary, setSummary] = useStored<VisitSummary | null>('summary', null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const picked = entries.filter((e) => {
    const d = e.occurredAt.slice(0, 10);
    return d >= from && d <= to;
  });

  async function generate() {
    setBusy(true);
    setError('');
    try {
      const { data } = await post<VisitSummary>('/api/summary', {
        pet: `${PET.name}，${PET.species}，${PET.age} 歲`,
        entries: picked,
      });
      setSummary(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <h2 className="no-print">看診摘要</h2>
      <div className="row no-print">
        <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        <span>到</span>
        <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
      </div>
      <button className="btn no-print" disabled={busy || picked.length === 0} onClick={generate}>
        {busy ? 'AI 整理中…' : `產生摘要（${picked.length} 筆紀錄）`}
      </button>
      {error && <p className="error">{error}</p>}

      {summary && (
        <article className="summary">
          <h2>
            看診摘要：{PET.name}（{PET.species}，{PET.age} 歲）
          </h2>
          <p className="muted">
            期間 {from} 至 {to}・飼主自行記錄
          </p>
          <p>{summary.overview}</p>
          <h3>時間軸</h3>
          <table>
            <tbody>
              {summary.timeline.map((t) => (
                <tr key={t.date}>
                  <th>{t.date.slice(5)}</th>
                  <td>{t.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>變化趨勢</h3>
          <ul>{summary.trends.map((t) => <li key={t}>{t}</li>)}</ul>
          <h3>想問醫生的問題</h3>
          <ol>{summary.questions.map((q) => <li key={q}>{q}</li>)}</ol>
          <button className="btn secondary no-print" onClick={() => window.print()}>
            列印／存成 PDF
          </button>
        </article>
      )}
    </section>
  );
}
