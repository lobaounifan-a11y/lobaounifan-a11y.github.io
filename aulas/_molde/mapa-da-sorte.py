"""Mapas da aula mapa-da-sorte (640x270). Uso: python3 mapa-da-sorte.py uf.json > mapa-da-sorte.json (uf.json vem da skill noticia-mais-geo)
n: apostas vencedoras da Mega da Virada por UF, 2009 a 2025 (lista da Caixa, via ValorFinal). p: milhões de habitantes, IBGE 2026."""
import json,sys
U=json.load(open(sys.argv[1]));K=6.7
P=lambda a,b:(round(50+(a+74)*K,1),round(4+(5.3-b)*K,1))
n=dict(SP=21,MG=14,BA=13,PR=11,RJ=10,DF=6,PA=5,MS=5,ES=5,CE=3,SC=3,GO=3,MA=3,AL=2,MT=2,PB=2,RS=2,AC=1,AM=1,PE=1,SE=1)
p=dict(SP=46.18,MG=21.46,RJ=17.23,BA=14.89,PR=11.95,RS=11.23,PE=9.58,CE=9.30,PA=8.76,SC=8.31,GO=7.50,MA=7.02,AM=4.36,PB=4.18,ES=4.15,MT=3.95,RN=3.46,PI=3.39,AL=3.22,DF=3.01,MS=2.95,SE=2.31,RO=1.76,TO=1.60,AC=.89,AP=.81,RR=.76)
def pol(uf):
    o=[]
    def an(x):
        if isinstance(x[0][0],(int,float)):
            if x[0][0]<-34.2:o.append('M'+'L'.join('%s %s'%P(*q[:2]) for q in x)+'z')
        else:[an(y) for y in x]
    an(U[uf]);return ''.join(o)
D={u:pol(u) for u in U}
cor=lambda a,b,u:'#'+''.join('%02x'%round(x+(y-x)*u) for x,y in zip(a,b))
def mapa(v,mx,a,b,e=.5):
    o=''
    for u in [x for x in U if x!='DF']+['DF']:
        q=v.get(u,0);o+='<use href="#@%s" fill="%s" stroke="#fff" stroke-width=".8"/>'%(u,cor(a,b,(q/mx)**e) if q else '#e6ebee')
    return o
T=lambda c,g,*l:'<text x="350" y="100" style="font-size:28px;fill:%s">%s</text>'%(c,g)+''.join('<text x="350" y="%d" style="font-size:17px;fill:#23282d">%s</text>'%(130+i*25,x) for i,x in enumerate(l))
G=lambda i,s:'<g data-e="%s">%s</g>'%(i,s)
R=((255,226,170),(196,22,28));A=((214,232,242),(0,90,120));V=((222,240,226),(11,122,52))
am=mapa(n,21,*R);pm=mapa(p,46.2,*A);tx=mapa({u:n[u]/p[u] for u in n},2,*V,e=.8)
a=G('0',am+T('#c4161c','Total de apostas','SP 21, MG 14, BA 13','PR 11, RJ 10, GO 3'))+G('1',pm+T('#007a99','População','SP 46,2 milhões','MG 21,5 milhões','RJ 17,2 milhões'))
b=G('0',am+T('#c4161c','Total: SP lidera','21 apostas vencedoras','Mapa do número absoluto'))+G('1',tx+T('#0b7a34','Por milhão: DF lidera','DF 1,99, MS 1,70, ES 1,20','Brasil 0,53, SP 0,45, GO 0,40'))
import math
C=dict(SP=(-48.8,-22.3),MG=(-44.8,-18.6),BA=(-41.8,-12.4),PR=(-51.6,-24.6),RJ=(-42.8,-22.3),DF=(-47.8,-15.8),PA=(-52.5,-4),MS=(-54.7,-20.5),ES=(-40.6,-19.6),CE=(-39.5,-5.2),SC=(-50.5,-27.2),GO=(-50.3,-16.3),MA=(-45.3,-5),AL=(-36.6,-9.6),MT=(-56,-13),PB=(-36.8,-7.1),RS=(-53.3,-29.6),AC=(-70.5,-9.2),AM=(-64.5,-4.5),PE=(-38,-8.4),SE=(-37.4,-10.6))
cinza=''.join('<use href="#@%s" fill="#e6ebee" stroke="#fff" stroke-width=".8"/>'%u for u in U)
bol=''.join('<circle cx="%s" cy="%s" r="%.1f" fill="#c4161c" fill-opacity=".8" stroke="#fff"/>'%(*P(*C[u]),3.6*math.sqrt(n[u])) for u in sorted(n,key=lambda u:-n[u]))
c=G('0',cinza+bol+T('#c4161c','Círculo proporcional','Serve para o total.','Círculo maior, número maior.'))+G('1',tx+T('#0b7a34','Mapa coroplético','Serve para a proporção.','Cor mais forte, taxa maior.'))
F=lambda k,x:'<defs>'+''.join('<path id="%s-%s" d="%s"/>'%(k,u,D[u]) for u in D)+'</defs>'+x.replace('#@','#%s-'%k)
print(json.dumps({'a':F('ma',a),'b':F('mb',b),'c':F('mc',c)},ensure_ascii=False))
