import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CELULAS, parte } from './textos.js';
import { constructores } from './celulas.js';
import { global, V } from './formas.js';
import { pinta } from './esquemas.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), suave = (x) => { x = lim(x); return x * x * (3 - 2 * x); };
const movil = () => innerWidth < 820;
const FONDO_INICIO = '#141a3a';

// ---------- Páginas ----------
const inicio = $('#inicio'), viaje = $('#viaje'), indice = $('#indice'), selector = $('#ir'), cabCel = $('#cambiar');
$('#eleccion').innerHTML = CELULAS.map((c) => `<li><a href="#${c.id}" data-id="${c.id}" style="--luz:${c.luz}"><span class="hueco"></span><strong>${c.n}</strong><span>${c.t}</span></a></li>`).join('');
cabCel.innerHTML = CELULAS.map((c) => `<a href="#${c.id}" data-id="${c.id}">${c.corto}</a>`).join('');

const TABLA = [['Núcleo', 'nucleo'], ['Pared celular', 'pared'], ['Mitocondrias', 'mitocondria'], ['Cloroplastos', 'cloroplasto'], ['Vacuola grande', 'vacuola'], ['Centriolos', 'centriolos'], ['Flagelo', 'flagelo'], ['Ribosomas', 'ribosomas']];
function paginaCelula(c) {
  const sig = CELULAS[(CELULAS.indexOf(c) + 1) % CELULAS.length];
  const mas = (m) => `<details><summary>Saber más</summary><p>${m}</p></details>`;
  return `<section class="tramo intro" data-i="0"><div class="panel"><h1 tabindex="-1">${c.n}</h1><p class="lema">${c.s}</p>
    <ul class="datos"><li>${c.t}</li>${c.dato.map((d) => `<li>${d}</li>`).join('')}</ul>${mas(c.m)}<p class="baja">Baja para abrirla</p></div></section>`
    + c.partes.map((id, i) => { const p = parte(c, id); return `<section class="tramo" data-i="${i + 1}" id="s-${id}"><div class="panel"><h2>${p.n}</h2><p class="lema">${p.s}</p>${mas(p.m)}
      <figure><div class="lienzo"><canvas width="800" height="400" data-d="${p.d}" role="img" aria-label="Esquema animado: ${p.p.join(' ')}"></canvas><button type="button" class="pausa" aria-label="Pausar el esquema"></button></div>
      <ol>${p.p.map((x) => `<li>${x}</li>`).join('')}</ol></figure></div></section>`; }).join('')
    + `<section class="tramo fin" data-i="${c.partes.length + 1}"><div class="panel"><h2>Ya la has visto entera</h2><p class="lema">Esto es lo que tiene cada una y lo que no.</p>
    <table><thead><tr><td></td>${CELULAS.map((x) => `<th scope="col"${x === c ? ' class="esta"' : ''}>${x.corto}</th>`).join('')}</tr></thead><tbody>
    ${TABLA.map(([n, id]) => `<tr><th scope="row">${n}</th>${CELULAS.map((x) => { const s = x.partes.includes(id); return `<td${x === c ? ' class="esta"' : ''}><i class="${s ? 'si' : 'no'}"></i><span class="vo">${s ? 'Sí' : 'No'}</span></td>`; }).join('')}</tr>`).join('')}</tbody></table>
    <p class="salidas"><a class="boton" href="#${sig.id}">Ver ${sig.n.toLowerCase()}</a><a href="#">Todas las células</a></p></div></section>`;
}

// ---------- 3D ----------
const lienzo = $('#tresd');
let R3; try { R3 = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' }); } catch { document.body.classList.add('sin3d'); }
const escena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 0.05, 120);
let dpr = Math.min(devicePixelRatio, 1.5);
const cel = {}; let actual = null, k = 0, pS = 0, puntero = V(), giro = { x: 0, y: 0, vx: 0 }, tAnt = 0;
const fondoMat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, fog: false, uniforms: { uF: global.uFondo, uT: { value: 0 }, uC: { value: new THREE.Vector2(0.5, 0.5) }, uA: { value: 1 } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
  fragmentShader: `varying vec2 v;uniform vec3 uF;uniform vec2 uC;uniform float uT,uA;
  void main(){vec2 d=(v-uC)*vec2(uA,1.);float r=length(d);vec3 c=uF*mix(2.1,.42,smoothstep(0.,1.05,r));
  c*=1.+.16*sin(d.x*3.1+uT*.11+sin(d.y*2.7-uT*.07)*1.6)*sin(d.y*3.7-uT*.09);
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/200.;gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }` });
const fondoObj = new THREE.Color(FONDO_INICIO);

function monta3D() {
  R3.toneMapping = THREE.ACESFilmicToneMapping; R3.toneMappingExposure = 1.12;
  const pm = new THREE.PMREMGenerator(R3); escena.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; escena.environmentIntensity = 0.3;
  const f = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), fondoMat); f.frustumCulled = false; f.renderOrder = -10; escena.add(f);
  const l1 = new THREE.DirectionalLight('#fff1e0', 2.5); l1.position.set(-3, 5, 6); const l2 = new THREE.DirectionalLight('#9db8ff', 1.5); l2.position.set(6, -2, 3); const l3 = new THREE.DirectionalLight('#ffffff', 1.2); l3.position.set(0, 3, -6);
  escena.add(l1, l2, l3);
  // Partículas en suspensión
  const n = 170, ps = new Float32Array(n * 3), tam = new Float32Array(n); for (let i = 0; i < n; i++) { ps.set([(Math.random() - 0.5) * 26, (Math.random() - 0.5) * 16, -9 + Math.random() * 15], i * 3); tam[i] = 0.4 + Math.random() ** 3 * 3; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(ps, 3)); pg.setAttribute('t', new THREE.BufferAttribute(tam, 1));
  const pmat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: fondoMat.uniforms.uT, uE: { value: 1 }, uF: global.uFondo },
    vertexShader: 'attribute float t;uniform float uT,uE;varying float a;void main(){vec3 p=position;p.y+=sin(uT*.12+position.x*3.)*.5;p.x+=cos(uT*.09+position.y*2.)*.5;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(90.,uE*t*16./max(1.,-m.z));a=smoothstep(.6,3.,-m.z)/(1.+t*1.4);}',
    fragmentShader: 'varying float a;uniform vec3 uF;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(uF*2.5+.12,smoothstep(1.,.2,d)*a*.55);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  const pt = new THREE.Points(pg, pmat); pt.frustumCulled = false; escena.add(pt); monta3D.pmat = pmat;
}
function medidas() {
  cam.aspect = innerWidth / innerHeight; R3.setPixelRatio(dpr); R3.setSize(innerWidth, innerHeight, false);
  monta3D.pmat.uniforms.uE.value = innerHeight / 40 * dpr; fondoMat.uniforms.uA.value = cam.aspect; colocaInicio(); mideTramos();
}
const DIST = 15;
function colocaInicio() { // cada célula ocupa el hueco de su enlace
  const alto = 2 * DIST * Math.tan(cam.fov * Math.PI / 360), e = alto / innerHeight;
  const oculto = inicio.hidden; if (oculto) inicio.hidden = false;
  for (const c of CELULAS) { const o = cel[c.id]; if (!o) continue; const r = $(`#eleccion [data-id=${c.id}] .hueco`).getBoundingClientRect(); const y = r.top + (oculto ? 0 : scrollY);
    o.casa = V((r.left + r.width / 2 - innerWidth / 2) * e, -(y + r.height / 2 - innerHeight / 2) * e, 0); o.casaS = Math.min(r.width * 0.47, r.height * 0.49) * e / o.R; }
  if (oculto) inicio.hidden = true;
}
let tramos = [];
function mideTramos() { tramos = $$('.tramo', viaje).map((s) => ({ s, top: s.offsetTop + viaje.offsetTop, h: s.offsetHeight, p: s.firstElementChild })); }
function progreso() { // índice de estación, con meseta en el centro de cada tramo
  if (!tramos.length) return 0; const y = scrollY + innerHeight * (movil() ? 0.62 : 0.5); let i = 0; while (i < tramos.length - 1 && y >= tramos[i + 1].top) i++;
  const f = lim((y - tramos[i].top) / tramos[i].h), m = 0.24, ini = i === 0, fin = i === tramos.length - 1;
  return i + (f > 1 - m && !fin ? 0.5 * suave2((f - 1 + m) / m) : f < m && !ini ? -0.5 * suave2(1 - f / m) : 0);
}
const suave2 = (x) => x * x; // se une suave en los bordes: velocidad máxima en la frontera

const tmp = { f: V(), d: V(), a: V(), b: V(), ob: V() };
function estacion(o, i) {
  if (i <= 0 || i > o.def.partes.length) return { foco: o.centro, r: o.R * (i <= 0 ? 1.06 : 1.12), dir: tmp.ini ||= V(0.12, 0.16, 1).normalize() };
  return o.partes[o.def.partes[i - 1]];
}
function cuadro(ms) {
  requestAnimationFrame(cuadro);
  if (!R3 || document.hidden) return;
  const t = ms / 1000, real = t - tAnt || 0.016, dt = Math.min(0.05, real); tAnt = t; if (real < 0.15) vigila(real); // saltos largos: pestaña en segundo plano
  const am = (v) => 1 - Math.exp(-dt * v);
  k += ((actual ? 1 : 0) - k) * (calma ? 1 : am(3.4)); if (Math.abs((actual ? 1 : 0) - k) < 0.0005) k = actual ? 1 : 0;
  pS += (progreso() - pS) * (calma ? 1 : am(5.5));
  global.uFondo.value.lerp(fondoObj, calma ? 1 : am(3)); const T = calma ? 0 : t; fondoMat.uniforms.uT.value = T;
  giro.vx *= 1 - am(3); if (!arr) giro.x += giro.vx * dt * 60;
  const mv = movil();
  for (const c of CELULAS) {
    const o = cel[c.id]; if (!o) continue; const es = o === actual; o.k += ((es ? 1 : 0) - o.k) * (calma ? 1 : am(3.4)); if (es && o.k > 0.9995) o.k = 1;
    const vis = es || (actual ? 0 : 1); o.v += (vis - o.v) * (calma ? 1 : am(es ? 9 : 5)); o.g.visible = o.v > 0.02; if (!o.g.visible) continue;
    o.h += ((o.enc ? 1 : 0) - o.h) * am(7); const e = suave(o.k), i = CELULAS.indexOf(c);
    o.g.position.copy(o.casa).multiplyScalar(1 - e); o.g.position.y += (1 - e) * 0.08 * Math.sin(T * 0.7 + i * 1.7) - (es ? 0 : 0) + (actual ? 0 : scrollY * 2 * DIST * Math.tan(cam.fov * Math.PI / 360) / innerHeight);
    o.g.scale.setScalar((o.casaS * (1 + 0.1 * o.h) * (1 - e) + e) * Math.max(0.001, o.v));
    o.fase += dt * (calma ? 0 : 0.35 + o.h * 1.1);
    o.g.rotation.set((1 - e) * (0.22 + 0.08 * Math.sin(T * 0.4 + i)), (1 - e) * Math.sin(o.fase) * 0.55, (1 - e) * (o.id === 'bacteria' ? -0.32 : 0.05));
    o.ticks.forEach((f) => f(T));
    // apagado y realce de cada parte
    const p = es ? pS : 0, N = c.partes.length, dentro = suave(p / 0.8) * (1 - suave(p - N)) * e, act = (id) => { const j = c.partes.indexOf(id) + 1; return j < 1 ? 0 : 1 - suave((Math.abs(p - j) - 0.08) / 0.5); };
    for (const q of Object.values(o.partes)) {
      const a = act(q.id), av = Math.max(0, ...(o.con[q.id] || []).map(act));
      q.u.apaga.value = dentro * (1 - a) * (1 - 0.65 * av) * 0.93; q.u.hueco.value = dentro * (1 - a) * (av > 0.5 ? 0 : 1);
      if (q.muestra) { q.muestra.visible = a > 0.01 && dentro > 0.01; q.muestra.scale.setScalar(Math.max(0.001, a * dentro) * q.ms); }
    }
    for (const q of o.tapas) { const j = c.partes.indexOf(q.al) + 1, s = suave((p - j + 0.85) / 0.8) * (p > j - 0.95 ? 1 : 0); q.g.visible = s < 0.995; q.g.position.set(s * 0.5, s * 1.5, s * 2.2); q.g.rotation.set(-s * 0.7, s * 0.25, 0); q.g.traverse((m) => { if (m.material) m.material.opacity = m.material.userData.op * (1 - s) ** 1.4; }); }
  }
  // cámara
  const W = innerWidth, H = innerHeight, tan = Math.tan(cam.fov * Math.PI / 360), e = suave(k);
  let foco = tmp.f.set(0, 0, 0), dir = tmp.d.set(0, 0, 1), dist = DIST, rF = 1;
  const o = actual || ultima;
  if (o && e > 0) {
    const i = Math.floor(lim(pS, 0, 99)), f = pS - i, A = estacion(o, i), B = estacion(o, i + 1), util = mv ? Math.min(W * 0.94, H * 0.40) : Math.min(W * 0.52, H * 0.86);
    const dA = A.r / tan * H / util, dB = B.r / tan * H / util, ff = tmp.a.copy(A.foco).lerp(B.foco, f), dd = tmp.b.copy(A.dir).lerp(B.dir, f).normalize();
    const D = Math.exp(Math.log(dA) * (1 - f) + Math.log(dB) * f) * (1 + 0.22 * Math.sin(Math.PI * f)); rF = A.r + (B.r - A.r) * f;
    const vz = Math.abs(f - 0.5) * 2, gx = giro.x * vz + (calma ? 0 : 0.16 * Math.sin(t * 0.32) + puntero.x * 0.12), gy = giro.y * vz + (calma ? 0 : 0.05 * Math.sin(t * 0.43) - puntero.y * 0.07);
    const yaw = Math.atan2(dd.x, dd.z) - gx, pit = lim(Math.asin(dd.y) + gy, -1.2, 1.35); dd.set(Math.sin(yaw) * Math.cos(pit), Math.sin(pit), Math.cos(yaw) * Math.cos(pit));
    foco.lerp(ff, e); dir.lerp(dd, e).normalize(); dist = Math.exp(Math.log(DIST) * (1 - e) + Math.log(D) * e);
  }
  cam.position.copy(foco).addScaledVector(dir, dist); cam.lookAt(foco); cam.near = Math.max(0.02, dist * 0.04); cam.far = dist + 60;
  const ox = mv ? 0 : -0.135 * W * e, oy = mv ? 0.245 * H * e : -0.01 * H * e; cam.setViewOffset(W, H, ox, oy, W, H); cam.updateMatrixWorld();
  global.uFoco.value.copy(foco).applyMatrix4(cam.matrixWorldInverse); global.uFocoR.value = rF; fondoMat.uniforms.uC.value.set(0.5 - ox / W, 0.5 + oy / H);
  R3.render(escena, cam);
  marca();
}
// Si va lento, baja la resolución
let lento = 0, cuenta = 0; function vigila(dt) { cuenta++; if (cuenta < 90) return; lento += dt > 0.026 ? 1 : -0.6; lento = Math.max(0, lento); if (lento > 50 && dpr > 0.8) { dpr = Math.max(0.8, dpr - 0.3); lento = 0; cuenta = 0; medidas(); } }

// ---------- Navegación ----------
let ultima = null, sello = -1;
function marca() { if (!actual) return; const i = Math.round(progreso()); if (i === sello) return; sello = i; giro.x = giro.y = giro.vx = 0;
  $$('a', indice).forEach((a, j) => { j === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); selector.value = i; }
function salta(i) { const s = tramos[i]; if (s) scrollTo({ top: s.top + (i ? s.h * (movil() ? 0.03 : 0.02) + 2 : 0), behavior: calma ? 'auto' : 'smooth' }); }
function ruta() {
  const [id, sub] = decodeURIComponent(location.hash.slice(1)).split('/'), c = CELULAS.find((x) => x.id === id); 
  document.documentElement.style.scrollBehavior = 'auto';
  if (!c) { actual && (ultima = actual); actual = null; viaje.innerHTML = ''; tramos = []; viaje.hidden = indice.hidden = cabCel.hidden = $('#salto').hidden = $('#velo').hidden = true; inicio.hidden = false; scrollTo(0, 0); fondoObj.set(FONDO_INICIO); document.body.style.removeProperty('--luz'); document.body.style.setProperty('--fondo', FONDO_INICIO); document.title = 'Células por dentro'; sello = -1; if (R3) colocaInicio(); return; }
  inicio.hidden = true; viaje.hidden = indice.hidden = cabCel.hidden = $('#salto').hidden = $('#velo').hidden = false; viaje.innerHTML = paginaCelula(c); document.title = `${c.n} por dentro`;
  const noms = ['Vista general', ...c.partes.map((p) => parte(c, p).n), 'Comparar'];
  indice.innerHTML = noms.map((n) => `<a href="#">${n}</a>`).join(''); selector.innerHTML = noms.map((n, i) => `<option value="${i}">${n}</option>`).join('');
  $$('a', indice).forEach((a, i) => { a.onclick = (e) => { e.preventDefault(); salta(i); }; });
  $$('a', cabCel).forEach((a) => (a.dataset.id === c.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  document.body.style.setProperty('--luz', c.luz); document.body.style.setProperty('--fondo', c.fondo); fondoObj.set(c.fondo);
  if (cel[c.id]) { if (actual && actual !== cel[c.id]) { cel[c.id].k = 1; cel[c.id].v = 0.3; } actual = ultima = cel[c.id]; } pS = 0; sello = -1; scrollTo(0, 0); mideTramos(); esquemas();
  const j = c.partes.indexOf(sub) + 1; if (j) { scrollTo(0, tramos[j].top + tramos[j].h * 0.03 + 2); pS = j; k = 1; if (actual) actual.k = actual.v = 1; } else $('h1', viaje).focus({ preventScroll: true });
  $$('details', viaje).forEach((d) => d.addEventListener('toggle', mideTramos));
}
selector.onchange = () => salta(+selector.value);
addEventListener('hashchange', ruta);

// ---------- Esquemas ----------
const CICLO = 11; let vistos = new Set(), ojo;
function esquemas() {
  ojo?.disconnect(); vistos.clear(); ojo = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target))));
  $$('canvas', viaje).forEach((cv) => { cv._t = 0; cv._ctx = cv.getContext('2d'); cv._li = $$('li', cv.closest('figure')); cv._pausa = calma; if (calma) cv._t = CICLO * 0.6; ojo.observe(cv);
    const b = cv.nextElementSibling, pon = () => { b.classList.toggle('parado', cv._pausa); b.setAttribute('aria-label', cv._pausa ? 'Reproducir el esquema' : 'Pausar el esquema'); }; pon(); b.onclick = () => { cv._pausa = !cv._pausa; pon(); };
    cv._li.forEach((li, i) => { li.onclick = () => { cv._t = CICLO * (i / 3 + 0.01); cv._sucio = true; }; }); });
}
let eAnt = 0; function dibuja(ms) { requestAnimationFrame(dibuja); const dt = Math.min(0.05, (ms - eAnt) / 1000); eAnt = ms;
  vistos.forEach((cv) => { if (cv._pausa && cv._n && !cv._sucio) return; if (!cv._pausa) cv._t = (cv._t + dt) % CICLO; cv._sucio = false; cv._n = 1; const t = cv._t / CICLO; pinta(cv._ctx, cv.dataset.d, t, cv._t); const i = Math.min(2, Math.floor(t * 3)); if (i !== cv._i) { cv._i = i; cv._li.forEach((l, j) => l.classList.toggle('ya', j === i)); } }); }

// ---------- Interacción ----------
let arr = null;
addEventListener('pointermove', (e) => { puntero.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight * 2 - 1), 0); if (arr) { const dx = (e.clientX - arr.x) * 0.006; giro.x += dx; giro.vx = dx * 0.5; if (e.pointerType === 'mouse') giro.y = lim(giro.y + (e.clientY - arr.y) * 0.005, -0.9, 0.9); arr = { x: e.clientX, y: e.clientY }; } });
lienzo.addEventListener('pointerdown', (e) => { if (actual) { arr = { x: e.clientX, y: e.clientY }; document.body.classList.add('gira'); } });
for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, () => { arr = null; document.body.classList.remove('gira'); });
$$('#eleccion a').forEach((a) => { const pon = (v) => () => { if (cel[a.dataset.id]) cel[a.dataset.id].enc = v; }; a.onpointerenter = a.onfocus = pon(true); a.onpointerleave = a.onblur = pon(false); });
addEventListener('resize', () => R3 ? medidas() : mideTramos());

// ---------- Arranque ----------
const espera = () => new Promise((r) => setTimeout(r));
(async () => {
  if (R3) {
    monta3D();
    for (const c of CELULAS) {
      await espera(); const o = constructores[c.id](); Object.assign(o, { def: c, k: 0, v: 0, h: 0, fase: CELULAS.indexOf(c) * 1.3, casa: V(), casaS: 1, con: {} });
      for (const q of Object.values(o.partes)) { q.con.forEach((x) => (o.con[x] ||= []).push(q.id)); if (q.muestra) q.ms = q.muestra.scale.x; }
      escena.add(o.g); cel[c.id] = o;
    }
    await document.fonts?.ready;
  }
  ruta(); if (R3) { medidas();
    for (const o of Object.values(cel)) o.g.visible = true; try { await R3.compileAsync(escena, cam); } catch {} // compila antes de enseñar nada
    R3.render(escena, cam);
    if (actual) { k = actual.k = actual.v = 1; global.uFondo.value.copy(fondoObj); } }
  performance.mark('listo'); document.body.classList.add('listo'); requestAnimationFrame(cuadro); requestAnimationFrame(dibuja);
  window.__cel = { cel, R3, cam, pinta, get pS() { return pS; } };
})();
