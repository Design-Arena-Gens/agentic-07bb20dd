'use client';

import { useMemo, useState } from 'react';
import { generateOutput, type InputParams } from '../lib/generator';

export default function HomePage() {
  const [mission, setMission] = useState<string>('Build a niche SEO site monetized by affiliates and a $39 template');
  const [difficulty, setDifficulty] = useState<InputParams['difficulty']>('Medium');
  const [ttf, setTtf] = useState<InputParams['ttf']>('14 days');
  const [budget, setBudget] = useState<InputParams['budget']>('$200');
  const [focus, setFocus] = useState<InputParams['focus']>('Mixed');
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<string>('');

  const kpis = useMemo(() => {
    return [
      { k: 'Difficulty', v: difficulty },
      { k: 'TTF$', v: ttf },
      { k: 'Budget', v: budget },
      { k: 'Focus', v: focus },
    ];
  }, [difficulty, ttf, budget, focus]);

  const onGenerate = async () => {
    setBusy(true);
    // Simulate processing time
    await new Promise((r) => setTimeout(r, 350));
    const text = generateOutput({ mission, difficulty, ttf, budget, focus });
    setOut(text);
    setBusy(false);
  };

  const onCopy = async () => {
    if (!out) return;
    await navigator.clipboard.writeText(out);
  };

  const onDownload = () => {
    if (!out) return;
    const blob = new Blob([out], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'capitalflow-mission.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="grid" style={{ marginTop: 16 }}>
      <section className="panel grid grid-2">
        <div>
          <div className="label">Mission</div>
          <textarea className="textarea" value={mission} onChange={(e) => setMission(e.target.value)} placeholder="Describe the income mission..." />
        </div>
        <div className="grid" style={{ alignContent: 'start' }}>
          <div>
            <div className="label">Settings</div>
            <div className="row">
              <select className="select" value={difficulty} onChange={(e) => setDifficulty(e.target.value as any)}>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
              <select className="select" value={ttf} onChange={(e) => setTtf(e.target.value as any)}>
                <option>7 days</option>
                <option>14 days</option>
                <option>30 days</option>
              </select>
            </div>
            <div className="row" style={{ marginTop: 8 }}>
              <select className="select" value={budget} onChange={(e) => setBudget(e.target.value as any)}>
                <option>None</option>
                <option>$50</option>
                <option>$200</option>
                <option>$1,000</option>
              </select>
              <select className="select" value={focus} onChange={(e) => setFocus(e.target.value as any)}>
                <option>Digital Products</option>
                <option>Affiliates</option>
                <option>Services</option>
                <option>Ads</option>
                <option>Mixed</option>
              </select>
            </div>
          </div>
          <div>
            <div className="label">Actions</div>
            <div className="row">
              <button className="button" onClick={onGenerate} disabled={busy}>{busy ? 'Generating...' : 'Generate Output'}</button>
              <button className="button secondary" onClick={onCopy} disabled={!out}>Copy</button>
              <button className="button secondary" onClick={onDownload} disabled={!out}>Download</button>
            </div>
          </div>
          <div>
            <div className="label">KPIs</div>
            <div className="kpi">
              {kpis.map((x) => (
                <div key={x.k}><div style={{ color: 'var(--muted)' }}>{x.k}</div><strong>{x.v}</strong></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="panel output" style={{ minHeight: 320 }}>
        {out ? (
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{out}</pre>
        ) : (
          <div style={{ color: 'var(--muted)' }}>Output will appear here. Use the generator to produce: Mission Summary, Plan, Assets, Automation Ideas, Revenue Projections, Quick Wins, Scaling, and Checklist. Module 1 (Content Creation Engine) is always active.</div>
        )}
      </section>
    </main>
  );
}
