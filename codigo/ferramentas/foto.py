import asyncio,sys,json
from playwright.async_api import async_playwright
# uso: foto.py saida largura altura dpr p1,p2,...
out,w,h,d,ps=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]),[float(x) for x in sys.argv[5].split(',')]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=d)
    pg.on('console',lambda m:print('>',m.text[:1500])); pg.on('pageerror',lambda e:print('ERRO',str(e)[:1500]))
    await pg.goto('http://localhost:8110/codigo/teste.html'); await pg.wait_for_function('window.pronto',timeout=60000)
    for q in ps:
      r=await pg.evaluate(f'(()=>{{const a=performance.now();const r=foto({q},3+{q},{1 if q>0 else 0});return [r,performance.now()-a|0]}})()'); print(q,r)
      await pg.screenshot(path=f'{out}-{q:g}.png',timeout=120000)
    await b.close()
asyncio.run(main())
