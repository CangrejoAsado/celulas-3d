// Geometrías orgánicas y material compartido por todas las células.
import * as THREE from 'three';
import { mergeVertices, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// Azar con semilla: las células salen siempre iguales
let semilla = 7;
export const sembrar = (n) => { semilla = n; };
export const az = (a = 0, b = 1) => {
  semilla = (semilla * 16807) % 2147483647;
  return a + (b - a) * (semilla / 2147483647);
};

// Ruido suave 3D
const h3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
const sm = (t) => t * t * (3 - 2 * t);
export function ruido(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z);
  const u = sm(x - i), v = sm(y - j), w = sm(z - k), L = (a, b, t) => a + (b - a) * t;
  const c = (a, b, d) => h3(i + a, j + b, k + d);
  return L(L(L(c(0, 0, 0), c(1, 0, 0), u), L(c(0, 1, 0), c(1, 1, 0), u), v),
    L(L(c(0, 0, 1), c(1, 0, 1), u), L(c(0, 1, 1), c(1, 1, 1), u), v), w) * 2 - 1;
}

function rejilla(filas, cols, punto, cerrada) {
  const pos = [], idx = [], n = cerrada ? cols : cols + 1;
  for (let f = 0; f <= filas; f++) for (let c = 0; c < n; c++) { const p = punto(f, c / cols); pos.push(p.x, p.y, p.z); }
  for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
    const a = f * n + c, b = f * n + (c + 1) % n, d = a + n, e = b + n;
    idx.push(a, d, b, b, d, e);
  }
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g = mergeVertices(g, 1e-4);
  g.computeVertexNormals();
  return g;
}

// Radios según la dirección
export const elipse = (a, b, c, amp = 0, fr = 1.5) => (d) =>
  (1 + amp * ruido(d.x * fr + 9, d.y * fr + 4, d.z * fr + 2)) / Math.sqrt((d.x / a) ** 2 + (d.y / b) ** 2 + (d.z / c) ** 2);
export const caja = (a, b, c, e = 6, amp = 0, fr = 1.5) => (d) =>
  (1 + amp * ruido(d.x * fr + 9, d.y * fr + 4, d.z * fr + 2)) / Math.pow(Math.abs(d.x / a) ** e + Math.abs(d.y / b) ** e + Math.abs(d.z / c) ** e, 1 / e);
export const pastilla = (a, b, amp = 0) => (d) =>
  (1 + amp * ruido(d.x * 3 + 9, d.y * 3 + 4, d.z * 3 + 2)) / Math.pow(Math.abs(d.x / a) ** 3.2 + Math.pow(Math.hypot(d.y, d.z) / b, 3.2), 1 / 3.2);

// Cáscara con grosor entre dos ángulos medidos desde +z (0 = delante, PI = detrás)
export function cascara(radio, { de = 0, a = Math.PI, grosor = 0.08, filas = 40, cols = 96 } = {}) {
  const dir = V(), out = [];
  const pt = (th, ph, k) => {
    dir.set(Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th));
    return dir.clone().multiplyScalar(radio(dir) - grosor * k);
  };
  for (let i = 0; i <= filas; i++) out.push([de + (a - de) * i / filas, 0]);
  const borde = 0.35 * grosor;
  if (a < Math.PI - 1e-3) out.push([a, 0.5, borde]);
  for (let i = 0; i <= filas; i++) out.push([a + (de - a) * i / filas, 1]);
  if (de > 1e-3) { out.push([de, 0.5, -borde]); out.push([de, 0]); }
  return rejilla(out.length - 1, cols, (f, v) => {
    const [th, k, ext] = out[f];
    if (!ext) return pt(th, v * Math.PI * 2, k);
    return pt(th + ext / 1.5, v * Math.PI * 2, k);
  }, true);
}

// Lámina con bordes redondeados: S(u,v) es la superficie media
export function lamina(S, { grosor = 0.05, nu = 40, nv = 16, gira = false, abulta = 0 } = {}) {
  const e = 1e-3, canto = (x) => Math.sqrt(Math.max(0, 1 - Math.abs(2 * x - 1) ** 8));
  const en = (u, v, lado) => {
    const p = S(u, v), du = S(Math.min(1, u + e), v).sub(S(Math.max(0, u - e), v)), dv = S(u, v + e).sub(S(u, v - e));
    const n = du.cross(dv).normalize();
    const t = gira ? Math.sqrt(Math.max(0, 1 - u ** 10)) * (1 + abulta * u ** 4) : canto(u) * canto(v);
    if (gira && u < 0.02) n.set(0, 0, 1);
    return p.addScaledVector(n, lado * grosor * 0.5 * t);
  };
  const A = rejilla(nu, nv, (f, v) => en(f / nu, v, 1), gira);
  const B = rejilla(nu, nv, (f, v) => en(f / nu, v, -1), gira);
  const i = B.index.array; for (let k = 0; k < i.length; k += 3) { const t = i[k]; i[k] = i[k + 1]; i[k + 1] = t; }
  const g = mergeVertices(mergeGeometries([A, B].map((x) => { x.deleteAttribute('normal'); return x; })), 1e-4);
  g.computeVertexNormals();
  return g;
}

export function tubo(pts, r = 0.05, { seg, lados = 8, cerrado = false } = {}) {
  const c = new THREE.CatmullRomCurve3(pts, cerrado);
  const g = new THREE.TubeGeometry(c, seg || pts.length * 10, r, lados, cerrado);
  g.deleteAttribute('uv');
  return g;
}
export function bola(r, amp = 0, fr = 3, det = 32) {
  const g = new THREE.SphereGeometry(r, det, Math.round(det * 0.7)); g.deleteAttribute('uv');
  if (!amp) return g;
  g.deleteAttribute('normal');
  const m = mergeVertices(g, 1e-4), p = m.attributes.position, v = V();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const u = v.clone().normalize().multiplyScalar(fr); v.multiplyScalar(1 + amp * ruido(u.x + 5, u.y + 3, u.z + 8)); p.setXYZ(i, v.x, v.y, v.z); }
  m.computeVertexNormals(); return m;
}
export const une = (gs) => mergeGeometries(gs.map((g) => { g = g.index ? g : mergeVertices(g); g.deleteAttribute('uv'); return g; }));

// ---------- Material ----------
export const global = { uFoco: { value: V(0, 0, -5) }, uFocoR: { value: 1 }, uFondo: { value: new THREE.Color('#10162b') } };

// Ruido precalculado en una textura 3D: mucho más barato que calcularlo en cada píxel
const LADO = 32, datos = new Uint8Array(LADO ** 3); for (let i = 0; i < datos.length; i++) datos[i] = Math.floor(az() * 256);
const tex = new THREE.Data3DTexture(datos, LADO, LADO, LADO);
tex.format = THREE.RedFormat; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.wrapS = tex.wrapT = tex.wrapR = THREE.RepeatWrapping; tex.unpackAlignment = 1; tex.needsUpdate = true;
global.uRuido = { value: tex };
const RUIDO_GLSL = `
uniform highp sampler3D uRuido;
float nn(vec3 x){vec3 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return texture(uRuido,(i+f+.5)/32.).r;}`;

export function material(u, { color = '#fff', borde = null, brillo = 0.55, luz = 0, alfa = 1, rug = 0.38, relieve = 0.012, fr = 9, fres = 2.6, dos = false } = {}) {
  const c = new THREE.Color(color);
  const m = new THREE.MeshStandardMaterial({
    color: c, roughness: rug * 0.86, metalness: 0,
    emissive: c, emissiveIntensity: luz, transparent: alfa < 1, opacity: alfa, depthWrite: alfa > 0.7,
    forceSinglePass: true, side: dos ? THREE.DoubleSide : THREE.FrontSide,
  });
  const propios = { uBorde: { value: new THREE.Color(borde || color).multiplyScalar(brillo) }, uRel: { value: relieve }, uFr: { value: fr }, uFres: { value: fres } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, propios, global, { uApaga: u.apaga, uHueco: u.hueco });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vObj=position;
      #ifdef USE_INSTANCING
      vObj+=instanceMatrix[3].xyz;
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vObj;uniform vec3 uBorde,uFoco,uFondo;uniform float uRel,uFr,uFres,uApaga,uHueco,uFocoR;${RUIDO_GLSL}`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if(uHueco>0.001){vec3 P=-vViewPosition;float k=uFoco.z/P.z;
        float m=smoothstep(uFocoR*.55,uFocoR*1.1,P.z-uFoco.z)*(1.-smoothstep(uFocoR*1.05,uFocoR*1.7,length(P.xy*k-uFoco.xy)));
        float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(m*uHueco>ig+.01)discard;}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float nA=nn(vObj*uFr*.45);diffuseColor.rgb*=.72+.5*nA;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      if(uRel>0.){float H=(nn(vObj*uFr)+.45*nn(vObj*uFr*2.7))*uRel;vec2 dH=vec2(dFdx(H),dFdy(H));
        vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition);vec3 R1=cross(sY,normal),R2=cross(normal,sX);
        float dt=dot(sX,R1)*faceDirection;vec3 gr=sign(dt)*(dH.x*R1+dH.y*R2);
        normal=normalize(abs(dt)*normal-gr);}`)
      .replace('#include <opaque_fragment>', `
      float fz=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),uFres);
      outgoingLight+=uBorde*fz;
      ${alfa < 1 ? 'diffuseColor.a=mix(diffuseColor.a,min(1.,diffuseColor.a*4.),fz);' : ''}
      outgoingLight=mix(outgoingLight,uFondo*.6+outgoingLight*.12,uApaga);
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => (alfa < 1 ? 'celT' : 'celO');
  return m;
}
