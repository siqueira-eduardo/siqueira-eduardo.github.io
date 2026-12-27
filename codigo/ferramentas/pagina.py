import asyncio,sys
from playwright.async_api import async_playwright
# pagina.py largura altura dpr celular(0/1) alvo1,alvo2..  alvo: #id ou número (px)
w,h,d,m,al=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]),sys.argv[4]=='1',sys.argv[5].split(',')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=d,is_mobile=m,has_touch=m); pg=await c.new_page()
    pg.on('pageerror',lambda e:print('ERRO',str(e)[:600])); pg.on('console',lambda k:k.type=='error' and print('>',k.text[:300]))
    await pg.goto('http://localhost:8110/'); await pg.wait_for_timeout(4000)
    for i,a in enumerate(al):
      if a.startswith('#'): await pg.evaluate(f"(()=>{{document.documentElement.style.scrollBehavior='auto';const e=document.querySelector('{a}');const p=e.dataset.p;const h=innerHeight;scrollTo(0,a=(p==null||p==0)?e.offsetTop:e.offsetTop+(e.offsetHeight-h)*(p==7?.35:.55));mundo.p=mundo.alvo=p==null?mundo.p:+p;mundo.px=undefined}})()".replace('a=(','(')) 
      else: await pg.evaluate(f"(()=>{{document.documentElement.style.scrollBehavior='auto';scrollTo(0,{a})}})()")
      await pg.wait_for_timeout(2500); await pg.screenshot(path=f'/tmp/f/p-{i}.png',timeout=120000)
    print('largura da página',await pg.evaluate('document.documentElement.scrollWidth'),'janela',w)
    await b.close()
asyncio.run(main())
