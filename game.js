// Insert Coin · Game Studio Tycoon — G13 Interactive
{
const $=s=>document.querySelector(s);
const R=(a,b)=>a+Math.random()*(b-a);
const RI=(a,b)=>Math.floor(R(a,b+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>{n=Math.round(Math.abs(n));return n>=1e9?(n/1e9).toFixed(1)+'B':n>=1e6?(n/1e6).toFixed(n>=1e7?0:1)+'M':n>=1e4?Math.round(n/1e3)+'k':n.toLocaleString('es-MX')};
const $$=n=>(n<0?'-$':'$')+fmt(n);
const uid=()=>Math.random().toString(36).slice(2,9);
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

/* ---------- opciones y audio ---------- */
const CFG=Object.assign({music:true,sfx:true},store.get('ic-cfg')||{});
let AC=null,curMus=null;
function audio(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume()}
function g13Jingle(){if(!AC||!CFG.sfx)return;const t=AC.currentTime+.05,note=(f,st,d,type,v)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t+st);g.gain.setValueAtTime(0,t+st);g.gain.linearRampToValueAtTime(v,t+st+.02);g.gain.exponentialRampToValueAtTime(.0001,t+st+d);o.connect(g);g.connect(AC.destination);o.start(t+st);o.stop(t+st+d+.05)};
 [523,659,784,1047,1319].forEach((f,i)=>note(f,i*.09,.25,'square',.06));[523,659,784,1047].forEach(f=>{note(f,.5,1.6,'triangle',.07);note(f*1.005,.5,1.6,'sawtooth',.012)});note(2093,.55,.5,'sine',.05);note(2637,.75,.6,'sine',.04);note(131,.5,1.2,'triangle',.12);
 const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.6,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)*.25;n.buffer=b;const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=6000;const g=AC.createGain();g.gain.value=.25;n.connect(hp);hp.connect(g);g.connect(AC.destination);n.start(t+.5)}
function drumroll(){if(!AC||!CFG.sfx)return;const t=AC.currentTime;for(let i=0;i<22;i++){const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.05,AC.sampleRate),d=b.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=(Math.random()*2-1)*(1-k/d.length);n.buffer=b;const g=AC.createGain();g.gain.value=.05+i*.006;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900;n.connect(bp);bp.connect(g);g.connect(AC.destination);n.start(t+i*.055)}}
function sfx(kind){if(!CFG.sfx||!AC)return;const seqs={click:[[660,.035,'square',.04]],coin:[[988,.06,'square',.05],[1319,.14,'square',.05]],good:[[523,.09],[659,.09],[784,.09],[1047,.28]],bad:[[330,.14,'triangle',.07],[220,.3,'triangle',.07]],bug:[[160,.07,'sawtooth',.03]],award:[[523,.12],[523,.12],[659,.12],[784,.2],[659,.12],[1047,.4]],hire:[[440,.06],[660,.12]],phase:[[392,.07],[523,.12]],lvl:[[660,.05],[880,.05],[1175,.14]],ach:[[784,.07],[988,.07],[1175,.07],[1568,.25]],launch:[[392,.08],[523,.08],[659,.08],[784,.08],[1047,.35]]};
 let t=AC.currentTime;(seqs[kind]||[]).forEach(([f,d,ty,v])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty||'square';o.frequency.value=f;g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d*.92})}
const MUS=['audio/office.mp3','audio/office.mp3','audio/synth.mp3','audio/epic.mp3'];
function music(which){const T=$('#musTitle'),G=$('#musGame');[T,G].forEach(a=>{a.volume=.45});curMus=which;
 if(which==='game'&&S){const src=MUS[S.office]||MUS[0];if(!G.src.endsWith(src)){G.src=src}}
 const want=which==='title'?T:which==='game'?G:null;[T,G].forEach(a=>{if(a!==want)a.pause()});
 if(want&&CFG.music){const p=want.play();if(p&&p.catch)p.catch(()=>{})}}
function saveCfg(){store.set('ic-cfg',CFG)}

/* ---------- estado ---------- */
let S=null,acc=0,modal=false,sheetKind=null,form=null,offers=null,wiz=null,savedAt=null,ioMsg='',screen='boot',frameT=0,personId=null,ctier=0;
const Q=[];
const year=()=>Math.floor(S.w/48)+1, month=()=>Math.floor(S.w%48/4)+1, wk=()=>S.w%4+1;
const genre=n=>GENRES.find(g=>g[0]===n);
const plats=()=>{const l=PLATS.filter(p=>year()>=p.from&&year()<=p.to);if(S.console&&year()<=S.console.to)l.push(S.console);return l};
const findPlat=n=>PLATS.find(p=>p.n===n)||(S.console&&S.console.n===n?S.console:null)||PLATS[0];
const avgSt=p=>(p.prog+p.dis+p.art+p.aud)/4;
const rankOf=p=>{let r=RANKS[0][1];RANKS.forEach(([t,n])=>{if((p.xpt||0)>=t)r=n});return r};
const country=id=>COUNTRIES.find(c=>c.id===(id||S.country))||COUNTRIES[0];
function market(p){const y=year();if(p.own){const age=y-p.from;return p.peak*Math.min(1,(age+1)/3)*(p.to-y<1?.6:1)}if(p.n==='PC')return Math.min(2.6,.8+.09*y);if(p.n==='Celular')return Math.min(4,1+.25*(y-10));const age=y-p.from;return p.peak*Math.min(1,(age+1)/2)*(p.to-y<2?.55:1)}
function mult(k){const u=S.up,cb=country().b;let m=cb[k]||1;if(k==='gra'){if(u.m2d)m*=1.15;if(u.m3d)m*=1.3;if((S.engTools||[]).includes('mocap'))m*=1.06}if(k==='son'&&u.aud)m*=1.2;if(k==='cre'&&u.junta)m*=1.2;if(k==='div'&&u.fun)m*=1.2;if(k==='out'){if(u.agil)m*=1.1;m*=cb.vel||1}if(k==='bug'&&u.qa)m*=.6;if(k==='out')m*=1+.08*(S.engine||0);const D=S.decor||{};if(k==='cre'&&D.plant)m*=1.03;if(k==='div'&&D.arcade)m*=1.05;if(k==='out'&&D.vend)m*=1.03;if(k==='bug')m*=1-.1*(S.engine||0);return m}
function comboOf(g,t){const k=g+'|'+t;if(CB[k]!=null)return CB[k];let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;const v=h%100;return v<18?0:v<55?1:v<87?2:3}
const look=()=>({skin:pick(LOOK.skin),hair:pick(LOOK.hair),shirt:pick(LOOK.shirt),hs:RI(0,7),acc:Math.random()<.55?0:RI(1,6),cap:pick(LOOK.shirt)});
const hasK=()=>S.staff.some(p=>p.kel);const hasEgg=id=>S.staff.some(p=>p.egg===id);
const genList=()=>[...S.gen,...(hasK()?[KEL_G]:[]),...(hasEgg('glitch')?['Roguelike']:[])], thmList=()=>hasK()?[...S.thm,KEL_T]:S.thm;
const GPOOL=()=>GENRES.filter(g=>!EXCL.includes(g[0])), TPOOL=()=>THEMES.filter(t=>!EXCL.includes(t[0]));
function keltis(){const b=Math.min(99,60+year()*1.5);return {id:'keltis',n:'Kéltis',kel:true,prog:Math.round(b),dis:Math.min(99,Math.round(b+18)),art:Math.min(99,Math.round(b+10)),aud:Math.min(99,Math.round(b+24)),vel:Math.min(99,Math.round(b+8)),lvl:5,sp:'aud',sal:Math.round((5000+year()*400)/100)*100,look:{skin:'#b97a50',hair:'#15100c',shirt:'#2b3350',hs:7,acc:6,mst:1,blz:1},en:100,xp:0,xpt:2000,vac:0}}
const isG13=n=>/^\s*g\s*-?13\s*$/i.test(n||'');
function personName(){const pool=NAMES[Math.random()<.7?country().nm:pick(Object.keys(NAMES))];return pick(pool[0])+' '+pick(pool[1])}
function person(q){const p={id:uid(),n:personName(),lvl:1,look:look(),en:100,xp:0,xpt:0,vac:0};['prog','dis','art','aud'].forEach(k=>p[k]=clamp(Math.round(q+R(-16,14)),5,99));const sp=pick(['prog','dis','art','aud']);p[sp]=clamp(p[sp]+RI(10,22),5,99);p.sp=sp;p.vel=clamp(Math.round(q+R(-15,15)),10,99);const a=(p.prog+p.dis+p.art+p.aud)/4;p.sal=Math.round((1600+a*a*1.9)*R(.55,1.75)/100)*100;p.since=S?S.w:0;return p}
function famous(q){const used=new Set([...S.staff,...(S.cands||[])].map(p=>p.n).concat(S.famUsed||[]));const pool=FAMOUS.filter(f=>!used.has(f[0]));if(!pool.length)return null;const [n,sp]=pick(pool);const p=person(q+12);p.n=n;p.fam=1;p[sp]=clamp(p[sp]+10,5,99);p.sp=sp;const a=(p.prog+p.dis+p.art+p.aud)/4;p.sal=Math.round((1500+a*a*1.9)/100)*100;return p}
function eggPerson(id){const E=EGGS.find(e=>e.id===id),b=Math.min(95,55+year()*1.6),p={id:'egg-'+id,n:E.n,egg:id,lvl:4,look:{...E.look},en:100,xp:0,xpt:1500,vac:0,sp:E.sp,since:S.w};['prog','dis','art','aud'].forEach(k=>p[k]=Math.round(b*R(.8,.95)));p[E.sp]=Math.min(99,Math.round(b+20));p.vel=Math.min(99,Math.round(b+10));p.sal=Math.round((4000+year()*350)/100)*100;return p}
function cands(){const q=20+year()*2.5+Math.log10(S.fans+10)*3+(S.spot>S.w?8:0);S.cands=[0,1,2,3].map(()=>person(q+R(-6,8)));if(year()>=2&&Math.random()<.35){const f=famous(q);if(f){S.cands[3]=f;news(`Rumor: ${f.n} está buscando chamba.`)}}if(!hasK()&&S.games.filter(g=>g.goty).length>=3&&Math.random()<.35){S.cands.unshift(keltis());if(!S.kelSeen){S.kelSeen=1;news('Se rumora que Kéltis, una leyenda de la industria, está buscando estudio.')}toast('¡Kéltis apareció entre los candidatos!')}
 EGGS.forEach(E=>{const ok=E.id==='reggie'?S.expoBig>=3:S.cleanRel>=4;if(ok&&!hasEgg(E.id)&&!S.cands.some(p=>p.egg===E.id)&&Math.random()<.5){S.cands.unshift(eggPerson(E.id));if(!S['egg_'+E.id]){S['egg_'+E.id]=1;news(`¡${E.n} está buscando estudio! ${E.d}`)}toast(`¡${E.n} apareció entre los candidatos!`)}})}
function news(t){S.news.unshift({w:S.w,t});if(S.news.length>40)S.news.length=40}
function log(t){S.log=t;const k=$('#tick');if(k)k.textContent=t}
const dateOf=w=>`A${Math.floor(w/48)+1} M${Math.floor(w%48/4)+1}`;

function fresh(W){const sp=SPEC[W.spec],c=country(W.country),d=DIFF[W.diff];
 S={v:2,slot:W.slot,name:W.studio||'Mi Estudio',country:W.country,diff:W.diff,w:0,money:Math.round(d.m*c.m),fans:0,rp:0,office:0,speed:1,
  staff:[{id:'f',n:W.founder||'Fundador',founder:true,...sp.st,vel:50,lvl:1,sal:0,sp:W.spec,look:{...W.look}}],
  proj:null,con:null,games:[],rgames:[],gen:GENRES.filter(g=>!g[1]).map(g=>g[0]),thm:THEMES.filter(t=>!t[1]).map(t=>t[0]),up:{},disc:{},debt:0,
  log:'Bienvenido. Empieza con un juego pequeño o un trabajo por encargo.',cands:[],hype:0,over:false,earned:0,yrev:0,trophies:[],news:[],
  rivals:STUDIOS.map(r=>mkStudio(r,W.diff)),trend:null,ended:false,started:Date.now()};
 fix(S);cands();yearStart();news(`${S.name} abre sus puertas en un garage de ${c.n}.`)}
function fix(s){s.staff.forEach(p=>{if(p.en==null)p.en=100;if(p.xp==null)p.xp=0;if(p.xpt==null)p.xpt=0;if(p.vac==null)p.vac=0});s.ach=s.ach||{};s.tips=s.tips||{};s.engine=s.engine||0;if(s.console===undefined)s.console=null;s.decor=s.decor||{};s.extras=s.extras||[];s.leagues=s.leagues||[];
 if(!s.lic){s.lic={PC:1};s.games.forEach(g=>s.lic[g.plat]=1);if(s.proj)s.lic[s.proj.plat]=1}
 s.feat=s.feat||['save'];if(s.bestN>2)s.bestN=2;(s.rivals||[]).forEach(r=>{const cap={big:.74,mid:.68,indie:.64}[r.tier||'mid'];if(r.sk>cap)r.sk=cap});if(!s.v33){s.v33=1;s.bestN=s.bestN||(s.games.some(g=>g.total>=36)?1.3:s.games.some(g=>g.total>=30)?1.1:0);const by={};s.rivals.forEach(r=>by[r.n]=r);STUDIOS.forEach(st=>{const r=by[st.n];if(r){r.tier=st.t;r.fr=r.fr||st.fr.map(([t,g,th])=>({t,g,th,num:0}));r.g=[...new Set(st.fr.map(f=>f[1]))];r.fans=Math.max(r.fans,st.f*(1+(s.w/48)*.15));r.flops=r.flops||0}else{const nr=mkStudio(st,s.diff);nr.fans*=1+(s.w/48)*.15;s.rivals.push(nr)}});s.rivals.forEach(r=>{r.fr=r.fr||[];r.tier=r.tier||'mid'});s.staff.forEach(p=>{if(p.egg)p.look={...EGGS.find(e=>e.id===p.egg).look}})}s.gfxU=s.gfxU||['txt','2d'];s.know=s.know||{};s.awardsHist=s.awardsHist||[];s.expoBig=s.expoBig||0;s.cleanRel=s.cleanRel||0;
 if(!s.trends){s.trends=[];if(s.trend){s.trends.push({g:s.trend.up,d:1,until:s.w+96});s.trends.push({g:s.trend.down,d:-1,until:s.w+72})}}
 if(!s.tabs)s.tabs=s.games.length?Object.fromEntries(TABS.map(t=>[t.id,1])):{new:1};
 s.staff.forEach(p=>{if(p.since==null)p.since=s.w});s.games.forEach(g=>{g.hist=g.hist||[]});return s}

/* ---------- partidas ---------- */
const slotKey=n=>'ic-slot-'+n;
function save(){if(!S)return false;S.saved=Date.now();const ok=store.set(slotKey(S.slot),S);store.set('ic-last',S.slot);return ok}
function slots(){return [1,2,3].map(n=>({n,s:store.get(slotKey(n))}))}
function loadSlot(n){const s=store.get(slotKey(n));if(!s||s.v!==2)return false;S=fix(s);store.set('ic-last',n);return true}

/* ---------- escena ---------- */
const IMG={};const SC=2.8;
// escritorio por oficina: ancho dibujado, punto de apoyo (fracción) y dónde se sienta el personaje
const DESK=[{img:'desk0',chair:'chair0',dw:250,ax:.5,ay:.74,cx:.42,cy:.34},{img:'desk1',chair:'chair0',dw:235,ax:.5,ay:.72,cx:.68,cy:.36},{img:'desk2',chair:'chair1',dw:240,ax:.5,ay:.72,cx:.72,cy:.36},{img:'desk3',chair:'chair0',dw:235,ax:.5,ay:.72,cx:.8,cy:.42}];
const offK=o=>ROOM.L(o).TW*1.55/250;
const offG=o=>{const g=OFFICES[o].g;return [g[0]+(S&&S.up&&S.up.ala?1:0),g[1]]},capOf=o=>{const g=offG(o);return g[0]*g[1]};
ROOM.setHook(()=>({ext:!!(S&&S.up&&S.up.ala),name:S&&S.name,fl:S&&S.up?{online:S.up.online,aud:S.up.aud,m3d:S.up.m3d,mkt:S.up.mkt,fun:S.up.fun,junta:S.up.junta}:{}}));
function deskOrigin(o){const {N,M}=ROOM.L(o),[ni,nj]=offG(o);return [3+Math.max(0,Math.floor((N-4-(ni*3-1))/2)),3+Math.max(0,Math.floor((M-4-(nj*3-1))/2))]}
function deskTile(i,o){o=o??S.office;const [ni]=offG(o),[i0,j0]=deskOrigin(o);return [i0+(i%ni)*3,j0+Math.floor(i/ni)*3]}
function deskPos(i){const [a,b]=deskTile(i);return ROOM.pt(S.office,a+1,b+1)}
function deskBusy(o,ti,tj){const cap=capOf(o);for(let i=0;i<cap;i++){const [a,b]=deskTile(i,o);if(ti>=a-.01&&ti<a+2&&tj>=b-.01&&tj<b+2)return true}return false}
// lugares para muebles y mejoras: pegados a las paredes y sin chocar con escritorios
const DEC_W={plant:.8,coffee:1.05,sofa:1.25,arcade:.85,vend:.85,troph:.9};
function slotsFor(o){const {N,M}=ROOM.L(o),out=[],seen=new Set(),add=(i,j)=>{const k=i+','+j;if(i<0||j<0||i>=N||j>=M||seen.has(k)||deskBusy(o,i,j))return;seen.add(k);out.push([i,j])};
 add(0,0);for(let k=1;k<Math.max(N,M);k++){add(0,k);add(k,0)}for(let k=1;k<Math.max(N,M);k++){add(1,k);add(k,1)}for(let i=0;i<N;i++)for(let j=0;j<M;j++)add(i,j);return out}
// zonas: pared izquierda (i=0) desde el fondo y pared derecha (j=0)
const LWALL=[['plant'],['u_online','u_qa','u_eng'],['troph','u_con'],['sofa','u_fun','arcade']],RWALL=[['coffee','vend'],['u_junta','u_agil'],['u_m2d','u_m3d','u_aud','u_mkt']];
function layoutItems(o){const {N,M}=ROOM.L(o),pos={},ov=(S.dtile||{})[o]||{},has=k=>k.startsWith('u_')?propOn(k.slice(2)):!!(S.decor||{})[k],used=new Set();
 Object.entries(ov).forEach(([k,v])=>{if(has(k)){pos[k]=v;used.add(v+'')}});
 const free=(i,j)=>i>=0&&j>=0&&i<N&&j<M&&!used.has(i+','+j)&&!deskBusy(o,i,j);
 const place=(groups,len,at)=>{const gs=groups.map(g=>g.filter(k=>has(k)&&!pos[k])).filter(g=>g.length),n=gs.reduce((a,g)=>a+g.length,0);let gap=Math.max(0,Math.min(2,Math.floor((len-n)/Math.max(1,gs.length))));let t=0;
  gs.forEach((g,gi)=>{g.forEach(k=>{let row=0,tt=t;while(row<3){while(tt<len&&!free(...at(tt,row)))tt++;if(tt<len)break;row++;tt=0}if(row<3){const p=at(tt,row);pos[k]=p;used.add(p+'');t=row?t:tt+1}});if(gi<gs.length-1)t+=gap})};
 place(LWALL,M,(t,r)=>[r,t]);place(RWALL,N,(t,r)=>[t+1,r]);return pos}
function station(x,px,py,st,f,D){const dk=IMG[D.img],ch=IMG[D.chair];if(!dk||!dk.complete||!dk.naturalWidth)return;
 const K=offK(S.office),SC=2.8*K,dw=D.dw*K,dh=dw*dk.naturalHeight/dk.naturalWidth,dx=px-dw*D.ax,dy=py-dh*D.ay;
 const cx=dx+dw*D.cx,cy=dy+dh*D.cy;// cy = altura de las manos del personaje
 const sw=SPR.W*SC,shh=SPR.H*SC,sx=Math.round(cx-sw/2),sy=Math.round(cy-34*SC+(f===1?SC:0));
 if(ch&&ch.complete&&ch.naturalWidth){const cw=92*K,chh=cw*ch.naturalHeight/ch.naturalWidth;x.drawImage(ch,cx-cw/2,(st?sy+3*SC:cy-chh*.62),cw,chh)}
 if(st){x.imageSmoothingEnabled=false;x.drawImage(SPR.frames(st.look)[f],sx,sy,sw,shh);x.imageSmoothingEnabled=true}
 x.drawImage(dk,dx,dy,dw,dh);return sy}
function drawScene(){const cv=$('#cv');if(!cv||screen!=='game'||!S)return;const x=cv.getContext('2d');x.imageSmoothingEnabled=true;
 x.drawImage(ROOM.render(S.office),0,0);const LY=layoutItems(S.office),TW=ROOM.L(S.office).TW;
 const o=OFFICES[S.office],work=!!(S.proj||S.con)&&S.speed>0,D=DESK[S.office];
 const items=Array.from({length:capOf(S.office)},(_,i)=>({i,p:deskPos(i)}));
 Object.entries(LY).forEach(([k,t])=>{const p=ROOM.pt(S.office,t[0]+.5,t[1]+.62);if(k.startsWith('u_'))items.push({prop:k.slice(2),p});else items.push({dec:k,p,w:TW*(DEC_W[k]||.9)})});
 if(EDIT&&EDIT.sel&&EDIT.hover){x.setTransform(TW/2,TW/4,-TW/2,TW/4,ROOM.L(S.office).X0,ROOM.L(S.office).Y0);x.fillStyle='rgba(255,210,63,.35)';x.fillRect(EDIT.hover[0],EDIT.hover[1],1,1);x.setTransform(1,0,0,1,0,0)}
 if(walkO!==S.office){Object.keys(WALK).forEach(k=>delete WALK[k]);walkO=S.office}walkTick(work);const sid=new Set(S.staff.map(p=>p.id));Object.entries(WALK).forEach(([id,w])=>{if(!sid.has(id)){delete WALK[id];return}items.push({walk:w,p:[w.x,w.y]})});
 items.sort((a,b)=>a.p[1]-b.p[1]||a.p[0]-b.p[0]);const cel=S.celeb&&frameT<S.celeb;
 for(const it of items){if(it.walk){drawWalker(x,it.walk);continue}if(it.prop){const fl=((S.dflip||{})[S.office]||{})['u_'+it.prop];gshadow(x,it.p[0],it.p[1]-2,TW*.4);if(fl){x.save();x.translate(it.p[0]*2,0);x.scale(-1,1)}drawProp(x,it.prop,it.p[0],it.p[1]);if(fl)x.restore();continue}if(it.dec){const im=IMG['d_'+it.dec];if(im&&im.complete&&im.naturalWidth){const w=it.w,h=w*im.naturalHeight/im.naturalWidth;if(EDIT){x.strokeStyle=EDIT.sel===it.dec?'#ffd23f':'#ffffff88';x.lineWidth=EDIT.sel===it.dec?8:4;x.strokeRect(it.p[0]-w/2-6,it.p[1]-h-6,w+12,h+12)}const fl=((S.dflip||{})[S.office]||{})[it.dec];gshadow(x,it.p[0],it.p[1]-2,w*.46);if(fl){x.save();x.translate(it.p[0],0);x.scale(-1,1);x.drawImage(im,-w/2,it.p[1]-h,w,h);x.restore()}else x.drawImage(im,it.p[0]-w/2,it.p[1]-h,w,h)}continue}
  let st=S.staff[it.i];if(st&&(st.vac>0||WALK[st.id]))st=null;let f=0;if(st){if(work)f=(frameT+it.i)%2;else if((frameT+it.i*7)%23===0)f=2}
  const jy=cel&&st?-((frameT+it.i)%2)*14:0;station(x,it.p[0],it.p[1]+jy,st,f,D)}}
const WALK={};let walkO=-1;
function gshadow(x,cx,cy,r){x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(cx,cy,r,r*.42,0,0,7);x.fill()}
function walkTick(work){const o=OFFICES[S.office];S.staff.forEach((st,i)=>{if(i>=capOf(S.office))return;const w=WALK[st.id];
  if(!w){if(st.vac>0||S.speed===0)return;if(Math.random()<(work?.003:.02)){const [dx,dy]=deskPos(i),LY=Object.values(layoutItems(S.office)),{N,M}=ROOM.L(S.office);let tt;if(LY.length&&Math.random()<.75){const q=pick(LY);tt=[clamp(q[0]+.5+(q[0]<1?1:0)+R(-.2,.2),.5,N-.5),clamp(q[1]+.5+(q[1]<1?1:0)+R(-.2,.2),.5,M-.5)]}else tt=[R(.6,N-.6),R(.6,1.4)];const t=ROOM.pt(S.office,tt[0],tt[1]);WALK[st.id]={st,x:dx,y:dy+8,hx:dx,hy:dy+8,tx:t[0],ty:t[1],ph:'go',wait:0,f:0,em:pick(['☕','🍕','🎮','💬','📱','🥤'])}}return}
  w.f++;if(w.ph==='stay'){if(--w.wait<=0){w.ph='back';w.tx=w.hx;w.ty=w.hy}return}
  const ddx=w.tx-w.x,ddy=w.ty-w.y,d=Math.hypot(ddx,ddy),sp=22*offK(S.office);if(d<sp){w.x=w.tx;w.y=w.ty;if(w.ph==='go'){w.ph='stay';w.wait=RI(12,30)}else delete WALK[st.id]}else{w.x+=ddx/d*sp;w.y+=ddy/d*sp}})}
function drawWalker(x,w){const K=offK(S.office),sc=2.5*K,sw=SPR.W*sc,shh=SPR.H*sc,leg=9*sc,step=w.ph==='stay'?0:(w.f%2?1:-1);
 x.fillStyle='#00000040';x.beginPath();x.ellipse(w.x,w.y,10*sc,3.5*sc,0,0,7);x.fill();
 x.fillStyle='#2b2d42';x.fillRect(w.x-7*sc,w.y-leg+(step>0?-sc:0),5*sc,leg-(step>0?-sc:0));x.fillRect(w.x+2*sc,w.y-leg+(step<0?-sc:0),5*sc,leg-(step<0?-sc:0));
 x.fillStyle='#14141c';x.fillRect(w.x-8*sc,w.y-2*sc+(step>0?-sc:0),6*sc,2*sc);x.fillRect(w.x+2*sc,w.y-2*sc+(step<0?-sc:0),6*sc,2*sc);
 x.imageSmoothingEnabled=false;x.save();if(w.tx<w.x&&w.ph!=='stay'){x.translate(w.x*2,0);x.scale(-1,1)}x.drawImage(SPR.frames(w.st.look)[w.f%2],w.x-sw/2,w.y-leg-shh+3*sc,sw,shh);x.restore();x.imageSmoothingEnabled=true;
 if(w.ph==='stay'){x.font=`${Math.round(26*K)}px sans-serif`;x.textAlign='center';x.fillText(w.em,w.x,w.y-leg-shh-4)}}
const propOn=id=>id==='eng'?S.engine>=1:id==='con'?!!S.console:!!S.up[id];
const UPW={online:.75,eng:.8,mkt:.7,junta:1,agil:1.05,qa:1.25,con:1.35,fun:1.35,m2d:1.25,m3d:1.3,aud:1.25};
function drawProp(x,id,px,py){{const im=IMG['u_'+id];if(im&&im.complete&&im.naturalWidth&&UPW[id]){const TW=ROOM.L(S.office).TW,w=TW*UPW[id],h=w*im.naturalHeight/im.naturalWidth;if(EDIT){x.strokeStyle=EDIT.sel==='u_'+id?'#ffd23f':'#ffffff66';x.lineWidth=EDIT.sel==='u_'+id?8:4;x.strokeRect(px-w/2-6,py-h-6,w+12,h+12)}x.drawImage(im,px-w/2,py-h,w,h);return}}const s=ROOM.L(S.office).TW/105,R2=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(px+a*s,py+b*s,w*s,h*s)},T=(t,a,b,sz,c)=>{x.fillStyle=c;x.font=`800 ${Math.round(sz*s)}px Nunito,sans-serif`;x.textAlign='center';x.fillText(t,px+a*s,py+b*s)};
 x.fillStyle='#0000004d';x.beginPath();x.ellipse(px,py,46*s,12*s,0,0,7);x.fill();
 if(EDIT&&EDIT.sel==='u_'+id){x.strokeStyle='#ffd23f';x.lineWidth=8;x.strokeRect(px-60*s,py-150*s,120*s,156*s)}else if(EDIT){x.strokeStyle='#ffffff66';x.lineWidth=4;x.strokeRect(px-60*s,py-150*s,120*s,156*s)}
 if(id==='junta'){R2(-55,-120,110,70,'#f4f6fb');R2(-55,-120,110,6,'#9aa3c7');R2(-48,-108,40,4,'#ff5a4e');R2(-48,-98,60,4,'#2f9be0');R2(-48,-88,30,4,'#3aa65a');R2(-10,-80,30,20,'#ffd23f');R2(-50,-50,4,50,'#5b6086');R2(46,-50,4,50,'#5b6086')}
 if(id==='agil'){R2(-55,-125,110,80,'#d9c7a3');R2(-55,-125,110,5,'#8a6b3c');['#ffd23f','#ff8ad8','#2fd4c4','#ffd23f','#9cff6b','#ff8ad8'].forEach((c,k)=>R2(-48+(k%3)*36,-114+Math.floor(k/3)*30+((frameT+k)%7===0?2:0),26,22,c));R2(-50,-45,4,45,'#5b4a2e');R2(46,-45,4,45,'#5b4a2e')}
 if(id==='m2d'){R2(-30,-20,60,20,'#3a2f25');R2(-4,-110,8,90,'#6b5440');R2(-40,-130,80,60,'#fff8e8');R2(-34,-124,68,48,['#ffb020','#ff5fa8','#2fd4c4'][Math.floor(frameT/8)%3]);R2(-20,-112,14,14,'#fff');T('2D',0,-84,16,'#1b1b1f')}
 if(id==='m3d'){R2(-45,-60,90,60,'#2b2f4a');R2(-45,-60,90,6,'#454b75');R2(-38,-120,76,56,'#0d1130');R2(-34,-116,68,48,'#1d2550');const t=frameT*.25,cx=0,cy=-92;x.strokeStyle='#2fd4c4';x.lineWidth=2;x.beginPath();for(let k=0;k<4;k++){const a1=t+k*Math.PI/2,a2=t+(k+1)*Math.PI/2;x.moveTo(px+(cx+Math.cos(a1)*16)*s,py+(cy-10+Math.sin(a1)*6)*s);x.lineTo(px+(cx+Math.cos(a2)*16)*s,py+(cy-10+Math.sin(a2)*6)*s);x.moveTo(px+(cx+Math.cos(a1)*16)*s,py+(cy+8+Math.sin(a1)*6)*s);x.lineTo(px+(cx+Math.cos(a2)*16)*s,py+(cy+8+Math.sin(a2)*6)*s);x.moveTo(px+(cx+Math.cos(a1)*16)*s,py+(cy-10+Math.sin(a1)*6)*s);x.lineTo(px+(cx+Math.cos(a1)*16)*s,py+(cy+8+Math.sin(a1)*6)*s)}x.stroke()}
 if(id==='online'||id==='qa'){R2(-28,-130,56,130,id==='qa'?'#2a3050':'#1b1f36');for(let k=0;k<6;k++){R2(-22,-122+k*20,44,14,'#2c3358');R2(-18,-117+k*20,4,4,(frameT+k)%3?'#4fd879':'#ffb020');R2(-10,-117+k*20,4,4,(frameT+k*2)%4?'#2fd4c4':'#ff5a4e')}if(id==='qa'){R2(-34,-150,68,18,'#ff5a4e');T('QA',0,-136,14,'#fff')}}
 if(id==='aud'){R2(-50,-80,30,80,'#1a1a22');R2(-44,-70,18,18,'#3d3d4d');R2(-44,-40,18,18,'#3d3d4d');R2(20,-80,30,80,'#1a1a22');R2(26,-70,18,18,'#3d3d4d');R2(26,-40,18,18,'#3d3d4d');R2(-4,-60,8,60,'#888');R2(-8,-70,16,12,'#555');if(frameT%4<2){T('♪',-35,-90,20,'#ffd23f');T('♫',35,-96,20,'#2fd4c4')}}
 if(id==='mkt'){R2(-6,-60,12,60,'#555');R2(-50,-130,100,70,'#111');R2(-46,-126,92,62,['#ff5a4e','#ffd23f','#2fd4c4','#ff5fa8'][Math.floor(frameT/6)%4]);T('¡YA!',0,-88,22,'#1b1b1f')}
 if(id==='fun'){R2(-35,-110,70,110,'#7d3fa0');R2(-28,-100,56,40,'#0d1130');R2(-24,-96,48,32,(frameT%2)?'#2fd4c4':'#ff5fa8');R2(-25,-50,50,14,'#4a2463');R2(-10,-47,6,6,'#ff5a4e');R2(6,-47,6,6,'#ffd23f');T('LAB',0,-66,13,'#fff')}
 if(id==='eng'){R2(-34,-140,68,140,'#141833');R2(-28,-132,56,100,'#1d2550');const g=(frameT%6)/6;R2(-14,-104,28,28,`rgba(47,212,196,${.5+g*.5})`);R2(-28,-28,56,20,'#2c3358');T('v'+S.engine,0,-14,16,'#ffd23f');T('⚙',0,-84,22,'#fff')}
 if(id==='con'){R2(-40,-40,80,40,'#2a2f55');R2(-44,-44,88,8,'#3b4276');R2(-30,-80,60,36,'#e8ecf7');R2(-30,-60,60,6,'#ff5a4e');R2(-6,-74,12,6,'#2fd4c4');T((S.console.n||'').slice(0,12),0,-90,13,'#ffd23f')}}
function bubble(i,t,c,delay){setTimeout(()=>{const b=$('#bubs');if(!b||!S.staff[i]||i>=capOf(S.office))return;const [px,py]=deskPos(i);const e=document.createElement('span');e.className='bub '+c;e.textContent=t;e.style.left=(px/14)+'%';e.style.top=((py-215*offK(S.office))/10.5)+'%';b.appendChild(e);setTimeout(()=>e.remove(),1350)},delay??i*140)}

/* ---------- simulación ---------- */
const devLen=i=>Math.round(SIZES[i].len*Math.min(1.8,1+.035*(year()-1)));
const trendMul=g=>{let m=1;(S.trends||[]).forEach(t=>{if(t.g===g&&t.until>S.w)m*=t.d>0?1.3:.75});return m};
function phaseOf(P){const f=P.wk/P.len;return f<1/3?0:f<2/3?1:2}
function week(){S.w++;
 if(S.proj)devTick();else{if(S.con)conTick();restTick()}
 rivalTick();salesTick();
 if(S.w%48===32||S.w%48===8)poach();
 if(S.w%4===0)monthTick();
 if(S.w%48===0){yearEnd();yearStart()}
 if(S.w%48===24&&year()>=2&&!S.over)expo();
 if(!S.ended&&year()>30){S.ended=true;endCareer()}
 render();if(S.w%4===0)save()}
let quitLater=[];
function devTick(){const P=S.proj;P.wk++;quitLater=[];const ph=phaseOf(P),sz=SIZES[P.size];
 const fo=(P.focus||[])[ph]||'bal',lead=(P.lead||[])[ph],target=sz.t*(1+.12*(year()-1));
 S.staff.forEach((st,i)=>{
  if(st.vac>0){st.vac--;st.en=Math.min(100,st.en+(st.sick?10:18));if(!st.vac)st.sick=0;return}
  const isL=st.id===lead;
  const al=(P.alloc||[])[ph]||[34,33,33];let r=Math.random()*(al.reduce((a,b)=>a+b)||1),j=0;for(;j<2;j++){r-=al[j];if(r<=0)break}
  const A=AREAS[ph][j],k=A.k,stat=st[A.st],fb=(P.feat||[]).some(id=>(FEAT.find(f=>f.id===id)||{}).a===A.id)?1.15:1;
  const v=Math.max(1,Math.round(stat/10*1.1*R(.6,1.4)*(.7+st.vel/170)*mult('out')*mult(k)*(.35+st.en/154)*(isL?1.5:lead?1.05:1)*(P.crunch?1.3:1)*fb));
  P.pts[k]+=v;P.ap=P.ap||Array(9).fill(0);P.ap[ph*3+j]+=v;bubble(i,A.i+' +'+v,k);
  if(ph<2&&Math.random()<clamp((75-st.prog)/110,.05,.55)*mult('bug')*(country().b.bug||1)*(1+(100-st.en)/70)*(hasEgg('glitch')?.6:1)*((S.engTools||[]).includes('qa')?.8:1)*(S.engBug?1.1:1)){if(!hasEgg('glitch')&&Math.random()<((S.engTools||[]).includes('qa')?.2:.4))P.hb=(P.hb||0)+sz.bug;else P.bugs+=sz.bug;bubble(i,'¡Bug!','bug',i*140+450);if(i===0)sfx('bug')}
  if(ph===2&&P.wk/P.len>.8){const f=Math.max(1,Math.round(st.prog/24));P.bugs=Math.max(0,P.bugs-f)}
  st.en=Math.max(0,st.en-(1.7+(isL?.8:0)+(P.crunch?2.6:0)+(sz.m>3?.5:0))*((S.decor||{}).sofa?.8:1));if(st.en<25&&Math.random()<.3)bubble(i,'Zzz…','bug',i*140+700);
  if(st.en<12&&Math.random()<.12){st.vac=2;st.sick=1;bubble(i,'Se enfermó','bug',900);log(`${st.founder?'Te enfermaste':st.n+' se enfermó'} de agotamiento: dos semanas fuera.`)}
  if(st.en<8&&!st.founder&&!st.kel&&!st.egg&&Math.random()<.05){quitLater.push(st)}
  gainXP(st,3+(isL?2:0),i);
  S.rp+=.35*(1+st.dis/120)});
 quitLater.forEach(q=>{S.staff=S.staff.filter(x=>x!==q);news(`${q.n} renuncia a ${S.name}: "Ya no puedo con este ritmo".`);toast(`${q.n} renunció por agotamiento`);sfx('bad')});
 if(P.free>0){P.free--;const fk=pick(KEYS),fv=Math.max(1,Math.round(P.freeQ/10*1.1*R(.7,1.3)*mult('out')));P.pts[fk]+=fv;if(P.free===0)log('El freelance terminó su contrato.')}
 if(!P.ev&&P.wk>=Math.floor(P.len*.35)){P.ev=1;if(Math.random()<.8)return midEvent(target)}
 if(!P.ev2&&P.wk>=Math.floor(P.len*.7)){P.ev2=1;if(Math.random()<.6)return midEvent(target)}
 if(P.wk>=P.len)return release();
 const nx=Math.min(2,phaseOf({wk:P.wk+1,len:P.len})>ph?ph+1:ph);if(nx!==ph&&P.phSet!==nx){P.phSet=nx;openPhase(nx)}}
function restTick(){const cf=(S.decor||{}).coffee?1.25:1;S.staff.forEach((st,i)=>{if(st.vac>0){st.vac--;st.en=Math.min(100,st.en+(st.sick?10:18));if(!st.vac)st.sick=0}else{st.en=Math.min(100,st.en+(S.con?3:6)*cf);if(!S.con&&Math.random()<.25)bubble(i,pick(['Café','Snack','Jugando','Charlando']),'cash',i*200)}})}
function gainXP(st,n,i){st.xp+=n;st.xpt=(st.xpt||0)+n;if(st.xp>=100){st.xp-=100;st[st.sp]=Math.min(99,st[st.sp]+2);const k=pick(['prog','dis','art','aud','vel']);st[k]=Math.min(99,st[k]+1);bubble(i,'¡Subió de nivel!','cash',i*140+900);if(i===0||Math.random()<.3)sfx('lvl')}}
function phaseHtml(ph){const P=S.proj;P.lead=P.lead||[];P.alloc=P.alloc||[];if(!P.alloc[ph])P.alloc[ph]=[34,33,33];const al=P.alloc[ph],tot=al.reduce((a,b)=>a+b)||1,key=PHASE_KEY[ph][0],ld=P.lead[ph]||'',kn=(S.know||{})[P.genre]||{};
 const team=S.staff.filter(p=>!p.vac).sort((a,b)=>b[key]-a[key]);
 return `<div class="sh"><h2>Etapa ${ph+1} de 3</h2></div><p class="note">${esc(P.name)} · ${P.genre}. Reparte el esfuerzo del equipo. Cada género tiene su receta ideal: lo que funcione lo vas descubriendo juego a juego.</p>
 ${AREAS[ph].map((A,j)=>{const k=kn[A.id];return `<div class="sl"><div class="row"><span>${A.i} <b>${A.n}</b>${k==='hi'?' <small class="k-son">★ clave en '+P.genre+'</small>':k==='lo'?' <small class="k-bug">↓ poco importa</small>':''}</span><b id="alv${j}">${Math.round(al[j]/tot*100)}%</b></div><input type="range" min="0" max="100" step="5" value="${al[j]}" data-al="${j}" aria-label="${A.n}"></div>`}).join('')}
 <h3>Líder de la etapa</h3><p class="note">El líder rinde 50% más pero se cansa más. Aquí importa ${PHASE_KEY[ph][1]}.</p><div class="chips"><button class="chip${!ld?' on':''}" data-lead="">Sin líder</button>${team.map(p=>`<button class="chip${ld===p.id?' on':''}" data-lead="${p.id}">${esc(p.founder?'Tú':p.n.split(' ')[0])} <small>${ICO[key]} ${p[key]} · 🔋${Math.round(p.en)}%</small></button>`).join('')}</div>
 <div class="acts"><button class="btn y" data-act="phgo">Continuar</button></div>`}
function openPhase(ph){S.proj.phSet=ph;sfx('phase');openModal(phaseHtml(ph),true)}
function midEvent(target){const P=S.proj,solo=S.staff.length<2,pool=MIDEV.filter(x=>!solo||!['loca','rehacer'].includes(x.id)),e=pick(pool),who=solo?S.staff[0]:pick(S.staff.filter(p=>!p.founder));
 P.evId=e.id;P.evT=target;
 openModal(`<div class="evc"><div class="evbig">${({loca:'🤪',rehacer:'🎨',crunch:'⏰',filtra:'📸',revista:'📰',tester:'🧪',creep:'🌐',rival:'⚔️',musica:'🎼'})[e.id]||'❗'}</div><img class="av evav" src="${SPR.url(who.look)}" alt=""><h2>¡Imprevisto!</h2><p class="evt">${esc(e.t(who.n.split(' ')[0]))}</p><p class="note">${e.d}</p></div><div class="acts"><button class="btn y" data-ev="1">${e.a[0]}</button><button class="btn" data-ev="0">${e.a[1]}</button></div>`,true)}
function applyEv(yes){const P=S.proj;if(!P)return;const T=P.evT||100,sz=SIZES[P.size];let t='Seguimos con el plan.';
 if(yes){if(P.evId==='loca'){P.pts.cre+=Math.round(T*.08);P.bugs+=3*sz.bug;P.len+=1;t='La mecánica loca le dio personalidad al juego (y algunos bugs).'}
  if(P.evId==='rehacer'){P.pts.gra+=Math.round(T*.1);P.len+=2;t='Los gráficos nuevos se ven increíbles.'}
  if(P.evId==='crunch'){P.crunch=true;t='Horas extra: el equipo acelera, pero se va a cansar.'}
  if(P.evId==='filtra'){const c=Math.round(adCost()*.5);if(S.money>=c){S.money-=c;S.hype=Math.min(100,S.hype+25);t='Aprovechaste la filtración: el hype se disparó.'}else{S.hype=Math.min(100,S.hype+10);t='No alcanzó para campaña, pero algo de hype quedó.'}}
  if(P.evId==='revista'){S.hype=Math.min(100,S.hype+15);P.len+=1;t='La demo salió en portada.'}
  if(P.evId==='tester'){P.pts.div+=Math.round(T*.06);P.pts.cre=Math.max(0,P.pts.cre-Math.round(T*.03));t='Más accesible: más gente lo va a disfrutar.'}
  if(P.evId==='creep'){P.pts.div+=Math.round(T*.1);P.len+=3;P.bugs+=2*sz.bug;P.mp=1;t='Multijugador adentro. Va a vender más… si no truena.'}
  if(P.evId==='rival'){P.len=Math.max(P.wk+2,P.len-2);P.rush=(P.rush||0)+1;t='Adelantaste el lanzamiento dos semanas.'}
  if(P.evId==='musica'){P.pts.son+=Math.round(T*.1);S.hype=Math.min(100,S.hype+8);P.len+=1;t='El tema principal ya se escucha en todos lados.'}}
 else if(P.evId==='rival'){P.rivalHit=1}
 log(t)}
function poach(){const c=S.staff.filter(p=>!p.founder&&!p.kel&&!p.egg).sort((a,b)=>avgSt(b)-avgSt(a))[0];if(!c||avgSt(c)<40||Math.random()<.4)return;const ri=RI(0,S.rivals.length-1);S.poach={id:c.id,rv:ri,raise:Math.max(500,Math.round(c.sal*.35/100)*100)};
 openModal(`<div class="sh"><h2>Te quieren robar talento</h2></div><div class="flex"><img class="av" src="${SPR.url(c.look)}" alt=""><p><b>${esc(S.rivals[ri].n)}</b> le ofreció trabajo a <b>${esc(c.n)}</b>. Para que se quede tienes que subirle el sueldo ${$$(S.poach.raise)} al mes.</p></div><div class="acts"><button class="btn y" data-poach="1">Igualar la oferta</button><button class="btn" data-poach="0">Dejarlo ir</button></div>`,true)}
function conTick(){const C=S.con;C.wk++;S.staff.forEach((s,i)=>bubble(i,C.kind==='engine'?'⚙️ motor':C.kind==='console'?'🕹️ hardware':C.kind?['+parche','+contenido','+remaster'][['patch','dlc','rem'].indexOf(C.kind)]:'+trabajo','cash'));if(C.kind==='engine'&&C.wk===Math.floor(C.len/2)&&!C.ev){C.ev=1;openModal(`<div class="evc"><div class="evbig">🧠</div><h2>Fuga de memoria</h2><p class="evt">El renderizador de ${esc(C.n)} se come la memoria después de una hora de juego.</p><p class="note">Reescribirlo toma 3 semanas más. Parcharlo rápido deja al motor con mañas: tus juegos tendrán 10% más bugs.</p><div class="acts"><button class="btn y" data-eev="1">Reescribir</button><button class="btn" data-eev="0">Parche rápido</button></div></div>`,true)}
 if(C.kind==='dlc'&&C.wk===Math.floor(C.len/2)&&!C.ev){C.ev=1;openModal(`<div class="evc"><div class="evbig">📦</div><h2>Revisión de la expansión</h2><p class="evt">El equipo probó la mitad de "${esc(C.n)}". Se puede pulir más o apurarse para que salga mientras los fans siguen jugando.</p><div class="acts"><button class="btn y" data-dxev="pol">Pulir (+2 semanas)</button><button class="btn" data-dxev="rush">Apurar (−1 semana)</button><button class="btn" data-dxev="">Así está bien</button></div></div>`,true)}
 if(C.kind==='console'&&C.wk===Math.floor(C.len*.8)&&!C.ev2){C.ev2=1;const cand=S.games.filter(g=>!g.rem&&g.total>=24).slice(-4);openModal(`<div class="evc"><div class="evbig">📀</div><h2>¿Con qué juego sale?</h2><p class="evt">${esc(C.n)} está por salir de la fábrica. Un juego exclusivo de lanzamiento vende consolas.</p>${cand.map(g=>`<button class="btn" style="width:100%;margin:4px 0" data-cex="${g.id}">${esc(g.name)} · ${g.total}/40</button>`).join('')||'<p class="note">No tienes juegos de 24/40 o más para llevar.</p>'}<div class="acts"><button class="btn y" data-cex="">Sin exclusivo</button></div></div>`,true)}
 if(C.kind==='console'&&C.wk===Math.floor(C.len/2)&&!C.ev){C.ev=1;openModal(`<div class="evc"><div class="evbig">🔥</div><h2>El prototipo se calienta</h2><p class="evt">El prototipo de ${esc(C.n)} se sobrecalienta en las pruebas largas.</p><div class="acts"><button class="btn y" data-cev="1">Rediseñar (+6 semanas)</button><button class="btn" data-cev="0">Seguir así (riesgo)</button></div></div>`,true)}
 if(C.wk>=C.len){if(C.kind==='engine'||C.kind==='console'){S.con=null;return finishBig(C)}if(C.kind){S.con=null;return finishSide(C)}S.money+=C.pay;S.rp+=C.rp;sfx('coin');log(`Entregaste "${C.n}": +${$$(C.pay)} y +${C.rp} ideas.`);S.con=null}}
const sideCost=(g,k,ds)=>{const sz=SIZES.find(x=>x.n===g.size)||SIZES[0],yf=1+.13*(year()-1);return Math.round((k==='patch'?(1500+500*Math.round(g.bugs||0))*sz.m:k==='dlc'?sz.cost*DLC_S[ds||0].c*(sz.m>3?.6:1):30000*sz.m)*yf/500)*500};
const patchLen=g=>Math.min(8,1+Math.ceil(Math.round(g.bugs||0)/6));
function sideOK(g,k){if(k==='patch')return g.bugs>=1;if(k==='dlc')return g.total>=20&&(g.dlcs||[]).length<3&&g.age>=3&&!g.rem;if(k==='rem')return !g.remastered&&!g.rem&&year()-g.y>=5&&g.total>=24;return false}
function startSide(g,k){const c=sideCost(g,k);if(S.proj||S.con||S.money<c||!sideOK(g,k))return;S.money-=c;S.con={n:(k==='patch'?'Parche de ':k==='dlc'?'Expansión de ':'Remaster de ')+g.name,len:k==='patch'?patchLen(g):k==='dlc'?6:8,wk:0,pay:0,rp:k==='rem'?6:3,kind:k,gid:g.id};log(`Arrancó: ${S.con.n}.`)}
let dlcForm=null;
function sheetDlc(){const g=S.games.find(x=>x.id===(dlcForm||{}).gid);if(!g)return head('Expansión')+'<p>Elige un juego del catálogo.</p>';const F=dlcForm,T=DLC_T.find(t=>t.id===F.t),Z=DLC_S[F.s],c=sideCost(g,'dlc',F.s),n=(g.dlcs||[]).length;
 const fit=T.g.includes(g.genre),off=g.age>=16;
 return head('Nueva expansión')+`<div class="card"><div class="row"><b>${esc(g.name)}</b><span>${g.total}/40</span></div><div class="note">${g.genre} · ${g.theme} · ${n} ${n===1?'expansión hecha':'expansiones hechas'}${off?' · ya fuera de tiendas: la expansión lo regresa a los aparadores':''}</div></div>
 <h3>Nombre</h3><input id="dName" class="inp" maxlength="40" value="${esc(F.name)}"><button class="mini" data-act="dname">🎲 Otro nombre</button>
 <h3>Tipo de contenido</h3><div class="chips">${DLC_T.map(t=>`<button class="chip${F.t===t.id?' on':''}" data-dt="${t.id}">${t.n}${t.g.includes(g.genre)?' ⭐':''}</button>`).join('')}</div><p class="note">${T.d} ${fit?'⭐ Encaja perfecto con '+g.genre+'.':'No es lo que más piden los fans de '+g.genre+'.'}</p>
 <h3>Tamaño</h3><div class="chips">${DLC_S.map((z,i)=>`<button class="chip${F.s===i?' on':''}" data-ds="${i}">${z.n} · ${z.w} sem</button>`).join('')}</div>
 <p class="note">Las expansiones tienen su propia reseña y compiten por <b>Mejor Expansión</b>. Mientras más grande, más ventas, pero la crítica le exige más.${n?' Los fans se cansan: cada expansión extra pesa un poco.':''}</p>
 <div class="sum"><div class="row"><span>Costo</span><b>${$$(c)}</b></div><div class="row"><span>Duración</span><b>${Z.w} semanas</b></div></div>
 <button class="btn y" style="width:100%" data-act="dlcstart" ${S.money<c||S.proj||S.con?'disabled':''}>Empezar expansión</button>`}
function dlcName(g){return g.name.replace(/[:\-–].*$/,'').trim()+': '+pick(DLC_SUB)}
function startDlc(){const F=dlcForm,g=S.games.find(x=>x.id===F.gid);if(!g||S.proj||S.con)return;const c=sideCost(g,'dlc',F.s);if(S.money<c)return;S.money-=c;const nm=(($('#dName')||{}).value||'').trim()||F.name;
 S.con={n:nm,len:DLC_S[F.s].w,wk:0,pay:0,rp:2+F.s,kind:'dlc',gid:g.id,dt:F.t,ds:F.s,cost:c,phs:['Diseño','Contenido','Pulido']};g.dlcing=1;log(`Arrancó la expansión "${nm}".`);dlcForm=null}
function finishDlc(C,g){g.dlcing=0;const T=DLC_T.find(t=>t.id===C.dt)||DLC_T[0],Z=DLC_S[C.ds||0],n=(g.dlcs||[]).length,sk=S.staff.reduce((a,p)=>a+(p[{cre:'dis',div:'prog',gra:'art'}[T.a]]||0),0)/Math.max(1,S.staff.length);
 const avg=clamp(g.total/4-.8+(T.g.includes(g.genre)?.9:-.3)+[.1,.4,.6][C.ds||0]-.45*n+(C.pol?.7:0)-(C.rush?.6:0)+Math.min(1.2,sk/60)+(g.age>=16&&year()-g.y>=3?.3:0)+R(-1.1,1.1),1,10);
 const sc=CRITICS.map(()=>clamp(Math.round(avg+R(-1.2,1.2)),1,10)),total=sc.reduce((a,b)=>a+b),sub={...g.sub};sub[T.a]=clamp((sub[T.a]||5)+1,1,10);
 const off=g.age>=16,base=Math.max(g.plan,fanBase(S.fans)*.5),plan=Math.round(base*Z.m*.45*Math.pow(total/30,2)*(off?.7:1)*(1+S.hype/200));
 const X={id:uid(),name:C.n,gid:g.id,plan,age:0,units:0,rev:0,total,sc,sub,t:T.id,s:C.ds||0,y:year(),w:S.w,genre:g.genre,theme:g.theme,plat:g.plat,cv:g.cv,isx:1,mp:T.id==='mp'};
 S.extras.push(X);g.dlcs=[...(g.dlcs||[]),X.id];g.dlc=1;if(T.id==='mp')g.mp=1;
 let note='';if(off){g.age=Math.min(g.age,10);g.plan=Math.round(g.plan*.5);note=`La expansión regresó "${g.name}" a las tiendas.`}else if(total>=28){g.plan=Math.round(g.plan*1.08);note='Las ventas del juego base también suben.'}
 if(total>=30)S.fans+=Math.round(300+S.fans*.015*fanGain(S.fans));else if(total<18)S.fans=Math.round(S.fans*.985);
 news(`${S.name} lanza "${C.n}", expansión de ${g.name} · ${total}/40`);log(`Expansión "${C.n}": ${total}/40.`);sfx(total>=28?'good':'launch');
 openModal(`<div class="sh"><h2>Expansión lista</h2></div><div class="launch">${coverHTML({...g,name:C.n},'big pop')}</div><div class="pname ctr">${esc(C.n)}</div><div class="meta ctr">${T.n} · ${Z.n}</div><div class="crit">${sc.map((v,i)=>`<div class="on"><b>${v}</b><small>${CRITICS[i]}</small></div>`).join('')}</div><div class="big">${total}/40</div><p class="note ctr">${total>=32?'La crítica dice que vale cada peso.':total>=24?'Contenido sólido para los fans.':total>=16?'Se siente como relleno.':'Los fans se sienten estafados.'} ${note}</p><div class="acts"><button class="btn y" data-close>¡A las tiendas!</button></div>`);checkAch()}
const engLabel=()=>S.engName?`${S.engName} ${S.engine}.0`:(ENGINE[Math.max(0,S.engine-1)]||{}).n||'Motor';
function finishBig(C){if(C.kind==='engine'){const E=ENGINE[S.engine];S.engine++;S.engFeat=[...new Set([...(S.engFeat||[]),...(C.feat||[])])];S.engTools=[...(S.engTools||[]),...(C.tool?[C.tool]:[])];news(`${S.name} presenta su motor: ${engLabel()}.`);sfx('good');openModal(`<div class="evc"><div class="evbig">⚙️</div><h2>${esc(engLabel())} listo</h2><p class="evt">${E.d}.${C.tool?' Nueva herramienta: '+ENG_TOOLS.find(t=>t.id===C.tool).n+'.':''} ${(C.feat||[]).length?'Funciones integradas: '+C.feat.length+'.':''}</p><div class="acts"><button class="btn y" data-close>¡A usarlo!</button></div></div>`)}
 if(C.kind==='console'){const T=C.T;S.console={n:C.n,from:year(),to:year()+8,lic:0,peak:T.p*(1+Math.log10(S.fans+10)/8)*C.pm,fav:C.fav,own:true,tier:T.n,units:0,roy:0,ctrl:(C.CT||{}).n,price:(C.PR||{}).n,uf:(C.PR||{}).u||1,mg:(C.PR||{}).m||35,excl:C.excl||null,tc:C.tc};news(`${S.name} lanza su propia consola: ${C.n}.`);sfx('award');openModal(`<div class="evc"><div class="evbig">🕹️</div><h2>¡${esc(C.n)} a la venta!</h2><p class="evt">Después de ${C.len} semanas de diseño, prototipos y fábrica, tu consola llega a las tiendas.</p><div class="acts"><button class="btn y" data-close>¡Vamos!</button></div></div>`)}checkAch()}
function finishSide(C){const g=S.games.find(x=>x.id===C.gid);if(!g)return;S.rp+=C.rp;
 if(C.kind==='patch'){const b=Math.round(g.bugs),n=(g.patches||0)+1,r=Math.random()*(hasEgg('glitch')?.6:1)*((S.engTools||[]).includes('qa')?.8:1);g.patches=n;g.patched=1;let ic,tt,tx;
  if(r<.12){const add=Math.max(2,Math.round(b*.6));g.bugs=b+add;g.plan=Math.round(g.plan*.95);S.fans=Math.max(0,Math.round(S.fans*.99));ic='💥';tt='¡El parche rompió algo!';tx=`El parche ${n} de "${g.name}" arregló unas cosas y descompuso otras: ahora hay ${g.bugs} bugs. Los jugadores están molestos.`;news(`El parche de "${g.name}" sale peor que el remedio.`);sfx('bad')}
  else if(r<.42){const fx=Math.max(1,Math.round(b*.6));g.bugs=b-fx;if(n===1&&g.age<16)g.plan=Math.round(g.plan*1.06);ic='🩹';tt='Parche a medias';tx=`Se corrigieron ${fx} bugs, pero todavía quedan ${g.bugs}. Puedes sacar otro parche.`;sfx('coin')}
  else{g.bugs=0;if(g.age<16)g.plan=Math.round(g.plan*(n===1?1.12:1.04));S.fans+=Math.round(200+S.fans*.01*fanGain(S.fans));ic='✅';tt='Parche perfecto';tx=`Se corrigieron los ${b} bugs de "${g.name}". Los jugadores lo agradecen.`;news(`${S.name} lanza el parche ${n} de "${g.name}".`);sfx('good')}
  log(tx);const pn=[...PATCH_NOTES].sort(()=>Math.random()-.5).slice(0,Math.min(6,2+Math.ceil(b/5))).map(l=>l.replace('{p}',g.plat));if(ic==='💥')pn.push('Problema conocido: algunos jugadores reportan cierres nuevos tras actualizar.');openModal(`<div class="evc"><div class="evbig">${ic}</div><h2>${tt}</h2><p class="evt">${esc(tx)}</p><div class="pnotes"><b>Notas del parche v1.${g.num>1?g.num-1:0}.${n} · ${esc(g.name)}</b><ul>${pn.map(l=>`<li>${esc(l)}</li>`).join('')}</ul></div><div class="acts"><button class="btn y" data-close>Ok</button></div></div>`)}
 if(C.kind==='dlc')return finishDlc(C,g);
 if(C.kind==='rem'){g.remastered=1;const best=plats().slice().sort((a,b)=>market(b)-market(a))[0];const avg=clamp(g.total/4+.4+R(-.6,.6),1,10);const sc=CRITICS.map(()=>clamp(Math.round(avg+R(-1,1)),1,10)),total=sc.reduce((a,b)=>a+b);const sz=SIZES.find(x=>x.n===g.size)||SIZES[0];
  const G={...g,id:uid(),name:g.name+' Remasterizado',plat:best.n,y:year(),w:S.w,sc,total,sub:{...g.sub},plan:Math.round(fanBase(S.fans)*sz.m*market(best)*Math.pow(total/40,3)*4.5*.85),units:0,rev:0,age:0,cost:sideCost(g,'rem'),hist:[],goty:false,awards:0,rem:1,patched:0,dlc:0,remastered:1,bugs:0,num:g.num};
  S.games.push(G);news(`${S.name} relanza "${g.name}" remasterizado · ${total}/40`);sfx('launch');
  openModal(`<div class="sh"><h2>Remaster</h2></div><div class="launch">${coverHTML(G,'big pop')}</div><div class="pname ctr">${esc(G.name)}</div><div class="meta ctr">${G.genre} · ${G.theme} · ${G.plat}</div><div class="crit">${sc.map((v,i)=>`<div class="on"><b>${v}</b><small>${CRITICS[i]}</small></div>`).join('')}</div><div class="big">${total}/40</div><p class="note ctr">Los fans de siempre lo esperaban. Lo original tenía ${g.total}/40.</p><div class="acts"><button class="btn" data-share="${G.id}">Compartir</button><button class="btn y" data-close>¡A las tiendas!</button></div>`)}
 checkAch()}
const fanBase=f=>1200+3*Math.pow(Math.max(0,f),.8)/Math.sqrt(1+Math.max(0,f)/3e6);
const fanGain=f=>Math.max(.004,1/(1+Math.pow(Math.max(0,f)/4e6,1.6)));
const DEC=Array.from({length:16},(_,i)=>Math.exp(-i/4.5)),DS=DEC.reduce((a,b)=>a+b);
function salesTick(){let wu=0;const fb=country().b.fans||1;
 S.games.forEach(g=>{g.lw=0;if(g.age>=16)return;const u=Math.round(g.plan*DEC[g.age]/DS);g.units+=u;g.lw=u;(g.hist=g.hist||[]).push(u);g.rev+=u*9;S.money+=u*9;S.earned+=u*9;S.yrev+=u*9;S.fans+=u*(g.total>=32?.03:g.total>=24?.016:g.total<16?-.01:.005)*fb*fanGain(S.fans)*((S.decor||{}).troph?1.05:1);g.age++;wu+=u});
 S.rgames.forEach(g=>{g.lw=0;if(g.age>=16)return;const u=Math.round(g.plan*DEC[g.age]/DS);g.units+=u;g.lw=u;g.rev+=u*9;if(S.console&&g.plat===S.console.n){S.money+=u*3;S.console.roy=(S.console.roy||0)+u*3}const r=S.rivals[g.rv];if(r&&r.owned){S.money+=u*9*.3;S.earned+=u*9*.3}if(r){r.rev+=u*9;r.yrev+=u*9;r.fans+=u*(g.total>=32?.03:g.total>=24?.016:g.total<16?-.01:.005)*fanGain(r.fans)}g.age++});
 (S.extras||[]).forEach(x=>{if(x.age>=12)return;const pr=x.isx?[4,7,12][x.s||0]:6,u=Math.round(x.plan*DEC[x.age]/DS*1.35);x.units+=u;x.rev+=u*pr;S.money+=u*pr;S.earned+=u*pr;S.yrev+=u*pr;x.age++});
 S.weekUnits=wu;const c0=chart()[0];if(c0&&c0.me&&!S.top1){S.top1=true;news(`"${c0.name}" llegó al #1 de ventas.`)}}
function gameName(t){t=t||pick(TPOOL())[0];const W=NAMEW[t]||[t],a=pick(W),b=pick(W.filter(x=>x!==a))||a,r=Math.random();
 return r<.25?`${a} ${b}`:r<.5?`${a} ${pick(NAMEX)}`:r<.68?`${a}: ${pick(NAMEX)}`:r<.82?`${a} ${pick(['II','64','Zero','X','Prime','Nova'])}`:r<.92?`${pick(['El','La'])} ${a}`.replace(/^El ([A-Z][a-z]*a)$/,'La $1'):`${a}${pick(['craft','fall','born','land','punk','ville'])}`}
function mkStudio(r,diff){const g=[...new Set(r.fr.map(f=>f[1]))];return {n:r.n,c:r.c,tier:r.t,g:g.length?g:[pick(GENRES)[0]],sk:r.sk*[.88,1,1.1][diff||1],fans:r.f*R(.8,1.2),rev:0,yrev:0,games:0,dev:{left:RI(3,40)},fr:r.fr.map(([t,gg,th])=>({t,g:gg,th,num:0})),flops:0}}
const INDIE_A=['Pixel','Luna','Neón','Cactus','Lobo','Pato','Faro','Cometa','Ajolote','Nube','Cubo','Zorro','Tlacuache','Mango','Polilla','Rayo','Gato','Ámbar','Volcán','Colibrí','Bruma','Trébol','Kiwi','Órbita'],INDIE_B=[' Games',' Studio',' Interactive',' Works',' Bits',' Labs',' Arcade',' Collective',' Garage',' Softworks'];
function newIndie(){let n,t=0;do{n=pick(INDIE_A)+pick(INDIE_B);t++}while(t<20&&S.rivals.some(r=>r.n===n));const g=[pick(GPOOL())[0],pick(GPOOL())[0]];const r={n,c:pick(COUNTRIES).id,tier:'indie',g,sk:R(.34,.52),fans:RI(1000,6000),rev:0,yrev:0,games:0,dev:{left:RI(10,40)},fr:[],flops:0,born:year()};S.rivals.push(r);news(`Nace un nuevo estudio indie: ${n}.`);return r}
function rivalTick(){S.rivals.forEach((r,ri)=>{if(r.dead||r.owned==='merged')return;if(r.owned&&!r.acqd)acquire(r,ri,1);
 if(r.dev){if(--r.dev.left<=0)rivalRelease(r,ri);return}
 const p={big:.06,mid:.045,indie:.028}[r.tier||'mid'];if(Math.random()<p)r.dev={left:r.tier==='big'?RI(22,42):r.tier==='indie'?RI(16,40):RI(14,32)}});}
const numName=(t,n)=>n<=1?t:Math.random()<.7?`${t} ${n}`:`${t}: ${pick(NAMEX)}`;
const SKCAP={big:.74,mid:.68,indie:.64};
function rivalRelease(r,ri){r.dev=null;if(r.tier!=='indie'&&Math.random()<.12){const b=S.rgames.filter(x=>x.rv===ri&&!x.isx&&year()-x.y<=2&&x.total>=28).sort((a,c)=>c.total-a.total)[0];if(b){const t=clamp(Math.round(b.total-4+R(-5,5)),8,40),sc=CRITICS.map(()=>clamp(Math.round(t/4+R(-1,1)),1,10)),tot=sc.reduce((a,c)=>a+c);S.rgames.push({...b,id:uid(),name:b.name.replace(/:.*$/,'')+': '+pick(DLC_SUB),isx:1,sc,total:tot,y:year(),w:S.w,plan:Math.round(b.plan*.35),units:0,rev:0,age:0});r.games++;news(`${r.n} lanza una expansión de "${b.name}" · ${tot}/40`);return}}r.sk=Math.min(SKCAP[r.tier||'mid'],r.sk+R(.002,.01));const y=year(),tier=r.tier||'mid';r.fr=r.fr||[];
 let gn,th,name,f=null;const frOk=r.fr.filter(x=>!x.ly||y-x.ly>=2),useFr=frOk.length&&Math.random()<({big:.45,mid:.35,indie:.25})[tier];
 if(useFr){f=pick(frOk);f.ly=y;f.num=(f.num||0)+1;gn=f.g;th=f.th;name=numName(f.t,f.num)}else{gn=Math.random()<.75?pick(r.g):pick(GPOOL())[0];th=pick(TPOOL())[0];let t=0;do{name=gameName(th);t++}while(t<6&&S.rgames.some(x=>x.name===name))}
 let pl=pick(plats());if(S.console&&year()<=S.console.to&&Math.random()<.3)pl=S.console;
 const flag=f&&f.num>1&&Math.random()<.35?1:0,mp=tier==='big'&&Math.random()<.15?1.6:0;
 const avg=clamp(1.2+(r.sk+Math.min(.12,y*.006))*8.8+[-2,-.6,.4,1][comboOf(gn,th)]*.6+(flag?.6:0)+mp+(f&&f.num>=3?(Math.random()<.2?.8:-.3*(f.num-2)):0)+R(-2,.8)+(Math.random()<.04?1.2:0),1,10);
 const sc=CRITICS.map(()=>clamp(Math.round(avg+R(-1.2,1.2)),1,10)),total=sc.reduce((a,b)=>a+b);
 const szm=clamp(tier==='big'?1.5+(y-1)*.4:tier==='mid'?1.2+(y-1)*.25:1+(y-1)*.08,1,tier==='big'?7:tier==='mid'?4.5:2.2);
 const plan=fanBase(r.fans)*szm*market(pl)*Math.pow(total/40,3)*3*(tier==='big'?R(1.3,1.8):tier==='mid'?R(1.1,1.4):1)*trendMul(gn)*(f&&f.num>1?1.25:1)*R(.75,1.25);
 const sub={};KEYS.forEach(k=>sub[k]=clamp(Math.round(total/4+R(-1.6,1.6)),1,10));
 const G={id:uid(),name,base:f?f.t:name,fr:f?f.t:null,num:f?f.num:1,genre:gn,theme:th,plat:pl.n,y,w:S.w,sc,total,sub,plan:Math.round(plan),units:0,rev:0,age:0,rv:ri,studio:r.n,tech:TECH_EXP(y)+RI(-1,2)+(tier==='big'?1:0),size:szm<2?(tier==='indie'?'Pequeño':'Mediano'):szm<4?'Grande':'AAA',cv:RI(0,3),feat:tier!=='indie'&&y>=12&&Math.random()<.4?['mp']:[]};
 S.rgames.push(G);r.games++;if(S.rgames.length>320)S.rgames.splice(0,S.rgames.length-320);
 if(!f&&total>=35&&Math.random()<.5){r.fr.push({t:name,g:gn,th,num:1,ly:y});news(`¡Nace una saga! "${name}" de ${r.n} conquista a la crítica.`)}
 if(total<18)r.flops=(r.flops||0)+1;
 if(tier==='indie'&&total>=34&&r.fans>40000){r.tier='mid';news(`${r.n} deja de ser indie: su éxito lo convierte en estudio grande.`)}
 if(total>=30||tier==='big'||Math.random()<.35)news(`${r.n} lanza "${name}" (${gn}) · ${total}/40`)}
function monthTick(){S.fans=Math.max(0,Math.round(S.fans*(S.games.some(g=>g.age<16)?.997:.99)));S.rivals.forEach(r=>{if(!r.dead)r.fans*=1+R(-.004,.008)*r.sk});const pay=S.staff.reduce((a,s)=>a+s.sal,0)+Math.round(OFFICES[S.office].rent*1.5);S.money-=pay;if(pay)log(`Pagaste nómina y renta: ${$$(pay)}.`);if(S.loan){S.money-=S.loan.pay;S.loan.left--;if(S.loan.left<=0){S.loan=null;log('Terminaste de pagar el préstamo.')}}
 if(S.money<0){S.debt++;if(S.debt>=3)return gameOver();log(`Estás en números rojos (${S.debt}/3 meses). Consigue dinero rápido.`);sfx('bad')}else{if(S.debt>=2)S.survived=true;S.debt=0}
 if(S.console&&year()<=S.console.to){const u=Math.round(fanBase(S.fans)*.04*market(S.console)*R(.8,1.2)*(S.console.uf||1)*(S.console.slim?1.2:1));S.money+=u*(S.console.mg||35);S.console.units=(S.console.units||0)+u}
 if(rankStudios()[0].me)S.rank1=true;
 if(S.ipo){const lg=S.games[S.games.length-1];S.ipo.price=Math.max(1,+(S.ipo.price*(1+R(-.035,.04)+((lg?lg.total:24)-25)/700+(S.money<0?-.05:0))).toFixed(2));S.ipo.hist.push(S.ipo.price);if(S.ipo.hist.length>60)S.ipo.hist.shift()}
 if(S.w%48===40)esportsFinal();
 cands();const spot=S.spot>S.w;if(spot)S.hype=Math.max(S.hype,20);const ev=Math.random();if(ev<(spot?.16:.07))interEvent();else if(ev<.15)randomEvent();checkAch()}
function esportsFinal(){const act=(S.leagues||[]).filter(l=>l.until>=year());if(!act.length)return;let f=0,m=0;act.forEach(l=>{const g=S.games.find(x=>x.id===l.gid);const ff=Math.round(1000+S.fans*.012*fanGain(S.fans)),mm=Math.round(fanBase(S.fans)*1.5);f+=ff;m+=mm;if(g&&g.age<16)g.plan=Math.round(g.plan*1.1);news(`Gran final de la liga de "${l.name}": estadio lleno y millones viendo en línea.`)});S.fans+=f;S.money+=m;toast(`Finales de esports: +${fmt(f)} fans y ${$$(m)}`);sfx('award')}
function achPop(a){const e=document.createElement('div');e.className='achpop';e.innerHTML=`<div class="md"><span>${ACH_ICON[a.id]||'🏅'}</span></div><div><small>¡Logro desbloqueado!</small><b>${esc(a.n)}</b></div>`;document.body.appendChild(e);setTimeout(()=>e.remove(),3600)}
function checkAch(){ACH.forEach(a=>{if(!S.ach[a.id]&&a.f(S)){S.ach[a.id]=year();achPop(a);news(`Logro desbloqueado: ${a.n}.`);sfx('ach')}})}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),3200)}
let IEV=null;
function interEvent(){const opts=[];if(S.games.length)opts.push('int','int','let');if(S.fans>300&&S.games.length)opts.push('let');if(S.proj&&S.proj.wk>2)opts.push('lost');if(!opts.length)return;const k=pick(opts);
 if(k==='int'){const g=S.games[S.games.length-1],seen=S.seenQ=S.seenQ||[],okq=INTERVIEW.filter(q=>(!q.bugq||g.bugs>2)&&(!q.yr||year()>=q.yr)),fresh=okq.filter(q=>!seen.includes(q.q)),pool=fresh.length>=3?fresh:(S.seenQ=[],okq),qs=pool.map(v=>[Math.random()-(v.yr?.25:0),v]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]),rv=pick(S.rivals.filter(r=>!r.dead&&!r.owned)).n;qs.forEach(q=>S.seenQ.push(q.q));IEV={k,qs,i:0,rv,eff:{hype:0,fans:0,en:0},said:[],mag:pick(CRITICS)};return openModal(ievHtml(),true)}
 if(k==='let'){const g=pick(S.games.slice(-3));IEV={k,L:pick(LETTERS),game:g.name};return openModal(ievHtml(),true)}
 if(k==='lost'){const P=S.proj,lost=Math.round(KEYS.reduce((a,x)=>a+P.pts[x],0)*R(.18,.3));IEV={k,lost,cost:Math.round(Math.max(3000,SIZES[P.size].cost*.25)/500)*500};return openModal(ievHtml(),true)}}
function ivSub(t){const g=S.games[S.games.length-1]||{},f=FEAT.find(x=>(g.feat||[]).includes(x.id))||pick(FEAT);return t.replace(/\{rival\}/g,IEV.rv).replace(/\{genre\}/g,g.genre||'acción').replace(/\{feature\}/g,f.n).replace(/\{game\}/g,g.name||'tu juego').replace(/\{engine\}/g,S.engName||'tu motor')}
function ievHtml(){const E=IEV;
 if(E.k==='int'){if(E.i>=E.qs.length){return `<div class="evc"><div class="evbig">📰</div><h2>La entrevista sale publicada</h2><p class="evt">"${esc(S.name)} ${esc(E.said.join(', '))}", titula ${esc(E.mag)}.</p><p class="note">${E.eff.hype?`Hype ${E.eff.hype>0?'+':''}${Math.round(E.eff.hype)}%. `:''}${E.eff.fans?`Fans ${E.eff.fans>0?'+':''}${fmt(E.eff.fans)}. `:''}${E.eff.en?'El equipo se siente valorado.':''}</p><div class="acts"><button class="btn y" data-iev="done">Cerrar</button></div></div>`}
  const q=E.qs[E.i];return `<div class="evc"><div class="evbig">🎤</div><h2>Entrevista con ${esc(E.mag)}</h2><p class="note">Pregunta ${E.i+1} de ${E.qs.length}</p><p class="evt">"${esc(ivSub(q.q))}"</p>${q.a.map((a,ix)=>`<button class="btn ans" data-iev="${ix}">${esc(ivSub(a[0]))}</button>`).join('')}</div>`}
 if(E.k==='let'){const L=E.L;return `<div class="evc"><div class="evbig">💌</div><h2>Carta de un fan</h2><p class="evt">${esc(L.t.replace(/\{game\}/g,E.game))}</p>${E.done?`<p class="ctr">${esc(E.done)}</p><div class="acts"><button class="btn y" data-iev="done">Cerrar</button></div>`:L.a.map((a,ix)=>`<button class="btn ans" data-iev="${ix}" ${a[1].c&&S.money<a[1].c?'disabled':''}>${esc(a[0])}${a[1].c?' · '+$$(a[1].c):''}</button>`).join('')}</div>`}
 if(E.k==='lost'){return `<div class="evc"><div class="evbig">💾</div><h2>¡Se corrompió el disco!</h2><p class="evt">Un respaldo falló y se perdieron ${fmt(E.lost)} puntos de trabajo de "${esc(S.proj?S.proj.name:'')}".</p>${E.done?`<p class="ctr">${esc(E.done)}</p><div class="acts"><button class="btn y" data-iev="done">Cerrar</button></div>`:`<button class="btn ans" data-iev="0" ${S.money<E.cost?'disabled':''}>Pagar recuperación de datos · ${$$(E.cost)} (recupera casi todo)</button><button class="btn ans" data-iev="1">Rehacerlo (+2 semanas, se recupera todo)</button><button class="btn ans" data-iev="2">Dejarlo así (se pierde)</button>`}</div>`}}
function ievPick(ix){const E=IEV;if(ix==='done'){IEV=null;return close(true)}ix=+ix;
 if(E.k==='int'){const ef=E.qs[E.i].a[ix][1];if(ef.hype)E.eff.hype+=ef.hype;if(ef.fans){const f=Math.round((ef.fans>0?300:-150)+S.fans*ef.fans*fanGain(S.fans));E.eff.fans+=f}if(ef.en)E.eff.en+=ef.en;E.said.push(ivSub(ef.t));E.i++;
  if(E.i>=E.qs.length){S.hype=clamp(S.hype+E.eff.hype,0,100);S.fans=Math.max(0,S.fans+E.eff.fans);if(E.eff.en)S.staff.forEach(p=>p.en=Math.min(100,p.en+E.eff.en));news(`Entrevista: ${S.name} ${E.said[0]}.`);sfx('coin')}else sfx('click');$('#sheet').innerHTML=ievHtml();return}
 if(E.k==='let'){const ef=E.L.a[ix][1];if(ef.c){if(S.money<ef.c)return;S.money-=ef.c}if(ef.fans)S.fans+=Math.round((ef.fans>0?150:-80)+S.fans*ef.fans*fanGain(S.fans));if(ef.hype)S.hype=clamp(S.hype+ef.hype,0,100);E.done=ef.txt.replace(/\{game\}/g,E.game);sfx(ef.fans>0||ef.hype>0?'good':'click');$('#sheet').innerHTML=ievHtml();return}
 if(E.k==='lost'){const P=S.proj;const take=f=>{const tot=KEYS.reduce((a,x)=>a+P.pts[x],0)||1;KEYS.forEach(x=>P.pts[x]=Math.max(0,Math.round(P.pts[x]-E.lost*f*P.pts[x]/tot)))};
  if(ix===0){S.money-=E.cost;take(.1);E.done='Los de recuperación salvaron casi todo.'}if(ix===1){P.len+=2;E.done='El equipo rehace lo perdido: dos semanas más.'}if(ix===2){take(1);E.done='Se perdió el trabajo. Respaldar más seguido, anotado.'}sfx(ix===2?'bad':'coin');render();$('#sheet').innerHTML=ievHtml()}}
function randomEvent(){const g=S.games.filter(x=>x.age<16).slice(-1)[0];const E=[
 ()=>{const f=Math.round(300+S.fans*.03*fanGain(S.fans));S.fans+=f;return `Una revista te entrevistó: +${fmt(f)} fans.`},
 ()=>{S.rp+=10;return 'Hackathon de fin de semana en el estudio: +10 ideas.'},
 ()=>{const c=1500*year();S.money-=c;return `Se descompuso equipo de la oficina: -${$$(c)}.`},
 ()=>{if(!S.proj)return null;S.proj.wk=Math.max(0,S.proj.wk-1);return 'Se fue la luz toda una tarde: el proyecto se retrasó una semana.'},
 ()=>{if(!g)return null;g.plan=Math.round(g.plan*1.3);return `Un streamer famoso jugó "${g.name}": las ventas suben.`},
 ()=>{if(!g)return null;g.plan=Math.round(g.plan*.88);return `Circula una copia pirata de "${g.name}": las ventas bajan un poco.`},
 ()=>{const p=pick(S.staff);p[p.sp]=Math.min(99,p[p.sp]+3);return `${p.founder?'Tuviste':p.n+' tuvo'} una racha de inspiración: +3 en ${SK[p.sp]}.`}];
 const t=pick(E)();if(t){log(t);news(t);openModal(`<div class="evc"><div class="evbig">📰</div><h2>Mientras tanto…</h2><p class="evt">${esc(t)}</p><div class="acts"><button class="btn y" data-close>Ok</button></div></div>`)}}
function yearStart(){{const n=RI(1,3);for(let k=0;k<n;k++)newIndie();S.rivals.forEach(r=>{if(!r.dead&&!r.owned&&r.tier==='indie'&&r.games>=4&&(r.fans<3000||r.flops>=3)){r.dead=1;news(`${r.n} cierra sus puertas después de ${r.games} juegos.`)}})}
const y=year();S.trends=(S.trends||[]).filter(t=>t.until>S.w);const all=GPOOL().map(g=>g[0]).filter(g=>!S.trends.some(t=>t.g===g));
 const add=S.trends.length<2?2:S.trends.length<4&&Math.random()<.6?1:0;for(let i=0;i<add&&all.length;i++){const g=all.splice(RI(0,all.length-1),1)[0],d=Math.random()<.55?1:-1,len=RI(2,4);S.trends.push({g,d,until:S.w+len*48});news(d>0?`Nueva moda: ${g} empieza a pegar fuerte (durará unos ${len} años).`:`${g} empieza a pasar de moda.`)}
 S.trend={up:(S.trends.find(t=>t.d>0)||{}).g,down:(S.trends.find(t=>t.d<0)||{}).g,y};
 PLATS.filter(p=>p.from===y&&y>1).forEach(p=>news(`Sale a la venta la consola ${p.n}.`));PLATS.filter(p=>p.to===y-1).forEach(p=>news(`${p.n} deja de fabricarse.`));
 if(S.console&&S.console.to===y-1)news(`Tu consola ${S.console.n} sale del mercado.`);
 S.rivals.forEach(r=>r.yrev=0)}
function gotyBoom(g){const big=Math.max(g.plan*2.5,fanBase(S.fans)*6*(1+.1*year()));
 if(g.age<16){g.plan=Math.round(g.plan+big*.6);g.age=Math.min(g.age,6)}
 S.extras.push({id:uid(),name:g.name+': Edición Juego del Año',gid:g.id,plan:Math.round(big),age:0,units:0,rev:0,goty:1});
 S.spot=S.w+48;S.hype=Math.max(S.hype,40);S.fans=Math.round(S.fans*1.15+20000*(1+year()*.2));
 news(`¡${S.name} está en el ojo del huracán! Todos quieren saber qué sigue después de "${g.name}".`);
 Q.push(`<div class="evc"><div class="evbig">🌪️</div><h2>En el ojo del huracán</h2><p class="evt">Ganar el Juego del Año puso a ${esc(S.name)} en todas las portadas. "${esc(g.name)}" sale en una Edición Juego del Año y las ventas se disparan.</p><p class="note">Durante un año: el hype de tus juegos arranca alto, llegan más entrevistas, mejores candidatos y la prensa te sigue de cerca… también para criticarte.</p><div class="acts"><button class="btn y" data-close>¡A disfrutarlo!</button></div></div>`)}
function yearEnd(){const y=year()-1;const all=[...S.games.map(g=>({...g,me:true,studio:S.name})),...(S.extras||[]).filter(x=>x.total).map(x=>({...x,me:true,studio:S.name})),...S.rgames].filter(g=>g.y===y);const studioRev=[{n:S.name,me:true,v:S.yrev},...S.rivals.filter(r=>!r.dead).map(r=>({n:r.n,v:r.yrev}))];S.yrev=0;S.rivals.forEach(r=>r.yrev=0);
 if(all.length<3){log(`Terminó el año ${y}.`);return}
 const exps=all.filter(g=>g.isx),main=all.filter(g=>!g.rem&&!g.isx),nz=()=>Math.random()*.6;
 const tierOf=g=>g.me?(S.fans>2e6?'big':S.fans>2e5?'mid':'indie'):((S.rivals[g.rv]||{}).tier||'mid'),gw=S.trophies.filter(t=>t.cat==='Juego del Año'&&t.y>=y-3).length,jury=g=>R(-1.2,1.2)+({big:.5,mid:.15,indie:-.5})[tierOf(g)]+(g.size==='Pequeño'?-.6:0)-(g.me?Math.min(2,gw*.7):0)-((g.num||1)>=4?((g.num||1)-3)*1.5:0)+(g.total>=40?2:g.total>=38?.8:0);
 const cats=[{id:'goty',n:'Juego del Año',f:g=>g.total*(1+((GOTY_P[g.genre]||1)-1)*.5)+jury(g)},{id:'div',n:'Más Divertido',f:g=>g.sub.div*4+g.total/10+nz()},{id:'cre',n:'Mejor Historia y Mundo',f:g=>g.sub.cre*4+g.total/10+nz()},{id:'gra',n:'Mejores Gráficos',f:g=>g.sub.gra*4+(g.tech||0)+nz()},{id:'son',n:'Mejor Sonido',f:g=>g.sub.son*4+g.total/10+nz()},{id:'tec',n:'Innovación Técnica',f:g=>(g.tech||0)*3+g.total/8+nz()},{id:'ind',n:'Mejor Juego Independiente',f:g=>['Pequeño','Mediano'].includes(g.size)?g.total+nz():-1}];
 const cnt={};main.forEach(g=>cnt[g.genre]=(cnt[g.genre]||0)+1);Object.entries(cnt).filter(e=>e[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,3).forEach(([gn])=>cats.push({id:'g',n:'Mejor juego de '+gn,f:g=>g.genre===gn?g.total+nz():-1}));
 if(main.filter(g=>g.num>1).length>=2)cats.push({id:'seq',n:'Mejor Secuela',f:g=>g.num>1?g.total+nz():-1});
 if(all.some(g=>g.rem))cats.push({id:'rem',n:'Mejor Remaster',f:g=>g.rem?g.total+nz():-1,pool:all});
 const FAM=['Party','Plataformas','Carreras','Deportes','Simulación','Puzzle','Ritmo','Básquetbol'],MPG=['Shooter','Battle Royale','Party','MMO','Deportes','Carreras','Lucha'];
 cats.push({id:'fam',n:'Mejor Juego Familiar',f:g=>FAM.includes(g.genre)||FAM.includes(g.theme)||['Mascotas','Granja','Océano','Dinosaurios'].includes(g.theme)?g.total+nz():-1});
 cats.push({id:'mp',n:'Mejor Multijugador',f:g=>(g.mp||(g.feat||[]).includes('mp')||MPG.includes(g.genre))?g.total+(g.mp?2:0)+nz():-1});
 cats.push({id:'deb',n:'Revelación del Año',f:g=>{if(g.me)return S.games.filter(x=>!x.acq).length<=3?g.total+nz():-1;const r=S.rivals[g.rv];return r&&(r.born>=y-2||r.games<=2)?g.total+2+nz():-1}});
 if(exps.length)cats.push({id:'exp',n:'Mejor Expansión',f:g=>g.isx?g.total+nz():-1,pool:exps});
 cats.push({id:'worst',n:'Peor Juego del Año',f:g=>50-g.total+nz(),bad:1});
 let wins=0,prize=0;const C=[];
 cats.forEach(c=>{const pool=c.pool||main,nom=pool.filter(g=>c.f(g)>=0).map(g=>({g,v:c.f(g)})).sort((a,b)=>b.v-a.v).slice(0,10);if(!nom.length)return;if(c.bad&&nom[0].g.total>20)return;const w=nom[0].g;
  if(c.bad){if(w.me){S.worst=1;S.fans=Math.round(S.fans*.96);news(`"${w.name}" se lleva el Peor Juego del Año. Auch.`)}}
  else if(w.me){wins++;const pz=Math.round((c.id==='goty'?AWARD_PRIZE.goty:AWARD_PRIZE.cat)*(1+.12*(y-1)));prize+=pz;S.trophies.push({y,cat:c.n,game:w.name});const og=S.games.find(x=>x.id===w.id);if(og){og.awards=(og.awards||0)+1;if(c.id==='goty'){og.goty=true;gotyBoom(og)}}else if(c.id==='goty'){const ox=(S.extras||[]).find(x=>x.id===w.id);if(ox){ox.plan*=3;ox.age=Math.min(ox.age,4)}}}
  else{const r=S.rivals[w.rv];if(r)r.fans*=c.id==='goty'?1.08:1.03;if(c.id==='goty'){const rg=S.rgames.find(x=>x.id===w.id);if(rg){rg.plan=Math.round(rg.plan*2.5);rg.age=Math.min(rg.age,6)}}}
  if(c.id==='goty')news(`"${w.name}" de ${w.me?S.name:w.studio} gana el Juego del Año ${y}.`);
  C.push({n:c.n,bad:!!c.bad,noms:nom.map(x=>({id:x.g.id,name:x.g.name,studio:x.g.me?S.name:x.g.studio,me:!!x.g.me,genre:x.g.genre,theme:x.g.theme,plat:x.g.plat,total:x.g.total,cv:x.g.cv}))})});
 const sr=studioRev.sort((a,b)=>b.v-a.v);if(sr[0].me){wins++;prize+=Math.round(60000*(1+.12*(y-1)));S.trophies.push({y,cat:'Estudio del Año',game:'—'})}
 C.push({n:'Estudio del Año',studio:1,noms:sr.slice(0,10).map(s=>({name:s.n,studio:$$(s.v)+' en ventas',me:!!s.me}))});
 const shuf=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);C.forEach(k=>{k.fin=shuf(k.noms.slice(0,Math.min(5,k.noms.length)));k.all=shuf(k.noms.slice())});
 if(wins&&S.ipo)S.ipo.price=+(S.ipo.price*(1+.04*wins)).toFixed(2);
 if(wins){S.money+=prize;S.fans=Math.round(S.fans*(1+.04*wins*fanGain(S.fans))+1500*wins)}
 S.awardsHist.push({y,cats:C.map(c=>({n:c.n,bad:c.bad,w:c.noms[0]}))});if(S.awardsHist.length>40)S.awardsHist.shift();
 const bg=S.games.filter(g=>g.y===y).sort((a,b)=>(b.goty?1:0)-(a.goty?1:0)||b.total-a.total)[0];
 CER={y,C,i:-1,open:false,stage:0,wins,prize,share:wins&&bg?bg.id:null};openModal(cerHtml(),true);sfx('phase');checkAch()}
let CER=null;
function cerHtml(){return `<div class="stage"><div class="curt l"></div><div class="curt r"></div><div class="beam b1"></div><div class="beam b2"></div>${cerInner()}<div class="crowd">${Array.from({length:18},(_,i)=>`<i style="--d:${(i%5)*.13}s;--h:${18+(i*7)%14}px"></i>`).join('')}</div></div>`}
function cerInner(){const c=CER;if(c.i<0)return `<div class="cer"><div class="spot"></div><h2 class="cert">Premios Insert ${c.y}</h2><p class="ctr">Las luces se apagan, la alfombra roja está lista y la industria entera está en el auditorio. ${c.C.length} categorías esta noche.</p><div class="acts"><button class="btn y" data-cer="next">Que empiece la ceremonia</button></div></div>`;
 if(c.i>=c.C.length)return `<div class="cer"><h2 class="cert">Fin de la ceremonia</h2><p class="ctr big2">${c.wins?`🏆 ×${c.wins}`:'😶'}</p><p class="ctr">${c.wins?`Ganaste ${c.wins} ${c.wins>1?'premios':'premio'}: ${$$(c.prize)} y una ola de fans.`:'Esta vez no te llevaste nada. El año que entra es tuyo.'}</p><div class="acts">${c.share?`<button class="btn" data-share="${c.share}">Compartir</button>`:''}<button class="btn y" data-cer="end">Salir del auditorio</button></div></div>`;
 const k=c.C[c.i],W=k.noms[0],st=c.open?2:c.stage||0,list=st===0?k.all:k.fin,nx=k.noms.length>5;
 const row=(n,ix)=>{const win=st===2&&n===W;return `<div class="nom${st===0?' tiny':''}${win?' win':''}${st===2&&!win?' lose':''}${n.me?' me':''}">${n.theme?coverHTML(n,'sm'):'<div class="cover sm ph">🏢</div>'}<div><b>${esc(n.name)}</b><small>${esc(n.studio)}</small></div>${win?'<span class="tro2">'+(k.bad?'💩':'🏆')+'</span>':''}</div>`};
 return `<div class="cer"><p class="note ctr">Categoría ${c.i+1} de ${c.C.length}</p><h2 class="cert${k.bad?' bad':''}">${esc(k.n)}</h2><p class="ctr note">${st===0?`Los ${list.length} nominados:`:st===1?'Los finalistas son…':W.me?(k.bad?'Uy… el sobre dice tu nombre.':'¡Y el premio es para TI!'):'Y el premio es para…'}</p>
 <div class="noms${st===0?' many':''}">${list.map(row).join('')}</div>
 ${st===2&&W.me&&!k.bad?`<div class="conf">${Array.from({length:24},()=>`<i style="--x:${RI(-170,170)}px;--r:${RI(-300,300)}deg;--d:${R(.9,1.8).toFixed(2)}s;--l:${RI(5,95)}%;background:${pick(['#ffd23f','#ff5a4e','#2fd4c4','#ff5fa8'])}"></i>`).join('')}</div>`:''}
 <div class="acts">${st===2?`<button class="btn y" data-cer="next">${c.i<c.C.length-1?'Siguiente categoría':'Terminar'}</button>`:st===0&&nx?`<button class="btn y" data-cer="fin">Ver finalistas</button>`:`<button class="btn y" data-cer="open">Abrir el sobre</button>`}</div></div>`}
function expo(){const best=Math.max(10,...S.games.slice(-3).map(g=>g.total)),base=(1000+S.fans*.12*fanGain(S.fans))*(best/30);const c1=15000+year()*2000,c2=80000+year()*10000;S.expo={c1,c2,base};
 openModal(`<div class="sh"><h2>GameExpo ${year()}</h2></div><p>Llegó la feria de videojuegos más grande del año. Tus rivales ya rentaron stand. ¿Vas?</p><div class="card"><b>Stand chico</b> · ${$$(c1)}<div class="note">Unos ${fmt(base)} fans nuevos.</div><button class="btn y" data-expo="1" ${S.money<c1?'disabled':''}>Rentar</button></div><div class="card"><b>Stand grande</b> · ${$$(c2)}<div class="note">Unos ${fmt(base*3.2)} fans nuevos y +20% de hype.</div><button class="btn y" data-expo="2" ${S.money<c2?'disabled':''}>Rentar</button></div><div class="acts"><button class="btn" data-close>No ir este año</button></div>`)}
function reviews(G,c,bugs,target){const sub=G.sub,ks=KEYS.slice().sort((a,b)=>sub[b]-sub[a]),used=new Set(),fs=(G.feat||[]).map(id=>(FEAT.find(f=>f.id===id)||{}).n).filter(Boolean);
 const fill=t=>t.replace(/\{g\}/g,G.genre).replace(/\{t\}/g,G.theme).replace(/\{p\}/g,G.plat).replace(/\{f\}/g,fs.length?pick(fs):'el diseño');
 const take=a=>{const f=a.filter(x=>!used.has(x));const t=pick(f.length?f:a);used.add(t);return fill(t)};
 return G.sc.map((v,i)=>{const st=CRIT_STYLE[i]||CRIT_STYLE[0],band=v>=8?'hi':v>=5?'mid':'lo',bits=[take(REV2.open[band])];
  const pool=[];const hk=ks[Math.floor(Math.random()*2)],lk=ks[3-Math.floor(Math.random()*2)];
  if(sub[hk]>=6)pool.push(()=>take(REV2.good[hk]));if(sub[lk]<=6)pool.push(()=>take(REV2.bad[lk]));
  if(st.tech||Math.random()<.4){if(G.tech!=null&&G.tech>TECH_EXP(G.y)+1)pool.push(()=>take(REV2.ctx.techHi));if(G.tech!=null&&G.tech<TECH_EXP(G.y))pool.push(()=>take(REV2.ctx.techLo))}
  if(fs.length&&Math.random()<.6)pool.push(()=>take(REV2.ctx.feat));
  if(bugs>target*.03)pool.push(()=>take(REV2.ctx.bugs));else if(bugs===0)pool.push(()=>take(REV2.ctx.clean));
  if(c>=3)pool.push(()=>take(REV2.ctx.comboHi));if(c===0)pool.push(()=>take(REV2.ctx.comboLo));
  if(G.num>1)pool.push(()=>take(v>=7?REV2.ctx.seqHi:REV2.ctx.seqLo));if(G.rem)pool.push(()=>take(REV2.ctx.rem));
  for(let k=0;k<st.n-1&&pool.length;k++)bits.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]());
  if(st.close)bits.push(take(REV2.close[band]));return bits.join(' ')})}
function franchises(){const m={};S.games.forEach(g=>{const k=g.fr||g.id;if(!m[k]||m[k].num<(g.num||1))m[k]=g});return Object.values(m)}
function release(){const P=S.proj,sz=SIZES[P.size],g=genre(P.genre),pl=findPlat(P.plat);
 const AW=AREA_W[P.genre]||Array(9).fill(.6);let align=0;for(let ph=0;ph<3;ph++){const al=(P.alloc||[])[ph]||[34,33,33],ta=al.reduce((a,b)=>a+b)||1,w=AW.slice(ph*3,ph*3+3),tw=w.reduce((a,b)=>a+b);align+=1-.5*al.reduce((a,v,j)=>a+Math.abs(v/ta-w[j]/tw),0)}align/=3;
 const gx=GFX.find(x=>x.id===P.gfx)||GFX[1],fs=(P.feat||[]).map(id=>FEAT.find(x=>x.id===id)).filter(Boolean),tech=gx.tech+fs.reduce((a,x)=>a+x.tech,0),texp=TECH_EXP(year());
 const alignMul=.55+.6*align*align,techMul=clamp(1+.07*(tech-texp),.65,1.2),featMul=fs.reduce((m,f)=>m*(f.g.includes(P.genre)?1.06:1.01)*((S.engFeat||[]).includes(f.id)?1.03:1),1);
 const hits=S.games.filter(x=>!x.rem&&!x.acq).slice(-4).filter(x=>x.total>=30).length;
 const q=KEYS.reduce((a,k,i)=>a+P.pts[k]*g[2][i],0)/g[2].reduce((a,b)=>a+b)*4*(1+.08*(P.more||0))*(1-.08*(P.cut||0))*(1-.06*(P.rush||0))*alignMul*techMul*featMul,ys=sz.t*(1+.13*(year()-1)),bar=barOf(hits),target=ys*bar,r=q/target;P.qn=q/ys;
 const hidden=Math.round(P.hb||0);P.bugs+=hidden;
 const c=comboOf(P.genre,P.theme);const last=S.games[S.games.length-1];let rep=0,notes=[];
 if(hidden>0)notes.push(`Tras el lanzamiento los jugadores encontraron ${hidden} bugs que nadie había visto.`);if(tech<texp)notes.push(`Se ve anticuado: el público ya espera más tecnología.`);if(tech>texp+1)notes.push('La tecnología impresiona: está adelantado a su época.');if(align>=.93)notes.push('El equipo puso el esfuerzo justo donde el género lo pide.');else if(align<.7)notes.push('El esfuerzo se fue a lo que menos le importa a este género.');if(hits>=2)notes.push('Después de tantos éxitos, la crítica te exige más.');if(S.spot>S.w)notes.push('Después del GOTY, todos esperan una obra maestra.');if((S.bestN||0)*.8>1+.12*hits&&r<1)notes.push('La crítica lo compara con tu mejor juego… y sale perdiendo.');
 const prev=P.seq?S.games.find(x=>x.id===P.seq):null;
 if(!prev&&last&&last.genre===P.genre){rep=last.theme===P.theme?1.2:.3;if(rep>1)notes.push('La crítica siente que repetiste la fórmula.')}
 let seqMod=0;const kel=hasK();if(P.mk&&P.mk.demo){if(r>=.85){seqMod+=.3;notes.push('La demo gratis convenció a la crítica antes del lanzamiento.')}else if(r<.6){seqMod-=.3;notes.push('La demo dejó dudas entre los críticos.')}}if(P.mk&&P.mk.event)notes.push('El evento de lanzamiento llenó las tiendas el primer día.');if(kel){seqMod+=.3;notes.push('¿Alguien más vio a Kéltis en los créditos? Los fans ya están buscando el cameo.')}if(P.genre===KEL_G&&P.theme===KEL_T&&kel){seqMod+=.6;notes.push('La crítica se rinde: un musical de gira con Kéltis al frente.')}
 if(prev){if(S.w-prev.w<48){seqMod-=.6;notes.push('Secuela apresurada: salió muy pronto.')}const pf=prev.feat||[],innov=fs.filter(f=>!pf.includes(f.id)).length+((GFX.find(x=>x.id===prev.gfx)||GFX[1]).tech<gx.tech?2:0);if(innov<2){seqMod-=.6;notes.push('La secuela no innova: es más de lo mismo.')}else if(innov>=4){seqMod+=.4;notes.push('La secuela se reinventa y sorprende.')}}
 const remOf=P.rem?S.games.find(x=>x.id===P.rem):null;if(remOf){seqMod+=.3;notes.push(`Los fans de ${remOf.name} celebran el regreso.`)}
 if(P.genre===KEL_G&&P.theme===KEL_T&&!kel)seqMod-=1;
 const base=10*(1-Math.exp(-1.2*r))+[-2,-.5,.5,1.3][c]+(pl.fav.includes(P.genre)?.4:0)-bugHit(P.bugs,sz)[0]-rep+seqMod;
 let score=clamp(base,1,bugHit(P.bugs,sz)[1]);if(P.bugs>=6*sz.bug)notes.push(`Los ${P.bugs} bugs no pasaron desapercibidos para la crítica.`);if(prev&&score<prev.total/4-1){score=clamp(score-.4,1,10);notes.push('No supera a la entrega anterior.')}
 const sc=CRITICS.map(()=>clamp(Math.round(score+R(-1.5,1.5)),1,10)),total=sc.reduce((a,b)=>a+b),avg=total/4;
 const rat=KEYS.map(k=>P.pts[k]+1),rm=rat.reduce((a,b)=>a+b)/4;const sub={};KEYS.forEach((k,i)=>sub[k]=clamp(Math.round(avg+2.5*(rat[i]/rm-1)+R(-.7,.7)),1,10));
 const cty=country();const local=cty.g.includes(P.genre)||cty.t.includes(P.theme);
 let comp=P.rivalHit?.85:1,rivals=[];if(P.mp)notes.push('El modo multijugador alargó la vida del juego.');S.rgames.filter(x=>!x.isx&&x.genre===P.genre&&S.w-x.w<=6&&x.total>=total).forEach(x=>{comp*=.86;rivals.push(x)});comp=Math.max(.55,comp);
 const tr=trendMul(P.genre);S.bestN=Math.min(2,Math.max((S.bestN||0)*.95,Math.min(2,P.qn||0)));
 const fame=prev?1+Math.max(-.3,(prev.total/40-.5)*1.6):1;
 const plan=fanBase(S.fans)*sz.m*market(pl)*(pl.own?1.2:1)*(pl.fav.includes(P.genre)?1.25:1)*Math.pow(avg/10,3)*(3.3+1.2*Math.max(0,1-(year()-1)/4))*(1+S.hype/100)*(local?1.15:1)*comp*tr*fame*(S.up.online?1.15:1)*(kel?1.08:1)*(P.mk&&P.mk.event?1.12:1)*(P.mp?1.15:1);
 const G={id:uid(),name:P.name,genre:P.genre,theme:P.theme,plat:P.plat,size:sz.n,y:year(),w:S.w,sc,total,sub,plan:Math.round(plan),units:0,rev:0,age:0,cost:P.cost,combo:c,bugs:P.bugs,hist:[],fr:prev?(prev.fr||prev.id):null,num:prev?(prev.num||1)+1:1,me:true,cv:RI(0,3),gfx:P.gfx,feat:[...(P.feat||[])],align,tech,rem:P.rem?1:0,trendy:trendMul(P.genre)>1};if(remOf)G.remOf=remOf.id;
 if(P.bugs===0)S.cleanRel=(S.cleanRel||0)+1;
 const know=(S.know[P.genre]=S.know[P.genre]||{}),cand=AREAS.flat().map((A,ix)=>({A,w:AW[ix]})).filter(x=>!know[x.A.id]&&(x.w>=.9||x.w<=.3));let learned='';if(cand.length){const x=pick(cand);know[x.A.id]=x.w>=.9?'hi':'lo';learned=x.w>=.9?`En ${P.genre}, ${x.A.n} es clave.`:`En ${P.genre}, ${x.A.n} casi no importa.`}G.rev2=reviews(G,c,P.bugs,target);
 S.games.push(G);S.disc[P.genre+'|'+P.theme]=c;S.proj=null;S.hype=0;
 if(rivals.length)notes.push(`Compite contra "${rivals[0].name}" de ${rivals[0].studio}.`);
 if(tr>1)notes.push(`${P.genre} está de moda este año.`);if(tr<1)notes.push(`${P.genre} va a la baja este año.`);
 if(local)notes.push(`Al público de ${cty.n} le encanta este tipo de juego.`);
 const verdict=total>=36?'¡Obra maestra! Va directo al salón de la fama.':total>=30?'La crítica lo ama.':total>=22?'Un juego sólido.':total>=14?'Reseñas tibias.':'La crítica lo destrozó.';
 news(`${S.name} lanza "${G.name}" (${G.genre}) · ${total}/40`);
 openModal(`<div class="sh"><h2>¡Lanzamiento!</h2></div><div class="launch">${coverHTML(G,'big pop')}<div class="conf">${Array.from({length:26},()=>`<i style="--x:${RI(-170,170)}px;--r:${RI(-300,300)}deg;--d:${R(.9,1.8).toFixed(2)}s;--l:${RI(5,95)}%;background:${pick(['#ffd23f','#ff5a4e','#2fd4c4','#ff5fa8','#3aa65a'])}"></i>`).join('')}</div></div><div class="pname ctr">${esc(G.name)}</div><div class="meta ctr">${G.genre} · ${G.theme} · ${G.plat}${G.num>1?' · Secuela':''}</div><div class="crit rv">${G.rev2.map((t,i)=>`<div><b>${sc[i]}</b><span><small>${CRITICS[i]}</small>“${esc(t)}”</span></div>`).join('')}</div><div class="big">${total}/40</div><p class="ctr">${verdict}</p><p class="ctr note">Combinación ${G.genre} + ${G.theme}: <span class="lv lv${c}">${CLV[c]}</span>${P.bugs>3?` · Salió con ${Math.round(P.bugs)} bugs`:''}</p>${notes.map(n=>`<p class="note ctr">${esc(n)}</p>`).join('')}${learned?`<div class="tip"><p>📒 <b>Lo que aprendiste:</b> ${esc(learned)} Se marcará en las barras de la próxima vez.</p></div>`:''}<div class="acts"><button class="btn" data-share="${G.id}">Compartir</button><button class="btn y" data-close>¡A las tiendas!</button></div>`);
 if(total>=26){S.celeb=frameT+28;S.staff.forEach((p,i)=>bubble(i,pick(['¡Sí!','¡Yeah!','¡Lo logramos!','¡GG!']),'cash',i*120+300))}
 sfx('launch');setTimeout(()=>sfx(total>=26?'good':total<16?'bad':'coin'),2200);log(`"${G.name}" ya está a la venta.`);checkAch()}
function gameOver(){S.over=true;save();sfx('bad');openModal(`<div class="sh"><h2>Bancarrota</h2></div><p>Tres meses seguidos en números rojos. El banco cerró ${esc(S.name)}.</p><p>Hiciste ${S.games.length} juegos, ganaste ${S.trophies.length} trofeos y vendiste ${$$(S.earned)}.</p><div class="acts"><button class="btn y" data-act="toTitle">Volver al título</button></div>`,true)}
function endCareer(){const rk=rankStudios();const pos=rk.findIndex(x=>x.me)+1;sfx('award');
 openModal(`<div class="sh"><h2>Fin de la carrera</h2></div><p>Pasaron 30 años desde que abriste el garage. ${esc(S.name)} terminó en el lugar <b>#${pos}</b> de la industria.</p><div class="card"><div class="row"><span>Juegos</span><b>${S.games.length}</b></div><div class="row"><span>Trofeos</span><b>${S.trophies.length}</b></div><div class="row"><span>Ventas totales</span><b>${$$(S.earned)}</b></div><div class="row"><span>Fans</span><b>${fmt(S.fans)}</b></div></div><p class="note">Puedes seguir jugando todo lo que quieras.</p><div class="acts"><button class="btn y" data-close>Seguir jugando</button></div>`)}
function acquire(r,ri,old){r.owned=true;r.acqd=1;r.sk=Math.min(.95,r.sk+.04);const got=[];
 (r.fr||[]).forEach(f=>{const last=S.rgames.filter(x=>x.rv===ri&&!x.isx&&(x.fr===f.t||x.base===f.t||x.name===f.t)).sort((a,b)=>b.w-a.w)[0];const sc=last?last.sc:CRITICS.map(()=>RI(6,9)),total=last?last.total:sc.reduce((a,b)=>a+b);
  const G={id:uid(),name:last?last.name:f.t,genre:f.g,theme:f.th,plat:last?last.plat:plats()[0].n,y:last?last.y:year(),w:last?last.w:S.w,sc,total,sub:last?{...last.sub}:{div:7,cre:7,gra:7,son:7},plan:0,units:last?last.units:0,rev:0,age:16,cost:0,hist:[],awards:0,bugs:0,num:Math.max(1,f.num||1),acq:r.n,feat:last&&last.feat||[],gfx:'2d',cv:last?last.cv:0,size:last?last.size:'Mediano'};
  if(!S.games.some(x=>x.name===G.name)){S.games.push(G);got.push(G.name)}f.sold=1});
 r.fr=[];const fg=old?0:Math.round(r.fans*.25);S.fans+=fg;r.fans=Math.round(r.fans*.75);
 const q=20+year()*2.5+Math.log10(S.fans+10)*3+r.sk*15;const tal=old?[]:[0,1].map(()=>{const p=person(q+R(2,10));p.from=r.n;return p});S.cands=[...tal,...(S.cands||[])].slice(0,6);
 if(!old)news(`${S.name} compra a ${r.n}.`);log(`Compraste ${r.n}.`);sfx('award');checkAch();
 openModal(`<div class="evc"><div class="evbig">🏢</div><h2>${esc(r.n)} ahora es tuyo</h2><p class="evt">Sus juegos te dejan 30% de cada venta y ahora usan tu tecnología.</p>${got.length?`<p class="note"><b>Sagas que ahora te pertenecen</b> (puedes hacerles secuela desde Nuevo juego):</p><ul class="pnotes">${got.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:'<p class="note">No tenía sagas propias.</p>'}${old?'':`<p class="note">+${fmt(fg)} fans se pasan a tu estudio. ${tal.map(p=>esc(p.n)).join(' y ')} quieren trabajar contigo: búscalos en Contratar.</p>`}<div class="acts"><button class="btn y" data-close>¡Bienvenidos!</button></div></div>`)}
const rivalPrice=r=>Math.round((r.rev*.6+r.fans*30+5e6)/1e5)*1e5;
function rankStudios(){return [{n:S.name,me:true,fans:S.fans,rev:S.earned,games:S.games.length,c:S.country},...S.rivals.filter(r=>!r.dead).map(r=>({n:r.n,fans:r.fans,rev:r.rev,games:r.games,c:r.c,owned:r.owned,tier:r.tier}))].sort((a,b)=>b.fans-a.fans)}

/* ---------- render ---------- */
function render(){if(!S||screen!=='game')return;
 $('#hName').textContent=S.name;$('#hDate').textContent=`${country().n} · Año ${year()}`;const MES=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];$('#calTxt').innerHTML=`<b>${MES[month()-1]}</b> · Semana ${wk()} de 4`;$('#calPips').innerHTML=[1,2,3,4].map(i=>`<i class="${i<wk()?'d':i===wk()?'c':''}"></i>`).join('');$('#calYear').innerHTML=Array.from({length:12},(_,i)=>`<i class="${i<month()-1?'d':i===month()-1?'c':''}"></i>`).join('');
 const m=$('#hMoney');m.textContent=$$(S.money);m.classList.toggle('neg',S.money<0);$('#hFans').textContent=fmt(S.fans);$('#hRp').textContent=Math.floor(S.rp);$('#hTro').textContent=S.trophies.length;
 document.querySelectorAll('[data-spd]').forEach(b=>b.classList.toggle('on',+b.dataset.spd===S.speed));
 if(S.tutOff)TABS.forEach(t=>S.tabs[t.id]=1);
 TABS.forEach(t=>{if(!S.tabs[t.id]&&t.f&&t.f(S)){S.tabs[t.id]=1;S.newTab=t.id;openModal(`<div class="sh"><h2>¡Nueva pestaña!</h2></div><div class="newtab"><i>${{new:'+',team:'EQ',mkt:'$',res:'ID',cat:'CT',off:'ST'}[t.id]}</i><b>${t.n}</b></div><p>${t.d}</p><div class="acts"><button class="btn y" data-close>Va</button></div>`)}});
 document.querySelectorAll('.pad [data-open]').forEach(b=>{const id=b.dataset.open;b.hidden=!S.tabs[id];b.classList.toggle('pulse',S.newTab===id)});
 $('#bTeam').classList.toggle('dot',S.staff.length<capOf(S.office)&&S.w<8);
 let h='';const tip=S.tutOff?null:TIPS.find(t=>!S.tips[t.id]&&t.f(S));if(tip)h+=`<div class="tip"><p>${tip.t}</p><div class="flex"><button class="mini" data-tip="${tip.id}">Entendido</button><button class="mini" data-act="tipoff">Ya no mostrar consejos</button></div></div>`;
 const en=Math.round(S.staff.reduce((a,p)=>a+p.en,0)/S.staff.length);
 if(S.proj){const P=S.proj,ph=phaseOf(P),fo=FOCUS[ph].find(x=>x[0]===((P.focus||[])[ph]||'bal')),left=P.len-P.wk,e=estScore(P),vibe=e>=32?['Va para obra maestra','k-son']:e>=26?['Pinta muy bien','k-son']:e>=18?['Va regular','k-div']:['Va flojo','k-bug'];
  const segs=[[0,1/3],[1/3,2/3],[2/3,1]].map(([a,b],i)=>{const f=clamp((P.wk/P.len-a)/(b-a),0,1);return `<div class="seg${i===ph?' on':''}${f>=1?' done':''}" style="flex:${b-a}"><i style="width:${f*100}%"></i><span>${['Etapa 1','Etapa 2','Etapa 3'][i]}</span></div>`}).join('');
  h+=`<div class="pname">${esc(P.name)}</div><div class="meta">${P.genre} · ${P.theme} · ${P.plat} · ${SIZES[P.size].n}${P.seq?' · Secuela':''}</div>
  <div class="phs">${segs}</div><div class="row"><span>${AREAS[ph].map((A,j)=>`${A.i} ${Math.round(((P.alloc||[])[ph]||[34,33,33])[j]/(((P.alloc||[])[ph]||[34,33,33]).reduce((a,b)=>a+b)||1)*100)}%`).join(' · ')}${P.crunch?' · <b class="k-bug">horas extra</b>':''}${P.free>0?' · freelance '+P.free+' sem':''}</span><span>Faltan <b>${left}</b> sem</span></div>
  <div class="pts">${KEYS.map(k=>`<div><i class="ic">${ICO[k]}</i><b class="k-${k}">${P.pts[k]}</b><small>${LAB[k]}</small></div>`).join('')}<div><i class="ic">🐞</i><b class="k-bug">${Math.round(P.bugs)}</b><small>Bugs</small></div></div>
  <div class="vibe"><span>¿Cómo va?</span><b class="${vibe[1]}">${P.est!=null?`Playtest: ~${P.est}/40`:vibe[0]}</b></div>
  <div class="acts"><button class="btn y" data-open="dev">Decisiones</button><button class="btn" data-open="mk" ${S.hype>=100?'disabled':''}>Marketing · ${Math.round(S.hype)}%</button></div>
  <div class="acts"><button class="btn" data-act="phase">Cambiar enfoque o líder</button></div><p class="note">Energía del equipo: <b class="${en<35?'k-bug':en<65?'k-div':'k-son'}">${en}%</b></p>`}
 else if(S.con){const C=S.con;h+=`<div class="pname">${esc(C.n)}</div><div class="meta">${C.kind==='engine'?'Desarrollo de motor':C.kind==='console'?'Desarrollo de consola':C.kind?'Trabajo sobre un juego tuyo':`Trabajo por encargo · paga ${$$(C.pay)} + ${C.rp} ideas`}</div>${C.phs?`<div class="phs">${C.phs.map((n,i)=>{const a=i/3,b=(i+1)/3,f=clamp((C.wk/C.len-a)/(b-a),0,1);return `<div class="seg${f>0&&f<1?' on':''}${f>=1?' done':''}" style="flex:1"><i style="width:${f*100}%"></i><span>${n}</span></div>`}).join('')}</div>`:''}<div class="row"><span>Avance</span><span>Sem ${C.wk}/${C.len}</span></div><div class="bar"><i style="width:${C.wk/C.len*100}%"></i></div>`}
 else h+=`<div class="pname">Equipo libre</div><p class="meta">Arranca un juego nuevo o agarra un trabajo por encargo para juntar dinero e ideas.</p><div class="acts"><button class="btn y" data-open="new">Nuevo juego</button><button class="btn" data-open="con">Trabajo por encargo</button></div>`;
 const sel=S.games.filter(g=>g.age<16).slice(-3).reverse();if(sel.length)h+=`<div class="sell"><b>En tiendas</b>${sel.map(g=>`<div><span>${esc(g.name)} <small class="note">#${chartPos(g)||'—'}</small></span><span>${fmt(g.units)} uds</span></div>`).join('')}</div>`;
 $('#stat').innerHTML=h;$('#tick').textContent=S.log}
function chartPos(g){const ch=chart();const i=ch.findIndex(x=>x.id===g.id);return i<0?0:i+1}
function chart(){return [...S.games,...S.rgames].filter(g=>g.age>0&&g.age<=16&&g.lw>0).sort((a,b)=>b.lw-a.lw).slice(0,10)}
// barra de la crítica y castigo por bugs, compartidos por la reseña real y el playtest
function barOf(hits){return Math.max(1+.12*hits,(S.bestN||0)*.8)*(S.spot>S.w?1.05:1)}
function bugHit(b,sz){const x=Math.max(0,b-2*sz.bug)/sz.bug;return [Math.min(3.5,x*.15),10-Math.min(3,x*.12)]}
function seqHit(P){const prev=P.seq?S.games.find(x=>x.id===P.seq):null;let m=0;if(prev){if(S.w-prev.w<48)m-=.6;const pf=prev.feat||[],gx=GFX.find(x=>x.id===P.gfx)||GFX[1],innov=(P.feat||[]).filter(f=>!pf.includes(f)).length+((GFX.find(x=>x.id===prev.gfx)||GFX[1]).tech<gx.tech?2:0);if(innov<2)m-=.6;else if(innov>=4)m+=.4}else{const last=S.games[S.games.length-1];if(last&&last.genre===P.genre)m-=last.theme===P.theme?1.2:.3}return m}
function estScore(P){const g=genre(P.genre),sz=SIZES[P.size],AW=AREA_W[P.genre]||Array(9).fill(.6);let align=0,n=0;for(let ph=0;ph<=phaseOf(P);ph++){const al=(P.alloc||[])[ph]||[34,33,33],ta=al.reduce((a,b)=>a+b)||1,w=AW.slice(ph*3,ph*3+3),tw=w.reduce((a,b)=>a+b);align+=1-.5*al.reduce((a,v,j)=>a+Math.abs(v/ta-w[j]/tw),0);n++}align/=n;
 const gx=GFX.find(x=>x.id===P.gfx)||GFX[1],fs=(P.feat||[]).map(id=>FEAT.find(x=>x.id===id)).filter(Boolean),tech=gx.tech+fs.reduce((a,x)=>a+x.tech,0),hits=S.games.filter(x=>!x.rem).slice(-4).filter(x=>x.total>=30).length;
 const q=KEYS.reduce((a,k,i)=>a+P.pts[k]*g[2][i],0)/g[2].reduce((a,b)=>a+b)*4*(1+.08*(P.more||0))*(1-.08*(P.cut||0))*(.55+.6*align*align)*clamp(1+.07*(tech-TECH_EXP(year())),.65,1.2)*fs.reduce((m,f)=>m*(f.g.includes(P.genre)?1.06:1.01),1);
 const fr=Math.max(.15,P.wk/P.len),target=sz.t*(1+.13*(year()-1))*barOf(hits),r=q/fr/target;
 const bh=bugHit(P.bugs,sz),base=10*(1-Math.exp(-1.2*r))+[-2,-.5,.5,1.3][comboOf(P.genre,P.theme)]+(findPlat(P.plat).fav.includes(P.genre)?.4:0)-bh[0]+seqHit(P);return Math.round(clamp(base,1,bh[1])*4)}
const devCost=a=>{const y=1+.1*(year()-1);if(a.id==='pizza')return Math.round(250*S.staff.length*y/50)*50;return Math.round((SIZES[S.proj.size].cost*a.c+(a.id==='free'?2500:0))*y/100)*100};
function sheetDev(){const P=S.proj;if(!P)return head('Decisiones')+'<p>No hay juego en desarrollo.</p>';const ph=phaseOf(P);P.tested=P.tested||[];
 return head('Decisiones')+`<p class="note">${esc(P.name)} · Etapa ${ph+1} · faltan ${P.len-P.wk} semanas. Cada decisión cambia el juego.</p>`+DEVACT.map(a=>{const c=devCost(a);let dis='',lab='Hacer';
  if(a.id==='test'&&P.tested[ph]){dis='disabled';lab='Ya hiciste playtest en esta fase'}
  if(a.id==='more'&&(P.more||0)>=2){dis='disabled';lab='Ya no se puede ampliar'}
  if(a.id==='cut'&&((P.cut||0)>=2||P.len-P.wk<=3)){dis='disabled';lab='Ya no se puede recortar'}
  if(a.id==='free'&&P.free>0){dis='disabled';lab='Ya hay un freelance'}
  if(a.id==='crunch')lab=P.crunch?'Apagar horas extra':'Prender horas extra';
  if(c>0&&S.money<c&&!dis)dis='disabled';
  return `<div class="card"><div class="row"><b>${a.n}</b><span>${c?$$(c):'Gratis'}</span></div><div class="note">${a.d}${a.w?` (${a.w>0?'+':''}${a.w} semanas)`:''}</div><button class="mini" data-dv="${a.id}" ${dis}>${lab}</button></div>`}).join('')}
const adCost=()=>S.proj?Math.round(5000*SIZES[S.proj.size].m*(1+.15*(year()-1))/500)*500:0;

/* ---------- hojas ---------- */
function openModal(html,lock){if(modal&&sheetKind==='modal'&&!lock){Q.push(html);return}modal=true;sheetKind='modal';$('#sheet').innerHTML=html;$('#sheet').scrollTop=0;$('#ov').classList.add('on');$('#ov').dataset.lock=lock?'1':'';
 document.querySelectorAll('.crit div').forEach((d,i)=>setTimeout(()=>d.classList.add('on'),350+i*450))}
function close(force){if($('#ov').dataset.lock&&!force)return;$('#ov').dataset.lock='';if((sheetKind==='modal'||sheetKind==='share')&&Q.length){modal=false;return openModal(Q.shift())}$('#ov').classList.remove('on');modal=false;sheetKind=null;if(screen==='game'){render();save()}}
const head=t=>`<div class="sh"><h2>${t}</h2><button class="x" data-close aria-label="Cerrar">X</button></div>`;
function openSheet(k){sheetKind=k;modal=true;$('#ov').dataset.lock='';$('#ov').classList.add('on');$('#sheet').scrollTop=0;drawSheet()}
function drawSheet(){const k=sheetKind,sc=$('#sheet').scrollTop;const F={new:sheetNew,team:sheetTeam,res:sheetRes,cat:sheetCat,off:sheetOff,con:sheetCon,menu:sheetMenu,mkt:sheetMkt,wiz:sheetWiz,load:sheetLoad,opts:sheetOpts,cred:sheetCred,person:sheetPerson,ach:sheetAch,mk:sheetMk,share:sheetShare,dev:sheetDev,guide:sheetGuide,eng:sheetEng,news:sheetNews,dlc:sheetDlc}[k];if(!F)return;$('#sheet').innerHTML=F();$('#sheet').scrollTop=sc}
function randName(t){return gameName(t||pick(S.thm))}
function sheetNew(){if(S.proj||S.con)return head('Nuevo juego')+`<p>Tu equipo está ocupado. Termina lo que tienen en curso primero.</p>`;
 const frs=franchises();
 if(!form)form={name:randName(S.thm[0]),genre:S.gen[0],theme:S.thm[0],plat:plats()[0].n,size:0,seq:null,gfx:'2d',feat:[]};form.feat=form.feat||[];if(!S.gfxU.includes(form.gfx))form.gfx='2d';
 const remOf=form.rem?S.games.find(x=>x.id===form.rem):null;
 while(form.size>0&&!(S.staff.length>=SIZES[form.size].min&&S.office>=SIZES[form.size].off))form.size--;if(remOf){form.genre=remOf.genre;form.theme=remOf.theme}
 const prev=form.seq?S.games.find(x=>x.id===form.seq):null;if(prev){form.genre=prev.genre;form.theme=prev.theme}
 if(!genList().includes(form.genre))form.genre=S.gen[0];if(!thmList().includes(form.theme))form.theme=S.thm[0];
 const pl=plats().find(p=>p.n===form.plat)||plats()[0];form.plat=pl.n;const sz=SIZES[form.size],g=genre(form.genre),dc=devCalc(form),cost=dc.cost,hasLic=pl.own||!pl.lic||S.lic[pl.n];
 const keys=KEYS.map((k,i)=>[k,g[2][i]]).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>LAB[x[0]]);const dk=S.disc[form.genre+'|'+form.theme];
 const tr=null;
 return head(remOf?'Remaster':'Nuevo juego')+(remOf?`<div class="tip"><p>Remaster de <b>${esc(remOf.name)}</b> (${remOf.total}/40, año ${remOf.y}). Los fans de siempre lo esperan: arranca con hype y fama. Puedes cambiar tamaño, plataforma y tecnología. No compite por el Juego del Año: tiene su propia categoría.</p></div>`:'')+(frs.length&&!remOf?`<h3>Tipo</h3><div class="chips"><button class="chip${!form.seq?' on':''}" data-seq="">Original</button>${frs.map(f=>`<button class="chip${form.seq===f.id?' on':''}" data-seq="${f.id}">Secuela de ${esc(f.name)} <small>${f.total}/40</small></button>`).join('')}</div>${prev?`<p class="note">Secuela de un juego con ${prev.total}/40: ${prev.total>=28?'los fans la esperan con ansias.':prev.total>=20?'tiene una base de fans moderada.':'la franquicia no tiene buena fama.'} Arranca con hype extra.</p>`:''}`:'')+
 `<h3>Nombre</h3><div class="flex"><input type="text" id="gName" maxlength="40" value="${esc(form.name)}" aria-label="Nombre del juego"><button class="mini" data-act="rname">Al azar</button></div>
 <h3>Género</h3><div class="chips">${genList().map(n=>`<button class="chip${n===form.genre?' on':''}" data-f="genre" data-v="${esc(n)}" ${prev&&n!==form.genre?'disabled':''}>${n}${tr&&tr.up===n?' <small>moda</small>':''}</button>`).join('')}</div><p class="note">En ${form.genre} pesa más: ${keys.join(' y ')}.${tr?` Tendencia: ${tr.up} arriba, ${tr.down} abajo.`:''}</p>
 <h3>Tema</h3><div class="chips">${thmList().map(n=>`<button class="chip${n===form.theme?' on':''}" data-f="theme" data-v="${esc(n)}" ${prev&&n!==form.theme?'disabled':''}>${n}</button>`).join('')}</div><p class="note">${dk!=null?`Ya probaste esta combinación: <span class="lv lv${dk}">${CLV[dk]}</span>.`:'Combinación nueva: no sabes cómo va a caer.'}</p>
 <h3>Plataforma</h3><div class="chips">${plats().map(p=>`<button class="chip${p.n===form.plat?' on':''}" data-f="plat" data-v="${esc(p.n)}">${esc(p.n)} <small>${p.own?'tuya':!p.lic||S.lic[p.n]?'✔ licencia':'🔒 '+$$(licCost(p))}</small></button>`).join('')}</div><p class="note">Mercado de ${pl.n}: ${'|'.repeat(Math.max(1,Math.round(market(pl)*3)))} · le va bien a ${pl.fav.join(', ')}.${hasLic?'':` <b class="k-bug">Necesitas la licencia de desarrollo (${$$(licCost(pl))}, se paga una vez).</b>`}</p>
 <h3>Gráficos</h3><div class="chips">${GFX.filter(x=>S.gfxU.includes(x.id)).map(x=>`<button class="chip${form.gfx===x.id?' on':''}" data-gx="${x.id}">${x.n} <small>tec ${x.tech}</small></button>`).join('')}</div>
 <h3>Funciones</h3><div class="chips">${S.feat.map(id=>{const f=FEAT.find(x=>x.id===id);if(!f)return '';const A=AREAS.flat().find(a=>a.id===f.a);return `<button class="chip${form.feat.includes(id)?' on':''}" data-ft="${id}">${A.i} ${f.n}${f.g.includes(form.genre)?' <small class="k-son">★</small>':''}</button>`}).join('')||'<span class="note">Investiga funciones en Ideas.</span>'}</div>
 <p class="note">Tecnología del juego: <b class="${dc.tech>=TECH_EXP(year())?'k-son':'k-bug'}">${dc.tech}</b> · el público espera ${TECH_EXP(year())}. ★ = a los fans de ${form.genre} les encanta.</p>
 <h3>Tamaño</h3><div class="chips">${SIZES.map((s,i)=>{const ok=S.staff.length>=s.min&&S.office>=s.off;return `<button class="chip${i===form.size?' on':''}" data-f="size" data-v="${i}" ${ok?'':'disabled'}>${s.n} <small>${devCalc({...form,size:i}).len} sem</small></button>`}).join('')}</div><p class="note">Mediano pide 3 personas; Grande, 5 y oficina; AAA, 8 y estudio.</p>
 <div class="sum"><div class="row"><span>Costo de desarrollo</span><b>${$$(cost)}</b></div><div class="row"><span>Duración</span><b>${dc.len} semanas</b></div><div class="row"><span>Tienes</span><b>${$$(S.money)}</b></div></div>
 ${hasLic?`<button class="btn y" style="width:100%" data-act="start" ${S.money<cost?'disabled':''}>Empezar desarrollo</button>`:`<button class="btn y" style="width:100%" data-act="lic" ${S.money<licCost(pl)?'disabled':''}>Comprar licencia de ${esc(pl.n)} · ${$$(licCost(pl))}</button>`}`}
const licCost=p=>Math.round(p.lic*3*((S.engTools||[]).includes('port')?.75:1)/1000)*1000;
function devCalc(f){const sz=SIZES[f.size],gx=GFX.find(x=>x.id===f.gfx)||GFX[1],fs=(f.feat||[]).map(id=>FEAT.find(x=>x.id===id)).filter(Boolean),eng=1-.12*(S.engine||0);
 const inE=x=>(S.engFeat||[]).includes(x.id);let c=1+gx.c+fs.reduce((a,x)=>a+x.c*eng*(inE(x)?.5:1),0),w=gx.w+fs.reduce((a,x)=>a+(inE(x)?Math.max(0,x.w-1):x.w),0);if(f.rem){c*=.6;w=Math.round(w*.6)}
 return {cost:Math.round(sz.cost*c*(1+.13*(year()-1))/500)*500,len:Math.max(4,Math.round(devLen(f.size)*(f.rem?.6:1)*((S.engTools||[]).includes('editor')?.9:1))+w),tech:gx.tech+fs.reduce((a,x)=>a+x.tech,0)}}
const ICO={prog:'⌨️',dis:'💡',art:'🎨',aud:'🎵',vel:'⚡',div:'🎮',cre:'✨',gra:'🖼️',son:'🔊',bug:'🐞',en:'🔋'};
function stBox(p){return `<div class="sts">${['prog','dis','art','aud','vel'].map(k=>`<div><i class="ic">${ICO[k]}</i><b>${p[k]}</b>${SK[k]}</div>`).join('')}</div>`}
const trainCost=p=>Math.round((1000+1500*p.lvl)*(country().b.train||1));
function personCard(p){const tc=trainCost(p),en=Math.round(p.en);return `<div class="card${p.founder?' me':''}${p.kel?' kel':''}"><div class="topr"><img class="av" alt="" src="${SPR.url(p.look)}"><div class="who2"><b>${esc(p.n)}${p.founder?' (tú)':''}</b><span class="note">${rankOf(p)} · ${p.founder?'Fundador(a)':'Fuerte en '+SKL[p.sp]} · ${p.sal?$$(p.sal)+'/mes':'sin sueldo'}</span></div></div>${stBox(p)}
 <div class="row" style="margin-top:8px"><span class="note">Energía ${p.vac?'· de vacaciones '+p.vac+' sem':''}</span><b class="${en<35?'k-bug':en<65?'k-div':'k-son'}">${en}%</b></div><div class="bar thin"><i style="width:${en}%;background:${en<35?'var(--cor)':en<65?'var(--div)':'var(--son)'}"></i></div>
 <div class="row"><span class="note">Experiencia</span><span class="note">${p.xp||0}/100</span></div><div class="bar thin"><i style="width:${p.xp||0}%"></i></div>
 <p class="note">Capacitar (${$$(tc)}):</p><div class="chips">${['prog','dis','art','aud'].map(k=>`<button class="mini" data-train="${p.id}" data-k="${k}" ${S.money<tc?'disabled':''}>+${SK[k]}</button>`).join('')}<button class="mini" data-vac="${p.id}" ${p.vac||p.en>90?'disabled':''}>Vacaciones (2 sem)</button>${p.founder?'':`<button class="mini d" data-fire="${p.id}">${p.fireArm?'¿Seguro?':'Despedir'}</button>`}</div></div>`}
function sheetTeam(){const cap=capOf(S.office);
 return head(`Equipo ${S.staff.length}/${cap}`)+`<p class="note">Tip: también puedes tocar a cualquiera en la oficina para ver su ficha.</p>`+S.staff.map(personCard).join('')
 +`<h3>Candidatos este mes</h3>`+(S.staff.length>=cap?`<p class="note">No caben más escritorios. Múdate a algo más grande en Estudio.</p>`:'')+S.cands.map(p=>`<div class="card${p.kel?' kel':''}"><div class="topr"><img class="av" alt="" src="${SPR.url(p.look)}"><div class="who2"><b>${esc(p.n)}${p.kel?' <span class="tr">Leyenda</span>':''}</b><span class="note">${p.kel?'Easter egg · desbloquea un género y un tema exclusivos':'Fuerte en '+SKL[p.sp]} · ${$$(p.sal)}/mes</span></div></div>${stBox(p)}<div class="acts"><button class="btn y" data-hire="${p.id}" ${S.staff.length>=cap||S.money<p.sal*2?'disabled':''}>Contratar · ${$$(p.sal*2)}</button></div></div>`).join('')}
function sheetPerson(){const p=S.staff.find(x=>x.id===personId);if(!p)return head('Equipo')+'<p>Esa persona ya no trabaja aquí.</p>';return head(esc(p.founder?'Tú':p.n))+`<img class="avbig" alt="" src="${SPR.url(p.look)}">`+personCard(p)}
let resTab='up';
function sheetRes(){const lk=(arr,own,f)=>arr.filter(x=>!own.includes(x[0])&&!EXCL.includes(x[0])).map(x=>`<button class="chip" data-unl="${f}" data-v="${esc(x[0])}" ${S.rp<x[1]?'disabled':''}>${x[0]} <small>${x[1]} ideas</small></button>`).join('')||'<span class="note">Todo desbloqueado.</span>';
 const E=ENGINE[S.engine||0],T=[['up','🏢 Estudio'],['gfx','🖼️ Gráficos'],['feat','🧩 Funciones'],['gen','🎲 Géneros y temas'],['eng','⚙️ Motor']],tabs=`<div class="chips tabs">${T.map(([k,n])=>`<button class="chip${resTab===k?' on':''}" data-rt="${k}">${n}</button>`).join('')}</div>`,hd=head(`Ideas · ${Math.floor(S.rp)}`)+`<p class="note">Las ideas salen al desarrollar juegos y de los trabajos por encargo.</p>`+tabs;
 const secEng=`<h3>Motor propio</h3>${E?`<div class="card"><div class="row"><b>${E.n}</b><span>${E.rp} ideas + ${$$(E.c)}</span></div><div class="note">${E.d}. ${year()<E.yr?'Disponible desde el año '+E.yr+'.':''}</div><button class="mini" data-open="eng" ${year()<E.yr||S.proj||S.con?'disabled':''}>Diseñar motor</button></div>`:`<p class="note">Tu motor está al máximo: +24% a todo.</p>`}${S.engine?`<p class="note">Tu motor integra: ${(S.engFeat||[]).map(id=>(FEAT.find(f=>f.id===id)||{}).n).filter(Boolean).join(', ')||'lo básico'}${(S.engTools||[]).length?' · Herramientas: '+S.engTools.map(t=>ENG_TOOLS.find(x=>x.id===t).n).join(', '):''}.</p>`:''}`;const secGfx=`<h3>Gráficos</h3><div class="chips">${GFX.filter(x=>!S.gfxU.includes(x.id)).map(x=>`<button class="chip" data-rg="${x.id}" ${S.rp<x.rp||year()<x.yr?'disabled':''}>${x.n} <small>${year()<x.yr?'año '+x.yr:x.rp+' ideas'}</small></button>`).join('')||'<span class="note">Todo investigado.</span>'}</div><p class="note">Los gráficos más avanzados cuestan más por juego, pero el público espera más tecnología cada año.</p>`;const secFeat=`<h3>Funciones para tus juegos</h3>${FEAT.filter(x=>!S.feat.includes(x.id)).map(x=>{const A=AREAS.flat().find(a=>a.id===x.a);return `<div class="card"><div class="row"><b>${A.i} ${x.n}</b><span>${year()<x.yr?'Año '+x.yr:x.rp+' ideas'}</span></div><div class="note">Potencia ${A.n}. Tecnología +${x.tech}. Les encanta a: ${x.g.join(', ')}.</div><button class="mini" data-rf="${x.id}" ${S.rp<x.rp||year()<x.yr?'disabled':''}>Investigar</button></div>`}).join('')||'<p class="note">Todo investigado.</p>'}`;const secGen=`<h3>Géneros</h3><div class="chips">${lk(GENRES,S.gen,'gen')}</div><h3>Temas</h3><div class="chips">${lk(THEMES,S.thm,'thm')}</div>`;const secUp=`<h3>Mejoras del estudio</h3><p class="note">Cada mejora aparece en tu oficina.</p>`+UPS.map(u=>{const has=S.up[u.id],lock=u.yr&&year()<u.yr;return `<div class="card"><div class="row"><b>${u.n}</b><span>${has?'Listo':u.c+' ideas'}</span></div><div class="note">${u.d} · Se verá en tu oficina.</div>${has?'':`<button class="mini" data-upg="${u.id}" ${S.rp<u.c||lock?'disabled':''}>${lock?'Disponible en el año '+u.yr:'Investigar'}</button>`}</div>`}).join('');return hd+({up:secUp,gfx:secGfx,feat:secFeat,gen:secGen,eng:secEng})[resTab]}
const HAS1=i=>i<=21;
function coverHTML(g,cls){const i=COVERS[g.theme]??0,col=GENRE_COL[g.genre]||'#2f9be0',v=(g.cv||0)%4,alt=HAS1(i)&&(v===1||v===3),st=TSTYLE[g.theme]||GSTYLE[g.genre]||['Bangers','#ffffff'];
 return `<div class="cover cv${v} ${cls||''}" style="--gc:${col}"><img src="img/covers/c${i}${alt?'_1':''}.webp" alt="" onerror="this.onerror=null;this.src='img/covers/c${i}.webp'"><span class="ct" style="font-family:'${st[0]}',sans-serif;color:${st[1]}">${esc(g.name)}</span><span class="cg">${esc(g.genre)}</span><span class="cp">${esc(g.plat||'')}</span>${g.total>=34||g.goty?'<span class="cs">★</span>':''}</div>`}
function bars(h){if(!h||!h.length)return '';const m=Math.max(...h,1),n=Math.max(h.length,16);return `<svg class="spark" viewBox="0 0 ${n*6} 30" preserveAspectRatio="none" aria-label="Ventas por semana">${h.map((v,i)=>`<rect x="${i*6}" y="${(30-v/m*28).toFixed(1)}" width="4" height="${(v/m*28+1).toFixed(1)}"/>`).join('')}</svg>`}
const trophySVG='<svg viewBox="0 0 12 14" class="tro" aria-hidden="true"><path fill="#b8860b" d="M2 1h8v1h2v3h-1v1h-1v1H9v1H8v2h2v2H2v-2h2V8H3V7H2V6H1V5H0V2h2z"/><path fill="#ffd23f" d="M3 2h6v4H8v1H4V6H3z"/><path fill="#fff6" d="M4 2h1v3H4z"/></svg>';
function sheetCat(){const gs=S.games.slice().reverse();const d=Object.entries(S.disc);const frs=franchises().filter(f=>f.num>1);const hof=S.games.filter(g=>g.total>=34||g.goty);
 return head(`Catálogo · ${S.games.length} juegos`)
 +(hof.length?`<h3>Salón de la fama</h3><div class="hof">${hof.map(g=>`<div>${coverHTML(g)}<small>${g.total}/40 · Año ${g.y}</small></div>`).join('')}</div>`:'')
 +(S.games.some(g=>g.age<16||sideOK(g,'rem'))?`<details class="card gd" ${S.games.length<=2?'open':''}><summary><b>🩹📦✨ ¿Qué hago con mis juegos ya lanzados?</b></summary>${GUIDE.filter(x=>['Parche','Expansión (DLC)','Remaster'].includes(x[1])).map(([i,t,d])=>`<p><b>${i} ${t}:</b> ${d}</p>`).join('')}</details>`:'')
 +`<h3>Tus juegos</h3>`+(gs.length?gs.map(g=>`<div class="gl gcard">${coverHTML(g,'sm')}<div><div class="row"><b>${esc(g.name)}${g.goty?'<span class="tr">GOTY</span>':g.awards?`<span class="tr">${g.awards} premio${g.awards>1?'s':''}</span>`:''}</b><b>${g.total}/40</b></div><div class="note">${g.genre} · ${g.theme} · ${g.plat} · Año ${g.y} · ${g.sc.join(' / ')}</div>${bars(g.hist)}<div class="row"><span>${fmt(g.units)} uds${g.age<16?' (vendiendo)':''}</span><span>${$$(g.rev-g.cost)} de ganancia</span></div>${sideBtns(g)}</div></div>`).join(''):'<p>Aún no lanzas nada. Tu primer juego te espera.</p>')
 +(frs.length?`<h3>Franquicias</h3>${frs.map(f=>`<p class="note">${esc(f.name)} · ${f.num} entregas</p>`).join('')}`:'')
 +`<h3>Vitrina de trofeos · ${S.trophies.length}</h3>`+(S.trophies.length?`<div class="vit">${S.trophies.slice().reverse().map(t=>`<div>${trophySVG}<b>${esc(t.cat)}</b><small>Año ${t.y}${t.game!=='—'?' · '+esc(t.game):''}</small></div>`).join('')}</div>`:'<p class="note">Los premios se entregan al final de cada año.</p>')
 +`<div class="acts"><button class="btn" data-open="ach">Logros ${Object.keys(S.ach).length}/${ACH.length}</button></div>`
 +`<h3>Libreta de combinaciones</h3>`+(d.length?`<div class="chips">${d.map(([k,v])=>`<span class="chip">${esc(k.replace('|',' + '))} · <span class="lv lv${v}">${CLV[v]}</span></span>`).join('')}</div>`:'<p class="note">Aquí se anotan las combinaciones género + tema que ya probaste.</p>')}
function sideBtns(g){const b=[];const busy=!!(S.proj||S.con);[['patch','Parche'],['dlc','Expansión'],['rem','Remaster']].forEach(([k,n])=>{if(sideOK(g,k)){const c=sideCost(g,k);b.push(`<button class="mini" data-side="${k}" data-g="${g.id}" ${busy||(k!=='rem'&&S.money<c)?'disabled':''}>${k==='rem'?'Hacer remaster':n+' · '+$$(c)}</button>`)}});
 const ex=(S.extras||[]).filter(x=>x.gid===g.id);const why={patch:`🩹 ${Math.round(g.bugs)} bugs (≈${patchLen(g)} sem)${g.patches?` · ${g.patches} parche${g.patches>1?'s':''} lanzado${g.patches>1?'s':''}`:''}: un parche los arregla… casi siempre.`,dlc:`📦 Tiene fans: una expansión es un proyecto propio con reseña y ventas aparte (${(g.dlcs||[]).length}/3).`,rem:'✨ Ya es un clásico: puedes rehacerlo con tecnología nueva.'};const hints=['patch','dlc','rem'].filter(k=>sideOK(g,k)).map(k=>`<p class="note">${why[k]}</p>`).join('');return `${hints}<div class="chips" style="margin-top:6px">${b.join('')}<button class="mini" data-share="${g.id}">Compartir</button></div>${ex.map(x=>`<p class="note">📦 ${esc(x.name)}${x.total?' · '+x.total+'/40':''}: ${fmt(x.units)} uds · ${$$(x.rev)}</p>`).join('')}${busy&&b.length?'<p class="note">Tu equipo está ocupado; termina lo actual para empezar.</p>':''}`}
function sheetMk(){const P=S.proj;if(!P)return head('Marketing')+'<p>No hay juego en desarrollo.</p>';P.mk=P.mk||{};const base=adCost(),ph=phaseOf(P);
 return head(`Marketing · Hype ${Math.round(S.hype)}%`)+`<p class="note">${esc(P.name)} · El hype multiplica las ventas del lanzamiento.</p>`+MKT.filter(m=>!m.egg||hasEgg(m.egg)).map(m=>{const c=Math.round(base*m.k*(S.up.mkt&&m.id==='ads'?1:1)/500)*500,used=!m.rep&&P.mk[m.id],lockPh=m.ph&&ph<m.ph,lockLate=m.late&&P.len-P.wk>4;
  return `<div class="card"><div class="row"><b>${m.n}</b><span>${$$(c)}</span></div><div class="note">${m.d}</div><button class="mini" data-mk="${m.id}" ${used||lockPh||lockLate||S.money<c||S.hype>=100?'disabled':''}>${used?'Ya lo hiciste':lockPh?'Desde Producción':lockLate?'Disponible en el último mes':'Lanzar'}</button></div>`}).join('')}
let shareImg=null,shareName='';
function sheetShare(){return head('Compartir')+(shareImg?`<img src="${shareImg}" alt="Tarjeta para compartir" style="width:100%;border-radius:12px;border:2px solid var(--line)"><div class="acts"><button class="btn y" data-act="doshare">Compartir</button><button class="btn" data-act="dodl">Descargar</button></div><p class="note">Formato vertical, listo para historias.</p>`:'<p class="note">Preparando la imagen…</p>')}
function loadImg(src){return new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src})}
async function makeCard(g){const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 try{await document.fonts.load(`400 60px "${(TSTYLE[g.theme]||GSTYLE[g.genre]||['Bangers'])[0]}"`);await document.fonts.load('700 60px Silkscreen');await document.fonts.load('600 40px "Pixelify Sans"')}catch(e){}
 const ci=COVERS[g.theme]??0,alt=HAS1(ci)&&((g.cv||0)%2===1),key=IMG.key,logo=IMG.logo,cov=(alt&&await loadImg('img/covers/c'+ci+'_1.webp'))||await loadImg('img/covers/c'+ci+'.webp'),tst=TSTYLE[g.theme]||GSTYLE[g.genre]||['Bangers','#ffffff'],col=GENRE_COL[g.genre]||'#2f9be0';
 x.fillStyle='#0d1130';x.fillRect(0,0,W,H);if(key&&key.naturalWidth){x.globalAlpha=.35;x.drawImage(key,0,0,W,H);x.globalAlpha=1}
 const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0d1130ee');gr.addColorStop(.5,'#0d113066');gr.addColorStop(1,'#0d1130f5');x.fillStyle=gr;x.fillRect(0,0,W,H);
 if(logo&&logo.naturalWidth){const lw=620,lh=lw*logo.naturalHeight/logo.naturalWidth;x.drawImage(logo,(W-lw)/2,70,lw,lh)}
 x.textAlign='center';x.fillStyle='#2fd4c4';x.font='700 44px Silkscreen';x.fillText(g.goty?'JUEGO DEL AÑO':'NUEVO LANZAMIENTO',W/2,560);
 const cw=600,ch=800,cx=(W-cw)/2,cy=610;x.fillStyle=col;x.fillRect(cx-14,cy-14,cw+28,ch+28);if(cov)x.drawImage(cov,cx,cy,cw,ch);
 x.fillStyle='#000a';x.fillRect(cx,cy,cw,150);x.fillStyle=tst[1];x.strokeStyle='#000';x.lineWidth=8;x.font=`400 62px "${tst[0]}"`;wrap(x,g.name.toUpperCase(),W/2,cy+70,cw-40,58);
 x.fillStyle='#ffd23f';x.font='700 150px Silkscreen';x.fillText(g.total+'/40',W/2,1600);
 x.font='600 40px "Pixelify Sans"';x.fillStyle='#f3f0ff';x.fillText(g.sc.map((v,i)=>CRITICS[i]+' '+v).slice(0,2).join('  ·  '),W/2,1670);x.fillText(g.sc.map((v,i)=>CRITICS[i]+' '+v).slice(2).join('  ·  '),W/2,1720);
 x.fillStyle='#a9a6d6';x.font='600 38px "Pixelify Sans"';x.fillText(`${g.genre} · ${g.theme} · ${g.plat}`,W/2,1790);x.fillText(`${S.name} · Insert Coin by G13 Interactive`,W/2,1850);
 return c.toDataURL('image/png')}
function wrap(x,t,cx,y,maxW,lh){const w=t.split(' ');let line='',lines=[];w.forEach(p=>{const tt=line?line+' '+p:p;if(x.measureText(tt).width>maxW&&line){lines.push(line);line=p}else line=tt});lines.push(line);lines.slice(0,2).forEach((l,i)=>x.fillText(l,cx,y+i*lh))}
let achTab='ach';
function sheetAch(){const tabs=`<div class="chips tabs"><button class="chip${achTab==='ach'?' on':''}" data-at="ach">Logros ${Object.keys(S.ach).length}/${ACH.length}</button><button class="chip${achTab==='tro'?' on':''}" data-at="tro">Mis trofeos ${S.trophies.length}</button><button class="chip${achTab==='hist'?' on':''}" data-at="hist">Historial de premios</button></div>`;
 if(achTab==='tro')return head('Vitrina')+tabs+(S.trophies.length?S.trophies.slice().reverse().map(t=>`<div class="card me"><div class="row"><b>🏆 ${esc(t.cat)}</b><span class="note">Año ${t.y}</span></div><div class="note">${esc(t.game)}</div></div>`).join(''):'<p class="note">Todavía no ganas ningún premio.</p>');
 if(achTab==='hist')return head('Historial de premios')+tabs+((S.awardsHist||[]).slice().reverse().map(h=>`<div class="card"><b>Premios Insert ${h.y}</b>${h.cats.map(c=>`<div class="row"><span class="note">${c.bad?'💩':'🏆'} ${esc(c.n)}</span><span class="${c.w.me?'k-son':''}">${esc(c.w.name)} <small class="note">${esc(c.w.studio)}</small></span></div>`).join('')}</div>`).join('')||'<p class="note">El historial empieza con la próxima ceremonia.</p>');
 const got=Object.keys(S.ach).length;return head('Logros')+tabs+`<div class="achbar"><b>${got}/${ACH.length}</b><div class="bar"><i style="width:${got/ACH.length*100}%"></i></div></div><div class="medals">${ACH.map(a=>{const on=S.ach[a.id];return `<button class="medal${on?' on':''}" data-achi="${a.id}"><div class="md"><span>${on?(ACH_ICON[a.id]||'🏅'):'🔒'}</span></div><b>${a.n}</b><small>${on?'Año '+on:a.d}</small></button>`}).join('')}</div>`}
function sheetMkt(){const ch=chart();const rk=rankStudios();const tr=S.trend;
 return head('Mercado')+`<h3>Modas</h3><div class="card">${(S.trends||[]).filter(t=>t.until>S.w).map(t=>`<div class="row"><span>${t.d>0?'📈':'📉'} ${t.g}</span><b class="${t.d>0?'k-son':'k-bug'}">${t.d>0?'De moda':'A la baja'} · ${Math.max(1,Math.round((t.until-S.w)/48))} año(s) más</b></div>`).join('')||'<p class="note">Sin modas por ahora.</p>'}</div>`
 +`<h3>Top ventas de la semana</h3>`+(ch.length?`<table class="chart"><tbody>${ch.map((g,i)=>`<tr class="${g.me?'me':''}"><td>${i+1}</td><td>${esc(g.name)}<small>${esc(g.me?S.name:g.studio)} · ${g.genre} · ${g.total}/40</small></td><td>${fmt(g.lw)}</td></tr>`).join('')}</tbody></table>`:'<p class="note">Todavía no hay juegos vendiendo.</p>')
 +`<h3>Ranking de estudios (fans)</h3><table class="chart"><tbody>${rk.map((s,i)=>`<tr class="${s.me?'me':''}"><td>${i+1}</td><td>${esc(s.n)}<small>${country(s.c).n} · ${s.games} juegos${s.owned?' · tu filial':''}</small></td><td>${fmt(s.fans)}</td></tr>`).join('')}</tbody></table>`
 +(year()>=10?`<h3>Comprar estudios</h3><p class="note">Un estudio comprado sigue sacando juegos y te deja 30% de sus ventas.</p>${S.rivals.map((r,i)=>r.owned?'':`<div class="card"><div class="row"><b>${esc(r.n)}</b><span>${$$(rivalPrice(r))}</span></div><button class="mini" data-buy="${i}" ${S.money<rivalPrice(r)?'disabled':''}>Comprar</button></div>`).join('')}`:'')
 +`<h3>Noticias</h3><ul class="news">${S.news.slice(0,20).map(n=>`<li><small>${dateOf(n.w)} · </small>${esc(n.t)}</li>`).join('')}</ul>`}
function sheetOff(){const o=OFFICES[S.office],nx=OFFICES[S.office+1];
 return head(esc(S.name))+`<h3>Nombre del estudio</h3><div class="flex"><input type="text" id="sName" maxlength="28" value="${esc(S.name)}" aria-label="Nombre del estudio"><button class="mini" data-act="sname">Guardar</button></div>
 <h3>Instalaciones</h3><div class="card"><div class="row"><b>${o.n}</b><span>${capOf(S.office)} escritorios</span></div><div class="note">Renta: ${o.rent?$$(o.rent)+'/mes':'nada, es el garage de tu casa'}</div>${nx?`<p>Siguiente: <b>${nx.n}</b>, ${nx.cap} escritorios, renta ${$$(nx.rent)}/mes.</p><button class="btn y" data-act="move" ${S.money<nx.cost?'disabled':''}>Mudarse · ${$$(nx.cost)}</button>`:'<p class="note">Ya tienes las mejores instalaciones de la industria.</p>'}</div>
 ${loanHTML()}${decorHTML()}${consoleHTML()}${esportsHTML()}${ipoHTML()}
 <h3>${country().n}</h3><p class="note">${country().d}</p>
 <h3>Números</h3><div class="card"><div class="row"><span>Juegos lanzados</span><b>${S.games.length}</b></div><div class="row"><span>Ventas totales</span><b>${$$(S.earned)}</b></div><div class="row"><span>Trofeos</span><b>${S.trophies.length}</b></div><div class="row"><span>Mejor calificación</span><b>${S.games.length?Math.max(...S.games.map(g=>g.total))+'/40':'—'}</b></div><div class="row"><span>Lugar en la industria</span><b>#${rankStudios().findIndex(x=>x.me)+1}</b></div></div>`}
function loanHTML(){const amt=Math.round(Math.max(50000,(S.staff.reduce((a,p)=>a+p.sal,0)+OFFICES[S.office].rent*1.5)*6)/1000)*1000;return `<h3>Banco</h3><div class="card">${S.loan?`<div class="row"><span>Préstamo activo</span><b>${$$(S.loan.pay)} al mes · faltan ${S.loan.left}</b></div>`:`<p class="note">Un préstamo de ${$$(amt)} te da aire. Lo pagas en 12 meses con 15% de interés.</p><button class="mini" data-act="loan">Pedir ${$$(amt)}</button>`}</div>`}
function decorHTML(){return `<h3>Decoración</h3><p class="note">Se ve en tu oficina y te da pequeños bonus. Te la llevas cuando te mudas.</p>${Object.keys(S.decor||{}).length||UPS.some(u=>S.up[u.id])?'<button class="btn" style="width:100%;margin-bottom:8px" data-act="decedit">🪑 Acomodar muebles</button>':''}`+DECOR.map(d=>{const has=(S.decor||{})[d.id];return `<div class="card${has?' me':''}"><div class="row"><b>${d.n}</b><span>${has?'Tuya':$$(d.c)}</span></div><div class="note">${d.d}</div>${has?'':`<button class="mini" data-dec="${d.id}" ${S.money<d.c?'disabled':''}>Comprar</button>`}</div>`}).join('')}
function esportsHTML(){const ok=year()>=8,cands=S.games.filter(g=>ESPORT_G.includes(g.genre)&&g.total>=28&&!(S.leagues||[]).some(l=>l.gid===g.id)),cost=Math.round(2e6*(1+year()/10)/1e5)*1e5,act=(S.leagues||[]).filter(l=>l.until>=year());
 return `<h3>Esports</h3><div class="card"><p class="note">Crea una liga para un juego competitivo (Lucha, Deportes, Estrategia, Carreras o Acción con 28/40 o más). Cada año hay una gran final que da fans y dinero. Dura 3 años.</p>${act.map(l=>`<p class="note"><b>Liga de ${esc(l.name)}</b> · hasta el año ${l.until}</p>`).join('')}${act.length>=3?'<p class="note">Máximo 3 ligas activas a la vez.</p>':!ok?'<p class="note">Disponible desde el año 8.</p>':cands.length?cands.slice(-4).map(g=>`<button class="mini" data-esp="${g.id}" ${S.money<cost?'disabled':''}>Liga de ${esc(g.name)} · ${$$(cost)}</button>`).join(' '):'<p class="note">Aún no tienes un juego competitivo que califique.</p>'}</div>`}
function ipoHTML(){if(S.ipo){const I=S.ipo,v=I.price*I.shares;return `<h3>Bolsa</h3><div class="card me"><div class="row"><span>Precio de la acción</span><b>$${I.price.toFixed(2)}</b></div><div class="row"><span>Valor de mercado</span><b>${$$(v)}</b></div>${bars(I.hist)}<p class="note">El precio sube con buenos juegos y premios, y baja con fracasos o números rojos.</p></div>`}
 const ok=S.fans>=1e6&&S.earned>=5e7,val=Math.round(S.earned*1.2+S.fans*20);return `<h3>Bolsa</h3><div class="card"><p class="note">Sal a la bolsa para recibir una inyección de dinero. Requiere 1M de fans y $50M en ventas totales.</p>${ok?`<button class="btn y" data-act="ipo">Salir a la bolsa · recibes ${$$(val*.25)}</button>`:`<p class="note">Te falta: ${[S.fans<1e6?'1M de fans':'',S.earned<5e7?'$50M en ventas':''].filter(Boolean).join(', ')}.</p>`}</div>`}
let cctrl=0,cprice=1;
function consoleHTML(){const C=S.console,live=C&&year()<=C.to;
 if(live)return `<h3>Tu consola</h3><div class="card me"><div class="row"><b>🕹️ ${esc(C.n)}${C.slim?' Slim':''}</b><span>${C.tier}</span></div><div class="row"><span>Mando</span><b>${C.ctrl||'Clásico'}</b></div><div class="row"><span>Precio</span><b>${C.price||'Normal'} · ganas ${$$(C.mg||35)} por consola</b></div>${C.excl?`<div class="row"><span>Exclusivo de lanzamiento</span><b>${esc(C.excl)}</b></div>`:''}<div class="row"><span>Consolas vendidas</span><b>${fmt(C.units||0)}</b></div><div class="row"><span>Regalías de juegos rivales</span><b>${$$(C.roy||0)}</b></div><div class="row"><span>En el mercado hasta</span><b>Año ${C.to}</b></div><p class="note">Tus juegos en ${esc(C.n)} no pagan licencia y venden 20% más.</p>${!C.slim&&year()>=C.from+3?`<button class="btn y" data-act="slim" ${S.money<C.tc*.3?'disabled':''}>Lanzar modelo Slim · ${$$(Math.round((C.tc||25e6)*.3))}</button><p class="note">Más delgada y barata: +20% de ventas y 2 años más en el mercado.</p>`:''}</div>`;
 const ok=year()>=10&&S.office>=2&&S.rp>=200,T=CONSOLE_TIERS[ctier],CT=CTRL[cctrl],PR=CPRICE[cprice],cost=Math.round(T.c*(CT.cost||1));
 return `<h3>Hardware</h3><div class="card"><b>Fabrica tu propia consola</b><p class="note">${C?`${esc(C.n)} ya salió del mercado. Es hora de la siguiente generación.`:'Tus juegos venden más en ella, no pagas licencias y cobras regalías cuando los rivales publican ahí.'} Son 30 semanas de diseño, prototipo y fábrica. Requiere año 10, estudio grande y 200 ideas.</p>${ok?`<input type="text" id="cName" maxlength="20" placeholder="Nombre de la consola" value="${esc(S.name.split(' ')[0])} ${C?'Two':'One'}" aria-label="Nombre de la consola">
 <h3>Potencia</h3><div class="chips">${CONSOLE_TIERS.map((t,i)=>`<button class="chip${ctier===i?' on':''}" data-ctier="${i}">${t.n}</button>`).join('')}</div><p class="note">${T.d}</p>
 <h3>Mando</h3><div class="chips">${CTRL.map((t,i)=>`<button class="chip${cctrl===i?' on':''}" data-cctrl="${i}">${t.n}</button>`).join('')}</div><p class="note">${CT.d}</p>
 <h3>Precio</h3><div class="chips">${CPRICE.map((t,i)=>`<button class="chip${cprice===i?' on':''}" data-cprice="${i}">${t.n}</button>`).join('')}</div><p class="note">${PR.d}</p>
 <button class="btn y" style="width:100%" data-act="mkcon" ${S.money<cost||S.proj||S.con?'disabled':''}>Empezar a fabricar · ${$$(cost)} + 200 ideas</button>`:`<p class="note">Te falta: ${[year()<10?'llegar al año 10':'',S.office<2?'mudarte al estudio':'',S.rp<200?'juntar 200 ideas':''].filter(Boolean).join(', ')}.</p>`}</div>`}
function sheetCon(){if(S.proj||S.con)return head('Trabajo por encargo')+'<p>Tu equipo está ocupado.</p>';
 if(!offers){const pw=S.staff.reduce((a,s)=>a+(s.prog+s.dis+s.art+s.aud)/40,0)*(1+.1*(year()-1));offers=[3,5,8].map(len=>({n:pick(CN),len,pay:Math.round(pw*len*480/500)*500+1000,rp:Math.round(len*.8+S.staff.length)}))}
 return head('Trabajo por encargo')+`<p class="note">Dinero seguro mientras no estás desarrollando. No suma fans.</p>`+offers.map((o,i)=>`<div class="card"><b>${o.n}</b><div class="note">${o.len} semanas · ${$$(o.pay)} · +${o.rp} ideas</div><button class="btn y" data-con="${i}">Aceptar</button></div>`).join('')}
function saveCode(){return btoa(unescape(encodeURIComponent(JSON.stringify(S))))}
function sheetMenu(){return head('Pausa')+`<div class="card"><b>${esc(S.name)}</b><div class="note">Ranura ${S.slot} · Año ${year()} · ${$$(S.money)} · ${S.games.length} juegos</div><div class="acts"><button class="btn y" data-act="save">Guardar partida</button></div><p class="note">${savedAt?'Guardado a las '+savedAt+'.':'También se guarda sola cada mes del juego.'}</p></div>
 <div class="card"><b>Sonido</b><div class="acts"><button class="btn${CFG.music?' y':''}" data-act="tmus">Música: ${CFG.music?'sí':'no'}</button><button class="btn${CFG.sfx?' y':''}" data-act="tsfx">Efectos: ${CFG.sfx?'sí':'no'}</button></div></div>
 <div class="card"><b>Respaldo y pasar la partida</b><div class="note">Copia el código y guárdalo en tus notas, o pégalo en "Cargar partida" de otro celular. ${S.lastBackup?'Último respaldo: '+new Date(S.lastBackup).toLocaleDateString('es-MX')+'.':'Todavía no has respaldado esta partida.'}</div><div class="acts"><button class="btn" data-act="copy">Copiar código</button></div><textarea id="ioCode" rows="3" style="margin-top:8px;font:13px monospace" aria-label="Código de partida" readonly></textarea>${ioMsg?`<p class="note">${esc(ioMsg)}</p>`:''}</div>
 <div class="acts"><button class="btn y" data-open="guide">📖 Guía del juego</button></div><div class="acts"><button class="btn" data-open="ach">Logros ${Object.keys(S.ach).length}/${ACH.length}</button><button class="btn" data-act="tipon">Ver consejos otra vez</button></div><div class="acts"><button class="btn r" data-act="toTitle">Guardar y salir al título</button></div>`}
let engForm=null;
function engCalc(){const E=ENGINE[S.engine],n=engForm.feat.filter(id=>!(S.engFeat||[]).includes(id)).length;return {c:Math.round(E.c*(1+.15*n)/1000)*1000,rp:E.rp,len:8+2*n+S.engine*3}}
function sheetEng(){const E=ENGINE[S.engine];if(!E)return head('Motor')+'<p>Tu motor ya está al máximo.</p>';engForm=engForm||{feat:[...(S.engFeat||[])],tool:null};const k=engCalc(),own=S.engFeat||[];
 return head('Diseñar '+E.n)+`<p class="note">${E.d}. Es un proyecto de 3 etapas (arquitectura, renderizado, herramientas): tu equipo no podrá hacer juegos mientras tanto.</p>
 <h3>Nombre de tu motor</h3><input id="engName" class="inp" maxlength="24" placeholder="G13 Engine" value="${esc(S.engName||'')}"><p class="note">Así lo verán en las noticias y en los créditos de tus juegos.</p>
 <h3>Funciones a integrar</h3><p class="note">Las funciones dentro del motor cuestan la mitad, tardan una semana menos y suben 3% la calidad de tus juegos.</p><div class="chips">${S.feat.map(id=>{const f=FEAT.find(x=>x.id===id);if(!f)return '';const A=AREAS.flat().find(a=>a.id===f.a);return `<button class="chip${engForm.feat.includes(id)?' on':''}" data-ef="${id}" ${own.includes(id)?'disabled':''}>${A.i} ${f.n}${own.includes(id)?' <small>ya integrada</small>':''}</button>`}).join('')}</div>
 <h3>Herramienta de esta versión</h3><div class="chips">${ENG_TOOLS.filter(t=>!(S.engTools||[]).includes(t.id)).map(t=>`<button class="chip${engForm.tool===t.id?' on':''}" data-et="${t.id}">${t.n}</button>`).join('')}</div><p class="note">${engForm.tool?ENG_TOOLS.find(t=>t.id===engForm.tool).d:'Elige una.'}</p>
 <div class="sum"><div class="row"><span>Costo</span><b>${$$(k.c)} + ${k.rp} ideas</b></div><div class="row"><span>Duración</span><b>${k.len} semanas</b></div></div>
 <button class="btn y" style="width:100%" data-act="engstart" ${!engForm.tool||S.money<k.c||S.rp<k.rp||S.proj||S.con?'disabled':''}>Empezar desarrollo del motor</button>`}
function sheetNews(){return head('Novedades v3.5')+['🕹️ Icono nuevo: el garage-estudio con la moneda.','📺 Pantalla de carga nueva con consejos.','🎬 Créditos animados, con tu equipo incluido.','🔍 El playtest ahora usa las mismas reglas que la crítica.','🐞 Los bugs castigan según el tamaño del juego: 30 bugs en un AAA ya no lo hunden.','🏆 GOTY más justo, Edición Juego del Año y ojo del huracán.','🖼️ Portadas nuevas para los temas nuevos.'].map(t=>`<p>${t}</p>`).join('')+'<div class="acts"><button class="btn y" data-close>¡A jugar!</button></div>'}
function sheetGuide(){return head('Guía')+`<p class="note">Todo lo que necesitas saber, cuando lo necesites.</p>`+GUIDE.map(([i,t,d])=>`<details class="card gd"><summary><b>${i} ${t}</b></summary><p>${d}</p></details>`).join('')}
function sheetOpts(){return head('Opciones')+`<div class="acts"><button class="btn${CFG.music?' y':''}" data-act="tmus">Música: ${CFG.music?'sí':'no'}</button><button class="btn${CFG.sfx?' y':''}" data-act="tsfx">Efectos: ${CFG.sfx?'sí':'no'}</button></div><h3>Instalar como app</h3><p class="note">En tu celular ábrelo en el navegador y elige "Agregar a pantalla de inicio". Así funciona sin internet, se abre en pantalla completa y tus partidas quedan más protegidas: en iPhone, Safari puede borrar los datos de las páginas que no abres en varios días si no está agregada.</p>`}
function sheetCred(){const team=S&&S.staff&&S.staff.length?`<h4>Tu estudio · ${esc(S.name)}</h4>${S.staff.map(p=>`<p>${esc(p.n)}</p>`).join('')}`:'';
 return head('Créditos')+`<div class="cred"><div class="credroll"><img class="lg" src="img/logo.webp" alt="Insert Coin"><small>Un juego de G13 Interactive · ${esc(($('.tfoot span')||{}).textContent||'').replace(/^.*·\s*/,'')}</small>
 <h4>Dirección y diseño</h4><p>Gael Santamaría</p>
 <h4>Programación</h4><p>Claude</p><small>Anthropic</small>
 <h4>Arte</h4><p>Personajes y oficinas</p><small>Dibujados con código</small><p>Portadas, muebles y logotipo</p><small>Generados con IA en Artlist</small>
 <h4>Música</h4><p>Generada con IA en Artlist</p><h4>Efectos de sonido</h4><p>Sintetizados en el navegador</p>
 <h4>Tipografías</h4><p>Google Fonts</p>
 <h4>Cameos</h4><p>Kéltis</p><p>Don Reggie</p><p>La Glitchera</p>
 <h4>Homenaje</h4><p>A los juegos de gestión</p><small>que nos hicieron soñar con tener un estudio</small>
 ${team}
 <h4>Agradecimientos especiales</h4><p>A ti, por insertar la moneda</p>
 <img class="lg" src="img/g13.webp" alt="G13 Interactive" style="width:140px;margin-top:50px"><p class="fin">GRACIAS POR JUGAR</p></div></div><p class="note ctr">Mantén presionado para pausar.</p>`}
function sheetLoad(){const sl=slots();return head('Cargar partida')+sl.map(({n,s})=>`<div class="card"><div class="slot">${s&&s.v===2?`<img class="av" alt="" src="${SPR.url(s.staff[0].look,false)}">`:''}<div class="info"><b>Ranura ${n}</b><div class="note">${s&&s.v===2?`${esc(s.name)} · ${country(s.country).n} · Año ${Math.floor(s.w/48)+1} · ${$$(s.money)} · ${s.games.length} juegos${s.over?' · en bancarrota':''}`:'Vacía'}</div></div></div>${s&&s.v===2?`<div class="acts"><button class="btn y" data-load="${n}">Cargar</button><button class="mini d" data-del="${n}">${wizDel===n?'¿Borrar? Toca otra vez':'Borrar'}</button></div>`:''}</div>`).join('')
 +`<h3>Cargar desde código</h3><textarea id="ioCode" rows="3" style="font:13px monospace" placeholder="Pega aquí un código de partida" aria-label="Código de partida"></textarea><div class="acts"><button class="btn" data-act="import">Cargar código</button></div>${ioMsg?`<p class="note">${esc(ioMsg)}</p>`:''}`}
let wizDel=0;
/* ---------- asistente de nueva partida ---------- */
function newWiz(){const free=slots().find(x=>!x.s||x.s.v!==2);wiz={step:0,studio:'',country:'MX',founder:'',look:{skin:LOOK.skin[2],hair:LOOK.hair[0],shirt:LOOK.shirt[0],hs:0,acc:0,cap:'#e0483e'},spec:'dis',diff:1,slot:free?free.n:1,arm:false}}
function sheetWiz(){const W=wiz,st=`<div class="steps">${[0,1,2,3].map(i=>`<i class="${i<=W.step?'on':''}"></i>`).join('')}</div>`;let h='';
 if(W.step===0){const c=country(W.country);h=`<h3>Nombre del estudio</h3><input type="text" id="wStudio" maxlength="28" value="${esc(W.studio)}" placeholder="Ej. Pixel Garage" aria-label="Nombre del estudio"><h3>País del estudio</h3><div class="chips">${COUNTRIES.map(x=>`<button class="chip${x.id===W.country?' on':''}" data-w="country" data-v="${x.id}">${x.n}</button>`).join('')}</div><div class="card" style="margin-top:10px"><b>${c.n}</b><p class="note">${c.d}</p></div>`}
 if(W.step===1){const L=W.look;const sw=(k,arr)=>`<div class="chips">${arr.map(v=>`<button class="sw${L[k]===v?' on':''}" style="background:${v}" data-l="${k}" data-v="${v}" aria-label="${v}"></button>`).join('')}</div>`;
  h=`<img class="avbig" alt="Tu avatar" src="${SPR.url(L,true)}"><h3>Tu nombre</h3><input type="text" id="wFounder" maxlength="22" value="${esc(W.founder)}" placeholder="Tu nombre" aria-label="Tu nombre"><h3>Piel</h3>${sw('skin',LOOK.skin)}<h3>Peinado</h3><div class="chips">${LOOK.hairStyle.map((n,i)=>`<button class="chip${L.hs===i?' on':''}" data-l="hs" data-v="${i}">${n}</button>`).join('')}</div><h3>Color de cabello</h3>${sw('hair',LOOK.hair)}<h3>Ropa</h3>${sw('shirt',LOOK.shirt)}<h3>Accesorio</h3><div class="chips">${LOOK.acc.map((n,i)=>`<button class="chip${L.acc===i?' on':''}" data-l="acc" data-v="${i}">${n}</button>`).join('')}</div>${L.acc===2?`<h3>Color de gorra</h3>${sw('cap',LOOK.shirt)}`:''}<div class="acts"><button class="btn" data-act="wrand">Al azar</button></div>`}
 if(W.step===2){h=`<h3>Tu especialidad</h3><div class="chips">${Object.entries(SPEC).map(([k,v])=>`<button class="chip${W.spec===k?' on':''}" data-w="spec" data-v="${k}">${v.n}</button>`).join('')}</div>${stBox({...SPEC[W.spec].st,vel:50})}<h3>Dificultad</h3>${DIFF.map((d,i)=>`<button class="card" style="display:block;width:100%;text-align:left;${W.diff===i?'border-color:var(--acc)':''}" data-w="diff" data-v="${i}"><b>${d.n}</b> · ${$$(Math.round(d.m*country(W.country).m))} iniciales<div class="note">${d.d}</div></button>`).join('')}`}
 if(W.step===3){h=`<h3>¿En qué ranura guardas?</h3>${slots().map(({n,s})=>`<button class="card" style="display:block;width:100%;text-align:left;${W.slot===n?'border-color:var(--acc)':''}" data-w="slot" data-v="${n}"><b>Ranura ${n}</b><div class="note">${s&&s.v===2?`Ocupada: ${esc(s.name)} · Año ${Math.floor(s.w/48)+1}. Se va a borrar.`:'Vacía'}</div></button>`).join('')}<div class="sum"><div class="row"><span>Estudio</span><b>${esc(W.studio||'Mi Estudio')}</b></div><div class="row"><span>País</span><b>${country(W.country).n}</b></div><div class="row"><span>Fundador</span><b>${esc(W.founder||'Fundador')}</b></div><div class="row"><span>Dificultad</span><b>${DIFF[W.diff].n}</b></div></div>`}
 const titles=['Tu estudio','Tu avatar','Tu perfil','Guardar'];
 return head(`Nueva partida · ${titles[W.step]}`)+st+h+`<div class="acts">${W.step?'<button class="btn" data-act="wback">Atrás</button>':''}${W.step<3?'<button class="btn y" data-act="wnext">Siguiente</button>':'<button class="btn y" data-act="wgo">¡Abrir el garage!</button>'}</div>`}
function wizRead(){const a=$('#wStudio');if(a)wiz.studio=a.value.trim().slice(0,28);const b=$('#wFounder');if(b)wiz.founder=b.value.trim().slice(0,22)}

/* ---------- pantallas ---------- */
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));screen=id}
function titleMenu(){const last=store.get('ic-last'),ls=last?store.get(slotKey(last)):null,ok=ls&&ls.v===2&&!ls.over;
 $('#tmenu').innerHTML=`${ok?`<button class="mi on" data-act="cont">Continuar<small>${esc(ls.name)} · Año ${Math.floor(ls.w/48)+1} · ${$$(ls.money)}</small></button>`:''}<button class="mi${ok?'':' on'}" data-act="newgame">Nueva partida</button><button class="mi" data-open="load">Cargar</button><button class="mi" data-open="opts">Opciones</button><button class="mi" data-open="cred">Créditos</button>`;
 $('#tmenu').querySelectorAll('.mi').forEach(b=>{const f=()=>{$('#tmenu').querySelectorAll('.mi').forEach(x=>x.classList.toggle('on',x===b))};b.addEventListener('pointerenter',f);b.addEventListener('pointerdown',f)})}
let tbgN=Math.floor(Math.random()*3);const setTbg=n=>document.documentElement.style.setProperty('--tbg',`url(img/tbg${n}.webp)`);setTbg(tbgN);
function goTitle(){tbgN=(tbgN+1+Math.floor(Math.random()*2))%3;setTbg(tbgN);show('title');titleMenu();music(started?'title':null)}
let started=false;
function enterGame(){Object.keys(WALK).forEach(k=>delete WALK[k]);walkO=-1;close(true);show('game');deskKey='';music('game');render();drawScene();if(S.over)return gameOver();if(S.games.length&&(!S.lastBackup||Date.now()-S.lastBackup>7*864e5))setTimeout(()=>toast('Respalda tu partida: Menú > Copiar código'),1500)}
let deskKey='';

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{audio();const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;if(!('spd' in d))sfx('click');
 if('close' in d)return close();
 if(d.act==='decedit'){EDIT={sel:null};close(true);$('#scene').classList.add('editing');log('Modo decorar: toca un mueble y luego toca dónde lo quieres. Toca Listo al terminar.');return}
 if(d.act==='decflip'){if(!EDIT||!EDIT.sel){toast('Primero toca un mueble.');return}S.dflip=S.dflip||{};const F=S.dflip[S.office]=S.dflip[S.office]||{};F[EDIT.sel]=!F[EDIT.sel];sfx('click');drawScene();return}
 if(d.act==='decdone'){EDIT=null;$('#scene').classList.remove('editing');log('Muebles acomodados.');return}
 if(d.zm){const sc=$('#scene');camZoom(d.zm==='1'?1.3:1/1.3,sc.clientWidth/2,sc.clientHeight/2);return}
 if(d.spd!=null){S.speed=+d.spd;render();save();return}
 if(d.open){if(S&&S.newTab===d.open)S.newTab=null;if(d.open==='con')offers=null;if(d.open==='new'&&!(form&&form.rem&&sheetKind==='new'))form=null;if(d.open==='menu'||d.open==='load')ioMsg='';wizDel=0;openSheet(d.open);if(d.open==='menu'){const ta=$('#ioCode');if(ta)ta.value=''}return}
 if(d.gx){const n=$('#gName');if(n)form.name=n.value;form.gfx=d.gx;return drawSheet()}
 if(d.ft){const n=$('#gName');if(n)form.name=n.value;form.feat=form.feat.includes(d.ft)?form.feat.filter(x=>x!==d.ft):[...form.feat,d.ft];return drawSheet()}
 if(d.rg){const x=GFX.find(q=>q.id===d.rg);if(S.rp<x.rp||year()<x.yr)return;S.rp-=x.rp;S.gfxU.push(x.id);log(`Investigaste gráficos ${x.n}.`);sfx('good');checkAch();render();return drawSheet()}
 if(d.rf){const x=FEAT.find(q=>q.id===d.rf);if(S.rp<x.rp||year()<x.yr)return;S.rp-=x.rp;S.feat.push(x.id);log(`Investigaste: ${x.n}.`);sfx('good');render();return drawSheet()}
 if(d.seq!=null){form.seq=d.seq||null;const p=form.seq&&S.games.find(x=>x.id===form.seq);if(p){const base=(p.fr?S.games.find(x=>x.id===p.fr):p).name;form.name=base+' '+((p.num||1)+1);S.hype=Math.max(S.hype,0)}else form.name=randName();return drawSheet()}
 if(d.f){const n=$('#gName');if(n)form.name=n.value;const prevT=form.theme;form[d.f]=d.f==='size'?+d.v:d.v;if(d.f==='theme'&&n&&n.value.includes(prevT)&&!form.seq)form.name=n.value.replace(prevT,d.v);return drawSheet()}
 if(d.w){wizRead();wiz[d.w]=d.w==='diff'||d.w==='slot'?+d.v:d.v;return drawSheet()}
 if(d.l){wizRead();wiz.look[d.l]=d.l==='hs'||d.l==='acc'?+d.v:d.v;return drawSheet()}
 if(d.train){const p=S.staff.find(x=>x.id===d.train),c=trainCost(p);if(S.money<c)return;S.money-=c;p[d.k]=Math.min(99,p[d.k]+RI(4,8));p.lvl++;if(p.sal)p.sal=Math.round(p.sal*1.05/100)*100;log(`${p.founder?'Tomaste':p.n+' tomó'} un curso de ${SKL[d.k]}.`);render();return drawSheet()}
 if(d.fire){const p=S.staff.find(x=>x.id===d.fire);if(!p.fireArm){p.fireArm=true;return drawSheet()}S.staff=S.staff.filter(x=>x!==p);log(`${p.n} dejó el estudio.`);render();drawScene();return drawSheet()}
 if(d.hire){const p=S.cands.find(x=>x.id===d.hire);S.money-=p.sal*2;p.since=S.w;S.staff.push(p);S.cands=S.cands.filter(x=>x!==p);log(`${p.n} se une al equipo.`);sfx(p.kel?'award':'hire');if(p.kel){news(`¡Kéltis se une a ${S.name}!`);checkAch()}render();drawScene();return drawSheet()}
 if(d.unl){const arr=d.unl==='gen'?GENRES:THEMES,x=arr.find(a=>a[0]===d.v);if(S.rp<x[1])return;S.rp-=x[1];S[d.unl].push(x[0]);log(`Desbloqueaste ${x[0]}.`);render();return drawSheet()}
 if(d.upg){const u=UPS.find(x=>x.id===d.upg);if(S.rp<u.c)return;S.rp-=u.c;S.up[u.id]=1;log(`Investigación lista: ${u.n}.`);render();return drawSheet()}
 if(d.con!=null){const o=offers[+d.con];S.con={...o,wk:0};offers=null;log(`Aceptaste: ${o.n}.`);close();return}
 if(d.expo){const x=S.expo,big=d.expo==='2',c=big?x.c2:x.c1;S.money-=c;if(big)S.expoBig=(S.expoBig||0)+1;
  const show=S.proj?{name:S.proj.name,q:estScore(S.proj)}:S.games.length?{name:S.games[S.games.length-1].name,q:S.games[S.games.length-1].total}:{name:S.name,q:20};
  const react=clamp(show.q/40*.75+S.hype/400+(big?.12:0)+(hasEgg('reggie')?.15:0)+R(-.15,.15),.05,1),f=Math.round((big?x.base*3.2:x.base)*(.5+react));S.fans+=f;if(big)S.hype=Math.min(100,S.hype+Math.round(10+react*20));
  const rv=[0,1].map(()=>{const r=pick(S.rivals),gn=pick(r.g),t=RTITLES[gn]?pick(RTITLES[gn])+pick(RSUF):gameName();return {r:r.n,t}});
  const txt=react>.8?'¡El público se vuelve loco! Gritos, aplausos y la sala de pie.':react>.55?'Buena reacción: aplausos y mucha plática en redes.':react>.3?'Aplausos de compromiso. Nadie se acordará mañana.':'Silencio incómodo… alguien tosió en la tercera fila.';
  const sg=S.proj?{name:S.proj.name,genre:S.proj.genre,theme:S.proj.theme,plat:S.proj.plat,cv:1}:S.games[S.games.length-1];sfx('phase');openModal(`<div class="stage expo"><div class="beam b1"></div><div class="beam b2"></div><div class="cer"><h2 class="cert">🎪 GameExpo ${year()}</h2><h3>Antes que tú</h3><div class="booths">${rv.map(v=>`<div class="booth">${coverHTML({name:v.t,genre:pick(GPOOL())[0],theme:pick(TPOOL())[0],plat:'',cv:RI(0,3)},'sm')}<div><small>${esc(v.r)} anuncia</small><b>${esc(v.t)}</b></div></div>`).join('')}</div><h3>Tu conferencia${big?' · escenario principal':''}</h3><div class="screen2">${sg?coverHTML(sg,'big pop'):''}</div><p class="ctr">Presentas <b>${esc(show.name)}</b>${hasEgg('reggie')?' con Don Reggie en el escenario':''}.</p><div class="meter"><i style="--v:${Math.round(react*100)}%"></i></div><p class="ctr">${txt}</p><p class="ctr note">+${fmt(f)} fans${big?' y más hype':''}.</p><div class="acts"><button class="btn y" data-close>Salir de la expo</button></div></div><div class="crowd ${react>.55?'hype':react<.3?'meh':''}">${Array.from({length:18},(_,i)=>`<i style="--d:${(i%5)*.13}s;--h:${18+(i*7)%14}px"></i>`).join('')}</div></div>`,true);
  $('#ov').dataset.lock='';log(`En la GameExpo ganaste ${fmt(f)} fans.`);setTimeout(()=>sfx(react>.55?'award':'click'),1400);checkAch();return}
 if(d.foc){S.proj.focus[S.proj.phSet]=d.foc;$('#sheet').innerHTML=phaseHtml(S.proj.phSet);return}
 if(d.lead!=null){S.proj.lead[S.proj.phSet]=d.lead;const sc=$('#sheet').scrollTop;$('#sheet').innerHTML=phaseHtml(S.proj.phSet);$('#sheet').scrollTop=sc;return}
 if(d.ev){applyEv(d.ev==='1');return close(true)}
 if(d.eev){const C=S.con;if(C){if(d.eev==='1'){C.len+=3;log('El renderizador quedó impecable.')}else{S.engBug=1;log('Motor parchado… con algunas mañas.')}}return close(true)}
 if(d.cex!=null){const C=S.con;if(C){if(d.cex){const g=S.games.find(x=>x.id===d.cex);C.excl=g.name;C.pm*=1+g.total/160;log(`${g.name} será el exclusivo de lanzamiento.`)}else log('La consola saldrá sin exclusivo.')}return close(true)}
 if(d.cev){const C=S.con;if(C){if(d.cev==='1'){C.len+=6;log('Rediseñaste el enfriamiento: la consola será confiable.')}else{C.pm*=.8;log('Seguiste adelante. Algunas consolas van a fallar…')}}return close(true)}
 if(d.iev!=null){return ievPick(d.iev)}
 if(d.cer){if(d.cer==='open'){if(CER.rolling)return;CER.rolling=1;drumroll();const sh=$('#sheet');const env=document.createElement('div');env.className='env';env.innerHTML='<div class="envp">✉️</div>';sh.querySelector('.stage').appendChild(env);setTimeout(()=>{CER.rolling=0;CER.open=true;sh.innerHTML=cerHtml();const k=CER.C[CER.i];sfx(k.noms[0].me?(k.bad?'bad':'award'):'coin');const w=sh.querySelector('.nom.win');if(w&&w.scrollIntoView)w.scrollIntoView({block:'center'})},1400);return}if(d.cer==='fin'){CER.stage=1;$('#sheet').innerHTML=cerHtml();sfx('phase');return}if(d.cer==='next'){CER.i++;CER.open=false;CER.stage=0;$('#sheet').innerHTML=cerHtml();$('#sheet').scrollTop=0;return}if(d.cer==='end'){CER=null;return close(true)}}
 if(d.poach){const x=S.poach,p=S.staff.find(q=>q.id===x.id);if(p){if(d.poach==='1'&&Math.random()<.7){p.sal+=x.raise;log(`${p.n} se queda con un aumento de ${$$(x.raise)}.`)}else if(d.poach==='1'){S.staff=S.staff.filter(q=>q!==p);const r=S.rivals[x.rv];r.sk=Math.min(.97,r.sk+.02);toast(`${p.n} se fue de todos modos`);log(`Igualaste la oferta, pero ${p.n} igual se fue a ${r.n}.`);news(`${p.n} deja ${S.name} para irse a ${r.n}.`)}else{S.staff=S.staff.filter(q=>q!==p);const r=S.rivals[x.rv];r.sk=Math.min(.97,r.sk+.02);log(`${p.n} se fue a ${r.n}.`);news(`${p.n} deja ${S.name} para irse a ${r.n}.`)}}S.poach=null;return close(true)}
 if(d.vac){const p=S.staff.find(x=>x.id===d.vac);p.vac=2;log(`${p.founder?'Te tomas':p.n+' se toma'} dos semanas de vacaciones.`);render();return drawSheet()}
 if(d.tip){S.tips[d.tip]=1;return render()}
 if(d.eng){const E=ENGINE[S.engine];if(!E||S.rp<E.rp||S.money<E.c||S.proj||S.con)return;S.rp-=E.rp;S.money-=E.c;S.con={kind:'engine',n:E.n,len:10+S.engine*6,wk:0,pay:0,rp:0,phs:['Arquitectura','Renderizado','Herramientas']};log(`Arrancó el desarrollo de ${E.n}. Tu equipo estará ocupado ${S.con.len} semanas.`);close();return;log(`${E.n} terminado.`);news(`${S.name} presenta su motor: ${engLabel()}.`);sfx('good');checkAch();render();return drawSheet()}
 if(d.ctier||d.cctrl||d.cprice){const nm=$('#cName'),v=nm&&nm.value;if(d.ctier)ctier=+d.ctier;if(d.cctrl)cctrl=+d.cctrl;if(d.cprice)cprice=+d.cprice;drawSheet();if(v&&$('#cName'))$('#cName').value=v;return}
 if(d.ef){engForm.feat=engForm.feat.includes(d.ef)?engForm.feat.filter(x=>x!==d.ef):[...engForm.feat,d.ef];return drawSheet()}
 if(d.et){engForm.tool=d.et;return drawSheet()}
 if(d.rt){resTab=d.rt;$('#sheet').scrollTop=0;return drawSheet()}
 if(d.at){achTab=d.at;$('#sheet').scrollTop=0;return drawSheet()}
 if(d.dv){const P=S.proj,a=DEVACT.find(x=>x.id===d.dv);if(!P||!a)return;const c=devCost(a);if(S.money<c)return;S.money-=c;const ph=phaseOf(P);P.tested=P.tested||[];
  if(a.id==='test'){P.tested[ph]=1;P.bugs=Math.round(P.bugs*.7);P.est=estScore(P);log(`Playtest: la crítica le daría como ${P.est}/40 si saliera así, con ${Math.round(P.bugs)} bugs a la vista. Ojo: siempre hay bugs que nadie ha encontrado.`)}
  if(a.id==='more'){P.more=(P.more||0)+1;P.len+=2;log('Ampliaste el juego: más contenido, dos semanas más.')}
  if(a.id==='cut'){P.cut=(P.cut||0)+1;P.len-=2;log('Recortaste contenido: sale dos semanas antes.')}
  if(a.id==='free'){P.free=4;P.freeQ=Math.round(S.staff.reduce((x,p)=>x+avgSt(p),0)/S.staff.length+10);log('Un freelance se une al proyecto por 4 semanas.')}
  if(a.id==='pizza'){S.staff.forEach(p=>p.en=Math.min(100,p.en+25));S.staff.forEach((p,i)=>bubble(i,'¡Pizza!','cash',i*100));log('Pizza para todos. El equipo recargó pilas.')}
  if(a.id==='crunch'){P.crunch=!P.crunch;log(P.crunch?'Horas extra activadas.':'Se acabaron las horas extra.')}
  sfx('coin');render();return drawSheet()}
 if(d.side==='rem'){const g=S.games.find(x=>x.id===d.g);if(!g||S.proj||S.con)return;form={name:g.name+' Remastered',genre:g.genre,theme:g.theme,plat:plats()[0].n,size:Math.min(3,SIZES.findIndex(z=>z.n===g.size)+1),seq:null,gfx:'2d',feat:[],rem:g.id};close(true);openSheet('new');return}
 if(d.dxev!=null){const C=S.con;if(C&&C.kind==='dlc'){if(d.dxev==='pol'){C.pol=1;C.len+=2}if(d.dxev==='rush'){C.rush=1;C.len=Math.max(C.wk+1,C.len-1)}}close(true);render();return}
 if(d.achi){const A=ACH.find(x=>x.id===d.achi),on=S.ach[d.achi];return openModal(`<div class="evc achd"><div class="medal big${on?' on':''}"><div class="md"><span>${on?(ACH_ICON[A.id]||'🏅'):'🔒'}</span></div></div><h2>${esc(A.n)}</h2><p class="evt">${esc(A.d)}</p><p class="note">${on?'✅ Desbloqueado en el año '+on:'🔒 Todavía no lo consigues.'}</p><div class="acts"><button class="btn y" data-act="achback">Volver</button></div></div>`)}
 if(d.act==='achback'){openSheet('ach');return}
 if(d.side==='dlc'){const g=S.games.find(x=>x.id===d.g);if(!g||S.proj||S.con)return;dlcForm={gid:g.id,t:(DLC_T.find(t=>t.g.includes(g.genre))||DLC_T[0]).id,s:1,name:dlcName(g)};openSheet('dlc');return}
 if(d.dt){dlcForm.name=(($('#dName')||{}).value||dlcForm.name);dlcForm.t=d.dt;return drawSheet()}if(d.ds!=null){dlcForm.name=(($('#dName')||{}).value||dlcForm.name);dlcForm.s=+d.ds;return drawSheet()}
 if(d.side){const g=S.games.find(x=>x.id===d.g);startSide(g,d.side);render();return drawSheet()}
 if(d.mk){const m=MKT.find(x=>x.id===d.mk),P=S.proj,c=Math.round(adCost()*m.k/500)*500;if(!P||S.money<c)return;P.mk=P.mk||{};S.money-=c;P.mk[m.id]=1;const h=RI(m.h[0],m.h[1])*(S.up.mkt?1.4:1)*(hasEgg('reggie')?1.5:1);S.hype=Math.min(100,S.hype+h);if(m.fans){const f=Math.round(150+S.fans*.006*fanGain(S.fans));S.fans+=f}log(`${m.n}: el hype sube a ${Math.round(S.hype)}%.`);sfx('coin');render();return drawSheet()}
 if(d.share){const g=S.games.find(x=>x.id===d.share);if(!g)return;shareImg=null;shareName=(g.name||'juego').replace(/[^a-z0-9]+/gi,'-').toLowerCase();const pend=Q.splice(0);close(true);Q.push(...pend);openSheet('share');makeCard(g).then(u=>{shareImg=u;if(sheetKind==='share')drawSheet()});return}
 if(d.dec){const D=DECOR.find(x=>x.id===d.dec);if(S.money<D.c)return;S.money-=D.c;S.decor[D.id]=1;log(`Compraste: ${D.n}.`);sfx('coin');checkAch();render();drawScene();return drawSheet()}
 if(d.esp){const g=S.games.find(x=>x.id===d.esp),cost=Math.round(2e6*(1+year()/10)/1e5)*1e5;if(S.money<cost)return;S.money-=cost;S.leagues.push({gid:g.id,name:g.name,until:year()+3});news(`${S.name} lanza la liga profesional de "${g.name}".`);log(`Creaste la liga de ${g.name}.`);sfx('good');checkAch();render();return drawSheet()}
 if(d.buy!=null){const r=S.rivals[+d.buy],c=rivalPrice(r);if(S.money<c||r.owned||r.dead)return;S.money-=c;acquire(r,+d.buy);render();return drawSheet()}
 if(d.load){if(loadSlot(+d.load))enterGame();return}
 if(d.del){const n=+d.del;if(wizDel!==n){wizDel=n;return drawSheet()}store.del(slotKey(n));if(store.get('ic-last')===n)store.del('ic-last');wizDel=0;titleMenu();return drawSheet()}
 const a=d.act;
 if(a==='rname'){form.name=randName(form.theme);return drawSheet()}
 if(a==='phgo'){return close(true)}
 if(a==='slim'){const C=S.console;const c=Math.round((C.tc||25e6)*.3);if(!C||C.slim||S.money<c)return;S.money-=c;C.slim=1;C.to+=2;news(`${S.name} lanza ${C.n} Slim.`);log('¡Modelo Slim a la venta!');sfx('award');checkAch();render();return drawSheet()}
 if(a==='dname'){const g=S.games.find(x=>x.id===dlcForm.gid);dlcForm.name=dlcName(g);return drawSheet()}
 if(a==='dlcstart'){startDlc();close(true);render();return}
 if(a==='engstart'){S.engName=(($('#engName')||{}).value||'').trim().slice(0,24)||S.engName||'G13 Engine';const E=ENGINE[S.engine],k=engCalc();if(!E||!engForm.tool||S.money<k.c||S.rp<k.rp||S.proj||S.con)return;S.money-=k.c;S.rp-=k.rp;S.con={kind:'engine',n:E.n,len:k.len,wk:0,pay:0,rp:0,phs:['Arquitectura','Renderizado','Herramientas'],feat:[...engForm.feat],tool:engForm.tool};engForm=null;log(`Arrancó el desarrollo de ${E.n}: ${k.len} semanas.`);close();return}
 if(a==='loan'){if(S.loan)return;const amt=Math.round(Math.max(50000,(S.staff.reduce((a,p)=>a+p.sal,0)+OFFICES[S.office].rent*1.5)*6)/1000)*1000;S.money+=amt;S.loan={pay:Math.round(amt*1.15/12),left:12};log(`El banco te prestó ${$$(amt)}.`);sfx('coin');render();return drawSheet()}
 if(a==='phase'){if(!S.proj)return;const ph=phaseOf(S.proj);S.proj.phSet=ph;openModal(phaseHtml(ph),true);return}
 if(a==='ipo'){if(S.ipo)return;const val=Math.round(S.earned*1.2+S.fans*20);S.money+=Math.round(val*.25);S.ipo={price:20,shares:Math.round(val/20),hist:[20],y:year()};news(`${S.name} sale a la bolsa con un valor de ${$$(val)}.`);log('¡Tocaste la campana de la bolsa!');sfx('award');checkAch();render();return drawSheet()}
 if(a==='doshare'){if(!shareImg)return;fetch(shareImg).then(r=>r.blob()).then(b=>{const f=new File([b],shareName+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'Insert Coin'}).catch(()=>{});else{toast('Tu navegador no deja compartir directo: usa Descargar')}});return}
 if(a==='dodl'){if(!shareImg)return;const l=document.createElement('a');l.href=shareImg;l.download=shareName+'.png';document.body.appendChild(l);l.click();l.remove();return}
 if(a==='tipoff'){S.tutOff=true;return render()}
 if(a==='tipon'){S.tutOff=false;S.tips={};close();return}
 if(a==='mkcon'){const T=CONSOLE_TIERS[ctier],CT=CTRL[cctrl],PR=CPRICE[cprice],cost=Math.round(T.c*(CT.cost||1));if(S.money<cost||S.rp<200||S.proj||S.con)return;const nm=(($('#cName')||{}).value||'').trim().slice(0,20)||S.name+' One';const cnt={};S.games.forEach(g=>cnt[g.genre]=(cnt[g.genre]||0)+1);const fav=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,3).map(e=>e[0]);
  S.money-=cost;S.rp-=200;S.con={kind:'console',n:nm,T,CT,PR,tc:cost,fav:[...new Set([...(fav.length?fav:['Acción']),...CT.fav])],pm:CT.pm,len:30,wk:0,pay:0,rp:0,phs:['Diseño de hardware','Prototipo','Fábrica']};log(`Arrancó el desarrollo de la consola ${nm}: ${S.con.len} semanas.`);close();return}
 if(a==='lic'){const pl=findPlat(form.plat);const c=licCost(pl);if(S.money<c)return;S.money-=c;S.lic[pl.n]=1;log(`Compraste la licencia de desarrollo de ${pl.n}.`);sfx('coin');checkAch();return drawSheet()}
 if(a==='start'){const nm=($('#gName').value||'').trim()||randName(form.theme);const pl=findPlat(form.plat),sz=SIZES[form.size],dc=devCalc(form),cost=dc.cost;if(S.money<cost)return;S.money-=cost;
  const prev=form.seq&&S.games.find(x=>x.id===form.seq);S.proj={name:nm,genre:form.genre,theme:form.theme,plat:pl.n,size:form.size,len:dc.len,gfx:form.gfx,feat:[...form.feat],rem:form.rem||null,alloc:[],wk:0,pts:{div:0,cre:0,gra:0,son:0},bugs:0,cost,seq:prev?prev.id:null,focus:[],lead:[],phSet:0};
  if(prev)S.hype=Math.max(S.hype,Math.round(prev.total*1.4));if(form.rem){const ro=S.games.find(x=>x.id===form.rem);if(ro){ro.remastered=1;S.hype=Math.max(S.hype,Math.round(ro.total*1.2))}}if(S.speed===0)S.speed=1;log(`Arrancó el desarrollo de "${nm}".`);form=null;close();openPhase(0);return}
 if(a==='ad'){const c=adCost();if(S.money<c)return;S.money-=c;S.hype=Math.min(100,S.hype+RI(12,20)*(S.up.mkt?1.4:1));log(`Lanzaste una campaña. Hype: ${Math.round(S.hype)}%.`);return render()}
 if(a==='sname'){S.name=($('#sName').value||'').trim().slice(0,28)||S.name;if(isG13(S.name))toast('Psst… Kéltis solo trabaja con quien ya ganó 3 Juegos del Año.');render();return drawSheet()}
 if(a==='move'){const nx=OFFICES[S.office+1];if(S.money<nx.cost)return;S.money-=nx.cost;S.office++;music('game');checkAch();log(`¡Te mudaste a ${nx.n.toLowerCase()}!`);news(`${S.name} se muda a nuevas instalaciones: ${nx.n}.`);sfx('good');render();drawScene();return drawSheet()}
 if(a==='save'){const ok=save();const n=new Date();savedAt=ok?n.getHours()+':'+String(n.getMinutes()).padStart(2,'0'):null;ioMsg=ok?'':'No se pudo guardar en este navegador.';log(ok?'Partida guardada.':'No se pudo guardar.');return drawSheet()}
 if(a==='tmus'){CFG.music=!CFG.music;saveCfg();music(curMus||(screen==='game'?'game':'title'));return drawSheet()}
 if(a==='tsfx'){CFG.sfx=!CFG.sfx;saveCfg();return drawSheet()}
 if(a==='copy'){S.lastBackup=Date.now();save();const c=saveCode(),ta=$('#ioCode');ta.value=c;ta.select();try{navigator.clipboard.writeText(c).then(()=>{ioMsg='Código copiado.';drawSheet();$('#ioCode').value=c},()=>{ioMsg='Selecciona el texto del cuadro y cópialo a mano.';drawSheet();$('#ioCode').value=c})}catch(err){ioMsg='Selecciona el texto del cuadro y cópialo a mano.'}return}
 if(a==='import'){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#ioCode').value.trim()))));if(o.v!==2||!o.staff)throw 0;const free=slots().find(x=>!x.s||x.s.v!==2);o.slot=free?free.n:o.slot||1;S=fix(o);save();ioMsg='';enterGame();return}catch(err){ioMsg='Ese código no es válido.';return drawSheet()}}
 if(a==='toTitle'){if(S&&!S.over)save();close(true);S=null;goTitle();return}
 if(a==='cont'){const last=store.get('ic-last');if(last&&loadSlot(last))enterGame();return}
 if(a==='newgame'){newWiz();openSheet('wiz');return}
 if(a==='wnext'){wizRead();wiz.step++;$('#sheet').scrollTop=0;return drawSheet()}
 if(a==='wback'){wizRead();wiz.step--;return drawSheet()}
 if(a==='wrand'){const L=look();wiz.look=L;return drawSheet()}
 if(a==='wgo'){wizRead();fresh(wiz);save();enterGame();openModal(`<div class="sh"><h2>¡Bienvenido!</h2></div><img class="avbig" alt="" src="${SPR.url(S.staff[0].look,true)}"><p>${esc(S.staff[0].n)}, tienes un garage en ${country().n}, una laptop y ${$$(S.money)}. La meta: convertir a <b>${esc(S.name)}</b> en el estudio más grande del mundo.</p><p class="note">Desarrolla juegos, contrata gente, investiga, gana premios y compite contra ${S.rivals.length} estudios rivales. Si pasas tres meses en números rojos, quiebras.</p><div class="acts"><button class="btn y" data-close>A trabajar</button></div>`);return}
});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.al!=null&&S&&S.proj){const ph=S.proj.phSet,al=S.proj.alloc[ph];al[+t.dataset.al]=+t.value;const tot=al.reduce((a,b)=>a+b)||1;al.forEach((v,j)=>{const el=$('#alv'+j);if(el)el.textContent=Math.round(v/tot*100)+'%'})}});
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')close()});
let EDIT=null;
function decorAt(x,y){const [ti,tj]=ROOM.toTile(S.office,x,y+20),LY=layoutItems(S.office);let best=null;Object.entries(LY).forEach(([k,t])=>{const dd=Math.hypot(t[0]+.5-ti,t[1]+.5-tj);if(dd<1.1&&(!best||dd<best.d))best={d:dd,id:k}});return best&&best.id}
$('#cv').addEventListener('click',e=>{if(!S||modal)return;if(camMoved){camMoved=false;return}
 if(EDIT){const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1400,y=(e.clientY-r.top)/r.height*1050;const hit=decorAt(x,y);
  const [ti,tj]=ROOM.toTile(S.office,x,y).map(Math.floor);if(hit&&hit!==EDIT.sel){EDIT.sel=hit;sfx('click')}else if(EDIT.sel){const LY=layoutItems(S.office),taken=Object.entries(LY).some(([k,t])=>k!==EDIT.sel&&t[0]===ti&&t[1]===tj);if(!ROOM.inside(S.office,ti,tj)||deskBusy(S.office,ti,tj)||taken){toast('Ahí no cabe: elige una loseta libre');sfx('bad')}else{S.dtile=S.dtile||{};S.dtile[S.office]=S.dtile[S.office]||{};Object.assign(S.dtile[S.office],LY);S.dtile[S.office][EDIT.sel]=[ti,tj];EDIT.sel=null;sfx('coin');save()}}drawScene();return}const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1400,y=(e.clientY-r.top)/r.height*1050;let best=null;S.staff.forEach((st,i)=>{if(i>=capOf(S.office))return;const [px,py]=deskPos(i);const dd=Math.hypot(px-x,(py-70*offK(S.office))-y);if(dd<120&&(!best||dd<best.d))best={d:dd,st}});if(best){audio();sfx('click');personId=best.st.id;openSheet('person')}});
$('#cv').addEventListener('pointermove',e=>{if(!EDIT||!EDIT.sel)return;const r=e.currentTarget.getBoundingClientRect();EDIT.hover=ROOM.toTile(S.office,(e.clientX-r.left)/r.width*1400,(e.clientY-r.top)/r.height*1050).map(Math.floor)});
const CAM={z:1,x:0,y:0},PTR=new Map();let camMoved=false,pinch0=null,drag0=null;
function camApply(){const sc=$('#scene'),c=$('#cam');if(!sc||!c)return;const w=sc.clientWidth,h=sc.clientHeight;CAM.z=clamp(CAM.z,1,2.6);CAM.x=clamp(CAM.x,w*(1-CAM.z),0);CAM.y=clamp(CAM.y,h*(1-CAM.z),0);c.style.transform=`translate(${CAM.x}px,${CAM.y}px) scale(${CAM.z})`}
function camZoom(f,cx,cy){const z0=CAM.z,z=clamp(z0*f,1,2.6);CAM.x=cx-(cx-CAM.x)*z/z0;CAM.y=cy-(cy-CAM.y)*z/z0;CAM.z=z;camApply()}
{const sc=$('#scene');sc.addEventListener('pointerdown',e=>{if(e.target.closest('.zoom'))return;PTR.set(e.pointerId,{x:e.clientX,y:e.clientY});camMoved=false;if(PTR.size===1)drag0={x:e.clientX,y:e.clientY,cx:CAM.x,cy:CAM.y};if(PTR.size===2){const [a,b]=[...PTR.values()];pinch0={d:Math.hypot(a.x-b.x,a.y-b.y),z:CAM.z}}});
 sc.addEventListener('pointermove',e=>{if(!PTR.has(e.pointerId))return;PTR.set(e.pointerId,{x:e.clientX,y:e.clientY});const r=sc.getBoundingClientRect();
  if(PTR.size===2&&pinch0){const [a,b]=[...PTR.values()],d=Math.hypot(a.x-b.x,a.y-b.y);camZoom(pinch0.z*d/pinch0.d/CAM.z,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);camMoved=true;return}
  if(drag0&&CAM.z>1){const dx=e.clientX-drag0.x,dy=e.clientY-drag0.y;if(Math.abs(dx)+Math.abs(dy)>6)camMoved=true;CAM.x=drag0.cx+dx;CAM.y=drag0.cy+dy;camApply()}});
 const up=e=>{PTR.delete(e.pointerId);if(PTR.size<2)pinch0=null;if(!PTR.size)drag0=null};sc.addEventListener('pointerup',up);sc.addEventListener('pointercancel',up);
 sc.addEventListener('wheel',e=>{e.preventDefault();const r=sc.getBoundingClientRect();camZoom(e.deltaY<0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top)},{passive:false});
 sc.addEventListener('dblclick',e=>{const r=sc.getBoundingClientRect();camZoom(CAM.z>1.2?1/CAM.z:1.8,e.clientX-r.left,e.clientY-r.top)})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal)close();if(e.key===' '&&!modal&&screen==='game'&&e.target===document.body){e.preventDefault();S.speed=S.speed?0:1;render()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(S&&screen==='game')save();[$('#musTitle'),$('#musGame')].forEach(a=>a.pause())}else if(curMus)music(curMus)});
$('#press').addEventListener('click',()=>{audio();started=true;$('#press').hidden=true;titleMenu();music('title');sfx('coin');});

/* ---------- arranque ---------- */
{const list=['logo','key','desk0','desk1','desk2','desk3','chair0','chair1','d_plant','d_coffee','d_sofa','d_arcade','d_vend','d_troph','u_online','u_qa','u_eng','u_con','u_fun','u_junta','u_agil','u_m2d','u_m3d','u_aud','u_mkt'];let n=0;const t0=Date.now();
 const done=()=>{setTimeout(()=>{$('#tap').hidden=false},Math.max(300,1800-(Date.now()-t0)))};
 $('#tap').addEventListener('click',()=>{audio();started=true;$('#tap').hidden=true;$('#bootload').hidden=true;$('#boot').classList.remove('ld');$('#g13wrap').hidden=false;g13Jingle();setTimeout(()=>{const b=$('#boot');b.classList.add('out');setTimeout(()=>{show('title');titleMenu();music('title');if(store.get('ic-ver')!=='3.2'){store.set('ic-ver','3.2');openSheet('news')}},500)},3000)});
 const LM=['Encendiendo el garage…','Conectando la laptop de segunda…','Dibujando sprites a mano…','Afinando a la crítica…','Contratando becarios…','Imprimiendo portadas…','Escondiendo bugs bajo el tapete…','Calentando la ceremonia…','Puliendo el trofeo…'],TIPS=['<b>Consejo:</b> el playtest te dice cómo va la crítica… salvo los bugs que nadie ha visto.','<b>Consejo:</b> una secuela necesita novedades: gráficos nuevos o funciones nuevas.','<b>Consejo:</b> ganar el GOTY te pone en el ojo del huracán.','<b>Consejo:</b> algunas combinaciones de género y tema son oro puro.','<b>Consejo:</b> los empleados cansados meten más bugs.','<b>Consejo:</b> las expansiones también compiten por premios.','<b>Dato:</b> hay estudios indie que se vuelven grandes… y otros que cierran.'];let li=0;const tip=$('#bootTip');if(tip)tip.innerHTML=pick(TIPS);let tq=0;const termAdd=t=>{tq=Math.max(tq,Date.now())+160;setTimeout(()=>termPut(t),tq-Date.now())},termPut=t=>{const tm=$('#term');if(!tm)return;const sp=document.createElement('span');sp.textContent='> '+t;tm.appendChild(sp);while(tm.children.length>6)tm.firstChild.remove()};
 list.forEach(k=>{const i=new Image();i.onload=i.onerror=()=>{n++;const f=n/list.length;$('#loadBar').style.width=(f*100)+'%';$('#loadTxt').textContent=Math.round(f*100)+'%';while(li<LM.length&&f>=li/LM.length){termAdd(LM[li]);li++}if(n===list.length){termAdd('Listo. Inserta una moneda.');done()}};i.src='img/'+k+'.webp';IMG[k]=i})}
setInterval(()=>{if(screen!=='game'||!S)return;frameT++;drawScene();const tf=$('#tfill');if(modal||!S.speed||S.over){return}acc+=160;const per=[0,3000,1500,650][S.speed];if(tf)tf.style.width=Math.min(100,acc/per*100)+'%';if(acc>=per){acc=0;week();const hd=$('#cal');if(hd){hd.classList.remove('flash');void hd.offsetWidth;hd.classList.add('flash')}}},160);
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{});let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(rl)return;rl=true;if(!S)location.reload()})}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
window.__IC={get S(){return S},week,fresh,save,AREA_W,expo};
}
