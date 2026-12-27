# Imprime as imagens fixas: cenas de reserva (sem 3D), capa do link e vinhetas
import asyncio,base64,io
from playwright.async_api import async_playwright
from PIL import Image
O='../img/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(); pg.on('pageerror',lambda e:print('ERRO',e)); await pg.goto('http://localhost:8110/codigo/vinhetas.html'); await pg.wait_for_function('window.pronto')
    for k in ('fone','mao','taca','agenda'):
      d=await pg.evaluate(f"pinta('{k}')"); Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB').save(O+f'v-{k}.webp',quality=82,method=6)
    for nome,w,h,d,ps in (('',1600,900,1,range(8)),('-cel',430,930,1.6,[0])):
      pg=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=d); await pg.goto('http://localhost:8110/codigo/teste.html'); await pg.wait_for_function('window.pronto')
      for i in ps:
        await pg.evaluate(f'foto({i},{3+i},{1 if i else 0})'); s=await pg.screenshot(timeout=120000); Image.open(io.BytesIO(s)).convert('RGB').save(O+f'cena-{i}{nome}.webp',quality=70,method=6)
    await b.close()
asyncio.run(main())
