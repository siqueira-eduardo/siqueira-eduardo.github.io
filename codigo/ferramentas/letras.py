# Transforma algumas letras da Gasoek One em contornos para virarem peças 3D (src/letras.json)
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
import json
f=TTFont('node_modules/@fontsource/gasoek-one/files/gasoek-one-latin-400-normal.woff2')
gs=f.getGlyphSet(); cm=f.getBestCmap(); u=f['head'].unitsPerEm
class P(BasePen):
    def __init__(s,g): super().__init__(g); s.c=[]
    def _moveTo(s,p): s.c.append([p])
    def _lineTo(s,p): s.c[-1].append(p)
    def _curveToOne(s,a,b,c):
        p=s.c[-1][-1]
        for i in range(1,6):
            t=i/5; m=1-t
            s.c[-1].append(tuple(m**3*p[k]+3*m*m*t*a[k]+3*m*t*t*b[k]+t**3*c[k] for k in (0,1)))
    def _qCurveToOne(s,a,c):
        p=s.c[-1][-1]
        for i in range(1,5):
            t=i/4; m=1-t
            s.c[-1].append(tuple(m*m*p[k]+2*m*t*a[k]+t*t*c[k] for k in (0,1)))
def area(c): return sum(c[i][0]*c[(i+1)%len(c)][1]-c[(i+1)%len(c)][0]*c[i][1] for i in range(len(c)))/2
out={}
for ch in 'PIZACBSMODGLFER0123456789':
    p=P(gs); g=gs[cm[ord(ch)]]; g.draw(p); cs=[]
    for c in p.c:
        if c[0]==c[-1]: c=c[:-1]
        cs.append((area(c),[[round(x/u,3),round(y/u,3)] for x,y in c]))
    big=max(cs,key=lambda k:abs(k[0]))[0]
    out[ch]={'w':round(g.width/u,3),'f':[c for a,c in cs if a*big>0],'b':[c for a,c in cs if a*big<0]}
json.dump(out,open('src/letras.json','w'),separators=(',',':')); print(len(json.dumps(out)))
