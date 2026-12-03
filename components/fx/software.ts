import * as THREE from "three";
import { BRASS, BRASS_DEEP, BRASS_HI, SKY, deg, emissive, halo, lines, metal, type Built, type Ctx } from "./kit";

// Two objects for the software side of MISVOR: a browser window with a phone in front of it
// (apps and websites) and a server rack with a scanning ring (maintenance and enterprise systems).
// Both keep every part inside Built.radius at every moment, so nothing is ever cut off.

const PANEL = 0x0f2238;

function box(w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}

function outline(w: number, h: number, d: number, opacity = 0.8) {
  return new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), lines(BRASS, opacity));
}

// ───────────────────────── Browser and phone: AI apps and websites ─────────────────────────

export function buildBrowser(ctx: Ctx): Built {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const panel = new THREE.MeshStandardMaterial({ color: PANEL, metalness: 0.35, roughness: 0.55 });
  const bar = metal(BRASS_DEEP, 0.4);
  const bright = emissive(0xdcb15a, 0.75);
  const soft = emissive(0xc39a4b, 0.35);
  const dim = emissive(0x8d6a2b, 0.45);
  const blue = emissive(SKY, 0.4);

  // The browser window
  const W = 2.9;
  const H = 1.9;
  const D = 0.08;
  const z = D / 2 + 0.02;
  const win = new THREE.Group();
  win.position.x = -0.3;
  body.add(win);
  win.add(box(W, H, D, panel));
  win.add(outline(W, H, D));

  const barY = H / 2 - 0.17;
  win.add(box(W, 0.34, D + 0.02, bar, 0, barY, 0));
  const dotGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16);
  [-1.25, -1.11, -0.97].forEach((x, i) => {
    const dot = new THREE.Mesh(dotGeo, i === 0 ? bright : i === 1 ? dim : blue);
    dot.rotation.x = Math.PI / 2;
    dot.position.set(x, barY, z);
    win.add(dot);
  });
  win.add(box(1.5, 0.14, 0.03, panel, 0.35, barY, z));

  // Sidebar, headline slab, text lines, a button and three cards
  for (let i = 0; i < 4; i++) win.add(box(0.5, 0.09, 0.03, i === 0 ? bright : dim, -1.0, 0.4 - i * 0.28, z));
  win.add(box(1.55, 0.42, 0.03, soft, 0.375, 0.4, z));
  win.add(box(1.3, 0.07, 0.03, dim, 0.25, 0.1, z));
  win.add(box(1.0, 0.07, 0.03, dim, 0.1, -0.02, z));
  win.add(box(0.42, 0.13, 0.03, bright, 0.0, -0.17, z));
  for (let i = 0; i < 3; i++) {
    win.add(box(0.46, 0.36, 0.03, blue, -0.12 + i * 0.58, -0.55, z));
    const card = outline(0.46, 0.36, 0.03, 0.5);
    card.position.set(-0.12 + i * 0.58, -0.55, z);
    win.add(card);
  }
  // A loading bar that fills again and again
  win.add(box(1.55, 0.05, 0.03, dim, 0.375, -0.86, z));
  const fillGeo = new THREE.BoxGeometry(1.55, 0.05, 0.03);
  fillGeo.translate(0.775, 0, 0);
  const fill = new THREE.Mesh(fillGeo, bright);
  fill.position.set(-0.4, -0.86, z + 0.01);
  win.add(fill);

  // A pointer that wanders over the page
  const cursor = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 3), emissive(0xfff1c9, 0.9));
  cursor.rotation.z = deg(28);
  win.add(cursor);

  // The phone in front
  const phone = new THREE.Group();
  phone.position.set(1.6, -0.2, 0.6);
  phone.rotation.y = -deg(22);
  body.add(phone);
  const pd = 0.09;
  const pz = pd / 2 + 0.02;
  phone.add(box(0.9, 1.65, pd, panel));
  phone.add(outline(0.9, 1.65, pd, 0.9));
  phone.add(box(0.22, 0.05, 0.03, bar, 0, 0.74, pz));
  phone.add(box(0.7, 0.22, 0.03, soft, 0, 0.5, pz));
  for (let i = 0; i < 3; i++) phone.add(box(0.7, 0.28, 0.03, i === 0 ? blue : dim, 0, 0.12 - i * 0.36, pz));
  phone.add(box(0.3, 0.03, 0.03, bright, 0, -0.74, pz));

  const glow = halo(ctx, 5.4, SKY, 0.16);
  glow.position.set(0, 0, -0.6);
  body.add(glow);

  return {
    root,
    radius: 2.55,
    spin: 0,
    elev: 0.12,
    tilt: 0,
    update(_dt, t) {
      body.rotation.y = Math.sin(t * 0.45) * 0.5;
      body.position.y = Math.sin(t * 0.9) * 0.05;
      phone.position.y = -0.2 + Math.sin(t * 1.1 + 1) * 0.05;
      fill.scale.x = Math.max(0.001, (t * 0.22) % 1);
      cursor.position.set(-0.1 + Math.sin(t * 0.8) * 0.9, -0.1 + Math.sin(t * 1.3) * 0.35, 0.2);
    }
  };
}

// ───────────────────────── Server rack: maintenance and enterprise systems ─────────────────────────

export function buildRack(ctx: Ctx): Built {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const frame = metal(BRASS, 0.3);
  const unitMat = metal(BRASS_DEEP, 0.45);
  const face = new THREE.MeshStandardMaterial({ color: 0x0b1a2b, metalness: 0.4, roughness: 0.5 });
  const vent = emissive(0x8d6a2b, 0.3);

  const W = 2.0;
  const D = 1.1;
  const UNIT_H = 0.42;
  const GAP = 0.1;
  const UNITS = 4;
  const total = UNITS * UNIT_H + (UNITS - 1) * GAP;
  const postH = total + 0.3;

  for (const sx of [-1, 1]) for (const sz of [-1, 1]) body.add(box(0.08, postH, 0.08, frame, sx * (W / 2 + 0.06), 0, sz * (D / 2 + 0.04)));
  for (const y of [postH / 2, -postH / 2]) body.add(box(W + 0.28, 0.07, D + 0.2, frame, 0, y, 0));

  const ledGeo = new THREE.SphereGeometry(0.035, 12, 12);
  const ledColors = [0x7ad7a0, 0xdcb15a, SKY];
  const leds: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < UNITS; i++) {
    const u = new THREE.Group();
    u.position.y = -total / 2 + UNIT_H / 2 + i * (UNIT_H + GAP);
    body.add(u);
    u.add(box(W, UNIT_H, D, unitMat));
    u.add(outline(W, UNIT_H, D, 0.7));
    u.add(box(W - 0.2, UNIT_H - 0.12, 0.03, face, 0, 0, D / 2 + 0.012));
    for (let k = 0; k < 7; k++) u.add(box(0.025, UNIT_H - 0.22, 0.02, vent, 0.15 + k * 0.075, 0, D / 2 + 0.03));
    ledColors.forEach((c, k) => {
      const mat = emissive(c, 0.8);
      leds.push(mat);
      const led = new THREE.Mesh(ledGeo, mat);
      led.position.set(-0.85 + k * 0.12, 0, D / 2 + 0.04);
      u.add(led);
    });
  }

  // A ring of light that sweeps the rack from bottom to top, checking each unit
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.018, 8, 96), emissive(SKY, 0.9));
  ring.rotation.x = Math.PI / 2;
  body.add(ring);
  const trail = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.012, 8, 96), new THREE.MeshBasicMaterial({ color: BRASS_HI, transparent: true, opacity: 0.35 }));
  trail.rotation.x = Math.PI / 2;
  body.add(trail);

  const glow = halo(ctx, 4.2, SKY, 0.15);
  glow.position.y = -1.4;
  body.add(glow);

  const reach = total / 2 + 0.1;
  return {
    root,
    radius: 2.1,
    spin: 0.28,
    elev: 0.28,
    tilt: 0,
    update(_dt, t) {
      const y = Math.sin(t * 0.9) * reach;
      ring.position.y = y;
      trail.position.y = y - 0.12;
      leds.forEach((m, i) => {
        m.emissiveIntensity = 0.45 + 0.55 * Math.max(0, Math.sin(t * 3 + i * 1.3));
      });
    }
  };
}
