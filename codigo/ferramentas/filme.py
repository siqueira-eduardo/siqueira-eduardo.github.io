# Imprime o filme do README, o telefone do rodapé e a capa do link
import asyncio,base64,io,sys,time
from playwright.async_api import async_playwright
from PIL import Image
dec=lambda d: Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB')
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    async def pg(w,h,area,d=1):
      q=await b.new_page(); q.on('pageerror',lambda e:print('ERRO',e)); await q.goto('http://localhost:8110/codigo/filme.html'); await q.wait_for_function('window.pronto'); await q.evaluate(f'prepara({w},{h},{area},{d})'); return q
    oq=sys.argv[1]
    if oq=='teste':
      q=await pg(1000,440,'[.68,.49,.62,.94]'); ims=[]
      t0=time.time()
      for k in (0,.5,1,2,3,4,5,6,7): ims.append(dec(await q.evaluate(f'quadro({k},{2+k*3},{{nome:1}})')))
      print((time.time()-t0)/9); o=Image.new('RGB',(3000,1320)); [o.paste(i,((n%3)*1000,(n//3)*440)) for n,i in enumerate(ims)]; o.save('/tmp/f/g.png')
    if oq=='filme':
      q=await pg(1000,440,'[.68,.49,.62,.94]'); n=15; fps=10; total=7*n; seq=[0]*6+[i/n for i in range(total+1)]+[7]*8
      for k,pp in enumerate(seq): dec(await q.evaluate(f'quadro({pp},{2+k/fps},{{nome:1}})')).save(f'/tmp/q/{k:03d}.png')
      print(len(seq))
    if oq=='fixos':
      q=await pg(1000,440,'[.68,.49,.62,.94]',2); dec(await q.evaluate('quadro(0,2.3,{nome:1})')).save('../../siqueira-eduardo/img/estrada-parada.webp',quality=84,method=6)
      q=await pg(1200,630,'[.74,.44,.46,.86]')
      d=await q.evaluate("capa(0,2.3,[['Atendo o','96px Gasoek',56,150,14],['chamado','96px Gasoek',56,236,14],['e construo','96px Gasoek',56,322,14],['o sistema','96px Gasoek',56,408,14],['que falta.','96px Gasoek',56,494,14],['Eduardo Siqueira','700 34px Hepta',60,566,10]],'#17142b')"); dec(d).save('../img/capa.jpg',quality=86)
      q=await pg(1000,440,'[.72,.5,.5,.92]'); fr=[]
      for k in range(31): 
        d=await q.evaluate(f"(()=>{{m.lugares[7].v.toca=1;return capa(7,{2.6*3+k/12},[['Agora é a sua','66px Gasoek',44,112,10],['vez de ligar.','66px Gasoek',44,174,10],['Toque para falar comigo no WhatsApp','700 22px Hepta',48,222,7]],'#fffbf2')}})()"); fr.append(dec(d))
      fr[0].save('../../siqueira-eduardo/img/ligar.webp',save_all=True,append_images=fr[1:],duration=83,loop=0,quality=58,method=6); fr[2].save('../../siqueira-eduardo/img/ligar-parado.webp',quality=82,method=6)
    await b.close()
asyncio.run(main())
