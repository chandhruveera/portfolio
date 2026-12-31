import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Check, Copy, Download, Menu, Moon, Sun, X } from 'lucide-react';
import Stage from './Stage';
import { apps, education, facts, jobs, me, others, sampleJD, side, skills, summary } from './data';
import './styles.css';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm) document.documentElement.classList.add('anim');

const links = [['Experience', '#experience'], ['Projects', '#projects'], ['Skills', '#skills'], ['Contact', '#contact']];

// Follows the system until the visitor picks a theme; the choice is then remembered.
function ThemeButton() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name=theme-color]').content = theme === 'light' ? '#fbfcfe' : '#0b0c12';
  }, [theme]);
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: light)');
    const on = () => { let saved; try { saved = localStorage.getItem('theme'); } catch {} if (!saved) setTheme(mq.matches ? 'light' : 'dark'); };
    mq.addEventListener('change', on); return () => mq.removeEventListener('change', on);
  }, []);
  const next = theme === 'light' ? 'dark' : 'light';
  return <button className="icon theme" aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`} onClick={() => { setTheme(next); try { localStorage.setItem('theme', next); } catch {} }}>{theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}</button>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className={open ? 'top open' : 'top'} onKeyDown={e => e.key === 'Escape' && setOpen(false)}><div className="wrap">
    <a className="brand" href="#top">Chandhru V</a>
    <ThemeButton />
    <button className="icon menu" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav id="nav" aria-label="Main" onClick={() => setOpen(false)}>
      {links.map(([n, h]) => <a key={n} href={h}>{n}</a>)}
      <a className="btn small" href={me.resume} download><Download size={16} />Résumé</a>
    </nav>
  </div></header>;
}

function CopyButton({ text, children }) {
  const [state, setState] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setState('Copied'); }
    catch { setState('Copy was blocked'); }
    setTimeout(() => setState(''), 2200);
  };
  return <button className="btn line" onClick={copy}>{state === 'Copied' ? <Check size={18} /> : <Copy size={18} />}<span aria-live="polite">{state || children}</span></button>;
}

// Counts up once when it scrolls into view. The real value is in the HTML from the start.
function Count({ to, suffix }) {
  const ref = useRef(null), full = to.toLocaleString('en-US') + suffix;
  useEffect(() => {
    if (calm) return;
    const el = ref.current; let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now(), dec = to % 1 ? 1 : 0;
      const step = now => { const t = Math.min((now - t0) / 1400, 1), v = to * (1 - (1 - t) ** 4); el.textContent = t < 1 ? v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix : full; if (t < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <span ref={ref}>{full}</span>;
}

function Skills() {
  const [jd, setJd] = useState('');
  const { hits, gaps } = useMemo(() => ({
    hits: new Set(Object.values(skills).flat().filter(([, re]) => re.test(jd)).map(([n]) => n)),
    gaps: others.filter(([, re]) => re.test(jd)).map(([n]) => n),
  }), [jd]);
  const active = jd.trim().length > 0, total = hits.size + gaps.length;

  return <section className="band" id="skills"><div className="wrap">
    <h2 data-r>Skills</h2>
    <div className="match">
      <div className={active ? 'skills on' : 'skills'}>
        {Object.entries(skills).map(([group, list]) => <div className="group" key={group}><h3>{group}</h3>
          <ul>{list.map(([n]) => <li key={n} className={hits.has(n) ? 'hit' : ''}>{hits.has(n) && <Check size={14} aria-label="Matched:" />}{n}</li>)}</ul>
        </div>)}
      </div>
      <aside className="panel">
        <h3>Hiring? Compare with your job description</h3>
        <label htmlFor="jd">Paste the requirements and matching skills are highlighted.</label>
        <textarea id="jd" rows="7" value={jd} onChange={e => setJd(e.target.value)} />
        <div className="acts">
          <button className="btn line small" onClick={() => setJd(sampleJD)}>Try a sample</button>
          {active && <button className="btn line small" onClick={() => setJd('')}>Clear</button>}
        </div>
        <p className="result" role="status">{active && (total === 0 ? 'No known iOS skills found in that text yet.'
          : <><strong>{hits.size} of {total} skills matched.</strong>{gaps.length > 0 && <> Not on my résumé: {gaps.join(', ')}.</>}</>)}</p>
        <p className="fine">This runs in your browser. Nothing you paste is sent anywhere.</p>
      </aside>
    </div>
  </div></section>;
}

function useReveal() {
  useEffect(() => {
    if (calm) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-r]').forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);
}

function App() {
  useReveal();
  return <>
    <Header />
    <main id="top">
      <section className="hero wrap">
        <div className="intro">
          <h1>Chandhru <span>Veeramalai</span></h1>
          <p className="role">Senior iOS Engineer, Chennai</p>
          <p className="lead">I build and maintain production iOS apps in Swift, SwiftUI and UIKit for education, healthcare and business. I currently own iOS modules and performance on SchoolChimes.</p>
          <div className="acts"><a className="btn" href="#contact">Get in touch</a><a className="btn line" href={me.resume} download><Download size={18} />Download résumé</a></div>
        </div>
        <figure className="photo"><img src="./chandhru.webp" width="1000" height="1250" alt="Chandhru Veeramalai" fetchPriority="high" /><figcaption><i />Open to iOS roles</figcaption></figure>
        <dl className="facts">{facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.text || <Count to={f.to} suffix={f.suffix} />}</dd></div>)}</dl>
      </section>

      <section className="band" id="experience"><div className="wrap">
        <h2 data-r>Experience</h2>
        <ol className="jobs">{jobs.map(j => <li key={j.company} data-r>
          <p className="when">{j.dates}</p>
          <div><h3>{j.role}</h3><p className="where">{j.company}</p>
            <ul className="points">{j.points.map(p => <li key={p}>{p}</li>)}</ul>
            {j.note && <p className="award">{j.note}</p>}</div>
        </li>)}</ol>
      </div></section>

      <div id="projects"><Stage>
        <section className="chapter first"><div className="copy">
          <h2>Projects</h2><p className="big">Live apps and client projects for schools, exams, clinics and business. Scroll to go through each one.</p>
        </div></section>
        {apps.map(a => <section className="chapter" key={a.name}><div className="copy">
          <h3>{a.name}</h3><p className="big">{a.line}</p>
          <ul className="points">{a.points.map(p => <li key={p}>{p}</li>)}</ul>
          <p className="meta"><b>{a.tech}</b><br /><span className={a.live ? 'status live' : 'status'}>{a.status}</span>, {a.where}</p>
        </div></section>)}
      </Stage>
      <p className="note">App screens are concepts with sample data, not the production UI.</p></div>

      <section className="band"><div className="wrap">
        <h2 data-r>Independent projects</h2>
        <ul className="side">{side.map(([n, s, t]) => <li key={n} data-r><h3>{n}</h3><p>{t}</p><span>{s}</span></li>)}</ul>
      </div></section>

      <Skills />

      <section className="band" id="education"><div className="wrap">
        <h2 data-r>Education</h2>
        <ol className="jobs">{education.map(e => <li key={e.title} data-r><p className="when">{e.dates}</p><div><h3>{e.title}</h3><p className="where">{e.place}</p></div></li>)}</ol>
      </div></section>
    </main>
    <footer id="contact" className="band"><div className="wrap contact">
      <div><h2 data-r>Contact</h2><p className="lead">I’m open to iOS roles, full-time or contract. Email is the quickest way to reach me.</p>
        <div className="acts"><a className="btn" href={'mailto:' + me.email}>Email me</a><CopyButton text={summary}>Copy profile summary</CopyButton></div></div>
      <dl>
        <div><dt>Email</dt><dd><a href={'mailto:' + me.email}>{me.email}</a></dd></div>
        <div><dt>Phone</dt><dd><a href={me.tel}>{me.phone}</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href={me.linkedin} target="_blank" rel="noreferrer">chandhru-veeramalai <ArrowUpRight size={16} /></a></dd></div>
        <div><dt>Location</dt><dd>Chennai, Tamil Nadu</dd></div>
      </dl>
    </div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
