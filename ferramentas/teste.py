import sys
from playwright.sync_api import sync_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8101/site/'
ok=lambda n,c,x='':print('ok  ' if c else 'ERRO',n,x if not c else '')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); err=[]
    for w,h in [(390,844),(360,640),(820,1180),(1024,768),(1440,900),(1920,1080)]:
        pg=b.new_page(viewport={'width':w,'height':h}); pg.on('pageerror',lambda e:err.append(str(e))); pg.on('response',lambda r:r.status>=400 and err.append(r.url)); pg.goto(U); pg.wait_for_timeout(1500)
        d=pg.evaluate("()=>{const n=document.querySelector('.nome');return {over:document.documentElement.scrollWidth-innerWidth,l:[...document.querySelectorAll('.linha')].map(l=>{const a=l.lastChild.getBoundingClientRect();return a.right-n.getBoundingClientRect().right}),fs:n.style.fontSize,h:document.querySelector('.palco').offsetHeight,fone:document.querySelector('.vitrine').getBoundingClientRect().toJSON()}}")
        ok(f'{w}x{h}',d['over']<=0 and all(abs(x)<3 for x in d['l']),d); print('     abertura',d['h'],'letra',d['fs']); pg.close()
    pg=b.new_page(viewport={'width':1440,'height':900}); pg.on('pageerror',lambda e:err.append(str(e))); pg.goto(U); pg.wait_for_timeout(1000)
    for n in ['loja','clinica','campeonato','pizzaria','loja']: pg.click(f'.ramos [data-n={n}]'); pg.wait_for_timeout(60)
    pg.wait_for_timeout(1500)
    ok('trocas rápidas param no último',pg.evaluate("document.body.dataset.n+'|'+document.querySelector('#filme').src.split('/').pop()+'|'+document.querySelector('.palco').style.background")=='loja|loja.mp4|')
    ok('vídeo tocando',pg.evaluate("!document.querySelector('#filme').paused")); ok('contato acompanha',pg.evaluate("document.querySelector('#r-tenho').value")=='uma loja')
    ok('mensagem do botão','loja' in pg.get_attribute('#quero','href'))
    pg.click('#testar'); ok('teste abre moldura',pg.locator('.tela iframe').count()==1); pg.click('.ramos [data-n=clinica]'); pg.wait_for_timeout(1500); ok('troca fecha moldura',pg.locator('.tela iframe').count()==0); ok('sem teste na clínica',not pg.is_visible('#testar'))
    pg.click('#pausa'); ok('pausa',pg.evaluate("document.querySelector('#filme').paused"))
    pg.select_option('#r-tenho','um campeonato'); pg.select_option('#r-quero','um sistema'); pg.wait_for_timeout(1200); ok('tema muda pelo recado',pg.evaluate("document.body.dataset.n")=='campeonato')
    pg.evaluate("window.open=(u)=>{window.__u=u}"); pg.click('#recado .botao'); print('    ',pg.evaluate("decodeURIComponent(window.__u)"))
    ok('links sem wa.me vazio',pg.evaluate("[...document.querySelectorAll('a[href*=\"wa.me\"]')].every(a=>a.href.includes('text='))"))
    pg.keyboard.press('Tab')
    c=b.new_context(reduced_motion='reduce',viewport={'width':390,'height':844}); pg=c.new_page(); pg.goto(U); pg.wait_for_timeout(1000); pg.click('.ramos [data-n=clinica]'); pg.wait_for_timeout(300)
    ok('menos movimento: vídeo parado e tema troca',pg.evaluate("document.querySelector('#filme').paused&&document.body.dataset.n=='clinica'"))
    c=b.new_context(java_script_enabled=False,viewport={'width':1280,'height':800}); pg=c.new_page(); pg.goto(U); pg.wait_for_timeout(500); pg.screenshot(path='/tmp/jd/semjs.png')
    print('erros:',err); b.close()
