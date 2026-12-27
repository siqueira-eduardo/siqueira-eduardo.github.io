import time
from playwright.sync_api import sync_playwright
from PIL import Image
P='http://localhost:8102/pizzarias-ouricuri/'
AV=open('/home/claude/novo/grava.py').read().split("AV='''")[1].split("'''")[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def abre(u):
        pg=b.new_page(viewport={'width':1280,'height':800},device_scale_factor=1.25,locale='pt-BR'); pg.clock.install(time='2026-12-27T19:30:00-03:00'); pg.goto(u); roda(pg,40); return pg
    def roda(pg,n):
        for _ in range(n): pg.clock.run_for(100); pg.evaluate(AV,100); time.sleep(.02)
    def salva(pg,n): pg.screenshot(path=f'/tmp/jd/{n}.png',timeout=120000); Image.open(f'/tmp/jd/{n}.png').convert('RGB').save(f'/home/claude/novo/site/img/{n}.webp',quality=80,method=6)
    pg=abre(P+'wilson/'); pg.evaluate("document.querySelector('[data-acao=\"ir-montar\"]').click()"); roda(pg,12)
    for i in ['mussarela','calabresa','pimentao','cebolaroxa','azeitona','manjericao']: pg.evaluate("i=>document.querySelector(`#bandeja [data-id=\"${i}\"]`).click()",i); roda(pg,8)
    roda(pg,30); salva(pg,'wilson')
    pg=abre(P+'nossa/'); salva(pg,'nossa')
    pg=abre('http://localhost:8103/'); pg.evaluate("document.querySelector('.porta[data-i=\"3\"]').click()"); roda(pg,45); salva(pg,'naty')
    pg=abre('http://localhost:8104/'); roda(pg,20); salva(pg,'eduanny')
    b.close()
