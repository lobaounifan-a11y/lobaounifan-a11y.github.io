/* ===== LIGA AS INTERAÇÕES ===== */
S.forEach((s,i)=>INI[i]&&INI[i](s));
{const O=A.voto.o,C=['var(--g)','var(--r)','var(--y)'],b=$('#vote');b.innerHTML=O.map((o,i)=>`<button style="--q:${C[i]}">${im(o[2])}<b>0</b><span>${o[0]}</span></button>`).join('');
const d=()=>{const t=st.v.reduce((a,c)=>a+c,0);$$('button',b).forEach((e,i)=>{e.style.setProperty('--h',t?st.v[i]/t*100+'%':'0%');$('b',e).textContent=st.v[i]});$('#vt').textContent=t?`${t} ${t==1?'voto':'votos'}`:'Nenhum voto ainda'};
$$('button',b).forEach((e,i)=>e.onclick=()=>{st.v[i]++;save();beep(440+i*110);d()});$('#vz').onclick=()=>{st.v=[0,0,0];save();d()};d()}
$('#road').innerHTML=A.cap.map((r,i)=>`<button class="c${i+1} a" style="--i:${i}"><span class="card">${im(r[2])}</span><h3>${r[0]}</h3><p>${r[1]}</p></button>`).join('');$$('#road button').forEach((b,i)=>b.onclick=()=>go(A.go[i]));
/* vídeo: só carrega quando a pessoa toca, e para ao trocar de slide */
{const v=$('#vid');if(v){const base=()=>{v.innerHTML='<button aria-label="Tocar o vídeo"><svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z"/></svg>Tocar o vídeo</button>';$('button',v).onclick=()=>{v.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${A.vid.id}?autoplay=1&rel=0&playsinline=1" title="Vídeo do canal Mais Geo" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`}};base();const s=v.closest('.s');new MutationObserver(()=>{if(!s.classList.contains('on')&&$('iframe',v))base()}).observe(s,{attributes:true,attributeFilter:['class']})}}
globe($('[data-globe=capa]'),{spin:1,pts:A.pts});
