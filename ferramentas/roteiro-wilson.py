def centro(s):
    return pg.evaluate("s=>{const e=document.querySelector(s);const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}",s)
quadro(8)
x,y=centro('.vitrine-acoes [data-acao="ir-montar"]'); vai(x,y,9); aperta(); quadro(2); solta()
alvo=pg.evaluate("()=>{const f=document.querySelector('#bandeja').getBoundingClientRect();return scrollY+f.bottom-innerHeight+150}")
for i in range(1,15):
    t=i/14; t=t*t*(3-2*t); pg.evaluate(f"window.scrollTo({{top:{alvo*t},behavior:'instant'}})"); quadro()
if teste: foto('m')
def leva(s):
    pg.evaluate("s=>{const e=document.querySelector(s);let p=e;while(p&&p.scrollWidth<=p.clientWidth+4)p=p.parentElement;const r=e.getBoundingClientRect();if(p&&p!==document.documentElement&&(r.right>380||r.left<0))p.scrollLeft+=r.left-150}",s)
def toca(s,k=9):
    leva(s); x,y=centro(s); vai(x,y,6); aperta(); quadro(1); pg.evaluate("s=>document.querySelector(s).click()",s); solta(); quadro(k)
cats=pg.evaluate("()=>[...document.querySelectorAll('[data-acao=\"m-cat\"]')].map(e=>e.dataset.v)")
if teste: print(cats)
ing=lambda i:f'#bandeja [data-id="{i}"]'
cat=lambda k:f'[data-acao="m-cat"][data-v="{cats[k]}"]'
toca(ing('mussarela')); toca(cat(1),3); toca(ing('calabresa')); toca(cat(2),3); toca(ing('pimentao')); toca(ing('cebolaroxa')); toca(cat(3),3); toca(ing('manjericao'))
quadro(22)
if teste: foto('fim')
