import * as T from 'three';
import letras from './letras.json';

T.ColorManagement.enabled = false;
export const C = { tinta:'#17142b', sol:'#ffc21a', urucum:'#e5341f', rosa:'#f59bb4', anil:'#2e5be8', turquesa:'#19a7a0', folha:'#2f8f4e', cal:'#fffbf2', barro:'#d9622b', madeira:'#a8623a', cinza:'#c9c3cf' };

let n = 0;
const novoId = () => { n++; return .02 + .96 * ((n * .61803398875) % 1); };
export const sorte = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3(), NM = new T.Matrix3();
const cc = new T.Color();

/* Junta muitas peças numa malha só. Cada peça tem cor, um número próprio (vira contorno) e brilho. */
export class Obra {
  constructor() { this.p = []; this.nm = []; this.c = []; this.d = []; this.pilha = [new T.Matrix4()]; }
  com(x, y, z, ry, f, esc = 1) {
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(0, ry || 0, 0)), new T.Vector3(esc, esc, esc));
    this.pilha.push(this.pilha.at(-1).clone().multiply(m)); f(this); this.pilha.pop();
  }
  add(g, cor, x = 0, y = 0, z = 0, o = {}) {
    if (g.index) g = g.toNonIndexed();
    const e = o.e ?? 1, es = Array.isArray(e) ? e : [e, e, e], r = o.r || [0, 0, 0];
    M.compose(V.set(x, y, z), Q.setFromEuler(E.set(r[0], r[1], r[2])), S.set(...es)).premultiply(this.pilha.at(-1));
    NM.getNormalMatrix(M);
    const P = g.attributes.position, N = g.attributes.normal, id = o.id ?? novoId(), b = o.brilho || 0, v = o.vento || 0, dir = o.dir || 0;
    cc.set(cor);
    for (let i = 0; i < P.count; i++) {
      V.fromBufferAttribute(P, i); const y0 = V.y; V.applyMatrix4(M); this.p.push(V.x, V.y, V.z);
      V.fromBufferAttribute(N, i).applyMatrix3(NM).normalize(); this.nm.push(V.x, V.y, V.z);
      this.c.push(cc.r, cc.g, cc.b); this.d.push(id, b, v ? v * Math.max(0, V.y ? this.p.at(-2) : 0) : 0, dir);
    }
    return id;
  }
  caixa(w, h, d, cor, x, y, z, o) { return this.add(new T.BoxGeometry(w, h, d), cor, x, y + h / 2, z, o); }
  cil(r1, r2, h, cor, x, y, z, o = {}) { return this.add(new T.CylinderGeometry(r1, r2, h, o.seg || 16), cor, x, y + (o.centro ? 0 : h / 2), z, o); }
  bola(r, cor, x, y, z, o = {}) { return this.add(new T.SphereGeometry(r, o.seg || 16, (o.seg || 16) * .7 | 0), cor, x, y, z, o); }
  torno(pts, cor, x, y, z, o = {}) { return this.add(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), o.seg || 24), cor, x, y, z, o); }
  forma(s, prof, cor, x, y, z, o = {}) { return this.add(new T.ExtrudeGeometry(s, { depth: prof, bevelEnabled: false, curveSegments: o.seg || 8 }), cor, x, y, z, o); }
  tubo(pts, r, cor, o = {}) { return this.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), o.div || 12, r, o.seg || 6, !!o.fecha), cor, 0, 0, 0, o); }
  texto(t, alt, prof, cor, x, y, z, o = {}) {
    let w = 0; for (const c of t) w += (letras[c]?.w || .3); w *= alt;
    let cx = -w / 2; const id = o.id ?? novoId();
    for (const c of t) {
      const L = letras[c]; if (!L) { cx += .3 * alt; continue; }
      const ss = L.f.map(a => new T.Shape(a.map(p => new T.Vector2(p[0] * alt, p[1] * alt))));
      L.b.forEach(b => { const h = new T.Path(b.map(p => new T.Vector2(p[0] * alt, p[1] * alt))); const [bx, by] = [b[0][0] * alt, b[0][1] * alt]; (ss.find(s => dentro(s.getPoints(), bx, by)) || ss[0]).holes.push(h); });
      ss.forEach(s => this.add(new T.ExtrudeGeometry(s, { depth: prof, bevelEnabled: false }), cor, x + cx, y, z, { ...o, id })); cx += L.w * alt;
    }
    return w;
  }
  malha(mat) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.nm, 3));
    g.setAttribute('cor', new T.Float32BufferAttribute(this.c, 3)); g.setAttribute('dado', new T.Float32BufferAttribute(this.d, 4));
    g.computeBoundingSphere(); this.p = this.nm = this.c = this.d = null;
    return new T.Mesh(g, mat);
  }
}
function dentro(ps, x, y) { let r = false; for (let i = 0, j = ps.length - 1; i < ps.length; j = i++) { const a = ps[i], b = ps[j]; if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) r = !r; } return r; }
export const poli = pts => new T.Shape(pts.map(p => new T.Vector2(p[0], p[1])));
export const disco = (r, x = 0, y = 0) => { const s = new T.Shape(); s.absarc(x, y, r, 0, Math.PI * 2); return s; };
