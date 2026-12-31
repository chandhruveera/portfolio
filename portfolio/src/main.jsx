import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, Check, CircleCheck, ClipboardCheck, Copy, Download, GraduationCap, HardHat, HeartPulse, Mic, ReceiptText, ShoppingBag, Sprout } from 'lucide-react';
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
  return <button className="btn" onClick={copy}>{state === 'Copied' ? <Check size={18} /> : <Copy size={18} />}<span aria-live="polite">{state || children}</span></button>;
}

function Matcher() {
  const [jd, setJd] = useState('');
  const { hits, gaps } = useMemo(() => ({
    hits: new Set(Object.values(skills).flat().filter(([, re]) => re.test(jd)).map(([n]) => n)),
    gaps: others.filter(([, re]) => re.test(jd)).map(([n]) => n),
  }), [jd]);
  const active = jd.trim().length > 0;
  const total = hits.size + gaps.length;

  return <section className="band cream" id="match"><div className="wrap match">
    <div>
      <h2>Paste Your Job Post, See the <em>Match</em></h2>
      <p>Skills from my résumé light up when your post asks for them. Anything it asks for that I haven’t listed is shown too.</p>
      <label htmlFor="jd">Job description</label>
      <textarea id="jd" rows="8" value={jd} onChange={e => setJd(e.target.value)} placeholder="Paste the requirements here" />
      <div className="acts">
        <button className="btn" onClick={() => setJd(sampleJD)}>Try a sample</button>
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

const Waves = ({ at }) => <svg className={'waves ' + at} viewBox="0 0 200 200" aria-hidden="true">
  <clipPath id={'c-' + at}><circle cx="100" cy="100" r="98" /></clipPath>
  <g clipPath={`url(#c-${at})`}>{[...Array(14)].map((_, i) => <path key={i} d={`M0 ${i * 15 + 4}q25 -9 50 0t50 0t50 0t50 0`} />)}</g>
</svg>;
const Dots = ({ at }) => <i className={'dots ' + at} aria-hidden="true" />;

const built = [
  ['Education', 'SchoolChimes', GraduationCap], ['Healthcare', 'MediYoga', HeartPulse], ['Online exams', 'Happy Testing', ClipboardCheck], ['Business', 'Invoices and payments', ReceiptText],
  ['Voice calling', 'Group voice messages', Mic], ['Construction', 'Own project, in testing', HardHat], ['Agriculture', 'Own project, AgriMithra', Sprout], ['Marketplace', 'Own project, on hold', ShoppingBag],
];

function App() {
  return <>
    <div className="sky">
      <header className="top band"><div className="wrap">
        <a href="#top" className="brand"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" /><path d="M27 15a9 9 0 1 0 0 10" /></svg>Chandhru V</a>
        <nav aria-label="Main"><a href="#work">Work</a><a href="#match">Skills match</a><a href="#career">Career</a><a className="btn" href="#contact">Hire me</a></nav>
      </div></header>
      <section className="hero band" id="top">
        <Waves at="left" /><Waves at="right" />
        <div className="wrap">
          <div className="intro">
            <p className="pill">Senior iOS Engineer, Chennai</p>
            <h1>iOS Apps That People <em>Rely</em> On</h1>
            <p>I’m Chandhru. I work on SchoolChimes, the app 200,000+ students, teachers and parents use across 900+ schools.</p>
            <div className="acts"><a className="btn" href={me.resume} download><Download size={18} />Get résumé</a><a className="go-to" href="#work">See my work <ArrowRight size={20} /></a></div>
          </div>
          <div className="art"><svg className="curl" viewBox="0 0 170 70" aria-hidden="true"><path d="M164 26C130 4 96 6 88 28s24 28 26 8S62-2 14 52M12 28l2 25 25-5" /></svg><Scene /></div>
        </div>
      </section>
    </div>

    <main>
      <section className="band"><div className="wrap">
        <h2>What I’ve <em>Built</em></h2>
        <ul className="built">{built.map(([n, t, I]) => <li key={n}><span><I size={32} strokeWidth={1.8} /></span><div><b>{n}</b><p>{t}</p></div></li>)}</ul>
      </div></section>

      <section className="band lead" id="work"><div className="wrap">
        <div className="stack" aria-hidden="true"><div className="plates">
          <div><b>900+</b><span>schools</span></div><div><b>200,000+</b><span>users</span></div><div><b>80–90%</b><span>fewer crashes</span></div>
        </div></div>
        <div>
          <h2>SchoolChimes: Crash Rate Cut by <em>80–90%</em></h2>
          <p>An AI-enabled school ERP and communication app for 900+ schools. I own iOS module development and performance across the app at Savyasasy.</p>
          <ul className="ticks">
            <li><CircleCheck /><p><b>Stability.</b> Hardened exception handling and API integrations across the app.</p></li>
            <li><CircleCheck /><p><b>Daily-use modules.</b> Communication, attendance, homework, announcements and performance tracking.</p></li>
            <li><CircleCheck /><p><b>Real-time updates.</b> Firebase Realtime Database and APNs for instant sync and push.</p></li>
            <li><CircleCheck /><p><b>Speed.</b> Faster screens with large data, and automation that cuts teachers’ manual work.</p></li>
          </ul>
          <p className="meta">Swift, Firebase Realtime Database, APNs, REST APIs</p>
        </div>
      </div></section>

      <section className="band night phones"><Waves at="tl" /><Waves at="br" /><Dots at="tr" /><Dots at="bl" /><div className="wrap">
        <Phone />
        <div>
          <h2>Open My <em>Apps</em></h2>
          <p>Tap an icon on the phone to try a concept version of each app I’ve worked on.</p>
          <ul className="ticks">
            <li><CircleCheck /><p>Answer an exam question</p></li><li><CircleCheck /><p>Check in a patient</p></li><li><CircleCheck /><p>Record a group voice call</p></li>
          </ul>
        </div>
      </div></section>

      <section className="band"><div className="wrap">
        <h2>Also <em>Shipped</em></h2>
        <div className="cases">{work.map(w => <article key={w.id}>
          <h3>{w.name}</h3><p className="kind">{w.kind}</p><p>{w.text}</p>
          <ul>{w.points.map(p => <li key={p}>{p}</li>)}</ul>
          <p className="meta">{w.where}<br />{w.tech}</p>
        </article>)}</div>
      </div></section>

      <Matcher />

      <section className="band" id="brief"><div className="wrap brief">
        <div><h2>The 30‑Second <em>Version</em></h2><p>Everything you need for a first screen. Copy it straight into your ATS, an email or a chat.</p><CopyButton text={summary}>Copy summary</CopyButton></div>
        <dl>{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div></section>

      <section className="band after" id="career"><div className="wrap split">
        <div><h2>Career and <em>Education</em></h2>
          <ol className="jobs">{jobs.map(([d, r, c]) => <li key={r}><span>{d}</span><div><b>{r}</b><p>{c}</p></div></li>)}</ol></div>
        <div><h2>On My Own <em>Time</em></h2>
          <ul className="side">{side.map(([n, s, t]) => <li key={n}><div><b>{n}</b><span>{s}</span></div><p>{t}</p></li>)}</ul></div>
      </div></section>
    </main>

    <footer id="contact">
      <div className="band night end"><Waves at="tl" /><Waves at="br" /><Dots at="tr" /><Dots at="bl" /><div className="wrap">
        <h2>Have an iOS <em>Role</em> in Mind?</h2>
        <p>Email or call me, or connect on LinkedIn.</p>
        <a className="btn" href={'mailto:' + me.email}>{me.email}</a>
        <div className="links"><a href={me.tel}>{me.phone}</a><a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={17} /></a></div>
      </div></div>
      <div className="band pair"><div className="wrap">
        <article><div><h3>For Recruiters</h3><p>Take the two-page résumé to your shortlist.</p><a className="btn" href={me.resume} download>Download résumé</a></div>
          <svg viewBox="0 0 170 180" aria-hidden="true"><path fill="#fbe9dc" d="M20 70C30 10 140 0 160 70s-20 110-80 104S10 130 20 70z" /><g transform="rotate(-7 85 90)"><rect x="42" y="26" width="88" height="124" rx="8" fill="#c9601a" /><rect x="36" y="20" width="88" height="124" rx="8" fill="#fff" stroke="#1b100c" strokeWidth="3" /><circle cx="58" cy="46" r="11" fill="#dd8231" /><path stroke="#1b100c" strokeWidth="5" strokeLinecap="round" d="M78 41h32M78 52h20" /><path stroke="#e3c4b1" strokeWidth="5" strokeLinecap="round" d="M50 76h58M50 90h58M50 104h42M50 118h52" /></g><circle cx="126" cy="136" r="21" fill="#1b100c" /><path fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" d="M126 126v19M117 137l9 9 9-9" /></svg></article>
        <article><div><h3>For Hiring Managers</h3><p>See how my skills line up with your job post.</p><a className="btn" href="#match">Check the match</a></div>
          <svg viewBox="0 0 170 180" aria-hidden="true"><path fill="#fbe9dc" d="M14 96C4 30 90-4 134 26s40 130-30 144S22 150 14 96z" /><rect x="48" y="22" width="74" height="136" rx="16" fill="#1b100c" /><rect x="54" y="28" width="62" height="124" rx="11" fill="#fff" /><rect x="73" y="33" width="24" height="7" rx="4" fill="#1b100c" />{[52, 78, 104].map((y, i) => <g key={y}><rect x="60" y={y} width="50" height="20" rx="6" fill={i === 1 ? '#fbe9dc' : '#dd8231'} /><path fill="none" stroke={i === 1 ? '#dd8231' : '#fff'} strokeWidth="3" strokeLinecap="round" d={`M66 ${y + 10}l4 4 6-8M84 ${y + 10}h18`} /></g>)}<circle cx="124" cy="122" r="22" fill="#fbe9dc99" stroke="#1b100c" strokeWidth="5" /><path stroke="#1b100c" strokeWidth="8" strokeLinecap="round" d="M140 139l16 17" /></svg></article>
      </div><p className="sign">Chandhru V, Chennai, Tamil Nadu</p></div>
    </footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
