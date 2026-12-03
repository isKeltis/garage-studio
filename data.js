// Insert Coin · datos del juego (G13 Interactive)
const KEYS=['div','cre','gra','son'];
const LAB={div:'Diversión',cre:'Creatividad',gra:'Gráficos',son:'Sonido'};
const SK={prog:'Prog',dis:'Diseño',art:'Arte',aud:'Audio',vel:'Veloc'};
const SKL={prog:'Programación',dis:'Diseño',art:'Arte',aud:'Audio'};
const GENRES=[['Acción',0,[1.3,.8,1.2,.7]],['Aventura',0,[1,1.3,1,.7]],['Puzzle',0,[1.4,1.2,.6,.8]],['Deportes',0,[1.3,.7,1.2,.8]],['Plataformas',20,[1.3,.9,1.1,.7]],['RPG',30,[1,1.4,1,.8]],['Simulación',30,[1.2,1.3,.8,.6]],['Carreras',35,[1.2,.7,1.4,.9]],['Lucha',35,[1.3,.8,1.2,.8]],['Ritmo',40,[1.1,.9,.8,1.6]],['Estrategia',45,[1.2,1.4,.7,.6]],['Terror',50,[.9,1.1,1.1,1.3]]];
const THEMES=[['Espacio',0],['Fantasía',0],['Fútbol',0],['Ninjas',0],['Zombis',0],['Lucha libre',15],['Piratas',15],['Cocina',15],['Robots',15],['Detectives',20],['Mascotas',20],['Dinosaurios',20],['Escuela',25],['Medieval',25],['Música',25],['Mitología mexicana',30],['Romance',30],['Ciudad',30],['Vaqueros',30],['Samuráis',35],['Superhéroes',35],['Cyberpunk',40]];
const PLATS=[
 {n:'PC',from:1,to:99,lic:0,peak:0,fav:['Estrategia','Simulación','RPG']},
 {n:'Famicón',from:1,to:8,lic:20000,peak:1.4,fav:['Plataformas','Acción','Deportes']},
 {n:'Mega Driva',from:3,to:10,lic:30000,peak:1.3,fav:['Acción','Deportes','Carreras']},
 {n:'Game Boyo',from:3,to:12,lic:15000,peak:1.3,fav:['Puzzle','RPG','Plataformas']},
 {n:'Super Famicón',from:5,to:12,lic:50000,peak:1.8,fav:['RPG','Plataformas','Lucha']},
 {n:'PlayStación',from:7,to:14,lic:80000,peak:2.4,fav:['Carreras','Acción','Terror']},
 {n:'Ninvento 64',from:8,to:14,lic:70000,peak:2,fav:['Plataformas','Carreras','Aventura']},
 {n:'Celular',from:10,to:99,lic:5000,peak:0,fav:['Puzzle','Ritmo','Simulación']},
 {n:'PlayStación 2',from:12,to:20,lic:150000,peak:3.2,fav:['Deportes','Lucha','Acción']},
 {n:'Xcaja',from:13,to:19,lic:120000,peak:2.2,fav:['Acción','Carreras','Estrategia']},
 {n:'Game Boyo Advance',from:13,to:20,lic:60000,peak:2.2,fav:['RPG','Puzzle','Plataformas']},
 {n:'Ninvento DSi',from:15,to:22,lic:90000,peak:2.6,fav:['Puzzle','Simulación','RPG']},
 {n:'Wee',from:16,to:23,lic:150000,peak:3.4,fav:['Deportes','Ritmo','Simulación']},
 {n:'Xcaja 360',from:16,to:23,lic:220000,peak:3,fav:['Acción','Carreras','Deportes']},
 {n:'PlayStación 3',from:17,to:24,lic:250000,peak:2.8,fav:['Acción','Aventura','RPG']},
 {n:'PlayStación 4',from:22,to:29,lic:350000,peak:3.8,fav:['Aventura','Acción','RPG']},
 {n:'Xcaja One',from:22,to:28,lic:300000,peak:2.6,fav:['Acción','Carreras','Deportes']},
 {n:'Ninvento Swich',from:24,to:99,lic:300000,peak:3.8,fav:['Plataformas','Ritmo','Aventura']},
 {n:'Steam Mazo',from:26,to:99,lic:150000,peak:2.2,fav:['Estrategia','RPG','Simulación']},
 {n:'PlayStación 5',from:27,to:99,lic:500000,peak:4.2,fav:['Acción','Aventura','Deportes']},
 {n:'Xcaja Series',from:27,to:99,lic:450000,peak:3.2,fav:['Acción','Carreras','Estrategia']}];
const SIZES=[{n:'Pequeño',len:12,cost:4000,t:45,m:1,min:1,off:0,bug:1},{n:'Mediano',len:22,cost:55000,t:170,m:2.2,min:3,off:0,bug:1},{n:'Grande',len:34,cost:380000,t:520,m:4,min:5,off:1,bug:2},{n:'AAA',len:48,cost:2200000,t:1400,m:7,min:8,off:2,bug:3}];
// oficinas: imagen, centro de la cuadrícula iso y escritorios (a,b) en unidades de (120px,60px)
const OFFICES=[
 {n:'Garage',cap:4,rent:0,cost:0,c:[710,700],g:[2,2],s:236,k:1},
 {n:'Oficina',cap:6,rent:4000,cost:200000,c:[620,730],g:[3,2],s:200,k:0.95},
 {n:'Estudio',cap:9,rent:15000,cost:1500000,c:[710,690],g:[3,3],s:172,k:0.86},
 {n:'Corporativo',cap:12,rent:60000,cost:12000000,c:[630,680],g:[4,3],s:152,k:0.76}];
const UPS=[{id:'m2d',n:'Motor 2D Pro',d:'+15% Gráficos',c:25},{id:'aud',n:'Kit de audio',d:'+20% Sonido',c:30},{id:'qa',n:'QA interno',d:'40% menos bugs',c:40},{id:'agil',n:'Metodologías ágiles',d:'+10% a todo',c:60},{id:'junta',n:'Sala creativa',d:'+20% Creatividad',c:70},{id:'mkt',n:'Departamento de marketing',d:'Publicidad 40% más efectiva',c:80},{id:'m3d',n:'Motor 3D',d:'+30% Gráficos (desde el año 6)',c:90,yr:6},{id:'fun',n:'Laboratorio de juego',d:'+20% Diversión',c:120,yr:8},{id:'online',n:'Servidores online',d:'+15% ventas (desde el año 12)',c:150,yr:12},{id:'ala',n:'Ampliación del estudio',d:'Tiran una pared: una fila más de escritorios y más espacio',c:110,yr:5}];
const PH=[{n:'Diseño',w:{div:['dis',1],cre:['dis',2],gra:['art',.3],son:['aud',.3]}},{n:'Producción',w:{div:['prog',1.2],cre:['dis',.4],gra:['art',1.2],son:['aud',.8]}},{n:'Pulido',w:{div:['prog',.8],cre:['dis',.2],gra:['art',.5],son:['aud',.5]}}];
const CB={'Deportes|Fútbol':3,'Lucha|Lucha libre':3,'Terror|Zombis':3,'RPG|Fantasía':3,'Simulación|Cocina':3,'Acción|Ninjas':3,'Estrategia|Medieval':3,'Aventura|Piratas':3,'Puzzle|Detectives':3,'Aventura|Mitología mexicana':3,'Ritmo|Música':3,'Simulación|Mascotas':3,'Estrategia|Espacio':3,'Simulación|Escuela':3,'Lucha|Robots':3,'Acción|Superhéroes':3,'Acción|Samuráis':3,'RPG|Cyberpunk':3,'Aventura|Vaqueros':2,'Carreras|Ciudad':2,'Plataformas|Dinosaurios':2,'Acción|Espacio':2,'Terror|Escuela':2,'Puzzle|Cocina':2,'Ritmo|Zombis':2,'Deportes|Zombis':0,'Deportes|Romance':0,'Estrategia|Romance':0,'Carreras|Cocina':0,'Terror|Mascotas':0,'Ritmo|Samuráis':0};
const CLV=['Mala','Regular','Buena','Excelente'];
const CRITICS=['Revista Pixel','GameZona','Control Total','Bit a Bit'];
const NAMES={
 es:[['Ana','Luis','Sofía','Diego','Valeria','Iván','Mariana','Héctor','Renata','Bruno','Camila','Toño','Ximena','Rafa','Lupita','Emilio','Fer','Omar','Paola','Mateo'],['Ruiz','Soto','Vega','Luna','Cruz','Ríos','Ortega','Navarro','Fuentes','Rocha','Salas','Méndez','Ibarra','Campos','Duarte','Serrano']],
 en:[['Jake','Emily','Ryan','Olivia','Mason','Chloe','Ethan','Mia','Noah','Ava','Liam','Zoe'],['Smith','Carter','Brooks','Hayes','Miller','Reed','Parker','Quinn','Walsh','Turner']],
 jp:[['Kenji','Aiko','Haruto','Yui','Sora','Rin','Takumi','Hana','Ren','Mei'],['Tanaka','Sato','Ito','Mori','Kato','Abe','Ono','Ueda']],
 kr:[['Min-jun','Ji-woo','Seo-yeon','Hyun','Da-eun','Jae','Soo-ah','Tae'],['Kim','Park','Lee','Choi','Kang','Yoon','Han']],
 fr:[['Léa','Hugo','Chloé','Louis','Manon','Jules','Inès','Théo'],['Martin','Bernard','Dubois','Moreau','Laurent','Girard']],
 de:[['Lukas','Mia','Leon','Hanna','Felix','Lena','Jonas','Emma'],['Müller','Schmidt','Weber','Fischer','Wagner','Becker']],
 pt:[['João','Ana','Pedro','Beatriz','Lucas','Larissa','Rafael','Bia'],['Silva','Souza','Costa','Santos','Oliveira','Lima']],
 pl:[['Jakub','Zofia','Kacper','Julia','Szymon','Maja','Antek','Ola'],['Nowak','Kowalski','Wójcik','Lewandowski','Zieliński']]};
const COUNTRIES=[
 {id:'MX',n:'México',nm:'es',b:{div:1.08},g:['Deportes','Lucha'],t:['Lucha libre','Fútbol','Mitología mexicana'],m:1,d:'+8% Diversión. A tu público local le encantan la lucha libre, el fútbol y la mitología mexicana.'},
 {id:'JP',n:'Japón',nm:'jp',b:{cre:1.08},g:['RPG','Puzzle'],t:['Samuráis','Ninjas','Robots'],m:1,d:'+8% Creatividad. El mercado local premia los RPG, los puzzles, ninjas, samuráis y robots.'},
 {id:'US',n:'Estados Unidos',nm:'en',b:{},g:['Acción','Deportes'],t:['Superhéroes','Vaqueros','Ciudad'],m:1.3,d:'+30% de dinero inicial. Acción, deportes, superhéroes y vaqueros venden más en casa.'},
 {id:'KR',n:'Corea del Sur',nm:'kr',b:{vel:1.1},g:['Estrategia','Ritmo'],t:['Espacio','Música','Cyberpunk'],m:1,d:'Equipo 10% más rápido. Estrategia y ritmo dominan tu mercado local.'},
 {id:'GB',n:'Reino Unido',nm:'en',b:{bug:.9},g:['Aventura','Carreras'],t:['Detectives','Medieval'],m:1.1,d:'10% menos bugs. Aventuras, carreras y detectives triunfan en casa.'},
 {id:'FR',n:'Francia',nm:'fr',b:{gra:1.08},g:['Aventura','Plataformas'],t:['Cocina','Romance','Piratas'],m:1,d:'+8% Gráficos. Al público local le gustan las aventuras, la cocina y el romance.'},
 {id:'DE',n:'Alemania',nm:'de',b:{bug:.8},g:['Simulación','Estrategia'],t:['Ciudad','Medieval'],m:1.1,d:'20% menos bugs. Simulación y estrategia son reyes en tu país.'},
 {id:'BR',n:'Brasil',nm:'pt',b:{son:1.1},g:['Ritmo','Deportes'],t:['Fútbol','Música'],m:.9,d:'+10% Sonido. Fútbol, ritmo y música venden de maravilla en casa.'},
 {id:'PL',n:'Polonia',nm:'pl',b:{cre:1.05,div:1.03},g:['RPG','Terror'],t:['Fantasía','Medieval','Cyberpunk'],m:.9,d:'+5% Creatividad y +3% Diversión. RPG de fantasía y terror, la especialidad local.'},
 {id:'AR',n:'Argentina',nm:'es',b:{fans:1.15},g:['Deportes','Aventura'],t:['Fútbol','Vaqueros'],m:.9,d:'Ganas 15% más fans. Fútbol y aventura son pasión local.'},
 {id:'ES',n:'España',nm:'es',b:{div:1.05},g:['Plataformas','Terror'],t:['Piratas','Medieval'],m:1,d:'+5% Diversión. Plataformas, terror y piratas pegan fuerte en casa.'},
 {id:'CA',n:'Canadá',nm:'en',b:{train:.8},g:['Acción','Carreras'],t:['Robots','Espacio'],m:1.05,d:'Capacitar cuesta 20% menos. Acción y carreras gustan en casa.'}];
const RIVALS=[
 {n:'Kaiju Soft',c:'JP',g:['RPG','Acción'],sk:.55},{n:'Pixel Forge',c:'US',g:['Acción','Deportes'],sk:.5},{n:'Nébula Games',c:'FR',g:['Aventura','Plataformas'],sk:.45},
 {n:'Bitwave',c:'KR',g:['Estrategia','Ritmo'],sk:.48},{n:'Red Comet',c:'PL',g:['RPG','Terror'],sk:.42},{n:'Lumen Works',c:'GB',g:['Aventura','Puzzle'],sk:.4},
 {n:'Blocky Bros',c:'DE',g:['Simulación','Puzzle'],sk:.38},{n:'Monarch Interactive',c:'US',g:['Deportes','Carreras'],sk:.6},{n:'Tlaloc Studios',c:'MX',g:['Lucha','Aventura'],sk:.36},{n:'Saudade Games',c:'BR',g:['Ritmo','Deportes'],sk:.34}];
const NA=['Súper','Mega','Turbo','Operación','Leyenda de','Crónicas de','Noche de','Pixel','Proyecto','El último','Furia de','Hiper','Neo','Reino de','Ecos de','Aventuras en'];
const NB=['','',' X',' DX',': Origen',' Deluxe',' Extremo',' Total',' Zero',' Mundial'];
const CN=['Port para otro estudio','Juego publicitario para una refresquera','Minijuego para un museo','Pruebas de QA externas','App educativa para una escuela','Animaciones para un comercial','Juego para una boda','Demo para una feria de tecnología','Advergame para una pizzería','Simulador para una aseguradora'];
const LOOK={skin:['#ffdbac','#f1c27d','#e0ac69','#c68642','#8d5524','#5c3a1e'],hair:['#1b1410','#4a2c17','#8b5a2b','#d6b04c','#e8e1d4','#c23b2b','#7d3fa0','#2f9be0','#3aa65a','#ff5fa8'],shirt:['#2f9be0','#ff5fa8','#3aa65a','#ffb020','#6a5acd','#ef6c33','#3d3d46','#e0483e','#f3f0ff','#2fd4c4'],hairStyle:['Corto','Largo','Chongo','Mohicano','Rapado','Afro','Coletas','Rizado'],acc:['Nada','Lentes','Gorra','Audífonos','Barba','Bigote','Lentes transparentes']};
const DIFF=[{n:'Relajado',m:90000,d:'Más dinero y rivales más lentos.'},{n:'Normal',m:45000,d:'La experiencia pensada.'},{n:'Hardcore',m:20000,d:'Poco dinero y rivales feroces.'}];
const SPEC={prog:{n:'Programador(a)',st:{prog:34,dis:20,art:16,aud:16}},dis:{n:'Diseñador(a)',st:{prog:18,dis:36,art:18,aud:16}},art:{n:'Artista',st:{prog:16,dis:20,art:36,aud:16}},aud:{n:'Músico(a)',st:{prog:16,dis:22,art:16,aud:34}}};
const AWARD_PRIZE={goty:120000,cat:40000};
// ---- v3: decisiones, equipo, metas ----
const FOCUS=[[['div','Mecánicas','Más Diversión'],['cre','Historia y mundo','Más Creatividad'],['bal','Balanceado','Reparte parejo']],
 [['gra','Gráficos','Más Gráficos'],['son','Sonido','Más Sonido'],['div','Jugabilidad','Más Diversión'],['bal','Balanceado','Reparte parejo']],
 [['bug','Cazar bugs','Elimina el doble de bugs, suma menos puntos'],['pol','Pulir detalles','Suma más puntos, quita menos bugs'],['bal','Balanceado','Un poco de todo']]];
const PHASE_KEY=[['dis','Diseño'],['art','Arte'],['prog','Programación']];
const RANKS=[[0,'Junior'],[300,'Semi senior'],[900,'Senior'],[2000,'Leyenda']];
const ENGINE=[{n:'Motor propio v1',rp:60,c:50000,yr:3,d:'+8% a todo y 10% menos bugs'},{n:'Motor propio v2',rp:150,c:600000,yr:8,d:'+16% a todo y 20% menos bugs'},{n:'Motor propio v3',rp:300,c:6000000,yr:15,d:'+24% a todo y 30% menos bugs'}];
const CONSOLE_TIERS=[{n:'Básica',c:25000000,p:1.6,d:'Barata de fabricar, mercado modesto.'},{n:'Potente',c:60000000,p:2.6,d:'Equilibrada, buen mercado.'},{n:'Bestia',c:150000000,p:3.8,d:'La más poderosa del mundo.'}];
const COVERS={'Espacio':0,'Fantasía':1,'Fútbol':2,'Ninjas':3,'Zombis':4,'Lucha libre':5,'Piratas':6,'Cocina':7,'Robots':8,'Detectives':9,'Mascotas':10,'Dinosaurios':11,'Escuela':12,'Medieval':13,'Música':14,'Mitología mexicana':15,'Romance':16,'Ciudad':17,'Vaqueros':18,'Samuráis':19,'Superhéroes':20,'Cyberpunk':21};
const GENRE_COL={'Acción':'#ff5a4e','Aventura':'#3aa65a','Puzzle':'#2fd4c4','Deportes':'#2f9be0','Plataformas':'#ffb020','RPG':'#7d3fa0','Simulación':'#8bc34a','Carreras':'#ef6c33','Lucha':'#e0483e','Ritmo':'#ff5fa8','Estrategia':'#5b6abf','Terror':'#3d3d46'};
const ACH=[
 {id:'first',n:'Hola, mundo',d:'Lanza tu primer juego.',f:S=>S.games.length>=1},
 {id:'s30',n:'Aclamado',d:'Saca un juego con 30/40 o más.',f:S=>S.games.some(g=>g.total>=30)},
 {id:'s36',n:'Obra maestra',d:'Saca un juego con 36/40 o más.',f:S=>S.games.some(g=>g.total>=36)},
 {id:'s40',n:'Perfección',d:'Saca un juego con 40/40.',f:S=>S.games.some(g=>g.total>=40)},
 {id:'m1',n:'Millonario',d:'Junta $1M.',f:S=>S.money>=1e6},
 {id:'m100',n:'Imperio',d:'Junta $100M.',f:S=>S.money>=1e8},
 {id:'team5',n:'Equipo',d:'Ten 5 personas en el estudio.',f:S=>S.staff.length>=5},
 {id:'move',n:'Adiós garage',d:'Múdate a una oficina.',f:S=>S.office>=1},
 {id:'hq',n:'Rascacielos',d:'Llega al corporativo.',f:S=>S.office>=3},
 {id:'goty',n:'Juego del Año',d:'Gana el Juego del Año.',f:S=>S.games.some(g=>g.goty)},
 {id:'tro10',n:'Vitrina llena',d:'Junta 10 trofeos.',f:S=>S.trophies.length>=10},
 {id:'fr3',n:'Franquicia',d:'Saca la tercera entrega de una saga.',f:S=>S.games.some(g=>g.num>=3)},
 {id:'fans1m',n:'Fenómeno',d:'Llega a 1M de fans.',f:S=>S.fans>=1e6},
 {id:'aaa',n:'Triple A',d:'Lanza un juego AAA.',f:S=>S.games.some(g=>g.size==='AAA')},
 {id:'combo5',n:'Alquimista',d:'Descubre 5 combinaciones excelentes.',f:S=>Object.values(S.disc).filter(v=>v===3).length>=5},
 {id:'engine',n:'Tecnología propia',d:'Crea tu propio motor.',f:S=>S.engine>=1},
 {id:'console',n:'Fabricante',d:'Lanza tu propia consola.',f:S=>!!S.console},
 {id:'top1',n:'Número uno',d:'Pon un juego en el #1 de ventas.',f:S=>S.top1},
 {id:'rank1',n:'La más grande',d:'Sé el estudio con más fans.',f:S=>S.rank1},
 {id:'survive',n:'Sobreviviente',d:'Sal de dos meses en números rojos.',f:S=>S.survived}];
const TIPS=[
 {id:'t1',f:S=>!S.proj&&!S.con&&!S.games.length,t:'Toca <b>+ Juego</b> para crear tu primer juego. Empieza con uno <b>Pequeño</b>: es barato y lo puedes hacer tú solo.'},
 {id:'t2',f:S=>S.proj&&!S.games.length,t:'El desarrollo tiene 3 etapas. En cada una repartes el esfuerzo con las barras: cada género tiene su receta ideal y la vas descubriendo. En <b>Decisiones</b> puedes hacer playtest, ampliar, recortar o contratar ayuda.'},
 {id:'t3',f:S=>S.games.length===1,t:'Tu juego vende cada semana durante unos 4 meses. Revisa <b>Mercado</b> para ver el top de ventas y a tus rivales.'},
 {id:'t4',f:S=>S.games.length>=1&&S.staff.length===1&&S.money>50000,t:'Ya puedes contratar. En <b>Equipo</b> hay candidatos nuevos cada mes; un buen equipo te deja hacer juegos más grandes.'},
 {id:'t5',f:S=>S.rp>=20,t:'Juntaste <b>ideas</b>. Úsalas en <b>Ideas</b> para desbloquear géneros, temas y mejoras.'},
 {id:'t6',f:S=>S.staff.some(p=>(p.en??100)<35),t:'Alguien de tu equipo está agotado y rinde menos. Mándalo de <b>vacaciones</b> desde Equipo o tocándolo en la oficina.'}];
const MIDEV=[
 {id:'loca',t:p=>`${p} propone una mecánica loca que nadie ha intentado.`,a:['Va, hagámoslo','Mejor no'],d:'Más creatividad, pero más bugs y una semana extra.'},
 {id:'rehacer',t:p=>`${p} quiere rehacer los gráficos desde cero porque "se pueden ver mucho mejor".`,a:['Adelante','No hay tiempo'],d:'Muchos más gráficos, pero dos semanas extra.'},
 {id:'crunch',t:()=>'Se acerca la fecha y el juego va justo. ¿Le piden horas extra al equipo?',a:['Horas extra','Ritmo normal'],d:'El equipo produce 30% más, pero se cansa el doble.'},
 {id:'filtra',t:()=>'Se filtraron capturas del juego y la gente está hablando.',a:['Aprovechar','Desmentir'],d:'Aprovechar cuesta media campaña y sube mucho el hype.'},
 {id:'revista',t:()=>'Una revista quiere una demo exclusiva para su portada.',a:['Hacer la demo','Rechazar'],d:'Más hype, pero una semana extra de trabajo.'}];

// ---- Easter egg: Kéltis ----
const KEL_G='Musical narrativo',KEL_T='Gira musical',EXCL=[KEL_G,KEL_T];
GENRES.push([KEL_G,999,[1,1.5,.8,1.7]]);THEMES.push([KEL_T,999]);
Object.assign(CB,{'Musical narrativo|Gira musical':3,'Musical narrativo|Música':3,'Musical narrativo|Romance':2,'Musical narrativo|Fantasía':2,'Ritmo|Gira musical':3,'Aventura|Gira musical':2,'Terror|Gira musical':0});
COVERS[KEL_T]=22;COVERS['Kéltis']=22;GENRE_COL[KEL_G]='#ffd23f';
ACH.push({id:'keltis',n:'La leyenda',d:'Gana 3 GOTY y contrata a Kéltis.',f:S=>S.staff.some(p=>p.kel)});
TIPS.push({id:'tk',f:S=>S.staff.some(p=>p.kel),t:'¡Kéltis está en tu equipo! Mientras se quede, puedes hacer juegos del género <b>Musical narrativo</b> y con el tema <b>Gira musical</b>. Juntos son una combinación excelente.'});
// ---- v4: marketing, post-lanzamiento, decoración, final del juego ----
const MKT=[{id:'ads',n:'Anuncios',d:'+12 a 20% de hype. Se puede repetir.',k:1,h:[12,20],rep:1},
 {id:'trailer',n:'Tráiler',d:'+22 a 28% de hype. Desde la fase de Producción.',k:1.6,h:[22,28],ph:1},
 {id:'infl',n:'Influencers',d:'+12 a 18% de hype y fans nuevos.',k:1.2,h:[12,18],fans:1},
 {id:'demo',n:'Demo gratis',d:'+8 a 12% de hype. Si el juego va bien la crítica lo nota; si va mal, también.',k:.8,h:[8,12],ph:1},
 {id:'event',n:'Evento de lanzamiento',d:'+30 a 40% de hype y arranque de ventas más fuerte. Solo en el último mes.',k:2.5,h:[30,40],late:1}];
const DECOR=[{id:'plant',n:'Planta monstera',c:3000,d:'+3% Creatividad'},
 {id:'coffee',n:'Barra de café',c:8000,d:'El equipo recupera energía 25% más rápido'},
 {id:'sofa',n:'Sillón',c:15000,d:'El equipo se cansa 20% menos'},
 {id:'arcade',n:'Arcade',c:30000,d:'+5% Diversión'},
 {id:'vend',n:'Máquina de snacks',c:20000,d:'+3% velocidad de trabajo'},
 {id:'troph',n:'Vitrina de trofeos',c:60000,d:'+5% fans en cada juego'}];
// dónde va cada decoración en cada oficina: [x, y base, ancho]
const DECOR_POS=[[[72,628,120],[1200,640,140],[269,583,135],[1328,628,105],[996,443,110],[389,471,115]],[[78,643,114],[1253,559,133],[272,798,128],[1136,792,100],[973,475,104],[358,493,109]],[[75,592,103],[1288,498,120],[315,775,116],[1129,764,90],[1000,438,95],[384,455,99]],[[75,588,102],[1270,480,119],[254,742,115],[1131,761,89],[986,398,94],[387,423,98]]];
const ESPORT_G=['Lucha','Deportes','Estrategia','Carreras','Acción'];
ACH.push({id:'patch',n:'Parcheado',d:'Lanza un parche para uno de tus juegos.',f:S=>S.games.some(g=>g.patched)},
 {id:'dlc',n:'Más contenido',d:'Lanza una expansión.',f:S=>S.games.some(g=>g.dlc)},
 {id:'rem',n:'Clásico renovado',d:'Lanza un remaster.',f:S=>S.games.some(g=>g.rem)},
 {id:'ipo',n:'Campana de apertura',d:'Sal a la bolsa.',f:S=>!!S.ipo},
 {id:'buy',n:'Adquisición',d:'Compra un estudio rival.',f:S=>S.rivals.some(r=>r.owned)},
 {id:'esport',n:'Espectáculo',d:'Crea una liga de esports.',f:S=>(S.leagues||[]).length>0},
 {id:'decor',n:'Decorador',d:'Compra toda la decoración.',f:S=>DECOR.every(d=>(S.decor||{})[d.id])});
// ---- v5: nombres parodia, reseñas, desarrollo, tutorial ----
RIVALS.length=0;RIVALS.push(
 {n:'Ninvento',c:'JP',g:['Plataformas','Aventura'],sk:.6},{n:'Sany Interactive',c:'JP',g:['Acción','Carreras'],sk:.55},
 {n:'Electronic Farts',c:'US',g:['Deportes','Carreras'],sk:.55},{n:'Rockstarr Games',c:'GB',g:['Acción','Aventura'],sk:.52},
 {n:'Yubisoft',c:'FR',g:['Aventura','Acción'],sk:.48},{n:'Kapcom',c:'JP',g:['Lucha','Terror'],sk:.5},
 {n:'CD Projekt Rojo',c:'PL',g:['RPG','Terror'],sk:.45},{n:'Square Inix',c:'JP',g:['RPG','Estrategia'],sk:.5},
 {n:'Blizzarrd',c:'US',g:['Estrategia','RPG'],sk:.47},{n:'Konomi',c:'JP',g:['Deportes','Terror'],sk:.42},
 {n:'Nexxon',c:'KR',g:['Estrategia','Ritmo'],sk:.4},{n:'Lienso Games',c:'MX',g:['Aventura','Lucha'],sk:.36});
const RTITLES={'Acción':['Call of Doodie','Halo-Halo','God of Guerra','Metal Gear Sólido','Devil May Llorar','Bayonetita','Doom Eterno'],
 'Aventura':['La Leyenda de Selda','The Last of Nos','Tumba Raider','Uncharteado','Grand Theft Burro','Red Dead Revólver','Assassin\'s Credo'],
 'Puzzle':['Tetrix','Portál','Candy Crash','Lemmingos','Profesor Laytón','Puyo Puyazo'],
 'Deportes':['FIFO','Madín NFL','NBA 2Kilos','Tony Jok Pro Skater','Güi Sports','Rocket Liga'],
 'Plataformas':['Super Mairo Bros','Sonik Turbo','Crash Bandicuto','Celestia','Hollow Caballero','Cuphed','Kirbo'],
 'RPG':['Final Fantasma','Dragón Cuesta','Pokémán','Elden Anillo','The Bruja','Skyrimo','Persona Non Grata'],
 'Simulación':['Los Simios','Animal Crusin','Stardew Pueblo','Ciudades Horizonte','Minecrafteo','Goat Simulador'],
 'Carreras':['Mario Kartón','Gran Turismeo','Need for Spid','Forza Horizonte','Quemazón Paraíso'],
 'Lucha':['Street Fajador','Mortal Kombatazo','Tekkén','Smash Hermanos','King of Fajadores'],
 'Ritmo':['Guitar Héroe','Dance Dance Revolución','Beat Sablazo','Rock Banda','Just Bailar'],
 'Estrategia':['StarCrafteo','Age of Imperios','Civilizaciones','Clash Royal','League of Leyendos'],
 'Terror':['Resident Evilio','Silent Colina','Cinco Noches con Fredo','Dead Espacio','Bloodborno','Amnesia Total']};
const RSUF=['',' 2',' 3',' 4',' IV',' Remix',' Ultra',' Origins',' Reloaded',' Wild'];
// gente famosilla de la industria (parodia), con su especialidad
const FAMOUS=[['Hideo Kojama','dis'],['Shigeru Miyamota','dis'],['Todd Howerd','dis'],['Tim Schafter','dis'],['Hidetaka Miyasaki','dis'],['Sid Meyer','dis'],['Will Wrigth','dis'],['Masahiro Sakuray','dis'],['Yoko Tarro','dis'],['Amy Henning','dis'],
 ['John Carmak','prog'],['Satoru Iwatta','prog'],['Gabe Newel','prog'],['Jonathan Blo','prog'],['Markus Pérsson','prog'],
 ['Yoshitaka Amanno','art'],['Akira Toriyama-ish','art'],['Ed Bun','art'],['Jade Raimundo','art'],['Yoji Shinkagua','art'],
 ['Koji Kondoh','aud'],['Nobuo Uematzu','aud'],['Yoko Shimomurra','aud'],['Mick Gordón','aud'],['Lena Rain','aud'],['Toby Fax','aud'],['Darren Corb','aud']];
CRITICS.length=0;CRITICS.push('IGM','GameSpotted','Famitzú','Polígono');
// reseñas: frases por rango de calificación
const REV={hi:['Una joya que vas a recordar por años.','Imprescindible. Así se hacen los videojuegos.','Pocas veces un juego se siente tan redondo.','Nos tuvo despiertos hasta las 4 a.m.'],
 mid:['Cumple, divierte y no se complica.','Tiene momentos brillantes, aunque no todo está al mismo nivel.','Un buen rato garantizado.','Sólido, sin sorpresas.'],
 lo:['Se nota la prisa.','Hay una buena idea enterrada bajo muchos problemas.','Difícil de recomendar a precio completo.','Ni los fans más fieles lo van a salvar.'],
 sub:{div:['la jugabilidad engancha','es divertidísimo de jugar','el gameplay se siente plano'],cre:['el mundo tiene personalidad','la historia sorprende','la historia no despega'],gra:['se ve espectacular','el arte es precioso','visualmente se queda corto'],son:['la música es una chulada','el sonido envuelve','el audio pasa sin pena ni gloria']},
 bug:['Los bugs arruinan la experiencia.','Ojo: llega con varios errores.'],combo:['La mezcla de género y tema es genial.','La combinación de género y tema no termina de cuajar.']};
// decisiones durante el desarrollo
const DEVACT=[{id:'test',n:'Playtest con jugadores',d:'Te dice cómo va el juego y quita 30% de los bugs. Una vez por fase.',c:.6,w:0},
 {id:'more',n:'Ampliar contenido',d:'+2 semanas y +8% de calidad. Máximo 2 veces.',c:.8,w:2},
 {id:'cut',n:'Recortar contenido',d:'−2 semanas y −8% de calidad. Útil si vas tarde o sin dinero.',c:0,w:-2},
 {id:'free',n:'Contratar freelance',d:'Una persona extra trabaja 4 semanas en el juego.',c:1.2,w:0},
 {id:'pizza',n:'Pizza para el equipo',d:'Todos recuperan 25% de energía.',c:.15,w:0},
 {id:'crunch',n:'Horas extra',d:'Producción 30% más rápida, pero el equipo se cansa el doble. Se puede apagar.',c:0,w:0}];
MIDEV.push(
 {id:'tester',t:()=>'Los primeros testers dicen que el juego es "muy difícil".',a:['Bajar la dificultad','Así es el juego'],d:'Bajarla suma diversión pero le quita creatividad.'},
 {id:'creep',t:p=>`${p} quiere meter un modo multijugador "rapidito".`,a:['Meterlo','Concentrarnos'],d:'Más diversión y más ventas, pero tres semanas extra y bugs.'},
 {id:'rival',t:()=>'Un estudio rival anunció un juego muy parecido al tuyo.',a:['Adelantar el lanzamiento','Ignorarlo'],d:'Adelantar quita dos semanas pero baja la calidad.'},
 {id:'musica',t:p=>`${p} compuso un tema principal que se te pega todo el día.`,a:['Usarlo de himno','Seguir con el plan'],d:'Más sonido y algo de hype, una semana extra.'});
// tutorial: pestañas que se van abriendo
const TABS=[{id:'new',n:'Juego',d:'Aquí creas tus juegos: eliges género, tema, plataforma y tamaño.'},
 {id:'cat',n:'Catálogo',d:'Tus juegos lanzados, sus ventas, reseñas y premios. También puedes sacar parches, expansiones y remasters.',f:S=>S.games.length>=1},
 {id:'mkt',n:'Mercado',d:'El top de ventas, las tendencias del año y tus rivales. Revísalo antes de elegir qué hacer.',f:S=>S.games.length>=1},
 {id:'team',n:'Equipo',d:'Contrata gente, capacítala y mándala de vacaciones. Cada mes llegan candidatos nuevos, ¡a veces gente famosa!',f:S=>S.games.length>=2||S.money>60000},
 {id:'res',n:'Ideas',d:'Gasta tus ideas en géneros, temas y mejoras para el estudio.',f:S=>S.rp>=15},
 {id:'off',n:'Estudio',d:'Mudanzas, decoración, consola propia y todo lo grande del final del juego.',f:S=>S.games.length>=3||S.money>150000}];

// ---- v5: desarrollo a fondo ----
// 9 áreas en 3 fases (estilo Game Dev Tycoon). k = puntos que genera; st = stat que usa
const AREAS=[[{id:'eng',n:'Motor',i:'⚙️',k:'gra',st:'prog'},{id:'gpl',n:'Jugabilidad',i:'🎮',k:'div',st:'dis'},{id:'sto',n:'Historia',i:'📖',k:'cre',st:'dis'}],
 [{id:'dia',n:'Diálogos',i:'💬',k:'cre',st:'dis'},{id:'lvl',n:'Diseño de niveles',i:'🗺️',k:'div',st:'dis'},{id:'ai',n:'Inteligencia artificial',i:'🤖',k:'div',st:'prog'}],
 [{id:'wld',n:'Diseño del mundo',i:'🌍',k:'cre',st:'art'},{id:'gfx',n:'Gráficos',i:'🖼️',k:'gra',st:'art'},{id:'snd',n:'Sonido',i:'🔊',k:'son',st:'aud'}]];
// importancia de cada área por género (0 a 1), en el orden de AREAS aplanado
const AREA_W={'Acción':[.9,1,.3,.3,.9,.9,.5,.9,.6],'Aventura':[.5,.6,1,1,.6,.4,1,.7,.6],'Puzzle':[.3,1,.3,.2,1,.6,.3,.5,.6],'Deportes':[.9,1,.1,.2,.6,1,.4,.9,.6],
 'Plataformas':[.6,1,.4,.2,1,.6,.6,.8,.7],'RPG':[.5,.7,1,1,.7,.6,1,.6,.6],'Simulación':[.8,1,.3,.3,.6,1,.7,.6,.4],'Carreras':[1,.9,.1,.1,.8,.8,.5,1,.7],
 'Lucha':[.8,1,.3,.3,.6,1,.3,.9,.7],'Ritmo':[.4,.9,.2,.2,.8,.3,.4,.7,1],'Estrategia':[.6,.9,.6,.4,.7,1,.7,.5,.4],'Terror':[.7,.6,.8,.6,.8,.7,.8,.8,1],
 'Musical narrativo':[.3,.6,1,.9,.5,.3,.7,.7,1],'Roguelike':[.7,1,.3,.2,1,.9,.4,.6,.6]};
// prestigio para el Juego del Año: a la crítica le cuesta premiar ciertos géneros
const GOTY_P={'RPG':1.14,'Aventura':1.12,'Acción':1.08,'Estrategia':1.03,'Terror':1.02,'Plataformas':1,'Musical narrativo':1,'Roguelike':.98,'Lucha':.93,'Carreras':.9,'Simulación':.88,'Deportes':.86,'Puzzle':.84,'Ritmo':.8};
// tipo de gráficos: tech = nivel tecnológico; yr = desde qué año se puede investigar
const GFX=[{id:'txt',n:'Texto',tech:0,yr:1,rp:0,c:0,w:-2},{id:'2d',n:'2D',tech:1,yr:1,rp:0,c:.1,w:0},{id:'25d',n:'2.5D',tech:2,yr:6,rp:40,c:.25,w:1},{id:'3d',n:'3D',tech:3,yr:10,rp:90,c:.5,w:2},{id:'3dr',n:'3D realista',tech:5,yr:18,rp:200,c:1,w:4}];
// funciones del juego: a = área que potencia, tech = suma tecnología, g = géneros que la aman
const FEAT=[{id:'save',n:'Guardar en cualquier lado',a:'gpl',tech:0,yr:1,rp:8,c:.05,w:0,g:['RPG','Aventura','Estrategia']},
 {id:'fis',n:'Física',a:'eng',tech:1,yr:3,rp:25,c:.15,w:1,g:['Carreras','Plataformas','Acción','Deportes']},
 {id:'stereo',n:'Sonido estéreo',a:'snd',tech:1,yr:3,rp:20,c:.08,w:0,g:['Ritmo','Terror','Carreras']},
 {id:'dial',n:'Diálogos ramificados',a:'dia',tech:0,yr:4,rp:30,c:.12,w:1,g:['RPG','Aventura','Musical narrativo']},
 {id:'tree',n:'Árbol de habilidades',a:'gpl',tech:0,yr:5,rp:35,c:.12,w:1,g:['RPG','Acción','Roguelike']},
 {id:'ilum',n:'Iluminación dinámica',a:'gfx',tech:1,yr:7,rp:50,c:.2,w:1,g:['Terror','Aventura','Acción']},
 {id:'cine',n:'Cinemáticas',a:'sto',tech:1,yr:8,rp:50,c:.25,w:2,g:['Aventura','RPG','Acción']},
 {id:'orq',n:'Banda sonora orquestal',a:'snd',tech:1,yr:9,rp:60,c:.25,w:1,g:['RPG','Aventura','Estrategia']},
 {id:'ia2',n:'IA avanzada',a:'ai',tech:1,yr:9,rp:70,c:.2,w:1,g:['Estrategia','Deportes','Lucha']},
 {id:'shad',n:'Shaders',a:'gfx',tech:2,yr:12,rp:90,c:.3,w:1,g:['Acción','Carreras','Aventura']},
 {id:'mp',n:'Multijugador en línea',a:'gpl',tech:1,yr:12,rp:100,c:.35,w:3,g:['Acción','Deportes','Lucha','Estrategia','Carreras']},
 {id:'voz',n:'Actuación de voz',a:'dia',tech:1,yr:13,rp:80,c:.3,w:1,g:['Aventura','RPG','Terror']},
 {id:'open',n:'Mundo abierto',a:'wld',tech:2,yr:15,rp:140,c:.6,w:4,g:['RPG','Aventura','Acción']},
 {id:'surr',n:'Sonido envolvente',a:'snd',tech:1,yr:16,rp:90,c:.2,w:1,g:['Terror','Carreras','Ritmo']},
 {id:'hdr',n:'HDR',a:'gfx',tech:2,yr:20,rp:160,c:.35,w:1,g:['Aventura','Carreras','Acción']},
 {id:'ray',n:'Trazado de rayos',a:'eng',tech:3,yr:25,rp:260,c:.6,w:2,g:['Acción','Carreras','Terror']}];
// tecnología que el público espera según el año
const TECH_EXP=y=>Math.max(1,Math.round(.55*y));
// tipografía de portada por tema (si no hay, por género)
const TSTYLE={'Espacio':['Audiowide','#bfe8ff'],'Fantasía':['Cinzel Decorative','#ffe9a8'],'Fútbol':['Russo One','#ffffff'],'Ninjas':['Shojumaru','#ffffff'],'Zombis':['Creepster','#9cff6b'],'Lucha libre':['Bangers','#ffd23f'],
 'Piratas':['Pirata One','#ffe1a1'],'Cocina':['Lobster','#fff3d6'],'Robots':['Audiowide','#c9ffef'],'Detectives':['Special Elite','#f3eacb'],'Mascotas':['Fredoka','#fff6c2'],'Dinosaurios':['Luckiest Guy','#ffcf6b'],
 'Escuela':['Fredoka','#ffffff'],'Medieval':['Cinzel Decorative','#ffd98a'],'Música':['Monoton','#ff8ad8'],'Mitología mexicana':['Luckiest Guy','#ffd23f'],'Romance':['Lobster','#ffd1e3'],'Ciudad':['Russo One','#e6f7ff'],
 'Vaqueros':['Rye','#ffe0a3'],'Samuráis':['Shojumaru','#ffe3e3'],'Superhéroes':['Bangers','#fff27a'],'Cyberpunk':['Orbitron','#5ff6ff'],'Gira musical':['Monoton','#ffd23f'],'Kéltis':['Monoton','#ffd23f']};
const GSTYLE={'Terror':['Creepster','#ff6b6b'],'Carreras':['Racing Sans One','#ffffff'],'Estrategia':['Cinzel Decorative','#ffe9a8'],'Ritmo':['Monoton','#ff8ad8'],'Lucha':['Bangers','#ffd23f'],'Puzzle':['Fredoka','#ffffff']};
const COVER_FONTS=['Audiowide','Cinzel Decorative','Russo One','Shojumaru','Creepster','Bangers','Pirata One','Lobster','Special Elite','Fredoka','Luckiest Guy','Monoton','Rye','Orbitron','Racing Sans One'];
// personajes secretos
const EGGS=[{id:'reggie',n:'Don Reggie',d:'El ejecutivo más carismático de la industria. Su cuerpo está listo.',how:'Renta el stand grande de la GameExpo 3 veces.',look:{skin:'#c68642',hair:'#1b1410',shirt:'#1d2a4a',hs:0,acc:0,mst:0,blz:0,suit:1},sp:'dis',perk:'El marketing rinde 50% más y desbloquea la Conferencia legendaria.'},
 {id:'glitch',n:'La Glitchera',d:'Speedrunner y leyenda del QA. Encuentra bugs que nadie más ve.',how:'Lanza 4 juegos sin ningún bug.',look:{skin:'#f1c27d',hair:'#7d3fa0',shirt:'#2fd4c4',hs:6,acc:2,mst:0,blz:0},sp:'prog',perk:'Ningún bug oculto se te escapa y desbloquea el género Roguelike.'}];
GENRES.push(['Roguelike',999,[1.4,1,.8,.8]]);EXCL.push('Roguelike');GENRE_COL['Roguelike']='#8e44ad';
Object.assign(CB,{'Roguelike|Fantasía':3,'Roguelike|Espacio':2,'Roguelike|Medieval':2,'Roguelike|Zombis':2,'Roguelike|Cocina':0,'Roguelike|Romance':0});
MKT.push({id:'conf',n:'Conferencia legendaria',d:'Solo con Don Reggie: +45 a 55% de hype.',k:2,h:[45,55],egg:'reggie'});
ACH.push({id:'reggie',n:'Mi cuerpo está listo',d:'Contrata a Don Reggie.',f:S=>S.staff.some(p=>p.egg==='reggie')},
 {id:'glitch',n:'Any%',d:'Contrata a La Glitchera.',f:S=>S.staff.some(p=>p.egg==='glitch')},
 {id:'flop',n:'Fracaso épico',d:'Saca un juego con 12/40 o menos.',f:S=>S.games.some(g=>g.total<=12)},
 {id:'worst',n:'Premio al peor',d:'Gana el Peor Juego del Año.',f:S=>!!S.worst},
 {id:'goty3',n:'Trilogía dorada',d:'Gana 3 Juegos del Año.',f:S=>S.games.filter(g=>g.goty).length>=3},
 {id:'g3d',n:'Tercera dimensión',d:'Lanza un juego en 3D.',f:S=>S.games.some(g=>g.gfx==='3d'||g.gfx==='3dr')},
 {id:'open',n:'Sin límites',d:'Lanza un juego de mundo abierto.',f:S=>S.games.some(g=>(g.feat||[]).includes('open'))},
 {id:'recipe',n:'La receta perfecta',d:'Reparte el esfuerzo de forma ideal en las 3 fases.',f:S=>S.games.some(g=>g.align>=.97)},
 {id:'lic5',n:'Multiplataforma',d:'Ten licencia para 5 consolas.',f:S=>Object.keys(S.lic||{}).length>=5},
 {id:'mp',n:'En línea',d:'Lanza un juego con multijugador en línea.',f:S=>S.games.some(g=>(g.feat||[]).includes('mp'))},
 {id:'clean',n:'Cero bugs',d:'Lanza un juego sin bugs.',f:S=>S.games.some(g=>g.me&&g.bugs===0&&!g.rem)},
 {id:'fam',n:'Fichaje estelar',d:'Contrata a alguien famoso.',f:S=>S.staff.some(p=>p.fam)},
 {id:'loyal',n:'Lealtad',d:'Ten a alguien 10 años en tu estudio.',f:S=>S.staff.some(p=>!p.founder&&p.since!=null&&S.w-p.since>=480)},
 {id:'trend',n:'Surfeando la ola',d:'Lanza un juego del género de moda.',f:S=>S.games.some(g=>g.trendy)},
 {id:'goty_hard',n:'Contra todo pronóstico',d:'Gana el Juego del Año con un Puzzle, Ritmo o Deportes.',f:S=>S.games.some(g=>g.goty&&['Puzzle','Ritmo','Deportes'].includes(g.genre))});
TIPS.push({id:'tmove',f:S=>S.office<3&&S.staff.length>=OFFICES[S.office].cap&&S.money>OFFICES[S.office+1].cost*1.6,t:'Tu equipo ya no cabe y el dinero alcanza: es buen momento para <b>mudarte</b> desde la pestaña Estudio.'},
 {id:'ten',f:S=>S.staff.some(p=>(p.en??100)<20),t:'Hay gente al borde del colapso. Con poca energía rinden la mitad, meten más bugs, se enferman y hasta renuncian. Usa <b>vacaciones</b> o <b>pizza</b>.'});
// ---- v6: guía, motor y consola a fondo ----
const GUIDE=[
 ['🎮','Hacer un juego','Elige género, tema, plataforma, gráficos, funciones y tamaño. La combinación género + tema importa mucho: la libreta del Catálogo guarda las que ya probaste. Cada plataforma pide una licencia que se paga una sola vez.'],
 ['🎚️','Las 3 etapas','Cada juego pasa por 3 etapas y en cada una repartes el esfuerzo con barras (motor, jugabilidad, historia, diálogos, niveles, IA, mundo, gráficos y sonido). Cada género tiene su receta ideal. Después de cada lanzamiento aprendes algo de esa receta y se marca con ★ o ↓.'],
 ['🧪','Decisiones','Durante el desarrollo puedes hacer playtest (te dice cómo va y quita bugs), ampliar o recortar contenido, contratar un freelance, comprar pizza o activar horas extra. Ojo: hay bugs ocultos que solo aparecen tras el lanzamiento o con playtest.'],
 ['🖥️','Tecnología','Investiga gráficos (2.5D, 3D…) y funciones (física, shaders, mundo abierto…) en Ideas. El público espera más tecnología cada año: si te quedas atrás, la crítica lo nota. Las funciones con ★ les encantan al género que elegiste.'],
 ['🩹','Parche','Si un juego salió con más de 2 bugs, en el Catálogo aparece "Parche". Tu equipo trabaja 2 semanas: se borran los bugs, el juego vende 12% más el resto de su vida y ganas algunos fans. Solo mientras siga en tiendas.'],
 ['📦','Expansión (DLC)','Es contenido nuevo que se vende aparte de un juego que ya salió. Aparece si el juego tiene 24/40 o más y lleva al menos 3 semanas en tiendas. Tu equipo trabaja 6 semanas y la expansión vende durante 10 semanas: más ventas si el juego original fue bueno y tiene muchos fans. Una por juego.'],
 ['✨','Remaster','A partir de 5 años después, un juego con 24/40 o más se puede rehacer. Es un proyecto completo: eliges tamaño (incluso AAA), plataforma y tecnología nueva, cuesta 40% menos y dura menos. Arranca con hype de los fans viejos, pero no compite por el Juego del Año: tiene su propia categoría.'],
 ['📣','Marketing','El hype multiplica las ventas del lanzamiento. Anuncios, tráiler, influencers, demo y evento de lanzamiento. La demo es arriesgada: si el juego va mal, la crítica lo nota.'],
 ['🔋','Equipo y energía','Trabajar cansa. Con poca energía tu equipo rinde menos y mete más bugs; agotado se enferma y hasta renuncia. Usa vacaciones (Equipo) o pizza. Los sueldos no siempre reflejan qué tan bueno es alguien: revisa las stats.'],
 ['🏆','Premios y GameExpo','Cada fin de año hay ceremonia con muchas categorías, incluido el Peor Juego del Año. A la crítica le cuesta premiar Puzzle, Ritmo y Deportes como Juego del Año. A mitad de año está la GameExpo: si rentas stand, das una conferencia y el público reacciona.'],
 ['⚙️','Motor propio','En Ideas diseñas tu motor: eliges qué funciones integrar y una herramienta. Las funciones integradas cuestan la mitad, tardan menos y suben la calidad. Cada versión es un proyecto con 3 etapas y algún problema técnico en medio.'],
 ['🕹️','Consola propia','Desde el año 10 y con estudio grande puedes fabricar consola: eliges potencia, mando y precio, pasas por diseño, prototipo y fábrica, y decides si sale con un juego exclusivo. Tus juegos venden más ahí y cobras regalías a los rivales. Después puedes sacar un modelo Slim.'],
 ['🏢','Crecer','Múdate cuando el equipo ya no quepa y el dinero alcance. Decora la oficina (y acomoda los muebles a tu gusto) y mira cómo se llena con tus mejoras. Si te falta dinero, el banco presta.']];
const ENG_TOOLS=[{id:'editor',n:'Editor de niveles',d:'Tus juegos tardan 10% menos.'},{id:'qa',n:'Herramientas de QA',d:'20% menos bugs y menos bugs ocultos.'},{id:'port',n:'Exportador multiplataforma',d:'Las licencias de consola cuestan 25% menos.'},{id:'mocap',n:'Captura de movimiento',d:'+6% a Gráficos en todos tus juegos.'}];
const CTRL=[{id:'clas',n:'Clásico',d:'Seguro: le gusta a todos.',pm:1,fav:[]},{id:'mov',n:'Sensor de movimiento',d:'Arrasa con el público casual: deportes y ritmo.',pm:1.15,fav:['Deportes','Ritmo']},{id:'tact',n:'Pantalla táctil',d:'Ideal para puzzles y simulación.',pm:1.05,fav:['Puzzle','Simulación']},{id:'hib',n:'Híbrida portátil',d:'Juega en la tele o en la mano. Cuesta 30% más hacerla.',pm:1.3,fav:['Plataformas','Aventura'],cost:1.3}];
const CPRICE=[{id:'bar',n:'Barata',d:'Vende mucho, ganas poco por consola.',u:1.45,m:15},{id:'nor',n:'Normal',d:'Equilibrio.',u:1,m:35},{id:'pre',n:'Premium',d:'Vende menos, ganas mucho por consola.',u:.65,m:70}];
ACH.push({id:'eng3',n:'Arquitecto',d:'Termina la versión 3 de tu motor.',f:S=>S.engine>=3},{id:'slim',n:'Ahora más delgada',d:'Lanza el modelo Slim de tu consola.',f:S=>S.console&&S.console.slim},{id:'allup',n:'Oficina de ensueño',d:'Investiga todas las mejoras del estudio.',f:S=>UPS.every(u=>S.up[u.id])});
TIPS.push({id:'tpost',f:S=>S.games.some(g=>g.age>=3&&g.age<16),t:'Tus juegos siguen vivos después de salir: en el <b>Catálogo</b> puedes sacar <b>parches</b>, <b>expansiones (DLC)</b> y, años después, <b>remasters</b>. En ≡ → <b>Guía</b> está explicado cada uno.'});

const UP_PROPS=[[["junta",790,400],["agil",1310,470],["m2d",1160,450],["m3d",660,400],["aud",560,420],["qa",260,480],["online",160,500],["mkt",900,420],["fun",70,530],["eng",500,460],["con",1230,500]],[["junta",830,420],["agil",90,550],["m2d",1160,510],["m3d",520,430],["aud",200,520],["qa",630,400],["online",740,400],["mkt",1070,490],["fun",440,460],["eng",870,470],["con",180,570]],[["junta",1140,450],["agil",720,370],["m2d",190,480],["m3d",610,390],["aud",470,420],["qa",820,390],["online",100,500],["mkt",920,410],["fun",290,460],["eng",560,430],["con",1180,490]],[["junta",790,330],["agil",1090,410],["m2d",900,360],["m3d",1200,440],["aud",710,310],["qa",80,500],["online",500,370],["mkt",210,460],["fun",630,330],["eng",280,440],["con",160,500]]];
// ---- v3.1: reseñas variadas ----
const REV2={
 open:{hi:['Esto es lo que pasa cuando un estudio sabe exactamente qué quiere hacer.','Hacía años que un juego de {g} no nos tenía tan atrapados.','Una joya que vas a recordar por años.','Imprescindible.','Juego de fin de semana entero, sin culpa.','Desde el primer minuto se siente especial.','Así se hacen los videojuegos.','No pudimos soltar el control.'],
  mid:['Cumple, divierte y no se complica.','Un juego de {g} correcto con destellos de algo más.','Tiene momentos muy buenos y otros que se olvidan.','Buen rato garantizado, sin grandes sorpresas.','Sólido, aunque le faltó un poco de ambición.','Se deja jugar y se disfruta a ratos.','Ni obra maestra ni decepción.','Le falta una vuelta de tuerca para brillar.'],
  lo:['Se nota la prisa por todos lados.','Hay una buena idea enterrada bajo muchos problemas.','Difícil de recomendar a precio completo.','Ni los fans más fieles lo van a salvar.','Esperábamos mucho más.','Un juego de {g} que no sabe qué quiere ser.','Lo jugamos para que tú no tengas que hacerlo.','Quizá en oferta, y solo quizá.']},
 good:{div:['La jugabilidad engancha como pocas.','Los controles responden de maravilla.','Cada partida pide "una más".','El ritmo está perfectamente medido.'],
  cre:['El mundo de {t} tiene muchísima personalidad.','La historia sorprende de verdad.','Se nota el cariño en cada personaje.','Las ideas son frescas y valientes.'],
  gra:['Visualmente es una delicia.','El arte se queda en la memoria.','Cada escenario parece una postal.','Se ve mejor de lo que esperábamos en {p}.'],
  son:['La música es de las que tarareas días después.','El sonido envuelve por completo.','La banda sonora eleva cada momento.','Los efectos de sonido son puro gusto.']},
 bad:{div:['La jugabilidad se siente plana.','Los controles son torpes.','Se vuelve repetitivo muy rápido.','Hay tramos que dan sueño.'],
  cre:['La historia no despega.','El mundo de {t} se siente genérico.','Los personajes no dejan huella.','Todo suena a algo que ya jugamos.'],
  gra:['Visualmente se queda corto.','Los gráficos se ven de otra época.','El arte es inconsistente.','Le falta pulido visual.'],
  son:['La música pasa sin pena ni gloria.','El sonido es plano.','Terminamos jugando sin volumen.','La banda sonora cansa rápido.']},
 ctx:{techHi:['Técnicamente está adelantado a su época.','Lo que logra en {p} es impresionante.'],techLo:['Técnicamente se ve anticuado.','El público ya espera más tecnología que esto.'],
  feat:['{f} le da otra dimensión al juego.','Se agradece {f}.','{f} está muy bien integrado.'],
  bugs:['Los bugs arruinan la experiencia.','Ojo: llega con varios errores.','Se cerró dos veces durante nuestra prueba.','Necesita un parche urgente.'],
  clean:['Ni un solo error en nuestra prueba.','Pulido de principio a fin.'],
  comboHi:['Mezclar {g} con {t} fue una idea brillante.','{t} y {g} se llevan de maravilla.'],comboLo:['{t} y {g} no terminan de cuajar.','La mezcla de {g} con {t} es rara, y no en el buen sentido.'],
  seqHi:['Como secuela, supera a la original.','La saga está en su mejor momento.'],seqLo:['Se siente como más de lo mismo.','La saga empieza a mostrar cansancio.'],
  rem:['Un remaster que respeta al original.','Volver a este clásico fue un gusto.']},
 close:{hi:['Corre por él.','Candidato al Juego del Año.','Imperdible.','Un clásico instantáneo.'],mid:['Vale la pena si te gusta el género.','Para fans de {g}.','Una compra segura en oferta.'],lo:['Mejor espera.','Pásale de largo.','Ojalá la secuela aprenda.']}};
// cómo escribe cada crítico: cuántas frases y si cierra con frase final
const CRIT_STYLE=[{n:3,close:1},{n:2,close:0,tech:1},{n:1,close:1},{n:3,close:0}];
// ---- v3.2: eventos interactivos ----
const INTERVIEW=[
 {q:'¿Qué opinas de las microtransacciones?',a:[['Son el futuro del negocio.',{hype:5,fans:-.03,t:'defiende las microtransacciones'}],['Solo si son cosméticas.',{fans:.01,t:'pide microtransacciones justas'}],['Jamás en nuestros juegos.',{fans:.03,hype:-3,t:'jura no usar microtransacciones'}]]},
 {q:'¿Cuál es tu próximo gran proyecto?',a:[['¡Algo enorme! Prepárense.',{hype:15,t:'promete algo enorme'}],['Es secreto, pero les va a encantar.',{hype:8,t:'guarda el secreto'}],['Primero cuidamos a nuestro equipo.',{en:10,t:'pone primero a su equipo'}]]},
 {q:'¿Qué estudio rival admiras?',a:[['Ninguno, somos los mejores.',{hype:6,fans:-.01,t:'dice que no admira a nadie'}],['{rival}, hacen cosas increíbles.',{fans:.01,t:'elogia a {rival}'}],['A los indies, ahí está la creatividad.',{fans:.015,t:'defiende a los indies'}]]},
 {q:'¿Los videojuegos son arte?',a:[['Por supuesto, el arte del siglo XXI.',{fans:.02,t:'dice que los videojuegos son arte'}],['Son entretenimiento, y eso está bien.',{fans:.005,t:'defiende el entretenimiento'}],['Depende de quién los haga.',{hype:3,t:'responde con misterio'}]]},
 {q:'Tu último juego tuvo bugs. ¿Qué pasó?',a:[['Nos ganó la prisa. Ya lo arreglamos.',{fans:.02,t:'reconoce sus errores'}],['¿Qué bugs? Son características.',{hype:4,fans:-.02,t:'llama "características" a sus bugs'}],['Preferimos no hablar de eso.',{fans:-.01,t:'esquiva la pregunta de los bugs'}]],bugq:1},
 {q:'¿Harían un juego con IA generativa?',a:[['Sí, para ayudarnos con lo aburrido.',{hype:4,t:'abraza la IA como herramienta'}],['No, nuestro arte lo hacen personas.',{fans:.02,t:'defiende el arte hecho a mano'}],['Lo estamos estudiando.',{t:'se mantiene neutral sobre la IA'}]]},
 {q:'¿Qué consejo le das a quien quiere hacer videojuegos?',a:[['Empieza pequeño y termina tus juegos.',{fans:.015,t:'aconseja terminar los juegos'}],['Que no lo haga, es durísimo.',{hype:3,t:'bromea con no hacer videojuegos'}],['Que entre a trabajar con nosotros.',{hype:5,t:'invita a trabajar a su estudio'}]]}];
const LETTERS=[
 {t:'Una niña te manda un dibujo de los personajes de "{game}" y pregunta si algún día podrá trabajar contigo.',a:[['Responderle con un dibujo firmado',{fans:.01,c:0,txt:'La familia publicó tu respuesta y se hizo viral.'}],['Mandarle un paquete de mercancía',{fans:.02,c:800,txt:'La foto de la niña con su playera de {game} le dio la vuelta al mundo.'}],['No responder',{txt:'La carta se quedó en un cajón.'}]]},
 {t:'Un fan escribe furioso: el final de "{game}" le "arruinó la vida".',a:[['Explicarle el final con calma',{fans:.005,txt:'El fan terminó defendiendo el final en foros.'}],['Prometer un final alternativo',{hype:6,fans:.01,txt:'Los fans ya piden ese final alternativo.'}],['Ignorarlo',{fans:-.005,txt:'El fan hizo un video de 2 horas criticándote.'}]]},
 {t:'Un grupo de fans pide a gritos una secuela de "{game}".',a:[['Anunciar que la secuela viene en camino',{hype:12,txt:'El hype se disparó: ahora hay que cumplir.'}],['Decir que lo están pensando',{hype:5,txt:'Los fans quedaron con la duda.'}],['Decir que no habrá secuela',{fans:-.01,txt:'Algunos fans se decepcionaron.'}]]},
 {t:'Un speedrunner rompió el récord mundial de "{game}" usando un bug.',a:[['Dejar el bug, es parte de la historia',{fans:.015,txt:'La comunidad de speedrun te ama.'}],['Arreglarlo en el próximo parche',{fans:-.005,txt:'Los speedrunners están de luto.'}],['Invitarlo a la oficina',{fans:.02,c:1500,txt:'El video de su visita fue un éxito.'}]]},
 {t:'Un fan te manda una canción que compuso inspirada en "{game}".',a:[['Agregarla como pista extra',{fans:.015,txt:'La canción ya suena en todas partes.'}],['Compartirla en redes',{fans:.008,txt:'Mucha gente la escuchó.'}],['Agradecer por correo',{txt:'El fan quedó contento.'}]]}];
const ACH_ICON={first:'🎮',s30:'⭐',s36:'🌟',s40:'💯',m1:'💰',m100:'🏦',team5:'👥',move:'📦',hq:'🏙️',goty:'🏆',tro10:'🗄️',fr3:'📚',fans1m:'📣',aaa:'💎',combo5:'⚗️',engine:'⚙️',console:'🕹️',top1:'🥇',rank1:'👑',survive:'🩹',keltis:'🎸',patch:'🔧',dlc:'📦',rem:'✨',ipo:'🔔',buy:'🤝',esport:'🎯',decor:'🪴',reggie:'🎤',glitch:'🐛',flop:'💩',worst:'🍅',goty3:'🏆',g3d:'🧊',open:'🌍',recipe:'🍳',lic5:'📜',mp:'🌐',clean:'🧼',fam:'🌠',loyal:'💛',trend:'🏄',goty_hard:'🎲',eng3:'🛠️',slim:'📱',allup:'🏢'};
// ---- v3.3: industria viva ----
// estudios rivales con sus sagas clásicas [título, género, tema]
const STUDIOS=[
 {n:'Ninvento',c:'JP',t:'big',sk:.6,f:2.6e6,fr:[['Super Mairo','Plataformas','Fantasía'],['La Leyenda de Selda','Aventura','Fantasía'],['Pokémán','RPG','Mascotas'],['Mairo Kartón','Carreras','Fantasía'],['Smash Hermanos','Lucha','Fantasía']]},
 {n:'Sany Interactive',c:'JP',t:'big',sk:.59,f:2.2e6,fr:[['Gran Turismeo','Carreras','Ciudad'],['God of Guerra','Acción','Medieval'],['The Last of Nos','Aventura','Zombis'],['Uncharteado','Aventura','Piratas']]},
 {n:'Electronic Farts',c:'US',t:'big',sk:.55,f:2.4e6,fr:[['FIFO','Deportes','Fútbol'],['Need for Spid','Carreras','Ciudad'],['Los Simios','Simulación','Ciudad'],['Dead Espacio','Terror','Espacio']]},
 {n:'Rockstarr Games',c:'GB',t:'big',sk:.6,f:1.8e6,fr:[['Grand Theft Burro','Acción','Ciudad'],['Red Dead Revólver','Aventura','Vaqueros'],['Max Dolor','Shooter','Mafia']]},
 {n:'Xcaja Game Studios',c:'US',t:'big',sk:.56,f:1.9e6,fr:[['Halo-Halo','Shooter','Espacio'],['Forza Horizonte','Carreras','Ciudad'],['Gears of Guerra','Shooter','Robots'],['Age of Imperios','Estrategia','Medieval']]},
 {n:'Actibizión',c:'US',t:'big',sk:.53,f:2e6,fr:[['Call of Doodie','Shooter','Espías'],['Guitar Héroe','Ritmo','Música'],['Tony Jok Pro Skater','Deportes','Ciudad'],['Crash Bandicuto','Plataformas','Mascotas']]},
 {n:'Yubisoft',c:'FR',t:'mid',sk:.5,f:7e5,fr:[["Assassin's Credo",'Aventura','Medieval'],['Far Llorón','Shooter','Ciudad'],['Raimán','Plataformas','Fantasía'],['Just Bailar','Ritmo','Música']]},
 {n:'Kapcom',c:'JP',t:'mid',sk:.54,f:8e5,fr:[['Street Fajador','Lucha','Ciudad'],['Resident Evilio','Terror','Zombis'],['Monster Cazador','RPG','Dinosaurios'],['Mega Hombre','Plataformas','Robots'],['Devil May Llorar','Acción','Fantasía']]},
 {n:'CD Projekt Rojo',c:'PL',t:'mid',sk:.55,f:4e5,fr:[['The Bruja','RPG','Fantasía'],['Cyberpunk 2088','RPG','Cyberpunk']]},
 {n:'Square Inix',c:'JP',t:'mid',sk:.55,f:9e5,fr:[['Final Fantasma','RPG','Fantasía'],['Dragón Cuesta','RPG','Medieval'],['Reino de Corazones','RPG','Fantasía'],['Tumba Raider','Aventura','Piratas']]},
 {n:'Blizzarrd',c:'US',t:'mid',sk:.54,f:7e5,fr:[['StarCrafteo','Estrategia','Espacio'],['Diablillo','RPG','Fantasía'],['Overwatchea','Shooter','Superhéroes'],['WarCrafteo','Estrategia','Medieval']]},
 {n:'Konomi',c:'JP',t:'mid',sk:.5,f:6e5,fr:[['Metal Gear Sólido','Acción','Espías'],['Silent Colina','Terror','Ciudad'],['Pro Evo Fútbol','Deportes','Fútbol'],['Castlevanio','Metroidvania','Medieval']]},
 {n:'Bandoi Namko',c:'JP',t:'mid',sk:.5,f:6e5,fr:[['Tekkén','Lucha','Ciudad'],['Pac-Hombre','Puzzle','Ciudad'],['Dark Almas','RPG','Medieval'],['Ace Combatazo','Acción','Ciudad']]},
 {n:'Segga',c:'JP',t:'mid',sk:.49,f:6e5,fr:[['Sonik','Plataformas','Mascotas'],['Yakuzón','Acción','Mafia'],['Persona Non Grata','RPG','Escuela'],['Football Manejador','Simulación','Fútbol']]},
 {n:'Bethesta',c:'US',t:'mid',sk:.53,f:6e5,fr:[['Elder Pergaminos','RPG','Fantasía'],['Fallout Nuevo','RPG','Postapocalíptico'],['Doom Eterno','Shooter','Postapocalíptico']]},
 {n:'Valf',c:'US',t:'mid',sk:.58,f:5e5,fr:[['Half-Vida','Shooter','Espacio'],['Portál','Puzzle','Robots'],['Counter-Golpe','Shooter','Espías'],['Left 4 Muertos','Shooter','Zombis']]},
 {n:'Épico Games',c:'US',t:'mid',sk:.5,f:5e5,fr:[['Unreal Torneo','Shooter','Espacio'],['Fortnoche','Battle Royale','Ciudad']]},
 {n:'Mojón Studios',c:'ES',t:'mid',sk:.48,f:3e5,fr:[['Minecrafteo','Survival','Granja']]},
 {n:'Nexxon',c:'KR',t:'mid',sk:.46,f:4e5,fr:[['League of Leyendos','Estrategia','Fantasía'],['MapleHistoria','RPG','Fantasía']]},
 {n:'Team Cereza',c:'CA',t:'indie',sk:.5,f:2e4,fr:[['Hollow Caballero','Metroidvania','Insectos']]},
 {n:'Mono Preocupado',c:'US',t:'indie',sk:.48,f:1.5e4,fr:[['Stardew Pueblo','Simulación','Granja']]},
 {n:'Estudio MDHR',c:'CA',t:'indie',sk:.47,f:1.2e4,fr:[['Cuphed','Plataformas','Música']]},
 {n:'Supergigante',c:'US',t:'indie',sk:.52,f:2e4,fr:[['Bastión','Acción','Fantasía'],['Hadés','Acción','Mitología mexicana']]},
 {n:'Toby Fax Games',c:'US',t:'indie',sk:.47,f:1e4,fr:[['Undertail','RPG','Mascotas']]},
 {n:'Matt Hace Juegos',c:'CA',t:'indie',sk:.46,f:1e4,fr:[['Celestia','Plataformas','Fantasía']]},
 {n:'Lienso Games',c:'MX',t:'indie',sk:.42,f:1.5e4,fr:[['Mulako','Aventura','Mitología mexicana']]},
 {n:'Re-Lógica',c:'US',t:'indie',sk:.44,f:1.5e4,fr:[['Terrario','Survival','Fantasía']]},
 {n:'Innerzorro',c:'US',t:'indie',sk:.42,f:8e3,fr:[['Among Nos','Party','Espacio']]},
 {n:'Jugmuerto',c:'DE',t:'indie',sk:.48,f:1e4,fr:[['Limbito','Puzzle','Insectos'],['Adentro','Puzzle','Ciudad']]},
 {n:'Mega Crítico',c:'US',t:'indie',sk:.43,f:8e3,fr:[['Slay the Pirámide','Estrategia','Fantasía']]}];
// palabras para nombres de juego que suenan reales, según el tema
const NAMEW={'Espacio':['Star','Nebula','Órbita','Cosmos','Void','Galaxia','Astro','Eclipse'],'Fantasía':['Reino','Crown','Ether','Runa','Dragón','Arcana','Myth','Ember'],'Fútbol':['Gol','Liga','Striker','Champions','Cancha','Kickoff'],'Ninjas':['Shinobi','Kunai','Sombra','Ronin','Shadow','Katana'],
 'Zombis':['Dead','Plaga','Outbreak','Horda','Infected','Rot','Refugio'],'Lucha libre':['Máscara','Ring','Rudo','Técnico','Llave','Arena'],'Piratas':['Skull','Corsario','Tesoro','Bahía','Kraken','Ancla'],'Cocina':['Chef','Overcooked','Sazón','Fogón','Kitchen','Receta'],
 'Robots':['Mecha','Titan','Steel','Core','Protocol','Unit'],'Detectives':['Noir','Caso','Clue','Sospecha','Evidence','Agencia'],'Mascotas':['Paws','Huellas','Buddy','Patitas','Pet','Fluff'],'Dinosaurios':['Jurásico','Rex','Fósil','Raptor','Primal','Dino'],
 'Escuela':['Academia','Recreo','Class','Campus','Persona','Club'],'Medieval':['Castillo','Knight','Corona','Siege','Feudo','Banner'],'Música':['Beat','Ritmo','Groove','Encore','Tempo','Stage'],'Mitología mexicana':['Mictlán','Quetzal','Xibalbá','Tonatiuh','Nahual','Coyote'],
 'Romance':['Corazón','Love','Cita','Promesa','Sweet','Destino'],'Ciudad':['Metro','City','Downtown','Avenida','Skyline','Urban'],'Vaqueros':['Outlaw','Frontera','Colt','Saloon','Western','Gun'],'Samuráis':['Bushido','Ronin','Sakura','Honor','Katana','Shogun'],
 'Superhéroes':['Héroe','Capa','Justice','Titán','Power','Vigilante'],'Cyberpunk':['Neon','Chrome','Glitch','Hack','Neuro','Grid'],'Gira musical':['Tour','Encore','Backstage','Live','Stage'],'Espías':['Agente','Cobertura','Stealth','Código','Infiltrado','Ops'],
 'Postapocalíptico':['Wasteland','Ruinas','Fallout','Ceniza','Bunker','Último'],'Granja':['Cosecha','Valle','Granja','Harvest','Huerto','Rancho'],'Océano':['Abismo','Coral','Deep','Marea','Submarino','Azul'],'Kaijus':['Kaiju','Coloso','Titán','Rampage','Monstruo'],
 'Brujas':['Hechizo','Bruja','Coven','Caldero','Luna','Witch'],'Mafia':['Familia','Cartel','Godfather','Omertà','Don','Mob'],'Viajes en el tiempo':['Chrono','Paradoja','Época','Reloj','Time','Loop'],'Básquetbol':['Dunk','Hoops','Clavada','Court','Triple','Slam'],'Insectos':['Hollow','Colmena','Swarm','Antena','Bichos','Grillo']};
const NAMEX=['Origins','Legends','Rising','Reborn','Unleashed','Chronicles','Saga','Odyssey','Edge','Tactics','Run','Quest','Wars','Fury','Siege','Infinite','Zero','Rush','Tales','Party'];
// temas y géneros nuevos
[['Espías',30],['Postapocalíptico',35],['Granja',20],['Océano',25],['Kaijus',40],['Brujas',30],['Mafia',35],['Viajes en el tiempo',45],['Básquetbol',20],['Insectos',25]].forEach(t=>THEMES.push(t));
Object.assign(COVERS,{'Espías':9,'Postapocalíptico':4,'Granja':10,'Océano':6,'Kaijus':11,'Brujas':1,'Mafia':17,'Viajes en el tiempo':0,'Básquetbol':2,'Insectos':10});
Object.assign(TSTYLE,{'Espías':['Black Ops One','#e6e6e6'],'Postapocalíptico':['Black Ops One','#ffb05c'],'Granja':['Luckiest Guy','#ffe9a8'],'Océano':['Audiowide','#9ff0ff'],'Kaijus':['Bangers','#ff6b4a'],'Brujas':['Creepster','#c99cff'],'Mafia':['Special Elite','#f3eacb'],'Viajes en el tiempo':['Orbitron','#ffd23f'],'Básquetbol':['Russo One','#ffb020'],'Insectos':['Cinzel Decorative','#d7f5ff']});
[['Shooter',40,[1.4,.7,1.3,.9]],['Metroidvania',45,[1.3,1,1.1,.8]],['Survival',50,[1.2,1.1,1,.9]],['Party',40,[1.5,.8,.9,1.1]],['Novela visual',45,[.6,1.6,1.1,1.1]],['Battle Royale',80,[1.4,.6,1.2,.9]]].forEach(g=>GENRES.push(g));
Object.assign(AREA_W,{'Shooter':[1,1,.3,.2,.9,.9,.6,.9,.8],'Metroidvania':[.6,1,.5,.3,1,.6,.9,.8,.7],'Survival':[.8,1,.4,.3,.7,.8,1,.7,.6],'Party':[.4,1,.1,.2,.8,.5,.4,.7,.8],'Novela visual':[.2,.3,1,1,.3,.2,.6,.8,.9],'Battle Royale':[1,1,.1,.1,.9,.8,.8,.8,.6]});
Object.assign(GOTY_P,{'Shooter':1.03,'Metroidvania':1.02,'Survival':.95,'Party':.78,'Novela visual':.9,'Battle Royale':.88});
Object.assign(GENRE_COL,{'Shooter':'#c0392b','Metroidvania':'#5b4bc4','Survival':'#6b8e23','Party':'#ff5fa8','Novela visual':'#d48fb8','Battle Royale':'#e67e22'});
ESPORT_G.push('Shooter','Battle Royale');
// expansiones
const DLC_T=[{id:'story',n:'Historia nueva',d:'Capítulos nuevos para seguir la aventura.',a:'cre',g:['RPG','Aventura','Novela visual','Terror']},{id:'lvl',n:'Niveles y mapas',d:'Más zonas, más retos.',a:'div',g:['Plataformas','Puzzle','Metroidvania','Carreras','Shooter']},{id:'mp',n:'Modo multijugador',d:'Para jugar con amigos. Alarga la vida del juego.',a:'div',g:['Shooter','Deportes','Lucha','Battle Royale','Party']},{id:'char',n:'Personajes y trajes',d:'Barato, rápido y a los fans les encanta.',a:'gra',g:['Lucha','Party','Acción']}];
const DLC_S=[{n:'Pequeña',w:4,c:.25,m:.5},{n:'Grande',w:8,c:.5,m:1},{n:'Edición completa',w:12,c:.9,m:1.6}];
const DLC_SUB=['El regreso','Más allá','La otra cara','Tierras olvidadas','Edición de aniversario','El último capítulo','Nueva amenaza','Secretos'];
// notas de parche
const PATCH_NOTES=['Corregido un cierre inesperado al cargar una partida guardada.','Arreglada una fuga de memoria en el renderizador.','Reducidos los tiempos de carga hasta un 40%.','Corregido un error que dejaba al jugador atorado en una pared.','Mejorada la estabilidad en {p}.','Ajustado el balance de la dificultad en el jefe final.','Corregidos textos con errores de traducción.','Arreglado el desfase entre audio y video en las cinemáticas.','Optimizado el uso de CPU en escenas con muchos enemigos.','Corregido un bug que duplicaba objetos del inventario.','Arreglada la cámara que atravesaba el escenario.','Corregido el progreso de logros que no se guardaba.','Mejorados los cuadros por segundo en zonas abiertas.','Arreglado el problema de sincronización en multijugador.','Corregido un error de física que lanzaba personajes al espacio.','Las texturas ya no aparecen borrosas al iniciar.'];
// más preguntas de entrevista (algunas solo en ciertas épocas)
INTERVIEW.push(
 {q:'¿Qué piensas de la realidad virtual?',yr:16,a:[['Es el futuro, ya estamos experimentando.',{hype:6,t:'apuesta por la realidad virtual'}],['Es una moda pasajera.',{fans:.005,t:'duda de la realidad virtual'}],['Esperaremos a que madure.',{t:'espera a la realidad virtual'}]]},
 {q:'¿Los juegos digitales matarán a los físicos?',yr:12,a:[['Sí, y está bien.',{hype:3,t:'despide a los juegos físicos'}],['Siempre habrá coleccionistas.',{fans:.015,t:'defiende las ediciones físicas'}],['Haremos ediciones especiales para fans.',{fans:.02,t:'promete ediciones de colección'}]]},
 {q:'¿Qué opinas del streaming de videojuegos?',yr:14,a:[['Es la mejor publicidad del mundo.',{hype:6,t:'ama el streaming'}],['Nos preocupa que vean y no compren.',{fans:-.01,t:'desconfía del streaming'}],['Queremos juegos hechos para verse.',{hype:4,fans:.01,t:'diseña pensando en streamers'}]]},
 {q:'¿Crunch en tu estudio?',a:[['Nunca. La salud primero.',{fans:.02,en:5,t:'jura no hacer crunch'}],['A veces es necesario.',{fans:-.015,hype:2,t:'justifica el crunch'}],['Estamos trabajando en eso.',{t:'promete mejorar las jornadas'}]]},
 {q:'¿Un juego de {genre} sin {feature}? ¿En serio?',gq:1,a:[['Lo intentaremos en el siguiente.',{hype:3,t:'promete más tecnología'}],['No todo es tecnología.',{fans:.01,t:'defiende la sencillez'}],['Ya lo tenemos en desarrollo… ups.',{hype:10,t:'deja escapar un secreto'}]]},
 {q:'¿Qué juego te hubiera gustado hacer?',a:[['La Leyenda de Selda.',{fans:.005,t:'confiesa su amor por Selda'}],['El nuestro, siempre el nuestro.',{hype:5,t:'presume sus juegos'}],['Uno que todavía no existe.',{hype:4,t:'sueña con algo nuevo'}]]},
 {q:'¿Cuánto cuesta hacer un juego como el tuyo?',a:[['Mucho más de lo que creen.',{fans:.005,t:'revela lo caro que es hacer juegos'}],['Es secreto industrial.',{hype:2,t:'guarda sus números'}],['Menos de lo que gastamos en café.',{hype:5,t:'bromea con el presupuesto'}]]},
 {q:'¿Harían un juego basado en una película?',a:[['Si la peli es buena, sí.',{hype:3,t:'considera hacer juegos de películas'}],['Primero muertos.',{fans:.01,t:'rechaza los juegos de películas'}],['Mejor que hagan película de nuestro juego.',{hype:8,t:'quiere su propia película'}]]},
 {q:'Tu rival {rival} dice que tus juegos son "sobrevalorados". ¿Respondes?',a:[['Los números hablan solos.',{hype:7,fans:-.005,t:'contesta con sus números'}],['Respeto su opinión.',{fans:.015,t:'responde con elegancia'}],['Que lo diga en la GameExpo.',{hype:10,t:'reta a {rival}'}]]},
 {q:'¿Cómo eliges el siguiente proyecto?',a:[['Escuchando a los fans.',{fans:.015,t:'escucha a sus fans'}],['Siguiendo las modas.',{hype:4,t:'admite que sigue las modas'}],['Lo que nos emocione a nosotros.',{fans:.01,hype:2,t:'hace lo que le apasiona'}]]},
 {q:'¿Saldrá en nuestra consola favorita?',a:[['Sí, en todas las consolas posibles.',{hype:6,t:'promete salir en todas partes'}],['Será exclusivo.',{hype:3,fans:-.005,t:'anuncia un exclusivo'}],['Todavía lo negociamos.',{t:'negocia plataformas'}]]},
 {q:'¿Qué opinas de los remasters?',a:[['Son la forma de cuidar nuestra historia.',{fans:.01,t:'defiende los remasters'}],['Prefiero hacer cosas nuevas.',{hype:3,t:'prefiere juegos nuevos'}],['Pronto habrá sorpresas.',{hype:8,t:'insinúa un remaster'}]]});
INTERVIEW.push(
 {q:'¿Por qué "{game}" se parece tanto a lo que hace {rival}?',a:[['Es pura coincidencia, de verdad.',{fans:-.005,t:'niega copiar a la competencia'}],['Todos nos inspiramos en todos.',{hype:2,t:'admite inspirarse en {rival}'}],['Nosotros lo hicimos mejor.',{hype:5,fans:-.005,t:'presume superar a {rival}'}]]},
 {q:'¿Qué aprendiste de los bugs de tu último juego?',bugq:1,a:[['Que necesitamos más QA, ya contratamos.',{fans:.01,t:'promete más QA'}],['Los bugs le dan personalidad.',{hype:3,fans:-.01,t:'defiende sus bugs'}],['Ya salió el parche, siguiente pregunta.',{t:'cambia de tema'}]]},
 {q:'¿El {genre} todavía tiene algo que ofrecer?',a:[['Apenas estamos empezando.',{hype:4,t:'jura lealtad al {genre}'}],['Por eso lo estamos reinventando.',{hype:5,t:'promete reinventar el {genre}'}],['Quizá probemos otros géneros.',{fans:-.005,t:'coquetea con otros géneros'}]]},
 {q:'¿Cómo convives con la crítica después de una mala reseña?',a:[['Leo todas y aprendo.',{fans:.01,t:'escucha a la crítica'}],['No leo reseñas.',{hype:2,t:'ignora a la crítica'}],['Algunos críticos no saben jugar.',{hype:6,fans:-.015,t:'se pelea con los críticos'}]]},
 {q:'¿Cuántas horas trabaja tu equipo en la recta final?',a:[['Las normales. Nada de crunch.',{en:10,fans:.01,t:'rechaza el crunch'}],['Las que haga falta.',{hype:3,fans:-.01,t:'defiende el crunch'}],['Prefiero no contestar.',{fans:-.005,t:'esquiva la pregunta del crunch'}]]},
 {q:'¿Harías un juego basado en una película?',a:[['Si la licencia es buena, claro.',{hype:3,t:'quiere una licencia de cine'}],['Prefiero historias propias.',{fans:.01,t:'apuesta por historias originales'}],['Mejor que hagan una película de nuestro juego.',{hype:5,t:'sueña con una película propia'}]]},
 {q:'¿Qué hace especial a {engine}?',yr:4,a:[['Lo construimos para nuestros juegos, no para vender.',{fans:.01,t:'presume su motor'}],['Algún día lo licenciaremos.',{hype:4,t:'promete licenciar su motor'}],['Todavía tiene sus mañas.',{fans:.005,t:'admite que su motor no es perfecto'}]]},
 {q:'¿Qué piensas de las microtransacciones?',yr:10,a:[['Solo cosméticas, nunca pagar para ganar.',{fans:.02,t:'rechaza pagar para ganar'}],['Son el futuro del negocio.',{hype:2,fans:-.02,t:'defiende las microtransacciones'}],['Nuestros juegos se compran completos.',{fans:.015,t:'promete juegos completos'}]]},
 {q:'Un estudio indie dice que eres su inspiración. ¿Algún consejo?',yr:6,a:[['Que hagan el juego que ellos quieran jugar.',{fans:.01,t:'inspira a los indies'}],['Que cuiden su dinero, esto es duro.',{fans:.005,t:'aconseja prudencia'}],['Que no copien, que inventen.',{hype:3,t:'reta a los indies'}]]},
 {q:'¿Te ves vendiendo el estudio algún día?',yr:8,a:[['Jamás, esto es mi vida.',{fans:.015,t:'jura que nunca venderá'}],['Todo tiene precio.',{hype:3,fans:-.01,t:'no descarta vender'}],['Más bien vamos a comprar.',{hype:5,t:'anuncia que va de compras'}]]},
 {q:'¿Qué juego de otro estudio te hubiera gustado hacer?',a:[['Cualquiera de {rival}, son geniales.',{fans:.01,t:'admira a {rival}'}],['Ninguno, los nuestros son mejores.',{hype:4,fans:-.005,t:'no admira a nadie'}],['Un clásico de los 90.',{fans:.01,t:'extraña los clásicos'}]]},
 {q:'¿Los videojuegos son arte?',a:[['Sin duda.',{fans:.01,t:'defiende los juegos como arte'}],['Son diversión y eso basta.',{hype:3,t:'prefiere la diversión'}],['Algunos sí, otros no.',{t:'divide a los juegos'}]]}
);
Object.assign(CB,{'Deportes|Básquetbol':3,'Party|Básquetbol':2,'Simulación|Básquetbol':2,'Acción|Básquetbol':0,'Terror|Básquetbol':0,
'Acción|Espías':3,'Shooter|Espías':3,'Aventura|Espías':2,'Estrategia|Espías':2,'Puzzle|Espías':2,'Deportes|Espías':0,
'Survival|Postapocalíptico':3,'RPG|Postapocalíptico':3,'Shooter|Postapocalíptico':3,'Acción|Postapocalíptico':2,'Estrategia|Postapocalíptico':2,'Party|Postapocalíptico':0,
'Simulación|Granja':3,'RPG|Granja':2,'Puzzle|Granja':2,'Party|Granja':2,'Shooter|Granja':0,'Terror|Granja':1,
'Aventura|Océano':3,'Simulación|Océano':2,'Survival|Océano':3,'Puzzle|Océano':2,'Carreras|Océano':2,
'Acción|Kaijus':3,'Lucha|Kaijus':3,'Estrategia|Kaijus':2,'Simulación|Kaijus':1,
'RPG|Brujas':3,'Aventura|Brujas':3,'Novela visual|Brujas':2,'Terror|Brujas':2,'Puzzle|Brujas':2,'Simulación|Brujas':2,
'Acción|Mafia':3,'Estrategia|Mafia':3,'Shooter|Mafia':2,'Carreras|Mafia':2,'Simulación|Mafia':2,'Party|Mafia':0,
'Aventura|Viajes en el tiempo':3,'Puzzle|Viajes en el tiempo':3,'RPG|Viajes en el tiempo':2,'Plataformas|Viajes en el tiempo':2,'Metroidvania|Viajes en el tiempo':3,
'Estrategia|Insectos':2,'Plataformas|Insectos':2,'Simulación|Insectos':3,'Survival|Insectos':2,'Aventura|Insectos':2,
'Deportes|Fútbol':3,'Party|Fútbol':2,'Simulación|Fútbol':2,'Shooter|Ciudad':2,'Battle Royale|Ciudad':2,'Battle Royale|Postapocalíptico':3,'Battle Royale|Espacio':2,'Battle Royale|Medieval':1,'Metroidvania|Medieval':3,'Metroidvania|Espacio':3,'Survival|Zombis':3,'Shooter|Zombis':3,'Shooter|Espacio':3,'Party|Mascotas':3,'Novela visual|Romance':3,'Novela visual|Detectives':3,'Novela visual|Escuela':3});
Object.assign(COVERS,{'Espías':23,'Postapocalíptico':24,'Granja':25,'Océano':26,'Kaijus':27,'Brujas':28,'Mafia':29,'Viajes en el tiempo':30,'Básquetbol':31,'Insectos':32});
// v3.7 · proyectos ambiciosos: géneros híbridos, temas cruzados y multiplataforma
const MULTI=[
 {id:'g2',k:'g',v:2,n:'Géneros híbridos',d:'Mezcla 2 géneros en un juego, como carreras + acción.',rp:60,yr:2},
 {id:'t2',k:'t',v:2,n:'Temas cruzados',d:'Combina 2 temas en el mismo juego, como piratas + zombis.',rp:50,yr:2},
 {id:'g3',k:'g',v:3,n:'Superproducción triple',d:'Los juegos AAA pueden mezclar hasta 3 géneros.',rp:160,yr:7},
 {id:'p2',k:'p',v:2,n:'Port a 2 plataformas',d:'Lanza el mismo juego en 2 plataformas (Mediano en adelante).',rp:60,yr:3},
 {id:'p3',k:'p',v:3,n:'Port a 3 plataformas',d:'Hasta 3 plataformas en juegos Grandes o AAA.',rp:120,yr:6},
 {id:'p4',k:'p',v:4,n:'Port a 4 plataformas',d:'Hasta 4 plataformas en juegos AAA.',rp:200,yr:9},
 {id:'p5',k:'p',v:5,n:'Lanzamiento global',d:'Hasta 5 plataformas en juegos AAA.',rp:300,yr:12}];
// compatibilidad entre géneros: 1 = combinación natural, -1 = chocan; lo demás es neutral
const GG={};
[['Carreras','Acción'],['Acción','Aventura'],['RPG','Acción'],['RPG','Estrategia'],['RPG','Aventura'],['Shooter','RPG'],['Shooter','Survival'],['Shooter','Acción'],['Survival','Aventura'],['Survival','Simulación'],['Survival','Terror'],['Plataformas','Puzzle'],['Plataformas','Aventura'],['Metroidvania','RPG'],['Metroidvania','Acción'],['Terror','Aventura'],['Terror','Shooter'],['Terror','Puzzle'],['Deportes','Simulación'],['Deportes','Party'],['Deportes','Carreras'],['Party','Ritmo'],['Party','Carreras'],['Ritmo','Aventura'],['Estrategia','Simulación'],['Simulación','RPG'],['Novela visual','Aventura'],['Novela visual','Puzzle'],['Novela visual','Terror'],['Novela visual','RPG'],['Lucha','Acción'],['Lucha','Deportes'],['Lucha','RPG'],['Battle Royale','Shooter'],['Battle Royale','Survival'],['Puzzle','Aventura'],['Carreras','Simulación'],['Plataformas','Acción']].forEach(([a,b])=>GG[[a,b].sort().join('|')]=1);
[['Deportes','Terror'],['Party','Terror'],['Novela visual','Shooter'],['Puzzle','Battle Royale'],['Carreras','Novela visual'],['Estrategia','Plataformas'],['Ritmo','Estrategia'],['Battle Royale','Novela visual'],['Ritmo','Terror'],['Lucha','Novela visual'],['Deportes','Novela visual'],['Party','Survival'],['Ritmo','Shooter'],['Carreras','Puzzle'],['Estrategia','Lucha']].forEach(([a,b])=>GG[[a,b].sort().join('|')]=-1);
// ===== v3.8 · más vida en el juego tardío =====
// consolas de las siguientes generaciones (las viejas se retiran)
(()=>{const end={'Ninvento Swich':34,'Steam Mazo':38,'PlayStación 5':41,'Xcaja Series':37};PLATS.forEach(p=>{if(end[p.n])p.to=end[p.n]})})();
PLATS.push(
 {n:'Metaverso Quest',from:29,to:40,lic:350000,peak:1.6,fav:['Ritmo','Shooter','Simulación']},
 {n:'Nubestream',from:30,to:99,lic:250000,peak:2.6,fav:['Estrategia','Simulación','Shooter']},
 {n:'Ninvento Swich 2',from:31,to:46,lic:600000,peak:4.4,fav:['Plataformas','Party','Aventura']},
 {n:'Xcaja Nexus',from:33,to:45,lic:700000,peak:3.4,fav:['Shooter','Carreras','Estrategia']},
 {n:'PlayStación 6',from:34,to:52,lic:900000,peak:4.8,fav:['Acción','Aventura','RPG']},
 {n:'Steam Mazo 2',from:36,to:99,lic:300000,peak:2.6,fav:['RPG','Estrategia','Soulslike']},
 {n:'Gafas Holo',from:40,to:99,lic:800000,peak:2.4,fav:['Simulación','Aventura','Puzzle']},
 {n:'Ninvento Swich 3',from:44,to:99,lic:900000,peak:4.6,fav:['Plataformas','Party','RPG']},
 {n:'PlayStación 7',from:48,to:99,lic:1400000,peak:5.2,fav:['Acción','Aventura','Shooter']},
 {n:'Xcaja Infinity',from:46,to:99,lic:1200000,peak:3.6,fav:['Shooter','Carreras','Sandbox']});
// gráficos del futuro
GFX.push({id:'vr',n:'Realidad virtual',tech:7,yr:28,rp:320,c:1.4,w:5},{id:'neu',n:'Render neuronal',tech:9,yr:36,rp:480,c:1.8,w:6},{id:'holo',n:'Holográfico',tech:11,yr:45,rp:700,c:2.3,w:7});
// funciones tardías
FEAT.push(
 {id:'cross',n:'Juego cruzado entre consolas',a:'gpl',tech:1,yr:27,rp:220,c:.3,w:1,g:['Shooter','Deportes','Battle Royale']},
 {id:'proc',n:'Mundos procedurales',a:'wld',tech:2,yr:28,rp:260,c:.45,w:2,g:['Survival','Sandbox','Roguelike']},
 {id:'npcia',n:'NPCs con IA generativa',a:'ai',tech:3,yr:30,rp:340,c:.55,w:2,g:['RPG','Aventura','Simulación']},
 {id:'mods',n:'Editor de mods oficial',a:'lvl',tech:1,yr:31,rp:240,c:.3,w:2,g:['Sandbox','Estrategia','Simulación']},
 {id:'hapt',n:'Háptica total',a:'snd',tech:2,yr:32,rp:280,c:.35,w:1,g:['Carreras','Terror','Shooter']},
 {id:'voxia',n:'Voces generadas al vuelo',a:'dia',tech:2,yr:34,rp:300,c:.35,w:1,g:['RPG','Novela visual','Aventura']},
 {id:'cityl',n:'Ciudades vivas',a:'wld',tech:3,yr:37,rp:420,c:.7,w:3,g:['Acción','Simulación','MMO']},
 {id:'story',n:'Historia que se reescribe',a:'sto',tech:3,yr:40,rp:480,c:.7,w:3,g:['RPG','Novela visual','Aventura']},
 {id:'photo',n:'Fotorrealismo en tiempo real',a:'gfx',tech:4,yr:43,rp:560,c:.9,w:2,g:['Carreras','Deportes','Terror']},
 {id:'brain',n:'Control mental',a:'eng',tech:5,yr:50,rp:800,c:1.1,w:3,g:['Ritmo','Puzzle','Shooter']});
// motor: más versiones
ENGINE.push({n:'Motor propio v4',rp:520,c:25000000,yr:24,d:'+32% a todo y 40% menos bugs'},{n:'Motor propio v5',rp:820,c:80000000,yr:33,d:'+40% a todo y 50% menos bugs'},{n:'Motor propio v6',rp:1200,c:200000000,yr:42,d:'+48% a todo y 60% menos bugs'});
// géneros y temas que solo existen en el futuro
const LATE={'MMO':18,'Sandbox':22,'Soulslike':26,'Inteligencia artificial':25,'Multiverso':28,'Colonia en Marte':30,'Mundo onírico':32,'Clima extremo':35};
[['MMO',120,[1.1,1.1,1,.9]],['Sandbox',110,[1.5,1.1,.9,.8]],['Soulslike',120,[1.4,1,1.2,1]]].forEach(g=>GENRES.push(g));
Object.assign(AREA_W,{'MMO':[.9,1,.6,.5,.8,.9,1,.7,.7],'Sandbox':[1,1,.2,.2,.6,.6,1,.6,.5],'Soulslike':[.9,1,.5,.3,1,1,.8,.8,.8]});
Object.assign(GOTY_P,{'MMO':.92,'Sandbox':1,'Soulslike':1.1});
Object.assign(GENRE_COL,{'MMO':'#16a085','Sandbox':'#8bc34a','Soulslike':'#7f5539'});
[['Inteligencia artificial',90],['Multiverso',100],['Colonia en Marte',100],['Mundo onírico',110],['Clima extremo',110]].forEach(t=>THEMES.push(t));
Object.assign(COVERS,{'Inteligencia artificial':33,'Multiverso':34,'Colonia en Marte':35,'Mundo onírico':36,'Clima extremo':37});
Object.assign(TSTYLE,{'Inteligencia artificial':['Orbitron','#7ff6ff'],'Multiverso':['Audiowide','#ff9bf5'],'Colonia en Marte':['Russo One','#ffb48a'],'Mundo onírico':['Luckiest Guy','#d9c2ff'],'Clima extremo':['Black Ops One','#bfe8ff']});
Object.assign(NAMEW,{'Inteligencia artificial':['Neural','Sinapsis','Synth','Core','Mente','Prompt'],'Multiverso':['Rift','Nexus','Variante','Paralelo','Prisma','Omni'],'Colonia en Marte':['Ares','Rojo','Olympus','Colonia','Dust','Frontier'],'Mundo onírico':['Sueño','Lucid','Somnia','Eco','Nube','Dormir'],'Clima extremo':['Tormenta','Glaciar','Cyclone','Zero','Ártico','Sequía']});
Object.assign(CB,{'MMO|Fantasía':3,'MMO|Espacio':3,'MMO|Medieval':3,'Sandbox|Granja':3,'Sandbox|Espacio':2,'Sandbox|Ciudad':3,'Soulslike|Medieval':3,'Soulslike|Fantasía':3,'Soulslike|Samuráis':3,'Soulslike|Brujas':2,
 'Shooter|Inteligencia artificial':3,'Aventura|Inteligencia artificial':3,'Novela visual|Inteligencia artificial':3,'Estrategia|Inteligencia artificial':2,'Deportes|Inteligencia artificial':0,
 'Aventura|Multiverso':3,'Acción|Multiverso':3,'RPG|Multiverso':3,'Puzzle|Multiverso':2,'Simulación|Colonia en Marte':3,'Survival|Colonia en Marte':3,'Estrategia|Colonia en Marte':3,'Sandbox|Colonia en Marte':3,
 'Plataformas|Mundo onírico':3,'Puzzle|Mundo onírico':3,'Aventura|Mundo onírico':3,'Terror|Mundo onírico':3,'Survival|Clima extremo':3,'Simulación|Clima extremo':3,'Estrategia|Clima extremo':2,'Party|Clima extremo':0});
[['MMO','RPG'],['MMO','Estrategia'],['Sandbox','Survival'],['Sandbox','Simulación'],['Sandbox','Aventura'],['Soulslike','RPG'],['Soulslike','Acción'],['Soulslike','Metroidvania']].forEach(([a,b])=>GG[[a,b].sort().join('|')]=1);
[['MMO','Novela visual'],['Soulslike','Party'],['Soulslike','Novela visual'],['Sandbox','Ritmo']].forEach(([a,b])=>GG[[a,b].sort().join('|')]=-1);
// eras de la industria: avisos que marcan el paso del tiempo y lo que llega
const ERAS=[
 {y:18,i:'🌐',t:'La era de los mundos en línea',d:'Los MMO llegan para quedarse: miles de jugadores en el mismo mundo. Ya puedes investigar el género MMO.'},
 {y:22,i:'🧱',t:'La fiebre de los mundos abiertos',d:'Los jugadores quieren construir a su manera. Llega el género Sandbox.'},
 {y:25,i:'🤖',t:'La IA llega a los videojuegos',d:'Los juegos sobre inteligencia artificial están de moda. Nuevo tema disponible.'},
 {y:26,i:'⚔️',t:'Morir y volver a intentar',d:'Los juegos durísimos se vuelven culto. Llega el género Soulslike.'},
 {y:27,i:'🎮',t:'Todas las consolas, un mismo juego',d:'El juego cruzado entre consolas ya es posible. Investígalo en Ideas.'},
 {y:28,i:'🥽',t:'Llega la realidad virtual',d:'Los cascos VR invaden las casas. Investiga gráficos de realidad virtual. También llega el tema Multiverso.'},
 {y:30,i:'☁️',t:'La era de la nube',d:'Nubestream permite jugar sin consola. Los NPCs con IA generativa ya son posibles. Llega el tema Colonia en Marte.'},
 {y:33,i:'⚙️',t:'Motores de nueva generación',d:'Ya puedes diseñar la versión 5 de tu motor.'},
 {y:34,i:'🎌',t:'Nueva guerra de consolas',d:'PlayStación 6 contra Xcaja Nexus contra Ninvento Swich 2. ¿De qué lado estás?'},
 {y:36,i:'🧠',t:'Render neuronal',d:'Las imágenes ya las sueña una red neuronal. Investiga el nuevo nivel de gráficos.'},
 {y:40,i:'🛸',t:'El futuro ya llegó',d:'Llegan las Gafas Holo. Los juegos con historias que se reescriben están en el horizonte.'},
 {y:45,i:'✨',t:'La era holográfica',d:'Los gráficos holográficos ya se pueden investigar.'},
 {y:50,i:'🧠',t:'Jugar con la mente',d:'La interfaz cerebral es real. Última frontera tecnológica.'}];
ACH.push(
 {id:'vet30',n:'Veterano',d:'Llega al año 30 con tu estudio.',f:S=>S.w>=29*48},
 {id:'vet50',n:'Leyenda viviente',d:'Llega al año 50 con tu estudio.',f:S=>S.w>=49*48},
 {id:'eng6',n:'Ingeniería del futuro',d:'Termina la versión 6 de tu motor.',f:S=>S.engine>=6},
 {id:'vrg',n:'Inmersión total',d:'Lanza un juego con gráficos de realidad virtual o mejores.',f:S=>S.games.some(g=>['vr','neu','holo'].includes(g.gfx))},
 {id:'holo',n:'Holograma',d:'Lanza un juego holográfico.',f:S=>S.games.some(g=>g.gfx==='holo')},
 {id:'hyb',n:'Mezcla perfecta',d:'Lanza un juego híbrido de 30/40 o más.',f:S=>S.games.some(g=>(g.g2||[]).length&&g.total>=30)},
 {id:'multi5',n:'Lanzamiento mundial',d:'Lanza un juego en 5 plataformas.',f:S=>S.games.some(g=>(g.p2||[]).length>=4)},
 {id:'gotys5',n:'Coleccionista de GOTYs',d:'Gana 5 veces el Juego del Año.',f:S=>S.trophies.filter(t=>t.cat==='Juego del Año').length>=5},
 {id:'bill',n:'Imperio',d:'Junta mil millones en caja.',f:S=>S.money>=1e9});
Object.assign(ACH_ICON,{vet30:'🎖️',vet50:'👑',eng6:'🚀',vrg:'🥽',holo:'✨',hyb:'🧬',multi5:'🌐',gotys5:'🏆',bill:'💎'});
ENG_TOOLS.push({id:'cloud',n:'Compilación en la nube',d:'Tus juegos tardan 8% menos.'},{id:'aiqa',n:'Pruebas con IA',d:'15% menos bugs.'},{id:'loc',n:'Localización automática',d:'+8% de ventas en todo el mundo.'},{id:'aiart',n:'Asistente creativo',d:'+5% a Gráficos y Creatividad.'});
// v3.9 · expansiones más personalizadas
DLC_T.push(
 {id:'region',n:'Nueva región',d:'Un mapa enorme por explorar, con su propia historia.',a:'cre',g:['RPG','Aventura','Survival','Sandbox','MMO','Acción']},
 {id:'boss',n:'Jefes y desafíos',d:'Para los que ya terminaron todo y quieren sufrir.',a:'div',g:['Soulslike','Metroidvania','Acción','Lucha','Roguelike','Shooter']},
 {id:'mode',n:'Modo nuevo',d:'Otra forma de jugar el mismo juego.',a:'div',g:['Estrategia','Simulación','Deportes','Carreras','Ritmo','Puzzle']},
 {id:'cosm',n:'Pack cosmético',d:'Trajes y skins. Barato y rápido: a la crítica no le importa, a los fans de un juego popular sí.',a:'gra',g:[]});
DLC_T.forEach(t=>{if(t.id==='story')t.g.push('Soulslike','MMO');if(t.id==='lvl')t.g.push('Sandbox','Survival');if(t.id==='mp')t.g.push('MMO');if(t.id==='char')t.g.push('Battle Royale','MMO')});
const DLC_F=[{n:'Mucho contenido',d:'Más cosas que hacer: vende mejor, pero la crítica nota menos pulido.',q:-.3,m:1.15,c:.1,w:1},{n:'Equilibrado',d:'Ni tanto que queme al santo, ni tan poco que no lo alumbre.',q:0,m:1,c:0,w:0},{n:'Pulido al máximo',d:'Menos cosas pero perfectas: la crítica lo agradece. Tarda 2 semanas más.',q:.6,m:.9,c:.15,w:2}];
const DLC_P=[{n:'Barata',x:.6,u:1.35,q:.3,d:'Se vende como pan caliente y nadie se queja del precio.'},{n:'Normal',x:1,u:1,q:0,d:'El precio que todos esperan.'},{n:'Premium',x:1.6,u:.7,q:-.4,d:'Deja más por copia, pero la crítica exige que valga cada peso.'}];
