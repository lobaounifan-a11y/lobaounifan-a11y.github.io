"""Mapas do Brasil para slides 'dg' (640x270). Uso: python3 mapa-brasil.py uf.json > mapa-brasil.json (uf.json vem da skill noticia-mais-geo)"""
import json,sys
U=json.load(open(sys.argv[1]));K=6.7
P=lambda a,b:(round(50+(a+74)*K,1),round(4+(5.3-b)*K,1))
def pol(uf):
    g=U[uf];o=[]
    def an(x):
        if isinstance(x[0][0],(int,float)): o.append('M'+'L'.join('%s %s'%P(*p[:2]) for p in x)+'z')
        else: [an(y) for y in x]
    an(g);return ''.join(o)
R={'N':'AC AM AP PA RO RR TO','S':'ES MG RJ SP','C':'DF GO MT MS'}
F='<path d="%s" fill="#dfe7ea" stroke="#fff" stroke-width=".8"/>'%''.join(pol(u) for u in U)
reg=lambda r,c:'<path d="%s" fill="%s" stroke="#fff" stroke-width=".8"/>'%(''.join(pol(u) for u in R[r].split() if u in U),c)
C=[('São Paulo',-46.63,-23.55,11.91),('Rio de Janeiro',-43.2,-22.9,6.73),('Brasília',-47.9,-15.8,3.01),('Fortaleza',-38.5,-3.7,2.58),('Salvador',-38.5,-12.97,2.56),('BH',-43.94,-19.9,2.42),('Manaus',-60,-3.1,2.33),('Curitiba',-49.3,-25.4,1.83),('Recife',-34.9,-8.05,1.59),('Goiânia',-49.25,-16.7,1.51),('Belém',-48.5,-1.45,1.4),('Porto Alegre',-51.2,-30,1.39),('Guarulhos',-46.4,-23.3,1.35),('Campinas',-47.06,-22.9,1.19),('São Luís',-44.3,-2.5,1.09)]
D=lambda a,b,r,c:'<circle cx="%s" cy="%s" r="%.1f" fill="%s" fill-opacity=".85" stroke="#fff"/>'%(*P(a,b),r,c)
T=lambda c,g,*l:'<text x="360" y="105" style="font-size:30px;fill:%s">%s</text>'%(c,g)+''.join('<text x="360" y="%d" style="font-size:17px;fill:#23282d">%s</text>'%(135+i*25,x) for i,x in enumerate(l))
G=lambda i,s:'<g data-e="%s">%s</g>'%(i,s)
vm,az,vd='#c4161c','#007a99','#0b7a34'
cs=lambda n:''.join(D(a,b,2.6*p**.5+1.5,vm) for _,a,b,p in C[:n])
a=F+G('0',T('#23282d','5.571 municípios','214,2 milhões de pessoas'))+G('1',cs(15)+T(vm,'15 municípios','42,9 milhões de pessoas','1 em cada 5 brasileiros'))+G('2',cs(5)+T(vm,'5 municípios','26,8 milhões de pessoas','1 em cada 8 brasileiros'))
b=F+G('0',reg('N',vd)+T(vd,'Norte','45,2% do território','4,5 habitantes por km²'))+G('1',reg('S',vm)+T(vm,'Sudeste','10,9% do território','91,8 habitantes por km²'))+G('2',reg('C','#f0b400')+T('#7a5a00','Centro-Oeste','18,9% do território','10,1 habitantes por km²'))
X={n:(x,y) for n,x,y,_ in C};M=[X[n] for n in ('Fortaleza','Salvador','BH','Manaus','Curitiba','Recife','Goiânia','Belém','Porto Alegre','Campinas')]+[(-48.55,-27.6),(-40.3,-20.3)]
c=F+G('0',D(*X['São Paulo'],11,vm)+T(vm,'São Paulo','grande metrópole nacional'))+G('1',D(*X['Rio de Janeiro'],8,az)+D(*X['Brasília'],8,az)+T(az,'Rio e Brasília','metrópoles nacionais'))+G('2',''.join(D(x,y,5,vd) for x,y in M)+T(vd,'12 metrópoles','entre elas Goiânia, Campinas,','Florianópolis e Vitória'))
print(json.dumps({'a':a,'b':b,'c':c},ensure_ascii=False))
