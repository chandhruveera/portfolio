import React, { useEffect, useRef, useState } from 'react';
import { Bell, BookOpen, CalendarCheck, Check, ClipboardCheck, FileText, HeartPulse, Mail, Megaphone, Mic, Phone as Call, ReceiptText, School, Users } from 'lucide-react';
import { me } from './data';
import './phone.css';

const Row = ({ icon: I, title, sub, end }) => (
  <div className="row">{I && <I size={18} />}<div><b>{title}</b><small>{sub}</small></div>{end && <em>{end}</em>}</div>
);

function SchoolScreen() {
  return <>
    <h4>Good morning</h4>
    <div className="tile"><small>Class 8B attendance</small><strong>38 of 40</strong><div className="bar"><i style={{ width: '95%' }} /></div></div>
    <Row icon={BookOpen} title="Maths homework" sub="Due tomorrow" end="New" />
    <Row icon={Megaphone} title="Sports day" sub="Notice to all parents" />
    <Row icon={ClipboardCheck} title="Term results" sub="Ready to view" />
  </>;
}
function ExamScreen() {
  const [pick, setPick] = useState(null);
  const [sent, setSent] = useState(false);
  return <>
    <h4>Question 4 of 20</h4>
    <p>Which Swift type protects its own state from data races?</p>
    {['struct', 'enum', 'actor', 'protocol'].map(o => (
      <button key={o} className="opt" aria-pressed={pick === o} disabled={sent} onClick={() => setPick(o)}>{o}{pick === o && <Check size={16} />}</button>
    ))}
    <button className="go" disabled={!pick || sent} onClick={() => setSent(true)}>
      {sent ? (pick === 'actor' ? 'Correct' : 'It’s actor') : 'Submit answer'}
    </button>
  </>;
}
function ClinicScreen() {
  const [inRoom, setIn] = useState(false);
  return <>
    <h4>Today’s clinic</h4>
    <div className="tile"><small>Next, 10:30</small><strong>Patient A</strong><button className="go" onClick={() => setIn(!inRoom)}>{inRoom ? 'Checked in' : 'Check in'}</button></div>
    <Row icon={CalendarCheck} title="Patient B" sub="11:00, follow-up" />
    <Row icon={CalendarCheck} title="Patient C" sub="11:30, first visit" />
    <Row icon={FileText} title="Letter to sign" sub="Digital signature" end="1" />
  </>;
}
function BusinessScreen() {
  const [paid, setPaid] = useState(false);
  return <>
    <h4>Invoices</h4>
    <div className="tile"><small>Invoice 102</small><strong>₹12,500</strong><button className="go" onClick={() => setPaid(!paid)}>{paid ? 'Paid' : 'Mark as paid'}</button></div>
    <Row icon={ReceiptText} title="Invoice 101" sub="₹8,000" end="Paid" />
    <Row icon={ReceiptText} title="Office supplies" sub="Expense, ₹1,200" />
  </>;
}
function VoiceScreen() {
  const [on, setOn] = useState(false);
  return <>
    <h4>New voice call</h4>
    <Row icon={Users} title="Customer group" sub="24 people" />
    <div className={on ? 'wave on' : 'wave'}>{[30, 60, 45, 90, 55, 100, 40, 75, 50, 85, 35, 60].map((h, i) => <i key={i} style={{ height: h + '%', animationDelay: i * 70 + 'ms' }} />)}</div>
    <button className="rec" aria-pressed={on} aria-label={on ? 'Stop recording demo' : 'Start recording demo'} onClick={() => setOn(!on)}><Mic size={28} /></button>
    <p className="mid">{on ? 'Recording…' : 'Tap to record'}</p>
  </>;
}

const apps = [
  { id: 'school', name: 'SchoolChimes', icon: School, color: '#1766d6', Screen: SchoolScreen, line: 'SchoolChimes: iOS module development and performance, 200,000+ users.' },
  { id: 'exam', name: 'Happy Testing', icon: ClipboardCheck, color: '#6a3fc4', Screen: ExamScreen, line: 'Happy Testing: exam creation, delivery and evaluation on iOS.' },
  { id: 'clinic', name: 'MediYoga', icon: HeartPulse, color: '#c22a5b', Screen: ClinicScreen, line: 'MediYoga: patient, doctor and front-office apps.' },
  { id: 'biz', name: 'Business', icon: ReceiptText, color: '#0c7264', Screen: BusinessScreen, line: 'Business Management: a Flutter tool built solo.' },
  { id: 'voice', name: 'Voice Call', icon: Mic, color: '#a84300', Screen: VoiceScreen, line: 'Voice Calling: record once, call the whole group.' },
];

// Stacked layers that give the phone a solid side when it is tilted.
const Edges = () => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => <i key={n} className="edge" style={{ transform: `translateZ(${-n * 2.5}px)` }} />);

export default function Phone() {
  const [open, setOpen] = useState(null);
  const [now, setNow] = useState(() => new Date());
  const last = useRef(null);
  const home = useRef(null);
  const app = apps.find(a => a.id === open);

  useEffect(() => { const t = setInterval(() => setNow(new Date()), 10000); return () => clearInterval(t); }, []);
  useEffect(() => { if (open) home.current?.focus({ preventScroll: true }); }, [open]);
  const close = () => { setOpen(null); last.current?.focus({ preventScroll: true }); };
  const launch = (id, i, e) => {
    last.current = e.currentTarget;
    e.currentTarget.closest('.screen').style.setProperty('--from', `${20 + (i % 3) * 30}% ${i < 3 ? 40 : 56}%`);
    setOpen(id);
  };

  return <div className="stage">
    <div className="duo">
    <div className="phone back" aria-hidden="true" inert><Edges /><div className="screen">
      <div className="status dark"><span>9:41</span><i className="island" /><span className="batt"><i /></span></div>
      <div className="app" style={{ '--c': '#1766d6' }}><header><School size={18} />SchoolChimes</header><div className="body"><SchoolScreen /></div></div>
    </div></div>
    <div className={app ? 'phone flat' : 'phone'} onKeyDown={e => e.key === 'Escape' && open && close()}>
      <Edges />
      <div className="screen">
        <div className={app ? 'status dark' : 'status'}><span>{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span><i className="island" /><span className="batt"><i /></span></div>
        <div className="home" inert={!!app}>
          <div className="widgets">
            <div><small>Across</small><strong>900+</strong><span>schools</span></div>
            <div><small>Crashes cut</small><strong>80–90%</strong><span>SchoolChimes</span></div>
          </div>
          <div className="icons">{apps.map((a, i) => (
            <button key={a.id} onClick={e => launch(a.id, i, e)}><span style={{ background: a.color }}><a.icon size={27} /></span>{a.name}</button>
          ))}</div>
          <div className="hint"><Bell size={16} /> Tap an app to open it</div>
          <div className="dock">
            <a href={me.tel} aria-label="Call Chandhru" style={{ background: '#177a36' }}><Call size={25} /></a>
            <a href={'mailto:' + me.email} aria-label="Email Chandhru" style={{ background: '#1766d6' }}><Mail size={25} /></a>
            <a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" style={{ background: '#0a66c2' }}><b>in</b></a>
            <a href={me.resume} download aria-label="Download résumé" style={{ background: '#1b100c' }}><FileText size={25} /></a>
          </div>
        </div>
        {app && <div className="app" key={app.id} style={{ '--c': app.color }}>
          <header><app.icon size={18} />{app.name}</header>
          <div className="body"><app.Screen /></div>
          <button className="homebar" ref={home} onClick={close} aria-label="Back to home screen"><i /></button>
        </div>}
      </div>
    </div>
    </div>
    <p className="caption" aria-live="polite"><b>{app ? app.line : 'My home screen: the apps I’ve worked on.'}</b> Concept screens with sample data, not the production UI.</p>
  </div>;
}
