const LUM={"traseu-magura": "ddeedeeeddcbddddddcacba9bccccb768866666777546655444555434434444444224344333442134444333344444444344444444433", "pestera": "78989bcdcddd99bdccbddc9a6567657776667868998878748766776675329954574431118a72339563117a7553668665888788888887", "erou": "babbbaaaaaaaabbbbbcbaabccbbaabaaaaaa999888899999887877776766778988787776777778887443557687654223145243344333", "cap-tarife": "bbbbbbbbbbbbccccccccbbb9bb9abcba888788877a988754666678754443554554343662554434655455454465445766444345456666", "cap-galerie": "eeeddddbcbaadddc77cbaa98bbb765687665787654476555666544454544444433353434344221343344443121344444433234444433", "cap-trasee": "4344767359a9444434322686444445243454444444244432444444434554444444454444444444454444444444446444444444446444", "erou-drum": "222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222", "fundata": "79aaa9987432379956653222334433322222234443322222433233222222333332221122323333222221223233333221111211222232", "cap-intrebari": "ccddddeedeeeabbbbbbbbbbb777677778888554555665667544454455555554555544445544444445444344343444452333344443444", "cap-contact": "99999aaabbaaa9aaaabdddcc96abbccdcccc55abcbbbbabb323499988899222467556677444344344344344454333443544455444332", "craiului": "ccdeeededcbacdca9bddcbbbbbba99867889766655555555444434444444233323333334333333323333333333333333444444455544", "moieciu": "567787856763457878776665554576665655655545554425999798764114767666777434777567868766665357756678355434566788", "traseu-pestera": "777778889999688888899aaa3675998aaccc33457759aa9a444443246556444443444333444444444433344444544333334443454433", "final": "999999999999aaaaabaaaaaabbbaaabbaaa99988899a9887666665688766455555575443444444332344444433345534444334543435", "bucegi": "8888999aaababcccccccccccccbccbbcccccabbccccbcccc888899889988666669437677666666223454666544455544543444444334", "buggy-padure": "24a874322322339864444322358754233322348654341431357676334531357521124533354111323313344123132233334443344332", "valea": "788999999999456667786666456554666665566555566655356656654444455454444444355652233446665665353444887788877666", "buggy-2": "bccddddddcccccddba9aadcccddddb9b9bdccdcab54236cccd85533456ccd8321213536de5274335868eeb89635addeedddddcddeede", "cap-flota": "133696434432233695433232233675423231133677754451133673212432233642132522224512222223234522222333334454444332", "grup": "11124a942332122248742432123246633442123344322332123353222432123111222442232122324354233223223343233344444421", "cap-oferte": "544335536633435675555666575554577766445655676666467766568763777666766433887745664652888876663223888776424555", "pasune": "999a99889999999a997999996799987878ba677899885569887689983357988877888777989988678888888888877888778888887688", "panorama": "888887876666999998887778989aaaa9aa997778aaaaaaaa333335555555443224443232554432222454554666677778656667788888", "erou-padure": "31133a842332321338744432322348642332421337543242321347763452321347312343322344113323322343232223332334434432", "traseu-fundata": "aaaaaaaaaaa9bbbbcbbbbba999889a988865555667644453554434554554444454446665434456655653667776556442775777654334", "despre-actiune": "1226a7433322133596444332233685424232233675433241133677633541233662122533224521132423223422322233334454344332", "buggy-4": "bcccdddddccbccddddccdddccddbb9778ddccddab5545bddcd94532326cdcc42121234cdea175246a5deed99759bddeedddddddddddd", "iarna": "565a7669c748486675447946ac7bcbba779dbaddcdccc8788acddddddda8887a9aaabbc8aacaa99997baddddddddb359dddddddddddd", "atv": "cdddddddcccbddddcdd9dccbdddd8a84bdccddd874555accddb5434259cbcc82211326ddde41522356eeee638543adeeddcba999ddee", "magura": "babbaaaaaaaabbbbbbcbaabbcbaaabaaaaaa999888899999887877776766779887778777787778888644657787755322364344344333", "cap-despre": "88338aba77cb4643bab958bc2345878636ab443345663237444434432225444455424245444444425434444444325444444444443435"};

{
// Numărul firmei, cu prefix și fără +, de forma 407XXXXXXXX. Gol = WhatsApp întreabă cui trimiți.
const nr="";
const $=i=>document.getElementById(i),wa=t=>'https://wa.me/'+nr+'?text='+encodeURIComponent(t);
// Engleza: textele vin din dicționarul EN; ce nu e acolo rămâne în română.
const en=document.documentElement.lang==='en',T=t=>t;
const limba=()=>{
document.querySelectorAll('[data-mesaj]').forEach(a=>{const v=a.closest('.vehicul');a.href=wa(T(a.dataset.mesaj)+(v?v.dataset.nume:''));a.target='_blank';a.rel='noopener'});if($('calc'))calc();if($('vouch'))vouch()};
if($('rec')){const c=$('rec'),n=c.children.length,k=()=>Math.round(c.scrollLeft/(c.clientWidth+16)),du=d=>c.scrollTo({left:(k()+d+n)%n*(c.clientWidth+16),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});$('rec-in').onclick=()=>du(-1);$('rec-ur').onclick=()=>du(1);c.addEventListener('scroll',()=>{$('rec-nr').textContent=k()+1+' / '+n},{passive:true})}
const pagini=[...document.querySelectorAll('[data-pag]')],antet=document.querySelector('.antet');
const inchide=()=>{antet.classList.remove('deschis');$('meniu').setAttribute('aria-expanded','false')};
const lum=(x,y)=>{let k=1;for(const e of document.elementsFromPoint(x,y)){if(antet.contains(e)||e.closest('.wa'))continue;
if(e.closest('.cap,.verde,.padure,.subsol,.voucher'))return 0;
const g=e.tagName==='IMG'&&LUM[(e.getAttribute('src')||'').split('/').pop().split('.')[0]];
if(g){const b=e.getBoundingClientRect(),w=e.naturalWidth||4,h=e.naturalHeight||3,z=Math.max(b.width/w,b.height/h),u=.5+(x-b.left-b.width/2)/(w*z),v=.5+(y-b.top-b.height/2)/(h*z),c=(t,n)=>Math.min(n-1,Math.max(0,Math.floor(t*n)));return k*parseInt(g[c(v,9)*12+c(u,12)],16)/15}
if(e.closest('.panou'))k=.65;
const m=getComputedStyle(e).backgroundColor.match(/[0-9.]+/g)||[];if(m.length===3||m[3]>.5)return k*(.3*m[0]+.59*m[1]+.11*m[2])/255}return 1};
const zona=(el,p)=>{const b=el.getBoundingClientRect(),y=b.top+b.height/2;el.classList.toggle('pe-inchis',p.reduce((s,q)=>s+lum(b.left+b.width*q,y),0)/p.length<.58)};
const bara=()=>{antet.classList.toggle('jos-pe',scrollY>40);zona(antet.querySelector('.sigla'),[.4,.6,.8,.96]);zona($('limba'),[.2,.5,.8]);zona($('meniu').querySelector('b'),[.05,.35,.65,.95]);zona($('meniu').querySelector('span'),[.1,.5,.9])};addEventListener('load',()=>bara(),true);addEventListener('resize',()=>bara());addEventListener('scroll',bara,{passive:true});
const desfa=b=>document.querySelectorAll('.m-rand button').forEach(x=>{const y=x===b;x.setAttribute('aria-expanded',y);x.parentNode.classList.toggle('desfacut',y)});
const arata=()=>{const p=pagini[0],loc=location.hash.slice(1);
document.querySelectorAll('.antet nav a[href]').forEach(a=>a.pathname===location.pathname&&a.hash===location.hash?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
document.querySelectorAll('.m-rand').forEach(x=>x.classList.toggle('aici',x.dataset.p===p.dataset.pag));desfa(document.querySelector('.m-rand.aici button'));
const t=loc&&p.querySelector('[data-loc="'+CSS.escape(loc)+'"]');inchide();if(t)scrollTo(0,t.getBoundingClientRect().top+scrollY-110);bara()};
const casa=pagini[0].dataset.pag==='acasa'?pagini[0]:Object.assign(document.createElement('main'),{hidden:true}),putin=matchMedia('(prefers-reduced-motion:reduce)');
{const v=new Set(),b=document.querySelector('.site .wa'),o=new IntersectionObserver(l=>{l.forEach(x=>x.isIntersecting?v.add(x.target):v.delete(x.target));b.classList.toggle('ascuns',v.size>0)});document.querySelectorAll('main .buton[data-mesaj],main form .buton').forEach(e=>o.observe(e))}
{const f=$('film');if(f&&!putin.matches&&!navigator.connection?.saveData){f.onplaying=()=>f.classList.add('gata');new IntersectionObserver(([e])=>{if(e.isIntersecting&&!putin.matches){if(!f.src)f.src=innerWidth>860?'/erou-drum.mp4':'/erou-drum-mic.mp4';f.play().catch(()=>{})}else f.pause()}).observe(f)}}
if(!putin.matches&&'IntersectionObserver' in window&&CSS.supports('translate','0 1px')){
const q=t=>[...casa.querySelectorAll(t)],vt=CSS.supports('animation-timeline','view()'),pan=vt?[]:q('.panou');
document.querySelector('.site').classList.add('misca');
const plx=q('.tema>img'),plut=q('.duo>img,.doua>img');plx.forEach(e=>e.classList.add('plx'));plut.forEach(e=>e.classList.add('plut'));
const ap=q('.banda h2,.banda .intro,.masina,.tema,.extra>a,.pasi li,.duo,.doua details');
ap.forEach(e=>{e.classList.add('apare');const f=[...e.parentNode.children].filter(x=>x.classList.contains('apare'));e.style.setProperty('--d0',Math.min(f.length-1,3)*.11+'s')});
const cr=[...document.querySelectorAll('.creasta')],dru=[...document.querySelectorAll('.drum')];
const io=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;const e=x.target;io.unobserve(e);e.classList.add('vazut');if(e.classList.contains('apare'))setTimeout(()=>e.classList.remove('apare','vazut'),1700)}),{rootMargin:'0px 0px -9% 0px'});
ap.forEach(e=>io.observe(e));
let y=scrollY,mers=0;
const pas=()=>{const d=scrollY-y;y=Math.abs(d)<.4||Math.abs(d)>1600?scrollY:y+d*.14;const dif=scrollY-y,H=innerHeight;
const rest=document.documentElement.scrollHeight-H-scrollY;cr.forEach(e=>{if(!e.offsetParent)return;const t=e.getBoundingClientRect().bottom+dif,a=H*.98,z=Math.max(H*.58,Math.min(a-60,e.getBoundingClientRect().bottom-rest)),k=Math.min(1,Math.max(0,(a-t)/(a-z)));e.style.setProperty('--r',(100-100*k*(2-k)).toFixed(2)+'%')});
dru.forEach(e=>{if(!e.offsetParent)return;const b=e.getBoundingClientRect(),a=H*.9,z=H*.5-b.height,k=Math.min(1,Math.max(0,(a-b.top-dif)/(a-z)));e.style.setProperty('--d',(1-k).toFixed(4))});
if(!casa.hidden){const lat=innerWidth>860;
if(!vt&&lat){const pune=(e,v)=>e.style.setProperty('--y',v+'px');pan.forEach(e=>{const t=e.getBoundingClientRect().top;if(Math.abs(t)<=H){pune(e.children[0],-t*.6);pune(e.children[1],-t)}});
const er=casa.querySelector('.erou'),v=lat?Math.min(Math.max(scrollY,0),er.offsetHeight):0;er.children[0].style.translate='0 '+v*.6+'px';er.children[1].style.translate='0 '+v+'px'}
const muta=(e,i,f)=>{const p=e.parentNode.getBoundingClientRect();if(p.bottom<-200||p.top>H+200)return;const c=Math.max(-1,Math.min(1,(p.top+dif+p.height/2-H/2)/((H+p.height)/2)));e.style.setProperty('--y',f(c,i,e))};

plx.forEach((e,i)=>muta(e,i,(c,i,e)=>(-c*e.offsetHeight*.075).toFixed(1)+'px'));
plut.forEach((e,i)=>muta(e,i,(c,i)=>(c*(i%2?-1:1)*(lat?46:18)).toFixed(1)+'px'))}
if(Math.abs(dif)>=.4)requestAnimationFrame(pas);else mers=0};
const porneste=()=>{if(!mers){mers=1;requestAnimationFrame(pas)}};
addEventListener('scroll',porneste,{passive:true});addEventListener('resize',porneste);addEventListener('hashchange',porneste);porneste()}
addEventListener('hashchange',arata);arata();
$('meniu').addEventListener('click',()=>$('meniu').setAttribute('aria-expanded',antet.classList.toggle('deschis')));
addEventListener('click',e=>{if(e.target.id==='umbra'||e.target.closest('.antet nav a,.antet .sigla'))inchide();const a=e.target.closest('.antet nav a[href]');if(a&&a.hash===location.hash)arata();const b=e.target.closest('.m-rand button');if(b)desfa(b.getAttribute('aria-expanded')==='true'?null:b)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&antet.classList.contains('deschis')){inchide();$('meniu').focus()}});
const red={1:1,2:.9,3:13/15,4:.8},nrv=()=>Math.min(12,Math.max(1,Math.floor(+$('c-nr').value)||1)),tot=()=>Math.round($('c-veh').value*$('c-ore').value*red[$('c-ore').value]*nrv());
const calc=()=>{const v=$('c-veh'),f=['atv','buggy-2','buggy-4'][v.selectedIndex];if(!$('c-poza').src.endsWith(f+'.jpg'))$('c-poza').src='/'+f+'.jpg';$('c-poza').alt=v.selectedOptions[0].text;$('c-tot').textContent=tot()+' lei'};
$('calc')?.addEventListener('input',calc);
const vouch=()=>{$('v-val').textContent=$('v-suma').value+' lei';$('v-cui').textContent=(en?'For ':'Pentru ')+($('v-nume').value.trim()||'...')};$('vouch')?.addEventListener('input',vouch);
const D=$('demo-firma'),NUME="ATVROMANIA";let demo='';try{demo=localStorage.firma||''}catch{}
const titlu=document.title,marca=[...document.querySelectorAll('.nume')].map(x=>[x,x.innerHTML]),baza=document.querySelector('.site').classList.contains('alt-nume');
const numeF=()=>{marca.forEach(([x,m])=>demo?x.textContent=demo:x.innerHTML=m);document.title=demo?titlu.replace(NUME,()=>demo):titlu;document.querySelector('.site').classList.toggle('alt-nume',baza||!!demo)};numeF();
if(D){D.value=demo;D.addEventListener('input',()=>{demo=D.value.trim();numeF();try{localStorage.firma=demo}catch{}})}
limba();
const trimite=t=>{const a=document.createElement('a');a.href=wa(t);a.target='_blank';a.rel='noopener';a.click()};
$('vouch')?.addEventListener('submit',e=>{e.preventDefault();const s=$('v-suma').value,n=$('v-nume').value.trim();trimite(en?`Hi! I would like a ${s} lei gift voucher${n?' for '+n:''}.`:`Bună! Aș vrea un voucher cadou de ${s} lei${n?', pentru '+n:''}.`)});
$('calc')?.addEventListener('submit',e=>{e.preventDefault();const o=i=>$(i).selectedOptions[0].text,z=$('c-zi').value.split('-').reverse().join('.');
trimite(en?`Hi! I would like ${nrv()} x ${o('c-veh')}, ${o('c-ore')}${z?', on '+z:''}. Estimated total: ${tot()} lei.`:`Bună! Aș vrea ${nrv()} x ${o('c-veh')}, ${o('c-ore')}${z?', pe '+z:''}. Total estimat: ${tot()} lei.`)});
}