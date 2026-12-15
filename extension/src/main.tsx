import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ShieldCheck, ShieldAlert, RefreshCw, ExternalLink, Info, CircleHelp } from 'lucide-react';
import { assess } from './service';
import type { Assessment } from './types';
import './style.css';

function App() {
  const [domain, setDomain] = useState('');
  const [data, setData] = useState<Assessment|null>(null);
  const [busy, setBusy] = useState(false);
  const [reporting, setReporting] = useState(false);
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('not_delivered');
  const [description, setDescription] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');
  async function refresh(target = domain) {
    if (!target) return;
    setBusy(true);
    try { const next = await assess(target); setData(next); } finally { setBusy(false); }
  }
  async function submitReport(event: React.FormEvent) {
    event.preventDefault(); setMessage('');
    try {
      const response = await fetch('http://localhost:3000/api/reports', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ domain, category, description, evidenceUrl }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Report could not be submitted');
      setMessage('Report submitted as a community allegation. It is not treated as verified.'); setDescription(''); setEvidenceUrl('');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Report could not be submitted'); }
  }
  useEffect(() => { void chrome.tabs.query({ active: true, lastFocusedWindow: true }).then(tabs => {
    try { const h = new URL(tabs[0]?.url || '').hostname; setDomain(h); void refresh(h); } catch { setData(null); }
  }); }, []);
  const tone = !data ? 'neutral' : data.level === 'Caution' ? 'watch' : data.score === null ? 'neutral' : data.score < 25 ? 'good' : data.score < 50 ? 'watch' : data.score < 75 ? 'elevated' : 'high';
  return <main>
    <header><div className="brand"><span className="logo"><ShieldCheck size={22}/></span><div><b>Shopwise</b><small>SHOPPING SAFETY CHECKER</small></div></div><button className="icon" onClick={() => void refresh()} aria-label="Refresh" disabled={busy}><RefreshCw size={17} className={busy?'spin':''}/></button></header>
    <section className="site"><span className="eyebrow">CURRENT WEBSITE</span><strong title={domain}>{domain || 'No website detected'}</strong></section>
    {data ? <>
      <section className={`assessment ${tone}`}><div className="assess-head"><span className="state-icon">{tone==='good'?<ShieldCheck/>:tone==='neutral'?<CircleHelp/>:<ShieldAlert/>}</span><div><span className="eyebrow">OBSERVED RISK</span><h1>{data.level}</h1></div></div>
        <div className="score-row"><span>Estimated score</span><strong>{data.score === null ? '—' : `${data.score}/100`}</strong></div><div className="meter"><i style={{width:`${data.score ?? 0}%`}}/></div>
      </section>
      <section className="facts"><div><span>Evidence confidence</span><b>{data.confidence}</b></div><div><span>Security status</span><b>{data.security}</b></div><div><span>Community reports</span><b>{data.complaints} submitted</b></div><div><span>Last checked</span><b>{new Date(data.checkedAt).toLocaleString()}</b></div></section>
      {data.evidence && <section className={`evidence ${data.evidence.stale ? 'stale' : ''}`}><div className="evidence-heading"><ShieldAlert size={17}/><b>{data.evidence.stale ? 'Older negative feedback snapshot' : `${data.evidence.reportCount} negative reports found`}</b></div><p>{data.evidence.summary}</p><div className="evidence-links">{data.evidence.sources.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.name}<ExternalLink size={12}/></a>)}</div><small>Reviewed {new Date(`${data.evidence.checkedOn}T00:00:00`).toLocaleDateString()} · unverified reports</small></section>}
      <section className="note"><Info size={17}/><p>{data.demo ? (data.evidence ? 'Live reputation checks are not configured. This dated review snapshot is an allegation signal only; a numeric score is unavailable.' : 'Demo mode: no reputation providers are configured, so this result does not verify the site.') : data.explanation.join(' ')}</p></section>
      {data.sources.length > 0 && <section className="sources"><b>Sources checked</b>{data.sources.map(s=><span key={s}><ExternalLink size={13}/>{s}</span>)}</section>}
    </> : <section className="empty"><CircleHelp size={26}/><p>Open a shopping website to see its assessment.</p></section>}
    <button className="report-toggle" onClick={() => setReporting(!reporting)}><CircleHelp size={14}/>{reporting ? 'Close report form' : 'Report a problem'}</button>
    {reporting && <form className="report-form" onSubmit={submitReport}><label>What happened?<select value={category} onChange={e=>setCategory(e.target.value)}><option value="not_delivered">Product not delivered</option><option value="counterfeit">Fake or counterfeit product</option><option value="refund">Refund not received</option><option value="customer_service">Poor customer service</option><option value="misleading_ad">Misleading advertisement</option><option value="payment">Suspicious payment behavior</option><option value="other">Other</option></select></label><label>Description (optional)<textarea maxLength={1500} value={description} onChange={e=>setDescription(e.target.value)} placeholder="Share your experience without including personal or payment details."/></label><label>Evidence link (optional)<input type="url" maxLength={2048} value={evidenceUrl} onChange={e=>setEvidenceUrl(e.target.value)} placeholder="https://…"/></label><button type="submit" disabled={!domain}>Submit community report</button>{message && <p role="status">{message}</p>}</form>}
    <footer><span><Info size={14}/> Estimates are not proof of fraud or safety.</span><span>Privacy first</span></footer>
  </main>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
