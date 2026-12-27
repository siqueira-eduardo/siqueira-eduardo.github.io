import * as T from 'three';
import { U, materiais, prensa } from './tinta.js';
import { construir, paisagem, moto, X, PASSO } from './lugares.js';

const cor = h => new T.Color(h);
/* Um papel de cordel para cada parada: céu, talhos do céu, chão, distância, sol. sx/sy = posição do sol na tela */
export const DIA = [
  { ceu:'#ffc21a', raio:'#ffdf70', chao:'#e9793c', longe:'#ffcf4a', sol:'#e5341f', r:.235, s:[.70,.50], sc:[.84,.67], luz:[-.55,.42,.62], noite:0, lua:0 },
  { ceu:'#f7a3b7', raio:'#fcc9d3', chao:'#e8604f', longe:'#fbbccb', sol:'#ffc21a', r:.10, s:[.30,.80], sc:[.22,.90], luz:[-.42,.72,.6], noite:0, lua:0 },
  { ceu:'#4cc3bd', raio:'#86dbd3', chao:'#f3c58d', longe:'#8fdcd4', sol:'#ffd23f', r:.15, s:[.70,.80], sc:[.62,.95], luz:[-.45,.66,.5], ls:[.05,.62,-.62], noite:0, lua:0 },
  { ceu:'#4a8df5', raio:'#7fb0fb', chao:'#c98f4a', longe:'#93bdfa', sol:'#ffd23f', r:.09, s:[.36,.86], sc:[.60,.98], luz:[.28,.8,.52], noite:0, lua:0 },
  { ceu:'#ff9a3c', raio:'#ffbd72', chao:'#b9553f', longe:'#ffb86b', sol:'#fff0b8', r:.13, s:[.80,.93], sc:[.72,.97], luz:[.62,.5,.5], noite:0, lua:0 },
  { ceu:'#ef4f34', raio:'#fb7f55', chao:'#7d2f4f', longe:'#f98a5c', sol:'#ffc21a', r:.27, s:[.20,.60], sc:[.3,.80], luz:[.66,.34,.5], noite:.12, lua:0 },
  { ceu:'#232a86', raio:'#3540a8', chao:'#6a4a8e', longe:'#3d49b5', sol:'#fff0c4', r:.07, s:[.93,.82], sc:[.84,.92], luz:[.3,.7,.62], noite:.85, lua:1 },
  { ceu:'#171a55', raio:'#2a2f80', chao:'#4d4a8c', longe:'#2c3388', sol:'#fff0c4', r:.15, s:[.76,.70], sc:[.7,.78], luz:[-.3,.62,.7], noite:1, lua:1 },
];
/* enquadramento: alvo, largura e altura que têm de caber, giro e altura da câmera */
const CAM = [
  { a:[.2,4.7,2], w:12.5, h:10.6, az:-.16, el:.0 },
  { a:[0,6.3,-1], w:18, h:13.6, az:.26, el:.07 },
  { a:[0,4.6,0], w:15.5, h:10.6, az:-.24, el:.16 },
  { a:[1.2,3.9,-3], w:27, h:12.5, az:.2, el:.2 },
  { a:[0,3.1,-2], w:16.5, h:9.6, az:-.36, el:.2 },
  { a:[0,4.6,0], w:19, h:10.8, az:.2, el:.06 },
  { a:[0,6,-1], w:18, h:13, az:-.14, el:.07 },
  { a:[1.7,3.9,2], w:17.5, h:10.4, az:.14, el:.04 },
];
/* no celular o telefone fica mais perto */
const CAMC = CAM.map((c, i) => i === 0 || i === 7 ? { a:[.1,3,2], w:7.4, h:6.6, az:c.az, el:c.el } : c);
export const N = CAM.length;
const mix = (a, b, t) => a + (b - a) * t, suave = t => t * t * (3 - 2 * t), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export class Mundo {
  constructor(canvas, op = {}) {
    this.op = op; const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.guarda });
    r.outputColorSpace = T.LinearSRGBColorSpace; r.autoClear = false; r.setClearColor(0, 0);
    this.cena = new T.Scene(); this.cam = new T.PerspectiveCamera(26, 1, 1, 420); this.prensa = prensa(); this.camP = new T.Camera();
    const M = this.M = materiais(); this.mol = [];
    const terra = new T.Mesh(new T.PlaneGeometry(1400, 420), M.terra); terra.rotation.x = -Math.PI / 2; terra.position.set(X(N - 1) / 2, 0, -90); terra.frustumCulled = false; this.cena.add(terra);
    const FIM = X(N - 1), P = paisagem(FIM); this.alturaFio = P.alturaFio;
    const pôr = (o, sombra = true, pai = this.cena) => { const m = o.malha(M.cor); pai.add(m); if (sombra) { const s = new T.Mesh(m.geometry, M.sombra); s.renderOrder = 5; s.frustumCulled = true; m.add(s); m.sombra = s; } return m; };
    P.partes.forEach(o => pôr(o)); pôr(P.longe, false).frustumCulled = false; const po = pôr(P.post); po.frustumCulled = false; po.sombra.frustumCulled = false;
    this.lugares = construir(); this.lugares.forEach((l, i) => {
      l.g = new T.Group(); this.cena.add(l.g); pôr(l.fixo, true, l.g); l.v = { toque: 0, atende: 0, toca: true };
      l.soltos.forEach(s => { const g = new T.Group(); s.m = g; g.position.set(s.x, s.y, s.z); if (s.ry) g.rotation.y = s.ry; const dentro = new T.Group(); if (s.rx) dentro.rotation.x = s.rx; g.add(dentro); s.dentro = dentro; if (s.e) g.scale.setScalar(s.e); (s.pai ? s.pai.dentro : l.g).add(g); pôr(s.o, true, dentro); s.o = null; }); l.fixo = null;
    });
    const mo = moto(), G = this.moto = new T.Group(); this.motoC = pôr(mo.corpo, true, G); this.r1 = pôr(mo.r1, true, G); this.r2 = pôr(mo.r2, true, G); this.r1.position.set(1.28, .75, 0); this.r2.position.set(-1.2, .75, 0); G.scale.setScalar(1.12); this.cena.add(G); this.lado = 1;
    // o chamado: a faísca que corre no fio
    const est = new T.Shape(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, q = i % 2 ? .42 : (i % 4 ? .8 : 1.15); est[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
    const eg = new T.ExtrudeGeometry(est, { depth: .12, bevelEnabled: false }).toNonIndexed(); const n = eg.attributes.position.count, c1 = cor('#ffe45c'), cs = [], ds = []; for (let i = 0; i < n; i++) { cs.push(c1.r, c1.g, c1.b); ds.push(.93, 1, 0, 0); }
    eg.setAttribute('cor', new T.Float32BufferAttribute(cs, 3)); eg.setAttribute('dado', new T.Float32BufferAttribute(ds, 4)); this.fa = new T.Mesh(eg, M.cor); this.cena.add(this.fa); this.fag = [0, 1].map(() => { const m = new T.Mesh(eg, M.cor); m.scale.setScalar(.42); this.cena.add(m); return m; });
    // pássaros
    const ag = new T.BufferGeometry(); ag.setAttribute('position', new T.Float32BufferAttribute([0, 0, .16, 0, 0, -.3, 1, .1, -.1, 0, 0, -.3, 0, 0, .16, -1, .1, -.1], 3)); ag.setAttribute('normal', new T.Float32BufferAttribute(Array(6).fill([0, 1, 0]).flat(), 3)); ag.setAttribute('cor', new T.Float32BufferAttribute(Array(6).fill([.09, .08, .17]).flat(), 3)); ag.setAttribute('dado', new T.Float32BufferAttribute(Array(6).fill([.31, 0, 0, 0]).flat(), 4));
    this.aves = Array.from({ length: 9 }, (_, i) => { const m = new T.Mesh(ag.clone(), M.cor); m.frustumCulled = false; m.i = i; this.cena.add(m); return m; });
    this.p = 0; this.alvo = 0; this.t = 0; this.tamanho();
  }
  tamanho(w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 1.75)) {
    this.w = w; this.h = h; this.dpr = dpr; this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); const W = Math.round(w * dpr), H = Math.round(h * dpr);
    this.rt?.dispose(); this.rt = new T.WebGLRenderTarget(W, H, { count: 2, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: true, generateMipmaps: false });
    U.uCor.value = this.rt.textures[0]; U.uDado.value = this.rt.textures[1]; U.uRes.value.set(W, H); U.uDpr.value = dpr * clamp(Math.min(w, h * 1.6) / 1100, .62, 1.6); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.retrato = matchMedia('(max-width:64rem) and (orientation:portrait)').matches;
  }
  /* área da tela reservada para a cena (o resto é do texto): [cx, cy, largura, altura], de 0 a 1 */
  area(i) { if (this.op.area) return this.op.area; if (this.areas?.[i]) return this.areas[i]; if (this.retrato) return i === 0 ? [.5, .37, .94, .46] : i === N - 1 ? [.5, .36, .94, .48] : [.5, .66, .96, .5]; return i === 0 ? [.735, .43, .46, .84] : i === N - 1 ? [.7, .5, .5, .84] : i % 2 ? [.33, .5, .6, .84] : [.67, .5, .6, .84]; }
  camera(p) {
    const i = Math.min(N - 2, Math.floor(p)), f = suave(suave(clamp(p - i))), K = this.retrato ? CAMC : CAM, A = K[i], B = K[i + 1], a = this.area(i), b = this.area(i + 1), cam = this.cam, tg = Math.tan(cam.fov * Math.PI / 360);
    const dist = (c, q) => Math.max(c.h / 2 / tg / q[3], c.w / 2 / tg / cam.aspect / q[2]); const al = f => [0, 1, 2].map(k => mix(A.a[k] + (k ? 0 : X(i)), B.a[k] + (k ? 0 : X(i + 1)), f));
    const alvo = al(f), arco = Math.sin(f * Math.PI), d = mix(dist(A, a), dist(B, b), f) * (1 + arco * .16), az = mix(A.az, B.az, f) + (this.mx || 0) * .05, el = mix(A.el, B.el, f) + arco * .03 + (this.my || 0) * .025;
    cam.position.set(alvo[0] + Math.sin(az) * Math.cos(el) * d, Math.max(.9, alvo[1] + Math.sin(el) * d), alvo[2] + Math.cos(az) * Math.cos(el) * d); cam.lookAt(...alvo); cam.updateProjectionMatrix();
    const cx = mix(a[0], b[0], f) * 2 - 1, cy = mix(a[1], b[1], f) * 2 - 1; cam.projectionMatrix.elements[8] = -cx; cam.projectionMatrix.elements[9] = -cy; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); U.uNeb.value.set(cam.position.z + 26, cam.position.z + 170); U.uCamZ.value = cam.position.z; this.xAlvo = alvo[0];
  }
  luz(p) {
    const i = Math.min(N - 2, Math.floor(p)), f = suave(clamp((p - i - .2) / .6)), A = DIA[i], B = DIA[i + 1], L = (u, k) => u.value.copy(cor(A[k])).lerp(cor(B[k]), f);
    L(U.uCeu, 'ceu'); L(U.uRaio, 'raio'); L(U.uChao, 'chao'); L(U.uLonge, 'longe'); const lua = f < .5 ? A.lua : B.lua; U.uLua.value = lua; U.uNoite.value = mix(A.noite, B.noite, f);
    U.uLuz.value.set(...[0, 1, 2].map(k => mix(A.luz[k], B.luz[k], f))).normalize(); U.uLuzS.value.set(...[0, 1, 2].map(k => mix((A.ls || A.luz)[k], (B.ls || B.luz)[k], f))).normalize();
    const an = this.lugares ? Math.sin(this.lugares[2].v.toque * Math.PI * 2) * .9 * clamp(1.4 - Math.abs(p - 2) * 1.4) : 0; U.uLuzS.value.x -= an * .8; U.uLuzS.value.normalize();
    const s = this.op.sol || (this.retrato ? 'sc' : 's'); 
    if (A.lua !== B.lua) { const g = clamp((p - i - .1) / .8); if (g < .5) { U.uSol.value.copy(cor(A.sol)); U.uSolPos.value.set(A[s][0], A[s][1] - g * 1.5); U.uSolR.value = A.r; U.uLua.value = 0; } else { U.uSol.value.copy(cor(B.sol)); U.uSolPos.value.set(B[s][0], B[s][1] + (1 - g) * 1.1); U.uSolR.value = B.r; U.uLua.value = 1; } }
    else { L(U.uSol, 'sol'); U.uSolPos.value.set(mix(A[s][0], B[s][0], f) - an * .2, mix(A[s][1], B[s][1], f) + Math.sin(f * Math.PI) * .05); U.uSolR.value = mix(A.r, B.r, f); }
  }
  tocar(i) { const l = this.lugares[i]; if (l) l.v.toque = 1; }
  passo(dt) {
    this.t += dt; const t = this.t; const antes = this.p; this.p += (this.alvo - this.p) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(this.alvo - this.p) < .0002) this.p = this.alvo; const p = clamp(this.p, 0, N - 1), vel = (this.p - antes) / Math.max(dt, .001);
    U.uT.value = t; U.uPasso.value = t * 7; this.camera(p); this.luz(p);
    const i = Math.floor(p), ff = p - i, adi = i + suave(clamp(ff * 1.35)); // o chamado chega antes da câmera
    const largura = this.retrato ? 17 : 30; let px = X(adi) + largura * (.55 + .45 * Math.min(1, p * 3 + (this.atendeu || 0))) * (p < .02 && !this.atendeu ? .42 : 1); this.px = this.px === undefined ? px : this.px + (px - this.px) * (1 - Math.exp(-dt * 4)); U.uPulso.value = this.px;
    this.fa.position.set(this.px, this.alturaFio(this.px), 6.15); this.fa.rotation.z = Math.floor(t * 9) * .5; this.fa.scale.setScalar(.95 + .16 * Math.sin(Math.floor(t * 9) * 2.1)); this.fag.forEach((m, k) => { const xx = this.px - 8 * (k + 1) - ((t * 5) % 8) + 8; m.position.set(xx, this.alturaFio(xx), 6.15); m.rotation.z = -t * 3; });
    const OF = this.retrato ? [-9, -5.4, -3.6, -6, 4.4, -5, -4.6, 5.6] : [-10, -10.5, -5, -9.5, 9.6, -11, -7.6, 6.6], mx = X(p) + mix(OF[Math.min(i, N - 1)], OF[Math.min(i + 1, N - 1)], suave(ff)) - (1 - clamp(p * 2.2)) * 24; const dir = vel < -.012 ? -1 : vel > .012 ? 1 : this.dir || 1; this.dir = dir; this.lado += (dir - this.lado) * (1 - Math.exp(-dt * 9)); this.moto.position.set(mx, .02 + Math.abs(Math.sin(mx * 2.1)) * .04 * Math.min(1, Math.abs(vel) * 9), 8.9); this.moto.scale.x = 1.12 * (Math.abs(this.lado) < .1 ? .1 : this.lado); this.moto.rotation.z = clamp(vel * .12, -.08, .1); this.r1.rotation.z = this.r2.rotation.z = -mx / .75;
    this.aves.forEach(m => { const k = m.i, u = (t * .021 + k * .021 + (k > 4 ? .5 : 0)) % 1, bx = this.xAlvo - 46 + u * 92; m.position.set(bx, 14 + Math.sin(k * 2.2) * 1.4 + Math.sin(t + k) * .3 + (k % 5) * .35, -16 - (k % 3) * 2); m.rotation.y = Math.PI / 2; const a = Math.sin(Math.floor(t * 12) / 12 * 9 + k) * .55, P = m.geometry.attributes.position; P.setY(2, a); P.setY(5, a); P.needsUpdate = true; m.scale.setScalar(1.15); });
    this.lugares.forEach((l, k) => { const perto = Math.abs(p - k); l.g.visible = perto < 1.6; if (!l.g.visible) return; l.v.toque = Math.max(0, l.v.toque - dt / 2.4); l.atualiza(t, clamp(1.3 - perto * 1.6), l.v); });
  }
  imprimir() { const r = this.r; r.setRenderTarget(this.rt); r.clear(); r.render(this.cena, this.cam); r.setRenderTarget(null); r.render(this.prensa, this.camP); }
}
