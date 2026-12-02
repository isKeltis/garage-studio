// Insert Coin · personajes en pixel art con contorno (dibujados con código)
// Los escritorios y sillas son arte generado (img/desk*.webp, img/chair*.webp)
const SPR=(()=>{
 const W=36,H=40,OUT='#1a1226',cache={};
 function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=f<0?0:255,p=Math.abs(f);r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
 function draw(L,frame,blink){
  const g=Array.from({length:H},()=>Array(W).fill(null));
  const P=(x,y,c)=>{if(x>=0&&x<W&&y>=0&&y<H)g[y][x]=c};
  const Rr=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)};
  const sk=L.skin,skD=shade(sk,-.16),skDD=shade(sk,-.3),hr=L.hair,hD=shade(hr,-.28),hL=shade(hr,.25),sh=L.shirt,shD=shade(sh,-.25),shL=shade(sh,.2);
  const hs=L.hs||0,a=L.acc||0;
  // pelo trasero (largo, afro, coletas)
  if(hs===1){Rr(6,6,4,22,hr);Rr(26,6,4,22,hr);Rr(6,6,1,22,hD);Rr(29,6,1,22,hD)}
  if(hs===5){for(let y=0;y<15;y++){const hw=Math.round(Math.sqrt(Math.max(0,1-((y-7)/8)**2))*14);Rr(18-hw,y,hw*2,1,hr)}}
  if(hs===6){Rr(3,9,5,9,hr);Rr(28,9,5,9,hr);Rr(4,10,2,6,hL);Rr(29,10,2,6,hL);Rr(5,17,2,2,hD);Rr(29,17,2,2,hD)}
  // brazos
  const hy=frame?1:0;
  Rr(5,25,4,9+hy,sh);Rr(27,25,4,9+hy,sh);Rr(5,25,1,9,shL);Rr(30,25,1,9,shD);
  Rr(5,34+hy,4,3,sk);Rr(27,34+hy,4,3,sk);Rr(8,35+hy,1,2,skD);Rr(30,35+hy,1,2,skD);
  // torso
  Rr(10,21,16,1,sh);Rr(9,22,18,1,sh);Rr(8,23,20,17,sh);
  if(L.suit){Rr(14,21,8,19,'#f3f0ff');Rr(17,22,2,2,'#c21f2f');Rr(17,24,2,11,'#e0483e');P(18,35,'#c21f2f');Rr(13,21,1,10,shade(sh,.25));Rr(22,21,1,10,shade(sh,.25));P(17,30,'#ffd23f')}
  if(L.blz){const ck=shade(sh,.12);for(let y=22;y<40;y++)for(let x=8;x<28;x++)if(x%2===0&&y%2===0&&g[y][x]===sh)P(x,y,ck);Rr(14,21,8,19,'#121216');Rr(13,21,2,8,shD);Rr(21,21,2,8,shD);Rr(14,29,1,11,shD);Rr(21,29,1,11,shD);P(17,32,'#3a3a44');P(17,36,'#3a3a44');P(11,25,'#c9ced6');Rr(15,21,6,2,skD)}
  else{Rr(23,23,5,17,shD);Rr(9,23,2,15,shL);Rr(15,21,6,2,sk);Rr(16,23,4,1,sk);Rr(17,24,2,1,sk);Rr(15,21,6,1,skD)}
  // cuello y cabeza
  Rr(15,18,6,3,skD);
  Rr(11,4,14,1,sk);Rr(10,5,16,1,sk);Rr(9,6,18,12,sk);Rr(10,18,16,1,sk);Rr(11,19,14,1,skD);
  Rr(24,7,3,11,skD);Rr(10,18,16,1,skD);Rr(17,14,2,1,skD);
  P(11,15,shade(sk,.1));P(12,15,'#f08a8a');P(23,15,'#f08a8a');
  // ojos y boca
  if(blink){Rr(12,13,3,1,OUT);Rr(21,13,3,1,OUT)}else{Rr(12,11,3,3,OUT);Rr(21,11,3,3,OUT);P(12,11,'#fff');P(21,11,'#fff');P(14,13,'#5a4a7a');P(23,13,'#5a4a7a')}
  Rr(16,16,4,1,skDD);P(15,15,skDD);P(20,15,skDD);
  // pelo frontal
  const bangs=()=>{Rr(10,3,16,2,hr);Rr(9,4,18,4,hr);Rr(8,6,2,7,hr);Rr(26,6,2,7,hr);Rr(9,8,6,1,hr);Rr(20,8,7,1,hr);Rr(9,9,3,1,hr);Rr(24,9,3,1,hr);Rr(12,3,9,1,hL);Rr(11,4,3,1,hL);Rr(24,5,3,3,hD)};
  if(hs===0||hs===1||hs===2||hs===6)bangs();
  if(hs===2){Rr(14,0,8,4,hr);Rr(15,0,5,1,hL);Rr(20,1,2,3,hD)}
  if(hs===3){Rr(15,0,6,8,hr);Rr(16,0,3,1,hL);Rr(19,1,2,7,hD);Rr(9,5,6,2,skD);Rr(21,5,6,2,skD)}
  if(hs===4){Rr(10,4,16,2,hD);Rr(9,6,18,1,hD);Rr(12,4,6,1,hr)}
  if(hs===7){for(let y=0;y<9;y++){const hw=y<2?7:y<4?9:10;Rr(18-hw,y,hw*2,1,hr)}Rr(7,6,3,8,hr);Rr(26,6,3,8,hr);Rr(10,9,4,1,hr);Rr(22,9,4,1,hr);Rr(16,9,2,2,hr);
   for(let y=1;y<14;y++)for(let x=7;x<29;x++)if(g[y][x]===hr&&(x*5+y*3)%9===0)P(x,y,hD);for(let y=0;y<5;y++)for(let x=8;x<29;x++)if(g[y][x]===hr&&(x*7+y*11)%13===0)P(x,y,hL);P(11,0,null);P(24,0,null)}
  if(hs===5){Rr(8,8,20,1,hr);Rr(7,6,3,8,hr);Rr(26,6,3,8,hr);for(let y=1;y<5;y++)Rr(10+y,y,8,1,hL)}
  // cejas
  if(hs!==5&&hs!==7){Rr(12,9,3,1,hD);Rr(21,9,3,1,hD)}
  if(hs===7){Rr(11,9,4,1,hD);Rr(21,9,4,1,hD)}
  // accesorios
  if(a===1){const f='#2a1c3a';Rr(10,10,6,5,f);Rr(19,10,6,5,f);Rr(11,11,4,3,'#bfe6ff');Rr(20,11,4,3,'#bfe6ff');Rr(16,11,3,1,f);
   if(!blink){Rr(12,11,2,2,OUT);Rr(21,11,2,2,OUT);P(12,11,'#fff');P(21,11,'#fff')}else{Rr(12,13,3,1,OUT);Rr(21,13,3,1,OUT)}}
  if(a===2){const c=L.cap||'#e0483e',cD=shade(c,-.3),cL=shade(c,.25);Rr(10,1,16,1,c);Rr(9,2,18,5,c);Rr(11,2,8,1,cL);Rr(23,2,4,5,cD);Rr(9,7,22,2,cD);Rr(9,7,22,1,shade(c,-.15));P(17,3,'#fff')}
  if(a===3){const d='#2a2d3e';Rr(9,1,18,2,d);Rr(8,3,2,4,d);Rr(26,3,2,4,d);Rr(5,9,4,7,d);Rr(27,9,4,7,d);Rr(6,10,2,5,'#ff5a4e');Rr(28,10,2,5,'#2fd4c4')}
  if(a===4){Rr(10,15,16,4,hr);Rr(11,19,14,1,hr);Rr(13,20,10,1,hD);Rr(15,16,6,1,skDD);Rr(16,17,4,1,shade(sk,-.4));Rr(10,15,1,3,hD)}
  if(a===5||L.mst){Rr(14,15,8,1,hr);Rr(13,16,2,1,hr);Rr(21,16,2,1,hr)}
  if(a===6){const f='#d3dde8',f2='#8fa1b5';Rr(10,10,6,1,f);Rr(20,10,6,1,f);Rr(10,14,6,1,f2);Rr(20,14,6,1,f2);Rr(10,10,1,5,f2);Rr(15,10,1,5,f2);Rr(20,10,1,5,f2);Rr(25,10,1,5,f2);Rr(16,10,4,1,f);P(11,11,'#ffffff');P(21,11,'#ffffff')}
  // contorno automático
  const o=g.map(r=>r.slice());
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(g[y][x])continue;if((g[y-1]&&g[y-1][x])||(g[y+1]&&g[y+1][x])||g[y][x-1]||g[y][x+1])o[y][x]=OUT}
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  for(let y=0;y<H;y++)for(let i=0;i<W;i++)if(o[y][i]){x.fillStyle=o[y][i];x.fillRect(i,y,1,1)}
  return c}
 const key=L=>[L.skin,L.hair,L.shirt,L.hs,L.acc,L.cap,L.mst,L.blz,L.suit].join('|');
 function frames(L){const k=key(L);if(!cache[k])cache[k]=[draw(L,0,0),draw(L,1,0),draw(L,0,1)];return cache[k]}
 // avatar para la interfaz: el personaje solo, escalado sin suavizado
 function url(L){const k='u'+key(L);if(!cache[k]){const s=4,c=document.createElement('canvas');c.width=W*s;c.height=H*s;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(frames(L)[0],0,0,W*s,H*s);cache[k]=c.toDataURL()}return cache[k]}
 return {frames,url,W,H,shade}
})();
