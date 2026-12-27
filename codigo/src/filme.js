import { U } from './tinta.js'; import { Mundo, DIA } from './mundo.js';
const c = document.querySelector('canvas'); let m, o, x;
window.prepara = async (w, h, area, dprT) => { await document.fonts.load('40px Gasoek'); await document.fonts.load('600 20px Hepta'); m = new Mundo(c, { guarda: true, area, sol: 's' }); m.tamanho(w, h, dprT || 1); m.atendeu = 1; m.retrato = false; o = document.createElement('canvas'); o.width = w * (dprT || 1); o.height = h * (dprT || 1); x = o.getContext('2d'); x.scale(dprT || 1, dprT || 1); window.m = m; };
window.quadro = (p, t, op = {}) => {
  m.alvo = m.p = p; if (!op.px) m.px = undefined; m.lugares[0].v.toca = op.toca ?? p < .3; m.t = t; m.lado = m.dir = 1; m.passo(.0001); if (op.passo !== undefined) m.r && 0; m.imprimir(); x.drawImage(c, 0, 0, m.w, m.h);
  if (op.nome) { const k = Math.round(p), n = p > 5.5, ceu = '#' + U.uCeu.value.getHexString(); x.lineJoin = 'round'; x.textBaseline = 'alphabetic'; const T = (s, f, X, Y, e) => { x.font = f; x.strokeStyle = ceu; x.lineWidth = e; x.strokeText(s, X, Y); x.fillStyle = n ? '#fffbf2' : '#17142b'; x.fillText(s, X, Y); }; const q = m.h; T('Eduardo', `${q * .19}px Gasoek`, q * .07, q * .225, q * .028); T('Siqueira', `${q * .19}px Gasoek`, q * .07, q * .395, q * .028); T('Sites, sistemas e suporte de TI', `700 ${q * .052}px Hepta`, q * .075, q * .49, q * .02); }
  return o.toDataURL(op.tipo || 'image/png', .95);
};
window.capa = (p, t, linhas, k) => { quadro(p, t, { toca: 0 }); const ceu = DIA[Math.round(p)].ceu; x.lineJoin = 'round'; linhas.forEach(([s, f, X, Y, e]) => { x.font = f; x.strokeStyle = ceu; x.lineWidth = e; x.strokeText(s, X, Y); x.fillStyle = k; x.fillText(s, X, Y); }); return o.toDataURL(); };
window.pronto = 1;
