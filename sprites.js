// Insert Coin · sprites isométricos en pixel art (dibujados con código)
const SPR=(()=>{
 const W=48,H=56,cache={};
 function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=f<0?0:255,p=Math.abs(f);r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
 function draw(L,frame,opt){
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const R=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};
  const desk=!opt||opt.desk!==false;
  const skin=L.skin,sk2=shade(skin,-.18),hair=L.hair,h2=shade(hair,-.25),sh=L.shirt,sh2=shade(sh,-.25),sh3=shade(sh,.18);
  if(desk){ // sombra
   x.fillStyle='rgba(0,0,0,.35)';for(let y=38;y<=54;y++){const hw=y<=46?(y-38)*2.6:(54-y)*2.6;x.fillRect(24-hw,y,hw*2,1)}
   // silla
   R(16,13,16,18,'#2a2d3e');R(17,14,14,16,'#3b3f57');R(16,13,16,1,'#565c80');
  }
  // cuerpo
  R(16,19,16,15,sh);R(16,19,16,2,sh3);R(29,21,3,13,sh2);R(22,19,4,2,sk2);
  if(L.hs===1){R(15,9,3,14,hair);R(30,9,3,14,hair)}
  if(L.hs===6){R(13,8,4,9,hair);R(31,8,4,9,hair);R(13,17,3,3,h2);R(32,17,3,3,h2)}
  // cabeza
  R(18,6,12,13,skin);R(18,18,12,1,sk2);R(17,10,1,4,skin);R(30,10,1,4,skin);
  // ojos y boca
  const blink=opt&&opt.blink;
  if(blink){R(20,12,2,1,'#1b1b1f');R(26,12,2,1,'#1b1b1f')}else{R(20,11,2,2,'#1b1b1f');R(26,11,2,2,'#1b1b1f');R(20,11,1,1,'#ffffff');R(26,11,1,1,'#ffffff')}
  R(23,15,3,1,shade(skin,-.35));R(19,14,2,1,shade(skin,-.08));R(27,14,2,1,shade(skin,-.08));
  // cabello
  const hs=L.hs||0;
  if(hs===0){R(18,4,12,4,hair);R(17,5,1,6,hair);R(30,5,1,6,hair);R(18,8,3,1,hair);R(25,8,5,1,hair);R(18,4,12,1,h2)}
  if(hs===1){R(17,3,14,5,hair);R(17,8,2,4,hair);R(29,8,2,4,hair);R(17,3,14,1,h2)}
  if(hs===2){R(18,4,12,4,hair);R(17,5,1,5,hair);R(30,5,1,5,hair);R(21,0,6,4,hair);R(22,0,4,1,h2)}
  if(hs===3){R(22,0,4,8,hair);R(22,0,4,1,h2);R(18,6,4,2,sk2);R(26,6,4,2,sk2)}
  if(hs===4){R(18,5,12,2,hair);R(18,5,12,1,h2)}
  if(hs===5){R(14,1,20,7,hair);R(13,3,22,4,hair);R(14,8,4,6,hair);R(30,8,4,6,hair);R(15,1,18,1,h2)}
  if(hs===6){R(18,4,12,4,hair);R(17,5,1,5,hair);R(30,5,1,5,hair);R(18,4,12,1,h2)}
  // accesorios
  const a=L.acc||0;
  if(a===1){R(19,10,4,4,'#1b1b1f');R(25,10,4,4,'#1b1b1f');R(20,11,2,2,'#9fd8ff');R(26,11,2,2,'#9fd8ff');R(23,11,2,1,'#1b1b1f')}
  if(a===2){const cc=L.cap||'#e0483e';R(17,2,14,5,cc);R(17,2,14,1,shade(cc,.25));R(10,6,10,2,shade(cc,-.2))}
  if(a===3){R(17,3,14,2,'#2a2d3e');R(15,9,3,6,'#2a2d3e');R(30,9,3,6,'#2a2d3e');R(16,10,1,4,'#ff5a4e');R(31,10,1,4,'#ff5a4e')}
  if(a===4){R(18,14,12,5,hair);R(22,15,4,1,shade(skin,-.35));R(22,16,4,1,skin)}
  if(a===5){R(21,14,6,1,hair);R(20,15,2,1,hair);R(26,15,2,1,hair)}
  if(desk){
   // escritorio isométrico: tapa
   const top='#b97a45',top2='#d39a5f',lf='#8a5530',rf='#6b3f22',edge='#4a2a15';
   for(let y=26;y<=44;y++){const hw=y<=35?(y-26)*2:(44-y)*2;R(24-hw,y,hw*2,1,top)}
   for(let i=0;i<18;i++){R(6+i,35-Math.floor(i/2)-1,1,1,top2);R(42-i,35-Math.floor(i/2)-1,1,1,top2)}
   R(7,37,2,9,'#3a2414');R(23,46,2,9,'#2a180c');R(39,37,2,9,'#3a2414');R(7,37,1,9,'#5a3a22');
   for(let x2=6;x2<24;x2++){const ye=35+Math.floor((x2-6)/2);R(x2,ye+1,1,3,lf);R(x2,ye,1,1,edge);R(x2,ye+4,1,1,edge)}
   for(let x2=24;x2<=42;x2++){const ye=44-Math.floor((x2-24)/2);R(x2,ye+1,1,3,rf);R(x2,ye,1,1,edge);R(x2,ye+4,1,1,edge)}
   // teclado, brazos y manos
   R(19,33,10,2,'#2a2d3e');R(20,33,8,1,'#565c80');
   const hy=frame?32:31;
   R(13,22,3,hy-22,sh);R(32,22,3,hy-22,sh);R(14,hy,4,2,skin);R(30,hy,4,2,skin);
   // monitor (vista trasera) a la izquierda
   R(6,20,12,11,'#c9ced6');R(6,20,12,1,'#eef1f5');R(16,21,2,10,'#9aa1ab');R(9,31,6,2,'#7d848f');
   R(7,22,2,1,'#2fd4c4');
   // taza y papeles
   R(36,30,3,3,'#f3f0ff');R(39,31,1,1,'#f3f0ff');R(36,30,3,1,'#6b3f22');
   R(27,36,6,3,'#f3f0ff');R(28,37,4,1,'#a9a6d6');
  }else{
   R(13,22,3,10,sh);R(32,22,3,10,sh);R(13,32,3,2,skin);R(32,32,3,2,skin);R(17,34,6,10,'#2a2d5e');R(25,34,6,10,'#2a2d5e');R(16,44,7,2,'#1b1b1f');R(25,44,7,2,'#1b1b1f');
  }
  return c}
 function key(L){return [L.skin,L.hair,L.shirt,L.hs,L.acc,L.cap].join('|')}
 function frames(L){const k=key(L);if(!cache[k])cache[k]=[draw(L,0),draw(L,1),draw(L,0,{blink:1})];return cache[k]}
 function url(L,desk){const k='u'+key(L)+desk;if(!cache[k])cache[k]=draw(L,0,{desk:!!desk}).toDataURL();return cache[k]}
 function emptyDesk(){if(!cache.e){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const R=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h)};
  x.fillStyle='rgba(0,0,0,.3)';for(let y=38;y<=54;y++){const hw=y<=46?(y-38)*2.6:(54-y)*2.6;x.fillRect(24-hw,y,hw*2,1)}
  R(16,13,16,18,'#2a2d3e');R(17,14,14,16,'#3b3f57');
  for(let y=26;y<=44;y++){const hw=y<=35?(y-26)*2:(44-y)*2;R(24-hw,y,hw*2,1,'#a06a3c')}
  R(7,37,2,9,'#3a2414');R(23,46,2,9,'#2a180c');R(39,37,2,9,'#3a2414');
  for(let x2=6;x2<24;x2++){const ye=35+Math.floor((x2-6)/2);R(x2,ye+1,1,3,'#7a4a2a')}
  for(let x2=24;x2<=42;x2++){const ye=44-Math.floor((x2-24)/2);R(x2,ye+1,1,3,'#5c351c')}
  cache.e=c}return cache.e}
 return {frames,url,emptyDesk,W,H,shade}
})();
