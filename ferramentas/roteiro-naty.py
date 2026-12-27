def centro(s):
    return pg.evaluate("s=>{const e=document.querySelector(s);const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}",s)
pg.evaluate("document.querySelector('#fechaAviso')&&0")
print(pg.evaluate("()=>[...document.querySelectorAll('.porta')].map(e=>[e.dataset.i,e.textContent.trim().slice(0,20),JSON.stringify(e.getBoundingClientRect())])") if teste else '')
quadro(10)
s='.porta[data-i="3"]'; x,y=centro(s); vai(x,y,9); aperta(); quadro(2); pg.evaluate("s=>document.querySelector(s).click()",s); solta(); quadro(44)
if teste: foto('m')
x,y=centro('#prox'); vai(x,y,9); aperta(); quadro(2); pg.evaluate("document.querySelector('#prox').click()"); solta(); quadro(40)
if teste: foto('fim')
