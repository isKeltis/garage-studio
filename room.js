// Insert Coin · oficinas dibujadas con código sobre una cuadrícula isométrica
// Estilo basado en los cuartos que diseñó la IA: garage, oficina, estudio neón y corporativo
const ROOM=(()=>{
 const DIMS=[[9,9],[12,10],[12,12],[15,12]]; // N = losetas a lo largo de la pared derecha, M = pared izquierda
 const WH=270,cache={};let hook=()=>({ext:0,fl:{}});const setHook=f=>{hook=f};
 function L(o){const [N0,M]=DIMS[o],N=N0+(hook().ext?3:0),TW=Math.floor(Math.min(1320/((N+M)/2),(1050-WH-70)/((N+M)/4)));const X0=700+(M-N)*TW/4,Y0=WH+45;return {N,M,TW,X0,Y0,WH}}
 // centro de una loseta (o cualquier punto en coordenadas de loseta)
 function pt(o,i,j){const l=L(o);return [l.X0+(i-j)*l.TW/2,l.Y0+(i+j)*l.TW/4]}
 function toTile(o,x,y){const l=L(o),a=(x-l.X0)/(l.TW/2),b=(y-l.Y0)/(l.TW/4);return [(a+b)/2,(b-a)/2]}
 function inside(o,i,j){const l=L(o);return i>=0&&j>=0&&i<l.N&&j<l.M}
 const rnd=s=>{let t=s;return()=>{t=(t*9301+49297)%233280;return t/233280}};
 function shade(hex,f){return SPR.shade(hex,f)}
 // dibujo en el plano de una pared: u = losetas desde la esquina del fondo, h = píxeles de altura
 function wall(x,l,side){x.setTransform(side?l.TW/2:-l.TW/2,l.TW/4,0,-1,l.X0,l.Y0)}
 function floorT(x,l){x.setTransform(l.TW/2,l.TW/4,-l.TW/2,l.TW/4,l.X0,l.Y0)}
 function quadWall(x,l,side,c){wall(x,l,side);x.fillStyle=c;x.fillRect(0,0,side?l.N:l.M,l.WH)}
 const ST=[
  {floor:'#a38c70',floor2:'#97805f',line:'#8a7357',edge:'#6b5640',wl:'#cdb99c',wr:'#b9a383',cap:'#6b5a48',base:'#7d6a55'},
  {floor:'#c97b3a',floor2:'#b86d31',line:'#9c5a28',edge:'#7a4320',wl:'#f2e8d7',wr:'#e2d4bd',cap:'#b9a98f',base:'#ffffff'},
  {floor:'#2b2256',floor2:'#251d4b',line:'#3a2f72',edge:'#150f30',wl:'#2d2158',wr:'#231a47',cap:'#120c28',base:'#ff5fa8'},
  {floor:'#e8c49c',floor2:'#dcb48a',line:'#cfa57a',edge:'#9a7350',wl:'#ffb978',wr:'#ff9f6e',cap:'#3a2a40',base:'#3a2a40'}];
 function render(o){const H=hook(),key=o+'|'+(H.ext?1:0)+'|'+Object.keys(H.fl).filter(k=>H.fl[k]).sort().join(',')+'|'+(H.name||'');if(cache[key])return cache[key];const c=document.createElement('canvas');c.width=1400;c.height=1050;const x=c.getContext('2d'),l=L(o),s=ST[o],r=rnd(o*77+11);
  x.fillStyle='#0e1233';x.fillRect(0,0,1400,1050);
  // paredes
  quadWall(x,l,0,s.wl);quadWall(x,l,1,s.wr);
  if(o===3){glass(x,l,0);glass(x,l,1)}
  if(H.ext)extWall(x,l,o,s);
  wallArt(x,l,o,r);upWall(x,l,o,H);
  // zoclo y remate
  wall(x,l,0);x.fillStyle=s.base;x.fillRect(0,0,l.M,o===2?5:10);x.fillStyle=s.cap;x.fillRect(0,l.WH-10,l.M,10);
  wall(x,l,1);x.fillStyle=s.base;x.fillRect(0,0,l.N,o===2?5:10);x.fillStyle=s.cap;x.fillRect(0,l.WH-10,l.N,10);
  if(o===2){[0,1].forEach(sd=>{wall(x,l,sd);x.shadowColor='#2fd4c4';x.shadowBlur=18;x.fillStyle='#2fd4c4';x.fillRect(0,l.WH-18,sd?l.N:l.M,4);x.shadowColor='#ff5fa8';x.fillStyle='#ff5fa8';x.fillRect(0,2,sd?l.N:l.M,3);x.shadowBlur=0})}
  // grosor de las paredes (bordes superiores)
  x.setTransform(1,0,0,1,0,0);x.fillStyle=s.cap;const lt=pt(o,0,l.M),rt=pt(o,l.N,0);
  x.beginPath();x.moveTo(lt[0],lt[1]-l.WH);x.lineTo(l.X0,l.Y0-l.WH);x.lineTo(rt[0],rt[1]-l.WH);x.lineTo(rt[0]+10,rt[1]-l.WH+5);x.lineTo(l.X0,l.Y0-l.WH-10);x.lineTo(lt[0]-10,lt[1]-l.WH+5);x.closePath();x.fill();
  x.fillRect(lt[0]-10,lt[1]-l.WH+5,10,l.WH);x.fillStyle=shade(s.cap,-.2);x.fillRect(rt[0],rt[1]-l.WH+5,10,l.WH);
  // piso
  floorT(x,l);x.fillStyle=s.floor;x.fillRect(0,0,l.N,l.M);
  if(o===1){for(let i=0;i<l.N*3;i++){x.fillStyle=i%2?s.floor:s.floor2;x.fillRect(i/3,0,1/3,l.M);}x.fillStyle=s.line;for(let i=0;i<=l.N*3;i++)x.fillRect(i/3-.006,0,.012,l.M);for(let j=0;j<l.M;j++)for(let i=0;i<l.N*3;i++)if(r()<.35)x.fillRect(i/3,j+r(),1/3,.012)}
  else{for(let i=0;i<l.N;i++)for(let j=0;j<l.M;j++){x.fillStyle=(i+j)%2?s.floor:s.floor2;x.fillRect(i,j,1,1)}x.fillStyle=s.line;for(let i=0;i<=l.N;i++)x.fillRect(i-.008,0,.016,l.M);for(let j=0;j<=l.M;j++)x.fillRect(0,j-.008,l.N,.016)}
  if(o===0){for(let k=0;k<9;k++){x.fillStyle='rgba(60,45,30,.18)';x.beginPath();x.ellipse(r()*l.N,r()*l.M,.3+r()*.6,.2+r()*.4,r()*3,0,7);x.fill()}}
  if(o===2){x.fillStyle='rgba(255,95,168,.08)';for(let k=0;k<20;k++)x.fillRect(r()*l.N,r()*l.M,.08,.08)}
  if(o===3){const g=x.createLinearGradient(0,0,l.N,l.M);g.addColorStop(0,'rgba(255,190,120,.35)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(120,70,140,.15)');x.fillStyle=g;x.fillRect(0,0,l.N,l.M)}
  if(H.ext){floorT(x,l);for(let i=l.N-3;i<l.N;i++)for(let j=0;j<l.M;j++){x.fillStyle=(i+j)%2?shade(s.floor,.06):shade(s.floor2,.06);x.fillRect(i,j,1,1)}x.fillStyle=shade(s.line,-.1);x.fillRect(l.N-3-.03,0,.06,l.M)}
  if(H.fl.junta){floorT(x,l);const ri=l.N*.32,rj=l.M*.5,rw=Math.min(5,l.N*.36),rh=Math.min(4,l.M*.36);x.fillStyle='#7a2f4a';x.fillRect(ri,rj,rw,rh);x.fillStyle='#c9874a';x.fillRect(ri+.15,rj+.15,rw-.3,rh-.3);x.fillStyle='#7a2f4a';x.fillRect(ri+.3,rj+.3,rw-.6,rh-.6);x.fillStyle='#e9c46a';for(let k=0;k<4;k++)x.fillRect(ri+.6+k*(rw-1.2)/3-.06,rj+rh/2-.06,.12,.12)}
  // sombra de las paredes sobre el piso
  let g2=x.createLinearGradient(0,0,0,1.2);g2.addColorStop(0,'rgba(0,0,0,.22)');g2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g2;x.fillRect(0,0,l.N,1.2);
  g2=x.createLinearGradient(0,0,1.2,0);g2.addColorStop(0,'rgba(0,0,0,.18)');g2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g2;x.fillRect(0,0,1.2,l.M);
  // canto del piso
  x.setTransform(1,0,0,1,0,0);const B=pt(o,l.N,l.M),Lc=pt(o,0,l.M),Rc=pt(o,l.N,0),T=22;
  x.fillStyle=s.edge;x.beginPath();x.moveTo(Lc[0],Lc[1]);x.lineTo(B[0],B[1]);x.lineTo(B[0],B[1]+T);x.lineTo(Lc[0],Lc[1]+T);x.fill();
  x.fillStyle=shade(s.edge,-.25);x.beginPath();x.moveTo(B[0],B[1]);x.lineTo(Rc[0],Rc[1]);x.lineTo(Rc[0],Rc[1]+T);x.lineTo(B[0],B[1]+T);x.fill();
  // luz ambiente
  if(o===0){const gl=x.createRadialGradient(l.X0,l.Y0+120,10,l.X0,l.Y0+120,520);gl.addColorStop(0,'rgba(255,200,110,.22)');gl.addColorStop(1,'rgba(255,200,110,0)');x.fillStyle=gl;x.fillRect(0,0,1400,1050);
   x.fillStyle='#3a3026';x.fillRect(l.X0-2,l.Y0-l.WH,4,150);x.fillStyle='#ffe9a8';x.beginPath();x.arc(l.X0,l.Y0-l.WH+160,12,0,7);x.fill()}
  if(o===2){const gl=x.createRadialGradient(l.X0,l.Y0+200,10,l.X0,l.Y0+200,600);gl.addColorStop(0,'rgba(120,80,255,.16)');gl.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gl;x.fillRect(0,0,1400,1050)}
  x.setTransform(1,0,0,1,0,0);
  // pixelado para que combine con los sprites: se reduce y se vuelve a ampliar sin suavizado
  const P=3,sm=document.createElement('canvas');sm.width=1400/P|0;sm.height=1050/P|0;const sx=sm.getContext('2d');sx.imageSmoothingEnabled=true;sx.drawImage(c,0,0,sm.width,sm.height);
  const out=document.createElement('canvas');out.width=1400;out.height=1050;const ox=out.getContext('2d');ox.imageSmoothingEnabled=false;ox.drawImage(sm,0,0,1400,1050);cache[key]=out;return out}
 function glass(x,l,side){wall(x,l,side);const n=side?l.N:l.M,g=x.createLinearGradient(0,0,0,l.WH);g.addColorStop(0,'#ffd08a');g.addColorStop(.45,'#ff9a6a');g.addColorStop(1,'#7a4a9a');x.fillStyle=g;x.fillRect(0,12,n,l.WH-22);
  if(side){x.fillStyle='#fff3c4';x.beginPath();x.arc(n*.55,95,0,0,7);x.fill();x.save();x.setTransform(1,0,0,1,0,0);x.restore()}
  const r=rnd(side?5:9);for(let u=0;u<n;u+=.35){const h=60+r()*150;x.fillStyle=r()<.5?'#5b3a6e':'#4a2f5c';x.fillRect(u,12,.3,h);x.fillStyle='rgba(255,215,130,.7)';for(let k=20;k<h-6;k+=14)if(r()<.45)x.fillRect(u+.06,12+k,.06,5)}
  x.fillStyle='#3a2a40';for(let u=0;u<=n;u+=1)x.fillRect(u-.03,0,.06,l.WH);x.fillRect(0,l.WH*.55,n,4)}
 function extWall(x,l,o,s){[0].forEach(()=>{wall(x,l,1);x.fillStyle=shade(s.wr,.07);x.fillRect(l.N-3,0,3,l.WH);x.fillStyle=shade(s.cap,-.1);x.fillRect(l.N-3-.08,0,.16,l.WH);x.fillStyle=o===2?'#2fd4c4':'#ffd23f';x.fillRect(l.N-2.6,150,2.2,6)})}
 // carteles hechos con texto sobre la pared derecha (sesgado a lo largo de la pared)
 function wallText(x,l,u,h,txt,font,col,glow){const X=l.X0+u*l.TW/2,Y=l.Y0+u*l.TW/4-h;x.setTransform(1,.5,0,1,X,Y);x.font=font;x.textBaseline='middle';if(glow){x.shadowColor=glow;x.shadowBlur=16}x.fillStyle=col;x.fillText(txt,0,0);x.shadowBlur=0}
 function upWall(x,l,o,H){const F=H.fl;
  if(F.online){[0,1].forEach(sd=>{wall(x,l,sd);x.shadowColor='#3fb7ff';x.shadowBlur=14;x.fillStyle='#7fd8ff';x.fillRect(0,l.WH-26,sd?l.N:l.M,3);x.shadowBlur=0})}
  if(F.aud){wall(x,l,0);const u0=l.M-1.6;for(let a=0;a<3;a++)for(let b=0;b<4;b++){x.fillStyle=(a+b)%2?'#2a2d3a':'#3a3e50';x.fillRect(u0+a*.45,70+b*34,.4,30);x.fillStyle='#ffffff10';x.fillRect(u0+a*.45,70+b*34+26,.4,4)}}
  if(F.m3d){wall(x,l,0);const u0=Math.max(1,l.M-3.4);for(let k=0;k<2;k++){x.fillStyle='#14161f';x.fillRect(u0+k*.85,190,.75,44);x.fillStyle=k?'#4fd879':'#3a8bff';x.fillRect(u0+k*.85+.06,194,.63,36)}}
  if(F.mkt&&H.name){const u=1,w=Math.min(l.N-2,7)*l.TW/2;const X=l.X0+u*l.TW/2,Y=l.Y0+u*l.TW/4-250;x.setTransform(1,.5,0,1,X,Y);x.fillStyle='#e0483e';x.fillRect(0,0,w,30);x.fillStyle='#ffd23f';x.fillRect(0,30,w,4);x.setTransform(1,0,0,1,0,0);wallText(x,l,u+.25,235,H.name.toUpperCase().slice(0,22),'bold 22px "Russo One",sans-serif','#fff')}
  if(F.fun){const u=l.N-(H.ext?2.4:1.9);wallText(x,l,u,135,'PLAY','bold 34px "Audiowide",sans-serif','#ff5fa8','#ff5fa8');wallText(x,l,u+.1,100,'▶ ■ ●','bold 18px sans-serif','#2fd4c4','#2fd4c4')}
  if(H.ext){wallText(x,l,l.N-2.7,222,'ALA NUEVA','bold 18px "Russo One",sans-serif',o===2?'#2fd4c4':'#3a2a40')}
  x.setTransform(1,0,0,1,0,0)}
 function frame(x,u,h,w,hh,c,b){x.fillStyle=b||'#3a2a20';x.fillRect(u-.05,h-6,w+.1,hh+12);x.fillStyle=c;x.fillRect(u,h,w,hh)}
 function wallArt(x,l,o,r){
  if(o===0){ // garage: cortina metálica, repisa, tablero de herramientas y pósters
   wall(x,l,0);x.fillStyle='#8f969e';x.fillRect(1.3,10,3.2,190);for(let k=10;k<200;k+=12){x.fillStyle=k%24?'#a3aab3':'#7d848c';x.fillRect(1.3,k,3.2,6)}x.fillStyle='#e0483e';x.fillRect(1.3,96,3.2,12);x.fillStyle='#ff8a3d';x.fillRect(1.3,112,3.2,14);x.fillStyle='#5d636b';x.fillRect(1.25,196,3.3,10);
   x.fillStyle='#4a4f5a';x.fillRect(5.2,10,2.2,200);for(let k=0;k<4;k++){x.fillStyle='#6b7280';x.fillRect(5.2,20+k*48,2.2,5);for(let b=0;b<3;b++){x.fillStyle=['#c9874a','#d6a35e','#2f9be0','#e0483e'][(k+b)%4];x.fillRect(5.35+b*.65,26+k*48,.5,22+r()*14)}}
   wall(x,l,1);x.fillStyle='#b07a45';x.fillRect(.8,110,2.6,110);x.fillStyle='#8a5a30';for(let a=0;a<12;a++)for(let b=0;b<5;b++)x.fillRect(.95+a*.2,120+b*20,.05,3);x.fillStyle='#2d2d36';x.fillRect(1.2,150,.15,50);x.fillRect(1.7,160,.4,8);x.fillRect(2.4,140,.12,60);x.fillStyle='#e0483e';x.fillRect(2.8,130,.4,25);
   x.fillStyle='#7d5a3a';x.fillRect(.8,60,2.6,10);x.fillStyle='#c9874a';x.fillRect(1,70,.7,30);x.fillStyle='#2f9be0';x.fillRect(2.2,70,.8,22);
   frame(x,4,130,1,90,'#2b4a8a');x.fillStyle='#ffd23f';x.fillRect(4.4,170,.2,30);frame(x,5.4,130,1,90,'#ff7a59');x.fillStyle='#ffd06a';x.beginPath();x.ellipse(5.9,190,24/l.TW,12,0,0,7);x.fill();frame(x,6.8,130,1,90,'#3aa65a');x.fillStyle='#bfe8ff';x.fillRect(7.1,180,.4,20)}
  if(o===1){ // oficina: ventanal con ciudad, librero, cuadros y pizarrón
   wall(x,l,0);x.fillStyle='#e9eef5';x.fillRect(.8,50,5.4,200);const g=x.createLinearGradient(0,60,0,240);g.addColorStop(0,'#d9f1ff');g.addColorStop(1,'#8fd3ff');x.fillStyle=g;x.fillRect(.95,60,5.1,180);
   for(let u=1;u<6;u+=.45){const h=40+r()*110;x.fillStyle=r()<.5?'#6a8fb5':'#557aa1';x.fillRect(u,60,.38,h);x.fillStyle='#dcefff';for(let k=70;k<60+h-8;k+=14)if(r()<.5)x.fillRect(u+.08,k,.08,5)}
   x.fillStyle='#e9eef5';x.fillRect(2.6,50,.12,200);x.fillRect(4.4,50,.12,200);x.fillRect(.8,150,5.4,6);
   x.fillStyle='#8a5a30';x.fillRect(6.8,0,1.8,235);for(let k=0;k<5;k++){x.fillStyle='#6b4423';x.fillRect(6.8,10+k*45,1.8,6);for(let b=0;b<6;b++){x.fillStyle=['#e0483e','#2f9be0','#ffd23f','#3aa65a','#7d3fa0','#ff8a3d'][(b+k)%6];x.fillRect(6.9+b*.27,16+k*45,.2,26+r()*10)}}
   wall(x,l,1);frame(x,1.2,140,1.3,90,'#9cd3ff','#2a2a2a');x.fillStyle='#ffd23f';x.fillRect(1.5,170,.6,30);frame(x,2.9,140,1.3,90,'#3a2f6e','#2a2a2a');x.fillStyle='#ffe9a8';x.beginPath();x.ellipse(3.5,195,20/l.TW,10,0,0,7);x.fill();frame(x,4.6,140,1.3,90,'#ff9a5c','#2a2a2a');x.fillStyle='#fff';x.fillRect(5,175,.5,25);
   x.fillStyle='#c9ced6';x.fillRect(6.3,90,3,130);x.fillStyle='#ffffff';x.fillRect(6.4,98,2.8,114);x.fillStyle='#2f9be0';x.fillRect(6.7,180,1,4);x.fillStyle='#e0483e';x.fillRect(6.7,165,1.6,4);x.fillStyle='#3aa65a';x.fillRect(6.7,150,.7,4)}
  if(o===2){ // estudio neón: letrero de control, repisas con figuras, pantalla gigante y trofeos
   wall(x,l,0);x.shadowColor='#ff5fa8';x.shadowBlur=16;x.strokeStyle='#ff5fa8';x.lineWidth=.05;x.fillStyle='#ff5fa8';x.fillRect(1,135,2.6,5);x.fillRect(1,185,2.6,5);x.fillRect(.95,135,.1,55);x.fillRect(3.55,135,.1,55);x.fillStyle='#2fd4c4';x.fillRect(1.35,158,.5,6);x.fillRect(1.55,150,.1,22);x.fillStyle='#ffd23f';x.fillRect(2.9,165,.2,8);x.fillRect(3.15,155,.2,8);x.shadowBlur=0;
   for(let k=0;k<3;k++){x.fillStyle='#3a2f72';x.fillRect(4,40+k*60,5,6);for(let b=0;b<9;b++){x.fillStyle=['#2fd4c4','#ff5fa8','#ffd23f','#4fd879','#3fb7ff','#ff8a3d'][(b+k)%6];const hh=14+r()*20;x.fillRect(4.15+b*.53,46+k*60,.35,hh)}}
   wall(x,l,1);x.fillStyle='#0b0820';x.fillRect(1.5,70,5.6,170);const g=x.createLinearGradient(0,80,0,230);g.addColorStop(0,'#3a8bff');g.addColorStop(1,'#bfe8ff');x.fillStyle=g;x.fillRect(1.65,80,5.3,150);x.fillStyle='#3aa65a';x.fillRect(1.65,80,5.3,30);x.fillStyle='#7a4a2a';x.fillRect(1.65,80,5.3,12);
   x.fillStyle='#8b5a2b';x.fillRect(3,130,1,10);x.fillRect(5,155,1.1,10);x.fillStyle='#ffd23f';x.fillRect(3.4,145,.15,8);x.fillRect(5.5,170,.15,8);x.fillStyle='#ff8a3d';x.fillRect(2.2,110,.3,22);x.shadowColor='#2fd4c4';x.shadowBlur=20;x.strokeStyle='#2fd4c4';x.lineWidth=.05;x.strokeRect(1.5,70,5.6,170);x.shadowBlur=0;
   x.fillStyle='#3a2f72';x.fillRect(7.8,60,2.6,6);x.fillRect(7.8,120,2.6,6);for(let b=0;b<4;b++){x.fillStyle='#ffd23f';x.fillRect(8+b*.6,66,.3,18);x.fillRect(8+b*.6,126,.3,14)}
   x.shadowColor='#ff5fa8';x.shadowBlur=14;x.fillStyle='#ff5fa8';x.beginPath();x.ellipse(9.1,190,20/l.TW,10,0,0,7);x.fill();x.shadowBlur=0}
  if(o===3){ // corporativo: sol, cuadros de datos
   wall(x,l,1);x.fillStyle='rgba(255,243,196,.9)';x.beginPath();x.ellipse(7.5,170,.6,20,0,0,7);x.fill();x.fillStyle='#1b1f36';x.fillRect(9.2,70,3,120);x.fillStyle='#2fd4c4';x.fillRect(9.4,90,1.2,60);x.fillStyle='#ffd23f';x.fillRect(10.8,90,.3,40);x.fillRect(11.3,90,.3,70);x.fillRect(11.8,90,.3,55)}
  x.setTransform(1,0,0,1,0,0)}
 return {DIMS,L,pt,toTile,inside,render,setHook}
})();
