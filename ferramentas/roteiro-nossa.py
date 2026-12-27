def centro(s):
    return pg.evaluate("s=>{const e=document.querySelector(s);const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}",s)
def leva(s):
    pg.evaluate("s=>{const e=document.querySelector(s);let p=e;while(p&&p.scrollWidth<=p.clientWidth+4)p=p.parentElement;const r=e.getBoundingClientRect();if(p&&p!==document.documentElement&&(r.right>380||r.left<0))p.scrollLeft+=r.left-150}",s)
quadro(10)
x,y=centro('.vitrine-acoes [data-acao="ir-montar"]'); vai(x,y,9); aperta(); quadro(2); solta()
alvo=pg.evaluate("()=>{const f=document.querySelector('[data-acao=\"m-sabor\"]').getBoundingClientRect();return scrollY+f.bottom-innerHeight+110}")
for i in range(1,15):
    t=i/14; t=t*t*(3-2*t); pg.evaluate(f"window.scrollTo({{top:{alvo*t},behavior:'instant'}})"); quadro()
if teste: foto('m'); print(pg.evaluate("()=>[...document.querySelectorAll('[data-acao=\"m-sabor\"],[data-acao=\"meio\"],[data-acao=\"m-passo\"]')].slice(0,14).map(e=>[e.dataset.acao,e.dataset.v,e.textContent.trim().slice(0,30)])"))
def toca(s,k=12):
    leva(s); x,y=centro(s); vai(x,y,6); aperta(); quadro(1); pg.evaluate("s=>document.querySelector(s).click()",s); solta(); quadro(k)
ids=pg.evaluate("()=>[...document.querySelectorAll('[data-acao=\"m-sabor\"]')].map(e=>e.dataset.v)")
toca(f'[data-acao="m-sabor"][data-v="{ids[1]}"]')
pg.evaluate("()=>{const e=[...document.querySelectorAll('button')].find(b=>/Meio a meio/.test(b.textContent)&&b.offsetParent);e.id='mm'}"); toca('#mm',10)
if teste: foto('meio')
ids=pg.evaluate("()=>[...document.querySelectorAll('[data-acao=\"m-sabor\"]')].map(e=>e.dataset.v)")
toca(f'[data-acao="m-sabor"][data-v="{ids[4]}"]',44)
if teste: foto('fim')
