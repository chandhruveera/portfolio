import React, { useEffect, useRef } from 'react';

// The hero illustration: an isometric laptop, floating windows, phones and
// people, modelled in three.js. public/hero.webp is a still of the same scene.
async function start(canvas) {
  const THREE = await import('three');
  await document.fonts?.ready;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const world = new THREE.Group();
  scene.add(world);
  scene.add(new THREE.HemisphereLight('#ffffff', '#f0cdb8', 2.1));
  const sun = new THREE.DirectionalLight('#fff4e6', 2);
  sun.position.set(3, 14, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.06;
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 });
  scene.add(sun);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.set(20, 16.5, 20);
  camera.lookAt(0, 0, 0);

  const mats = {};
  const mat = c => (mats[c] ??= new THREE.MeshStandardMaterial({ color: c, roughness: 0.85 }));
  const mesh = (parent, geo, m, x = 0, y = 0, z = 0) => {
    const o = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m);
    o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
  };
  const group = (parent, x = 0, y = 0, z = 0, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g; };
  // A rounded slab, facing +z, centred.
  const slab = (w, h, d, r) => {
    const s = new THREE.Shape(), x = w / 2, y = h / 2;
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
    s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
    return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -d / 2);
  };
  const picture = (w, h, paint) => {
    const c = document.createElement('canvas'); c.width = w * 200; c.height = h * 200;
    const g = c.getContext('2d'); g.scale(200, 200); paint(g, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
  };
  const box = (g, c, x, y, w, h, r = 0.06) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const text = (g, s, x, y, size, c = '#1b100c', weight = 700) => { g.fillStyle = c; g.font = `${weight} ${size}px Poppins, sans-serif`; g.fillText(s, x, y); };

  // Laptop. Built facing +z, then turned to face the viewer's right.
  const laptop = group(world, -1.1, 0, -0.4, Math.PI / 2);
  const base = mesh(laptop, slab(6.6, 4.4, 0.3, 0.3), '#e9dfda', 0, 0.3, 0); base.rotation.x = -Math.PI / 2;
  const under = mesh(laptop, slab(6.6, 4.4, 0.1, 0.3), '#b9a49b', 0, 0.1, 0); under.rotation.x = -Math.PI / 2;
  const keys = new THREE.InstancedMesh(new THREE.BoxGeometry(0.36, 0.08, 0.3), mat('#a48f87'), 65);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 65; i++) keys.setMatrixAt(i, m4.makeTranslation(-2.7 + (i % 13) * 0.45, 0.47, -1.5 + Math.floor(i / 13) * 0.39));
  keys.castShadow = keys.receiveShadow = true; laptop.add(keys);
  const pad = mesh(laptop, slab(2, 1, 0.02, 0.1), '#d2c2bb', 0, 0.46, 1.3); pad.rotation.x = -Math.PI / 2;
  const lid = group(laptop, 0, 0.4, -2.15); lid.rotation.x = -0.12;
  mesh(lid, slab(6.6, 4.5, 0.2, 0.3), '#cdbdb5', 0, 2.3, 0);
  mesh(lid, slab(6.3, 4.2, 0.04, 0.2), '#3a2520', 0, 2.3, 0.11);
  const code = picture(5.9, 3.8, (g, w, h) => {
    box(g, '#fffaf5', 0, 0, w, h, 0.1); box(g, '#f3ddcf', 0, 0, w, 0.45, 0.1);
    ['#dd8231', '#e9b27c', '#b98f7d'].forEach((c, i) => box(g, c, 0.2 + i * 0.25, 0.14, 0.16, 0.16, 0.08));
    text(g, 'Chandhru.swift', 1.1, 0.31, 0.2, '#6a4a3f', 500);
    [['struct Engineer {', '#b54a12', 0], ['let role = "Senior iOS"', '#2b1a15', 0.35], ['let stack = [.swift,', '#2b1a15', 0.35], ['.swiftUI, .uiKit]', '#2b1a15', 0.7], ['let city = "Chennai"', '#2b1a15', 0.35], ['}', '#b54a12', 0]]
      .forEach(([s, c, x], i) => text(g, s, 0.3 + x, 1.05 + i * 0.48, 0.32, c, 600));
  });
  code.position.set(0, 2.3, 0.14); lid.add(code);

  // Windows floating in front of the screen.
  const win = (x, y, z, paint) => {
    const g = group(laptop, x, y, z);
    mesh(g, slab(2.7, 3, 0.12, 0.12), '#cbb7ae');
    const p = picture(2.55, 2.85, (c, w, h) => {
      box(c, '#ffffff', 0, 0, w, h, 0.08); box(c, '#eadcd5', 0, 0, w, 0.32, 0.08);
      box(c, '#dd8231', w - 0.3, 0.09, 0.15, 0.15, 0.03); box(c, '#8f756b', w - 0.52, 0.09, 0.15, 0.15, 0.03);
      paint(c, w, h);
    });
    p.position.z = 0.07; g.add(p); return g;
  };
  const lines = (c, x, y, ws) => ws.forEach((w, i) => box(c, '#dccbc3', x, y + i * 0.2, w, 0.09, 0.04));
  const windows = [
    win(0.3, 4.6, 0.2, c => {
      text(c, 'RESUME', 0.2, 0.82, 0.42, '#d5661f'); box(c, '#f6dfd0', 0.2, 1.05, 1, 1.25);
      c.fillStyle = '#a77f70'; c.beginPath(); c.arc(0.7, 1.5, 0.23, 0, 7); c.fill(); c.beginPath(); c.arc(0.7, 2.3, 0.42, Math.PI, 0); c.fill();
      lines(c, 1.38, 1.1, [0.95, 0.8, 0.95, 0.6, 0.9, 0.7]); lines(c, 0.2, 2.5, [2.1]);
    }),
    win(2.35, 3.8, 1.5, c => {
      text(c, 'Crashes', 0.2, 0.78, 0.32); text(c, '80–90% lower', 0.2, 1.08, 0.25, '#b9560f', 600);
      [1.35, 1.2, 0.95, 0.55, 0.32, 0.2].forEach((h, i) => box(c, i > 2 ? '#dd8231' : '#e8cbbb', 0.2 + i * 0.37, 2.65 - h, 0.27, h, 0.05));
    }),
  ];

  // iPhones lying on the floor.
  const phone = (x, z, y, color, title, value) => {
    const g = group(world, x, y, z, Math.PI / 2); g.rotation.order = 'YXZ'; g.rotation.x = -Math.PI / 2;
    mesh(g, slab(1.75, 3.3, 0.2, 0.32), '#4a312a');
    const p = picture(1.6, 3.15, (c, w, h) => {
      box(c, '#fff8f2', 0, 0, w, h, 0.26); c.save(); c.beginPath(); c.roundRect(0, 0, w, h, 0.26); c.clip(); c.fillStyle = color; c.fillRect(0, 0, w, 1.35); c.restore();
      box(c, '#1b100c', w / 2 - 0.25, 0.1, 0.5, 0.15, 0.08);
      text(c, value, 0.14, 0.82, 0.38, '#fff'); text(c, title, 0.14, 1.1, 0.2, '#fff', 500);
      [0, 1, 2].forEach(i => { box(c, '#f3dfd2', 0.12, 1.5 + i * 0.52, w - 0.24, 0.42, 0.09); box(c, color, 0.2, 1.59 + i * 0.52, 0.24, 0.24, 0.06); box(c, '#bfa397', 0.54, 1.63 + i * 0.52, 0.7, 0.07, 0.03); box(c, '#d9c3b8', 0.54, 1.76 + i * 0.52, 0.5, 0.06, 0.03); });
    });
    p.position.z = 0.105; g.add(p); return g;
  };
  phone(2.6, 4.7, 0.12, '#b9560f', 'schools', '900+');
  phone(4.6, -0.2, 0.12, '#7c3a26', 'users', '200K+');

  // People. limb() draws a rounded tube between two points.
  const up = new THREE.Vector3(0, 1, 0);
  const limb = (g, a, b, r, c) => {
    const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p);
    const o = mesh(g, new THREE.CapsuleGeometry(r, d.length(), 6, 14), c, ...p.add(q).multiplyScalar(0.5).toArray());
    o.quaternion.setFromUnitVectors(up, d.normalize()); return o;
  };
  const SKIN = '#f3b99c', DARK = '#4a2a28', SHOE = '#2a1614';
  const head = (g, y, hair, bun) => {
    limb(g, [0, y - 0.42, 0], [0, y - 0.2, 0], 0.09, SKIN);
    mesh(g, new THREE.SphereGeometry(0.27, 24, 18), SKIN, 0, y, 0.02).scale.y = 1.12;
    const cap = mesh(g, new THREE.SphereGeometry(0.31, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, 0, y + 0.05, -0.03); cap.rotation.x = -0.45;
    if (bun) { mesh(g, new THREE.SphereGeometry(0.13, 16, 12), hair, 0, y + 0.2, -0.33); limb(g, [0, y + 0.1, -0.36], [0, y - 0.4, -0.34], 0.08, hair); }
  };
  const torso = (g, y, c) => { const t = mesh(g, new THREE.CapsuleGeometry(0.31, 0.62, 8, 20), c, 0, y, 0); t.scale.z = 0.72; };
  const spot = g => { const d = mesh(g, new THREE.CylinderGeometry(0.85, 0.85, 0.03, 40), '#f0cbb9', 0, 0.015, 0); d.castShadow = false; };
  const stand = (x, z, ry, shirt, hair, arms, bun) => {
    const g = group(world, x, 0, z, ry); g.scale.setScalar(1.28); spot(g);
    [-1, 1].forEach(s => { limb(g, [s * 0.17, 1.35, 0], [s * 0.2, 0.2, s * 0.06], 0.145, DARK); limb(g, [s * 0.2, 0.12, s * 0.06], [s * 0.21, 0.12, s * 0.06 + 0.2], 0.1, SHOE); });
    torso(g, 1.9, shirt); head(g, 2.88, hair, bun);
    arms.forEach(([a, b, c]) => { limb(g, a, b, 0.115, shirt); limb(g, b, c, 0.085, SKIN); });
    return g;
  };
  const L = -0.36, R = 0.36;
  const people = [
    // Pointing at the windows
    stand(2.5, -4.3, -0.95, '#e9a13b', '#3a2020', [[[L, 2.25, 0], [-0.5, 1.9, 0.35], [-0.35, 2.25, 0.8]], [[R, 2.25, 0], [0.5, 1.8, 0.1], [0.42, 1.4, 0.25]]]),
    stand(5.3, -2.7, -1.05, '#fff3ea', '#d98a2b', [[[L, 2.25, 0], [-0.62, 2.2, 0.35], [-0.6, 2.45, 0.95]], [[R, 2.25, 0], [0.5, 1.8, 0], [0.42, 1.4, 0.1]]]),
    // Arms folded
    stand(4.1, -5.5, -0.5, '#d5612a', '#3a2020', [[[L, 2.25, 0], [-0.46, 1.82, 0.16], [0.18, 1.92, 0.33]], [[R, 2.25, 0], [0.46, 1.82, 0.16], [-0.18, 1.8, 0.36]]]),
  ];
  // Sitting with a tablet
  const sit = group(world, 5.5, 0, 2.7, 0.75); sit.scale.setScalar(1.25); spot(sit);
  limb(sit, [-0.2, 0.3, 0], [-0.72, 0.28, 0.55], 0.17, DARK); limb(sit, [-0.72, 0.24, 0.55], [0.2, 0.16, 0.75], 0.14, DARK);
  limb(sit, [0.2, 0.3, 0], [0.72, 0.28, 0.55], 0.17, DARK); limb(sit, [0.72, 0.24, 0.55], [-0.2, 0.16, 0.6], 0.14, DARK);
  torso(sit, 0.85, '#d5612a'); head(sit, 1.82, '#3a2020', true);
  [-1, 1].forEach(s => { limb(sit, [s * 0.36, 1.2, 0], [s * 0.5, 0.8, 0.25], 0.115, '#d5612a'); limb(sit, [s * 0.5, 0.8, 0.25], [s * 0.27, 0.95, 0.6], 0.085, SKIN); });
  const tab = mesh(sit, slab(0.62, 0.8, 0.06, 0.08), SHOE, 0, 1.05, 0.68); tab.rotation.x = -0.5;
  people.push(sit);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ color: '#8a3d1c', opacity: 0.2 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  world.position.set(-1.2, 0, 0.6);

  let tx = 0, px = 0, time = 0, raf = 0, last = 0;
  const draw = () => {
    world.rotation.y = px * 0.13;
    windows.forEach((w, i) => { w.position.y = [4.6, 3.8][i] + Math.sin(time * 1.1 + i * 2) * 0.13; });
    people.forEach((p, i) => { p.scale.y = p.scale.x * (1 + Math.sin(time * 1.6 + i) * 0.008); });
    renderer.render(scene, camera);
  };
  const measure = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false);
    const half = Math.max(5.7, 6.75 * h / w), cy = 1.45;
    Object.assign(camera, { left: -half * w / h, right: half * w / h, top: half + cy, bottom: -half + cy }); camera.updateProjectionMatrix(); draw();
  };
  const loop = now => { raf = requestAnimationFrame(loop); time += Math.min((now - last) / 1000, 0.05); last = now; px += (tx - px) * 0.05; draw(); };
  const move = e => { if (e.pointerType !== 'touch') tx = (e.clientX / innerWidth) * 2 - 1; };
  const size = new ResizeObserver(measure); size.observe(canvas);
  // Only animate while the illustration is on screen.
  const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && !still) raf = requestAnimationFrame(loop); });
  seen.observe(canvas);
  if (!still) addEventListener('pointermove', move, { passive: true });
  measure();
  canvas.parentElement.classList.add('ready');
  return () => {
    cancelAnimationFrame(raf); size.disconnect(); seen.disconnect(); removeEventListener('pointermove', move);
    scene.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }); renderer.dispose();
  };
}

export default function Scene() {
  const ref = useRef(null);
  useEffect(() => {
    let stop, gone = false;
    start(ref.current).then(fn => { if (gone) fn(); else stop = fn; }).catch(() => {}); // No WebGL: the still image stays.
    return () => { gone = true; stop?.(); };
  }, []);
  return <div className="iso" role="img" aria-label="A team gathered around a laptop showing Chandhru’s résumé and app results">
    <img src="./hero.webp" alt="" /><canvas ref={ref} />
  </div>;
}
