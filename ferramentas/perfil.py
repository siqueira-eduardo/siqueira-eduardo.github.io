import os,glob,io
from playwright.sync_api import sync_playwright
from PIL import Image
D='/home/claude/novo/perfil'; os.makedirs(D,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1200,'height':520}); pg.goto('http://localhost:8101/perfil.html'); pg.evaluate('prepara()')
    F=12; n=int(2.6*4*F); fr=[]
    for i in range(n):
        pg.evaluate('s=>quadro(s)',i/F+1e-4); fr.append(Image.open(io.BytesIO(pg.screenshot(type='png'))).convert('RGB').resize((1000,433),3))
    fr=fr[10:]+fr[:10]
    fr[0].save(D+'/abertura.webp',save_all=True,append_images=fr[1:],duration=round(1000/F),loop=0,quality=62,method=4,minimize_size=False,kmax=30)
    fr[0].save(D+'/abertura-parada.webp',quality=85); print(len(fr),os.path.getsize(D+'/abertura.webp'))
    pg.set_viewport_size({'width':1200,'height':630}); pg.evaluate("()=>{document.querySelector('#b').style.height='630px';document.querySelector('#b .nome').style.top='70px';document.querySelector('#b .vt').style.cssText='top:44px;--fh:700px;left:810px'}"); pg.evaluate('quadro(2.4)'); pg.screenshot(path='/tmp/jd/capa.png'); Image.open('/tmp/jd/capa.png').convert('RGB').save('/home/claude/novo/site/img/capa.jpg',quality=88)
    pg.set_viewport_size({'width':800,'height':520})
    for o in [dict(n='Dra. Eduanny Caetano',f='eduanny',c='#74c0aa',i='#43091a',w=74),dict(n='Wilson Pizzas',f='wilson',c='#ffd21c',i='#143d20',w=90),dict(n='Nossa Pizza',f='nossa',c='#2a0d0b',i='#ffd84a',w=100),dict(n='Naty Maison',f='naty',c='#f0b0b7',i='#3b0a14',w=95),dict(n='Campeonatos de Ouricuri',f='campeonatos',c='#0b1f6b',i='#fff',w=62),dict(n='Treinador de xadrez',f='xadrez',c='#7b9a57',i='#10170a',w=78),dict(n='Reforma Tributária',f='simulador',c='#dfe7ee',i='#0b3a5e',w=84),dict(n='Prancheta tática',f='prancheta',c='#0f5a2c',i='#fff',w=88)]:
        pg.evaluate('o=>cartao(o)',o); pg.wait_for_timeout(120); pg.screenshot(path='/tmp/jd/k.png'); Image.open('/tmp/jd/k.png').convert('RGB').save(f"{D}/{o['f']}.webp",quality=84,method=6)
    pg.set_viewport_size({'width':512,'height':512}); pg.goto('http://localhost:8101/site/icone.svg'); pg.screenshot(path='/tmp/jd/ic.png'); Image.open('/tmp/jd/ic.png').convert('RGB').resize((180,180),3).save('/home/claude/novo/site/img/icone-180.png')
    b.close()
c=Image.new('RGB',(1500,1290),'white'); im=Image.open(D+'/abertura.webp')
for j,k in enumerate([0,24,28,55,86,112]): im.seek(k); c.paste(im.convert('RGB').resize((495,214)),((j%3)*502,(j//3)*220))
c.paste(Image.open('/tmp/jd/capa.png').convert('RGB').resize((495,260)),(0,445)); c.paste(Image.open(D.replace('perfil','site/img')+'/icone-180.png'),(510,445))
for j,f in enumerate(['eduanny','wilson','nossa','naty','campeonatos','xadrez','simulador','prancheta']): c.paste(Image.open(f'{D}/{f}.webp').convert('RGB').resize((370,240)),((j%4)*375,720+(j//4)*250))
c.save('/tmp/jd/r.png')
