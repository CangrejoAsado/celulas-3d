// Construye los modelos 3D de las 4 células, parte por parte.
import * as THREE from 'three';
import { V, az, sembrar, ruido, elipse, caja, pastilla, cascara, lamina, tubo, bola, une, material } from './formas.js';

const PI = Math.PI, M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = V(0, 1, 0);
const malla = (g, m, p, rot, s) => { const o = new THREE.Mesh(g, m); if (p) o.position.set(...p); if (rot) o.rotation.set(...rot); if (s) Array.isArray(s) ? o.scale.set(...s) : o.scale.setScalar(s); return o; };
const grupo = (p, rot, s, ...hijos) => { const g = new THREE.Group(); if (p) g.position.set(...p); if (rot) g.rotation.set(...rot); if (s) g.scale.setScalar(s); if (hijos.length) g.add(...hijos); return g; };
function copias(geo, mat, lista) { // lista: [pos, escala, dirección del eje Y]
  const o = new THREE.InstancedMesh(geo, mat, lista.length);
  lista.forEach(([p, s = 1, d], i) => { d ? Q.setFromUnitVectors(Y, d) : Q.setFromEuler(new THREE.Euler(az(0, 6), az(0, 6), 0)); M4.compose(p, Q, s.isVector3 ? s : V(s, s, s)); o.setMatrixAt(i, M4); });
  o.frustumCulled = false; return o;
}
const dirAz = (zmin = -1, zmax = 1) => { const z = az(zmin, zmax), a = az(0, 2 * PI), r = Math.sqrt(1 - z * z); return V(r * Math.cos(a), r * Math.sin(a), z); };

class Celula {
  constructor(id, R, centro = [0, 0, 0]) { this.id = id; this.g = new THREE.Group(); this.partes = {}; this.tapas = []; this.ticks = []; this.R = R; this.centro = V(...centro); }
  parte(id, foco, r, dir = [foco[0] * 0.14, foco[1] * 0.14 + 0.12, 1], con = []) {
    const u = { apaga: { value: 0 }, hueco: { value: 0 } };
    const p = { id, g: new THREE.Group(), u, foco: V(...foco), r, dir: V(...dir).normalize(), con, mat: (o) => material(u, o) };
    this.g.add(p.g); this.partes[id] = p; return p;
  }
  // Capa exterior: medio cuenco fijo + tapa que se levanta al llegar a la parte "al"
  capa(p, radio, o, al, extra = []) {
    p.g.add(malla(cascara(radio, { de: PI / 2, a: PI, grosor: o.grosor, filas: 34, cols: 128 }), p.mat({ ...o, alfa: o.alfaFondo ?? 0.55, dos: true })));
    const t = new THREE.Group(); t.add(malla(cascara(radio, { de: 0, a: PI / 2, grosor: o.grosor, filas: 34, cols: 128 }), p.mat(o)), ...extra);
    t.children.forEach((c) => { c.material.transparent = true; c.material.userData.op = c.material.opacity; });
    p.g.add(t); this.tapas.push({ g: t, al }); return t;
  }
}

// ---------- Orgánulos ----------
function mito(p, abierta = true, c = '#ff8a3d') {
  const g = new THREE.Group(), a = 0.62, b = 0.33;
  if (!abierta) { g.add(malla(bola(1, 0.12, 2.5), p.mat({ color: c, borde: '#ffd9a0', relieve: 0.012, fr: 4 }), null, null, [0.42, 0.2, 0.2])); return g; }
  g.add(malla(cascara(pastilla(a, b, 0.04), { de: PI / 2, grosor: 0.035 }), p.mat({ color: c, borde: '#ffd9a0', relieve: 0.012, fr: 14 })));
  g.add(malla(cascara(pastilla(a - 0.06, b - 0.055, 0.04), { de: PI / 2, grosor: 0.03 }), p.mat({ color: '#d9443a', borde: '#ff9a6a', relieve: 0.01, fr: 18 })));
  const hs = [], B = b - 0.075, A = a - 0.08;
  for (let i = 0; i < 9; i++) {
    const x = -A + 0.09 + i * (2 * A - 0.18) / 8, h = B * Math.pow(Math.max(0, 1 - Math.abs(x / A) ** 3.2), 1 / 3.2), s = i % 2 ? 1 : -1;
    hs.push(lamina((u, v) => { const y = s * (h - u * h * 1.62), z = -Math.sqrt(Math.max(0, h * h - y * y)) * 0.95; return V(x + 0.018 * Math.sin(u * 7 + i) + 0.01 * Math.sin(v * 9), y, z + (0.015 - z) * v); }, { grosor: 0.052, nu: 22, nv: 10 }));
  }
  g.add(malla(une(hs), p.mat({ color: '#ffb347', borde: '#fff0c0', brillo: 0.5, relieve: 0.006, fr: 22 })));
  const at = []; for (let i = 0; i < 60; i++) { const x = az(-A * 0.8, A * 0.8); at.push([V(x, az(-B, B) * 0.6, az(-0.06, 0.02)), az(0.008, 0.014)]); }
  g.add(copias(bola(1, 0, 1, 8), p.mat({ color: '#fff3a8', luz: 0.7, relieve: 0 }), at));
  return g;
}
function cloro(p, abierto = true) {
  const g = new THREE.Group();
  if (!abierto) { g.add(malla(bola(1, 0.05, 2), p.mat({ color: '#3fa34d', borde: '#c8ff9a', relieve: 0.012, fr: 5 }), null, null, [0.42, 0.25, 0.22])); return g; }
  g.add(malla(cascara(elipse(0.66, 0.42, 0.3, 0.03), { de: PI / 2, grosor: 0.03 }), p.mat({ color: '#5fbf4a', borde: '#d8ff9a' })));
  g.add(malla(cascara(elipse(0.61, 0.375, 0.26, 0.03), { de: PI / 2, grosor: 0.022 }), p.mat({ color: '#2f7d3c', borde: '#8fe06a' })));
  const disco = new THREE.LatheGeometry([[0, -1], [0.82, -1], [0.96, -0.6], [1, 0], [0.96, 0.6], [0.82, 1], [0, 1]].map(([x, y]) => new THREE.Vector2(x, y)), 24);
  disco.deleteAttribute('uv');
  const l = [], cols = [[-0.42, 0, 4], [-0.23, 0.14, 5], [-0.22, -0.15, 4], [0, 0.0, 6], [0.2, 0.17, 4], [0.22, -0.14, 5], [0.42, 0.02, 4]], lam = [];
  cols.forEach(([x, y, n]) => { for (let i = 0; i < n; i++) l.push([V(x, y + (i - (n - 1) / 2) * 0.042, -0.05), V(0.088, 0.016, 0.088), V(0, 1, 0.32).normalize()]); });
  g.add(copias(disco, p.mat({ color: '#7ee04f', borde: '#f0ffb0', brillo: 0.7, relieve: 0.004 }), l));
  [[-0.42, 0, -0.23, 0.14], [-0.42, 0, -0.22, -0.15], [-0.23, 0.12, 0, 0.02], [-0.22, -0.13, 0, -0.04], [0, 0.03, 0.2, 0.15], [0, -0.03, 0.22, -0.12], [0.2, 0.15, 0.42, 0.03], [0.22, -0.14, 0.42, 0]].forEach(([x, y, X, Y2]) =>
    lam.push(lamina((u, v) => V(x + (X - x) * u, y + (Y2 - y) * (u * u * (3 - 2 * u)), -0.11 + 0.1 * v), { grosor: 0.014, nu: 14, nv: 4 })));
  g.add(malla(une(lam), p.mat({ color: '#4fae3f', borde: '#c8ff9a', relieve: 0 })));
  const al = []; for (let i = 0; i < 26; i++) al.push([V(az(-0.45, 0.45), az(-0.26, 0.26), az(-0.12, -0.05)), az(0.008, 0.016)]);
  g.add(copias(bola(1, 0, 1, 8), p.mat({ color: '#fff6c8', luz: 0.35, relieve: 0 }), al));
  return g;
}
function doble(curva, vueltas, sep, r, seg, cerrado) { // doble hélice sobre una curva
  const F = curva.computeFrenetFrames(seg, cerrado), a = [], b = [];
  for (let i = 0; i <= (cerrado ? seg - 1 : seg); i++) {
    const t = i / seg, p = curva.getPointAt(t), an = t * vueltas * 2 * PI, o = F.normals[i].clone().multiplyScalar(Math.cos(an) * sep).addScaledVector(F.binormals[i], Math.sin(an) * sep);
    a.push(p.clone().add(o)); b.push(p.clone().sub(o));
  }
  return [tubo(a, r, { seg, lados: 5, cerrado }), tubo(b, r, { seg, lados: 5, cerrado })];
}
function maraña(n, a, b, c, paso) {
  const out = []; let q = V();
  const d = dirAz();
  for (let i = 0; i < n; i++) {
    d.add(dirAz().multiplyScalar(0.75)).normalize();
    const s = q.clone().addScaledVector(d, paso);
    if ((s.x / a) ** 2 + (s.y / b) ** 2 + (s.z / c) ** 2 > 1) { d.copy(s).multiplyScalar(-1).normalize().add(dirAz().multiplyScalar(0.6)).normalize(); q = q.clone().addScaledVector(d, paso); } else q = s;
    out.push(q.clone());
  }
  return out;
}
function nucleo(C, c, r, col = '#7d5cff') {
  const p = C.parte('nucleo', [c[0], c[1], c[2] + 0.1], r * 1.25);
  const g = grupo(c, [-0.08, 0.1, 0]); p.g.add(g);
  const R = elipse(r, r * 0.95, r * 0.92, 0.03, 2);
  g.add(malla(cascara(R, { de: 0.98, grosor: r * 0.045, cols: 110 }), p.mat({ color: col, borde: '#d8c8ff', relieve: 0.018, fr: 8 })));
  g.add(malla(cascara((d) => R(d) - r * 0.085, { de: 1.0, grosor: r * 0.04, cols: 110 }), p.mat({ color: '#4a33c2', borde: '#9a86ff', relieve: 0.012 })));
  const po = []; for (let i = 0; i < 90; i++) { const y = 0.48 - (i / 90) * 1.35, a = i * 2.39996, s = Math.sqrt(Math.max(0, 1 - y * y)), d = V(s * Math.cos(a), s * Math.sin(a), y); po.push([d.clone().multiplyScalar(R(d) + 0.004), r * 0.05, d]); }
  const aro = new THREE.TorusGeometry(1, 0.42, 6, 12); aro.rotateX(PI / 2); aro.deleteAttribute('uv');
  g.add(copias(aro, p.mat({ color: '#ffd166', borde: '#fff', relieve: 0 }), po));
  const hebras = [], tonos = ['#4fc3ff', '#5b8cff', '#46e0d0'];
  tonos.forEach((t, k) => { const cv = new THREE.CatmullRomCurve3(maraña(46, r * 0.74, r * 0.7, r * 0.6, r * 0.24)); g.add(malla(une(doble(cv, 90, r * 0.017, r * 0.0135, 420, false)), p.mat({ color: t, borde: '#e0f7ff', luz: 0.12, relieve: 0 }))); });
  const nc = [r * 0.18, r * 0.08, r * 0.12];
  const n = C.parte('nucleolo', [c[0] + nc[0], c[1] + nc[1], c[2] + nc[2]], r * 0.45, undefined, ['nucleo']);
  n.g.add(malla(bola(r * 0.3, 0.16, 5, 48), n.mat({ color: '#ff5fa8', borde: '#ffd0ea', luz: 0.12, relieve: 0.014, fr: 14 }), [c[0] + nc[0], c[1] + nc[1], c[2] + nc[2]]));
  const gr = []; for (let i = 0; i < 46; i++) gr.push([V(c[0] + nc[0], c[1] + nc[1], c[2] + nc[2]).addScaledVector(dirAz(-0.3, 1), r * az(0.3, 0.4)), r * az(0.018, 0.035)]);
  n.g.add(copias(bola(1, 0, 1, 10), n.mat({ color: '#ffd166', relieve: 0 }), gr));
  return p;
}
function rer(C, id, c, radios, a0, a1, z0, z1, foco, r) {
  const p = C.parte(id, foco, r), hs = [], rb = [];
  radios.forEach((R, k) => {
    const S = (u, v) => { const a = a0 + (a1 - a0) * (0.04 * k + u * (1 - 0.07 * k)), w = R + 0.028 * Math.sin(a * 7 + k * 1.7) + 0.03 * Math.sin(v * 5 + k); return V(c[0] + w * Math.cos(a), c[1] + w * Math.sin(a), c[2] + z0 + (z1 - z0) * v + 0.05 * Math.sin(a * 5 + k)); };
    hs.push(lamina(S, { grosor: 0.062, nu: 54, nv: 9 }));
    for (let i = 0; i < 120; i++) { const u = az(0.04, 0.96), v = az(0.08, 1), q = S(u, v), n = V(q.x - c[0], q.y - c[1], 0).normalize(); rb.push([q.addScaledVector(n, (i % 2 ? 1 : -1) * 0.038), az(0.016, 0.023)]); }
    for (let i = 0; i < 26; i++) rb.push([S(az(0.03, 0.97), 0.995).add(V(0, 0, 0.012)), az(0.015, 0.021)]);
  });
  p.g.add(malla(une(hs), p.mat({ color: '#2fb8c9', borde: '#b8fbff', relieve: 0.008, fr: 14 })));
  p.g.add(copias(bola(1, 0, 1, 7), p.mat({ color: '#ffd166', borde: '#fff', relieve: 0 }), rb));
  return p;
}
function rel(C, c, s, id = 'rel') {
  const p = C.parte(id, [c[0], c[1], c[2] + 0.1], s * 1.15), nod = [], gs = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) nod.push(V((i - 2) * 0.4 + (j % 2) * 0.2, (j - 1.5) * 0.36, 0).add(V(az(-0.1, 0.1), az(-0.1, 0.1), az(-0.3, 0.3))));
  const une2 = (a, b) => { const m = a.clone().lerp(b, 0.5).add(V(az(-0.09, 0.09), az(-0.09, 0.09), az(-0.12, 0.12))); gs.push(tubo([a, m, b], 0.066, { seg: 12, lados: 10 })); };
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const k = i * 4 + j; if (j < 3) une2(nod[k], nod[k + 1]); if (i < 4) une2(nod[k], nod[k + 4]); if (i < 4 && j % 2 && j < 3) une2(nod[k], nod[k + 5]); }
  nod.forEach((n) => { const b = bola(0.086, 0, 1, 14); b.translate(n.x, n.y, n.z); gs.push(b); });
  p.g.add(grupo(c, [0.15, 0.1, 0.1], s, malla(une(gs), p.mat({ color: '#b07cff', borde: '#f0dcff', relieve: 0.012, fr: 9 }))));
  return p;
}
function golgi(C, c, s, rot = 0) {
  const p = C.parte('golgi', [c[0], c[1], c[2]], s * 0.95), hs = [], g = grupo(c, [0.42, 0, rot], s); p.g.add(g);
  for (let k = 0; k < 6; k++) {
    const w = 0.74 - Math.abs(k - 2) * 0.07;
    const q = lamina((u, v) => { const a = v * 2 * PI, x = u * w * Math.cos(a), y = u * w * 0.52 * Math.sin(a); return V(x, y, -(0.42 * x * x) + 0.018 * Math.sin(a * 3 + k) * u); }, { grosor: 0.05, nu: 16, nv: 44, gira: true, abulta: 1.1 });
    q.rotateX(-PI / 2); q.translate(0, (k - 2.5) * 0.118, 0); hs.push(q);
  }
  g.add(malla(une(hs), p.mat({ color: '#ff9f43', borde: '#fff0c4', relieve: 0.008, fr: 12 })));
  const ve = []; for (let i = 0; i < 34; i++) { const a = az(0, 2 * PI), k = az(-0.4, 0.42), w = az(0.76, 0.98); ve.push([V(w * Math.cos(a), k - 0.32 * Math.cos(a) ** 2, w * 0.55 * Math.sin(a)), az(0.032, 0.062)]); }
  for (let i = 0; i < 12; i++) ve.push([V(az(-0.45, 0.45), (i % 2 ? 1 : -1) * az(0.42, 0.56), az(-0.2, 0.25)), az(0.035, 0.06)]);
  const vs = copias(bola(1, 0, 1, 16), p.mat({ color: '#ffd38a', borde: '#fff', relieve: 0 }), ve); g.add(vs);
  C.ticks.push((t) => { vs.position.y = Math.sin(t * 0.8) * 0.012; });
  return p;
}
function ribos(C, puntos, hero, s = 0.2) {
  const p = C.parte('ribosomas', hero, s * 2.1, [0.15, 0.1, 1]);
  const m = p.mat({ color: '#ffd166', borde: '#fff', relieve: 0 });
  p.g.add(copias(une([bola(1, 0.1, 3, 7), bola(0.7, 0.1, 3, 7).translate(0, 1.1, 0)]), m, puntos.map((q) => [q, az(0.02, 0.028)])));
  // Muestra ampliada: ribosoma leyendo un ARN mensajero
  const h = grupo(hero, null, s); p.muestra = h; p.g.add(h);
  h.add(malla(bola(1, 0.2, 4, 56), p.mat({ color: '#ffb52e', borde: '#fff2c0', relieve: 0.018, fr: 6 }), [0, 0.62, -0.1], null, [1, 0.82, 0.85]));
  h.add(malla(bola(0.82, 0.22, 4, 56), p.mat({ color: '#ff7a59', borde: '#ffe0c8', relieve: 0.018, fr: 6 }), [0, -0.62, -0.1], null, [1.12, 0.52, 0.85]));
  const hebra = new THREE.Group(), pts = []; for (let i = 0; i <= 40; i++) pts.push(V((i - 20) * 0.16, -0.08 + 0.05 * Math.sin(i * 0.8), 0.5));
  hebra.add(malla(tubo(pts, 0.045, { seg: 160 }), p.mat({ color: '#6cc7ff', borde: '#fff', luz: 0.25, relieve: 0 })));
  const col = ['#ff5f7e', '#9be564', '#6cc7ff', '#ffd166'], letra = new THREE.CylinderGeometry(0.03, 0.03, 0.2, 6); letra.deleteAttribute('uv');
  col.forEach((k, j) => { const l = []; for (let i = j; i < 72; i += 4) { const x = -3.15 + i * 0.0875; l.push([V(x, -0.18 + 0.05 * Math.sin((x / 0.16 + 20) * 0.8), 0.5), 1, Y]); } hebra.add(copias(letra, p.mat({ color: k, luz: 0.3, relieve: 0 }), l)); });
  h.add(hebra);
  const cad = []; for (let i = 0; i < 17; i++) cad.push(V(0.1 + 0.3 * Math.sin(i * 0.75) + i * 0.035, 1.25 + i * 0.115, 0.1 + 0.26 * Math.cos(i * 0.75)));
  const ca = new THREE.Group(); cad.forEach((q, i) => ca.add(malla(bola(0.105, 0, 1, 16), p['m' + i % 3] ||= p.mat({ color: ['#ff7ac0', '#9be564', '#c9a6ff'][i % 3], borde: '#fff', relieve: 0 }), [q.x, q.y, q.z]))); h.add(ca);
  C.ticks.push((t) => { hebra.position.x = -((t * 0.12) % 0.35); ca.children.forEach((b, i) => { const k = (t * 0.7) % 1; b.position.lerpVectors(cad[i], cad[Math.min(16, i + 1)], k); }); });
  return p;
}
function bolsa(p, c, r, col, borde, dentro, n = 40) {
  const g = grupo(c, [0, 0, 0]);
  g.add(malla(cascara(elipse(r, r, r, 0.04, 3), { de: 0.95, grosor: r * 0.09, filas: 26, cols: 60 }), p.mat({ color: col, borde, relieve: 0.01, fr: 16 })));
  const l = []; for (let i = 0; i < n; i++) l.push([dirAz(-1, 0.55).multiplyScalar(r * az(0.1, 0.78)), r * az(0.06, 0.15)]);
  g.add(copias(bola(1, 0.25, 4, 12), p.mat({ color: dentro, borde: '#fff', luz: 0.1, relieve: 0 }), l));
  return g;
}
function peroxi(C, c, r, otros) {
  const p = C.parte('peroxisoma', c, r * 1.5);
  p.g.add(bolsa(p, c, r, '#36c98f', '#c8ffe4', '#a8ffd8', 26));
  p.g.add(malla(new THREE.BoxGeometry(r * 0.55, r * 0.55, r * 0.55).toNonIndexed(), p.mat({ color: '#eafff4', borde: '#fff', luz: 0.3, relieve: 0, rug: 0.15 }), c, [0.5, 0.6, 0.2]));
  p.g.add(copias(bola(1, 0.06, 3, 20), p.mat({ color: '#36c98f', borde: '#c8ffe4' }), otros.map((o) => [V(...o), r * az(0.65, 0.9)])));
}
function muestraMembrana(p, pos) {
  p.foco = V(...pos); p.r = 0.95; p.dir = V(0.42, 0.62, 1).normalize();
  const h = grupo(pos, null, 1); p.muestra = h; p.g.add(h);
  const cab = [], col = [], n = 17, m = 11, paso = 0.1, onda = (x, z) => 0.05 * Math.sin(x * 3.2) + 0.03 * Math.cos(z * 4);
  const ocupa = (x, z) => Math.hypot(x - 0.32, z - 0.12) < 0.2 || Math.hypot(x + 0.42, z - 0.05) < 0.16;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const x = (i - (n - 1) / 2) * paso + (j % 2) * 0.05, z = (j - (m - 1) / 2) * 0.088; if (ocupa(x, z)) continue;
    const y = onda(x, z);
    for (const s of [1, -1]) { cab.push([V(x, y + s * 0.2, z), 0.047]); for (const k of [-0.017, 0.017]) col.push([V(x + k, y + s * 0.09, z), 1, V(az(-0.1, 0.1), 1, az(-0.1, 0.1)).normalize()]); }
  }
  h.add(copias(bola(1, 0, 1, 11), p.mat({ color: '#ff6f91', borde: '#ffd8e2', relieve: 0 }), cab));
  const ci = new THREE.CylinderGeometry(0.009, 0.009, 0.17, 5); ci.deleteAttribute('uv');
  h.add(copias(ci, p.mat({ color: '#ffd9a0', relieve: 0 }), col));
  const canal = []; for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI, b = bola(0.09, 0.06, 2, 28); b.scale(1, 3.4, 1); b.translate(0.32 + 0.115 * Math.cos(a), 0.03, 0.12 + 0.115 * Math.sin(a)); canal.push(b); }
  h.add(malla(une(canal), p.mat({ color: '#6c8cff', borde: '#dfe6ff', relieve: 0.02, fr: 14 })));
  const pr = bola(0.14, 0.12, 1.6, 36); pr.scale(1, 2, 1);
  h.add(malla(pr, p.mat({ color: '#46d6b4', borde: '#e0fff6', relieve: 0.02, fr: 14 }), [-0.42, 0.06, 0.05]));
  const az2 = [[-0.42, 0.34, 0.05], [-0.4, 0.43, 0.07], [-0.36, 0.51, 0.06], [-0.46, 0.51, 0.09], [-0.31, 0.58, 0.05], [-0.52, 0.58, 0.08], [-0.36, 0.61, 0.1]].map((q) => [V(...q), 0.042]);
  h.add(copias(bola(1, 0, 1, 12), p.mat({ color: '#b6f36a', borde: '#fff', relieve: 0 }), az2));
  const gl = p.mat({ color: '#ffe28a', luz: 0.5, relieve: 0 }), mov = [0, 0.33, 0.66].map(() => { const b = malla(bola(0.035, 0, 1, 12), gl); h.add(b); return b; });
  return (t) => mov.forEach((b, i) => { const k = (t * 0.22 + i / 3) % 1; b.position.set(0.32 + 0.03 * Math.sin(k * 9), 0.62 - k * 1.2, 0.12 + 0.02 * Math.cos(k * 7)); b.scale.setScalar(Math.min(1, 8 * k, 8 * (1 - k))); });
}
function gel(C, radio, prof, f, r, color, vol, foco = [0, 0, 0]) {
  const p = C.parte('citoplasma', foco, r, [0.1, 0.25, 1]);
  p.g.add(malla(lamina((u, v) => { const a = v * 2 * PI, d = V(Math.cos(a), Math.sin(a), 0), R = radio(d) * f * u; return V(R * d.x, R * d.y, prof + 0.05 * ruido(R * d.x * 1.5, R * d.y * 1.5, 3)); }, { grosor: 0.06, nu: 16, nv: 80, gira: true }), p.mat({ color, borde: color, alfa: 0.5, relieve: 0.05, fr: 3, dos: true, fres: 2 })));
  const l = []; for (let i = 0; i < 420; i++) l.push([V(...vol()), az(0.008, 0.024)]);
  const o = copias(bola(1, 0, 1, 6), p.mat({ color, borde: '#fff', luz: 0.35, relieve: 0 }), l); p.g.add(o);
  C.ticks.push((t) => { o.position.set(Math.sin(t * 0.3) * 0.05, Math.cos(t * 0.23) * 0.05, 0); });
  return p;
}
function fibras(C, foco, r, gruesas, finas, dir) {
  const p = C.parte('citoesqueleto', foco, r, dir || [0.1, 0.12, 1]);
  p.g.add(malla(une(gruesas.map((q) => tubo(q, 0.019, { seg: 26, lados: 6 }))), p.mat({ color: '#6ff08a', borde: '#d8ffe0', brillo: 0.25, luz: 0.05, relieve: 0 })));
  if (finas.length) p.g.add(malla(une(finas.map((q) => tubo(q, 0.009, { seg: 14, lados: 4 }))), p.mat({ color: '#ff7aa6', borde: '#ffd8e6', brillo: 0.25, luz: 0.1, relieve: 0 })));
  return p;
}
const esparce = (n, a, b, c, zc, libres = []) => { const o = []; let k = 0; while (o.length < n && k++ < n * 30) { const d = dirAz(-1, 1).multiplyScalar(Math.cbrt(az(0, 1))), q = V(d.x * a, d.y * b, zc + d.z * c); if (libres.every(([x, y, z, r]) => q.distanceTo(V(x, y, z)) > r)) o.push(q); } return o; };

// ---------- Célula animal ----------
function animal() {
  sembrar(11); const C = new Celula('animal', 2.75), R = elipse(2.75, 2.5, 2.1, 0.07, 1.7), cn = [-0.45, 0.2, -0.15];
  const mb = C.parte('membrana', [0, 0, 0], 1);
  C.capa(mb, R, { color: '#ff6f91', borde: '#ffc2d4', brillo: 0.8, alfa: 0.2, grosor: 0.09, relieve: 0.05, fr: 3.2, alfaFondo: 0.62 }, 'citoplasma');
  C.ticks.push(muestraMembrana(mb, [0.4, 0.2, 3.1]));
  gel(C, R, -0.6, 0.93, 2.5, '#5a7dff', () => { const d = dirAz(-0.8, 0.35).multiplyScalar(az(0.5, 0.95)); return [d.x * 2.5, d.y * 2.25, d.z * 1.4]; });
  nucleo(C, cn, 0.98);
  rer(C, 'rer', cn, [1.13, 1.27, 1.41, 1.55], 2.5, 4.55, -0.5, 0.42, [cn[0] - 1.0, cn[1] - 0.95, 0.15], 0.95);
  rel(C, [-0.15, -1.75, -0.05], 0.62);
  golgi(C, [1.35, 0.95, 0.1], 0.72, -0.75);
  const mt = C.parte('mitocondria', [1.45, -0.7, 0.15], 0.72);
  mt.g.add(grupo([1.45, -0.7, 0.15], [-0.1, 0.1, 0.25], 1, mito(mt)));
  [[-2.05, 0.95, 0, 0.9], [-0.55, 1.75, 0, 0.1], [1.0, -1.65, -0.1, -0.5], [2.15, 0.35, -0.3, 1.5], [-1.45, 1.45, -0.4, 0.6]].forEach(([x, y, z, a]) => mt.g.add(grupo([x, y, z], [0, 0.3, a], 0.95, mito(mt, false))));
  const li = C.parte('lisosoma', [0.45, 1.75, 0.15], 0.42);
  li.g.add(bolsa(li, [0.45, 1.75, 0.15], 0.27, '#e8483f', '#ffc0a8', '#ffe07a'));
  li.g.add(copias(bola(1, 0.06, 3, 20), li.mat({ color: '#e8483f', borde: '#ffc0a8' }), [[2.2, -0.35, 0.1], [-2.2, 0.2, 0.05], [0.6, -1.2, -0.3], [-1.05, 1.95, 0]].map((q) => [V(...q), az(0.13, 0.19)])));
  peroxi(C, [2.0, 0.2, 0.35], 0.2, [[1.75, -1.35, 0], [-1.7, -1.55, 0.1], [0.05, 1.45, 0.25]]);
  const ce = C.parte('centriolos', [0.82, 0.02, 0.4], 0.4), tri = new THREE.CylinderGeometry(0.024, 0.024, 0.36, 8); tri.deleteAttribute('uv');
  const cil = () => { const l = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI; for (let k = 0; k < 3; k++) { const q = 0.115 + k * 0.032, b = a + k * 0.2; l.push([V(q * Math.cos(b), 0, q * Math.sin(b)), 1, Y]); } } return copias(tri, ce.mat({ color: '#7fd046', borde: '#e4ffc0', brillo: 0.28, luz: 0, relieve: 0 }), l); };
  ce.g.add(grupo([0.72, 0.1, 0.4], [0.95, 0, -0.35], 0.95, cil()), grupo([1.02, -0.14, 0.42], [0.25, 0.3, 1.25], 0.95, cil()));
  ribos(C, esparce(260, 2.4, 2.15, 1.2, -0.1, [[...cn, 1.1], [1.45, -0.7, 0.15, 0.55], [1.35, 0.95, 0.1, 0.6], [0.82, 0, 0.4, 0.3]]), [0.45, -1.1, 0.75], 0.17);
  const gr = [], fi = [];
  for (let i = 0; i < 34; i++) { const a = i / 34 * 2 * PI + az(-0.1, 0.1), d = V(Math.cos(a), Math.sin(a), az(-0.55, 0.1)).normalize(), f = d.clone().multiplyScalar(R(d) * 0.95), o = V(0.85, 0, 0.15); if (f.distanceTo(o) < 0.5) continue; const m = o.clone().lerp(f, 0.5); m.z -= f.x < 0.4 ? 0.95 : 0.3; gr.push([o, m, f]); }
  for (let i = 0; i < 110; i++) { const d = dirAz(-0.9, 0), e = d.clone().add(dirAz().multiplyScalar(0.4)).normalize(); if (e.z > 0) e.z *= -1; const m = d.clone().add(e).normalize(); fi.push([d, m, e].map((q) => q.clone().multiplyScalar(R(q) * 0.94))); }
  fibras(C, [0, 0, 0], 2.6, gr, fi);
  return C;
}

// ---------- Célula vegetal ----------
function vegetal() {
  sembrar(23); const C = new Celula('vegetal', 3.3), W = caja(3.15, 2.35, 1.75, 5, 0.02), R = caja(2.95, 2.15, 1.55, 5, 0.02), cn = [-1.85, 0.95, -0.1];
  const pa = C.parte('pared', [-1.2, 0.8, 1.6], 1.5, [-0.3, 0.35, 1]);
  const fib = []; for (let i = 0; i < 90; i++) { const d = dirAz(0.25, 1), e = d.clone().add(V(i % 2 ? 0.5 : 0.35, i % 2 ? 0.3 : -0.45, 0)).normalize(), l = []; for (let k = 0; k < 7; k++) { const q = d.clone().lerp(e, k / 6).normalize(); l.push(q.multiplyScalar(W(q) + 0.012)); } fib.push(tubo(l, 0.014, { seg: 14, lados: 5 })); }
  C.capa(pa, W, { color: '#8fcf4a', borde: '#f0ffc0', alfa: 0.34, grosor: 0.17, relieve: 0.05, fr: 6, alfaFondo: 0.9 }, 'membrana', [malla(une(fib), pa.mat({ color: '#e4f7a0', borde: '#fff', relieve: 0 }))]);
  const pl = C.parte('plasmodesmos', [3.3, 0.1, -0.35], 0.85, [0.35, 0.3, 1]), tb = [], ar = [], cy = new THREE.CylinderGeometry(0.055, 0.055, 0.7, 14, 1, true); cy.deleteAttribute('uv');
  for (let j = 0; j < 5; j++) for (let k = 0; k < 3; k++) { const y = 0.1 + (j - 2) * 0.26, z = -0.1 - k * 0.27; tb.push([V(3.3, y, z), 1, V(1, 0, 0)]); ar.push([V(3.18, y, z), 0.075, V(1, 0, 0)], [V(3.44, y, z), 0.075, V(1, 0, 0)]); }
  const aro = new THREE.TorusGeometry(1, 0.35, 8, 18); aro.rotateX(PI / 2); aro.deleteAttribute('uv');
  pl.g.add(copias(cy, pl.mat({ color: '#ffd166', borde: '#fff', dos: true, relieve: 0 }), tb), copias(aro, pl.mat({ color: '#ff9f43', borde: '#fff', relieve: 0 }), ar));
  pl.g.add(malla(lamina((u, v) => V(3.55 + 0.03 * Math.sin(v * 6), -0.75 + u * 1.7, -0.95 + v * 1.15), { grosor: 0.16, nu: 30, nv: 20 }), pl.mat({ color: '#8fcf4a', borde: '#f0ffc0', alfa: 0.45, relieve: 0.03 })));
  const mb = C.parte('membrana', [0, 0, 0], 1);
  C.capa(mb, R, { color: '#ffb0a0', borde: '#ffe6da', brillo: 0.6, alfa: 0.2, grosor: 0.05, relieve: 0.02, fr: 4, alfaFondo: 0.4 }, 'citoplasma');
  C.ticks.push(muestraMembrana(mb, [0.4, 0.2, 2.6]));
  gel(C, R, -0.75, 0.97, 2.7, '#43c7a0', () => [az(-2.7, 2.7), az(-1.9, 1.9), az(-0.7, 0.4)]);
  const va = C.parte('vacuola', [0.95, -0.15, -0.1], 1.55), vr = caja(1.42, 1.12, 0.95, 2.8, 0.06, 1.6);
  va.g.add(malla(cascara(vr, { de: 0, a: PI, grosor: 0.05, cols: 110 }), va.mat({ color: '#4aa8ff', borde: '#d4f0ff', brillo: 0.9, alfa: 0.3, relieve: 0.03, fr: 3, rug: 0.12 }), [0.95, -0.15, -0.15]));
  const bu = copias(bola(1, 0, 1, 14), va.mat({ color: '#bfe6ff', borde: '#fff', luz: 0.15, relieve: 0 }), esparce(60, 1.05, 0.8, 0.6, 0).map((q) => [q.add(V(0.95, -0.15, -0.15)), az(0.015, 0.05)])); va.g.add(bu);
  C.ticks.push((t) => { bu.position.y = Math.sin(t * 0.5) * 0.05; });
  const cl = C.parte('cloroplasto', [-1.8, -1.05, 0.25], 0.78);
  cl.g.add(grupo([-1.8, -1.05, 0.25], [-0.1, 0.05, 0.12], 1.05, cloro(cl)));
  [[1.65, 1.55, 0, 0.05], [2.55, 0.95, -0.05, 1.3], [2.6, -0.85, 0, 1.6], [1.75, -1.65, 0.05, -0.1], [0.55, -1.7, 0, 0.15], [-2.55, 0.1, -0.35, 1.4]].forEach(([x, y, z, a]) => cl.g.add(grupo([x, y, z], [0.2, 0.2, a], 0.95, cloro(cl, false))));
  nucleo(C, cn, 0.68);
  rer(C, 'rer', cn, [0.79, 0.89, 0.99], -1.15, 0.75, -0.4, 0.4, [cn[0] + 0.8, cn[1] - 0.2, 0.15], 0.75);
  rel(C, [-1.35, -0.25, 0], 0.4);
  golgi(C, [-0.25, 1.45, 0.15], 0.5, 0.1);
  const mt = C.parte('mitocondria', [-0.6, -1.4, 0.25], 0.62);
  mt.g.add(grupo([-0.6, -1.4, 0.25], [-0.1, 0.1, -0.35], 0.82, mito(mt)));
  [[0.75, 1.65, -0.2, 0.2], [2.62, 0.1, 0.05, 1.4], [-2.6, -0.5, 0, 1.2], [1.2, -1.75, -0.35, 0.1]].forEach(([x, y, z, a]) => mt.g.add(grupo([x, y, z], [0, 0.2, a], 0.7, mito(mt, false))));
  peroxi(C, [-2.55, -0.45, 0.45], 0.19, [[2.3, 1.55, 0.1], [2.35, -1.55, 0.1], [-1.05, 1.75, 0]]);
  ribos(C, esparce(260, 2.7, 1.9, 0.5, -0.1, [[...cn, 0.75], [0.95, -0.15, -0.1, 1.5], [-1.8, -1.05, 0.2, 0.7], [-0.25, 1.45, 0.1, 0.5]]), [-0.45, 0.45, 0.75], 0.15);
  const gr = []; for (let i = 0; i < 26; i++) { const x = -2.6 + i * 0.21, l = []; for (let k = 0; k <= 8; k++) { const a = PI + 0.05 + (k / 8) * (PI - 0.1), d = V(x / 2.8 * 1.1, Math.cos(a) * 0.9, Math.sin(a) * 0.7).normalize(); l.push(d.multiplyScalar(R(d) * 0.95)); } gr.push(l); }
  fibras(C, [0, 0, 0], 3, gr, [], [0.12, 0.2, 1]);
  return C;
}

// ---------- Bacteria ----------
function bacteria() {
  sembrar(37); const C = new Celula('bacteria', 3.3, [0.75, 0, 0]);
  const Rc = pastilla(2.62, 1.36, 0.05), Rp = pastilla(2.42, 1.17), Rm = pastilla(2.3, 1.05);
  const fl = C.parte('flagelo', [3.7, 0.1, 0], 1.75, [0.15, 0.2, 1]);
  const mf = fl.mat({ color: '#ffd166', borde: '#fff6d0', relieve: 0 }), mb2 = fl.mat({ color: '#ff7a4d', borde: '#ffe0c8', relieve: 0 }), hel = [];
  [[2.45, 0.05, 0.1, 0], [2.32, 0.55, -0.1, 0.22], [2.32, -0.5, 0, -0.2]].forEach(([x, y, z, a], j) => {
    const pts = []; for (let i = 0; i <= 90; i++) { const u = i / 90, am = 0.2 * Math.min(1, u * 5); pts.push(V(u * (3 - j * 0.35), am * Math.cos(u * 22), am * Math.sin(u * 22))); }
    const h = malla(tubo(pts, 0.034, { seg: 260, lados: 8 }), mf), g = grupo([x, y, z], [0, 0, a], 1, h); hel.push(h);
    for (const [q, r] of [[-0.12, 0.1], [-0.02, 0.13], [0.09, 0.09]]) { const t = new THREE.TorusGeometry(r, 0.035, 10, 24); t.deleteAttribute('uv'); h.add(malla(t, mb2, [q, 0, 0], [0, PI / 2, 0])); }
    fl.g.add(g);
  });
  C.ticks.push((t) => hel.forEach((h, i) => { h.rotation.x = -t * (5 + i * 0.6); }));
  const pi = C.parte('pili', [-1.6, 1.15, 0.3], 0.95, [-0.25, 0.4, 1]), pelo = new THREE.CylinderGeometry(0.007, 0.013, 1, 5); pelo.translate(0, 0.5, 0); pelo.deleteAttribute('uv');
  const mk = (z0, z1, n) => { const l = []; for (let i = 0; i < n; i++) { const d = dirAz(z0, z1); d.x *= 1.5; d.normalize(); if (d.x > 0.93) continue; const q = d.clone().multiplyScalar(Rp(d)), nn = V(Math.sign(q.x) * Math.abs(q.x / 2.4) ** 3, q.y, q.z).normalize().add(dirAz().multiplyScalar(0.15)).normalize(); l.push([q, V(1, az(0.42, 0.62), 1), nn]); } return l; };
  const mp = () => pi.mat({ color: '#ffe9b8', borde: '#fff', relieve: 0 });
  pi.g.add(copias(pelo, mp(), mk(-0.9, 0.02, 210)));
  const tp = grupo(null, null, 1, copias(pelo, mp(), mk(0.02, 0.95, 200))); tp.children[0].material.transparent = true; tp.children[0].material.userData.op = 1; pi.g.add(tp); C.tapas.push({ g: tp, al: 'pared' });
  pi.g.add(malla(une([tubo([V(-1.9, 0.85, 0), V(-2.3, 1.5, 0.1), V(-2.9, 1.85, 0), V(-3.3, 2.4, 0.1)], 0.026, { seg: 40 }), tubo([V(-0.6, 1.1, 0), V(-0.5, 1.7, 0.1), V(-0.85, 2.2, 0), V(-0.7, 2.6, 0)], 0.026, { seg: 40 })]), pi.mat({ color: '#ffc46b', borde: '#fff', relieve: 0 })));
  const ca = C.parte('capsula', [-0.6, 0.3, 0.6], 1.75, [-0.15, 0.3, 1]);
  C.capa(ca, Rc, { color: '#ffcf70', borde: '#fff3c8', brillo: 0.8, alfa: 0.2, grosor: 0.15, relieve: 0.09, fr: 4, rug: 0.15, alfaFondo: 0.32 }, 'pared');
  const pa = C.parte('pared', [-0.5, 0.2, 0.6], 1.6, [-0.15, 0.3, 1]);
  const red = []; for (let i = 0; i < 30; i++) { const x = -2.1 + i * 0.145, l = []; for (let k = 0; k <= 12; k++) { const a = 0.08 + k / 12 * (PI - 0.16), d = V(x / 2.42 * 2, Math.cos(a), Math.sin(a)); const rr = 1.17 * Math.pow(1 - Math.abs(x / 2.42) ** 3.2, 1 / 3.2) + 0.012; l.push(V(x, d.y * rr, d.z * rr)); } red.push(tubo(l, 0.014, { seg: 26, lados: 5 })); }
  for (let k = 1; k < 13; k++) { const a = k / 13 * PI, l = []; for (let i = 0; i <= 16; i++) { const x = -2.15 + i * 0.268, rr = 1.17 * Math.pow(1 - Math.abs(x / 2.42) ** 3.2, 1 / 3.2) + 0.012; l.push(V(x, Math.cos(a) * rr, Math.sin(a) * rr)); } red.push(tubo(l, 0.009, { seg: 40, lados: 4 })); }
  C.capa(pa, Rp, { color: '#e8772e', borde: '#ffd9a8', alfa: 0.42, grosor: 0.09, relieve: 0.02, fr: 10, alfaFondo: 0.9 }, 'membrana', [malla(une(red), pa.mat({ color: '#ffd59a', borde: '#fff', relieve: 0 }))]);
  const mb = C.parte('membrana', [0, 0, 0], 1);
  C.capa(mb, Rm, { color: '#ff6f91', borde: '#ffd0dc', alfa: 0.3, grosor: 0.05, relieve: 0.02, fr: 5, alfaFondo: 0.6 }, 'citoplasma');
  C.ticks.push(muestraMembrana(mb, [0, 0.1, 2.2]));
  gel(C, Rm, -0.5, 0.86, 2.2, '#e8b04a', () => { const x = az(-2, 2), a = az(0, 2 * PI), r = az(0.1, 0.9); return [x, r * Math.cos(a), Math.min(0.35, r * Math.sin(a))]; });
  const nu = C.parte('nucleoide', [-0.1, 0, 0], 1.25);
  const cv = new THREE.CatmullRomCurve3(maraña(150, 1.15, 0.55, 0.42, 0.3), true);
  nu.g.add(malla(une(doble(cv, 260, 0.022, 0.017, 1900, true)), nu.mat({ color: '#5fd0ff', borde: '#eafaff', luz: 0.12, relieve: 0 }), [-0.1, 0, -0.02]));
  const ps = C.parte('plasmidos', [1.6, 0.18, 0.3], 0.5); let k = 0;
  for (const [x, y, z, r, a] of [[1.6, 0.18, 0.3, 0.25, 0.4], [-1.65, -0.3, 0.2, 0.2, -0.6], [-1.6, 0.4, 0, 0.17, 1]]) {
    const pt = []; for (let i = 0; i < 24; i++) { const b = i / 24 * 2 * PI; pt.push(V(r * Math.cos(b) * (1 + 0.1 * Math.sin(3 * b)), r * Math.sin(b), 0.05 * Math.sin(2 * b))); }
    const m = malla(une(doble(new THREE.CatmullRomCurve3(pt, true), 14, 0.026, 0.017, 260, true)), ps.mat({ color: k ? '#ff9adf' : '#ff5fc4', borde: '#ffe0f6', luz: 0.15, relieve: 0 }), [x, y, z], [a, 0.3, 0]); ps.g.add(m);
    const s = 0.25 + k++ * 0.1; C.ticks.push((t) => { m.rotation.z = t * s; });
  }
  ribos(C, esparce(420, 2.05, 0.92, 0.6, -0.1, [[-0.1, 0, 0, 0.62], [1.6, 0.18, 0.3, 0.33]]), [0.95, -0.55, 0.65], 0.14);
  return C;
}

// ---------- Levadura ----------
function levadura() {
  sembrar(53); const C = new Celula('levadura', 2.85, [0.35, 0.3, 0]), W = elipse(2.2, 1.95, 1.75, 0.02), R = elipse(2.05, 1.8, 1.6, 0.02), cn = [0.6, 0.3, -0.1], cy = [2.15, 1.7, -0.1];
  const pa = C.parte('pared', [-0.4, 0.4, 1.3], 1.5, [-0.25, 0.35, 1]);
  const ci = new THREE.TorusGeometry(0.2, 0.055, 12, 40); ci.deleteAttribute('uv'); const dc = V(-0.45, 0.35, 0.8).normalize(), cic = malla(ci, pa.mat({ color: '#e8d4ff', borde: '#fff', relieve: 0.02 }));
  cic.position.copy(dc).multiplyScalar(W(dc)); cic.quaternion.setFromUnitVectors(V(0, 0, 1), dc);
  C.capa(pa, W, { color: '#b48cff', borde: '#f2e4ff', brillo: 0.8, alfa: 0.34, grosor: 0.16, relieve: 0.06, fr: 5, alfaFondo: 0.88 }, 'membrana', [cic]);
  const mb = C.parte('membrana', [0, 0, 0], 1);
  C.capa(mb, R, { color: '#ff7f9f', borde: '#ffd6e0', alfa: 0.24, grosor: 0.05, relieve: 0.02, fr: 4, alfaFondo: 0.55 }, 'citoplasma');
  C.ticks.push(muestraMembrana(mb, [0.1, 0.1, 2.7]));
  gel(C, R, -0.6, 0.9, 2, '#6f8cff', () => { const d = dirAz(-0.7, 0.35).multiplyScalar(az(0.4, 0.93)); return [d.x * 1.95, d.y * 1.7, d.z * 1.2]; });
  nucleo(C, cn, 0.62);
  rer(C, 're', cn, [0.73, 0.83, 0.93], -2.5, -0.35, -0.35, 0.38, [cn[0] + 0.05, cn[1] - 0.75, 0.15], 0.72);
  golgi(C, [0.35, 1.3, 0.1], 0.42, 0.1);
  const va = C.parte('vacuola', [-0.95, -0.25, 0], 0.98);
  va.g.add(malla(cascara(elipse(0.78, 0.74, 0.7, 0.05), { grosor: 0.04 }), va.mat({ color: '#4ab8ff', borde: '#d8f4ff', brillo: 0.9, alfa: 0.32, relieve: 0.02, fr: 4, rug: 0.12 }), [-0.95, -0.25, -0.05]));
  const gg = copias(bola(1, 0.2, 3, 14), va.mat({ color: '#ffd166', borde: '#fff', relieve: 0 }), esparce(30, 0.5, 0.48, 0.45, 0).map((q) => [q.add(V(-0.95, -0.25, -0.05)), az(0.03, 0.075)])); va.g.add(gg);
  const mt = C.parte('mitocondria', [-0.75, 1.02, 0.2], 0.56);
  mt.g.add(grupo([-0.75, 1.02, 0.2], [-0.1, 0.1, 0.5], 0.72, mito(mt)));
  [[-0.1, -1.4, 0, 0.1], [1.65, -0.1, 0, 1.4], [-1.7, 0.45, -0.1, 1.2]].forEach(([x, y, z, a]) => mt.g.add(grupo([x, y, z], [0, 0.2, a], 0.68, mito(mt, false))));
  peroxi(C, [1.35, -0.85, 0.3], 0.18, [[-1.2, -1.2, 0], [1.1, 1.15, 0]]);
  ribos(C, esparce(260, 1.9, 1.65, 1, -0.1, [[...cn, 0.68], [-0.95, -0.25, 0, 0.8], [-0.75, 1, 0.2, 0.45]]), [0.25, -1.0, 0.75], 0.14);
  const gr = [], fi = []; for (let i = 0; i < 12; i++) { const o = V(1.15, 0.75, 0.05), f = V(az(1.7, 2.5), az(1.25, 2.1), az(-0.4, 0.3)); gr.push([o, o.clone().lerp(f, 0.5).add(V(az(-0.1, 0.1), az(-0.1, 0.1), 0)), f]); }
  for (let i = 0; i < 90; i++) { const d = dirAz(-0.9, 0), e = d.clone().add(dirAz().multiplyScalar(0.5)).normalize(); if (e.z > 0) e.z *= -1; const m = d.clone().add(e).normalize(); fi.push([d, m, e].map((q) => q.clone().multiplyScalar(R(q) * 0.94))); }
  for (let i = 0; i < 8; i++) fi.push([V(-1.3 + i * 0.15, -1.1, 0.1), V(0.2, 0.75 - i * 0.08, 0.45), V(1.7, 1.3 + i * 0.04, 0.1)]);
  fibras(C, [0.3, 0.2, 0], 2.3, gr, fi);
  const ye = C.parte('yema', [2.15, 1.65, 0], 1.25, [0.25, 0.2, 1]);
  ye.g.add(malla(cascara(elipse(0.86, 0.8, 0.8, 0.02), { grosor: 0.09 }), ye.mat({ color: '#c9a0ff', borde: '#fff', brillo: 0.8, alfa: 0.36, relieve: 0.05, fr: 6 }), cy));
  const cu = new THREE.TorusGeometry(0.42, 0.075, 14, 50); cu.deleteAttribute('uv'); const cm = malla(cu, ye.mat({ color: '#f0dcff', borde: '#fff', relieve: 0.02 }), [1.58, 1.25, -0.05]); cm.quaternion.setFromUnitVectors(V(0, 0, 1), V(0.8, 0.6, 0)); ye.g.add(cm);
  ye.g.add(malla(bola(0.27, 0.06, 3), ye.mat({ color: '#7d5cff', borde: '#d8c8ff' }), [2.2, 1.75, 0]), malla(bola(0.17, 0.05, 3), ye.mat({ color: '#4ab8ff', borde: '#d8f4ff' }), [2.55, 1.4, 0.1]));
  ye.g.add(grupo([2.0, 2.15, 0], [0, 0, 0.4], 0.5, mito(ye, false)), grupo([2.6, 1.95, -0.1], [0, 0, -0.8], 0.45, mito(ye, false)));
  return C;
}
export const constructores = { animal, vegetal, bacteria, levadura };
