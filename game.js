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
function mult(k){const u=S.up,cb=country().b;let m=cb[k]||1;if(k==='gra'){if(u.m2d)m*=1.15;if(u.m3d)m*=1.3}if(k==='son'&&u.aud)m*=1.2;if(k==='cre'&&u.junta)m*=1.2;if(k==='div'&&u.fun)m*=1.2;if(k==='out'){if(u.agil)m*=1.1;m*=cb.vel||1}if(k==='bug'&&u.qa)m*=.6;if(k==='out')m*=1+.08*(S.engine||0);const D=S.decor||{};if(k==='cre'&&D.plant)m*=1.03;if(k==='div'&&D.arcade)m*=1.05;if(k==='out'&&D.vend)m*=1.03;if(k==='bug')m*=1-.1*(S.engine||0);return m}
function comboOf(g,t){const k=g+'|'+t;if(CB[k]!=null)return CB[k];let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;const v=h%100;return v<18?0:v<55?1:v<87?2:3}
const look=()=>({skin:pick(LOOK.skin),hair:pick(LOOK.hair),shirt:pick(LOOK.shirt),hs:RI(0,7),acc:Math.random()<.55?0:RI(1,6),cap:pick(LOOK.shirt)});
const hasK=()=>S.staff.some(p=>p.kel);
const genList=()=>hasK()?[...S.gen,KEL_G]:S.gen, thmList=()=>hasK()?[...S.thm,KEL_T]:S.thm;
const GPOOL=()=>GENRES.filter(g=>!EXCL.includes(g[0])), TPOOL=()=>THEMES.filter(t=>!EXCL.includes(t[0]));
function keltis(){const b=Math.min(99,60+year()*1.5);return {id:'keltis',n:'Kéltis',kel:true,prog:Math.round(b),dis:Math.min(99,Math.round(b+18)),art:Math.min(99,Math.round(b+10)),aud:Math.min(99,Math.round(b+24)),vel:Math.min(99,Math.round(b+8)),lvl:5,sp:'aud',sal:Math.round((5000+year()*400)/100)*100,look:{skin:'#b97a50',hair:'#15100c',shirt:'#2b3350',hs:7,acc:6,mst:1,blz:1},en:100,xp:0,xpt:2000,vac:0}}
const isG13=n=>/^\s*g\s*-?13\s*$/i.test(n||'');
function personName(){const pool=NAMES[Math.random()<.7?country().nm:pick(Object.keys(NAMES))];return pick(pool[0])+' '+pick(pool[1])}
function person(q){const p={id:uid(),n:personName(),lvl:1,look:look(),en:100,xp:0,xpt:0,vac:0};['prog','dis','art','aud'].forEach(k=>p[k]=clamp(Math.round(q+R(-16,14)),5,99));const sp=pick(['prog','dis','art','aud']);p[sp]=clamp(p[sp]+RI(10,22),5,99);p.sp=sp;p.vel=clamp(Math.round(q+R(-15,15)),10,99);const a=(p.prog+p.dis+p.art+p.aud)/4;p.sal=Math.round((1200+a*a*1.4)/100)*100;return p}
function cands(){const q=20+year()*2.5+Math.log10(S.fans+10)*3;S.cands=[0,1,2,3].map(()=>person(q+R(-6,8)));if(!hasK()&&(isG13(S.name)||(year()>=3&&Math.random()<.06))){S.cands.unshift(keltis());if(!S.kelSeen){S.kelSeen=1;news('Se rumora que Kéltis, una leyenda de la industria, está buscando estudio.')}toast('¡Kéltis apareció entre los candidatos!')}}
function news(t){S.news.unshift({w:S.w,t});if(S.news.length>40)S.news.length=40}
function log(t){S.log=t;const k=$('#tick');if(k)k.textContent=t}
const dateOf=w=>`A${Math.floor(w/48)+1} M${Math.floor(w%48/4)+1}`;

function fresh(W){const sp=SPEC[W.spec],c=country(W.country),d=DIFF[W.diff];
 S={v:2,slot:W.slot,name:W.studio||'Mi Estudio',country:W.country,diff:W.diff,w:0,money:Math.round(d.m*c.m),fans:0,rp:0,office:0,speed:1,
  staff:[{id:'f',n:W.founder||'Fundador',founder:true,...sp.st,vel:50,lvl:1,sal:0,sp:W.spec,look:{...W.look}}],
  proj:null,con:null,games:[],rgames:[],gen:GENRES.filter(g=>!g[1]).map(g=>g[0]),thm:THEMES.filter(t=>!t[1]).map(t=>t[0]),up:{},disc:{},debt:0,
  log:'Bienvenido. Empieza con un juego pequeño o un trabajo por encargo.',cands:[],hype:0,over:false,earned:0,yrev:0,trophies:[],news:[],
  rivals:RIVALS.map(r=>({...r,fans:RI(800,4000)*(1+r.sk),rev:0,yrev:0,games:0,dev:{left:RI(3,40)},sk:r.sk*[.85,1,1.12][W.diff]})),trend:null,ended:false,started:Date.now()};
 fix(S);cands();yearStart();news(`${S.name} abre sus puertas en un garage de ${c.n}.`)}
function fix(s){s.staff.forEach(p=>{if(p.en==null)p.en=100;if(p.xp==null)p.xp=0;if(p.xpt==null)p.xpt=0;if(p.vac==null)p.vac=0});s.ach=s.ach||{};s.tips=s.tips||{};s.engine=s.engine||0;if(s.console===undefined)s.console=null;s.decor=s.decor||{};s.extras=s.extras||[];s.leagues=s.leagues||[];s.games.forEach(g=>{g.hist=g.hist||[]});return s}

/* ---------- partidas ---------- */
const slotKey=n=>'ic-slot-'+n;
function save(){if(!S)return false;S.saved=Date.now();const ok=store.set(slotKey(S.slot),S);store.set('ic-last',S.slot);return ok}
function slots(){return [1,2,3].map(n=>({n,s:store.get(slotKey(n))}))}
function loadSlot(n){const s=store.get(slotKey(n));if(!s||s.v!==2)return false;S=fix(s);store.set('ic-last',n);return true}

/* ---------- escena ---------- */
const IMG={};const SC=2.8;
// escritorio por oficina: ancho dibujado, punto de apoyo (fracción) y dónde se sienta el personaje
const DESK=[{img:'desk0',chair:'chair0',dw:250,ax:.5,ay:.74,cx:.42,cy:.34},{img:'desk1',chair:'chair0',dw:235,ax:.5,ay:.72,cx:.68,cy:.36},{img:'desk2',chair:'chair1',dw:240,ax:.5,ay:.72,cx:.72,cy:.36},{img:'desk3',chair:'chair0',dw:235,ax:.5,ay:.72,cx:.8,cy:.42}];
function deskPos(i){const o=OFFICES[S.office],[ni,nj]=o.g,ii=i%ni-(ni-1)/2,jj=Math.floor(i/ni)-(nj-1)/2;return [o.c[0]+(ii-jj)*o.s,o.c[1]+(ii+jj)*o.s/2]}
function station(x,px,py,st,f,D){const dk=IMG[D.img],ch=IMG[D.chair];if(!dk||!dk.complete||!dk.naturalWidth)return;
 const K=OFFICES[S.office].k||1,SC=2.8*K,dw=D.dw*K,dh=dw*dk.naturalHeight/dk.naturalWidth,dx=px-dw*D.ax,dy=py-dh*D.ay;
 const cx=dx+dw*D.cx,cy=dy+dh*D.cy;// cy = altura de las manos del personaje
 const sw=SPR.W*SC,shh=SPR.H*SC,sx=Math.round(cx-sw/2),sy=Math.round(cy-34*SC+(f===1?SC:0));
 if(ch&&ch.complete&&ch.naturalWidth){const cw=92*K,chh=cw*ch.naturalHeight/ch.naturalWidth;x.drawImage(ch,cx-cw/2,(st?sy+3*SC:cy-chh*.62),cw,chh)}
 if(st){x.imageSmoothingEnabled=false;x.drawImage(SPR.frames(st.look)[f],sx,sy,sw,shh);x.imageSmoothingEnabled=true}
 x.drawImage(dk,dx,dy,dw,dh);return sy}
function drawScene(){const cv=$('#cv');if(!cv||screen!=='game'||!S)return;const x=cv.getContext('2d');x.imageSmoothingEnabled=true;
 const room=IMG['room'+S.office];x.fillStyle='#0e1233';x.fillRect(0,0,1400,1050);if(room&&room.complete)x.drawImage(room,0,0,1400,1050);
 const o=OFFICES[S.office],work=!!(S.proj||S.con)&&S.speed>0,D=DESK[S.office];
 const items=Array.from({length:o.cap},(_,i)=>({i,p:deskPos(i)}));
 DECOR.forEach((d,k)=>{if((S.decor||{})[d.id]){const q=DECOR_POS[S.office][k];items.push({dec:d.id,p:[q[0],q[1]],w:q[2]})}});
 items.sort((a,b)=>a.p[1]-b.p[1]||a.p[0]-b.p[0]);const cel=S.celeb&&frameT<S.celeb;
 for(const it of items){if(it.dec){const im=IMG['d_'+it.dec];if(im&&im.complete&&im.naturalWidth){const w=it.w,h=w*im.naturalHeight/im.naturalWidth;x.drawImage(im,it.p[0]-w/2,it.p[1]-h,w,h)}continue}
  const st=S.staff[it.i];let f=0;if(st){if(work)f=(frameT+it.i)%2;else if((frameT+it.i*7)%23===0)f=2}
  const jy=cel&&st?-((frameT+it.i)%2)*14:0;station(x,it.p[0],it.p[1]+jy,st,f,D)}}
function bubble(i,t,c,delay){setTimeout(()=>{const b=$('#bubs');if(!b||!S.staff[i]||i>=OFFICES[S.office].cap)return;const [px,py]=deskPos(i);const e=document.createElement('span');e.className='bub '+c;e.textContent=t;e.style.left=(px/14)+'%';e.style.top=((py-215)/10.5)+'%';b.appendChild(e);setTimeout(()=>e.remove(),1350)},delay??i*140)}

/* ---------- simulación ---------- */
function phaseOf(P){const f=P.wk/P.len;return f<.3?0:f<.8?1:2}
function week(){S.w++;
 if(S.proj)devTick();else{if(S.con)conTick();restTick()}
 rivalTick();salesTick();
 if(S.w%48===32)poach();
 if(S.w%4===0)monthTick();
 if(S.w%48===0){yearEnd();yearStart()}
 if(S.w%48===24&&year()>=2&&!S.over)expo();
 if(!S.ended&&year()>30){S.ended=true;endCareer()}
 render();if(S.w%4===0)save()}
function devTick(){const P=S.proj;P.wk++;const ph=phaseOf(P),sz=SIZES[P.size];
 const fo=(P.focus||[])[ph]||'bal',lead=(P.lead||[])[ph],target=sz.t*(1+.12*(year()-1));
 S.staff.forEach((st,i)=>{
  if(st.vac>0){st.vac--;st.en=Math.min(100,st.en+15);bubble(i,'De vacaciones','cash');return}
  const isL=st.id===lead;
  const ws=KEYS.map(k=>{const [s2,c]=PH[ph].w[k];return c*st[s2]*(fo===k?2.2:KEYS.includes(fo)?.8:1)});let r=Math.random()*ws.reduce((a,b)=>a+b),k=KEYS[0];for(let j=0;j<4;j++){r-=ws[j];if(r<=0){k=KEYS[j];break}}
  const stat=st[PH[ph].w[k][0]];
  const v=Math.max(1,Math.round(stat/10*1.1*R(.6,1.4)*(.7+st.vel/170)*mult('out')*mult(k)*(.55+st.en/222)*(isL?1.5:lead?1.05:1)*(P.crunch&&ph===1?1.3:1)*(ph===2?(fo==='bug'?.6:fo==='pol'?1.3:1):1)));
  P.pts[k]+=v;bubble(i,'+'+v+' '+LAB[k],k);
  if(ph===1&&Math.random()<clamp((75-st.prog)/110,.05,.55)*mult('bug')*(country().b.bug||1)){P.bugs+=sz.bug;bubble(i,'¡Bug!','bug',i*140+450);if(i===0)sfx('bug')}
  if(ph===2){let f=Math.max(1,Math.round(st.prog/22));if(fo==='bug')f*=2;if(fo==='pol')f=Math.max(1,Math.round(f*.6));P.bugs=Math.max(0,P.bugs-f)}
  st.en=Math.max(0,st.en-(1.2+(isL?.8:0)+(P.crunch&&ph===1?2.5:0)+(sz.m>3?.4:0))*((S.decor||{}).sofa?.8:1));if(st.en<20&&Math.random()<.25)bubble(i,'Zzz…','bug',i*140+700);
  gainXP(st,3+(isL?2:0),i);
  S.rp+=.35*(1+st.dis/120)});
 if(ph===1&&!P.ev&&P.wk>=Math.floor(P.len*.5)){P.ev=1;if(Math.random()<.75)midEvent(target)}
 if(P.wk>=P.len)return release();
 const nx=Math.min(2,phaseOf({wk:P.wk+1,len:P.len})>ph?ph+1:ph);if(nx!==ph&&P.phSet!==nx){P.phSet=nx;openPhase(nx)}}
function restTick(){const cf=(S.decor||{}).coffee?1.25:1;S.staff.forEach((st,i)=>{if(st.vac>0){st.vac--;st.en=Math.min(100,st.en+15)}else{st.en=Math.min(100,st.en+(S.con?(S.con.kind?6:3):8)*cf);if(!S.con&&Math.random()<.25)bubble(i,pick(['Café','Snack','Jugando','Charlando']),'cash',i*200)}})}
function gainXP(st,n,i){st.xp+=n;st.xpt=(st.xpt||0)+n;if(st.xp>=100){st.xp-=100;st[st.sp]=Math.min(99,st[st.sp]+2);const k=pick(['prog','dis','art','aud','vel']);st[k]=Math.min(99,st[k]+1);bubble(i,'¡Subió de nivel!','cash',i*140+900);if(i===0||Math.random()<.3)sfx('lvl')}}
function phaseHtml(ph){const P=S.proj;P.focus=P.focus||[];P.lead=P.lead||[];const key=PHASE_KEY[ph][0],fo=P.focus[ph]||'bal',ld=P.lead[ph]||'';
 const team=S.staff.filter(p=>!p.vac).sort((a,b)=>b[key]-a[key]);const fd=FOCUS[ph].find(x=>x[0]===fo)||FOCUS[ph][FOCUS[ph].length-1];
 return `<div class="sh"><h2>Fase ${ph+1}: ${PH[ph].n}</h2></div><p class="note">${esc(P.name)} · ${['Se definen la idea y las mecánicas.','Se construye el juego: arte, sonido y código.','Se prueba todo y se corrigen errores.'][ph]}</p>
 <h3>Enfoque</h3><div class="chips">${FOCUS[ph].map(([k,n])=>`<button class="chip${fo===k?' on':''}" data-foc="${k}">${n}</button>`).join('')}</div><p class="note">${fd[2]}.</p>
 <h3>Líder de la fase</h3><p class="note">El líder rinde 50% más y motiva al resto, pero se cansa más. En esta fase importa ${PHASE_KEY[ph][1]}.</p><div class="chips"><button class="chip${!ld?' on':''}" data-lead="">Sin líder</button>${team.map(p=>`<button class="chip${ld===p.id?' on':''}" data-lead="${p.id}">${esc(p.founder?'Tú':p.n.split(' ')[0])} <small>${p[key]} · ${Math.round(p.en)}%</small></button>`).join('')}</div>
 <div class="acts"><button class="btn y" data-act="phgo">Continuar</button></div>`}
function openPhase(ph){S.proj.phSet=ph;sfx('phase');openModal(phaseHtml(ph),true)}
function midEvent(target){const P=S.proj,solo=S.staff.length<2,pool=MIDEV.filter(x=>!solo||!['loca','rehacer'].includes(x.id)),e=pick(pool),who=solo?S.staff[0]:pick(S.staff.filter(p=>!p.founder));
 P.evId=e.id;P.evT=target;
 openModal(`<div class="sh"><h2>Imprevisto</h2></div><div class="flex"><img class="av" src="${SPR.url(who.look)}" alt=""><p>${esc(e.t(who.n.split(' ')[0]))}</p></div><p class="note">${e.d}</p><div class="acts"><button class="btn y" data-ev="1">${e.a[0]}</button><button class="btn" data-ev="0">${e.a[1]}</button></div>`,true)}
function applyEv(yes){const P=S.proj;if(!P)return;const T=P.evT||100,sz=SIZES[P.size];let t='Seguimos con el plan.';
 if(yes){if(P.evId==='loca'){P.pts.cre+=Math.round(T*.08);P.bugs+=3*sz.bug;P.len+=1;t='La mecánica loca le dio personalidad al juego (y algunos bugs).'}
  if(P.evId==='rehacer'){P.pts.gra+=Math.round(T*.1);P.len+=2;t='Los gráficos nuevos se ven increíbles.'}
  if(P.evId==='crunch'){P.crunch=true;t='Horas extra: el equipo acelera, pero se va a cansar.'}
  if(P.evId==='filtra'){const c=Math.round(adCost()*.5);if(S.money>=c){S.money-=c;S.hype=Math.min(100,S.hype+25);t='Aprovechaste la filtración: el hype se disparó.'}else{S.hype=Math.min(100,S.hype+10);t='No alcanzó para campaña, pero algo de hype quedó.'}}
  if(P.evId==='revista'){S.hype=Math.min(100,S.hype+15);P.len+=1;t='La demo salió en portada.'}}
 log(t)}
function poach(){const c=S.staff.filter(p=>!p.founder&&!p.kel).sort((a,b)=>avgSt(b)-avgSt(a))[0];if(!c||avgSt(c)<40||Math.random()<.4)return;const ri=RI(0,S.rivals.length-1);S.poach={id:c.id,rv:ri,raise:Math.max(500,Math.round(c.sal*.35/100)*100)};
 openModal(`<div class="sh"><h2>Te quieren robar talento</h2></div><div class="flex"><img class="av" src="${SPR.url(c.look)}" alt=""><p><b>${esc(S.rivals[ri].n)}</b> le ofreció trabajo a <b>${esc(c.n)}</b>. Para que se quede tienes que subirle el sueldo ${$$(S.poach.raise)} al mes.</p></div><div class="acts"><button class="btn y" data-poach="1">Igualar la oferta</button><button class="btn" data-poach="0">Dejarlo ir</button></div>`,true)}
function conTick(){const C=S.con;C.wk++;S.staff.forEach((s,i)=>bubble(i,C.kind?['+parche','+contenido','+remaster'][['patch','dlc','rem'].indexOf(C.kind)]:'+trabajo','cash'));
 if(C.wk>=C.len){if(C.kind){S.con=null;return finishSide(C)}S.money+=C.pay;S.rp+=C.rp;sfx('coin');log(`Entregaste "${C.n}": +${$$(C.pay)} y +${C.rp} ideas.`);S.con=null}}
const sideCost=(g,k)=>{const sz=SIZES.find(x=>x.n===g.size)||SIZES[0],yf=1+.12*(year()-1);return Math.round((k==='patch'?3000*sz.m:k==='dlc'?12000*sz.m:30000*sz.m)*yf/500)*500};
function sideOK(g,k){if(k==='patch')return g.bugs>2&&!g.patched&&g.age<16;if(k==='dlc')return g.total>=24&&!g.dlc&&g.age>=3&&g.age<16&&!g.rem;if(k==='rem')return !g.remastered&&!g.rem&&year()-g.y>=5&&g.total>=26;return false}
function startSide(g,k){const c=sideCost(g,k);if(S.proj||S.con||S.money<c||!sideOK(g,k))return;S.money-=c;S.con={n:(k==='patch'?'Parche de ':k==='dlc'?'Expansión de ':'Remaster de ')+g.name,len:k==='patch'?2:k==='dlc'?6:8,wk:0,pay:0,rp:k==='rem'?6:3,kind:k,gid:g.id};log(`Arrancó: ${S.con.n}.`)}
function finishSide(C){const g=S.games.find(x=>x.id===C.gid);if(!g)return;S.rp+=C.rp;
 if(C.kind==='patch'){const b=Math.round(g.bugs);g.bugs=0;g.patched=1;if(g.age<16)g.plan=Math.round(g.plan*1.12);S.fans+=Math.round(200+S.fans*.01*fanGain(S.fans));log(`Parche listo: ${b} bugs corregidos en "${g.name}".`);news(`${S.name} lanza un parche para "${g.name}".`);sfx('good')}
 if(C.kind==='dlc'){g.dlc=1;S.extras.push({id:uid(),name:g.name+': Expansión',gid:g.id,plan:Math.round(g.plan*.4*(g.total/30)),age:0,units:0,rev:0});log(`La expansión de "${g.name}" ya está a la venta.`);news(`"${g.name}" recibe una expansión.`);sfx('launch')}
 if(C.kind==='rem'){g.remastered=1;const best=plats().slice().sort((a,b)=>market(b)-market(a))[0];const avg=clamp(g.total/4+.4+R(-.6,.6),1,10);const sc=CRITICS.map(()=>clamp(Math.round(avg+R(-1,1)),1,10)),total=sc.reduce((a,b)=>a+b);const sz=SIZES.find(x=>x.n===g.size)||SIZES[0];
  const G={...g,id:uid(),name:g.name+' Remasterizado',plat:best.n,y:year(),w:S.w,sc,total,sub:{...g.sub},plan:Math.round(fanBase(S.fans)*sz.m*market(best)*Math.pow(total/40,3)*4.5*.85),units:0,rev:0,age:0,cost:sideCost(g,'rem'),hist:[],goty:false,awards:0,rem:1,patched:0,dlc:0,remastered:1,bugs:0,num:g.num};
  S.games.push(G);news(`${S.name} relanza "${g.name}" remasterizado · ${total}/40`);sfx('launch');
  openModal(`<div class="sh"><h2>Remaster</h2></div><div class="launch">${coverHTML(G,'big pop')}</div><div class="pname ctr">${esc(G.name)}</div><div class="meta ctr">${G.genre} · ${G.theme} · ${G.plat}</div><div class="crit">${sc.map((v,i)=>`<div class="on"><b>${v}</b><small>${CRITICS[i]}</small></div>`).join('')}</div><div class="big">${total}/40</div><p class="note ctr">Los fans de siempre lo esperaban. Lo original tenía ${g.total}/40.</p><div class="acts"><button class="btn" data-share="${G.id}">Compartir</button><button class="btn y" data-close>¡A las tiendas!</button></div>`)}
 checkAch()}
const fanBase=f=>1200+3*Math.pow(Math.max(0,f),.8)/Math.sqrt(1+Math.max(0,f)/3e6);
const fanGain=f=>Math.max(.004,1/(1+Math.pow(Math.max(0,f)/4e6,1.6)));
const DEC=Array.from({length:16},(_,i)=>Math.exp(-i/4.5)),DS=DEC.reduce((a,b)=>a+b);
function salesTick(){let wu=0;const fb=country().b.fans||1;
 S.games.forEach(g=>{g.lw=0;if(g.age>=16)return;const u=Math.round(g.plan*DEC[g.age]/DS);g.units+=u;g.lw=u;(g.hist=g.hist||[]).push(u);g.rev+=u*12;S.money+=u*12;S.earned+=u*12;S.yrev+=u*12;S.fans+=u*(g.total>=30?.04:g.total>=22?.025:.01)*fb*fanGain(S.fans)*((S.decor||{}).troph?1.05:1);g.age++;wu+=u});
 S.rgames.forEach(g=>{g.lw=0;if(g.age>=16)return;const u=Math.round(g.plan*DEC[g.age]/DS);g.units+=u;g.lw=u;g.rev+=u*12;if(S.console&&g.plat===S.console.n){S.money+=u*3;S.console.roy=(S.console.roy||0)+u*3}const r=S.rivals[g.rv];if(r&&r.owned){S.money+=u*12*.3;S.earned+=u*12*.3}if(r){r.rev+=u*12;r.yrev+=u*12;r.fans+=u*(g.total>=30?.035:g.total>=22?.02:.008)*fanGain(r.fans)}g.age++});
 (S.extras||[]).forEach(x=>{if(x.age>=10)return;const u=Math.round(x.plan*DEC[x.age]/DS*1.35);x.units+=u;x.rev+=u*8;S.money+=u*8;S.earned+=u*8;S.yrev+=u*8;x.age++});
 S.weekUnits=wu;const c0=chart()[0];if(c0&&c0.me&&!S.top1){S.top1=true;news(`"${c0.name}" llegó al #1 de ventas.`)}}
function gameName(t){return pick(NA)+' '+(t||pick(TPOOL())[0])+pick(NB)}
function rivalTick(){S.rivals.forEach((r,ri)=>{
 if(r.dev){if(--r.dev.left<=0)rivalRelease(r,ri);return}
 if(Math.random()<.045)r.dev={left:RI(12,32)}});}
function rivalRelease(r,ri){r.dev=null;r.sk=Math.min(.97,r.sk+R(.004,.02));const y=year();
 const gn=Math.random()<.7?pick(r.g):pick(GPOOL())[0],th=pick(TPOOL())[0];let pl=pick(plats());if(S.console&&year()<=S.console.to&&Math.random()<.3)pl=S.console;
 const last=S.rgames.filter(g=>g.rv===ri).slice(-1)[0];let name,fr=null,num=1;
 if(last&&last.total>=28&&Math.random()<.35){fr=last.fr||last.id;num=(last.num||1)+1;name=(last.base||last.name)+' '+num}else name=gameName(th);
 const avg=clamp(1.9+r.sk*9+[-2,-.6,.4,1][comboOf(gn,th)]*.6+R(-1.7,1.5),1,10);
 const sc=CRITICS.map(()=>clamp(Math.round(avg+R(-1.2,1.2)),1,10)),total=sc.reduce((a,b)=>a+b);
 const szm=clamp(1+(y-1)*.25+r.sk*2,1,7);
 const plan=fanBase(r.fans)*szm*market(pl)*Math.pow(total/40,3)*4.5*(S.trend&&S.trend.up===gn?1.25:S.trend&&S.trend.down===gn?.8:1)*R(.7,1.3);
 const sub={};KEYS.forEach(k=>sub[k]=clamp(Math.round(total/4+R(-1.6,1.6)),1,10));
 const G={id:uid(),name,base:fr?(last.base||last.name):name,fr,num,genre:gn,theme:th,plat:pl.n,y,w:S.w,sc,total,sub,plan:Math.round(plan),units:0,rev:0,age:0,rv:ri,studio:r.n};
 S.rgames.push(G);r.games++;if(S.rgames.length>160)S.rgames.splice(0,S.rgames.length-160);
 if(total>=28||Math.random()<.5)news(`${r.n} lanza "${name}" (${gn}) · ${total}/40`)}
function monthTick(){const pay=S.staff.reduce((a,s)=>a+s.sal,0)+OFFICES[S.office].rent;S.money-=pay;if(pay)log(`Pagaste nómina y renta: ${$$(pay)}.`);
 if(S.money<0){S.debt++;if(S.debt>=3)return gameOver();log(`Estás en números rojos (${S.debt}/3 meses). Consigue dinero rápido.`);sfx('bad')}else{if(S.debt>=2)S.survived=true;S.debt=0}
 if(S.console&&year()<=S.console.to){const u=Math.round(fanBase(S.fans)*.04*market(S.console)*R(.8,1.2));S.money+=u*35;S.console.units=(S.console.units||0)+u}
 if(rankStudios()[0].me)S.rank1=true;
 if(S.ipo){const lg=S.games[S.games.length-1];S.ipo.price=Math.max(1,+(S.ipo.price*(1+R(-.035,.04)+((lg?lg.total:24)-25)/700+(S.money<0?-.05:0))).toFixed(2));S.ipo.hist.push(S.ipo.price);if(S.ipo.hist.length>60)S.ipo.hist.shift()}
 if(S.w%48===40)esportsFinal();
 cands();if(Math.random()<.11)randomEvent();checkAch()}
function esportsFinal(){const act=(S.leagues||[]).filter(l=>l.until>=year());if(!act.length)return;let f=0,m=0;act.forEach(l=>{const g=S.games.find(x=>x.id===l.gid);const ff=Math.round(1000+S.fans*.012*fanGain(S.fans)),mm=Math.round(fanBase(S.fans)*1.5);f+=ff;m+=mm;if(g&&g.age<16)g.plan=Math.round(g.plan*1.1);news(`Gran final de la liga de "${l.name}": estadio lleno y millones viendo en línea.`)});S.fans+=f;S.money+=m;toast(`Finales de esports: +${fmt(f)} fans y ${$$(m)}`);sfx('award')}
function checkAch(){ACH.forEach(a=>{if(!S.ach[a.id]&&a.f(S)){S.ach[a.id]=year();toast('Logro: '+a.n);news(`Logro desbloqueado: ${a.n}.`);sfx('ach')}})}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),3200)}
function randomEvent(){const g=S.games.filter(x=>x.age<16).slice(-1)[0];const E=[
 ()=>{const f=Math.round(300+S.fans*.03*fanGain(S.fans));S.fans+=f;return `Una revista te entrevistó: +${fmt(f)} fans.`},
 ()=>{S.rp+=10;return 'Hackathon de fin de semana en el estudio: +10 ideas.'},
 ()=>{const c=1500*year();S.money-=c;return `Se descompuso equipo de la oficina: -${$$(c)}.`},
 ()=>{if(!S.proj)return null;S.proj.wk=Math.max(0,S.proj.wk-1);return 'Se fue la luz toda una tarde: el proyecto se retrasó una semana.'},
 ()=>{if(!g)return null;g.plan=Math.round(g.plan*1.3);return `Un streamer famoso jugó "${g.name}": las ventas suben.`},
 ()=>{if(!g)return null;g.plan=Math.round(g.plan*.88);return `Circula una copia pirata de "${g.name}": las ventas bajan un poco.`},
 ()=>{const p=pick(S.staff);p[p.sp]=Math.min(99,p[p.sp]+3);return `${p.founder?'Tuviste':p.n+' tuvo'} una racha de inspiración: +3 en ${SK[p.sp]}.`}];
 const t=pick(E)();if(t){log(t);news(t)}}
function yearStart(){const y=year();const all=GPOOL().map(g=>g[0]);const up=pick(all);let down=pick(all);while(down===up)down=pick(all);S.trend={up,down,y};
 news(`Tendencia del año ${y}: ${up} está de moda; ${down} va a la baja.`);
 PLATS.filter(p=>p.from===y&&y>1).forEach(p=>news(`Sale a la venta la consola ${p.n}.`));PLATS.filter(p=>p.to===y-1).forEach(p=>news(`${p.n} deja de fabricarse.`));
 if(S.console&&S.console.to===y-1)news(`Tu consola ${S.console.n} sale del mercado.`);
 S.rivals.forEach(r=>r.yrev=0)}
function yearEnd(){const y=year()-1;const all=[...S.games.map(g=>({...g,me:true,studio:S.name})),...S.rgames].filter(g=>g.y===y);const studioRev=[{n:S.name,me:true,v:S.yrev},...S.rivals.map(r=>({n:r.n,v:r.yrev}))];S.yrev=0;
 if(all.length<3){log(`Terminó el año ${y}.`);return}
 const cats=[{id:'goty',n:'Juego del Año',f:g=>g.total},{id:'div',n:'Más Divertido',f:g=>g.sub.div},{id:'cre',n:'Mejor Diseño',f:g=>g.sub.cre},{id:'gra',n:'Mejores Gráficos',f:g=>g.sub.gra},{id:'son',n:'Mejor Sonido',f:g=>g.sub.son}];
 const cnt={};all.forEach(g=>cnt[g.genre]=(cnt[g.genre]||0)+1);Object.entries(cnt).filter(e=>e[1]>=2).sort((a,b)=>b[1]-a[1]).slice(0,2).forEach(([gn])=>cats.push({id:'g',n:'Mejor juego de '+gn,f:g=>g.genre===gn?g.total:-1}));
 if(all.filter(g=>g.num>1).length>=2)cats.push({id:'seq',n:'Mejor Secuela',f:g=>g.num>1?g.total:-1});
 let html='',wins=0,prize=0;
 cats.forEach(c=>{const nom=all.filter(g=>c.f(g)>=0).map(g=>({g,v:c.f(g)+g.total/100+Math.random()/1000})).sort((a,b)=>b.v-a.v).slice(0,3);if(!nom.length)return;const w=nom[0].g;
  if(w.me){wins++;const pz=Math.round((c.id==='goty'?AWARD_PRIZE.goty:AWARD_PRIZE.cat)*(1+.15*(y-1)));prize+=pz;S.trophies.push({y,cat:c.n,game:w.name});const og=S.games.find(x=>x.id===w.id);if(og){og.awards=(og.awards||0)+1;if(c.id==='goty')og.goty=true}}
  else{const r=S.rivals[w.rv];if(r)r.fans*=1.04}
  html+=`<div class="award${w.me?' win':''}"><b>${c.n}</b><ol>${nom.map((n,i)=>`<li class="${n.g.me?'me':''}">${esc(n.g.name)} <small>· ${esc(n.g.me?S.name:n.g.studio)}${i===0?' · GANADOR':''}</small></li>`).join('')}</ol></div>`;
  if(c.id==='goty')news(`"${w.name}" de ${w.me?S.name:w.studio} gana el Juego del Año ${y}.`)});
 const sr=studioRev.sort((a,b)=>b.v-a.v);if(sr[0].me){wins++;prize+=Math.round(60000*(1+.15*(y-1)));S.trophies.push({y,cat:'Estudio del Año',game:'—'})}
 html+=`<div class="award${sr[0].me?' win':''}"><b>Estudio del Año</b><ol>${sr.slice(0,3).map((s,i)=>`<li class="${s.me?'me':''}">${esc(s.n)} <small>· ${$$(s.v)} en ventas${i===0?' · GANADOR':''}</small></li>`).join('')}</ol></div>`;
 if(wins&&S.ipo)S.ipo.price=+(S.ipo.price*(1+.04*wins)).toFixed(2);
 if(wins){S.money+=prize;S.fans=Math.round(S.fans*(1+.06*wins*fanGain(S.fans))+2000*wins)}
 openModal(`<div class="sh"><h2>Premios Insert ${y}</h2></div><p class="ctr">${wins?`¡Ganaste ${wins} ${wins>1?'premios':'premio'}! Te llevas ${$$(prize)} y una ola de fans.`:'Esta vez no ganaste nada. El año que entra es tuyo.'}</p>${html}<div class="acts">${(()=>{const bg=S.games.filter(g=>g.y===y).sort((a,b)=>(b.goty?1:0)-(a.goty?1:0)||b.total-a.total)[0];return wins&&bg?`<button class="btn" data-share="${bg.id}">Compartir</button>`:''})()}<button class="btn y" data-close>Seguir</button></div>`);
 sfx(wins?'award':'click');checkAch()}
function expo(){const best=Math.max(10,...S.games.slice(-3).map(g=>g.total)),base=(1000+S.fans*.12*fanGain(S.fans))*(best/30);const c1=15000+year()*2000,c2=80000+year()*10000;S.expo={c1,c2,base};
 openModal(`<div class="sh"><h2>GameExpo ${year()}</h2></div><p>Llegó la feria de videojuegos más grande del año. Tus rivales ya rentaron stand. ¿Vas?</p><div class="card"><b>Stand chico</b> · ${$$(c1)}<div class="note">Unos ${fmt(base)} fans nuevos.</div><button class="btn y" data-expo="1" ${S.money<c1?'disabled':''}>Rentar</button></div><div class="card"><b>Stand grande</b> · ${$$(c2)}<div class="note">Unos ${fmt(base*3.2)} fans nuevos y +20% de hype.</div><button class="btn y" data-expo="2" ${S.money<c2?'disabled':''}>Rentar</button></div><div class="acts"><button class="btn" data-close>No ir este año</button></div>`)}
function franchises(){const m={};S.games.forEach(g=>{const k=g.fr||g.id;if(!m[k]||m[k].num<(g.num||1))m[k]=g});return Object.values(m)}
function release(){const P=S.proj,sz=SIZES[P.size],g=genre(P.genre),pl=findPlat(P.plat);
 const q=KEYS.reduce((a,k,i)=>a+P.pts[k]*g[2][i],0)/g[2].reduce((a,b)=>a+b)*4,target=sz.t*(1+.12*(year()-1)),r=q/target;
 const c=comboOf(P.genre,P.theme);const last=S.games[S.games.length-1];let rep=0,notes=[];
 const prev=P.seq?S.games.find(x=>x.id===P.seq):null;
 if(!prev&&last&&last.genre===P.genre){rep=last.theme===P.theme?1.2:.3;if(rep>1)notes.push('La crítica siente que repetiste la fórmula.')}
 let seqMod=0;const kel=hasK();if(P.mk&&P.mk.demo){if(r>=.85){seqMod+=.3;notes.push('La demo gratis convenció a la crítica antes del lanzamiento.')}else if(r<.6){seqMod-=.3;notes.push('La demo dejó dudas entre los críticos.')}}if(P.mk&&P.mk.event)notes.push('El evento de lanzamiento llenó las tiendas el primer día.');if(kel){seqMod+=.3;notes.push('¿Alguien más vio a Kéltis en los créditos? Los fans ya están buscando el cameo.')}if(P.genre===KEL_G&&P.theme===KEL_T){seqMod+=1;notes.push('La crítica se rinde: Musical narrativo + Kéltis es una obra de autor.')}
 if(prev){const avgPrev=prev.total/4;if(S.w-prev.w<48){seqMod-=.6;notes.push('Secuela apresurada: salió muy pronto.')}}
 const base=10*(1-Math.exp(-1.25*r))+[-2,-.5,.5,1.3][c]+(pl.fav.includes(P.genre)?.4:0)-Math.min(3,P.bugs/(target*.04))-rep+seqMod;
 let score=clamp(base,1,10);if(prev&&score<prev.total/4-1){score=clamp(score-.4,1,10);notes.push('No supera a la entrega anterior.')}
 const sc=CRITICS.map(()=>clamp(Math.round(score+R(-1.2,1.2)),1,10)),total=sc.reduce((a,b)=>a+b),avg=total/4;
 const rat=KEYS.map(k=>P.pts[k]+1),rm=rat.reduce((a,b)=>a+b)/4;const sub={};KEYS.forEach((k,i)=>sub[k]=clamp(Math.round(avg+2.5*(rat[i]/rm-1)+R(-.7,.7)),1,10));
 const cty=country();const local=cty.g.includes(P.genre)||cty.t.includes(P.theme);
 let comp=1,rivals=[];S.rgames.filter(x=>x.genre===P.genre&&S.w-x.w<=6&&x.total>=total).forEach(x=>{comp*=.86;rivals.push(x)});comp=Math.max(.55,comp);
 const tr=S.trend&&S.trend.up===P.genre?1.25:S.trend&&S.trend.down===P.genre?.8:1;
 const fame=prev?1+Math.max(-.3,(prev.total/40-.5)*1.6):1;
 const plan=fanBase(S.fans)*sz.m*market(pl)*(pl.own?1.2:1)*(pl.fav.includes(P.genre)?1.25:1)*Math.pow(avg/10,3)*4.5*(1+S.hype/100)*(local?1.15:1)*comp*tr*fame*(S.up.online?1.15:1)*(kel?1.08:1)*(P.mk&&P.mk.event?1.12:1);
 const G={id:uid(),name:P.name,genre:P.genre,theme:P.theme,plat:P.plat,size:sz.n,y:year(),w:S.w,sc,total,sub,plan:Math.round(plan),units:0,rev:0,age:0,cost:P.cost,combo:c,bugs:P.bugs,hist:[],fr:prev?(prev.fr||prev.id):null,num:prev?(prev.num||1)+1:1,me:true};
 S.games.push(G);S.disc[P.genre+'|'+P.theme]=c;S.proj=null;S.hype=0;
 if(rivals.length)notes.push(`Compite contra "${rivals[0].name}" de ${rivals[0].studio}.`);
 if(tr>1)notes.push(`${P.genre} está de moda este año.`);if(tr<1)notes.push(`${P.genre} va a la baja este año.`);
 if(local)notes.push(`Al público de ${cty.n} le encanta este tipo de juego.`);
 const verdict=total>=36?'¡Obra maestra! Va directo al salón de la fama.':total>=30?'La crítica lo ama.':total>=22?'Un juego sólido.':total>=14?'Reseñas tibias.':'La crítica lo destrozó.';
 news(`${S.name} lanza "${G.name}" (${G.genre}) · ${total}/40`);
 openModal(`<div class="sh"><h2>¡Lanzamiento!</h2></div><div class="launch">${coverHTML(G,'big pop')}<div class="conf">${Array.from({length:26},()=>`<i style="--x:${RI(-170,170)}px;--r:${RI(-300,300)}deg;--d:${R(.9,1.8).toFixed(2)}s;--l:${RI(5,95)}%;background:${pick(['#ffd23f','#ff5a4e','#2fd4c4','#ff5fa8','#3aa65a'])}"></i>`).join('')}</div></div><div class="pname ctr">${esc(G.name)}</div><div class="meta ctr">${G.genre} · ${G.theme} · ${G.plat}${G.num>1?' · Secuela':''}</div><div class="crit">${sc.map((s,i)=>`<div><b>${s}</b><small>${CRITICS[i]}</small></div>`).join('')}</div><div class="big">${total}/40</div><p class="ctr">${verdict}</p><p class="ctr note">Combinación ${G.genre} + ${G.theme}: <span class="lv lv${c}">${CLV[c]}</span>${P.bugs>3?` · Salió con ${Math.round(P.bugs)} bugs`:''}</p>${notes.map(n=>`<p class="note ctr">${esc(n)}</p>`).join('')}<div class="acts"><button class="btn" data-share="${G.id}">Compartir</button><button class="btn y" data-close>¡A las tiendas!</button></div>`);
 if(total>=26){S.celeb=frameT+28;S.staff.forEach((p,i)=>bubble(i,pick(['¡Sí!','¡Yeah!','¡Lo logramos!','¡GG!']),'cash',i*120+300))}
 sfx('launch');setTimeout(()=>sfx(total>=26?'good':total<16?'bad':'coin'),2200);log(`"${G.name}" ya está a la venta.`);checkAch()}
function gameOver(){S.over=true;save();sfx('bad');openModal(`<div class="sh"><h2>Bancarrota</h2></div><p>Tres meses seguidos en números rojos. El banco cerró ${esc(S.name)}.</p><p>Hiciste ${S.games.length} juegos, ganaste ${S.trophies.length} trofeos y vendiste ${$$(S.earned)}.</p><div class="acts"><button class="btn y" data-act="toTitle">Volver al título</button></div>`,true)}
function endCareer(){const rk=rankStudios();const pos=rk.findIndex(x=>x.me)+1;sfx('award');
 openModal(`<div class="sh"><h2>Fin de la carrera</h2></div><p>Pasaron 30 años desde que abriste el garage. ${esc(S.name)} terminó en el lugar <b>#${pos}</b> de la industria.</p><div class="card"><div class="row"><span>Juegos</span><b>${S.games.length}</b></div><div class="row"><span>Trofeos</span><b>${S.trophies.length}</b></div><div class="row"><span>Ventas totales</span><b>${$$(S.earned)}</b></div><div class="row"><span>Fans</span><b>${fmt(S.fans)}</b></div></div><p class="note">Puedes seguir jugando todo lo que quieras.</p><div class="acts"><button class="btn y" data-close>Seguir jugando</button></div>`)}
const rivalPrice=r=>Math.round((r.rev*.6+r.fans*30+5e6)/1e5)*1e5;
function rankStudios(){return [{n:S.name,me:true,fans:S.fans,rev:S.earned,games:S.games.length,c:S.country},...S.rivals.map(r=>({n:r.n,fans:r.fans,rev:r.rev,games:r.games,c:r.c,owned:r.owned}))].sort((a,b)=>b.fans-a.fans)}

/* ---------- render ---------- */
function render(){if(!S||screen!=='game')return;
 $('#hName').textContent=S.name;$('#hDate').textContent=`${country().id} · Año ${year()} · Mes ${month()} · Sem ${wk()}`;
 const m=$('#hMoney');m.textContent=$$(S.money);m.classList.toggle('neg',S.money<0);$('#hFans').textContent=fmt(S.fans);$('#hRp').textContent=Math.floor(S.rp);$('#hTro').textContent=S.trophies.length;
 document.querySelectorAll('[data-spd]').forEach(b=>b.classList.toggle('on',+b.dataset.spd===S.speed));
 $('#bTeam').classList.toggle('dot',S.staff.length<OFFICES[S.office].cap&&S.w<8);
 let h='';const tip=S.tutOff?null:TIPS.find(t=>!S.tips[t.id]&&t.f(S));if(tip)h+=`<div class="tip"><p>${tip.t}</p><div class="flex"><button class="mini" data-tip="${tip.id}">Entendido</button><button class="mini" data-act="tipoff">Ya no mostrar consejos</button></div></div>`;
 const en=Math.round(S.staff.reduce((a,p)=>a+p.en,0)/S.staff.length);
 if(S.proj){const P=S.proj,ph=phaseOf(P),ac=adCost(),fo=FOCUS[ph].find(x=>x[0]===((P.focus||[])[ph]||'bal'));h+=`<div class="pname">${esc(P.name)}</div><div class="meta">${P.genre} · ${P.theme} · ${P.plat} · ${SIZES[P.size].n}${P.seq?' · Secuela':''}</div><div class="row"><span>Fase: <b>${PH[ph].n}</b> · ${fo?fo[1]:''}${P.crunch&&ph===1?' · horas extra':''}</span><span>Sem ${P.wk}/${P.len}</span></div><div class="bar"><i style="width:${P.wk/P.len*100}%"></i></div><div class="pts">${KEYS.map(k=>`<div><b class="k-${k}">${P.pts[k]}</b><small>${LAB[k].slice(0,5)}.</small></div>`).join('')}<div><b class="k-bug">${Math.round(P.bugs)}</b><small>Bugs</small></div></div><div class="acts"><button class="btn y" data-open="mk" ${S.hype>=100?'disabled':''}>Marketing</button><button class="btn" disabled>Hype ${Math.round(S.hype)}%</button></div><p class="note">Energía del equipo: <b class="${en<35?'k-bug':en<65?'k-div':'k-son'}">${en}%</b></p>`}
 else if(S.con){const C=S.con;h+=`<div class="pname">${esc(C.n)}</div><div class="meta">Trabajo por encargo · paga ${$$(C.pay)} + ${C.rp} ideas</div><div class="row"><span>Avance</span><span>Sem ${C.wk}/${C.len}</span></div><div class="bar"><i style="width:${C.wk/C.len*100}%"></i></div>`}
 else h+=`<div class="pname">Equipo libre</div><p class="meta">Arranca un juego nuevo o agarra un trabajo por encargo para juntar dinero e ideas.</p><div class="acts"><button class="btn y" data-open="new">Nuevo juego</button><button class="btn" data-open="con">Trabajo por encargo</button></div>`;
 const sel=S.games.filter(g=>g.age<16).slice(-3).reverse();if(sel.length)h+=`<div class="sell"><b>En tiendas</b>${sel.map(g=>`<div><span>${esc(g.name)} <small class="note">#${chartPos(g)||'—'}</small></span><span>${fmt(g.units)} uds</span></div>`).join('')}</div>`;
 $('#stat').innerHTML=h;$('#tick').textContent=S.log}
function chartPos(g){const ch=chart();const i=ch.findIndex(x=>x.id===g.id);return i<0?0:i+1}
function chart(){return [...S.games,...S.rgames].filter(g=>g.age>0&&g.age<=16&&g.lw>0).sort((a,b)=>b.lw-a.lw).slice(0,10)}
const adCost=()=>S.proj?Math.round(5000*SIZES[S.proj.size].m*(1+.15*(year()-1))/500)*500:0;

/* ---------- hojas ---------- */
function openModal(html,lock){if(modal&&sheetKind==='modal'&&!lock){Q.push(html);return}modal=true;sheetKind='modal';$('#sheet').innerHTML=html;$('#sheet').scrollTop=0;$('#ov').classList.add('on');$('#ov').dataset.lock=lock?'1':'';
 document.querySelectorAll('.crit div').forEach((d,i)=>setTimeout(()=>d.classList.add('on'),350+i*450))}
function close(force){if($('#ov').dataset.lock&&!force)return;$('#ov').dataset.lock='';if((sheetKind==='modal'||sheetKind==='share')&&Q.length){modal=false;return openModal(Q.shift())}$('#ov').classList.remove('on');modal=false;sheetKind=null;if(screen==='game'){render();save()}}
const head=t=>`<div class="sh"><h2>${t}</h2><button class="x" data-close aria-label="Cerrar">X</button></div>`;
function openSheet(k){sheetKind=k;modal=true;$('#ov').dataset.lock='';$('#ov').classList.add('on');$('#sheet').scrollTop=0;drawSheet()}
function drawSheet(){const k=sheetKind,sc=$('#sheet').scrollTop;const F={new:sheetNew,team:sheetTeam,res:sheetRes,cat:sheetCat,off:sheetOff,con:sheetCon,menu:sheetMenu,mkt:sheetMkt,wiz:sheetWiz,load:sheetLoad,opts:sheetOpts,cred:sheetCred,person:sheetPerson,ach:sheetAch,mk:sheetMk,share:sheetShare}[k];if(!F)return;$('#sheet').innerHTML=F();$('#sheet').scrollTop=sc}
function randName(t){return gameName(t||pick(S.thm))}
function sheetNew(){if(S.proj||S.con)return head('Nuevo juego')+`<p>Tu equipo está ocupado. Termina lo que tienen en curso primero.</p>`;
 const frs=franchises();
 if(!form)form={name:randName(S.thm[0]),genre:S.gen[0],theme:S.thm[0],plat:plats()[0].n,size:0,seq:null};
 const prev=form.seq?S.games.find(x=>x.id===form.seq):null;if(prev){form.genre=prev.genre;form.theme=prev.theme}
 if(!genList().includes(form.genre))form.genre=S.gen[0];if(!thmList().includes(form.theme))form.theme=S.thm[0];
 const pl=plats().find(p=>p.n===form.plat)||plats()[0];form.plat=pl.n;const sz=SIZES[form.size],cost=sz.cost+pl.lic,g=genre(form.genre);
 const keys=KEYS.map((k,i)=>[k,g[2][i]]).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>LAB[x[0]]);const dk=S.disc[form.genre+'|'+form.theme];
 const tr=S.trend;
 return head('Nuevo juego')+(frs.length?`<h3>Tipo</h3><div class="chips"><button class="chip${!form.seq?' on':''}" data-seq="">Original</button>${frs.map(f=>`<button class="chip${form.seq===f.id?' on':''}" data-seq="${f.id}">Secuela de ${esc(f.name)} <small>${f.total}/40</small></button>`).join('')}</div>${prev?`<p class="note">Secuela de un juego con ${prev.total}/40: ${prev.total>=28?'los fans la esperan con ansias.':prev.total>=20?'tiene una base de fans moderada.':'la franquicia no tiene buena fama.'} Arranca con hype extra.</p>`:''}`:'')+
 `<h3>Nombre</h3><div class="flex"><input type="text" id="gName" maxlength="40" value="${esc(form.name)}" aria-label="Nombre del juego"><button class="mini" data-act="rname">Al azar</button></div>
 <h3>Género</h3><div class="chips">${genList().map(n=>`<button class="chip${n===form.genre?' on':''}" data-f="genre" data-v="${esc(n)}" ${prev&&n!==form.genre?'disabled':''}>${n}${tr&&tr.up===n?' <small>moda</small>':''}</button>`).join('')}</div><p class="note">En ${form.genre} pesa más: ${keys.join(' y ')}.${tr?` Tendencia: ${tr.up} arriba, ${tr.down} abajo.`:''}</p>
 <h3>Tema</h3><div class="chips">${thmList().map(n=>`<button class="chip${n===form.theme?' on':''}" data-f="theme" data-v="${esc(n)}" ${prev&&n!==form.theme?'disabled':''}>${n}</button>`).join('')}</div><p class="note">${dk!=null?`Ya probaste esta combinación: <span class="lv lv${dk}">${CLV[dk]}</span>.`:'Combinación nueva: no sabes cómo va a caer.'}</p>
 <h3>Plataforma</h3><div class="chips">${plats().map(p=>`<button class="chip${p.n===form.plat?' on':''}" data-f="plat" data-v="${esc(p.n)}">${esc(p.n)} <small>${p.own?'tuya':p.lic?$$(p.lic):'gratis'}</small></button>`).join('')}</div><p class="note">Mercado de ${pl.n}: ${'|'.repeat(Math.max(1,Math.round(market(pl)*3)))} · le va bien a ${pl.fav.join(', ')}.</p>
 <h3>Tamaño</h3><div class="chips">${SIZES.map((s,i)=>{const ok=S.staff.length>=s.min&&S.office>=s.off;return `<button class="chip${i===form.size?' on':''}" data-f="size" data-v="${i}" ${ok?'':'disabled'}>${s.n} <small>${s.len} sem</small></button>`}).join('')}</div><p class="note">Mediano pide 3 personas; Grande, 5 y oficina; AAA, 8 y estudio.</p>
 <div class="sum"><div class="row"><span>Desarrollo + licencia</span><b>${$$(cost)}</b></div><div class="row"><span>Tienes</span><b>${$$(S.money)}</b></div></div>
 <button class="btn y" style="width:100%" data-act="start" ${S.money<cost?'disabled':''}>Empezar desarrollo</button>`}
function stBox(p){return `<div class="sts">${['prog','dis','art','aud','vel'].map(k=>`<div><b>${p[k]}</b>${SK[k]}</div>`).join('')}</div>`}
const trainCost=p=>Math.round((1000+1500*p.lvl)*(country().b.train||1));
function personCard(p){const tc=trainCost(p),en=Math.round(p.en);return `<div class="card${p.founder?' me':''}${p.kel?' kel':''}"><div class="topr"><img class="av" alt="" src="${SPR.url(p.look)}"><div class="who2"><b>${esc(p.n)}${p.founder?' (tú)':''}</b><span class="note">${rankOf(p)} · ${p.founder?'Fundador(a)':'Fuerte en '+SKL[p.sp]} · ${p.sal?$$(p.sal)+'/mes':'sin sueldo'}</span></div></div>${stBox(p)}
 <div class="row" style="margin-top:8px"><span class="note">Energía ${p.vac?'· de vacaciones '+p.vac+' sem':''}</span><b class="${en<35?'k-bug':en<65?'k-div':'k-son'}">${en}%</b></div><div class="bar thin"><i style="width:${en}%;background:${en<35?'var(--cor)':en<65?'var(--div)':'var(--son)'}"></i></div>
 <div class="row"><span class="note">Experiencia</span><span class="note">${p.xp||0}/100</span></div><div class="bar thin"><i style="width:${p.xp||0}%"></i></div>
 <p class="note">Capacitar (${$$(tc)}):</p><div class="chips">${['prog','dis','art','aud'].map(k=>`<button class="mini" data-train="${p.id}" data-k="${k}" ${S.money<tc?'disabled':''}>+${SK[k]}</button>`).join('')}<button class="mini" data-vac="${p.id}" ${p.vac||p.en>90?'disabled':''}>Vacaciones (2 sem)</button>${p.founder?'':`<button class="mini d" data-fire="${p.id}">${p.fireArm?'¿Seguro?':'Despedir'}</button>`}</div></div>`}
function sheetTeam(){const cap=OFFICES[S.office].cap;
 return head(`Equipo ${S.staff.length}/${cap}`)+`<p class="note">Tip: también puedes tocar a cualquiera en la oficina para ver su ficha.</p>`+S.staff.map(personCard).join('')
 +`<h3>Candidatos este mes</h3>`+(S.staff.length>=cap?`<p class="note">No caben más escritorios. Múdate a algo más grande en Estudio.</p>`:'')+S.cands.map(p=>`<div class="card${p.kel?' kel':''}"><div class="topr"><img class="av" alt="" src="${SPR.url(p.look)}"><div class="who2"><b>${esc(p.n)}${p.kel?' <span class="tr">Leyenda</span>':''}</b><span class="note">${p.kel?'Easter egg · desbloquea un género y un tema exclusivos':'Fuerte en '+SKL[p.sp]} · ${$$(p.sal)}/mes</span></div></div>${stBox(p)}<div class="acts"><button class="btn y" data-hire="${p.id}" ${S.staff.length>=cap||S.money<p.sal*2?'disabled':''}>Contratar · ${$$(p.sal*2)}</button></div></div>`).join('')}
function sheetPerson(){const p=S.staff.find(x=>x.id===personId);if(!p)return head('Equipo')+'<p>Esa persona ya no trabaja aquí.</p>';return head(esc(p.founder?'Tú':p.n))+`<img class="avbig" alt="" src="${SPR.url(p.look)}">`+personCard(p)}
function sheetRes(){const lk=(arr,own,f)=>arr.filter(x=>!own.includes(x[0])&&!EXCL.includes(x[0])).map(x=>`<button class="chip" data-unl="${f}" data-v="${esc(x[0])}" ${S.rp<x[1]?'disabled':''}>${x[0]} <small>${x[1]} ideas</small></button>`).join('')||'<span class="note">Todo desbloqueado.</span>';
 const E=ENGINE[S.engine||0];return head(`Investigar · ${Math.floor(S.rp)} ideas`)+`<p class="note">Las ideas salen al desarrollar juegos y de los trabajos por encargo.</p><h3>Motor propio</h3>${E?`<div class="card"><div class="row"><b>${E.n}</b><span>${E.rp} ideas + ${$$(E.c)}</span></div><div class="note">${E.d}. ${year()<E.yr?'Disponible desde el año '+E.yr+'.':''}</div><button class="mini" data-eng="1" ${S.rp<E.rp||S.money<E.c||year()<E.yr?'disabled':''}>Desarrollar</button></div>`:`<p class="note">Tu motor está al máximo: +24% a todo.</p>`}<h3>Géneros</h3><div class="chips">${lk(GENRES,S.gen,'gen')}</div><h3>Temas</h3><div class="chips">${lk(THEMES,S.thm,'thm')}</div><h3>Mejoras</h3>`+UPS.map(u=>{const has=S.up[u.id],lock=u.yr&&year()<u.yr;return `<div class="card"><div class="row"><b>${u.n}</b><span>${has?'Listo':u.c+' ideas'}</span></div><div class="note">${u.d}</div>${has?'':`<button class="mini" data-upg="${u.id}" ${S.rp<u.c||lock?'disabled':''}>${lock?'Disponible en el año '+u.yr:'Investigar'}</button>`}</div>`}).join('')}
function coverHTML(g,cls){const i=COVERS[g.theme]??0,col=GENRE_COL[g.genre]||'#2f9be0';return `<div class="cover ${cls||''}" style="--gc:${col}"><img src="img/covers/c${i}.webp" alt=""><span class="ct">${esc(g.name)}</span><span class="cg">${esc(g.genre)}</span><span class="cp">${esc(g.plat)}</span>${g.total>=34||g.goty?'<span class="cs">★</span>':''}</div>`}
function bars(h){if(!h||!h.length)return '';const m=Math.max(...h,1),n=Math.max(h.length,16);return `<svg class="spark" viewBox="0 0 ${n*6} 30" preserveAspectRatio="none" aria-label="Ventas por semana">${h.map((v,i)=>`<rect x="${i*6}" y="${(30-v/m*28).toFixed(1)}" width="4" height="${(v/m*28+1).toFixed(1)}"/>`).join('')}</svg>`}
const trophySVG='<svg viewBox="0 0 12 14" class="tro" aria-hidden="true"><path fill="#b8860b" d="M2 1h8v1h2v3h-1v1h-1v1H9v1H8v2h2v2H2v-2h2V8H3V7H2V6H1V5H0V2h2z"/><path fill="#ffd23f" d="M3 2h6v4H8v1H4V6H3z"/><path fill="#fff6" d="M4 2h1v3H4z"/></svg>';
function sheetCat(){const gs=S.games.slice().reverse();const d=Object.entries(S.disc);const frs=franchises().filter(f=>f.num>1);const hof=S.games.filter(g=>g.total>=34||g.goty);
 return head(`Catálogo · ${S.games.length} juegos`)
 +(hof.length?`<h3>Salón de la fama</h3><div class="hof">${hof.map(g=>`<div>${coverHTML(g)}<small>${g.total}/40 · Año ${g.y}</small></div>`).join('')}</div>`:'')
 +`<h3>Tus juegos</h3>`+(gs.length?gs.map(g=>`<div class="gl gcard">${coverHTML(g,'sm')}<div><div class="row"><b>${esc(g.name)}${g.goty?'<span class="tr">GOTY</span>':g.awards?`<span class="tr">${g.awards} premio${g.awards>1?'s':''}</span>`:''}</b><b>${g.total}/40</b></div><div class="note">${g.genre} · ${g.theme} · ${g.plat} · Año ${g.y} · ${g.sc.join(' / ')}</div>${bars(g.hist)}<div class="row"><span>${fmt(g.units)} uds${g.age<16?' (vendiendo)':''}</span><span>${$$(g.rev-g.cost)} de ganancia</span></div>${sideBtns(g)}</div></div>`).join(''):'<p>Aún no lanzas nada. Tu primer juego te espera.</p>')
 +(frs.length?`<h3>Franquicias</h3>${frs.map(f=>`<p class="note">${esc(f.name)} · ${f.num} entregas</p>`).join('')}`:'')
 +`<h3>Vitrina de trofeos · ${S.trophies.length}</h3>`+(S.trophies.length?`<div class="vit">${S.trophies.slice().reverse().map(t=>`<div>${trophySVG}<b>${esc(t.cat)}</b><small>Año ${t.y}${t.game!=='—'?' · '+esc(t.game):''}</small></div>`).join('')}</div>`:'<p class="note">Los premios se entregan al final de cada año.</p>')
 +`<div class="acts"><button class="btn" data-open="ach">Logros ${Object.keys(S.ach).length}/${ACH.length}</button></div>`
 +`<h3>Libreta de combinaciones</h3>`+(d.length?`<div class="chips">${d.map(([k,v])=>`<span class="chip">${esc(k.replace('|',' + '))} · <span class="lv lv${v}">${CLV[v]}</span></span>`).join('')}</div>`:'<p class="note">Aquí se anotan las combinaciones género + tema que ya probaste.</p>')}
function sideBtns(g){const b=[];const busy=!!(S.proj||S.con);[['patch','Parche'],['dlc','Expansión'],['rem','Remaster']].forEach(([k,n])=>{if(sideOK(g,k)){const c=sideCost(g,k);b.push(`<button class="mini" data-side="${k}" data-g="${g.id}" ${busy||S.money<c?'disabled':''}>${n} · ${$$(c)}</button>`)}});
 const ex=(S.extras||[]).filter(x=>x.gid===g.id);return `<div class="chips" style="margin-top:6px">${b.join('')}<button class="mini" data-share="${g.id}">Compartir</button></div>${ex.map(x=>`<p class="note">${esc(x.name)}: ${fmt(x.units)} uds · ${$$(x.rev)}</p>`).join('')}${busy&&b.length?'<p class="note">Tu equipo está ocupado; termina lo actual para empezar.</p>':''}`}
function sheetMk(){const P=S.proj;if(!P)return head('Marketing')+'<p>No hay juego en desarrollo.</p>';P.mk=P.mk||{};const base=adCost(),ph=phaseOf(P);
 return head(`Marketing · Hype ${Math.round(S.hype)}%`)+`<p class="note">${esc(P.name)} · El hype multiplica las ventas del lanzamiento.</p>`+MKT.map(m=>{const c=Math.round(base*m.k*(S.up.mkt&&m.id==='ads'?1:1)/500)*500,used=!m.rep&&P.mk[m.id],lockPh=m.ph&&ph<m.ph,lockLate=m.late&&P.len-P.wk>4;
  return `<div class="card"><div class="row"><b>${m.n}</b><span>${$$(c)}</span></div><div class="note">${m.d}</div><button class="mini" data-mk="${m.id}" ${used||lockPh||lockLate||S.money<c||S.hype>=100?'disabled':''}>${used?'Ya lo hiciste':lockPh?'Desde Producción':lockLate?'Disponible en el último mes':'Lanzar'}</button></div>`}).join('')}
let shareImg=null,shareName='';
function sheetShare(){return head('Compartir')+(shareImg?`<img src="${shareImg}" alt="Tarjeta para compartir" style="width:100%;border-radius:12px;border:2px solid var(--line)"><div class="acts"><button class="btn y" data-act="doshare">Compartir</button><button class="btn" data-act="dodl">Descargar</button></div><p class="note">Formato vertical, listo para historias.</p>`:'<p class="note">Preparando la imagen…</p>')}
function loadImg(src){return new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src})}
async function makeCard(g){const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 try{await document.fonts.load('700 60px Silkscreen');await document.fonts.load('600 40px "Pixelify Sans"')}catch(e){}
 const key=IMG.key,logo=IMG.logo,cov=await loadImg('img/covers/c'+(COVERS[g.theme]??0)+'.webp'),col=GENRE_COL[g.genre]||'#2f9be0';
 x.fillStyle='#0d1130';x.fillRect(0,0,W,H);if(key&&key.naturalWidth){x.globalAlpha=.35;x.drawImage(key,0,0,W,H);x.globalAlpha=1}
 const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0d1130ee');gr.addColorStop(.5,'#0d113066');gr.addColorStop(1,'#0d1130f5');x.fillStyle=gr;x.fillRect(0,0,W,H);
 if(logo&&logo.naturalWidth){const lw=620,lh=lw*logo.naturalHeight/logo.naturalWidth;x.drawImage(logo,(W-lw)/2,70,lw,lh)}
 x.textAlign='center';x.fillStyle='#2fd4c4';x.font='700 44px Silkscreen';x.fillText(g.goty?'JUEGO DEL AÑO':'NUEVO LANZAMIENTO',W/2,560);
 const cw=600,ch=800,cx=(W-cw)/2,cy=610;x.fillStyle=col;x.fillRect(cx-14,cy-14,cw+28,ch+28);if(cov)x.drawImage(cov,cx,cy,cw,ch);
 x.fillStyle='#000a';x.fillRect(cx,cy,cw,150);x.fillStyle='#fff';x.font='700 54px Silkscreen';wrap(x,g.name.toUpperCase(),W/2,cy+70,cw-40,58);
 x.fillStyle='#ffd23f';x.font='700 150px Silkscreen';x.fillText(g.total+'/40',W/2,1600);
 x.font='600 40px "Pixelify Sans"';x.fillStyle='#f3f0ff';x.fillText(g.sc.map((v,i)=>CRITICS[i]+' '+v).slice(0,2).join('  ·  '),W/2,1670);x.fillText(g.sc.map((v,i)=>CRITICS[i]+' '+v).slice(2).join('  ·  '),W/2,1720);
 x.fillStyle='#a9a6d6';x.font='600 38px "Pixelify Sans"';x.fillText(`${g.genre} · ${g.theme} · ${g.plat}`,W/2,1790);x.fillText(`${S.name} · Insert Coin by G13 Interactive`,W/2,1850);
 return c.toDataURL('image/png')}
function wrap(x,t,cx,y,maxW,lh){const w=t.split(' ');let line='',lines=[];w.forEach(p=>{const tt=line?line+' '+p:p;if(x.measureText(tt).width>maxW&&line){lines.push(line);line=p}else line=tt});lines.push(line);lines.slice(0,2).forEach((l,i)=>x.fillText(l,cx,y+i*lh))}
function sheetAch(){return head(`Logros ${Object.keys(S.ach).length}/${ACH.length}`)+ACH.map(a=>`<div class="card ${S.ach[a.id]?'me':''}" style="${S.ach[a.id]?'':'opacity:.55'}"><div class="row"><b>${S.ach[a.id]?trophySVG:''}${a.n}</b><span class="note">${S.ach[a.id]?'Año '+S.ach[a.id]:'Bloqueado'}</span></div><div class="note">${a.d}</div></div>`).join('')}
function sheetMkt(){const ch=chart();const rk=rankStudios();const tr=S.trend;
 return head('Mercado')+(tr?`<div class="card"><div class="row"><span>De moda</span><b class="k-son">${tr.up}</b></div><div class="row"><span>A la baja</span><b class="k-bug">${tr.down}</b></div></div>`:'')
 +`<h3>Top ventas de la semana</h3>`+(ch.length?`<table class="chart"><tbody>${ch.map((g,i)=>`<tr class="${g.me?'me':''}"><td>${i+1}</td><td>${esc(g.name)}<small>${esc(g.me?S.name:g.studio)} · ${g.genre} · ${g.total}/40</small></td><td>${fmt(g.lw)}</td></tr>`).join('')}</tbody></table>`:'<p class="note">Todavía no hay juegos vendiendo.</p>')
 +`<h3>Ranking de estudios (fans)</h3><table class="chart"><tbody>${rk.map((s,i)=>`<tr class="${s.me?'me':''}"><td>${i+1}</td><td>${esc(s.n)}<small>${country(s.c).n} · ${s.games} juegos${s.owned?' · tu filial':''}</small></td><td>${fmt(s.fans)}</td></tr>`).join('')}</tbody></table>`
 +(year()>=10?`<h3>Comprar estudios</h3><p class="note">Un estudio comprado sigue sacando juegos y te deja 30% de sus ventas.</p>${S.rivals.map((r,i)=>r.owned?'':`<div class="card"><div class="row"><b>${esc(r.n)}</b><span>${$$(rivalPrice(r))}</span></div><button class="mini" data-buy="${i}" ${S.money<rivalPrice(r)?'disabled':''}>Comprar</button></div>`).join('')}`:'')
 +`<h3>Noticias</h3><ul class="news">${S.news.slice(0,20).map(n=>`<li><small>${dateOf(n.w)} · </small>${esc(n.t)}</li>`).join('')}</ul>`}
function sheetOff(){const o=OFFICES[S.office],nx=OFFICES[S.office+1];
 return head(esc(S.name))+`<h3>Nombre del estudio</h3><div class="flex"><input type="text" id="sName" maxlength="28" value="${esc(S.name)}" aria-label="Nombre del estudio"><button class="mini" data-act="sname">Guardar</button></div>
 <h3>Instalaciones</h3><div class="card"><div class="row"><b>${o.n}</b><span>${o.cap} escritorios</span></div><div class="note">Renta: ${o.rent?$$(o.rent)+'/mes':'nada, es el garage de tu casa'}</div>${nx?`<p>Siguiente: <b>${nx.n}</b>, ${nx.cap} escritorios, renta ${$$(nx.rent)}/mes.</p><button class="btn y" data-act="move" ${S.money<nx.cost?'disabled':''}>Mudarse · ${$$(nx.cost)}</button>`:'<p class="note">Ya tienes las mejores instalaciones de la industria.</p>'}</div>
 ${decorHTML()}${consoleHTML()}${esportsHTML()}${ipoHTML()}
 <h3>${country().n}</h3><p class="note">${country().d}</p>
 <h3>Números</h3><div class="card"><div class="row"><span>Juegos lanzados</span><b>${S.games.length}</b></div><div class="row"><span>Ventas totales</span><b>${$$(S.earned)}</b></div><div class="row"><span>Trofeos</span><b>${S.trophies.length}</b></div><div class="row"><span>Mejor calificación</span><b>${S.games.length?Math.max(...S.games.map(g=>g.total))+'/40':'—'}</b></div><div class="row"><span>Lugar en la industria</span><b>#${rankStudios().findIndex(x=>x.me)+1}</b></div></div>`}
function decorHTML(){return `<h3>Decoración</h3><p class="note">Se ve en tu oficina y te da pequeños bonus. Te la llevas cuando te mudas.</p>`+DECOR.map(d=>{const has=(S.decor||{})[d.id];return `<div class="card${has?' me':''}"><div class="row"><b>${d.n}</b><span>${has?'Tuya':$$(d.c)}</span></div><div class="note">${d.d}</div>${has?'':`<button class="mini" data-dec="${d.id}" ${S.money<d.c?'disabled':''}>Comprar</button>`}</div>`}).join('')}
function esportsHTML(){const ok=year()>=8,cands=S.games.filter(g=>ESPORT_G.includes(g.genre)&&g.total>=28&&!(S.leagues||[]).some(l=>l.gid===g.id)),cost=Math.round(2e6*(1+year()/10)/1e5)*1e5,act=(S.leagues||[]).filter(l=>l.until>=year());
 return `<h3>Esports</h3><div class="card"><p class="note">Crea una liga para un juego competitivo (Lucha, Deportes, Estrategia, Carreras o Acción con 28/40 o más). Cada año hay una gran final que da fans y dinero. Dura 3 años.</p>${act.map(l=>`<p class="note"><b>Liga de ${esc(l.name)}</b> · hasta el año ${l.until}</p>`).join('')}${act.length>=3?'<p class="note">Máximo 3 ligas activas a la vez.</p>':!ok?'<p class="note">Disponible desde el año 8.</p>':cands.length?cands.slice(-4).map(g=>`<button class="mini" data-esp="${g.id}" ${S.money<cost?'disabled':''}>Liga de ${esc(g.name)} · ${$$(cost)}</button>`).join(' '):'<p class="note">Aún no tienes un juego competitivo que califique.</p>'}</div>`}
function ipoHTML(){if(S.ipo){const I=S.ipo,v=I.price*I.shares;return `<h3>Bolsa</h3><div class="card me"><div class="row"><span>Precio de la acción</span><b>$${I.price.toFixed(2)}</b></div><div class="row"><span>Valor de mercado</span><b>${$$(v)}</b></div>${bars(I.hist)}<p class="note">El precio sube con buenos juegos y premios, y baja con fracasos o números rojos.</p></div>`}
 const ok=S.fans>=1e6&&S.earned>=5e7,val=Math.round(S.earned*1.2+S.fans*20);return `<h3>Bolsa</h3><div class="card"><p class="note">Sal a la bolsa para recibir una inyección de dinero. Requiere 1M de fans y $50M en ventas totales.</p>${ok?`<button class="btn y" data-act="ipo">Salir a la bolsa · recibes ${$$(val*.25)}</button>`:`<p class="note">Te falta: ${[S.fans<1e6?'1M de fans':'',S.earned<5e7?'$50M en ventas':''].filter(Boolean).join(', ')}.</p>`}</div>`}
function consoleHTML(){const C=S.console,live=C&&year()<=C.to;
 if(live)return `<h3>Tu consola</h3><div class="card me"><div class="row"><b>${esc(C.n)}</b><span>${C.tier}</span></div><div class="row"><span>Consolas vendidas</span><b>${fmt(C.units||0)}</b></div><div class="row"><span>Regalías de juegos rivales</span><b>${$$(C.roy||0)}</b></div><div class="row"><span>En el mercado hasta</span><b>Año ${C.to}</b></div><p class="note">Tus juegos en ${esc(C.n)} no pagan licencia y venden 20% más.</p></div>`;
 const ok=year()>=10&&S.office>=2&&S.rp>=200,T=CONSOLE_TIERS[ctier];
 return `<h3>Hardware</h3><div class="card"><b>Fabrica tu propia consola</b><p class="note">${C?`${esc(C.n)} ya salió del mercado. Es hora de la siguiente generación.`:'Tus juegos venden más en ella, no pagas licencias y cobras regalías cuando los rivales publican ahí.'} Requiere año 10, estudio grande y 200 ideas.</p>${ok?`<input type="text" id="cName" maxlength="20" placeholder="Nombre de la consola" value="${esc(S.name.split(' ')[0])} ${C?'Two':'One'}" aria-label="Nombre de la consola"><div class="chips" style="margin-top:8px">${CONSOLE_TIERS.map((t,i)=>`<button class="chip${ctier===i?' on':''}" data-ctier="${i}">${t.n} <small>${$$(t.c)}</small></button>`).join('')}</div><p class="note">${T.d}</p><button class="btn y" data-act="mkcon" ${S.money<T.c?'disabled':''}>Lanzar consola · ${$$(T.c)} + 200 ideas</button>`:`<p class="note">Te falta: ${[year()<10?'llegar al año 10':'',S.office<2?'mudarte al estudio':'',S.rp<200?'200 ideas':''].filter(Boolean).join(', ')}.</p>`}</div>`}
function sheetCon(){if(S.proj||S.con)return head('Trabajo por encargo')+'<p>Tu equipo está ocupado.</p>';
 if(!offers){const pw=S.staff.reduce((a,s)=>a+(s.prog+s.dis+s.art+s.aud)/40,0)*(1+.1*(year()-1));offers=[3,5,8].map(len=>({n:pick(CN),len,pay:Math.round(pw*len*480/500)*500+1000,rp:Math.round(len*.8+S.staff.length)}))}
 return head('Trabajo por encargo')+`<p class="note">Dinero seguro mientras no estás desarrollando. No suma fans.</p>`+offers.map((o,i)=>`<div class="card"><b>${o.n}</b><div class="note">${o.len} semanas · ${$$(o.pay)} · +${o.rp} ideas</div><button class="btn y" data-con="${i}">Aceptar</button></div>`).join('')}
function saveCode(){return btoa(unescape(encodeURIComponent(JSON.stringify(S))))}
function sheetMenu(){return head('Pausa')+`<div class="card"><b>${esc(S.name)}</b><div class="note">Ranura ${S.slot} · Año ${year()} · ${$$(S.money)} · ${S.games.length} juegos</div><div class="acts"><button class="btn y" data-act="save">Guardar partida</button></div><p class="note">${savedAt?'Guardado a las '+savedAt+'.':'También se guarda sola cada mes del juego.'}</p></div>
 <div class="card"><b>Sonido</b><div class="acts"><button class="btn${CFG.music?' y':''}" data-act="tmus">Música: ${CFG.music?'sí':'no'}</button><button class="btn${CFG.sfx?' y':''}" data-act="tsfx">Efectos: ${CFG.sfx?'sí':'no'}</button></div></div>
 <div class="card"><b>Respaldo y pasar la partida</b><div class="note">Copia el código y guárdalo en tus notas, o pégalo en "Cargar partida" de otro celular. ${S.lastBackup?'Último respaldo: '+new Date(S.lastBackup).toLocaleDateString('es-MX')+'.':'Todavía no has respaldado esta partida.'}</div><div class="acts"><button class="btn" data-act="copy">Copiar código</button></div><textarea id="ioCode" rows="3" style="margin-top:8px;font:13px monospace" aria-label="Código de partida" readonly></textarea>${ioMsg?`<p class="note">${esc(ioMsg)}</p>`:''}</div>
 <div class="acts"><button class="btn" data-open="ach">Logros ${Object.keys(S.ach).length}/${ACH.length}</button><button class="btn" data-act="tipon">Ver consejos otra vez</button></div><div class="acts"><button class="btn r" data-act="toTitle">Guardar y salir al título</button></div>`}
function sheetOpts(){return head('Opciones')+`<div class="acts"><button class="btn${CFG.music?' y':''}" data-act="tmus">Música: ${CFG.music?'sí':'no'}</button><button class="btn${CFG.sfx?' y':''}" data-act="tsfx">Efectos: ${CFG.sfx?'sí':'no'}</button></div><h3>Instalar como app</h3><p class="note">En tu celular ábrelo en el navegador y elige "Agregar a pantalla de inicio". Así funciona sin internet, se abre en pantalla completa y tus partidas quedan más protegidas: en iPhone, Safari puede borrar los datos de las páginas que no abres en varios días si no está agregada.</p>`}
function sheetCred(){return head('Créditos')+`<p class="ctr"><img src="img/g13.webp" alt="G13 Interactive" style="width:160px"></p><p class="ctr"><b>Insert Coin: Game Studio Tycoon</b><br>Un juego de G13 Interactive.</p><p class="note ctr">Dirección: Gael Santamaría · Arte y música generados con Artlist · Código con Claude</p>`}
function sheetLoad(){const sl=slots();return head('Cargar partida')+sl.map(({n,s})=>`<div class="card"><div class="slot">${s&&s.v===2?`<img class="av" alt="" src="${SPR.url(s.staff[0].look,false)}">`:''}<div class="info"><b>Ranura ${n}</b><div class="note">${s&&s.v===2?`${esc(s.name)} · ${country(s.country).n} · Año ${Math.floor(s.w/48)+1} · ${$$(s.money)} · ${s.games.length} juegos${s.over?' · en bancarrota':''}`:'Vacía'}</div></div></div>${s&&s.v===2?`<div class="acts"><button class="btn y" data-load="${n}">Cargar</button><button class="mini d" data-del="${n}">${wizDel===n?'¿Borrar? Toca otra vez':'Borrar'}</button></div>`:''}</div>`).join('')
 +`<h3>Cargar desde código</h3><textarea id="ioCode" rows="3" style="font:13px monospace" placeholder="Pega aquí un código de partida" aria-label="Código de partida"></textarea><div class="acts"><button class="btn" data-act="import">Cargar código</button></div>${ioMsg?`<p class="note">${esc(ioMsg)}</p>`:''}`}
let wizDel=0;
/* ---------- asistente de nueva partida ---------- */
function newWiz(){const free=slots().find(x=>!x.s||x.s.v!==2);wiz={step:0,studio:'',country:'MX',founder:'',look:{skin:LOOK.skin[2],hair:LOOK.hair[0],shirt:LOOK.shirt[0],hs:0,acc:0,cap:'#e0483e'},spec:'dis',diff:1,slot:free?free.n:1,arm:false}}
function sheetWiz(){const W=wiz,st=`<div class="steps">${[0,1,2,3].map(i=>`<i class="${i<=W.step?'on':''}"></i>`).join('')}</div>`;let h='';
 if(W.step===0){const c=country(W.country);h=`<h3>Nombre del estudio</h3><input type="text" id="wStudio" maxlength="28" value="${esc(W.studio)}" placeholder="Ej. Pixel Garage" aria-label="Nombre del estudio"><h3>País del estudio</h3><div class="chips">${COUNTRIES.map(x=>`<button class="chip${x.id===W.country?' on':''}" data-w="country" data-v="${x.id}">${x.n}</button>`).join('')}</div><div class="card" style="margin-top:10px"><b>${c.n}</b><p class="note">${c.d}</p></div>`}
 if(W.step===1){const L=W.look;const sw=(k,arr)=>`<div class="chips">${arr.map(v=>`<button class="sw${L[k]===v?' on':''}" style="background:${v}" data-l="${k}" data-v="${v}" aria-label="${v}"></button>`).join('')}</div>`;
  h=`<img class="avbig" alt="Tu avatar" src="${SPR.url(L,true)}"><h3>Tu nombre</h3><input type="text" id="wFounder" maxlength="22" value="${esc(W.founder)}" placeholder="Ej. Gael" aria-label="Tu nombre"><h3>Piel</h3>${sw('skin',LOOK.skin)}<h3>Peinado</h3><div class="chips">${LOOK.hairStyle.map((n,i)=>`<button class="chip${L.hs===i?' on':''}" data-l="hs" data-v="${i}">${n}</button>`).join('')}</div><h3>Color de cabello</h3>${sw('hair',LOOK.hair)}<h3>Ropa</h3>${sw('shirt',LOOK.shirt)}<h3>Accesorio</h3><div class="chips">${LOOK.acc.map((n,i)=>`<button class="chip${L.acc===i?' on':''}" data-l="acc" data-v="${i}">${n}</button>`).join('')}</div>${L.acc===2?`<h3>Color de gorra</h3>${sw('cap',LOOK.shirt)}`:''}<div class="acts"><button class="btn" data-act="wrand">Al azar</button></div>`}
 if(W.step===2){h=`<h3>Tu especialidad</h3><div class="chips">${Object.entries(SPEC).map(([k,v])=>`<button class="chip${W.spec===k?' on':''}" data-w="spec" data-v="${k}">${v.n}</button>`).join('')}</div>${stBox({...SPEC[W.spec].st,vel:50})}<h3>Dificultad</h3>${DIFF.map((d,i)=>`<button class="card" style="display:block;width:100%;text-align:left;${W.diff===i?'border-color:var(--acc)':''}" data-w="diff" data-v="${i}"><b>${d.n}</b> · ${$$(Math.round(d.m*country(W.country).m))} iniciales<div class="note">${d.d}</div></button>`).join('')}`}
 if(W.step===3){h=`<h3>¿En qué ranura guardas?</h3>${slots().map(({n,s})=>`<button class="card" style="display:block;width:100%;text-align:left;${W.slot===n?'border-color:var(--acc)':''}" data-w="slot" data-v="${n}"><b>Ranura ${n}</b><div class="note">${s&&s.v===2?`Ocupada: ${esc(s.name)} · Año ${Math.floor(s.w/48)+1}. Se va a borrar.`:'Vacía'}</div></button>`).join('')}<div class="sum"><div class="row"><span>Estudio</span><b>${esc(W.studio||'Mi Estudio')}</b></div><div class="row"><span>País</span><b>${country(W.country).n}</b></div><div class="row"><span>Fundador</span><b>${esc(W.founder||'Fundador')}</b></div><div class="row"><span>Dificultad</span><b>${DIFF[W.diff].n}</b></div></div>`}
 const titles=['Tu estudio','Tu avatar','Tu perfil','Guardar'];
 return head(`Nueva partida · ${titles[W.step]}`)+st+h+`<div class="acts">${W.step?'<button class="btn" data-act="wback">Atrás</button>':''}${W.step<3?'<button class="btn y" data-act="wnext">Siguiente</button>':'<button class="btn y" data-act="wgo">¡Abrir el garage!</button>'}</div>`}
function wizRead(){const a=$('#wStudio');if(a)wiz.studio=a.value.trim().slice(0,28);const b=$('#wFounder');if(b)wiz.founder=b.value.trim().slice(0,22)}

/* ---------- pantallas ---------- */
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));screen=id}
function titleMenu(){const last=store.get('ic-last'),ls=last?store.get(slotKey(last)):null,ok=ls&&ls.v===2&&!ls.over;
 $('#tmenu').innerHTML=`${ok?`<button class="y" data-act="cont">Continuar<small>${esc(ls.name)} · Año ${Math.floor(ls.w/48)+1}</small></button>`:''}<button class="${ok?'':'y'}" data-act="newgame">Nueva partida</button><button data-open="load">Cargar partida</button><button data-open="opts">Opciones</button><button data-open="cred">Créditos</button>`}
function goTitle(){show('title');titleMenu();music(started?'title':null)}
let started=false;
function enterGame(){close(true);show('game');deskKey='';music('game');render();drawScene();if(S.over)return gameOver();if(S.games.length&&(!S.lastBackup||Date.now()-S.lastBackup>7*864e5))setTimeout(()=>toast('Respalda tu partida: Menú > Copiar código'),1500)}
let deskKey='';

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{audio();const t=e.target.closest('button');if(!t||t.disabled)return;const d=t.dataset;if(!('spd' in d))sfx('click');
 if('close' in d)return close();
 if(d.spd!=null){S.speed=+d.spd;render();save();return}
 if(d.open){if(d.open==='con')offers=null;if(d.open==='new')form=null;if(d.open==='menu'||d.open==='load')ioMsg='';wizDel=0;openSheet(d.open);if(d.open==='menu'){const ta=$('#ioCode');if(ta)ta.value=''}return}
 if(d.seq!=null){form.seq=d.seq||null;const p=form.seq&&S.games.find(x=>x.id===form.seq);if(p){const base=(p.fr?S.games.find(x=>x.id===p.fr):p).name;form.name=base+' '+((p.num||1)+1);S.hype=Math.max(S.hype,0)}else form.name=randName();return drawSheet()}
 if(d.f){const n=$('#gName');if(n)form.name=n.value;const prevT=form.theme;form[d.f]=d.f==='size'?+d.v:d.v;if(d.f==='theme'&&n&&n.value.includes(prevT)&&!form.seq)form.name=n.value.replace(prevT,d.v);return drawSheet()}
 if(d.w){wizRead();wiz[d.w]=d.w==='diff'||d.w==='slot'?+d.v:d.v;return drawSheet()}
 if(d.l){wizRead();wiz.look[d.l]=d.l==='hs'||d.l==='acc'?+d.v:d.v;return drawSheet()}
 if(d.train){const p=S.staff.find(x=>x.id===d.train),c=trainCost(p);if(S.money<c)return;S.money-=c;p[d.k]=Math.min(99,p[d.k]+RI(4,8));p.lvl++;if(p.sal)p.sal=Math.round(p.sal*1.05/100)*100;log(`${p.founder?'Tomaste':p.n+' tomó'} un curso de ${SKL[d.k]}.`);render();return drawSheet()}
 if(d.fire){const p=S.staff.find(x=>x.id===d.fire);if(!p.fireArm){p.fireArm=true;return drawSheet()}S.staff=S.staff.filter(x=>x!==p);log(`${p.n} dejó el estudio.`);render();drawScene();return drawSheet()}
 if(d.hire){const p=S.cands.find(x=>x.id===d.hire);S.money-=p.sal*2;S.staff.push(p);S.cands=S.cands.filter(x=>x!==p);log(`${p.n} se une al equipo.`);sfx(p.kel?'award':'hire');if(p.kel){news(`¡Kéltis se une a ${S.name}!`);checkAch()}render();drawScene();return drawSheet()}
 if(d.unl){const arr=d.unl==='gen'?GENRES:THEMES,x=arr.find(a=>a[0]===d.v);if(S.rp<x[1])return;S.rp-=x[1];S[d.unl].push(x[0]);log(`Desbloqueaste ${x[0]}.`);render();return drawSheet()}
 if(d.upg){const u=UPS.find(x=>x.id===d.upg);if(S.rp<u.c)return;S.rp-=u.c;S.up[u.id]=1;log(`Investigación lista: ${u.n}.`);render();return drawSheet()}
 if(d.con!=null){const o=offers[+d.con];S.con={...o,wk:0};offers=null;log(`Aceptaste: ${o.n}.`);close();return}
 if(d.expo){const x=S.expo,c=d.expo==='1'?x.c1:x.c2,f=Math.round(d.expo==='1'?x.base:x.base*3.2);S.money-=c;S.fans+=f;if(d.expo==='2')S.hype=Math.min(100,S.hype+20);log(`En la GameExpo ganaste ${fmt(f)} fans.`);sfx('coin');return close()}
 if(d.foc){S.proj.focus[S.proj.phSet]=d.foc;$('#sheet').innerHTML=phaseHtml(S.proj.phSet);return}
 if(d.lead!=null){S.proj.lead[S.proj.phSet]=d.lead;$('#sheet').innerHTML=phaseHtml(S.proj.phSet);return}
 if(d.ev){applyEv(d.ev==='1');return close(true)}
 if(d.poach){const x=S.poach,p=S.staff.find(q=>q.id===x.id);if(p){if(d.poach==='1'){p.sal+=x.raise;log(`${p.n} se queda con un aumento de ${$$(x.raise)}.`)}else{S.staff=S.staff.filter(q=>q!==p);const r=S.rivals[x.rv];r.sk=Math.min(.97,r.sk+.02);log(`${p.n} se fue a ${r.n}.`);news(`${p.n} deja ${S.name} para irse a ${r.n}.`)}}S.poach=null;return close(true)}
 if(d.vac){const p=S.staff.find(x=>x.id===d.vac);p.vac=2;log(`${p.founder?'Te tomas':p.n+' se toma'} dos semanas de vacaciones.`);render();return drawSheet()}
 if(d.tip){S.tips[d.tip]=1;return render()}
 if(d.eng){const E=ENGINE[S.engine];if(!E||S.rp<E.rp||S.money<E.c)return;S.rp-=E.rp;S.money-=E.c;S.engine++;log(`${E.n} terminado.`);news(`${S.name} presenta su motor: ${E.n}.`);sfx('good');checkAch();render();return drawSheet()}
 if(d.ctier){const nm=$('#cName');ctier=+d.ctier;drawSheet();if(nm&&$('#cName'))$('#cName').value=nm.value;return}
 if(d.side){const g=S.games.find(x=>x.id===d.g);startSide(g,d.side);render();return drawSheet()}
 if(d.mk){const m=MKT.find(x=>x.id===d.mk),P=S.proj,c=Math.round(adCost()*m.k/500)*500;if(!P||S.money<c)return;P.mk=P.mk||{};S.money-=c;P.mk[m.id]=1;const h=RI(m.h[0],m.h[1])*(S.up.mkt?1.4:1);S.hype=Math.min(100,S.hype+h);if(m.fans){const f=Math.round(150+S.fans*.006*fanGain(S.fans));S.fans+=f}log(`${m.n}: el hype sube a ${Math.round(S.hype)}%.`);sfx('coin');render();return drawSheet()}
 if(d.share){const g=S.games.find(x=>x.id===d.share);if(!g)return;shareImg=null;shareName=(g.name||'juego').replace(/[^a-z0-9]+/gi,'-').toLowerCase();const pend=Q.splice(0);close(true);Q.push(...pend);openSheet('share');makeCard(g).then(u=>{shareImg=u;if(sheetKind==='share')drawSheet()});return}
 if(d.dec){const D=DECOR.find(x=>x.id===d.dec);if(S.money<D.c)return;S.money-=D.c;S.decor[D.id]=1;log(`Compraste: ${D.n}.`);sfx('coin');checkAch();render();drawScene();return drawSheet()}
 if(d.esp){const g=S.games.find(x=>x.id===d.esp),cost=Math.round(2e6*(1+year()/10)/1e5)*1e5;if(S.money<cost)return;S.money-=cost;S.leagues.push({gid:g.id,name:g.name,until:year()+3});news(`${S.name} lanza la liga profesional de "${g.name}".`);log(`Creaste la liga de ${g.name}.`);sfx('good');checkAch();render();return drawSheet()}
 if(d.buy!=null){const r=S.rivals[+d.buy],c=rivalPrice(r);if(S.money<c||r.owned)return;S.money-=c;r.owned=true;news(`${S.name} compra a ${r.n}.`);log(`¡Compraste ${r.n}!`);sfx('award');checkAch();render();return drawSheet()}
 if(d.load){if(loadSlot(+d.load))enterGame();return}
 if(d.del){const n=+d.del;if(wizDel!==n){wizDel=n;return drawSheet()}store.del(slotKey(n));if(store.get('ic-last')===n)store.del('ic-last');wizDel=0;titleMenu();return drawSheet()}
 const a=d.act;
 if(a==='rname'){form.name=randName(form.theme);return drawSheet()}
 if(a==='phgo'){return close(true)}
 if(a==='ipo'){if(S.ipo)return;const val=Math.round(S.earned*1.2+S.fans*20);S.money+=Math.round(val*.25);S.ipo={price:20,shares:Math.round(val/20),hist:[20],y:year()};news(`${S.name} sale a la bolsa con un valor de ${$$(val)}.`);log('¡Tocaste la campana de la bolsa!');sfx('award');checkAch();render();return drawSheet()}
 if(a==='doshare'){if(!shareImg)return;fetch(shareImg).then(r=>r.blob()).then(b=>{const f=new File([b],shareName+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'Insert Coin'}).catch(()=>{});else{toast('Tu navegador no deja compartir directo: usa Descargar')}});return}
 if(a==='dodl'){if(!shareImg)return;const l=document.createElement('a');l.href=shareImg;l.download=shareName+'.png';document.body.appendChild(l);l.click();l.remove();return}
 if(a==='tipoff'){S.tutOff=true;return render()}
 if(a==='tipon'){S.tutOff=false;S.tips={};close();return}
 if(a==='mkcon'){const T=CONSOLE_TIERS[ctier];if(S.money<T.c||S.rp<200)return;const nm=(($('#cName')||{}).value||'').trim().slice(0,20)||S.name+' One';const cnt={};S.games.forEach(g=>cnt[g.genre]=(cnt[g.genre]||0)+1);const fav=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,3).map(e=>e[0]);
  S.money-=T.c;S.rp-=200;S.console={n:nm,from:year(),to:year()+8,lic:0,peak:T.p*(1+Math.log10(S.fans+10)/8),fav:fav.length?fav:['Acción'],own:true,tier:T.n,units:0,roy:0};news(`${S.name} lanza su propia consola: ${nm}.`);log(`¡Lanzaste la consola ${nm}!`);sfx('award');checkAch();render();return drawSheet()}
 if(a==='start'){const nm=($('#gName').value||'').trim()||randName(form.theme);const pl=findPlat(form.plat),sz=SIZES[form.size],cost=sz.cost+pl.lic;if(S.money<cost)return;S.money-=cost;
  const prev=form.seq&&S.games.find(x=>x.id===form.seq);S.proj={name:nm,genre:form.genre,theme:form.theme,plat:pl.n,size:form.size,len:sz.len,wk:0,pts:{div:0,cre:0,gra:0,son:0},bugs:0,cost,seq:prev?prev.id:null,focus:[],lead:[],phSet:0};
  if(prev)S.hype=Math.max(S.hype,Math.round(prev.total*1.4));if(S.speed===0)S.speed=1;log(`Arrancó el desarrollo de "${nm}".`);form=null;close();openPhase(0);return}
 if(a==='ad'){const c=adCost();if(S.money<c)return;S.money-=c;S.hype=Math.min(100,S.hype+RI(12,20)*(S.up.mkt?1.4:1));log(`Lanzaste una campaña. Hype: ${Math.round(S.hype)}%.`);return render()}
 if(a==='sname'){S.name=($('#sName').value||'').trim().slice(0,28)||S.name;if(isG13(S.name)&&!hasK()&&!S.cands.some(p=>p.kel)){S.cands.unshift(keltis());toast('Código secreto: Kéltis te está esperando en Equipo')}render();return drawSheet()}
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
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')close()});
$('#cv').addEventListener('click',e=>{if(!S||modal)return;const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1400,y=(e.clientY-r.top)/r.height*1050;let best=null;S.staff.forEach((st,i)=>{if(i>=OFFICES[S.office].cap)return;const [px,py]=deskPos(i);const dd=Math.hypot(px-x,(py-70)-y);if(dd<120&&(!best||dd<best.d))best={d:dd,st}});if(best){audio();sfx('click');personId=best.st.id;openSheet('person')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal)close();if(e.key===' '&&!modal&&screen==='game'&&e.target===document.body){e.preventDefault();S.speed=S.speed?0:1;render()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(S&&screen==='game')save();[$('#musTitle'),$('#musGame')].forEach(a=>a.pause())}else if(curMus)music(curMus)});
$('#press').addEventListener('click',()=>{audio();started=true;$('#press').hidden=true;$('#tmenu').hidden=false;titleMenu();music('title');sfx('coin')});

/* ---------- arranque ---------- */
{const list=['logo','key','room0','room1','room2','room3','desk0','desk1','desk2','desk3','chair0','chair1','d_plant','d_coffee','d_sofa','d_arcade','d_vend','d_troph'];let n=0;const t0=Date.now();
 const done=()=>{const go=()=>{const b=$('#boot');b.classList.add('out');setTimeout(()=>{show('title')},500)};const wait=Math.max(0,2600-(Date.now()-t0));setTimeout(go,wait)};
 list.forEach(k=>{const i=new Image();i.onload=i.onerror=()=>{n++;$('#loadBar').style.width=(n/list.length*100)+'%';$('#loadTxt').textContent=n<list.length?`Cargando… ${n}/${list.length}`:'Listo';if(n===list.length)done()};i.src='img/'+k+'.webp';IMG[k]=i})}
setInterval(()=>{if(screen!=='game'||!S)return;frameT++;drawScene();if(modal||!S.speed||S.over)return;acc+=160;if(acc>=[0,1400,520,190][S.speed]){acc=0;week()}},160);
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
window.__IC={get S(){return S},week,fresh,save};
}
