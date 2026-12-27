import * as T from 'three';
/* A gravura: 1) a cena sai em duas chapas (cor + talho, contorno); 2) a prensa junta tudo no papel. */
export const U = {
  uT:{value:0}, uPasso:{value:0}, uLuz:{value:new T.Vector3(.4,.8,.5).normalize()}, uNoite:{value:0}, uPulso:{value:14}, uDpr:{value:1},
  uChao:{value:new T.Color('#e8793a')}, uLonge:{value:new T.Color('#ffc21a')}, uCeu:{value:new T.Color('#ffc21a')}, uRaio:{value:new T.Color('#ffdc6b')}, uSol:{value:new T.Color('#e5341f')},
  uSolPos:{value:new T.Vector2(.7,.5)}, uSolR:{value:.2}, uRes:{value:new T.Vector2()}, uCor:{value:null}, uDado:{value:null}, uGrao:{value:null}, uTinta:{value:new T.Color('#17142b')}, uLua:{value:0}, uLuzS:{value:new T.Vector3(.4,.8,.5)}, uCamZ:{value:30}, uNeb:{value:new T.Vector2(45,190)}
};
const comum = /*glsl*/`
precision highp float;
uniform float uT,uPasso,uNoite,uPulso,uDpr; uniform vec3 uLuz,uChao,uLonge; uniform vec2 uNeb; uniform float uCamZ;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
`;
const vs = /*glsl*/`
in vec3 cor; in vec4 dado; out vec3 vCor,vN,vW; out vec4 vD; out float vZ,vY;
uniform float uT; uniform vec3 uLuzS; uniform float uSombra;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  w.x+=sin(uT*1.4+w.x*.35+w.z*.6)*dado.z; w.z+=cos(uT*1.1+w.x*.5)*dado.z*.5;
  vY=w.y; if(uSombra>.5){ w.xz-=uLuzS.xz/max(uLuzS.y,.16)*w.y; w.y=.075; }
  vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vCor=cor; vD=dado;
  vec4 v=viewMatrix*w; vZ=-v.z; gl_Position=projectionMatrix*v;
}`;
const fs = comum + /*glsl*/`
in vec3 vCor,vN,vW; in vec4 vD; in float vZ,vY; uniform float uSombra,uTerra;
layout(location=0) out vec4 gC; layout(location=1) out vec4 gD;
/* talho: linhas de goiva com espessura constante na tela, em qualquer distância */
float talho(float v,float al,float th){
  float w=max(fwidth(v),1e-5), l=log2(1./(6.6*uDpr*w)), f=exp2(floor(l)), k=smoothstep(.35,1.,fract(l));
  float a=abs(fract(v*f+.5)-.5)*2., b=abs(fract(v*f*2.+.5)-.5)*2.;
  float t=mix(a,b,k), aa=w*f*2.*(1.+k);
  th*=.72+.56*rn(vec2(al*.9,floor(v*f*(1.+step(.5,k)))*7.3));
  return 1.-smoothstep(th-aa,th+aa,t);
}
void main(){
  vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
  float prof=clamp(vZ/160.,0.,.99);
  if(uSombra>.5){
    if(vW.x>uPulso+20.||vY<.13) discard;
    float s=talho(vW.z*.9+vW.x*.22+rn(vW.xz*.7)*.25,vW.x*.6,.80);
    gC=vec4(0,0,0,s*(1.-smoothstep(40.,90.,vZ))); gD=vec4(0,0,0,prof); return;
  }
  vec3 c=vCor; float ink=0., d=dot(N,uLuz), bri=clamp(vD.y,0.,1.), jan=step(1.5,vD.y);
  if(jan>.5){ bri=uNoite; c=mix(c,vec3(1.,.8,.25),uNoite); }
  float longe=smoothstep(uNeb.x,uNeb.y,uCamZ-vW.z); longe=floor(longe*6.+.5)/6.;
  if(uTerra>.5){
    c=uChao; 
    vec2 q=vec2(vW.x*.42,vW.z*.95); vec2 i=floor(q), f=fract(q); float h=h1(i);
    float L=.18+.3*h1(i+9.), e=abs(f.x-.5)/L; float y=abs(f.y-.5-.18*(h-.5))*2.;
    float esp=(1.-e*e)*.2*step(.62,h);
    float aa=fwidth(q.y)*2.;
    ink=smoothstep(esp+aa,esp-aa,y)*step(e,1.)*(1.-smoothstep(26.,60.,vZ));
  }else{
    float sh=smoothstep(.42,-.55,d)+max(vD.w-1.,0.);
    float v,al;
    if(vD.w>.5){ v=vW.x*1.3+rn(vW.xy*.35)*.6; al=vW.y; }
    else if(abs(N.y)>.72){ v=vW.z*1.6+vW.x*.5; al=vW.x; }
    else { v=vW.y*1.55+(vW.x+vW.z)*.42+rn(vW.xy*.8+vW.z)*.22; al=vW.x-vW.z; }
    ink=talho(v,al,clamp(sh*.78,0.,.8))*step(.06,sh)*(1.-bri*.9);
    c=mix(c,c*vec3(.86,.8,.92),smoothstep(.3,-.3,d)*(1.-bri));
  }
  /* o chamado chega e imprime a cor: adiante dele só existe o traço */
  float frente=vW.x-uPulso+(rn(vW.yz*.55)-.5)*5.+(rn(vW.yz*3.)-.5)*1.4;
  float sem=smoothstep(-.25,.25,frente);
  c=mix(c,mix(vec3(1.,.985,.95),uLonge,.12),sem*(uTerra>.5?.55:.93));
  c=mix(c,c*vec3(.42,.42,.74)+vec3(.02,.016,.07),uNoite*(1.-bri)*(1.-sem*.55));
  c=mix(c,uLonge,longe*.82); ink*=1.-longe*.75;
  float id=uTerra>.5?.012:vD.x;
  gC=vec4(c,ink); gD=vec4(id,N.x*.5+.5,N.y*.5+.5,prof);
}`;
export function materiais() {
  const base = { vertexShader: vs, fragmentShader: fs, glslVersion: T.GLSL3 };
  const cor = new T.ShaderMaterial({ ...base, uniforms: { ...U, uSombra: { value: 0 }, uTerra: { value: 0 } }, side: T.DoubleSide });
  const terra = new T.ShaderMaterial({ ...base, uniforms: { ...U, uSombra: { value: 0 }, uTerra: { value: 1 } } });
  const sombra = new T.ShaderMaterial({ ...base, uniforms: { ...U, uSombra: { value: 1 }, uTerra: { value: 0 } }, side: T.DoubleSide, transparent: true, depthWrite: false,
    blending: T.CustomBlending, blendSrc: T.ZeroFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.ZeroFactor });
  return { cor, terra, sombra };
}
export function prensa() {
  const N = 256, px = new Uint8Array(N * N * 4); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < px.length; i++) px[i] = r() * 255;
  const tx = new T.DataTexture(px, N, N); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.magFilter = tx.minFilter = T.LinearFilter; tx.needsUpdate = true; U.uGrao.value = tx;
  const m = new T.ShaderMaterial({ glslVersion: T.GLSL3, depthTest: false, depthWrite: false, uniforms: U,
    vertexShader: `out vec2 uv0; void main(){uv0=position.xy*.5+.5;gl_Position=vec4(position.xy,0,1);}`,
    fragmentShader: comum + /*glsl*/`
in vec2 uv0; out vec4 o; uniform sampler2D uCor,uDado,uGrao; uniform vec2 uRes,uSolPos; uniform float uSolR,uLua; uniform vec3 uCeu,uRaio,uSol,uTinta;
vec4 G(vec2 u){return texture(uDado,u);}
vec4 ceu(vec2 px){ /* rgb + tinta */
  float m=min(uRes.x,uRes.y*1.5); vec2 p=(px-uSolPos*uRes)/m; float r=length(p), a=atan(p.y,p.x), R=uSolR, aa=1.5/m;
  float nR=84., s=a/6.28318*nR; float ir=floor(s+.5), fr=abs(s-ir)*2.; ir=mod(ir,nR);
  float lr=log(max(r,.001)/R)*2.6+h1(vec2(ir,3.))*3.; float k=fract(lr), kk=floor(lr);
  float esp=sin(3.14159*k); esp=pow(max(esp,0.),.55)*(.30+.34*h1(vec2(ir,kk)));
  float raw=fwidth(s)*1.6; if(raw>.5) raw=.02;
  float ray=smoothstep(esp+raw,esp-raw,fr)*smoothstep(R*1.13,R*1.2,r);
  vec3 c=mix(uCeu,uRaio,ray*.95); float ink=0.;
  if(uNoite>.02){
    vec2 q=px/(74.*uDpr); vec2 i=floor(q),f=fract(q)-.5; float h=h1(i+5.);
    vec2 of=(vec2(h1(i+1.),h1(i+2.))-.5)*.55; vec2 z=abs(f-of); float br=.05+.13*h1(i+8.)*(.8+.2*sin(uPasso*.6+h*40.));
    float est=smoothstep(.012,-.012,z.x*z.y*22.+max(z.x,z.y)-br);
    c=mix(c,vec3(1.,.93,.7),est*step(.55,h)*uNoite*step(R*1.25,r)*smoothstep(.25,.5,px.y/uRes.y));
  }
  float dis=smoothstep(R+aa,R-aa,r);
  vec3 sc=uSol; 
  float cr=length(p-vec2(-.42,.3)*R); 
  float ar=abs(fract(r/R*7.+rn(vec2(a*3.,1.))*.35)-.5)*2.;
  float sulco=smoothstep(.16*smoothstep(.35,1.,r/R)+.05,.0,ar-.02)*step(.35,r/R)*step(.4,rn(vec2(a*5.,floor(r/R*7.)*3.)));
  sc=mix(sc,mix(uSol,uRaio,.55),sulco*(1.-uLua));
  if(uLua>.5){ float q1=smoothstep(.17,.16,length(p/R-vec2(.32,.28)))+smoothstep(.12,.11,length(p/R-vec2(-.3,-.1)))+smoothstep(.09,.08,length(p/R-vec2(.1,-.45))); sc=mix(sc,sc*.86,min(q1,1.)); }
  c=mix(c,sc,dis);
  ink=smoothstep(aa*2.4,aa*.8,abs(r-R)-1.1*uDpr/m*1.2);
  return vec4(c,ink);
}
void main(){
  vec2 px=uv0*uRes, pp=px/uDpr;
  /* mão que treme: o traço muda de 7 em 7 quadros por segundo, como desenho impresso */
  float q=floor(uPasso);
  vec2 tr=(vec2(rn(pp*.045+q*3.1),rn(pp*.045+31.+q*5.3))-.5)*2.1*uDpr;
  vec2 u=(px+tr)/uRes; vec4 g=G(u); float pr=g.a; if(g.r<.004) pr=1.;
  float raio=mix(1.9,.75,smoothstep(.04,.75,pr))*uDpr; float conta=0.;
  for(int i=0;i<8;i++){ float a=float(i)*.7854+.39; vec4 k=G(u+vec2(cos(a),sin(a))*raio/uRes);
    float dif=step(.0045,abs(k.r-g.r)); float dn=length(k.gb-g.gb); conta+=max(dif,smoothstep(.16,.34,dn)*step(.004,min(k.r,g.r))); }
  float ink=smoothstep(.1,.46,conta/8.);
  vec2 u2=(px+tr*.4+vec2(1.5,-1.1)*uDpr)/uRes; float id2=G(u2).r; vec4 ce=ceu(px);
  vec3 c=id2<.004?ce.rgb:texture(uCor,u2).rgb;
  float tal=g.r<.004?ce.a:texture(uCor,u).a; ink=max(ink,tal);
  vec4 gr=texture(uGrao,pp/256.), g2=texture(uGrao,pp/97.+.31);
  float falha=smoothstep(.80,.97,gr.r*.55+g2.g*.45);
  ink*=1.-falha*.55;
  c=mix(c,vec3(1.,.985,.94),smoothstep(.86,1.,g2.b*.6+gr.b*.4)*.5*(1.-uNoite*.75));
  c+=(gr.a-.5)*.028;
  o=vec4(mix(c,uTinta*(1.-uNoite*.35),ink),1.);
}` });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const q = new T.Mesh(g, m); q.frustumCulled = false; const cena = new T.Scene(); cena.add(q); return cena;
}
