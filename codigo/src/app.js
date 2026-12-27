import { Mundo, N, DIA } from './mundo.js';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const raiz = document.documentElement, calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- varal: todos os projetos ---------- */
const G = 'https://github.com/siqueira-eduardo/';
const PROJ = [
  ['Naty Maison', '#f59bb4', 'naty-1', 'Catálogo de moda em 3D. Prévia, em aprovação pela loja.', [['Abrir', 'https://naty-maison-catalogo.pages.dev/']], '30% 40%'],
  ['Dra. Eduanny Caetano', '#4cc3bd', 'eduanny-1', 'Site de estética com sol que se arrasta e domínio próprio.', [['Abrir', 'https://eduannycaetano.com.br/']], '0 50%'],
  ['Wilson Pizzas', '#ffc21a', 'wilson-1', 'Monte a pizza com o dedo e mande no WhatsApp. Demonstração.', [['Abrir', 'https://wilson-pizzas-ouricuri.vercel.app/']], '80% 50%'],
  ['Nossa Pizza', '#ef4f34', 'nossa-1', 'Até três sabores na mesma pizza, com letreiro de neon. Demonstração.', [['Abrir', 'https://nossa-pizza-ouricuri.vercel.app/']], '20% 50%'],
  ['Campeonatos de Ouricuri', '#8fb8fb', 'campeonatos', 'Portal oficial com 80 equipes, súmula digital e ouvidoria.', [['Abrir', 'https://campeonatos-municipais-ouricuri.vercel.app/']], '0 0'],
  ['Treinador de xadrez', '#ff9a3c', 'xadrez', 'Aulas, cerca de 6.500 exercícios e partidas contra o computador.', [['Abrir', 'https://siqueira-eduardo.github.io/Treinador-de-xadrez-/'], ['Código', G + 'Treinador-de-xadrez-']], '50% 40%'],
  ['Simulador da Reforma', '#f59bb4', 'simulador', 'CBS e IBS com as alíquotas oficiais de 2026.', [['Abrir', 'https://simulador-reforma-tributaria-mocha.vercel.app'], ['Código', G + 'simulador-reforma-tributaria']], '50% 0'],
  ['Prancheta tática', '#7fcf8c', 'prancheta', 'Jogadas animadas e elenco do Atlético Paraíso. Funciona sem internet.', [['Abrir', 'https://siqueira-eduardo.github.io/prancheta-atletico-paraiso/'], ['Código', G + 'prancheta-atletico-paraiso']], '50% 40%'],
  ['Suporte técnico', '#ffc21a', 'v-fone', 'Modelos de chamado, roteiros de diagnóstico e laboratório de logs.', [['Código', G + 'portfolio-suporte-tecnico']]],
  ['Libras', '#4cc3bd', 'v-mao', 'Reconhece pela câmera gestos que a própria pessoa cadastra, sem salvar vídeo.', [['Código', G + 'Libras']]],
  ['Atlético Champions', '#8fb8fb', 'v-taca', 'Gestão de competições: classificação, súmulas e elencos.', [['Código', G + 'atletico-champions']]],
  ['Agenda', '#ef4f34', 'v-agenda', 'Rotina, estudos e metas, com assistente de IA.', [['Código', G + 'Agenda']]],
];
$('#corda').innerHTML = PROJ.map(([n, c, i, d, l, f], k) => `<li><div class="cordel" style="--c:${c};--g:${[-1.6, 1.1, -.7, 1.8, 1.3, -1.2, .8, -1.7][k % 8]}deg${f ? `;--foco:${f}` : ''}"><h3>${n}</h3><img src="img/${i}.webp" alt="" loading="lazy" width="640" height="480"></div><p>${d}</p><p class="ir">${l.map(([t, u]) => `<a href="${u}" aria-label="${t === 'Abrir' ? 'Abrir' : 'Código de'} ${n}">${t}</a>`).join('')}</p></li>`).join('');

/* ---------- telas ---------- */
const TELAS = { naty: ['Naty Maison', ['naty-1', 'naty-2']], eduanny: ['Dra. Eduanny Caetano', ['eduanny-1', 'eduanny-2']], campeonatos: ['Campeonatos de Ouricuri', ['campeonatos']], xadrez: ['Treinador de xadrez', ['xadrez']], reforma: ['Simulador da Reforma Tributária', ['simulador']], pizzarias: ['Wilson Pizzas e Nossa Pizza', ['wilson-1', 'wilson-2', 'nossa-1', 'nossa-2', 'nossa-3']] };
const dlg = $('#telas'), fila = $('#tl-fila');
$$('[data-telas]').forEach(b => b.onclick = () => { const [t, l] = TELAS[b.dataset.telas]; $('#tl-t').textContent = t; fila.innerHTML = l.map((i, k) => `<img src="img/${i}.webp" alt="Tela ${k + 1} de ${t}">`).join(''); dlg.showModal(); fila.scrollLeft = 0; });
$('#tl-x').onclick = () => dlg.close(); dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
fila.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); fila.scrollBy({ left: d * fila.clientWidth * .7, behavior: calmo ? 'auto' : 'smooth' }); } };

/* ---------- a estrada ---------- */
const paradas = $$('[data-p]'), flam = $$('.flamulas a'), varal = $('#varal'), quem = $('#quem'); let marcos = [], topoV = 0, fimQ = 0;
const medir = () => { const h = innerHeight; marcos = paradas.map(e => { const t = e.offsetTop, a = e.offsetHeight; return e.id === 'inicio' ? 0 : e.id === 'ligar' ? t + Math.max(0, a - h) * .35 : t + (a - h) * .55; }); topoV = varal.offsetTop; fimQ = quem.offsetTop + quem.offsetHeight;
  // no celular a câmera se encaixa no espaço que a ficha deixa livre
  if (mundo) mundo.areas = mundo.retrato ? paradas.map(e => { const f = $('.folheto,.folha', e), t = $('h1,.abre h2', e), H = mundo.h, vh = innerHeight, alto = t ? t.offsetTop + t.offsetHeight * (e.id === 'inicio' ? .93 : 1.02) : 58, baixo = vh - f.offsetHeight - (t ? (e.id === 'ligar' ? 56 : 24) : 26); return [.5, 1 - (alto + baixo) / 2 / H, .96, Math.max(.2, (baixo - alto) / H)]; }) : null; };
const progresso = y => { if (y <= marcos[0]) return 0; for (let i = 0; i < N - 1; i++) if (y < marcos[i + 1]) { let f = (y - marcos[i]) / (marcos[i + 1] - marcos[i]); if (i === N - 2) f = Math.min(1, f); return i + f; } return N - 1; };
let mundo = null, atual = -1; 
const marcar = p => { const k = Math.round(p); const y = scrollY, h = innerHeight; const papel = y + 40 > topoV && y + 40 < fimQ; raiz.classList.toggle('papel', papel); raiz.classList.toggle('verde', papel && y + 40 > quem.offsetTop); raiz.classList.toggle('noite', p > 5.55); if (k !== atual) { atual = k; raiz.style.setProperty('--ceu', DIA[k].ceu); flam.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); } return y > topoV && y + h < fimQ; };
const irPara = i => scrollTo({ top: marcos[i], behavior: calmo ? 'auto' : 'smooth' });
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const i = paradas.findIndex(s => '#' + s.id === a.getAttribute('href')); if (i < 0) return; e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); irPara(i); });
raiz.classList.add('tocando'); medir(); addEventListener('load', medir);
$('#atender').onclick = () => { if (mundo) { mundo.atendeu = 1; mundo.lugares[0].v.toca = false; } raiz.classList.remove('tocando'); navigator.vibrate?.(30); setTimeout(() => irPara(1), calmo || !mundo ? 0 : 650); };

function ligar() {
  const tela = $('#mundo'); let gl; try { gl = document.createElement('canvas').getContext('webgl2'); } catch { } if (!gl) throw 0; gl.getExtension('WEBGL_lose_context')?.loseContext();
  mundo = new Mundo(tela); mundo.tamanho($('.cena').clientWidth, $('.cena').clientHeight); medir(); document.fonts?.ready.then(medir); mundo.p = mundo.alvo = progresso(scrollY); if (mundo.p > .1) mundo.atendeu = 1;
  let ant = performance.now(), lentos = 0, quadros = 0, par = 0, dpr = mundo.dpr, vivo = false, forca = 3;
  const caixa = $('.cena'); new ResizeObserver(() => { const w = caixa.clientWidth, h = caixa.clientHeight; if (w !== mundo.w || h !== mundo.h) mundo.tamanho(w, h, dpr); medir(); forca = 3; }).observe(caixa); addEventListener('resize', medir);
  if (matchMedia('(hover:hover)').matches && !calmo) addEventListener('pointermove', e => { mundo.ax = e.clientX / innerWidth - .5; mundo.ay = e.clientY / innerHeight - .5; }, { passive: true });
  $$('[data-toca]').forEach(b => b.onclick = () => { const i = +b.dataset.toca; mundo.tocar(i); forca = 3; });
  $$('.parada').forEach(s => s.addEventListener('click', e => { if (e.target !== s) return; if (s.id === 'inicio') { if (raiz.classList.contains('tocando')) $('#atender').click(); } else mundo.tocar(+s.dataset.p); }));
  const quadro = agora => {
    requestAnimationFrame(quadro); const dt = Math.min(.05, (agora - ant) / 1000); const p = progresso(scrollY); mundo.alvo = calmo ? Math.round(p) : p; if (p > .12) { mundo.atendeu = 1; if (raiz.classList.contains('tocando')) raiz.classList.remove('tocando'); }
    mundo.lugares[0].v.toca = raiz.classList.contains('tocando'); const coberto = marcar(p); if (coberto || document.hidden) { ant = agora; if (coberto) mundo.p = mundo.alvo; return; }
    const parado = Math.abs(mundo.alvo - mundo.p) < .0006 && !mundo.lugares.some(l => l.v.toque > 0); if (calmo && parado && --forca < 0) return; 
    if (parado && (par ^= 1) && forca < 0) return; // em repouso, meia cadência
    forca--; ant = agora; mundo.mx = (mundo.mx || 0) + ((mundo.ax || 0) - (mundo.mx || 0)) * .06; mundo.my = (mundo.my || 0) + ((mundo.ay || 0) - (mundo.my || 0)) * .06;
    if (calmo) mundo.p = mundo.alvo; mundo.passo(calmo ? .0001 : dt); mundo.imprimir(); if (!vivo) { vivo = true; $('.cena').classList.add('viva'); }
    // aparelho lento: diminui a resolução, nunca o desenho
    if (!parado) { quadros++; if (dt > .026) lentos++; if (quadros > 40) { if (lentos > 22 && dpr > .8) { dpr = Math.max(.8, dpr * .82); mundo.tamanho(mundo.w, mundo.h, dpr); medir(); } quadros = lentos = 0; } }
  }; requestAnimationFrame(quadro); window.mundo = mundo;
}
const semCena = () => { raiz.classList.add('sem3d'); $$('[data-toca]').forEach(b => b.hidden = true); medir(); marcar(progresso(scrollY)); addEventListener('scroll', () => marcar(progresso(scrollY)), { passive: true }); addEventListener('resize', medir); };
requestAnimationFrame(() => setTimeout(() => { try { ligar(); } catch (e) { semCena(); } }, 30));
