import React, { useEffect, useRef } from 'react';

// 3D app tiles floating around the hero phone. One world unit is one CSS pixel
// at z = 0, so tiles are placed from the phone's real position on the page.
async function start(canvas, hero) {
  const THREE = await import('three');
  const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
  const phone = hero.querySelector('.phone');
  const intro = hero.querySelector('.intro');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const sun = new THREE.DirectionalLight('#fff1e6', 1.5);
  sun.position.set(-3, 5, 6);
  scene.add(sun);
  const camera = new THREE.PerspectiveCamera(32, 1, 10, 9000);

  const mat = (color, roughness = 0.32) => new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.7, clearcoatRoughness: 0.25 });
  const white = mat('#ffffff', 0.4);
  const extrude = (shape, depth, bevel) => {
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 20 });
    return g.center();
  };
  const poly = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
  const rounded = (w, h, r) => {
    const s = new THREE.Shape(), x = w / 2, y = h / 2;
    s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
    s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    return s;
  };
  const add = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  const block = (g, w, h, x, y, m = white) => add(g, extrude(rounded(w, h, Math.min(w, h) * 0.35), 0.06, 0.02), m, x, y, 0);

  const glyphs = {
    school(g) { // graduation cap
      add(g, extrude(poly([[-0.36, 0.08], [0, 0.26], [0.36, 0.08], [0, -0.1]]), 0.07, 0.02), white);
      add(g, extrude(poly([[-0.2, -0.02], [0, -0.12], [0.2, -0.02], [0.2, -0.19], [0, -0.28], [-0.2, -0.19]]), 0.05, 0.02), white, 0, -0.13, -0.02);
      block(g, 0.035, 0.24, 0.33, -0.06);
    },
    exam(g) { add(g, extrude(poly([[-0.3, 0], [-0.2, 0.1], [-0.07, -0.03], [0.21, 0.25], [0.31, 0.15], [-0.07, -0.23]]), 0.08, 0.025), white); },
    clinic(g) { block(g, 0.18, 0.56, 0, 0); block(g, 0.56, 0.18, 0, 0); },
    biz(g) { [[0.16, 0.24, -0.22], [0.16, 0.38, 0], [0.16, 0.54, 0.22]].forEach(([w, h, x]) => block(g, w, h, x, h / 2 - 0.27)); },
    voice(g) {
      add(g, new THREE.CapsuleGeometry(0.11, 0.18, 8, 20), white, 0, 0.1, 0.03);
      const arc = add(g, new THREE.TorusGeometry(0.2, 0.03, 12, 32, Math.PI), white, 0, 0.05, 0.02); arc.rotation.z = Math.PI;
      block(g, 0.05, 0.12, 0, -0.21); block(g, 0.24, 0.05, 0, -0.28);
    },
  };
  const tileGeo = extrude(rounded(0.92, 0.92, 0.26), 0.16, 0.05);
  // side: -1 left of the phone, 1 right. y: share of the phone's height from its centre.
  const tiles = [
    { id: 'school', color: '#1766d6', side: -1, y: 0.33, size: 1.1, tilt: 0.35 },
    { id: 'biz', color: '#0c8a77', side: -1, y: -0.2, size: 0.85, tilt: 0.45 },
    { id: 'exam', color: '#7443d8', side: 1, y: 0.38, size: 0.85, tilt: -0.4 },
    { id: 'clinic', color: '#d62e66', side: 1, y: 0.05, size: 1.1, tilt: -0.3 },
    { id: 'voice', color: '#ffb238', side: 1, y: -0.33, size: 0.9, tilt: -0.45 },
  ].map(t => {
    const group = new THREE.Group();
    add(group, tileGeo, mat(t.color));
    const face = new THREE.Group(); face.position.z = 0.17; glyphs[t.id](face); group.add(face);
    scene.add(group);
    return { ...t, group };
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.075, 40, 140), mat('#ff8a70', 0.45));
  scene.add(ring);

  let W, H, cx, cy, pw, ph, gapL, gapR;
  const measure = () => {
    const h = hero.getBoundingClientRect();
    W = h.width; H = h.height; pw = phone.offsetWidth; ph = phone.offsetHeight;
    // Offsets ignore the CSS tilt, so the tiles do not chase the phone.
    let x = 0, y = 0; for (let e = phone; e && e !== hero; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
    const ir = intro.getBoundingClientRect(), beside = ir.right - h.left <= x + 1;
    gapL = beside ? x - (ir.right - h.left) : x; gapR = W - x - pw;
    cx = x + pw / 2 - W / 2; cy = H / 2 - (y + ph / 2);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H; camera.position.z = H / 2 / Math.tan(THREE.MathUtils.degToRad(16)); camera.updateProjectionMatrix();
    draw();
  };

  let px = 0, py = 0, tx = 0, ty = 0, time = 0;
  const draw = () => {
    const scroll = Math.min(scrollY / H, 1);
    tiles.forEach((t, i) => {
      const gap = t.side < 0 ? gapL : gapR, s = Math.min(Math.max(gap * 0.62, 54), 112) * t.size;
      t.group.scale.setScalar(s);
      t.group.position.set(
        cx + t.side * (pw / 2 + Math.min(Math.max(gap / 2, 10), 105)) + px * 14 * (1 + i * 0.25),
        cy + t.y * ph + Math.sin(time * 0.9 + i * 1.7) * 10 - py * 10 + scroll * 60 * (i % 2 ? 1 : -1),
        -70);
      t.group.rotation.set(0.18 + Math.sin(time * 0.7 + i) * 0.12 + py * 0.3, t.tilt + Math.sin(time * 0.6 + i * 2) * 0.2 + px * 0.4 + scroll * 2, -t.side * 0.12);
    });
    ring.scale.setScalar(ph * 0.43);
    ring.position.set(cx, cy, -260);
    ring.rotation.set(-0.5 + py * 0.15, 0.45 + px * 0.2 + Math.sin(time * 0.4) * 0.08, 0);
    renderer.render(scene, camera);
  };

  const move = e => {
    if (e.pointerType === 'touch') return;
    tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1;
  };
  let raf = 0, last = 0;
  const loop = now => {
    raf = requestAnimationFrame(loop);
    time += Math.min((now - last) / 1000, 0.05); last = now;
    px += (tx - px) * 0.06; py += (ty - py) * 0.06;
    phone.style.setProperty('--ry', px * 9 + 'deg'); phone.style.setProperty('--rx', -py * 6 + 'deg');
    draw();
  };
  const size = new ResizeObserver(measure); size.observe(hero);
  // Only animate while the hero is on screen.
  const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && !still) raf = requestAnimationFrame(loop); });
  seen.observe(hero);
  if (!still) addEventListener('pointermove', move, { passive: true });
  measure();
  canvas.classList.add('ready');

  return () => {
    cancelAnimationFrame(raf); size.disconnect(); seen.disconnect(); removeEventListener('pointermove', move);
    scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
    pmrem.dispose(); renderer.dispose();
  };
}

export default function Scene() {
  const ref = useRef(null);
  useEffect(() => {
    let stop, gone = false;
    start(ref.current, ref.current.closest('.hero'))
      .then(fn => { if (gone) fn(); else stop = fn; })
      .catch(() => {}); // No WebGL: the page works the same without the tiles.
    return () => { gone = true; stop?.(); };
  }, []);
  return <canvas className="scene" ref={ref} aria-hidden="true" />;
}
