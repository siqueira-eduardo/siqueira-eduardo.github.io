/* Portfólio de Eduardo Siqueira. Sem biblioteca: nome elástico, telefone em 3D com as gravações e recado pronto. */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const ZAP = 'https://wa.me/5587991807592?text=', calma = matchMedia('(prefers-reduced-motion: reduce)').matches, largo = matchMedia('(min-width:900px)');
const zap = (t) => ZAP + encodeURIComponent('Oi, Eduardo! ' + t);
const RAMOS = {
  pizzaria: { cor: '#ffd21c', tenho: 'uma pizzaria', url: 'https://wilson-pizzas-ouricuri.vercel.app/', dentro: true, diz: 'Wilson Pizzas: o cliente monta a pizza e vê o total na hora.', alt: 'Gravação do site da Wilson Pizzas: a massa recebe queijo, calabresa, pimentão, cebola e manjericão' },
  loja: { cor: '#f0b0b7', tenho: 'uma loja', url: 'https://naty-maison-catalogo.pages.dev/', dentro: true, diz: 'Naty Maison: cada cor é um cômodo, com o vestido no corpo.', alt: 'Gravação do catálogo da Naty Maison: a porta do cômodo verde se abre e mostra o vestido longo' },
  clinica: { cor: '#74c0aa', tenho: 'uma clínica', url: 'https://eduannycaetano.com.br/', dentro: false, diz: 'Dra. Eduanny Caetano: arrastar o sol explica o cuidado com a pele.', alt: 'Gravação do site da Dra. Eduanny Caetano: o sol anda na régua e a luz da parede muda de hora' },
  campeonato: { cor: '#0b1f6b', tenho: 'um campeonato', url: 'https://campeonatos-municipais-ouricuri.vercel.app/', dentro: false, diz: 'Campeonatos de Ouricuri: placar, tabela e artilharia da rodada.', alt: 'Gravação do portal dos campeonatos: o último placar e a lista de resultados' },
};
$$('[data-zap]').forEach((a) => { a.href = zap(a.dataset.zap); });

/* ---------- Nome elástico: as letras trocam de largura e a linha continua cheia ---------- */
const nome = $('.nome'), linhas = $$('.linha').map((el) => {
  const letras = [...el.textContent].map((c) => { const s = document.createElement('span'); s.textContent = c; return s; });
  el.replaceChildren(...letras);
  return { el, letras, avanco: [], alvo: letras.map(() => 100), larg: letras.map(() => 100), vel: letras.map(() => 0) };
});
const PASSOS = [50, 75, 100, 125, 150];
let corpo = 100, coluna = 0, dedo = null, roda = 0;
const largura = (av, w) => { const k = Math.min(3, Math.max(0, Math.floor((w - 50) / 25))), t = (w - PASSOS[k]) / 25; return av[k] + (av[k + 1] - av[k]) * t; };
function mede() {
  nome.style.fontSize = '100px';
  linhas.forEach((l) => { l.avanco = l.letras.map(() => []); });
  PASSOS.forEach((p) => { linhas.forEach((l) => l.letras.forEach((s) => { s.style.fontStretch = p + '%'; })); linhas.forEach((l) => l.letras.forEach((s, i) => { l.avanco[i].push(s.getBoundingClientRect().width / 100); })); });
  arruma();
}
function arruma() {
  coluna = nome.clientWidth;
  const soma = (l, w) => l.avanco.reduce((a, av) => a + largura(av, w), 0);
  const cabe = Math.min(...linhas.map((l) => coluna / soma(l, largo.matches ? 79 : 80)));
  corpo = Math.min(cabe, largo.matches ? innerHeight * 0.262 : 190);
  corpo = Math.max(corpo, Math.max(...linhas.map((l) => coluna / soma(l, 146))));
  nome.style.fontSize = corpo + 'px';
  linhas.forEach((l) => { l.larg = [...l.alvo]; }); pinta();
}
/* desloca todas por igual até a linha medir a coluna */
function encaixa(l) {
  const quer = coluna / corpo; let a = -150, b = 150;
  for (let i = 0; i < 22; i++) { const m = (a + b) / 2, s = l.larg.reduce((x, w, k) => x + largura(l.avanco[k], Math.min(150, Math.max(50, w + m))), 0); if (s > quer) b = m; else a = m; }
  return l.larg.map((w) => Math.min(150, Math.max(50, w + a)));
}
function pinta() { linhas.forEach((l) => encaixa(l).forEach((w, i) => { l.letras[i].style.fontStretch = w.toFixed(1) + '%'; })); }
function quadro() {
  let mexe = false;
  linhas.forEach((l, n) => l.letras.forEach((s, i) => {
    let alvo = l.alvo[i];
    if (dedo) { const r = s.getBoundingClientRect(), d = (dedo.x - r.x - r.width / 2) / (corpo * 0.62); alvo = 62 + 110 * Math.exp(-d * d) * (dedo.n === n ? 1 : 0.35) + (dedo.n === n ? 0 : 20); }
    l.vel[i] = (l.vel[i] + (alvo - l.larg[i]) * 0.09) * 0.74; l.larg[i] += l.vel[i];
    if (Math.abs(l.vel[i]) > 0.05 || Math.abs(alvo - l.larg[i]) > 0.2) mexe = true;
  }));
  pinta(); roda = mexe || dedo ? requestAnimationFrame(quadro) : 0;
}
const anima = () => { if (!calma && !roda) roda = requestAnimationFrame(quadro); };
const FORMAS = { pizzaria: [[140, 90, 80, 90, 70, 90, 130], [130, 60, 120, 90, 80, 50, 70, 110]], loja: [[70, 80, 140, 120, 70, 80, 90], [80, 60, 80, 140, 110, 60, 80, 90]], clinica: [[90, 130, 80, 70, 70, 120, 140], [140, 60, 90, 70, 120, 60, 70, 80]], campeonato: [[100, 70, 70, 150, 120, 70, 80], [90, 60, 150, 90, 70, 60, 120, 110]] };
function forma(n) { linhas.forEach((l, k) => { l.alvo = [...FORMAS[n][k]]; if (calma) l.larg = [...l.alvo]; }); if (calma) pinta(); else anima(); }
nome.addEventListener('pointermove', (e) => { const r = nome.getBoundingClientRect(); dedo = { x: e.clientX, n: e.clientY < r.y + r.height / 2 ? 0 : 1 }; anima(); });
['pointerleave', 'pointercancel', 'pointerup'].forEach((t) => nome.addEventListener(t, () => { dedo = null; }));

/* ---------- Telefone ---------- */
const palco = $('.palco'), fone = $('#fone'), filme = $('#filme'), tela = $('#tela'), onda = $('.onda'), pausa = $('#pausa'), testar = $('#testar');
let atual = 'pizzaria', parado = calma, trocando = 0, moldura = null;
const toca = () => { if (!parado && !document.hidden) filme.play().catch(() => {}); };
function marcaPausa() { pausa.classList.toggle('parado', parado); pausa.setAttribute('aria-label', parado ? 'Tocar a gravação' : 'Pausar a gravação'); }
pausa.addEventListener('click', () => { parado = !parado; marcaPausa(); if (parado) filme.pause(); else toca(); });
if (calma) { filme.removeAttribute('autoplay'); filme.pause(); } marcaPausa();
function fechaTeste() { if (moldura) { moldura.remove(); moldura = null; testar.textContent = 'Testar no celular ao lado'; filme.hidden = false; pausa.hidden = false; toca(); } }
/* a barra de rolagem do computador fica para fora da tela do celular */
const mede2 = () => { if (!moldura) return; moldura.style.width = 390 + innerWidth - document.documentElement.clientWidth + 'px'; moldura.style.transform = `scale(${tela.clientWidth / 390},${tela.clientHeight / 800})`; };
testar.addEventListener('click', () => {
  if (moldura) return fechaTeste();
  moldura = document.createElement('iframe'); moldura.title = 'Site funcionando: ' + RAMOS[atual].diz; moldura.src = RAMOS[atual].url; tela.append(moldura); mede2();
  filme.pause(); pausa.hidden = true; testar.textContent = 'Voltar para a gravação'; gira(0, 0);
});
const gira = (x, y) => { fone.style.setProperty('--rx', x + 'deg'); fone.style.setProperty('--ry', y + 'deg'); };
function carrega(n) { const r = RAMOS[n]; filme.poster = `v/${n}.webp`; filme.src = `v/${n}.mp4`; filme.setAttribute('aria-label', r.alt); toca(); }
function escolhe(n, de) {
  if (n === atual) return; atual = n; const r = RAMOS[n], vez = ++trocando;
  fechaTeste();
  $$('.ramos button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.n === n));
  $('#legenda').textContent = r.diz; $('#abrir').href = r.url; $('#quero').href = zap(`Vi o seu portfólio. Tenho ${r.tenho} e quero um site assim.`);
  testar.hidden = !r.dentro; $('meta[name=theme-color]').content = r.cor;
  const op = [...$('#r-tenho').options].find((o) => o.value === r.tenho); if (op) { $('#r-tenho').value = r.tenho; ajusta(); }
  forma(n);
  if (calma || !onda.animate) { document.body.dataset.n = n; carrega(n); return; }
  const p = palco.getBoundingClientRect(), b = (de || $(`.ramos [data-n=${n}]`)).getBoundingClientRect(), x = b.x + b.width / 2 - p.x, y = b.y + b.height / 2 - p.y, raio = Math.hypot(Math.max(x, p.width - x), Math.max(y, p.height - y));
  const antes = getComputedStyle(palco).backgroundColor; palco.style.background = antes; onda.style.cssText = `visibility:visible;background:${r.cor}`; document.body.dataset.n = n;
  onda.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${raio}px at ${x}px ${y}px)` }], { duration: 700, easing: 'cubic-bezier(.3,.1,.2,1)' }).finished.then(() => { if (vez !== trocando) return; palco.style.background = ''; onda.style.cssText = ''; }, () => {});
  const ry = getComputedStyle(fone).getPropertyValue('--ry').trim() || '-16deg', rx = getComputedStyle(fone).getPropertyValue('--rx').trim() || '3deg';
  fone.animate([{ transform: `rotateX(${rx}) rotateY(${ry})` }, { transform: 'rotateX(0deg) rotateY(90deg)' }], { duration: 300, easing: 'cubic-bezier(.5,0,.9,.6)' }).finished.then(() => {
    if (vez !== trocando) return; carrega(n);
    fone.animate([{ transform: 'rotateX(0deg) rotateY(-90deg)' }, { transform: `rotateX(${rx}) rotateY(${ry})` }], { duration: 620, easing: 'cubic-bezier(.15,.9,.25,1)' });
  }, () => {});
}
$$('.ramos button').forEach((b) => b.addEventListener('click', () => escolhe(b.dataset.n, b)));
if (!calma && matchMedia('(hover:hover)').matches) palco.addEventListener('pointermove', (e) => { if (moldura) return; const x = e.clientX / innerWidth, y = e.clientY / innerHeight; gira((0.5 - y) * 10 + 2, -24 + x * 22); });

/* ---------- Trabalhos empilhados: um bloco mais alto que a tela só gruda depois de lido ---------- */
const obras = $$('.obra');
const empilha = () => obras.forEach((o) => { o.style.setProperty('--topo', Math.min(0, innerHeight - o.offsetHeight) + 'px'); });
const f2 = $('.com-filme video');
new IntersectionObserver(([v]) => { if (!v.isIntersecting) return f2.pause(); if (!f2.src) f2.src = f2.dataset.src; if (!calma) f2.play().catch(() => {}); }, { threshold: 0.3 }).observe(f2);
new IntersectionObserver(([v]) => { if (v.isIntersecting) toca(); else filme.pause(); }).observe(tela);
document.addEventListener('visibilitychange', () => { if (document.hidden) filme.pause(); else toca(); });

/* ---------- Recado pronto ---------- */
const tenho = $('#r-tenho'), quero = $('#r-quero'), regua = document.createElement('canvas').getContext('2d');
function ajusta() { [tenho, quero].forEach((s) => { if (CSS.supports('field-sizing', 'content')) return; const e = getComputedStyle(s); regua.font = `${e.fontWeight} ${e.fontSize} ${e.fontFamily}`; s.style.width = regua.measureText(s.value).width * 0.86 + parseFloat(e.fontSize) * 0.7 + 'px'; }); }
tenho.addEventListener('change', () => { ajusta(); const n = Object.keys(RAMOS).find((k) => RAMOS[k].tenho === tenho.value); if (n) escolhe(n); });
quero.addEventListener('change', ajusta);
$('#recado').addEventListener('submit', (e) => { e.preventDefault(); open(zap(`Tenho ${tenho.value} e quero ${quero.value}.`), '_blank', 'noopener'); });

const pilula = $('#zap'), vistos = new Map([[palco.querySelector('.acoes'), false], [$('#contato'), false]]);
const vigia = new IntersectionObserver((l) => { l.forEach((v) => vistos.set(v.target, v.isIntersecting)); pilula.classList.toggle('some', [...vistos.values()].some(Boolean)); });
vistos.forEach((_, el) => vigia.observe(el));

let larguraAnt = 0;
addEventListener('resize', () => { empilha(); mede2(); if (innerWidth !== larguraAnt || largo.matches) { larguraAnt = innerWidth; arruma(); } });
larguraAnt = innerWidth; empilha();
Promise.all([document.fonts.load('880 100px Anybody', 'Eduardo'), document.fonts.ready]).then(() => { mede(); ajusta(); empilha(); forma('pizzaria'); });
addEventListener('load', empilha);
