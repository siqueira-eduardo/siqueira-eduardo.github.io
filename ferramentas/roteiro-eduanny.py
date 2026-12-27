a=pg.evaluate("()=>{const r=document.querySelector('#hora').getBoundingClientRect();return scrollY+r.top-innerHeight+230}")
pg.evaluate(f"window.scrollTo({{top:{a},behavior:'instant'}})")
for _ in range(25): pg.clock.run_for(100); pg.evaluate(AV,100)
r=pg.evaluate("()=>{const r=document.querySelector('#hora').getBoundingClientRect();return [r.x,r.y,r.width,r.height]}")
px=lambda h: r[0]+22+(r[2]-44)*(h-6)/12
quadro(8); y=r[1]+r[3]/2; vai(px(9),y,8); aperta(); quadro(3)
def sol(h0,h1,k):
    for i in range(1,k+1):
        t=i/k; t=t*t*(3-2*t); h=h0+(h1-h0)*t; pos[0]=px(h); pos[1]=y
        pg.evaluate("h=>{const e=document.querySelector('#hora');e.value=h;e.dispatchEvent(new Event('input',{bubbles:true}))}",h)
        pg.evaluate(f'__dedo({pos[0]},{pos[1]},1,.8)'); quadro()
sol(9,17.5,50)
if teste: foto('m')
quadro(8); sol(17.5,12,26); solta(); quadro(18)
if teste: foto('fim')
