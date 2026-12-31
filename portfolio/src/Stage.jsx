import React, { useEffect, useRef } from 'react';
import { order, screen, tablets } from './screens';

const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const ease = t => t * t * (3 - 2 * t);
const small = matchMedia('(max-width:999px)'), beside = matchMedia('(max-width:999px) and (orientation:landscape)');
const BAR = 64, UNITS = 17; // Header height in px; height of the device group in scene units.

// Small screens: finds the space the text leaves free for the devices. If there is not enough,
// the section becomes a plain list ("flat"), so text never sits on top of a device.
function layout(root) {
  root.classList.remove('flat'); root.style.removeProperty('--h');
  const vh = root.querySelector('.pin').clientHeight;
  const text = Math.max(...[...root.querySelectorAll('.copy')].map(c => c.lastElementChild.getBoundingClientRect().bottom - c.firstElementChild.getBoundingClientRect().top));
  const side = beside.matches, top = BAR + 10, bottom = side ? vh - 12 : vh - 24 - text - 12;
  const fits = small.matches ? !root.classList.contains('failed') && text <= vh - BAR - 24 && bottom - top >= 120 : text <= vh - 110;
  root.classList.toggle('flat', !fits);
  // Pixels per scene unit, then share the leftover height: a little above the devices, between them and the text, and below.
  const vw = root.clientWidth, px = Math.min((bottom - top) / UNITS, vw * (side ? 0.38 : 0.94) / 19, vh / 36), need = top + UNITS * px + text + 130;
  // Tall, wide screens (tablets, phones showing the desktop site): pin only the height the content needs, so no empty area is left.
  const spare = small.matches && !side ? Math.max(0, vh - Math.round(need)) : 0, free = side ? 0 : bottom - spare - top - UNITS * px;
  if (spare) root.style.setProperty('--h', `${vh - spare}px`);
  const center = side ? (top + bottom) / 2 : top + free * 0.2 + UNITS * px / 2;
  const under = Math.round(top + UNITS * px + free * 0.45 + 12); // Where the text starts in portrait; it scrolls away behind the devices.
  root.style.setProperty('--text', `${under}px`);
  return { side, px, center, under: small.matches && !side ? under : 0 };
}

// The pinned 3D iPhone (an iPad with an iPhone beside it for some projects). Scrolling through the chapters turns it, moves it
// across the page and swaps its screen while the back faces the viewer.
async function start(root, canvas) {
  const THREE = await import('three');
  await document.fonts?.ready;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lite = small.matches, pause = () => new Promise(r => setTimeout(r)); // Phones get smaller textures and simpler materials.
  const chapters = [...root.querySelectorAll('.chapter')];
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 15, 500);

  // A small photo studio, only seen as reflections in the metal and glass.
  const studio = new THREE.Scene();
  studio.add(new THREE.Mesh(new THREE.BoxGeometry(40, 40, 40), new THREE.MeshBasicMaterial({ color: '#3c4150', side: THREE.BackSide })));
  [[0, 19, 0, 26, 12, 9, '#f4f7ff'], [-19, 3, 5, 6, 30, 12, '#ffffff'], [19, 0, 8, 4, 30, 8, '#c9d6ff'], [6, 6, 19, 5, 18, 5, '#ffffff'], [-9, -4, -19, 16, 16, 4, '#6f8cff']].forEach(([x, y, z, w, h, power, c]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m);
  });
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio, 0.02).texture;
  const key = new THREE.DirectionalLight('#f2f5ff', 1.6); key.position.set(-6, 10, 12); scene.add(key);

  const rounded = (w, h, r) => {
    const s = new THREE.Shape(), x = w / 2, y = h / 2;
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
    s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5); return s;
  };
  const solid = (w, h, d, r, b) => new THREE.ExtrudeGeometry(rounded(w - b * 2, h - b * 2, r - b), { depth: d - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 8, curveSegments: 28 }).translate(0, 0, -(d - b * 2) / 2);
  const phys = o => new THREE.MeshPhysicalMaterial(lite ? { ...o, clearcoat: 0 } : o);
  const titanium = phys({ color: '#8b909c', metalness: 1, roughness: 0.27 }), dark = phys({ color: '#0a0909', metalness: 0.2, roughness: 0.12, clearcoat: 1 });
  const backGlass = phys({ color: '#3a3f4b', metalness: 0.75, roughness: 0.36, clearcoat: 0.5, clearcoatRoughness: 0.3 });
  const bump = phys({ color: '#343944', metalness: 0.4, roughness: 0.22, clearcoat: 1 }), lens = phys({ color: '#0b1020', metalness: 0.6, roughness: 0.04, clearcoat: 1 }), seam = phys({ color: '#5b606c', metalness: 0.7, roughness: 0.5 });
  const engraving = phys({ color: '#c3cad8', metalness: 1, roughness: 0.18, transparent: true });
  const paintOn = n => { const t = new THREE.CanvasTexture(screen(n, lite ? 0.5 : 1)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = lite ? 4 : 16; return t; };
  // Paint and upload one screen at a time, so scrolling stays smooth while the scene loads.
  const textures = [], mates = [];
  for (const n of order) {
    await pause(); textures.push(paintOn(n)); renderer.initTexture(textures.at(-1));
    if (tablets[n]) { await pause(); mates[textures.length - 1] = paintOn(tablets[n]); renderer.initTexture(mates.at(-1)); }
  }
  await pause();

  const PW = 7.15, PH = 14.96, PD = 0.86;
  const add = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  const makePhone = tex => {
    const g = new THREE.Group();
    add(g, solid(PW, PH, PD, 1.16, 0.2), titanium);
    add(g, solid(PW - 0.16, PH - 0.16, 0.12, 1.08, 0.04), dark, 0, 0, PD / 2 - 0.035);
    add(g, solid(PW - 0.2, PH - 0.2, 0.12, 1.06, 0.05), backGlass, 0, 0, -PD / 2 + 0.03);
    const geo = new THREE.ShapeGeometry(rounded(PW - 0.44, PH - 0.44, 0.94), 28), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (PW - 0.44) + 0.5, p.getY(i) / (PH - 0.44) + 0.5);
    // Lit pixels under glossy glass, so the studio still reflects in the screen.
    const face = phys({ color: '#000', emissive: '#fff', emissiveMap: tex, emissiveIntensity: 1.05, roughness: 0.07, metalness: 0, envMapIntensity: 0.55 });
    face.toneMapped = false; add(g, geo, face, 0, 0, PD / 2 + 0.045);
    const name = add(g, new THREE.PlaneGeometry(3.6, 0.9), engraving, 0, -0.6, -PD / 2 - 0.036); name.rotation.y = Math.PI;
    // Buttons and antenna lines
    [[-1, 4.3, 0.62], [-1, 2.75, 1.15], [-1, 1.25, 1.15], [1, 2.5, 1.9]].forEach(([s, y, h]) => { const b = add(g, solid(0.3, h, 0.14, 0.14, 0.05), titanium, s * (PW / 2 + 0.01), y, 0); b.rotation.y = Math.PI / 2; });
    [[-1, 5.7], [1, 5.7], [-1, -5.7], [1, -5.7]].forEach(([s, y]) => add(g, new THREE.BoxGeometry(0.02, 0.09, PD - 0.3), seam, s * PW / 2, y, 0));
    // Camera
    const cam = new THREE.Group(); cam.position.set(1.62, 5.45, -PD / 2 - 0.03); cam.rotation.y = Math.PI; g.add(cam);
    add(cam, solid(3.35, 3.4, 0.26, 0.95, 0.09), bump);
    [[-0.76, 0.78], [-0.76, -0.78], [0.8, 0]].forEach(([x, y]) => {
      const ring = (r, d, m, z) => { const o = add(cam, new THREE.CylinderGeometry(r, r, d, 48), m, x, y, z); o.rotation.x = Math.PI / 2; };
      ring(0.7, 0.3, titanium, 0.2); ring(0.61, 0.02, dark, 0.36); ring(0.34, 0.02, lens, 0.375);
      add(cam, new THREE.SphereGeometry(0.3, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), lens, x, y, 0.33).rotation.x = Math.PI / 2;
    });
    const flash = add(cam, new THREE.CylinderGeometry(0.2, 0.2, 0.04, 32), phys({ color: '#fff3d6', roughness: 0.4 }), 0.85, 1.15, 0.14); flash.rotation.x = Math.PI / 2;
    scene.add(g); return { g, face };
  };
  const IW = 14.4, IH = 10.6, ID = 0.5, isPad = i => Boolean(tablets[order[i]]), firstPad = order.findIndex(n => tablets[n]);
  const makePad = tex => {
    const g = new THREE.Group();
    add(g, solid(IW, IH, ID, 0.8, 0.14), titanium);
    add(g, solid(IW - 0.14, IH - 0.14, 0.1, 0.74, 0.03), dark, 0, 0, ID / 2 - 0.03);
    add(g, solid(IW - 0.3, IH - 0.3, 0.1, 0.68, 0.04), backGlass, 0, 0, -ID / 2 + 0.02);
    const w = IW - 0.8, h = IH - 0.8, geo = new THREE.ShapeGeometry(rounded(w, h, 0.36), 20), p = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
    const face = phys({ color: '#000', emissive: '#fff', emissiveMap: tex, emissiveIntensity: 1.05, roughness: 0.07, metalness: 0, envMapIntensity: 0.4 });
    face.toneMapped = false; add(g, geo, face, 0, 0, ID / 2 + 0.04);
    add(g, solid(1.5, 1.5, 0.2, 0.45, 0.06), bump, IW / 2 - 1.3, IH / 2 - 1.3, -ID / 2 - 0.06);
    const l = add(g, new THREE.CylinderGeometry(0.46, 0.46, 0.1, 40), lens, IW / 2 - 1.3, IH / 2 - 1.3, -ID / 2 - 0.18); l.rotation.x = Math.PI / 2;
    scene.add(g); return { g, face };
  };
  const ec = document.createElement('canvas'); ec.width = 720; ec.height = 180; const eg = ec.getContext('2d');
  eg.font = '600 118px "Space Grotesk", sans-serif'; eg.textAlign = 'center'; eg.fillStyle = '#fff'; eg.fillText('Chandhru', 360, 125);
  engraving.alphaMap = new THREE.CanvasTexture(ec);
  const hero = makePhone(textures[0]), rear = makePhone(textures[0]), slate = makePad(textures[firstPad]), mate = makePhone(mates[firstPad]);
  // Apple Pencil, for the written exam
  const pencil = new THREE.Group(), white = phys({ color: '#e9ebf0', roughness: 0.35, clearcoat: 0.6 }); scene.add(pencil);
  add(pencil, new THREE.CylinderGeometry(0.25, 0.25, 7.4, 40), white); add(pencil, new THREE.SphereGeometry(0.25, 32, 16), white, 0, 3.7);
  add(pencil, new THREE.CylinderGeometry(0.25, 0.07, 0.95, 40), white, 0, -4.18); add(pencil, new THREE.SphereGeometry(0.07, 16, 12), white, 0, -4.65);

  // Soft glow behind the devices in dark mode, a shadow in light mode
  const sc = document.createElement('canvas'); sc.width = sc.height = 256; const sg = sc.getContext('2d'), f = sg.createRadialGradient(128, 128, 10, 128, 128, 128);
  f.addColorStop(0, '#ffffff40'); f.addColorStop(0.5, '#ffffff18'); f.addColorStop(1, '#ffffff00'); sg.fillStyle = f; sg.fillRect(0, 0, 256, 256);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(17, 24), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, toneMapped: false })); scene.add(shadow);
  const tint = () => shadow.material.color.set(document.documentElement.dataset.theme === 'light' ? '#26356e' : '#4c6dff'); tint();

  let vw, vh, under = 0, narrow, side = false, tops, p = 0, spin = 0, vel = 0, drag = null, tx = 0, ty = 0, mx = 0, my = 0, time = 0, intro = still ? 1 : 0, raf = 0, last = 0, index = -1, ratio = Math.min(devicePixelRatio, lite ? 1.75 : 2), slow = 0, skip = false;
  const shown = [];
  const target = () => { let s = 0; const y = scrollY; for (let i = 1; i < tops.length; i++) s += clamp((y + under - tops[i]) / (vh - under) + 1); return s; };

  const draw = () => {
    const at = Math.min(Math.floor(p), order.length - 1), part = p - at, t = ease(clamp((part - 0.12) / 0.76)), k = Math.min(at + 1, order.length - 1);
    const dir = i => (i % 2 ? -1 : 1), viewW = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(13)) * camera.aspect;
    const fit = Math.min(1, (narrow ? 1 : viewW / 41.7));
    const pose = i => narrow ? [i ? 0 : 1.7, isPad(i) ? 12.7 : 10.8] : [dir(i) * viewW * (i ? 0.235 : 0.285), isPad(i) ? 2.5 * fit : 0];
    const a = pose(at), b = pose(k), lerp = (u, v) => u + (v - u) * t, x = lerp(a[0], b[0]), y = lerp(a[1], b[1]);
    const turn = i => (i ? dir(i) * -0.3 : -0.42), enter = 1 - (1 - intro) ** 3;
    hero.g.position.set(x, y + Math.sin(time * 0.9) * 0.16 - (1 - enter) * 16, -Math.sin(t * Math.PI) * 3);
    hero.g.rotation.set(0.07 + my * 0.08 + Math.sin(time * 0.7) * 0.015, lerp(turn(at), turn(k)) + (at === k ? 0 : t * Math.PI * 2) + mx * 0.16 + spin + (1 - enter) * 4 + Math.sin(time * 0.5) * 0.04, lerp(at ? 0 : 0.07, 0));
    // Between phone and iPad, both take the in-between size and swap while the back faces the viewer.
    const size = i => (isPad(i) ? [IW * fit, IH * fit] : [PW, PH]), sa = size(at), sb = size(k), sw = lerp(sa[0], sb[0]), sh = lerp(sa[1], sb[1]);
    hero.g.scale.set(sw / PW, sh / PH, 1); slate.g.scale.set(sw / IW, sh / IH, 1); slate.g.position.copy(hero.g.position); slate.g.rotation.copy(hero.g.rotation);
    const near = clamp(p * 1.6), out = ease(near);
    rear.g.visible = near < 1;
    rear.g.position.set(x - (narrow ? 3.9 : 3.9 * clamp((vw / vh - 0.8) / 0.75)) + out * (narrow && !side ? -14 : 24), y + 1 + Math.sin(time * 0.8 + 1) * 0.2 + (1 - enter) * 18, -5.5);
    rear.g.rotation.set(0.05 + my * 0.06, Math.PI + 0.35 + mx * 0.14 - (1 - enter) * 3 + spin * 0.6, 0.1);
    shadow.position.set(x + 0.8, y - 1.2, -7); shadow.material.opacity = enter;
    const now = part > 0.5 ? k : at;
    if (now !== index) { index = now; slate.g.visible = isPad(now); hero.g.visible = !isPad(now); (isPad(now) ? slate : hero).face.emissiveMap = textures[now]; if (isPad(now)) mate.face.emissiveMap = mates[now]; }
    // The iPhone beside the iPad rises in when its chapter settles and drops away before the next turn.
    const here = isPad(now) ? ease(clamp(1.6 - Math.abs(p - now) * 3.8)) * enter : 0, [px, py] = pose(now), sd = dir(now), drop = under ? 0 : (1 - here) * 18, grow = under ? Math.max(here, 0.001) : 1; // In portrait they grow in place, clear of the text.
    mate.g.visible = here > 0; pencil.visible = here > 0 && order[now] === 'exam';
    mate.g.scale.setScalar((narrow ? 0.5 : 0.6) * fit * grow);
    mate.g.position.set(px + sd * 5.5 * fit, py - (narrow ? 5 : 6.6) * fit - drop + Math.sin(time * 0.9 + 1) * 0.12, 2.2);
    mate.g.rotation.set(0.05 + my * 0.08, sd * -0.2 + mx * 0.16 + spin, 0);
    pencil.scale.setScalar((narrow ? 0.8 : 1) * fit * grow); pencil.position.set(px - 2.2 * fit, py - (narrow ? 6.5 : 7.2) * fit - drop * 1.2 + Math.sin(time * 0.8) * 0.12, 1.6); pencil.rotation.set(0, 0.2, -1.42);
    chapters.forEach((c, i) => { const d = Math.abs(p - i), o = still || under ? 1 : +clamp(1.35 - d * 3.2).toFixed(2); if (o !== shown[i]) c.style.setProperty('--o', shown[i] = o); });
    renderer.render(scene, camera);
  };
  const measure = () => {
    const room = layout(root); vw = canvas.clientWidth; vh = canvas.clientHeight; if (!vw) return;
    narrow = small.matches; side = narrow && room.side; under = room.under; tops = chapters.map(c => c.getBoundingClientRect().top + scrollY);
    if (lite) ratio = Math.min(ratio, Math.sqrt(2e6 / (vw * vh))); // Cap the pixels drawn per frame.
    renderer.setPixelRatio(ratio); renderer.setSize(vw, vh, false); camera.aspect = vw / vh;
    let tall = Math.max(26.7, 28.7 * vh / vw); camera.position.set(0, 0, 0);
    if (narrow) { // Scale and shift the camera so the devices fill the free space: above the text, or beside it in landscape.
      const { px, center } = room;
      tall = vh / px; camera.position.x = side ? -vw * 0.3 / px : 0; camera.position.y = 10.9 - (vh / 2 - center) / px;
    }
    camera.position.z = tall / 2 / Math.tan(THREE.MathUtils.degToRad(13)); camera.updateProjectionMatrix();
    p = target(); draw();
  };
  const loop = now => {
    raf = requestAnimationFrame(loop);
    // Phones: when nothing but the idle float moves, half the frames are enough.
    const idle = lite && intro === 1 && drag === null && Math.abs(vel) < 0.001 && Math.abs(target() - p) < 0.002;
    if (idle && (skip = !skip)) return;
    const gap = now - last, dt = Math.min(gap / 1000, 0.05); last = now;
    // Lower the resolution a step if the phone cannot keep up while moving.
    if (lite && !idle && gap < 250) { slow = Math.max(0, slow + (gap > 24 ? 1 : -1)); if (slow > 20 && ratio > (vw > 600 ? 1 : 1.25)) { slow = 0; ratio = Math.max(Math.min(ratio, vw > 600 ? 1 : 1.25), ratio - 0.25); renderer.setPixelRatio(ratio); } }
     time += dt; intro = Math.min(1, intro + dt / 1.7);
    p += (target() - p) * Math.min(1, dt * 7); mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
    if (!drag) { spin += vel; vel *= 0.93; const rest = Math.round(spin / (Math.PI * 2)) * Math.PI * 2; if (Math.abs(vel) < 0.02) spin += (rest - spin) * 0.045; }
    draw();
  };
  try { await renderer.compileAsync(scene, camera); } catch {} // Build shaders without blocking the page.
  const move = e => { if (e.pointerType !== 'touch') { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; } if (drag !== null) { vel = (e.clientX - drag) * 0.009; spin += vel; drag = e.clientX; if (still) draw(); } };
  const down = e => { drag = e.clientX; vel = 0; canvas.setPointerCapture(e.pointerId); }, up = () => { drag = null; };
  const onScroll = () => { if (still) { p = Math.round(target()); draw(); } };
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  addEventListener('pointermove', move, { passive: true }); addEventListener('scroll', onScroll, { passive: true });
  const size = new ResizeObserver(measure); size.observe(document.body); size.observe(canvas);
  // Only animate while the phone is on screen.
  const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && !still) raf = requestAnimationFrame(loop); }); seen.observe(canvas);
  const themed = new MutationObserver(() => { tint(); if (still) draw(); }); themed.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  measure(); root.classList.add('ready');
  return () => {
    cancelAnimationFrame(raf); size.disconnect(); seen.disconnect(); themed.disconnect(); removeEventListener('pointermove', move); removeEventListener('scroll', onScroll);
    canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointercancel', up);
    scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); [...textures, ...mates].forEach(t => t?.dispose()); pmrem.dispose(); renderer.dispose();
  };
}

export default function Stage({ children }) {
  const root = useRef(null), canvas = useRef(null);
  useEffect(() => {
    let stop, gone = false;
    const fit = () => { if (root.current) layout(root.current); };
    fit(); document.fonts?.ready.then(fit); addEventListener('resize', fit);
    // three.js is large, so load it only when the projects are about a screen away.
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      start(root.current, canvas.current).then(fn => { if (gone) fn(); else stop = fn; }).catch(() => { if (root.current) { root.current.classList.add('failed'); layout(root.current); } }); // No WebGL: show the still image.
    }, { rootMargin: '100% 0px' });
    io.observe(root.current);
    return () => { gone = true; removeEventListener('resize', fit); io.disconnect(); stop?.(); };
  }, []);
  return <div className="journey" ref={root}>
    <div className="pin" aria-hidden="true"><img src="./hero.webp" alt="" loading="lazy" /><canvas ref={canvas} /></div>
    <div className="chapters">{children}</div>
  </div>;
}
