import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import Phone from './Phone';
import Scene from './Scene';
import { facts, jobs, me, others, sampleJD, side, skills, summary, work } from './data';
import './styles.css';

function CopyButton({ text, children }) {
  const [state, setState] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setState('Copied'); }
    catch { setState('Copy was blocked'); }
    setTimeout(() => setState(''), 2200);
  };
  return <button className="btn line" onClick={copy}>{state === 'Copied' ? <Check size={18} /> : <Copy size={18} />}<span aria-live="polite">{state || children}</span></button>;
}

function Matcher() {
  const [jd, setJd] = useState('');
  const { hits, gaps } = useMemo(() => ({
    hits: new Set(Object.values(skills).flat().filter(([, re]) => re.test(jd)).map(([n]) => n)),
    gaps: others.filter(([, re]) => re.test(jd)).map(([n]) => n),
  }), [jd]);
  const active = jd.trim().length > 0;
  const total = hits.size + gaps.length;

  return <section className="band ink" id="match"><div className="wrap match">
    <div>
      <h2>Paste your job description. See the match.</h2>
      <p>Skills from my résumé light up when your post asks for them. Anything it asks for that I haven’t listed is shown too.</p>
      <label htmlFor="jd">Job description</label>
      <textarea id="jd" rows="8" value={jd} onChange={e => setJd(e.target.value)} placeholder="Paste the requirements here" />
      <div className="acts">
        <button className="btn hot" onClick={() => setJd(sampleJD)}>Try a sample</button>
        {active && <button className="btn line" onClick={() => setJd('')}>Clear</button>}
      </div>
      <p className="fine">A keyword check that runs in your browser. Nothing you paste is sent anywhere.</p>
    </div>
    <div className={active ? 'skills on' : 'skills'}>
      <div className="result" role="status">
        {!active ? <strong>My full toolkit</strong>
          : total === 0 ? <strong>No known iOS skills found in that text yet</strong>
          : <><strong>{hits.size} of {total} skills matched</strong>{gaps.length > 0 && <span>Not on my résumé: {gaps.join(', ')}</span>}</>}
      </div>
      {Object.entries(skills).map(([group, list]) => <div className="group" key={group}><h3>{group}</h3>
        <ul>{list.map(([n]) => <li key={n} className={hits.has(n) ? 'hit' : ''}>{hits.has(n) && <Check size={14} aria-label="Matched:" />}{n}</li>)}</ul>
      </div>)}
    </div>
  </div></section>;
}

function App() {
  return <>
    <header className="top band"><div className="wrap">
      <a href="#top" className="brand">Chandhru V</a>
      <nav aria-label="Main"><a href="#work">Work</a><a href="#match">Skills match</a><a href="#career">Career</a><a href="#contact">Contact</a></nav>
    </div></header>

    <main>
      <section className="hero band" id="top"><Scene /><div className="wrap">
        <div className="intro">
          <h1>I build iOS apps that schools, clinics and exam halls run on.</h1>
          <p>I’m Chandhru, a senior iOS engineer in Chennai. I work on SchoolChimes, the app 200,000+ students, teachers and parents use across 900+ schools.</p>
          <div className="acts">
            <a className="btn solid" href={me.resume} download><Download size={18} />Get résumé</a>
            <a className="btn line" href={'mailto:' + me.email}><Mail size={18} />Email me</a>
          </div>
        </div>
        <Phone />
      </div></section>

      <section className="band" id="brief"><div className="wrap brief">
        <div><h2>The 30‑second version</h2><p>Everything you need for a first screen. Copy it straight into your ATS, an email or a chat.</p><CopyButton text={summary}>Copy summary</CopyButton></div>
        <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div></section>

      <section className="band lead" id="work"><div className="wrap">
        <div className="leadtop"><div><h2>SchoolChimes</h2><p>An AI-enabled school ERP and communication app. I own iOS module development and performance across the app.</p></div>
          <p className="meta">Savyasasy, Nov 2024 – present<br />Swift, Firebase Realtime Database, APNs, REST APIs</p></div>
        <div className="big">
          <div><strong>80–90%</strong><p>lower crash rate, from hardened exception handling and API integrations</p></div>
          <div><strong>200,000+</strong><p>people on the platform: students, teachers and parents</p></div>
          <div><strong>900+</strong><p>schools running day-to-day operations on it</p></div>
        </div>
        <ul className="three">
          <li><b>Daily-use modules.</b> Communication, attendance, homework, announcements and student performance tracking.</li>
          <li><b>Real-time by default.</b> Firebase Realtime Database and APNs deliver instant updates, push and activity sync.</li>
          <li><b>Faster screens, less admin.</b> Optimized rendering and large-data handling, plus automation that cuts teachers’ manual work.</li>
        </ul>
      </div></section>

      <section className="band"><div className="wrap">
        <h2>Also shipped</h2>
        <div className="cases">{work.map(w => <article key={w.id}>
          <h3>{w.name}</h3><p className="kind">{w.kind}</p><p>{w.text}</p>
          <ul>{w.points.map(p => <li key={p}>{p}</li>)}</ul>
          <p className="meta">{w.where}<br />{w.tech}</p>
        </article>)}</div>
      </div></section>

      <Matcher />

      <section className="band" id="career"><div className="wrap split">
        <div><h2>Career and education</h2>
          <ol className="jobs">{jobs.map(([d, r, c]) => <li key={r}><span>{d}</span><div><b>{r}</b><p>{c}</p></div></li>)}</ol></div>
        <div><h2>On my own time</h2>
          <ul className="side">{side.map(([n, s, t]) => <li key={n}><div><b>{n}</b><span>{s}</span></div><p>{t}</p></li>)}</ul></div>
      </div></section>
    </main>

    <footer className="band end" id="contact"><div className="wrap">
      <h2>Hiring an iOS engineer? Let’s talk.</h2>
      <ul>
        <li><a href={'mailto:' + me.email}><span>Email</span><b>{me.email}</b><ArrowUpRight /></a></li>
        <li><a href={me.tel}><span>Phone</span><b>{me.phone}</b><ArrowUpRight /></a></li>
        <li><a href={me.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><b>chandhru-veeramalai</b><ArrowUpRight /></a></li>
        <li><a href={me.resume} download><span>Résumé</span><b>Download the PDF</b><Download /></a></li>
      </ul>
      <p>Chandhru V, Chennai, Tamil Nadu</p>
    </div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
