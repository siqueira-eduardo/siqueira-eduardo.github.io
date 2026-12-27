import asyncio,re
from playwright.async_api import async_playwright
U='http://localhost:8110/'
async def main():
  async with async_playwright() as p:
    A=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
    async def nova(**k):
      c=await b.new_context(**k); q=await c.new_page(); q.er=[]; q.on('pageerror',lambda e:q.er.append(str(e)[:300])); q.on('response',lambda r:r.status>=400 and q.er.append(r.url)); await q.goto(U); await q.wait_for_timeout(3500); return q
    q=await nova(viewport={'width':1280,'height':720})
    print('3D ligado:',await q.evaluate("document.querySelector('.cena').classList.contains('viva')"))
    await q.click('#atender'); await q.wait_for_timeout(5000); print('depois de atender: parada',await q.evaluate('[Math.round(mundo.p*100)/100,scrollY]'))
    await q.click('#naty [data-telas]'); await q.wait_for_timeout(500); print('telas:',await q.evaluate("[document.querySelector('#telas').open,[...document.querySelectorAll('#tl-fila img')].map(i=>i.naturalWidth)]")); await q.screenshot(path='/tmp/f/dlg.png'); await q.keyboard.press('Escape')
    for i,s in enumerate(['naty','eduanny','campeonatos','xadrez','reforma','pizzarias'],1):
      await q.evaluate(f"document.documentElement.style.scrollBehavior='auto';document.querySelector('.flamulas a[href=\"#{s}\"]').click()"); await q.wait_for_timeout(900); await q.click(f'#{s} [data-toca]'); await q.wait_for_timeout(250); print(s,'parada',await q.evaluate('Math.round(mundo.p*100)/100'),'toque',await q.evaluate(f'mundo.lugares[{i}].v.toque>0'), 'ficha inteira na tela:',await q.evaluate(f"(()=>{{const r=document.querySelector('#{s} .folheto').getBoundingClientRect();return r.top>0&&r.bottom<innerHeight}})()"))
    print('erros',q.er)
    for w,h in ((1366,640),(1920,1080),(820,1180),(360,640),(844,390),(390,844)):
      q=await nova(viewport={'width':w,'height':h}); r=await q.evaluate("""async()=>{document.documentElement.style.scrollBehavior='auto';const o=[];for(const e of document.querySelectorAll('.flamulas a')){e.click();await new Promise(r=>setTimeout(r,1500));const f=document.querySelector(e.getAttribute('href')).querySelector('.folheto,.folha').getBoundingClientRect();o.push([Math.round(f.top),Math.round(innerHeight-f.bottom)].join('/'))}return [document.documentElement.scrollWidth<=innerWidth,o]}"""); print(w,h,r,q.er)
    q=await nova(viewport={'width':1280,'height':720},reduced_motion='reduce'); await q.evaluate("document.querySelector('.flamulas a[href=\"#xadrez\"]').click()"); await q.wait_for_timeout(1500); print('movimento reduzido: parada',await q.evaluate('mundo.p'),q.er)
    b2=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--disable-3d-apis','--disable-gpu']); c=await b2.new_context(viewport={'width':1280,'height':720}); q=await c.new_page(); await q.goto(U); await q.wait_for_timeout(1500); await q.evaluate("document.documentElement.style.scrollBehavior='auto';document.querySelector('.flamulas a[href=\"#campeonatos\"]').click()"); await q.wait_for_timeout(1500); print('sem 3D:',await q.evaluate("document.documentElement.className")); await q.screenshot(path='/tmp/f/sem3d.png')
    print('links:',sorted(set(await q.evaluate("[...document.querySelectorAll('a[href^=http]')].map(a=>a.href)"))))
    await b.close(); await b2.close()
asyncio.run(main())
