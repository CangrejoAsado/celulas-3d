// Esquemas 2D animados: cómo funciona cada parte. Lienzo lógico de 400 x 200.
const PI = Math.PI, T = PI * 2;
const K = { tinta: '#fff4ec', azul: '#6cc7ff', rosa: '#ff7a9c', oro: '#ffd166', verde: '#9be564', lila: '#c9a6ff', nar: '#ff9f43', rojo: '#ff5a4d', turq: '#46d6b4' };
let c;
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const tr = (t, a, b) => { const x = lim((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const mz = (a, b, k) => a + (b - a) * k;
const al = (hex, a) => hex + Math.round(lim(a) * 255).toString(16).padStart(2, '0');
const bola = (x, y, r, f, b, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, T); if (f) { c.fillStyle = f; c.fill(); } if (b) { c.strokeStyle = b; c.lineWidth = w; c.stroke(); } };
const elip = (x, y, a, b, f, s, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, T); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const lin = (p, s, w = 2) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const caja = (x, y, w, h, r, f, s, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const txt = (s, x, y, col = K.tinta, sz = 13, a = 'center') => { c.fillStyle = col; c.font = `600 ${sz}px "Atkinson Hyperlegible Next", system-ui, sans-serif`; c.textAlign = a; c.textBaseline = 'middle'; c.fillText(s, x, y); };
const flecha = (x, y, X, Y, col, w = 2) => { lin([[x, y], [X, Y]], col, w); const a = Math.atan2(Y - y, X - x); lin([[X - 7 * Math.cos(a - 0.5), Y - 7 * Math.sin(a - 0.5)], [X, Y], [X - 7 * Math.cos(a + 0.5), Y - 7 * Math.sin(a + 0.5)]], col, w); };
const con = (a, f) => { if (a <= 0) return; c.save(); c.globalAlpha *= lim(a); f(); c.restore(); };
const curva = (f, n, s, w) => { const p = []; for (let i = 0; i <= n; i++) p.push(f(i / n)); lin(p, s, w); };
const helice = (x0, x1, y, am, fase, a = K.azul, b = K.lila, pas = 26) => {
  for (let x = x0; x < x1; x += 6) { const k = Math.sin((x / pas) * PI + fase); lin([[x, y - am * k], [x, y + am * k]], al(K.tinta, 0.35), 1.5); }
  curva((k) => { const x = mz(x0, x1, k); return [x, y - am * Math.sin((x / pas) * PI + fase)]; }, 60, a, 3);
  curva((k) => { const x = mz(x0, x1, k); return [x, y + am * Math.sin((x / pas) * PI + fase)]; }, 60, b, 3);
};
const onda = (x0, x1, y, col, w = 3, s = 0, am = 4) => curva((k) => { const x = mz(x0, x1, k); return [x, y + am * Math.sin(x / 9 + s)]; }, 40, col, w);
const bicapa = (y, huecos = [], x0 = 0, x1 = 400) => { for (let x = x0 + 6; x < x1; x += 12) { if (huecos.some(([a, b]) => x > a && x < b)) continue; for (const s of [-1, 1]) { lin([[x - 2, y + s * 11], [x - 2, y + s * 2]], al(K.oro, 0.7), 1.5); lin([[x + 2, y + s * 11], [x + 2, y + s * 2]], al(K.oro, 0.7), 1.5); bola(x, y + s * 15, 4.6, K.rosa); } } };
const ribo = (x, y, s = 1, a = K.oro, b = K.nar) => { elip(x, y - 13 * s, 20 * s, 15 * s, a); elip(x, y + 9 * s, 18 * s, 9 * s, b); };
const glob = (x, y, r, col) => { for (let i = 0; i < 6; i++) bola(x + r * 0.55 * Math.cos(i * 1.05), y + r * 0.55 * Math.sin(i * 1.05), r * 0.52, col); };
const bac = (x, y, a, b, f, s) => caja(x - a, y - b, 2 * a, 2 * b, b, f, s, 3);

export const ESQUEMAS = {
  membrana(t, s) {
    txt('Fuera', 8, 14, al(K.tinta, 0.75), 13, 'left'); txt('Dentro', 8, 188, al(K.tinta, 0.75), 13, 'left');
    bicapa(100, [[184, 236]]);
    caja(186, 74, 17, 52, 8, K.azul); caja(217, 74, 17, 52, 8, K.azul);
    for (let i = 0; i < 4; i++) { const k = tr(t, i * 0.05, 0.22 + i * 0.05); bola(60 + i * 26, mz(34 + (i % 2) * 14, 160 - (i % 2) * 12, k), 6, K.tinta); } txt('O₂', 100, 20, K.tinta);
    for (let i = 0; i < 3; i++) { const k = tr(t, 0.34 + i * 0.08, 0.5 + i * 0.08), x0 = 190 + i * 24; const x = k < 0.35 ? mz(x0, 210, k / 0.35) : mz(210, x0, tr(k, 0.7, 1)); hexa(x, mz(36, 164, k), 8, K.oro); } txt('Glucosa', 210, 16, K.oro);
    for (let i = 0; i < 2; i++) { const b = Math.abs(Math.sin(s * 2 + i * 1.4)); glob(310 + i * 46, 38 + (t > 0.66 ? b * 32 : 6 * b), 15, K.rojo); } txt('No pasa', 334, 14, K.rojo);
  },
  citoplasma(t, s) {
    for (let i = 0; i < 46; i++) bola(200 + 195 * Math.sin(i * 2.4 + s * 0.13 * (1 + i % 3)), 100 + 92 * Math.sin(i * 1.7 + s * 0.17 * (1 + i % 4)), 2 + i % 4, al([K.azul, K.lila, K.verde][i % 3], 0.4));
    const k = tr(t, 0.05, 0.45), q = tr(t, 0.68, 0.95), x = 200, y = 105;
    c.beginPath(); c.moveTo(x, y); c.arc(x, y, 46, -PI / 2 + 0.62 - 0.12 * tr(t, 0.42, 0.5), -PI / 2 - 0.62 + 0.12 * tr(t, 0.42, 0.5) + T); c.closePath(); c.fillStyle = K.turq; c.fill(); txt('Enzima', x, y + 24, '#08332a');
    const sx = mz(70, x, k) + (1 - k) * 12 * Math.sin(s * 3), sy = mz(36, y - 30, k) + (1 - k) * 10 * Math.cos(s * 4);
    if (q <= 0) { hexa(sx - 8, sy, 10, K.oro); hexa(sx + 8, sy, 10, K.nar); } else { hexa(x - 8 - q * 90, y - 30 - q * 24, 10, K.oro); hexa(x + 8 + q * 90, y - 30 - q * 24, 10, K.nar); }
  },
  citoesqueleto(t, s) {
    for (let i = 0; i < 36; i++) { bola(8 + i * 11.2, 152, 6, K.verde); bola(8 + i * 11.2 + 5, 163, 6, '#5fa83a'); } txt('Microtúbulo', 200, 187, K.verde);
    const k = tr(t, 0.08, 0.86), x = mz(70, 322, k), ps = k * 34, a = Math.sin(ps), y = 100 - Math.abs(a) * 3, en = t > 0.06 && t < 0.88;
    const f1 = x + 11 * a, f2 = x - 11 * a; const l1 = en ? Math.max(0, Math.cos(ps)) * 9 : 0, l2 = en ? Math.max(0, -Math.cos(ps)) * 9 : 0;
    lin([[x, y], [x + 4, 122], [f1, 143 - l1]], K.lila, 5); lin([[x, y], [x - 4, 122], [f2, 143 - l2]], '#9a78e0', 5); elip(f1 + 3, 144 - l1, 8, 5, K.lila); elip(f2 + 3, 144 - l2, 8, 5, '#9a78e0');
    const yy = mz(y - 28, 40, tr(t, 0.88, 0.98)); bola(x, yy, 30, al(K.oro, 0.3), K.oro, 3); for (let i = 0; i < 6; i++) bola(x + 14 * Math.cos(i * 1.05), yy + 14 * Math.sin(i * 1.05), 5, K.nar);
    if (en) txt('ATP', x - 44, 118 + 4 * Math.sin(s * 6), K.oro); con(tr(t, 0.6, 0.7), () => { lin([[384, 20], [384, 142]], al(K.rosa, 0.8), 4); txt('Destino', 376, 20, K.rosa, 13, 'right'); });
  },
  nucleo(t) {
    c.save(); c.beginPath(); c.rect(0, 0, 400, 200); c.clip(); bola(120, 100, 158, '#4a33c255', K.lila, 7); c.restore();
    c.clearRect(268, 84, 18, 32); bola(277, 82, 5, K.oro); bola(277, 118, 5, K.oro); txt('Poro', 306, 66, K.oro);
    const ab = tr(t, 0.04, 0.25) * (1 - tr(t, 0.7, 0.85)); 
    const f = (sg) => curva((k) => { const x = mz(14, 226, k), b = ab * 24 * Math.exp(-(((x - 120) / 34) ** 2)); return [x, 74 + sg * (10 * Math.sin(x / 9) * (1 - Math.min(1, b / 12)) + b)]; }, 90, sg > 0 ? K.azul : K.rosa, 3.5);
    f(1); f(-1); txt('ADN', 30, 50, K.azul);
    const cr = tr(t, 0.3, 0.6), sal = tr(t, 0.66, 0.92);
    if (cr > 0) { const L = 74 * cr, x0 = mz(86, 312, sal), y = mz(74, 100, tr(sal, 0, 0.35)); onda(x0, x0 + L, y, K.oro, 4, sal * 20, 3); txt('ARN', x0 + L / 2, y + 20, K.oro); }
  },
  nucleolo(t, s) {
    bola(110, 100, 92, '#4a33c244', K.lila, 5); c.clearRect(194, 88, 16, 24); bola(110, 100, 46 + Math.sin(s * 2), al(K.rosa, 0.55)); txt('Nucléolo', 110, 28, K.rosa);
    const en = tr(t, 0, 0.28), mo = tr(t, 0.3, 0.55), sa = tr(t, 0.62, 0.85), un = tr(t, 0.86, 0.97);
    con(1 - mo, () => { onda(84, 134, 90, K.oro, 3, s); onda(88, 130, 112, K.oro, 3, s + 2); for (let i = 0; i < 5; i++) bola(mz(290 + i * 12, 96 + i * 7, en), mz(60 + i * 18, 92 + (i % 3) * 9, en), 5, K.azul); if (en < 0.5) txt('Proteínas', 316, 36, K.azul); });
    con(mo, () => { const gx = mz(98, 320, tr(sa, 0, 0.8)), px = mz(124, 320, tr(sa, 0.2, 1)); elip(gx, mz(100, mz(64, 87, un), sa), 20, 15, K.oro); elip(px, mz(102, mz(138, 109, un), sa), 17, 8, K.nar); });
    con(un, () => { onda(270, 372, 101, K.azul, 3, s, 2); txt('Ribosoma completo', 312, 150, K.tinta); });
  },
  ribosoma(t, s) {
    const n = 9, av = lim((t - 0.14) / 0.8) * 6, x = 130, col = [K.rojo, K.verde, K.azul, K.oro];
    elip(x, 116, 62, 44, al(K.oro, 0.9)); 
    const off = -av * 33; lin([[Math.max(0, 40 + off), 150], [400, 150]], K.azul, 4);
    for (let i = 0; i < 40; i++) { const px = 118 + off + i * 11; if (px < 4 || px > 396) continue; lin([[px, 150], [px, 138]], col[Math.floor(Math.abs(Math.sin(i * 12.99) * 437.5)) % 4], 5); }
    elip(x, 164, 54, 16, al(K.nar, 0.95)); txt('Ribosoma', x, 164, '#4a2400'); txt('ARN mensajero', 330, 172, K.azul);
    const ent = Math.floor(av), fr = av - ent, tonos = [K.rosa, K.verde, K.lila];
    for (let i = 0; i <= ent && i < n; i++) { const d = ent - i + (i === ent ? 0 : 0) + (fr > 0.6 ? tr(fr, 0.6, 1) : 0); if (i === ent) { const k = tr(fr, 0, 0.5); bola(mz(250, x, k), mz(40, 104, k), 9, tonos[i % 3]); } else { const y = 104 - Math.min(d, 1) * 24, dx = Math.max(0, d - 1); bola(x - dx * 17, y - 14 * Math.sin(Math.min(1.5, dx)) + 4 * Math.sin(dx * 2 + s), 9, tonos[i % 3]); } }
    txt('Aminoácido', 292, 28, K.tinta); if (t > 0.6) txt('Proteína', 34, 40, K.rosa);
  },
  rer(t, s) {
    caja(-20, 70, 300, 104, 40, al(K.turq, 0.22), K.turq, 5); txt('Dentro del retículo', 90, 158, K.turq);
    for (const x of [40, 90, 214]) ribo(x, 56, 0.6); ribo(148, 50, 1);
    const k = tr(t, 0.02, 0.34), f = tr(t, 0.38, 0.62), v = tr(t, 0.66, 0.95);
    const N = 10, cx = mz(170, 254, tr(v, 0, 0.35)), X = mz(cx, 352, tr(v, 0.3, 1)), Yc = mz(118, 90, v);
    if (v > 0.25) bola(X, Yc, 24, al(K.turq, 0.3), K.turq, 4);
    for (let i = 0; i < N; i++) { const viv = lim(k * N - i); if (viv <= 0) continue; const lx = 148 + 7 * Math.sin(i * 1.3 + s), ly = 74 + (k * N - i) * 7.5, a = i * 2.4, r = 3.6 * Math.sqrt(i) * 1.2; bola(mz(lx, X + r * Math.cos(a), f), mz(ly, Yc + r * Math.sin(a), f), 5.5 * viv, [K.rosa, K.oro, K.lila][i % 3]); }
    if (v > 0.6) txt('Al Golgi', 350, 136, K.turq);
  },
  rel(t, s) {
    c.save(); c.lineCap = 'round'; for (const [w, col] of [[50, K.lila], [42, '#4b2a72']]) { lin([[-10, 70], [130, 70], [200, 110], [410, 110]], col, w); lin([[200, 110], [150, 220]], col, w); } c.restore();
    for (let i = 0; i < 3; i++) { const k = tr(t, 0.02 + i * 0.06, 0.4 + i * 0.05), j = tr(t, 0.4 + i * 0.05, 0.62 + i * 0.05), x = mz(-14, 150, k) + j * (150 + i * 32), y = mz(70, 84, k) + tr(j, 0, 0.4) * 24; if (j < 0.15) { bola(x, y - 9, 5, K.oro); lin([[x - 9, y + 6], [x - 9, y + 16]], K.nar, 3); lin([[x + 9, y + 6], [x + 9, y + 16]], K.nar, 3); } else { bola(x, y - 9, 6, K.oro); lin([[x - 3, y - 4], [x - 4, y + 12]], K.nar, 3); lin([[x + 3, y - 4], [x + 4, y + 12]], K.nar, 3); } }
    glob(172, 62, 12, K.turq); txt('Enzima', 172, 34, K.turq); txt('Lípidos', 330, 72, K.oro);
    const q = tr(t, 0.66, 0.95), col = q > 0.55 ? K.verde : K.rojo; if (t > 0.6) { const x = mz(60, 158, tr(q, 0, 0.6)) + tr(q, 0.6, 1) * 60, y = mz(180, 150, q); hexa(x, y, 11, col); txt(q > 0.55 ? 'Ya se puede eliminar' : 'Tóxico', q > 0.55 ? 300 : 60, q > 0.55 ? 158 : 160, col); }
  },
  golgi(t, s) {
    for (let i = 0; i < 5; i++) { const x = 130 + i * 32; c.beginPath(); c.moveTo(x, 36 + i * 3); c.quadraticCurveTo(x + 26, 100, x, 164 - i * 3); c.lineCap = 'round'; c.strokeStyle = [K.nar, '#ffab55', '#ffb867', '#ffc478', K.oro][i]; c.lineWidth = 17; c.stroke(); c.lineCap = 'butt'; }
    txt('Entrada', 60, 24, K.tinta); txt('Salida', 340, 24, K.tinta);
    const a = tr(t, 0.02, 0.26), b = lim((t - 0.3) / 0.36), d = tr(t, 0.7, 0.95), x = t < 0.3 ? mz(26, 140, a) : t < 0.68 ? 140 + b * 134 : mz(278, 366, d), y = 100;
    const bur = t < 0.27 ? 1 : t > 0.69 ? 1 : 0; if (bur) bola(x, y, 21, al(K.tinta, 0.15), t < 0.3 ? K.turq : K.oro, 3);
    glob(x, y, 11, '#c02f63'); con(tr(b, 0.4, 0.8), () => { lin([[x, y - 11], [x, y - 24]], K.verde, 3); hexa(x, y - 30, 7, K.verde); });
    if (t > 0.66) txt('Con etiqueta', 340, 146, K.verde); if (t < 0.3) txt('Proteína', 60, 146, K.rosa);
  },
  mitocondria(t, s) {
    c.fillStyle = al(K.nar, 0.25); c.fillRect(0, 122, 400, 78); txt('Interior de la mitocondria', 104, 186, K.oro); txt('Entre las dos membranas', 96, 14, K.tinta);
    bicapa(110, [[74, 122], [244, 300]]); caja(76, 84, 44, 52, 14, K.lila); 
    const e = tr(t, 0, 0.25); con(1 - tr(t, 0.28, 0.36), () => { txt('O₂', mz(180, 112, e), mz(178, 150, e), K.azul, 15); hexa(mz(40, 84, e), mz(160, 152, e), 9, K.oro); });
    const sub = tr(t, 0.28, 0.6), n = 12; for (let i = 0; i < n; i++) { const k = tr(t, 0.26 + i * 0.024, 0.36 + i * 0.024), b = tr(t, 0.66 + i * 0.022, 0.76 + i * 0.022); const hx = 130 + (i % 6) * 32 + 4 * Math.sin(s * 2 + i), hy = 36 + Math.floor(i / 6) * 26; let x = mz(98, hx, tr(k, 0.4, 1)), y = mz(150, hy, k); if (b > 0) { x = mz(hx, 272, tr(b, 0, 0.5)); y = mz(hy, 158, tr(b, 0.3, 1)); } con(k * (1 - tr(b, 0.85, 1)), () => { bola(x, y, 8, K.rosa); txt('+', x, y, '#4a0d20', 14); }); }
    const g = t > 0.66 ? (t - 0.66) * 60 : 0; caja(266, 92, 12, 50, 4, '#5a78e8'); for (let i = 0; i < 6; i++) { const k = Math.cos(g + i * PI / 3); elip(272 + 18 * k, 98, 7, 14, i % 2 ? K.azul : '#4c8fe0'); } for (let i = 0; i < 3; i++) elip(272 + 15 * Math.cos(g + i * 2.1), 152, 11, 14, i % 2 ? K.turq : '#39b697');
    for (let i = 0; i < 3; i++) { const k = tr(t, 0.76 + i * 0.05, 0.86 + i * 0.05); con(k, () => txt('ATP', mz(280, 350, k), 146 + i * 18, K.oro, 15)); }
    con(tr(t, 0.7, 0.8), () => txt('H₂O + CO₂', 180, 152, K.azul)); con(sub * (1 - tr(t, 0.6, 0.68)), () => txt('Protones', 350, 60, K.rosa));
  },
  lisosoma(t, s) {
    const a = tr(t, 0.02, 0.32), f = tr(t, 0.34, 0.42), d = tr(t, 0.42, 0.66), o = tr(t, 0.7, 0.96), lx = 140, bx = mz(340, 222, a), by = 100;
    if (f < 1) { bola(lx, by, 56, al(K.rojo, 0.28), K.rojo, 4); bola(bx, by, 32, al(K.azul, 0.25), K.azul, 4); } if (f > 0) elip(mz(170, 180, d), by, mz(84, 76, d), mz(54, 64, d), al(K.rojo, 0.3 * f), al(K.rojo, f), 4);
    const p = [[-10, -8], [8, -10], [0, 4], [-9, 12], [11, 10]]; p.forEach(([x, y], i) => { const an = i * 1.26 + 0.3, X = mz(bx + x, 180 + 46 * Math.cos(an), d), Yy = mz(by + y, 100 + 36 * Math.sin(an), d); const px = mz(X, 300 + (i % 3) * 32, o), py = mz(Yy, 40 + i * 30, o); caja(px - mz(9, 5, d), py - mz(8, 5, d), mz(18, 10, d), mz(16, 10, d), 3, mix(d) ? K.verde : K.azul); });
    for (let i = 0; i < 9; i++) { const an = i * 0.7 + s * 0.6, R = 18 + (i % 3) * 13; const x = lx + mz(0, 38, f) + R * Math.cos(an) * mz(1, 1.3, f), y = by + R * Math.sin(an) * 0.9; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 7, an + 0.4 + 0.3 * Math.sin(s * 8), an + T - 0.4 - 0.3 * Math.sin(s * 8)); c.fillStyle = K.oro; c.fill(); }
    txt('Enzimas', 70, 28, K.oro); if (t < 0.36) txt('Pieza rota', bx, 152, K.azul); if (t > 0.72) txt('Piezas útiles', 332, 18, K.verde);
  },
  peroxisoma(t, s) {
    bola(200, 100, 90, al(K.turq, 0.16), K.turq, 5); caja(172, 78, 56, 56, 12, K.turq); txt('Catalasa', 200, 106, '#05352a');
    const a = tr(t, 0.05, 0.34), b = tr(t, 0.4, 0.6), q = tr(t, 0.7, 0.95); if (q <= 0) { con(a, () => { for (const g of [-1, 1]) { const x = mz(200 + g * 60, 200 + g * 16, b), y = mz(54, 74, b), v = (1 - b) * 2 * Math.sin(s * 30); bola(x - 8 + v, y, 9, K.rojo); bola(x + 8 + v, y, 9, K.rojo); bola(x - 18 + v, y - 6, 5, K.tinta); bola(x + 18 + v, y - 6, 5, K.tinta); } }); txt('2 H₂O₂', 200, 28, K.rojo, 15); } else {
      for (const g of [0, 1]) { const x = mz(190, 50, q), y = mz(80, 74 + g * 48, q); bola(x, y, 10, K.azul); bola(x - 9, y + 8, 5.5, K.tinta); bola(x + 9, y + 8, 5.5, K.tinta); } const x = mz(210, 350, q); bola(x - 8, 100, 10, K.verde); bola(x + 8, 100, 10, K.verde); con(q, () => { txt('2 H₂O', 50, 156, K.azul, 15); txt('O₂', 350, 134, K.verde, 15); }); }
  },
  centriolos(t, s) {
    const a = tr(t, 0, 0.26), f = tr(t, 0.3, 0.55), d = tr(t, 0.68, 0.94); const g = 34 * d; c.save(); elip(200 - 95 * d, 94, 172 - 86 * d, 82 - 6 * d, al(K.rosa, 0.12), K.rosa, 4); if (d > 0) elip(200 + 95 * d, 94, 172 - 86 * d, 82 - 6 * d, al(K.rosa, 0.12), K.rosa, 4); c.restore();
    const L = mz(184, 62, a), R = mz(216, 338, a); const ys = [42, 78, 112, 146];
    ys.forEach((y, i) => { const col = [K.azul, K.oro, K.verde, K.lila][i], X = 90 * d, yy = mz(y, mz(y, 100, 0.35), d); con(f, () => { lin([[L, 100], [mz(L, 194 - X, f), mz(100, yy, f)]], al(K.tinta, 0.7), 2); lin([[R, 100], [mz(R, 206 + X, f), mz(100, yy, f)]], al(K.tinta, 0.7), 2); }); for (const g2 of [-1, 1]) { const x = 200 + g2 * (6 + X); lin([[x + g2 * 5 * (1 - d) - g2 * 7 * d, yy - 13], [x, yy], [x + g2 * 5 * (1 - d) - g2 * 7 * d, yy + 13]], col, 7); } });
    for (const x of [L, R]) { caja(x - 5, 88, 10, 24, 3, K.nar); caja(x - 14, 95, 24, 10, 3, K.oro); } txt('Centriolos', 200, 190, K.nar);
  },
  pared(t, s) {
    const h = tr(t, 0.02, 0.36), v = t > 0.4 && t < 0.7 ? Math.sin(s * 10) * 1.2 : 0; caja(72, 14, 256, 172, 22, null, K.verde, 14); for (let i = 0; i < 12; i++) { lin([[86 + i * 20, 8], [92 + i * 20, 20]], '#4f8a28', 2); lin([[86 + i * 20, 180], [92 + i * 20, 192]], '#4f8a28', 2); }
    const w = mz(92, 119, h) + v, hh = mz(54, 77, h) + v; caja(200 - w, 100 - hh, w * 2, hh * 2, 28, al(K.azul, mz(0.2, 0.45, h)), K.rosa, 4);
    for (let i = 0; i < 6; i++) { const k = (t * 5 + i / 6) % 1; if (t < 0.36) con(Math.sin(k * PI), () => gota(i < 3 ? mz(20, 150, k) : mz(380, 250, k), 50 + (i % 3) * 46, 7)); }
    con(tr(t, 0.4, 0.5), () => { flecha(230, 100, 306, 100, K.tinta, 3); flecha(170, 100, 94, 100, K.tinta, 3); flecha(200, 74, 200, 34, K.tinta, 3); flecha(200, 126, 200, 166, K.tinta, 3); }); txt(t < 0.38 ? 'Agua' : 'Presión', 200, 100, K.tinta, 15); txt('Pared', 362, 100, K.verde);
  },
  plasmodesmos(t, s) {
    c.fillStyle = al(K.azul, 0.2); c.fillRect(0, 0, 150, 200); c.fillStyle = al(K.rosa, 0.2); c.fillRect(250, 0, 150, 200); c.fillStyle = '#5d9a34'; c.fillRect(150, 0, 100, 200); const ab = mz(0, 20, tr(t, 0.28, 0.42)); c.fillStyle = '#7b5a72'; for (const y of [60, 140]) { c.fillRect(148, y - ab, 104, ab * 2); lin([[148, y - ab], [252, y - ab]], K.oro, 3); lin([[148, y + ab], [252, y + ab]], K.oro, 3); con(ab / 20, () => lin([[130, y], [270, y]], al(K.lila, 0.9), 5)); }
    lin([[149, 0], [149, 200]], K.oro, 2); lin([[251, 0], [251, 200]], K.oro, 2); txt('Célula 1', 66, 18, K.azul); txt('Célula 2', 334, 18, K.rosa); txt('Pared', 200, 100, '#eaffd6');
    for (let i = 0; i < 8; i++) { const k = tr(t, 0.52 + (i % 4) * 0.08, 0.7 + (i % 4) * 0.08), y0 = 46 + i * 18, yt = (i < 4 ? 60 : 140) + (i % 2 ? 11 : -11), q = 1 - Math.abs(2 * k - 1); hexa(mz(40 + (i % 3) * 32, 290 + (i % 3) * 32, k), mz(y0, yt, Math.min(1, q * 2.2)), 7, i % 2 ? K.oro : K.tinta); }
  },
  vacuola(t, s) {
    const ll = 1 - tr(t, 0.68, 0.94), en = mz(0.55, 1, tr(t, 0, 0.3)) * mz(0.45, 1, ll); caja(20, 24, 170, 152, 16, null, K.verde, 9); const e = en; caja(105 - 74 * e - 4, 100 - 65 * e - 4, 148 * e + 8, 130 * e + 8, 20, al(K.rosa, 0.15), K.rosa, 3); caja(105 - 66 * e, 100 - 58 * e, 132 * e, 116 * e, 26, al(K.azul, 0.65), K.azul, 3); txt('Vacuola', 105, 100, '#04263d', 14);
    const d = 1 - en, bx = 305; lin([[250, 176], [360, 176]], '#a5713f', 8); const q = d * 2.2; const P = (k) => [bx + 62 * q * k * k, 172 - 118 * k * (1 - 0.35 * q * k * k)]; curva(P, 24, K.verde, 7); for (const [k, g] of [[0.45, 1], [0.65, -1]]) { const [x, y] = P(k); elip(x + g * 20, y + d * 18, 21, 8, K.verde, null, 0, g * (-0.4 + d * 2)); } const [fx, fy] = P(1); for (let i = 0; i < 6; i++) bola(fx + 13 * Math.cos(i * 1.05), fy + 13 * Math.sin(i * 1.05), 9, K.rosa); bola(fx, fy, 8, K.oro);
    if (t < 0.32) for (let i = 0; i < 3; i++) gota(105 + (i - 1) * 30, 14 + ((t * 9 + i * 0.3) % 1) * 40, 6);
  },
  cloroplasto(t, s) {
    elip(200, 104, 186, 88, al(K.verde, 0.16), K.verde, 5); for (const [x, n] of [[96, 4], [168, 5]]) for (let i = 0; i < n; i++) { const g = 0.6 + 0.4 * Math.sin(s * 5 + i) * (t < 0.4 ? 1 : 0); caja(x - 27, 76 + i * 14, 54, 11, 5, i % 2 ? '#5fbf3a' : '#78da4b', al(K.oro, g * tr(t, 0.05, 0.2)), 2); } lin([[120, 110], [142, 110]], '#5fbf3a', 5);
    con(1 - tr(t, 0.5, 0.62), () => { for (let i = 0; i < 4; i++) { const k = (t * 6 + i / 4) % 1, x = 40 + i * 34; onda2(x, 0, x + 34, 66, K.oro, s); } txt('Luz', 18, 18, K.oro, 15); });
    const w = tr(t, 0.3, 0.45), o = tr(t, 0.46, 0.66); if (t > 0.28 && o < 0.2) { gota(mz(30, 96, w), mz(180, 150, w), 8); txt('H₂O', 34, 160, K.azul); } con(o, () => { bola(mz(110, 124, o), mz(90, 22, o), 8, K.tinta); bola(mz(124, 138, o), mz(90, 22, o), 8, K.tinta); txt('O₂', 164, 22, K.tinta, 15); });
    const e = tr(t, 0.66, 0.78), r = tr(t, 0.78, 0.94); con(tr(t, 0.6, 0.66), () => txt('CO₂', mz(380, 296, e), mz(24, 96, e), al(K.lila, 1 - r), 15)); c.save(); c.translate(292, 106); c.rotate(s); c.beginPath(); c.arc(0, 0, 34, 0.3, T - 0.3); c.strokeStyle = al(K.lila, 0.7); c.lineWidth = 4; c.stroke(); c.restore(); con(r, () => { hexa(292, 100, 15, K.oro); txt('Azúcar', 292, 128, K.oro); });
  },
  capsula(t, s) {
    const a = tr(t, 0, 0.3), r = t < 0.33 ? 0 : tr(t, 0.36, 0.64), e = tr(t, 0.68, 0.96), bx = 280 + r * 26 + e * 26, by = 100 - Math.sin(r * PI) * 12 - e * 50, gx = mz(20, 110, a) - e * 30; const br = 0.45 + 0.5 * (1 - a) + 0.1 * Math.sin(s * 4) + r * 0.25;
    c.beginPath(); c.arc(gx, 100, 78, br, T - br); c.quadraticCurveTo(gx + 10, 100, gx + 78 * Math.cos(br), 100 + 78 * Math.sin(br)); c.fillStyle = al(K.lila, 0.45); c.fill(); c.strokeStyle = K.lila; c.lineWidth = 4; c.stroke(); bola(gx - 34, 92, 22, al('#7d5cff', 0.9)); txt('Glóbulo blanco', Math.max(56, gx), 14, K.lila);
    c.save(); c.translate(bx, by); c.rotate(-0.3 * e + 0.1 * Math.sin(s * 5) * r); bac(0, 0, 62, 36, al(K.oro, 0.35), al(K.oro, 0.8)); bac(0, 0, 46, 22, K.nar, '#b34d10'); c.restore(); txt('Cápsula', bx, by + 52, K.oro);
  },
  nucleoide(t, s) {
    bac(200, 100, 192, 92, al(K.nar, 0.14), K.nar); curva((k) => { const a = k * T; return [88 + 62 * Math.cos(a) + 15 * Math.cos(5 * a + 1), 84 + 40 * Math.sin(a) + 13 * Math.sin(7 * a)]; }, 160, K.azul, 4); txt('ADN', 88, 84, K.azul, 15);
    lin([[150, 78], [372, 60]], K.azul, 4); const k = tr(t, 0.3, 0.9), px = mz(170, 340, k), py = mz(76, 63, k); con(tr(t, 0.25, 0.32), () => { bola(px, py, 13, K.turq); const L = 100 * k; curva((q) => [px - 8 * Math.sin(q * 8), py + 10 + L * q], 30, K.oro, 3.5); if (L > 30 && t < 0.6) txt('ARN', px + 26, py + L * 0.5 + 10, K.oro);
      for (let i = 0; i < 3; i++) { const v = tr(t, 0.6 + i * 0.09, 0.95 + i * 0.03); if (t < 0.6 + i * 0.09) continue; const q = lim(0.95 - v * 0.7 + i * 0.02, 0.15, 1), y = py + 10 + L * q; ribo(px - 8 * Math.sin(q * 8), y, 0.5); for (let j = 0; j < v * 5; j++) bola(px - 24 - j * 9, y - 6 + 3 * Math.sin(j + s), 4.5, [K.rosa, K.verde][j % 2]); } });
    if (t > 0.72) txt('Proteínas', 214, 172, K.rosa);
  },
  plasmido(t, s) {
    const u = tr(t, 0.3, 0.42), p = tr(t, 0.44, 0.64), r = tr(t, 0.7, 0.85); con(u, () => { lin([[mz(170, 164, u), 100], [mz(170, 236, u), 100]], K.oro, 14); lin([[164, 100], [mz(170, 236, u), 100]], '#5a3510', 7); });
    bac(92, 100, 80, 52, al(K.nar, 0.25), K.nar); bac(308, 100, 80, 52, al(K.azul, 0.2), K.azul); const an = (x, y, R, a = 1) => { bola(x, y, R, null, al(K.rosa, a), 5); c.beginPath(); c.arc(x, y, R, -0.5, 0.7); c.strokeStyle = al(K.verde, a); c.lineWidth = 6; c.stroke(); }; for (const x of [70, 330]) curva((k) => [x + 30 * Math.cos(k * T) + 8 * Math.cos(k * T * 5), 100 + 24 * Math.sin(k * T) + 7 * Math.sin(k * T * 6)], 90, al(K.tinta, 0.4), 2.5);
    an(136, 100, 15); if (p > 0) { if (p < 1) { const L = mz(144, 256, p); lin([[Math.max(144, L - 40), 100], [L, 100]], K.rosa, 4); } else an(264, 100, 15); } txt('Plásmido', 128, 34, K.rosa); con(r, () => { for (const x of [92, 308]) { txt('Resistente', x, 172, K.verde, 14); } });
  },
  flagelo(t, s) {
    if (t < 0.36) { bicapa(120, [[164, 236]]); const g = s * 5; caja(174, 98, 12, 44, 5, K.lila); caja(214, 98, 12, 44, 5, K.lila); for (let i = 0; i < 6; i++) elip(200 + 24 * Math.cos(g + i * 1.05), 134, 6, 10, i % 2 ? K.oro : K.nar); lin([[200, 134], [200, 56]], K.oro, 8); curva((k) => [200 + k * 190, 50 - 14 * Math.sin(k * 12 - g) * Math.min(1, k * 4)], 60, K.oro, 6); for (let i = 0; i < 4; i++) { const k = (s * 0.6 + i / 4) % 1; bola(168 - 6 * Math.sin(k * PI) + k * 14, mz(70, 172, k), 5, K.rosa); } txt('Protones', 108, 66, K.rosa); txt('Motor', 268, 160, K.lila); return; }
    const a = tr(t, 0.36, 0.66), b = tr(t, 0.68, 0.78), d = tr(t, 0.8, 0.98), an = -b * (T + 0.6), x = mz(120, 285, a) - d * 90 * -Math.cos(an) * -1, y = 140 - d * 70; c.save(); c.translate(mz(120, 270, a) + d * 60, y - 0); c.rotate(an); bac(0, 0, 34, 17, K.nar, '#ffd9a0'); const cao = b > 0 && b < 1; for (let i = 0; i < 3; i++) curva((k) => [-34 - k * 74, (cao ? (i - 1) * 40 * k : 0) + (8 + i * 2) * Math.sin(k * 14 + s * 16 + (cao ? i * 2 : 0)) * Math.min(1, k * 4)], 40, K.oro, 3); c.restore(); if (cao) txt('Tumbo', 80, 30, K.rosa, 15); else txt(d > 0 ? 'Otro rumbo' : 'Avanza', 80, 30, K.tinta, 15);
  },
  pili(t, s) {
    c.fillStyle = al(K.turq, 0.5); c.fillRect(0, 172, 400, 28); txt('Superficie', 200, 187, '#eafff9'); const una = (x, y0, a, ti) => { const y = mz(y0, 128, a), v = t > 0.68 ? 3 * Math.sin(s * 6 + x) : 0; for (let i = 0; i < 9; i++) { const X = x - 36 + i * 9; lin([[X, y + 14], [X + v, Math.min(172, y + 34 + (i % 2) * 6 + 10 * a)]], K.oro, 2.5); lin([[X, y - 14], [X + 3 * Math.sin(s * 3 + i), y - 32]], al(K.oro, 0.8), 2.5); } bac(x + v, y, 46, 20, ti, '#ffd9a0'); };
    if (t > 0.68) for (let i = 0; i < 6; i++) { const k = (s * 0.7 + i / 6) % 1; flecha(k * 380, 24 + i * 14, k * 380 + 34, 24 + i * 14, al(K.azul, 0.7 * Math.sin(k * PI)), 2.5); } una(200, 50, tr(t, 0.04, 0.4), K.nar); if (t > 0.7) { una(80, 20, tr(t, 0.7, 0.88), '#e0702a'); una(320, 20, tr(t, 0.76, 0.94), '#e0702a'); }
  },
  yema(t, s) {
    const a = tr(t, 0.02, 0.32), b = tr(t, 0.34, 0.64), d = tr(t, 0.7, 0.96), R = mz(6, 32, a) + b * 16, x = mz(200, 228, a) + b * 14 + d * 56; bola(150, 100, 72, al(K.lila, 0.28), K.lila, 6); bola(x, 100, R, al(K.lila, 0.28), K.lila, 6); if (d < 0.25) { c.save(); c.beginPath(); c.arc(x, 100, R - 3, 0, T); c.clip(); bola(150, 100, 69, '#3b3474'); c.restore(); }
    const nx = mz(130, 128, b), ny = mz(130, x, tr(b, 0.1, 1)); if (b > 0 && b < 0.9) lin([[nx, 100], [ny, 100]], '#7d5cff', 18 * (1 - b) + 4); bola(nx, 100, mz(22, 18, b), '#7d5cff'); bola(ny, 100, mz(22, 17, b), '#7d5cff'); txt('Madre', 150, 188, K.lila); con(tr(t, 0.26, 0.36), () => txt('Hija', x, 100 + R + 18, K.lila)); if (d > 0.5) lin([[219, 84], [222, 100], [219, 116]], K.oro, 5);
  },
};
const mix = (d) => d > 0.5;
function hexa(x, y, r, col) { c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(x + r * Math.cos(i * PI / 3), y + r * Math.sin(i * PI / 3)); c.closePath(); c.fillStyle = col; c.fill(); }
function gota(x, y, r) { c.beginPath(); c.moveTo(x, y - r * 1.7); c.quadraticCurveTo(x + r * 1.5, y + r * 0.3, x, y + r); c.quadraticCurveTo(x - r * 1.5, y + r * 0.3, x, y - r * 1.7); c.fillStyle = K.azul; c.fill(); }
function onda2(x, y, X, Y, col, s) { const a = Math.atan2(Y - y, X - x), L = Math.hypot(X - x, Y - y); c.save(); c.translate(x, y); c.rotate(a); curva((k) => [k * L, 5 * Math.sin(k * 16 - s * 8)], 40, col, 3); lin([[L - 8, -6], [L, 0], [L - 8, 6]], col, 3); c.restore(); }

export function pinta(ctx, id, t, seg) {
  c = ctx; const e = c.canvas.width / 400; c.setTransform(e, 0, 0, e, 0, 0); c.clearRect(0, 0, 400, 200); c.lineJoin = 'round'; c.lineCap = 'butt';
  c.save(); c.globalAlpha = Math.min(1, t * 25, (1 - t) * 25); ESQUEMAS[id](t, seg); c.restore();
}
