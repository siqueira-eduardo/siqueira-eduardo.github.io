import { Mundo } from './mundo.js';
const m = new Mundo(document.querySelector('canvas'), { guarda: true });
window.m = m; window.foto = (p, t = 3, atendeu = 0) => { m.alvo = m.p = p; m.px = undefined; m.atendeu = atendeu; m.t = t; m.passo(0.0001); m.r.info.autoReset = false; m.r.info.reset(); m.imprimir(); return [m.r.info.render.calls, m.r.info.render.triangles]; };
window.pronto = 1;
