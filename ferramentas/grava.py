# Filma um site quadro a quadro: relógio do Playwright + animações CSS avançadas à mão.
# uso: grava.py wilson|nossa|naty|eduanny [teste]
import sys,os,time
from playwright.sync_api import sync_playwright
qual=sys.argv[1]; teste=len(sys.argv)>2
R='http://localhost:8102'
URL={'wilson':R+'/pizzarias-ouricuri/wilson/','nossa':R+'/pizzarias-ouricuri/nossa/','naty':'http://localhost:8103/','eduanny':'http://localhost:8104/'}[qual]
W,H,D=390,800,1.7
out=f'/home/claude/novo/q/{qual}'; os.makedirs(out,exist_ok=True)
for f in os.listdir(out): os.remove(out+'/'+f)
FPS=20; DT=1000/FPS
AV='''(dt)=>{for(const a of document.getAnimations()){try{if(a.playState==='finished')continue;if(!a.__p){a.__p=1;a.pause();a.currentTime=a.currentTime||0;}
 const t=a.effect.getComputedTiming();a.currentTime=(+a.currentTime||0)+dt;if(t.endTime!==Infinity&&a.currentTime>=t.endTime)a.finish();}catch(e){}}}'''
DEDO='''()=>{const d=document.createElement('div');d.id='__d';d.style.cssText='position:fixed;left:0;top:0;width:44px;height:44px;margin:-22px;border-radius:50%;background:rgba(255,255,255,.55);box-shadow:0 0 0 2px rgba(0,0,0,.28);z-index:99999;pointer-events:none;opacity:0';document.body.append(d);window.__dedo=(x,y,o,s)=>{d.style.transform=`translate(${x}px,${y}px) scale(${s||1})`;d.style.opacity=o}}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=D,has_touch=True,is_mobile=True,locale='pt-BR',timezone_id='America/Recife')
    pg=c.new_page(); pg.on('pageerror',lambda e:print('ERRO',str(e)[:200]))
    pg.clock.install(time='2026-12-27T19:30:00-03:00')
    pg.goto(URL,wait_until='load')
    for _ in range(40): pg.clock.run_for(100); time.sleep(.03)
    pg.evaluate(DEDO); n=[0]; pos=[W/2,H+30]
    def quadro(k=1):
        for _ in range(k):
            pg.clock.run_for(int(DT)); pg.evaluate(AV,DT)
            if not teste: pg.screenshot(path=f'{out}/{n[0]:04d}.jpg',type='jpeg',quality=93)
            n[0]+=1
    def vai(x,y,k=7):
        x0,y0=pos
        for i in range(1,k+1):
            t=i/k; t=t*t*(3-2*t); pos[0]=x0+(x-x0)*t; pos[1]=y0+(y-y0)*t
            pg.evaluate(f'__dedo({pos[0]},{pos[1]},1,1)'); quadro()
    def solta(): pg.evaluate(f'__dedo({pos[0]},{pos[1]},0,1.4)')
    def aperta(): pg.evaluate(f'__dedo({pos[0]},{pos[1]},1,.8)')
    def foto(nome): pg.screenshot(path=f'/tmp/jd/{qual}-{nome}.png')
    roteiro_ings=["mussarela","calabresa","cebolaroxa","pimentao","manjericao"]
    exec(open(f'/home/claude/novo/roteiro-{qual}.py').read())
    print(qual,n[0],'quadros'); b.close()
