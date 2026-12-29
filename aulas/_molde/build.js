const fs=require('fs'),path=require('path'),M=fs.globSync(['/root/.claude/skills/synced/*/site-aula/modelo','/root/.claude/plugins/synced/*/site-aula/skills/site-aula/modelo'])[0];
const src=fs.readFileSync(M+'/src.html','utf8'),L=src.split('\n'),at=(t,f=0)=>{const i=L.findIndex((l,j)=>j>=f&&l.includes(t));if(i<0)throw Error('não achei '+t);return i};
const seg=(a,b)=>L.slice(a,b).join('\n');
const rep=(s,a,b)=>{if(!s.includes(a))throw Error('sem trecho: '+a.slice(0,60));return s.replace(a,()=>b)};
const head=seg(0,at('</style>')),chrome=seg(at('</main>')+1,at('<script>{')),js=at('<script>{'),q=at('/* ===== QUIZ'),
 pre=seg(js+1,q),dk=at("const deck=$('#deck')"),it=at('/* ===== INTERAÇÕES'),gl=at('const LAND='),gf=at('globe($(\'[data-globe=capa]\')'),hh=at('const h=()=>{const m=');
let P=rep(pre,"sessionStorage.lobao||","sessionStorage[KEY]||");P=rep(P,"sessionStorage.lobao=","sessionStorage[KEY]=");
let D=seg(dk,it);
const tl=D.split('\n').findIndex(l=>l.startsWith('const TIPS='));{const a=D.split('\n');a[tl]="const TIPS=[...A.tips,...Q.map(q=>q.d),'Obrigado pela companhia! Compartilhe a aula com a turma.'];";D=a.join('\n')}
{const a=D.split('\n'),i=a.findIndex(l=>l.startsWith("$('#src').innerHTML="));a[i]="$('#src').innerHTML=A.fontes.map(f=>`<li><a href=\"${f[1]}\" target=\"_blank\" rel=\"noopener\">${f[0]}</a></li>`).join('');";D=a.join('\n')}
D=D.replace(/im\(\['job-offers'[^\]]*\]\[n\]\)/,'im(q.i)');
D=rep(D,'go(30+ +b','go(QI+ +b');D=rep(D,"close();go(30)}","close();go(QI)}");D=rep(D,'f<10?','f<Q.length?');D=rep(D,'c==10?','c==Q.length?');D=rep(D,'if(c>=6)','if(c>=Q.length*.6)');
D=D.replace(/\['Criar empregos'[^\]]*\]/,'A.voto.o.map(o=>o[1])');
D=rep(D,'O futuro não vem pronto','${A.fim.h}');D=rep(D,'A tecnologia abre caminhos. Quem escolhe a direção somos nós: na escola, no trabalho e nas decisões do país.','${A.fim.p}');D=rep(D,'qual habilidade que uma máquina não tem você vai treinar esta semana?','${A.fim.casa}');
const G=seg(gl,gf),end=seg(hh,L.length).replace(/;Object[\s\S]{0}/,'');
const css=fs.readFileSync('extra.css','utf8'),b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(f).toString('base64');
const SV='/tmp/undraw-cache/node_modules/undraw-svg/svgs/',COR={1:'#007a99',2:'#c4161c',3:'#f0b400',4:'#0b7a34',5:'#59636a'};
const POS=[[1,3,0,4,2,3,1,4,0,2],[2,0,4,1,3,0,2,3,4,1],[4,1,2,0,3,1,4,2,3,0],[3,2,1,4,0,2,3,0,1,4]];
const ids=process.argv.slice(2);const all=fs.readdirSync('c').filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)).sort();
for(const id of ids.length?ids:all){delete require.cache[path.resolve('c/'+id+'.js')];const A=require(path.resolve('c/'+id+'.js'));A.id=id;const w=[];
 // imagens usadas, cada uma na cor do capítulo
 const use={},add=(n,c)=>{if(n&&!use[n])use[n]=c};A.voto.o.forEach(o=>add(o[2],1));A.cap.forEach((c,i)=>add(c[2],i+1));
 const FT=fs.existsSync(`f/${id}/fotos.json`)?JSON.parse(fs.readFileSync(`f/${id}/fotos.json`)):{};
 A.s.forEach((cp,c)=>cp.forEach((s,j)=>{if(!j)return;if(!['pk','tl','sl','gl','dg'].includes(s.k)&&!s.il&&!s.ft)w.push('sem imagem: '+s.h);add(s.il,c+1);if(['pk','tl','sl'].includes(s.k))s.it.forEach(t=>add(t[s.k=='tl'?4:3],c+1))}));
 const pos=POS[all.indexOf(id)%4];A.q.forEach((q,n)=>{add(q.i,+q.c[1]);q.ok=pos[n%10];const c=q.a[0],r=q.a.slice(1);if(q.a.length!=5)w.push('questão '+(n+1)+' com '+q.a.length);r.splice(q.ok,0,c);q.a=r;q.L=Math.max(...r.filter(x=>x!=c).map(x=>x[0].length))<c[0].length});
 const mais=A.q.filter(q=>q.L).length;if(mais>5)w.push('certa é a mais longa em '+mais);A.q.forEach(q=>delete q.L);add('celebration',3);
 const IMG={};for(const[n,c]of Object.entries(use)){if(FT[n])continue;const f=SV+n+'.svg';if(!fs.existsSync(f)){w.push('ilustração não existe: '+n);continue}IMG[n]='data:image/svg+xml;base64,'+Buffer.from(fs.readFileSync(f,'utf8').replace(/#6c63ff|currentColor/gi,COR[c])).toString('base64')}
 const F={};for(const[n,d]of Object.entries(FT))F[n]=[b64(`f/${id}/${n}.webp`,'image/webp'),...d];
 if(A.jogo)A.jimg=b64(fs.existsSync(`f/${id}/jogo.webp`)?`f/${id}/jogo.webp`:'jogo.webp','image/webp');
 let ns=A.s.flat().length+4+(A.vid?1:0)+(A.jogo?1:0),tot=ns+A.q.length+1;
 let h=head.replace(/<title>.*<\/title>/,`<title>${A.t} | Professor Lobão</title>`).replace(/<meta name="claude:search"[^>]*>/,`<meta name="description" content="${A.desc}">\n<meta property="og:title" content="${A.t}">\n<meta property="og:description" content="${A.desc}">\n<meta property="og:image" content="https://lobaounifan-a11y.github.io/img/${id}.webp">`);
 const jq=JSON.stringify(A.q).replace(/<\//g,'<\\/'),ja=JSON.stringify({...A,q:undefined}).replace(/<\//g,'<\\/');
 let o=h+'\n'+css+'</style></head><body>\n<main id="deck" aria-label="Slides"></main>\n'+chrome.replace(/1 \/ 41/,'1 / '+tot)+'\n<script>{\nconst A='+ja+',KEY="lobao_'+id+'";\n'+P+fs.readFileSync('render.js','utf8')+'const Q='+jq+';\n'+D+G+'\n'+fs.readFileSync('fim.js','utf8')+end;
 for(const[k,v]of Object.entries({LOGO:b64(__dirname+'/logo-novo.webp','image/webp'),AV:b64(M+'/assets/avatar.webp','image/webp'),BU:b64(M+'/assets/avatar-busto.webp','image/webp'),IMG:JSON.stringify(IMG),FOTO:JSON.stringify(F).replace(/<\//g,'<\\/'),LAND:fs.readFileSync(M+'/assets/land.json','utf8')}))o=o.split('@@'+k+'@@').join(v);
 if(!A.so)o=require('./dois.js')(o);
 fs.mkdirSync('out/'+id,{recursive:true});fs.writeFileSync(`out/${id}/index.html`,o);
 console.log(id,ns+' slides +',A.q.length,'q + fim',Math.round(o.length/1024)+'KB',w.length?'\n  '+w.join('\n  '):'');}
