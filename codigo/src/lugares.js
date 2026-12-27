import * as T from 'three';
import { Obra, C, poli, disco, sorte } from './geo.js';
const PI = Math.PI;
export const PASSO = 50;               // distância entre um lugar e outro
export const X = i => i * PASSO;

/* ---------- plantas e casas ---------- */
export function mandacaru(o, x, z, h, s) {
  const r = sorte(s * 991 + 7), nerv = 7;
  const coluna = (pts, raio, cor) => {
    const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), g = new T.TubeGeometry(c, 14, 1, nerv * 4, false), P = g.attributes.position, uv = g.attributes.uv, p0 = new T.Vector3(), v = new T.Vector3();
    for (let i = 0; i < P.count; i++) { const u = uv.getX(i); c.getPointAt(Math.min(u, 1), p0); v.fromBufferAttribute(P, i).sub(p0); const k = raio * (1 + .2 * Math.cos(uv.getY(i) * PI * 2 * nerv)) * Math.sqrt(Math.max(.0, Math.min(1, (1 - u) * 9))) * (u < .06 ? .8 + u * 3 : 1); v.multiplyScalar(k).add(p0); P.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals(); o.add(g, cor, x, 0, z, { vento: .003 });
  };
  coluna([[0, 0, 0], [.05, h * .5, 0], [0, h, 0]], .34 * h / 5, C.folha);
  const k = 2 + (r() * 3 | 0);
  for (let i = 0; i < k; i++) { const l = i % 2 ? -1 : 1, y = h * (.25 + r() * .35), a = (.7 + r() * .5) * l * h / 5, t = h * (.7 + r() * .28), z1 = (r() - .5) * .8; coluna([[0, y, 0], [a * .7, y + .08, z1 * .6], [a, y + .5, z1], [a * 1.03, t, z1]], .25 * h / 5, i % 3 ? C.folha : '#3a9c56'); if (r() > .4) o.bola(.13 * h / 5, C.urucum, x + a * 1.03, t + .08, z + z1, { seg: 8 }); }
}
export function palma(o, x, z, s, e = 1) {
  const r = sorte(s * 77 + 3); const paleta = (px, py, pz, a, t, n) => { const g = new T.SphereGeometry(.42, 12, 8); g.scale(.72, 1, .2); o.add(g, n % 2 ? '#3a9c56' : C.folha, x + px * e, py * e, z + pz * e, { r: [0, r() * 1.2 - .6, a], e: t * e }); if (n < 3) for (let i = 0; i < 2; i++) if (r() > .18) { const b = a + (i ? -.6 : .6) * (.6 + r() * .6); paleta(px - Math.sin(a) * .38 * t - Math.sin(b) * .33 * t, py + Math.cos(a) * .38 * t + Math.cos(b) * .33 * t, pz + (r() - .5) * .3, b, t * .85, n + 1); } };
  paleta(0, .4, 0, (r() - .5) * .3, 1, 0);
}
export function arvore(o, x, z, h, s, cor = C.folha) {
  const r = sorte(s * 313 + 1); o.tubo([[x, 0, z], [x + .15, h * .3, z], [x - .1, h * .62, z]], .16 * h / 5, C.madeira); o.tubo([[x, h * .32, z], [x + .6, h * .55, z], [x + 1, h * .7, z]], .1 * h / 5, C.madeira);
  for (let i = 0; i < 6; i++) { const g = new T.IcosahedronGeometry(1, 2); const P = g.attributes.position; for (let j = 0; j < P.count; j++) { const vx = P.getX(j), vy = P.getY(j), vz = P.getZ(j), k = 1 + .1 * Math.sin(vx * 9 + i) * Math.cos(vz * 8 + vy * 7); P.setXYZ(j, vx * k, vy * k, vz * k); } g.computeVertexNormals(); const a = i / 6 * PI * 2; o.add(g, i % 2 ? cor : '#3a9c56', x + Math.cos(a) * h * .3 * (i ? 1 : 0), h * (.78 + r() * .16), z + Math.sin(a) * h * .2, { e: [h * .26, h * .19, h * .24], vento: .008 }); }
}
export function moita(o, x, z, s, e = 1, cor = '#8d6b3f') {
  const r = sorte(s * 51 + 11), n = 6 + (r() * 4 | 0);
  for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * 2.2 + (r() - .5) * .3, l = (.6 + r() * .6) * e; const g = new T.ConeGeometry(.09 * e, l, 5); g.translate(0, l / 2, 0); o.add(g, cor, x + a * .12 * e, 0, z + (r() - .5) * .4 * e, { r: [(r() - .5) * .5, 0, -a * .75], vento: .03 }); }
}
export function casa(o, x, z, w, h, cor, det, t, s = 1) {
  const r = sorte(s * 1319), H = h + 1.6, f = z + .2, e = det;
  o.caixa(w - .2, h, 6, cor, x, 0, z - 3); 
  const L = w / 2; let P;
  if (t === 0) P = [[-L, 0], [L, 0], [L, H - .9], [L * .62, H - .9], [L * .62, H - .3], [L * .3, H - .3], [L * .3, H + .3], [-L * .3, H + .3], [-L * .3, H - .3], [-L * .62, H - .3], [-L * .62, H - .9], [-L, H - .9]];
  else if (t === 1) P = [[-L, 0], [L, 0], [L, H - .8], ...Array.from({ length: 13 }, (_, i) => [Math.cos(i / 12 * PI) * L * .8, H - .8 + Math.sin(i / 12 * PI) * 1.2]), [-L, H - .8]];
  else P = [[-L, 0], [L, 0], [L, H - .3], [L * .8, H - .3], [L * .8, H - .8], [0, H + .7], [-L * .8, H - .8], [-L * .8, H - .3], [-L, H - .3]];
  o.forma(poli(P), .4, cor, x, 0, z);
  o.caixa(w + .16, .55, .3, e, x, 0, f + .12); o.caixa(w + .2, .22, .34, e, x, h - .1, f + .14);
  const y = H - .75;
  if (t === 0) for (const k of [-1, 0, 1]) o.forma(poli([[0, -.42], [.42, 0], [0, .42], [-.42, 0]]), .12, k ? e : C.sol, x + k * L * .42, y + (k ? -.1 : .25), f + .2);
  else if (t === 1) { o.forma(disco(.62), .12, e, x, y + .35, f + .2, { seg: 14 }); for (let i = 0; i < 8; i++) { const a = i / 8 * PI; o.caixa(.16, .5, .1, e, x + Math.cos(a) * 1.05, y + .1 + Math.sin(a) * 1.05, f + .25, { r: [0, 0, a - PI / 2] }); } o.forma(disco(.34), .2, C.sol, x, y + .35, f + .2, { seg: 14 }); }
  else { o.forma(poli([[-L * .5, -.3], [L * .5, -.3], [0, .7]]), .12, e, x, y, f + .2); }
  const por = L > 2.6 ? 1.15 : 1; o.caixa(por + .36, 2.65, .14, C.cal, x, 0, f + .18); o.caixa(por, 2.45, .16, e, x, 0, f + .24); o.caixa(por * .36, .9, .1, cor, x - por * .22, 1.2, f + .3); o.caixa(por * .36, .9, .1, cor, x + por * .22, 1.2, f + .3);
  for (const k of [-1, 1]) { const jx = x + k * L * .62; o.caixa(1.2, 1.5, .14, C.cal, jx, 1.05, f + .18); o.caixa(.46, 1.24, .12, '#4a5a9a', jx - .26, 1.18, f + .26, { brilho: 2 }); o.caixa(.46, 1.24, .12, '#4a5a9a', jx + .26, 1.18, f + .26, { brilho: 2 }); }
}

/* ---------- telefone na beira da estrada (desenho próprio) ---------- */
export function telefone(o, d, x, z, b = 0) {
  o.com(x, 0, z, 0, o => {
    for (const k of [-1, 1]) o.cil(.13, .16, 5, C.madeira, k * 2, 0, -.7, { seg: 8 });
    for (const k of [-1, 1]) o.cil(.13, .16, 4.6, C.madeira, k * 2, 0, .9, { seg: 8 });
    for (let i = 0; i < 9; i++) for (const k of [0, 1]) o.add(new T.CylinderGeometry(.33, .3, 1.75, 10, 1, false, -PI / 2, PI), i % 2 ? '#f0533a' : C.urucum, -2.56 + i * .64, 5.12 + (k ? .28 : -.18), k ? -.55 : .72, { r: [k ? PI / 2 - .42 : PI / 2 + .42, 0, 0], brilho: b * .5 });
    o.cil(.2, .2, 6, '#f0533a', 0, 5.62, .1, { seg: 8, centro: 1, r: [0, 0, PI / 2] });
    o.caixa(3.2, .28, 2, C.madeira, 0, 1.75, .1, { brilho: b * .7 }); o.caixa(2.3, 1.75, 1.3, C.turquesa, 0, 0, .1, { brilho: b * .8 }); o.forma(poli([[0, -.5], [.6, 0], [0, .5], [-.6, 0]]), .1, C.sol, 0, .9, .75, { brilho: b });
  });
  if (b) { o.cil(.02, .02, .5, C.tinta, x, 4.35, z + .5, { seg: 5 }); o.torno([[0, 0], [.42, -.1], [.12, .22], [0, .24]], C.sol, x, 4.3, z + .5, { brilho: 1 }); }
  const D = new Obra();
  D.forma((() => { const s = new T.Shape(); s.moveTo(-1.15, 0); s.lineTo(1.15, 0); s.quadraticCurveTo(1.18, .3, .95, .5); s.quadraticCurveTo(.62, .8, .6, 1.15); s.lineTo(-.6, 1.15); s.quadraticCurveTo(-.62, .8, -.95, .5); s.quadraticCurveTo(-1.18, .3, -1.15, 0); return s; })(), 1.1, C.urucum, 0, 0, -.55, { seg: 10, brilho: b });
  D.cil(.44, .47, .12, C.cal, 0, .55, .6, { centro: 1, r: [PI / 2, 0, 0], seg: 24, brilho: b }); D.cil(.15, .15, .1, C.sol, 0, .55, .7, { centro: 1, r: [PI / 2, 0, 0], brilho: b });
  for (let i = 0; i < 9; i++) { const a = PI * .8 - i * PI * .19; D.cil(.066, .066, .08, C.tinta, Math.cos(a) * .3, .55 + Math.sin(a) * .3, .66, { centro: 1, r: [PI / 2, 0, 0], seg: 8 }); }
  for (const k of [-1, 1]) D.caixa(.16, .22, .5, C.urucum, k * .4, 1.12, 0, { brilho: b });
  const G = new Obra();
  G.tubo([[-1, .02, 0], [-.7, .24, 0], [0, .32, 0], [.7, .24, 0], [1, .02, 0]], .17, '#f0533a', { seg: 10, div: 18, brilho: b });
  for (const k of [-1, 1]) { G.cil(.27, .36, .34, C.urucum, k * 1, -.2, 0, { seg: 14, brilho: b }); G.cil(.36, .36, .07, C.tinta, k * 1, -.25, 0, { seg: 14 }); }
  d.corpo = D; d.gancho = G; return d;
}

/* ---------- peças de cada lugar ---------- */
function vestido(cor, faixa) { const o = new Obra(); o.torno([[.02, -2.1], [.98, -2.02], [.9, -1.85], [.62, -1.1], [.34, -.28], [.3, -.1], [.4, .22], [.42, .42], [.2, .56], [.14, .5]], cor, 0, 0, 0, { e: [1, 1, .5], seg: 22 }); o.torno([[.335, -.3], [.35, -.2], [.32, -.08]], faixa, 0, 0, 0, { e: [1.04, 1, .56], seg: 18 }); o.tubo([[-.46, .42, 0], [0, .66, 0], [.46, .42, 0]], .035, C.madeira); o.tubo([[0, .64, 0], [0, .82, 0], [.1, .92, 0], [0, 1, 0]], .022, C.tinta); return o; }
const bloco = new T.Shape([[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]].map(p => new T.Vector2(...p)));
for (const [a, b] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { const h = new T.Path(), p = .045, q = .455; h.moveTo(a * p, b * p); h.bezierCurveTo(a * p * .6, b * .3, a * .2, b * q * 1.02, a * q, b * q); h.bezierCurveTo(a * q * 1.02, b * .2, a * .3, b * p * .6, a * p, b * p); bloco.holes.push(h); }

const peao = [[0, 0], [.52, 0], [.52, .12], [.4, .22], [.36, .34], [.2, .5], [.16, .95], [.3, 1.02], [.18, 1.1], [.28, 1.3], [.26, 1.48], [.14, 1.62], [0, 1.66]];
const dama = [[0, 0], [.62, 0], [.62, .16], [.48, .28], [.42, .44], [.22, .7], [.17, 1.7], [.4, 1.78], [.24, 1.88], [.44, 2.45], [.36, 2.5], [.14, 2.52], [.13, 2.66], [0, 2.7]];
const rei = [[0, 0], [.64, 0], [.64, .16], [.5, .28], [.44, .44], [.24, .7], [.19, 1.8], [.44, 1.88], [.26, 1.98], [.46, 2.6], [.2, 2.76], [0, 2.78]];
const bispo = [[0, 0], [.56, 0], [.56, .14], [.42, .26], [.37, .4], [.2, .62], [.15, 1.4], [.34, 1.48], [.2, 1.56], [.33, 1.85], [.22, 2.2], [.06, 2.36], [.1, 2.46], [0, 2.54]];
const torre = [[0, 0], [.58, 0], [.58, .15], [.44, .27], [.4, .42], [.3, .6], [.27, 1.3], [.42, 1.42], [.42, 1.8], [0, 1.8]];
const cavaloF = [[-.36, 0], [.42, 0], [.4, .28], [.3, .62], [.42, .98], [.4, 1.3], [.16, 1.62], [.12, 1.84], [-.02, 1.68], [-.24, 1.56], [-.62, 1.16], [-.66, .98], [-.5, .88], [-.3, 1.0], [-.1, .98], [-.26, .66], [-.4, .36]];

export function construir() {
  const L = [];           // cada lugar: {fixo:Obra, soltos:[{o,pos,...}], atualiza}
  const novo = () => { const l = { fixo: new Obra(), soltos: [] }; l.solto = (o, x, y, z, k = {}) => { const s = { o, x, y, z, ...k }; l.soltos.push(s); return s; }; L.push(l); return l; };

  /* 0: o telefone que toca */
  for (const i of [0]) {
    const l = novo(), x = X(i), d = {}; telefone(l.fixo, d, x, 3);
    const corpo = l.solto(d.corpo, x, 2.05, 3.2), g = l.solto(d.gancho, x, 3.42, 3.2);
    mandacaru(l.fixo, x + 8.4, 0, 7.4, 3 + i); mandacaru(l.fixo, x - 8, -5, 5.2, 9 + i); palma(l.fixo, x + 4.6, 6.4, 5 + i, 1.5); palma(l.fixo, x - 4.6, 5, 8 + i, 1.15); moita(l.fixo, x + 6.6, 7, 4 + i, 1.3); moita(l.fixo, x - 6.5, 6.5, 6 + i, 1.2);
    l.atualiza = (t, foco, v) => { const toca = v.toca && (t % 2.6) < 1.15 ? 1 : 0; const k = Math.floor(t * 24); const a = toca * ((k % 2) * 2 - 1); corpo.m.rotation.z = a * .035; g.m.rotation.z = a * .09 + (v.atende || 0) * .5; g.m.position.set(x + a * .05 - (v.atende || 0) * .5, 3.42 + toca * .13 * Math.abs(Math.sin(t * 38)) + (v.atende || 0) * 1.1, 3.2 + (v.atende || 0) * .8); };
  }

  /* 1: Naty Maison, a casa em que cada cor é um cômodo */
  { const l = novo(), x = X(1), o = l.fixo, cor = [['#e5221d', '#ff5a4a'], ['#fff6ea', '#ffffff'], ['#f25c12', '#ff8a45'], ['#17a165', '#3fd08c'], ['#6b3a2a', '#9a5c45'], ['#9aa6c8', '#c3cdea']];
    const W = 4.1, H = 4, D = 3; o.caixa(W * 3 + 1.4, .7, D + 1.6, '#4a0f1c', x, 0, -1); o.caixa(W * 3 + .9, .25, D + 1, C.rosa, x, .7, -1);
    l.vest = [];
    for (let i = 0; i < 6; i++) { const cx = x + (i % 3 - 1) * W, cy = .95 + (i < 3 ? H : 0), [a, b] = cor[i]; const w = W - .3;
      o.caixa(w, H - .3, .2, a, cx, cy, -2.4, {}); o.caixa(w, .16, D, a, cx, cy, -1); o.caixa(w, .16, D, a, cx, cy + H - .4, -1); for (const k of [-1, 1]) o.caixa(.15, H - .3, D, a, cx + k * (w / 2), cy, -1);
      o.forma((() => { const s = new T.Shape(); s.moveTo(-1.1, 0); s.lineTo(1.1, 0); s.lineTo(1.1, 1.6); s.absarc(0, 1.6, 1.1, 0, PI); return s; })(), .12, b, cx, cy + .16, -2.3, { seg: 14 });
      o.cil(.05, .05, w, C.sol, cx, cy + H - .72, -.7, { centro: 1, r: [0, 0, PI / 2], seg: 6 });
      const v = l.solto(vestido(b, i === 1 ? C.urucum : C.tinta), cx, cy + H - 1.66, -.7, { fase: i }); l.vest.push(v); }
    for (let i = 0; i < 4; i++) o.caixa(.34, H * 2 + .1, D + .3, C.rosa, x + (i - 1.5) * W, .95, -.9); for (let i = 0; i < 3; i++) o.caixa(W * 3 + .34, .34, D + .34, C.rosa, x, .78 + i * H, -.88);
    const s = new T.Shape(); s.moveTo(-6.5, 0); s.lineTo(6.5, 0); s.lineTo(6.5, .8); s.lineTo(4.4, .8); s.quadraticCurveTo(4.2, 2, 2.6, 2.1); s.quadraticCurveTo(1.6, 3.5, 0, 3.5); s.quadraticCurveTo(-1.6, 3.5, -2.6, 2.1); s.quadraticCurveTo(-4.2, 2, -4.4, .8); s.lineTo(-6.5, .8);
    o.forma(s, 1, C.rosa, x, 9.1, -.2, { seg: 12 }); o.texto('MODA', 1.35, .25, '#4a0f1c', x, 9.75, .8);
    for (const k of [-1, 1]) { o.cil(.6, .45, .9, C.barro, x + k * 7.7, 0, 1.6); palma(o, x + k * 7.7, 1.6, 20 + k, 1.6); }
    l.atualiza = (t, foco, v) => l.vest.forEach((s, i) => { s.m.rotation.y = Math.sin(t * .8 + i * 1.7) * .28 + (v.toque || 0) * PI * 2 * (1); s.m.rotation.z = Math.sin(t * 1.3 + i) * .045; }); }

  /* 2: Dra. Eduanny, o sol atravessa o cobogó */
  { const l = novo(), x = X(2), o = l.fixo; const nx = 9, ny = 6, e = 1.42;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) o.forma(bloco, .12, (i + j) % 2 ? '#e58c8b' : '#d9736f', x + (i - (nx - 1) / 2) * e, 1.15 + j * e, -2.2, { e: [e, e, 1], seg: 5 });
    const w = nx * e; o.caixa(w + 1.4, .45, 1, '#7a2036', x, 0, -2); o.caixa(w + 1.4, .5, 1, '#7a2036', x, ny * e + .44, -2); for (const k of [-1, 1]) o.caixa(.7, ny * e + .9, 1, '#7a2036', x + k * (w / 2 + .35), 0, -2);
    o.caixa(3.4, .28, 1.1, C.madeira, x + 2.4, .95, 2.2); for (const k of [-1, 1]) o.caixa(.2, .95, .9, C.madeira, x + 2.4 + k * 1.4, 0, 2.2);
    o.cil(.55, .38, .85, C.turquesa, x - 3.6, 0, 1.8); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2, g = new T.SphereGeometry(.5, 10, 6); g.scale(.34, 1.7, .1); g.translate(0, .8, 0); o.add(g, i % 2 ? C.folha : '#3a9c56', x - 3.6, .75, 1.8, { r: [Math.cos(a) * .75, a, Math.sin(a) * .75], vento: .01 }); }
    o.cil(.62, .62, .1, C.sol, x + 1.9, 1.28, 2.2, { seg: 20 }); o.torno([[0, 0], [.32, 0], [.36, .28], [.2, .42], [0, .44]], C.sol, x + 1.9, 1.33, 2.2); o.torno([[.34, .02], [.375, .02], [.375, .13], [.34, .13]], C.urucum, x + 1.9, 1.33, 2.2);
    o.cil(.16, .16, .62, C.cal, x + 3.3, 1.23, 2.2); o.cil(.1, .1, .18, C.rosa, x + 3.3, 1.85, 2.2);
    l.atualiza = () => {}; }

  /* 3: Campeonatos de Ouricuri */
  { const l = novo(), x = X(3), o = l.fixo; 
    o.caixa(34, .05, 13, '#36a350', x, 0, -1.6); for (let i = 0; i < 4; i++) o.caixa(4.2, .02, 13, '#2c9046', x - 12.6 + i * 8.4, .05, -1.6);
    const br = (w, d, a, b) => o.caixa(w, .03, d, C.cal, x + a, .07, b); br(33, .16, 0, 4.5); br(33, .16, 0, -7.6); br(.16, 12, 0, -1.6); o.torno([[2.5, .08], [2.66, .08], [2.66, .11], [2.5, .11]], C.cal, x, 0, -1.6, { seg: 36 }); 
    const gx = x + 5.6, tr = (a, b, r = .12) => o.tubo([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b], r, C.cal, { div: 2 });
    o.com(gx, 0, -3.4, 0, () => {}); const gw = 6.4, gh = 3.4, z0 = -3.6; const A = [gx - gw / 2, 0, z0], B = [gx - gw / 2, gh, z0], CC = [gx + gw / 2, gh, z0], DD = [gx + gw / 2, 0, z0]; tr(A, B, .14); tr(B, CC, .14); tr(CC, DD, .14); tr([A[0], 0, z0 - 2.2], B, .06); tr([DD[0], 0, z0 - 2.2], CC, .06);
    for (let i = 1; i < 14; i++) o.caixa(.035, gh, .035, C.cal, gx - gw / 2 + i * gw / 14, 0, z0 - 1.5); for (let j = 1; j < 8; j++) o.caixa(gw, .035, .035, C.cal, gx, j * gh / 8, z0 - 1.5);
    // arquibancada
    for (let k = 0; k < 4; k++) o.caixa(20, .9, 1.5, k % 2 ? C.cal : C.anil, x - 6, k * .9, -9.6 - k * 1.5); const R = sorte(5), cs = [C.urucum, C.sol, C.anil, C.cal, C.rosa, C.turquesa], T1 = new Obra(), T2 = new Obra();
    for (let k = 0; k < 4; k++) for (let i = 0; i < 19; i++) if (R() > .12) { const q = R() > .5 ? T1 : T2, px = -15.2 + i * 1.02 + R() * .3, py = .9 + k * .9, pz = -9.6 - k * 1.5; q.cil(.27, .3, .75, cs[R() * 6 | 0], px, py, pz, { seg: 8 }); q.bola(.22, ['#8a5234', '#c98a5e', '#5e3722'][R() * 3 | 0], px, py + .95, pz, { seg: 8 }); if (R() > .6) for (const s of [-1, 1]) q.caixa(.1, .6, .1, '#8a5234', px + s * .3, py + .55, pz, { r: [0, 0, -s * .5] }); }
    const t1 = l.solto(T1, x, 0, 0), t2 = l.solto(T2, x, 0, 0);
    // placar
    for (const k of [-1, 1]) o.caixa(.3, 8.2, .3, C.madeira, x + 6 + k * 3, 0, -11); o.caixa(8.4, 3.4, .5, C.anil, x + 6, 6, -11); o.caixa(7.8, 2.8, .1, '#17337f', x + 6, 6.3, -10.7); o.texto('GOL', 2.5, .2, C.sol, x + 6, 6.75, -10.6, { brilho: 1 });
    // jogadores de totó
    const jog = (px, pz, c, s) => { o.torno([[0, 0], [.34, 0], [.36, .5], [.3, .9], [.46, 1.1], [.5, 1.9], [.2, 2.15], [0, 2.16]], c, px, .1, pz, { e: [s, s, s * .7], seg: 14 }); o.bola(.33 * s, '#a5673f', px, .1 + 2.45 * s, pz, { seg: 12 }); o.torno([[0, 0], [.35, 0], [.37, .48], [.31, .75]], C.cal, px, .11, pz, { e: [s * 1.02, s, s * .74], seg: 14 }); };
    jog(x - 8.5, .4, C.urucum, 1.15); jog(x - 12.6, -3.6, C.urucum, 1.15); jog(x - 3.4, -5, C.urucum, 1.15); jog(x + 11.6, -4.4, C.sol, 1.15); jog(x + 9.6, 1.4, C.sol, 1.15); jog(x + 5.2, -2.7, C.turquesa, 1.15);
    // taça
    o.caixa(2, .9, 1.6, C.tinta, x - .6, 0, 3.2); o.torno([[0, 0], [.75, 0], [.7, .2], [.26, .42], [.2, .95], [.5, 1.2], [1.02, 1.9], [1.12, 2.9], [1.0, 2.9], [.9, 2.0], [0, 1.4]], C.sol, x - 1, .9, 3.4, { seg: 26 }); for (const k of [-1, 1]) o.tubo([[x - 1 + k * 1.05, 3.55, 3.4], [x - 1 + k * 1.75, 3.5, 3.4], [x - 1 + k * 1.6, 2.7, 3.4], [x - 1 + k * .75, 2.4, 3.4]], .11, C.sol);
    const B0 = new Obra(); B0.add(new T.IcosahedronGeometry(.62, 3), C.cal); const v = new T.IcosahedronGeometry(1).attributes.position, vis = new Set(); for (let i = 0; i < v.count; i++) { const k = [v.getX(i), v.getY(i), v.getZ(i)].map(a => a.toFixed(2)).join(); if (vis.has(k)) continue; vis.add(k); const n = new T.Vector3().fromBufferAttribute(v, i), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), n)); B0.add(new T.CylinderGeometry(.2, .2, .04, 5), C.tinta, n.x * .6, n.y * .6, n.z * .6, { r: [e.x, e.y, e.z] }); }
    const bola = l.solto(B0, x - 7.4, .7, 1);
    l.atualiza = (t, foco, v) => { const pul = foco * (1 + (v.toque || 0) * 2.2); t1.m.position.y = Math.abs(Math.sin(t * 4.2)) * .22 * pul; t2.m.position.y = Math.abs(Math.sin(t * 4.2 + 1.4)) * .22 * pul; const k = v.toque > 0 ? 1 - v.toque : (t * .22 % 1.6) / 1; const q = Math.min(1, k * 1.25); bola.m.position.set(x - 7.4 + q * 14.6, .7 + Math.sin(Math.min(1, q) * PI * .86) * 4.3, 1 - q * 5.6); bola.m.rotation.z = -q * 16; bola.m.rotation.x = -q * 5; }; }

  /* 4: Treinador de xadrez */
  { const l = novo(), x = X(4), o = l.fixo, q = 1.62; const a0 = C.tinta, b0 = C.cal; o.caixa(8 * q + 1.3, .7, 8 * q + 1.3, C.madeira, x, 0, -2.4); o.caixa(8 * q + .5, .16, 8 * q + .5, C.urucum, x, .7, -2.4);
    const P = (i, j) => [x + (i - 3.5) * q, .98, -2.4 + (j - 3.5) * q]; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const [a, b, c] = P(i, j); o.caixa(q - .02, .12, q - .02, (i + j) % 2 ? '#2f6f8f' : C.cal, a, .86, c); }
    const E = 1.18, pc = (f, i, j, cor) => { const [a, b, c] = P(i, j); o.torno(f, cor, a, b, c, { e: E, seg: 20 }); }; const pr = '#e5341f', br = '#ffd34a';
    [[torre, 0, 0], [rei, 6, 0], [torre, 5, 0], [bispo, 3, 1], [peao, 0, 1], [peao, 1, 1], [peao, 5, 1], [peao, 6, 1], [peao, 7, 1], [dama, 3, 0], [peao, 4, 3]].forEach(k => pc(k[0], k[1], k[2], pr));
    [[torre, 0, 7], [rei, 6, 7], [bispo, 2, 4], [peao, 0, 6], [peao, 1, 6], [peao, 2, 6], [peao, 5, 6], [peao, 6, 6], [peao, 7, 6], [peao, 4, 4], [dama, 3, 7]].forEach(k => pc(k[0], k[1], k[2], br));
    const cz = (i, j) => { const [a, b, c] = P(i, j); return [a, b + 2.78 * E, c]; }; for (const [k, c] of [[cz(6, 0), pr], [cz(6, 7), br]]) { o.caixa(.12, .5, .12, c, ...k); o.caixa(.36, .12, .12, c, k[0], k[1] + .24, k[2]); }
    const cav = c => { const g = new Obra(); g.forma(poli(cavaloF), .44, c, 0, .4, -.22); g.torno([[0, 0], [.58, 0], [.58, .15], [.44, .27], [.4, .44], [0, .44]], c, 0, 0, 0); g.bola(.07, C.tinta, -.22, 1.68, .23, { seg: 8 }); g.bola(.07, C.tinta, -.22, 1.68, -.23, { seg: 8 }); for (let i = 0; i < 5; i++) g.caixa(.12, .16, .5, C.tinta, .36 - i * .02 + (i === 4 ? -.12 : 0), .85 + i * .24, 0); return g; };
    const p0 = P(5, 5), p1 = P(6, 3); const cv = l.solto(cav(br), ...p0, { e: E }); const c2 = P(2, 2); l.solto(cav(pr), ...c2, { e: E, ry: PI });
    arvore(o, x - 11.5, -8, 7, 14); arvore(o, x + 11.5, -9, 6.4, 15); o.caixa(3, .3, 1, C.cal, x + 9.4, .7, .6); for (const k of [-1, 1]) o.caixa(.3, .7, .8, C.cal, x + 9.4 + k * 1, 0, .6);
    l.atualiza = (t, foco, v) => { const c = (t * .16) % 2, s = v.toque > 0 ? 1 - v.toque : Math.min(1, Math.max(0, c < 1 ? c * 4 - 1.5 : 1 - (c - 1) * 4 + 1.5)); const k = s * s * (3 - 2 * s); cv.m.position.set(p0[0] + (p1[0] - p0[0]) * Math.min(1, k * 1.6 - .3 > 0 ? (k * 1.6 - .3) : 0), p0[1] + Math.sin(k * PI) * 2.6, p0[2] + (p1[2] - p0[2]) * Math.min(1, k * 1.5)); cv.m.rotation.y = -.5 + k * .5; }; }

  /* 5: Simulador da Reforma, a balança na feira */
  { const l = novo(), x = X(5), o = l.fixo; const R = sorte(8);
    const barraca = (bx, bz, a, b, w = 6) => { for (const i of [-1, 1]) for (const j of [0, 1]) o.cil(.1, .1, j ? 3.6 : 4.4, C.madeira, bx + i * w * .46, 0, bz + j * 3, { seg: 6 }); const n = 8; for (let i = 0; i < n; i++) { const c = i % 2 ? a : b, wx = w / n; o.caixa(wx, .14, 3.7, c, bx - w / 2 + (i + .5) * wx, 4, bz + 1.5, { r: [.24, 0, 0] }); o.add(new T.CylinderGeometry(wx / 2, wx / 2, .12, 12, 1, false, -PI / 2, PI), c, bx - w / 2 + (i + .5) * wx, 3.42, bz + 3.3, { r: [PI / 2, 0, 0] }); }
      o.caixa(w * .94, .16, 2.3, C.madeira, bx, 1.15, bz + 1.9); o.caixa(w * .94, 1.15, .1, b, bx, 0, bz + 2.98); const fr = [C.urucum, C.sol, C.folha, '#f08a24', '#8a2f6a']; for (let i = 0; i < 4; i++) { const cx = bx + (i - 1.5) * w * .225, f = fr[R() * 5 | 0]; o.caixa(w * .2, .34, 1.9, '#c98a4f', cx, 1.3, bz + 1.95); for (let u = 0; u < 3; u++) for (let v = 0; v < 4; v++) o.bola(.2 + R() * .03, f, cx + (u - 1) * .36, 1.72 + (R() * .1), bz + 1.3 + v * .42, { seg: 9 }); o.bola(.22, f, cx, 2.0, bz + 1.9, { seg: 9 }); } };
    barraca(x - 9.4, -5.4, C.urucum, C.cal); barraca(x + 9.4, -5.4, C.turquesa, C.cal); barraca(x, -9.5, C.sol, C.cal, 7);
    o.torno([[0, 0], [2.1, 0], [2.1, .3], [1.4, .55], [.42, .9], [.3, 1.5], [.24, 6.6], [.4, 6.8], [.2, 7.1], [0, 7.4]], C.sol, x, 0, 1, { seg: 26 }); o.bola(.42, C.urucum, x, 7.6, 1);
    const br = new Obra(); br.tubo([[-4.6, -.1, 0], [-2.4, .24, 0], [0, 0, 0], [2.4, .24, 0], [4.6, -.1, 0]], .17, C.sol, { div: 24, seg: 8 }); br.cil(.45, .45, .5, C.urucum, 0, 0, 0, { centro: 1, r: [PI / 2, 0, 0] }); const braco = l.solto(br, x, 6.5, 1.3);
    const prato = (t, c) => { const p = new Obra(); for (const k of [-1, 0, 1]) p.tubo([[0, 0, 0], [k * .75, -1.5, k ? .2 : -.8], [k * 1.42, -3, k ? .35 : -1.4]], .035, C.tinta, { div: 3, seg: 4 }); p.torno([[0, -3.45], [.9, -3.35], [1.55, -3], [1.68, -3], [1.5, -3.2], [0, -3.3]], C.sol, 0, 0, 0, { seg: 26 }); p.caixa(2.3, 1.35, 1.2, c, 0, -3.2, 0); p.texto(t, 1.15, .12, C.cal, 0, -3.1 + .08, .6); return p; };
    const p1 = l.solto(prato('CBS', C.anil), x - 4.6, 6.4, 1.3), p2 = l.solto(prato('IBS', C.urucum), x + 4.6, 6.4, 1.3);
    for (let i = 0; i < 3; i++) { const z = 3 - i * 6; o.tubo(Array.from({ length: 9 }, (_, k) => [x - 14 + k * 3.5, 9.2 - Math.sin(k / 8 * PI) * 1.6 + (i ? .6 : 0), z - 4]), .03, C.tinta, { div: 30, seg: 4 }); for (let k = 0; k < 18; k++) { const u = (k + .5) / 18; o.forma(poli([[-.34, 0], [.34, 0], [.34, -.8], [0, -.52], [-.34, -.8]]), .03, [C.urucum, C.sol, C.anil, C.folha, C.rosa][(k + i) % 5], x - 14 + u * 28, 9.2 - Math.sin(u * PI) * 1.6 + (i ? .6 : 0), z - 4, { vento: .008 }); } }
    l.atualiza = (t, foco, v) => { const a = Math.sin(t * .7) * .11 + Math.sin((v.toque || 0) * PI * 4) * .3 * (v.toque || 0); braco.m.rotation.z = a; p1.m.position.set(x - 4.6 * Math.cos(a), 6.4 - 4.6 * Math.sin(a), 1.3); p2.m.position.set(x + 4.6 * Math.cos(a), 6.4 + 4.6 * Math.sin(a), 1.3); p1.m.rotation.z = Math.sin(t * .9) * .03; p2.m.rotation.z = Math.sin(t * .9 + 1) * .03; }; }

  /* 6: as pizzarias, de noite */
  { const l = novo(), x = X(6), o = l.fixo; casa(o, x - 8.6, -6, 8, 5, '#8a1c26', C.sol, 0, 4); casa(o, x + 8.6, -6, 8, 5, C.sol, C.folha, 1, 6);
    // letreiro aceso
    for (const k of [-1, 1]) o.cil(.14, .14, 9.4, C.tinta, x + k * 4, 0, -7, { seg: 8 }); o.forma((() => { const s = new T.Shape(); s.moveTo(-5.4, 0); s.lineTo(5.4, 0); s.quadraticCurveTo(6.2, 1.5, 5.4, 3); s.lineTo(-5.4, 3); s.quadraticCurveTo(-6.2, 1.5, -5.4, 0); return s; })(), .5, '#5a0f1a', x, 8.7, -7.2); o.texto('PIZZA', 2.5, .24, '#ffe45c', x, 9.05, -6.6, { brilho: 1 });
    for (let i = 0; i < 22; i++) { const a = i / 22, p = a * 2 * (10.8 + 3), y = p < 10.8 ? [p - 5.4, 0] : p < 13.8 ? [5.75, p - 10.8] : p < 24.6 ? [5.4 - (p - 13.8), 3] : [-5.75, 3 - (p - 24.6)]; o.bola(.17, i % 2 ? '#66e6ff' : '#ff8fb0', x + y[0], 8.7 + y[1], -6.6, { seg: 8, brilho: 1 }); }
    const PZ = new Obra(), rp = 4.1; PZ.torno([[0, -.18], [rp - .3, -.2], [rp + .1, 0], [rp + .06, .3], [rp - .22, .42], [rp - .5, .26], [rp - .56, .14], [0, .14]], '#e39a45', 0, 0, 0, { seg: 48, brilho: .75 }); PZ.cil(rp - .52, rp - .52, .1, '#ffd34a', 0, .13, 0, { seg: 44, brilho: .8 }); const pm = new T.Shape(); for (let i = 0; i <= 60; i++) { const a = i / 60 * PI * 2, r = (rp - .75) * (1 + .035 * Math.sin(a * 9) + .03 * Math.sin(a * 5 + 1)); pm[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } PZ.forma(pm, .05, '#ffb02e', 0, .28, 0, { r: [-PI / 2, 0, 0], brilho: .8 });
    for (let i = 0; i < 4; i++) PZ.caixa(rp * 2 - .8, .03, .05, '#b8651f', 0, .32, 0, { r: [0, i * PI / 4, 0], brilho: .7 });
    const mesa = l.solto(PZ, x, 4.2, 1.2, { rx: .98 }); l.cob = []; const Rr = sorte(21);
    const ing = { cal() { const g = new Obra(); g.cil(.52, .52, .1, '#d62f1f', 0, 0, 0, { seg: 18, brilho: .8 }); for (let i = 0; i < 4; i++) g.cil(.07, .07, .03, '#ffb39a', Math.cos(i * 1.8) * .26, .1, Math.sin(i * 1.8) * .26, { seg: 6, brilho: .8 }); return g; }, aze() { const g = new Obra(); g.torno([[.1, 0], [.24, .02], [.27, .12], [.2, .22], [.1, .2]], '#5f8f2c', 0, 0, 0, { seg: 12, brilho: .8 }); return g; }, man() { const g = new Obra(); const s = new T.SphereGeometry(.42, 10, 6); s.scale(.5, .12, 1); g.add(s, '#2fae55', 0, .06, 0, { brilho: .8 }); g.caixa(.03, .05, .72, '#0f5a2a', 0, .08, 0); return g; }, ceb() { const g = new Obra(); g.torno([[.28, 0], [.36, 0], [.36, .1], [.28, .1]], '#e9a6d8', 0, 0, 0, { seg: 18, brilho: .8 }); return g; } };
    const lugar = [['cal', .0, 0], ['cal', 2.1, .5], ['cal', 2.2, 1.75], ['cal', 2.2, 3.1], ['cal', 2.15, 4.4], ['cal', 2.3, 5.6], ['aze', 1.15, .3], ['aze', 1.2, 2.4], ['aze', 1.1, 4.0], ['aze', 2.9, 1.15], ['aze', 2.85, 3.75], ['man', 1.05, 1.3], ['man', 1.3, 3.2], ['man', 1.2, 5.2], ['man', 2.85, 2.45], ['man', 2.9, 5.0], ['ceb', 1.75, 0], ['ceb', 1.7, 2.6], ['ceb', 1.65, 4.9], ['ceb', 2.95, .1]];
    lugar.forEach((k, i) => { const s = l.solto(ing[k[0]](), 0, 0, 0, { pai: mesa }); s.lx = Math.cos(k[2]) * k[1]; s.lz = Math.sin(k[2]) * k[1]; s.i = i; s.giro = Rr() * 6; l.cob.push(s); });
    for (const k of [-1, 1]) { o.cil(.12, .16, 1.9, C.madeira, x + k * 2.4, 0, .4, { seg: 8, r: [0, 0, k * .12] }); } o.caixa(6.4, .3, 1.5, C.madeira, x, 1.35, .6);
    l.atualiza = (t, foco, v) => { mesa.m.rotation.y = 0; const c = v.toque > 0 ? 1 - v.toque : Math.min(1, (t * .11) % 1.5); l.cob.forEach(s => { const q = Math.min(1, Math.max(0, c * 2.1 - s.i * .055)), h = (1 - q) * (1 - q); s.m.position.set(s.lx, .36 + h * 9, s.lz); s.m.rotation.set(h * 5, s.giro, h * 4); s.m.visible = q > 0; }); }; }

  /* 7: o telefone de novo, de noite, e as luzes das cidades */
  { const l = novo(), x = X(7), d = {}; telefone(l.fixo, d, x, 3, 1); const corpo = l.solto(d.corpo, x, 2.05, 3.2), g = l.solto(d.gancho, x, 3.42, 3.2); const o = l.fixo;
    mandacaru(o, x + 8.4, 0, 7.4, 31); mandacaru(o, x - 8.4, -4, 5.6, 12); palma(o, x + 4.6, 6.4, 25, 1.5); palma(o, x - 4.8, 5.4, 18, 1.2); moita(o, x + 6.8, 7, 14, 1.3); moita(o, x - 6.6, 6.5, 16, 1.2); const R = sorte(77);
    for (let c = 0; c < 10; c++) { const cx = x - 46 + c * 10.4 + R() * 3, cz = -36 - R() * 16; for (let i = 0; i < 5; i++) { const hx = cx + (i - 2) * 1.7, w = 1.4 + R() * .5, h = 1.3 + R() * 1.4; o.caixa(w, h, 1.4, [C.rosa, C.turquesa, C.sol, C.cal, C.barro][R() * 5 | 0], hx, 0, cz); o.caixa(.36, .42, .1, '#4a5a9a', hx, h * .4, cz + .72, { brilho: 2 }); } }
    l.atualiza = (t, foco, v) => { const toca = (t % 2.6) < 1.15 ? 1 : 0, a = toca * ((Math.floor(t * 24) % 2) * 2 - 1); corpo.m.rotation.z = a * .035; g.m.rotation.z = a * .09; g.m.position.set(x + a * .05, 3.42 + toca * .13 * Math.abs(Math.sin(t * 38)), 3.2); }; }
  return L;
}

/* ---------- a moto ---------- */
export function moto() {
  const o = new Obra(), roda = () => { const r = new Obra(); r.add(new T.TorusGeometry(.62, .13, 8, 26), C.tinta); r.cil(.14, .14, .24, C.cinza, 0, 0, 0, { centro: 1, r: [PI / 2, 0, 0] }); for (let i = 0; i < 8; i++) r.caixa(.03, 1.1, .03, C.cinza, 0, -.55, 0, i ? { r: [0, 0, 0] } : {}); for (let i = 0; i < 6; i++) r.add(new T.BoxGeometry(.035, 1.14, .035), C.cinza, 0, 0, 0, { r: [0, 0, i * PI / 6] }); return r; };
  const v = C.urucum, k = C.tinta;
  o.tubo([[1.28, .75, 0], [1.02, 1.5, 0], [.86, 2.05, 0]], .07, C.cinza); o.tubo([[-1.2, .75, 0], [-.5, .95, 0], [.1, .85, 0]], .07, k);
  o.forma(poli([[-.1, 1.42], [.72, 1.5], [.86, 1.78], [.5, 1.98], [-.02, 1.78], [-1.35, 1.82], [-1.62, 1.98], [-1.5, 1.66], [-.6, 1.5]]), .34, v, 0, 0, -.17); o.forma(poli([[-1.3, 1.82], [-.05, 1.8], [-.1, 1.95], [-1.25, 1.97]]), .38, k, 0, 0, -.19); o.forma(poli([[-.42, .68], [.42, .68], [.5, 1.34], [-.34, 1.4]]), .4, C.cinza, 0, 0, -.2); o.forma(poli([[.76, 1.24], [1.95, 1.32], [1.9, 1.42], [.8, 1.44]]), .3, v, 0, 0, -.15); o.forma(poli([[.78, 1.85], [1.14, 1.78], [1.1, 2.2], [.86, 2.3]]), .3, v, 0, 0, -.15); o.bola(.15, '#ffe45c', 1.12, 1.98, 0, { seg: 10, brilho: 1 }); o.caixa(.08, .08, 1.1, k, .82, 2.2, 0); o.tubo([[.1, .7, .22], [-.6, .75, .24], [-1.4, 1.15, .24]], .09, C.cinza);
  // piloto
  o.tubo([[-.42, 1.98, .2], [.12, 1.9, .3], [.18, 1.35, .3], [.05, .8, .3]], .17, C.anil, { seg: 8 }); o.tubo([[-.42, 1.98, -.2], [.12, 1.9, -.3], [.18, 1.35, -.3], [.05, .8, -.3]], .17, C.anil, { seg: 8 }); o.tubo([[-.45, 1.95, 0], [-.4, 2.5, 0], [-.18, 3.02, 0]], .32, C.cal, { seg: 10 }); for (const s of [-1, 1]) o.tubo([[-.18, 2.92, s * .28], [.2, 2.5, s * .4], [.74, 2.28, s * .44]], .11, C.cal, { seg: 8 });
  o.bola(.4, C.sol, .02, 3.5, 0, { seg: 16 }); o.caixa(.2, .24, .52, k, .3, 3.36, 0); o.caixa(.42, .98, .7, C.turquesa, -.86, 2.22, 0, { r: [0, 0, -.14] }); o.caixa(.12, .5, .5, C.sol, -1.08, 2.3, 0, { r: [0, 0, -.14] });
  return { corpo: o, r1: roda(), r2: roda() };
}

/* ---------- a paisagem ---------- */
export function paisagem(FIM) {
  const partes = []; const R = sorte(2026);
  const xs = Array.from({ length: 8 }, (_, i) => X(i)); const livre = (x, z) => !xs.some(a => Math.abs(x - a) < 16.5 && z > -15) ;
  for (let s = -1; s < 9; s++) { const o = new Obra(), x0 = s * PASSO - PASSO / 2; 
    for (let i = 0; i < 26; i++) { const x = x0 + R() * PASSO, z = -14 - R() * 34; if (!livre(x, z)) continue; const k = R(); if (k < .3) mandacaru(o, x, z, 3 + R() * 4, i + s * 40 + 900); else if (k < .5) arvore(o, x, z, 3.6 + R() * 3, i + s * 31 + 500, '#4f9a4a'); else moita(o, x, z, i + s * 17 + 300, 1.4 + R(), k < .75 ? '#8d6b3f' : '#b0843f'); }
    for (let i = 0; i < 9; i++) { const x = x0 + R() * PASSO, z = 11.6 + R() * 2; if (R() < .6) moita(o, x, z, i + s * 7 + 60, .8 + R() * .4); else palma(o, x, z, i + s * 9 + 80, .8); }
    // ruas de casas entre um lugar e outro
    if (s >= 0 && s < 7) { const cx = s * PASSO + PASSO / 2, cs = [[C.rosa, C.anil], [C.turquesa, C.cal], [C.sol, C.urucum], [C.cal, C.anil], ['#8fc7f0', C.urucum], ['#f0a35c', C.turquesa]]; for (let k = -1; k <= 1; k++) { const [a, b] = cs[(s * 3 + k + 1 + (s >> 1)) % 6]; casa(o, cx + k * 5.6, -2 - (k ? 0 : .6), 5.4, 3.5 + R() * .9, a, b, (s + k + 3) % 3, s * 5 + k + 40); } }
    // cerca
    for (let i = 0; i < 17; i++) o.cil(.07, .09, 1.2 + R() * .3, C.madeira, x0 + i * 3, 0, -13.2, { seg: 5, r: [0, 0, (R() - .5) * .14] }); for (const y of [.5, .95]) o.caixa(PASSO, .03, .03, C.tinta, x0 + PASSO / 2, y, -13.2);
    // estrada
    o.caixa(PASSO, .02, 4.4, '#6d6a86', x0 + PASSO / 2, 0, 8.6, { id: .77 }); for (let i = 0; i < 10; i++) o.caixa(2.6, .02, .16, C.sol, x0 + 2.5 + i * 5, .02, 8.6); for (const k of [-1, 1]) o.caixa(PASSO, .02, .14, C.cal, x0 + PASSO / 2, .02, 8.6 + k * 2.05, { id: .55 });
    partes.push(o);
  }
  // chapada em três planos
  const longe = new Obra(), faixa = (z, base, h, cor, s) => { const r = sorte(s), pts = []; let x = -160; while (x < FIM + 200) { const topo = h * (.72 + r() * .4), w = 26 + r() * 46, v = 8 + r() * 22, sub = 5 + r() * 9; pts.push([x, base + r() * 2], [x + sub, topo * .8], [x + sub * 1.25, topo], [x + sub * 1.25 + w, topo * (.97 + r() * .05)], [x + sub * 1.6 + w, topo * .78], [x + sub * 2.6 + w, base + r() * 2]); x += sub * 2.6 + w + v; }
    const g = new T.BufferGeometry(), p = [], nn = []; const N = pts.length; for (let i = 0; i < N - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1]; const seg = Math.max(1, Math.ceil((c - a) / 6)); for (let k = 0; k < seg; k++) { const t0 = k / seg, t1 = (k + 1) / seg, xa = a + (c - a) * t0, xb = a + (c - a) * t1, ya = b + (d - b) * t0, yb = b + (d - b) * t1; p.push(xa, -1, 0, xb, -1, 0, xb, yb, 0, xa, -1, 0, xb, yb, 0, xa, ya, 0); for (let q = 0; q < 6; q++) nn.push(0, .25, .97); } }
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); longe.add(g, cor, 0, 0, z, { dir: 1.42 }); };
  faixa(-150, 5, 19, '#5b9fa6', 5); faixa(-105, 2.6, 11.5, '#2f8a80', 9); faixa(-70, 1, 6, '#1f6e5c', 13);
  // postes e fio: a altura muda para o fio passar por cima de cada lugar
  const ALT = [9.6, 14.2, 11.6, 10.4, 9.8, 12.6, 14.6, 9.6], VAO = PASSO / 2, x0 = -VAO * 1.5;
  const altP = x => { const u = Math.min(6.999, Math.max(0, x / PASSO)), i = Math.floor(u), f = u - i; return ALT[i] + (ALT[i + 1] - ALT[i]) * f * f * (3 - 2 * f); };
  const post = new Obra(), px = []; for (let x = x0; x <= FIM + 90; x += VAO) px.push(x);
  px.forEach(x => { const o = post, h = altP(x); o.cil(.13, .22, h + .3, C.cinza, x, 0, 5.4, { seg: 8 }); o.caixa(1.9, .18, .18, C.madeira, x, h - .4, 5.4, { r: [0, PI / 2, 0] }); for (const k of [-1, 1]) o.cil(.09, .07, .24, C.turquesa, x, h - .22, 5.4 + k * .75, { seg: 6 }); });
  const alturaFio = x => { const i = Math.floor((x - x0) / VAO), u = (x - x0) / VAO - i, a = altP(x0 + i * VAO), b = altP(x0 + (i + 1) * VAO); return a + (b - a) * u - Math.sin(u * PI) * 1.15; };
  for (let i = 0; i < px.length - 1; i++) for (const k of [-1, 1]) post.tubo(Array.from({ length: 9 }, (_, j) => { const x = px[i] + VAO * Math.min(.9999, j / 8); return [x, alturaFio(x), 5.4 + k * .75]; }), .035, C.tinta, { div: 12, seg: 4 });
  return { partes, longe, post, alturaFio };
}
