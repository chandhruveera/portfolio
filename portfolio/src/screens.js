// Concept app screens painted for the 3D iPhone. Sample data, not production UI.
export const W = 780, H = 1690;
const TW = 1664, TH = 1200; // iPad, landscape
// Projects shown on an iPad, with the iPhone screen that sits beside it.
export const tablets = { exam: 'quiz', clinic: 'patient' };
const FONT = '-apple-system, BlinkMacSystemFont, "Space Grotesk", sans-serif';
const I = {
  bell: 'M10.3 21a2 2 0 0 0 3.4 0M3.3 15.3A1 1 0 0 0 4 17h16a1 1 0 0 0 .7-1.7C19.4 14 18 12.500 18 8A6 6 0 0 0 6 8c0 4.500-1.400 6-2.700 7.300',
  check: 'M20 6 9 17l-5-5', home: 'M3 10l9-7 9 7v11h-6v-7H9v7H3z',
  user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  cal: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  book: 'M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z',
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6',
  heart: 'M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.700l-1-1.100a5.500 5.500 0 0 0-7.800 7.800L12 22l8.800-8.600a5.500 5.500 0 0 0 0-7.800z',
  mic: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3',
  chart: 'M5 20V11M12 20V4M19 20v-6', code: 'M8 6l-6 6 6 6M16 6l6 6-6 6',
};

function kit(g) {
  const box = (x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const text = (s, x, y, size, c = '#15110f', weight = 400, align = 'left') => { g.fillStyle = c; g.textAlign = align; g.font = `${weight} ${size}px ${FONT}`; g.fillText(s, x, y); };
  const icon = (n, x, y, size, c, lw = 2) => { g.save(); g.translate(x, y); g.scale(size / 24, size / 24); g.strokeStyle = c; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; g.stroke(new Path2D(I[n])); g.restore(); };
  const tile = (n, x, y, size, c) => { box(x, y, size, size, size * 0.26, c); icon(n, x + size * 0.24, y + size * 0.24, size * 0.52, '#fff'); };
  const card = (x, y, w, h, r = 36) => { g.save(); g.shadowColor = '#2a140a1c'; g.shadowBlur = 34; g.shadowOffsetY = 10; box(x, y, w, h, r, '#fff'); g.restore(); };
  const bar = (dark, time = '9:41') => {
    const c = dark ? '#fff' : '#15110f'; text(time, 118, 86, 34, c, 600, 'center'); box(270, 40, 240, 70, 35, '#000');
    [12, 18, 24, 30].forEach((h, i) => box(596 + i * 11, 88 - h, 7, h, 2, c));
    g.strokeStyle = c; g.lineWidth = 2.5; g.beginPath(); g.roundRect(654, 60, 54, 27, 8); g.stroke(); box(659, 65, 40, 17, 4, c); box(711, 69, 4, 9, 2, c);
  };
  const row = (y, n, c, title, sub, end, endC = '#8a8380') => {
    card(40, y, 700, 138); tile(n, 66, y + 28, 82, c); text(title, 176, y + 64, 33, '#15110f', 600); text(sub, 176, y + 106, 27, '#77706c');
    if (end) text(end, 710, y + 82, 27, endC, 600, 'right');
  };
  const tabs = (names, on, c) => {
    box(0, 1510, W, 180, 0, '#fffffff2'); box(0, 1509, W, 2, 0, '#e8e3e0');
    names.forEach((n, i) => icon(n, 78 + i * ((W - 206) / (names.length - 1)), 1544, 50, i === on ? c : '#a39c98', 1.9)); box(256, 1662, 268, 9, 5, '#15110f');
  };
  const grad = (x0, y0, x1, y1, ...cs) => { const f = g.createLinearGradient(x0, y0, x1, y1); cs.forEach((c, i) => f.addColorStop(i / (cs.length - 1), c)); return f; };
  return { box, text, icon, tile, card, bar, row, tabs, grad };
}

const paint = {
  lock(g, k) {
    g.fillStyle = k.grad(0, 0, W, H, '#5d7dff', '#2f49b8', '#18245e', '#0b0f22'); g.fillRect(0, 0, W, H);
    [['#8fb0ff', 620, 520, 420], ['#4260e0', 90, 900, 430], ['#1a2566', 700, 1400, 520]].forEach(([c, x, y, r]) => { const f = g.createRadialGradient(x, y, 0, x, y, r); f.addColorStop(0, c + 'cc'); f.addColorStop(1, c + '00'); g.fillStyle = f; g.fillRect(0, 0, W, H); });
    k.bar(true); k.text('Hi, I’m Chandhru', W / 2, 232, 40, '#fff', 500, 'center'); k.text('9:41', W / 2, 420, 200, '#fff', 600, 'center');
    [['chart', '#d63f63', 'Crash rate', 'Down 80–90% on SchoolChimes'], ['bell', '#1766d6', 'SchoolChimes', '200,000+ users in 900+ schools'], ['code', '#f0612e', 'Swift, SwiftUI, UIKit', '3.5+ years of iOS apps']]
      .forEach(([n, c, a, b], i) => { const y = 930 + i * 172; k.box(34, y, 712, 150, 44, '#fff6f0e0'); k.tile(n, 62, y + 34, 82, c); k.text(a, 172, y + 66, 33, '#15110f', 600); k.text(b, 172, y + 110, 29, '#4c413c'); k.text('now', 712, y + 62, 25, '#75665f', 400, 'right'); });
    k.box(256, 1662, 268, 9, 5, '#fff');
  },
  school(g, k) {
    g.fillStyle = '#f4f3f6'; g.fillRect(0, 0, W, H); g.fillStyle = k.grad(0, 0, W, 560, '#0b4fb8', '#3a8bf5'); g.beginPath(); g.roundRect(0, 0, W, 590, [0, 0, 60, 60]); g.fill();
    k.bar(true); k.text('Good morning', 44, 206, 32, '#d8e7ff'); k.text('Class 8B', 44, 272, 62, '#fff', 700); k.box(654, 196, 84, 84, 42, '#ffffff30'); k.icon('bell', 675, 217, 42, '#fff'); k.box(710, 200, 22, 22, 11, '#ff5a4e');
    k.card(40, 340, 700, 330, 44); k.text('Attendance today', 80, 408, 31, '#77706c', 500); k.text('38', 80, 530, 124, '#15110f', 700); k.text('of 40 present', 238, 528, 36, '#77706c');
    k.box(80, 582, 620, 20, 10, '#e3ebf7'); k.box(80, 582, 589, 20, 10, '#1766d6'); k.text('2 absent, parents notified', 80, 644, 27, '#77706c');
    k.text('Today', 44, 760, 40, '#15110f', 700);
    k.row(794, 'book', '#f08a24', 'Maths homework', 'Chapter 4, due tomorrow', 'New', '#1766d6'); k.row(954, 'bell', '#d63f63', 'Sports day', 'Notice sent to all parents', '9:10'); k.row(1114, 'chart', '#17966b', 'Term results', 'Ready to share', '8:45'); k.row(1274, 'chat', '#6a4fd0', 'Message from office', 'Bus timing change', '8:30');
    k.tabs(['home', 'cal', 'chat', 'user'], 0, '#1766d6');
  },
  // iPad, landscape: a student's written answer with the staff evaluation panel.
  exam(g, k) {
    const W = TW, H = TH, ink = '#1d3a8f', pen = '#d3324a';
    const hand = (t, x, y, size, c) => { g.fillStyle = c; g.textAlign = 'left'; g.font = `${size}px "Bradley Hand", "Segoe Print", "Comic Sans MS", cursive`; g.fillText(t, x, y); };
    g.fillStyle = '#f1f0f7'; g.fillRect(0, 0, W, H);
    k.box(0, 0, W, 132, 0, '#fff'); k.box(0, 131, W, 2, 0, '#e2dfee'); k.text('Computer science', 48, 62, 38, '#15110f', 700); k.text('Student 14', 48, 104, 28, '#6d6880'); k.box(1330, 30, 286, 74, 37, '#6a3fc4'); k.text('Save and next', 1473, 78, 30, '#fff', 600, 'center');
    k.card(40, 168, 1010, 992, 28);
    // MCQ
    k.text('3. Which type protects its own state from data races?', 84, 238, 34, '#15110f', 700); k.text('1 mark', 1010, 238, 26, '#6d6880', 500, 'right');
    ['struct', 'enum', 'actor', 'protocol'].forEach((o, i) => { const x = 84 + i * 234, on = i === 2; k.box(x, 272, 220, 84, 20, on ? '#e3f5eb' : '#f3f1f9'); k.box(x + 20, 295, 38, 38, 19, on ? '#17966b' : '#fff'); if (on) k.icon('check', x + 27, 302, 24, '#fff', 3.4); k.text(o, x + 74, 325, 32, '#15110f', on ? 700 : 400); });
    k.box(40, 398, 1010, 2, 0, '#e2dfee');
    // Written answer
    k.text('4. What is an actor in Swift?', 84, 468, 38, '#15110f', 700); k.text('5 marks', 1010, 468, 26, '#6d6880', 500, 'right');
    for (let y = 560; y < 1130; y += 86) k.box(84, y, 926, 2, 0, '#dfe3f2'); k.box(150, 504, 2, 632, 0, '#f3c3cb');
    ['An actor is a reference type that', 'protects its own state from data races.', 'Only one task can use that state', 'at a time.', 'Other code calls it with await.', 'Example: a bank account balance.'].forEach((t, i) => hand(t, 176, 546 + i * 86, 46, ink));
    g.strokeStyle = pen; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round';
    [[930, 610], [930, 868]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20, y + 24); g.lineTo(x + 62, y - 34); g.stroke(); });
    hand('Good', 860, 978, 46, pen);
    k.card(1086, 168, 538, 992, 28); k.text('Evaluation', 1126, 240, 40, '#15110f', 700);
    k.text('Marks for question 4', 1126, 306, 28, '#6d6880');
    [1, 2, 3, 4, 5].forEach((n, i) => { const on = n === 4; k.box(1126 + i * 94, 332, 82, 92, 22, on ? '#6a3fc4' : '#f0edf8'); k.text(String(n), 1167 + i * 94, 393, 40, on ? '#fff' : '#15110f', 600, 'center'); });
    [['Q1  MCQ', '1 / 1'], ['Q2  MCQ', '0 / 1'], ['Q3  MCQ', '1 / 1'], ['Q4  Written', '4 / 5']].forEach(([q, m], i) => { const y = 490 + i * 68; k.text(q, 1126, y, 32, '#15110f', i === 3 ? 700 : 400); k.text(m, 1584, y, 32, i === 3 ? '#6a3fc4' : '#15110f', 600, 'right'); k.box(1126, y + 22, 458, 2, 0, '#e8e5f1'); });
    k.text('Total so far', 1126, 784, 30, '#6d6880'); k.text('6 / 8', 1584, 790, 54, '#15110f', 700, 'right');
  },
  // iPhone beside the exam iPad: the student's MCQ view.
  quiz(g, k) {
    g.fillStyle = '#f6f4fb'; g.fillRect(0, 0, W, H); k.bar(false);
    k.text('Computer science', 44, 206, 32, '#77706c'); k.text('Question 4 of 20', 44, 268, 54, '#15110f', 700); k.box(588, 206, 152, 68, 34, '#ece6fb'); k.text('24:10', 664, 251, 32, '#5a35b8', 600, 'center');
    for (let i = 0; i < 20; i++) k.box(44 + i * 35, 312, 27, 12, 6, i < 4 ? '#6a3fc4' : '#dcd4ef');
    k.card(40, 370, 700, 270, 44); k.text('Which Swift type protects its', 80, 462, 40, '#15110f', 600); k.text('own state from data races?', 80, 516, 40, '#15110f', 600); k.text('1 mark', 80, 590, 28, '#77706c');
    ['struct', 'enum', 'actor', 'protocol'].forEach((o, i) => { const y = 690 + i * 144, on = i === 2; k.card(40, y, 700, 120, 34); if (on) { g.strokeStyle = '#6a3fc4'; g.lineWidth = 5; g.beginPath(); g.roundRect(42, y + 2, 696, 116, 33); g.stroke(); } k.box(72, y + 34, 52, 52, 26, on ? '#6a3fc4' : '#ece8f4'); if (on) k.icon('check', 84, y + 46, 28, '#fff', 3.2); k.text(o, 156, y + 72, 36, '#15110f', on ? 700 : 500); });
    k.box(40, 1320, 700, 124, 40, k.grad(40, 0, 740, 0, '#5a35b8', '#8a55e8')); k.text('Submit answer', W / 2, 1396, 38, '#fff', 600, 'center'); k.text('Answers save as you go', W / 2, 1500, 28, '#77706c', 400, 'center'); k.box(256, 1662, 268, 9, 5, '#15110f');
  },
  // iPad, landscape: the front office day view.
  clinic(g, k) {
    const W = TW, H = TH, rose = '#c22a5b';
    g.fillStyle = '#faf4f5'; g.fillRect(0, 0, W, H); k.box(0, 0, 370, H, 0, '#fff'); k.box(369, 0, 2, H, 0, '#eeddE2');
    k.text('Front office', 48, 96, 40, '#15110f', 700);
    [['cal', 'Appointments'], ['user', 'Patients'], ['file', 'Letters'], ['chart', 'Payments']].forEach(([n, t], i) => { const y = 160 + i * 100; if (!i) k.box(28, y, 314, 80, 22, '#fbe6ec'); k.icon(n, 52, y + 21, 38, i ? '#8a8380' : rose); k.text(t, 110, y + 52, 32, i ? '#4d4643' : rose, i ? 400 : 600); });
    k.text('Today’s clinic', 420, 104, 54, '#15110f', 700); k.box(1330, 52, 286, 74, 37, rose); k.text('New booking', 1473, 100, 30, '#fff', 600, 'center');
    [['12', 'Booked'], ['5', 'Checked in'], ['3', 'Completed']].forEach(([n, t], i) => { const x = 420 + i * 406; k.card(x, 164, 384, 168, 28); k.text(n, x + 34, 262, 76, i === 1 ? rose : '#15110f', 700); k.text(t, x + 34, 306, 28, '#77706c'); });
    k.card(420, 364, 1196, 790, 28);
    [['10:30', 'Patient A', 'Follow-up', 'Checked in', '#17966b', '#e0f4ea'], ['11:00', 'Patient B', 'Follow-up', 'Waiting', '#a85a00', '#fdeed6'], ['11:30', 'Patient C', 'First visit', 'Booked', '#1c62b0', '#e2eefb'], ['12:00', 'Patient D', 'Follow-up', 'Booked', '#1c62b0', '#e2eefb'], ['12:30', 'Patient E', 'Letter to sign', 'Signature', rose, '#fbe6ec'], ['1:00', 'Patient F', 'First visit', 'Booked', '#1c62b0', '#e2eefb']].forEach(([h, n, v, st, c, bg], i) => {
      const y = 364 + i * 131; if (i) k.box(456, y, 1124, 2, 0, '#f0e6e9');
      k.text(h, 460, y + 78, 34, '#77706c', 500); k.text(n, 620, y + 62, 36, '#15110f', 600); k.text(v, 620, y + 102, 28, '#77706c'); k.box(1356, y + 34, 224, 64, 32, bg); k.text(st, 1468, y + 76, 28, c, 600, 'center');
    });
  },
  // iPhone beside the clinic iPad: the patient app.
  patient(g, k) {
    g.fillStyle = '#faf4f5'; g.fillRect(0, 0, W, H); k.bar(false); k.text('Good morning', 44, 206, 32, '#77706c'); k.text('My appointments', 44, 272, 58, '#15110f', 700);
    k.box(40, 330, 700, 420, 46, k.grad(40, 330, 740, 750, '#a61d49', '#ef6a7e')); k.text('Next visit', 82, 406, 32, '#ffdfe6', 500); k.text('Today, 10:30', 82, 486, 62, '#fff', 700); k.text('Follow-up with your doctor', 82, 540, 32, '#ffdfe6'); k.icon('heart', 610, 380, 90, '#ffffffb0', 1.7); k.box(82, 620, 616, 90, 45, '#fff'); k.text('Track appointment', 390, 678, 34, '#a61d49', 600, 'center');
    k.text('Quick actions', 44, 846, 40, '#15110f', 700); k.row(884, 'cal', '#c22a5b', 'Book a visit', 'Choose a date and time'); k.row(1044, 'file', '#6a4fd0', 'My letters', '1 new letter', 'New', '#c22a5b'); k.row(1204, 'chart', '#17966b', 'Payments', 'All paid'); k.row(1364, 'bell', '#e0713a', 'Reminders', 'On');
    k.tabs(['home', 'cal', 'file', 'user'], 0, '#c22a5b');
  },
  voice(g, k) {
    g.fillStyle = k.grad(0, 0, W, H, '#12302d', '#0d1f22', '#091315'); g.fillRect(0, 0, W, H); k.bar(true); k.text('New voice call', W / 2, 232, 50, '#fff', 700, 'center'); k.text('To customer group, 24 people', W / 2, 288, 31, '#9cc4bd', 400, 'center');
    ['#e0713a', '#2c7fd1', '#c22a5b', '#17966b', '#6a4fd0'].forEach((c, i) => { k.box(202 + i * 76, 340, 92, 92, 46, '#0f2627'); k.box(207 + i * 76, 345, 82, 82, 41, c); k.icon('user', 228 + i * 76, 365, 40, '#fff'); });
    for (let i = 0; i < 37; i++) { const h = 40 + Math.abs(Math.sin(i * 0.62) * Math.cos(i * 0.21)) * 310; k.box(44 + i * 19, 730 - h / 2, 10, h, 5, i < 24 ? k.grad(0, 560, 0, 900, '#ffd58a', '#ff7a5c') : '#33524f'); }
    k.text('0:18', W / 2, 1040, 108, '#fff', 300, 'center'); k.text('Recording', W / 2, 1098, 31, '#ff9c84', 500, 'center');
    g.fillStyle = '#ff6a4e33'; g.beginPath(); g.arc(W / 2, 1290, 134, 0, 7); g.fill(); g.fillStyle = '#ff6a4e'; g.beginPath(); g.arc(W / 2, 1290, 98, 0, 7); g.fill(); k.icon('mic', W / 2 - 42, 1248, 84, '#fff', 1.9);
    k.text('Cancel', 130, 1302, 32, '#cfe0dd', 500, 'center'); k.text('Send', 650, 1302, 32, '#ffd58a', 600, 'center'); k.box(256, 1662, 268, 9, 5, '#fff');
  },
};

export const order = ['lock', 'school', 'exam', 'clinic', 'voice'];
export function screen(name, scale = 1) {
  const c = document.createElement('canvas'); c.width = (tablets[name] ? TW : W) * scale; c.height = (tablets[name] ? TH : H) * scale;
  const g = c.getContext('2d'); g.scale(scale, scale); paint[name](g, kit(g)); return c;
}
