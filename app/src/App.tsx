import { useEffect, useState } from 'react';
import Disclaimer from './components/Disclaimer';
import AftercarePage from './pages/Aftercare';
import NotePage from './pages/Note';
import SummaryPage from './pages/Summary';
import { PET } from './seed';

const TABS = [
  { id: 'note', label: '隨手記' },
  { id: 'summary', label: '看診摘要' },
  { id: 'aftercare', label: '診後照護' },
] as const;
type Tab = (typeof TABS)[number]['id'];

export default function App() {
  const [tab, setTab] = useState<Tab>('note');
  const [mode, setMode] = useState<string>('');

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((j) => setMode(j.mode))
      .catch(() => setMode('offline'));
  }, []);

  return (
    <div className="app">
      <header className="no-print">
        <h1>PawNote</h1>
        <span className="pet">
          {PET.name}・{PET.species}・{PET.age} 歲
        </span>
        {mode === 'demo' && <span className="badge">示範模式</span>}
      </header>
      <main>
        {tab === 'note' && <NotePage />}
        {tab === 'summary' && <SummaryPage />}
        {tab === 'aftercare' && <AftercarePage />}
        <Disclaimer />
      </main>
      <nav className="tabs no-print">
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
