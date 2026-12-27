/* Põe os dois professores (Rocha e Lobão) na aula: imagens, nomes e tamanhos.
   O build.js chama isto em toda aula que não tenha `so:1` no conteúdo.
   Para aplicar em uma aula pronta: node dois.js ../nome-da-aula/index.html */
const fs=require('fs'),u=f=>'data:image/webp;base64,'+fs.readFileSync(__dirname+'/'+f).toString('base64');
const CSS=`/* dois professores */
.full{background-size:contain}
#capa .full,.op .full{right:1.5vw;bottom:0;height:auto;width:min(47vw,92vh);aspect-ratio:1027/598;translate:none}
.fin .full{width:min(40vw,80vh)}.fest{display:none}
@media(min-aspect-ratio:6/5){.op .disc{right:-3vw}}
#capa canvas{translate:0 -9vh}
.duo .pv{flex:1.5}#tipb{background:#fff var(--ro) 50% 50%/100% no-repeat}
.res{grid-template-columns:17rem minmax(0,1fr)}.res .full{height:10rem;align-self:center}
@media(max-aspect-ratio:6/5){#capa .full,.op .full{right:50%;translate:50% 0;bottom:0;height:auto;width:min(94vw,62vh)}.fin .full{width:min(80vw,40vh)}#capa canvas{translate:50% -8vh}.res{grid-template-columns:minmax(0,1fr)}}
@media(max-aspect-ratio:6/5) and (min-height:800px){#fim .full{display:block;width:min(80vw,40vh)}}
`;
module.exports=o=>{
 if(o.includes('/* dois professores */'))o=o.replace(/\/\* dois professores \*\/[\s\S]*?(?=<\/style><\/head>)/,()=>CSS);
 else{const n=o.split('</style></head>').length-1;if(n!=1)throw Error('fim do estilo: '+n);o=o.replace('</style></head>',()=>CSS+'</style></head>')}
 const a=/R\.style\.setProperty\('--av',.*$/m;if(!a.test(o))throw Error('sem --av');
 o=o.replace(a,()=>`R.style.setProperty('--av','url("${u('dupla.webp')}")');R.style.setProperty('--bu','var(--av)');R.style.setProperty('--ro','url("${u('rostos.webp')}")');`);
 /* a dupla chega até a borda: tocar ali continua avançando o slide */
 o=o.replace("$$('.av').forEach(b=>b.onclick=()=>{cls(",()=>"$$('.av').forEach(b=>b.onclick=e=>{if(e.clientX/innerWidth>.85&&b.matches('.full'))return step(1);cls(");
 if(!o.includes("b.matches('.full'))return step(1)"))throw Error('sem clique do avatar');
 for(const[x,y]of[['<b>Professor Lobão</b>','<b>Professores Rocha e Lobão</b>'],['Professor Lobão: ouvir a dica','Professores Rocha e Lobão: ouvir a dica'],['Aula interativa do Professor Lobão','Aula interativa dos professores Rocha e Lobão'],['próxima! Professor Lobão','próxima! Professores Rocha e Lobão'],['| Professor Lobão</title>','| Mais Geo</title>'],['Dica do professor"','Dica dos professores"'],['uma pista ao professor"','uma pista aos professores"']])o=o.split(x).join(y);
 return o};
if(require.main===module)for(const f of process.argv.slice(2))fs.writeFileSync(f,module.exports(fs.readFileSync(f,'utf8')));
