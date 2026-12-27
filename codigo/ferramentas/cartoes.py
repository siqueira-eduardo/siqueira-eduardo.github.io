import asyncio,io
from playwright.async_api import async_playwright
from PIL import Image
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); q=await b.new_page(viewport={'width':1300,'height':900}); await q.goto('http://localhost:8110/codigo/cartoes.html'); await q.wait_for_timeout(1200)
    for e in await q.query_selector_all('.c,.b'):
      n=await e.get_attribute('id'); im=Image.open(io.BytesIO(await e.screenshot(omit_background=True))); im.save(f"../../siqueira-eduardo/img/{'cordel-' if n[0]=='k' else 'botao-'}{n[2:]}.webp",quality=84,method=6)
    await q.goto('http://localhost:8110/icone.svg'); await q.set_viewport_size({'width':180,'height':180}); im=Image.open(io.BytesIO(await q.screenshot())).convert('RGB'); im.save('../img/icone-180.png',optimize=True)
    await b.close()
asyncio.run(main())
