// Insert Coin · datos del juego (G13 Interactive)
const KEYS=['div','cre','gra','son'];
const LAB={div:'Diversión',cre:'Creatividad',gra:'Gráficos',son:'Sonido'};
const SK={prog:'Prog',dis:'Diseño',art:'Arte',aud:'Audio',vel:'Veloc'};
const SKL={prog:'Programación',dis:'Diseño',art:'Arte',aud:'Audio'};
const GENRES=[['Acción',0,[1.3,.8,1.2,.7]],['Aventura',0,[1,1.3,1,.7]],['Puzzle',0,[1.4,1.2,.6,.8]],['Deportes',0,[1.3,.7,1.2,.8]],['Plataformas',20,[1.3,.9,1.1,.7]],['RPG',30,[1,1.4,1,.8]],['Simulación',30,[1.2,1.3,.8,.6]],['Carreras',35,[1.2,.7,1.4,.9]],['Lucha',35,[1.3,.8,1.2,.8]],['Ritmo',40,[1.1,.9,.8,1.6]],['Estrategia',45,[1.2,1.4,.7,.6]],['Terror',50,[.9,1.1,1.1,1.3]]];
const THEMES=[['Espacio',0],['Fantasía',0],['Fútbol',0],['Ninjas',0],['Zombis',0],['Lucha libre',15],['Piratas',15],['Cocina',15],['Robots',15],['Detectives',20],['Mascotas',20],['Dinosaurios',20],['Escuela',25],['Medieval',25],['Música',25],['Mitología mexicana',30],['Romance',30],['Ciudad',30],['Vaqueros',30],['Samuráis',35],['Superhéroes',35],['Cyberpunk',40]];
const PLATS=[
 {n:'PC',from:1,to:99,lic:0,peak:0,fav:['Estrategia','Simulación','RPG']},
 {n:'Kairo 8',from:1,to:7,lic:4000,peak:1.4,fav:['Plataformas','Acción','Deportes']},
 {n:'Pockito',from:3,to:11,lic:8000,peak:1.3,fav:['Puzzle','RPG','Ritmo']},
 {n:'Vórtex 16',from:5,to:12,lic:15000,peak:1.8,fav:['Lucha','Plataformas','RPG']},
 {n:'Nova Station',from:8,to:16,lic:30000,peak:2.4,fav:['Carreras','Acción','Terror']},
 {n:'Celular',from:10,to:99,lic:2000,peak:0,fav:['Puzzle','Ritmo','Simulación']},
 {n:'Vórtex 64',from:11,to:18,lic:40000,peak:2.6,fav:['Plataformas','Carreras','Aventura']},
 {n:'Nova Station 2',from:14,to:22,lic:60000,peak:3.2,fav:['Deportes','Lucha','Acción']},
 {n:'Pockito Advance',from:16,to:24,lic:45000,peak:2.4,fav:['RPG','Puzzle','Plataformas']},
 {n:'Nube X',from:19,to:99,lic:80000,peak:3.8,fav:['RPG','Estrategia','Aventura']},
 {n:'Vórtex Switch',from:23,to:99,lic:70000,peak:3.6,fav:['Plataformas','Ritmo','Aventura']}];
const SIZES=[{n:'Pequeño',len:10,cost:2000,t:45,m:1,min:1,off:0,bug:1},{n:'Mediano',len:18,cost:15000,t:170,m:2.2,min:3,off:0,bug:1},{n:'Grande',len:28,cost:90000,t:520,m:4,min:5,off:1,bug:2},{n:'AAA',len:40,cost:500000,t:1400,m:7,min:8,off:2,bug:3}];
// oficinas: imagen, centro de la cuadrícula iso y escritorios (a,b) en unidades de (120px,60px)
const OFFICES=[
 {n:'Garage',cap:4,rent:0,cost:0,c:[710,700],g:[2,2],s:236,k:1},
 {n:'Oficina',cap:6,rent:4000,cost:200000,c:[620,730],g:[3,2],s:200,k:0.95},
 {n:'Estudio',cap:9,rent:15000,cost:1500000,c:[710,690],g:[3,3],s:172,k:0.86},
 {n:'Corporativo',cap:12,rent:60000,cost:12000000,c:[630,680],g:[4,3],s:152,k:0.76}];
const UPS=[{id:'m2d',n:'Motor 2D Pro',d:'+15% Gráficos',c:25},{id:'aud',n:'Kit de audio',d:'+20% Sonido',c:30},{id:'qa',n:'QA interno',d:'40% menos bugs',c:40},{id:'agil',n:'Metodologías ágiles',d:'+10% a todo',c:60},{id:'junta',n:'Sala creativa',d:'+20% Creatividad',c:70},{id:'mkt',n:'Departamento de marketing',d:'Publicidad 40% más efectiva',c:80},{id:'m3d',n:'Motor 3D',d:'+30% Gráficos (desde el año 6)',c:90,yr:6},{id:'fun',n:'Laboratorio de juego',d:'+20% Diversión',c:120,yr:8},{id:'online',n:'Servidores online',d:'+15% ventas (desde el año 12)',c:150,yr:12}];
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
 {id:'t2',f:S=>S.proj&&!S.games.length,t:'Tu equipo trabaja solo: cada número que sale es un punto para el juego. Al empezar cada fase eliges el enfoque. Usa <b>&gt;&gt;</b> para adelantar el tiempo.'},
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
const KEL_G='Musical narrativo',KEL_T='Kéltis',EXCL=[KEL_G,KEL_T];
GENRES.push([KEL_G,999,[1,1.5,.8,1.7]]);THEMES.push([KEL_T,999]);
Object.assign(CB,{'Musical narrativo|Kéltis':3,'Musical narrativo|Música':3,'Musical narrativo|Romance':2,'Musical narrativo|Fantasía':2,'Ritmo|Kéltis':3,'Aventura|Kéltis':2,'Terror|Kéltis':0});
COVERS[KEL_T]=22;GENRE_COL[KEL_G]='#ffd23f';
ACH.push({id:'keltis',n:'El easter egg',d:'Contrata a Kéltis.',f:S=>S.staff.some(p=>p.kel)});
TIPS.push({id:'tk',f:S=>S.staff.some(p=>p.kel),t:'¡Kéltis está en tu equipo! Mientras se quede, puedes hacer juegos del género <b>Musical narrativo</b> y con el tema <b>Kéltis</b>. Juntos son una combinación excelente.'});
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
const DECOR_POS=[[[84,592,120],[1200,640,140],[289,756,135],[1125,770,105],[996,443,110],[389,471,115]],[[78,643,114],[1253,559,133],[272,798,128],[1136,792,100],[973,475,104],[358,493,109]],[[75,592,103],[1288,498,120],[315,775,116],[1129,764,90],[1000,438,95],[384,455,99]],[[75,588,102],[1270,480,119],[254,742,115],[1131,761,89],[986,398,94],[387,423,98]]];
const ESPORT_G=['Lucha','Deportes','Estrategia','Carreras','Acción'];
ACH.push({id:'patch',n:'Parcheado',d:'Lanza un parche para uno de tus juegos.',f:S=>S.games.some(g=>g.patched)},
 {id:'dlc',n:'Más contenido',d:'Lanza una expansión.',f:S=>S.games.some(g=>g.dlc)},
 {id:'rem',n:'Clásico renovado',d:'Lanza un remaster.',f:S=>S.games.some(g=>g.rem)},
 {id:'ipo',n:'Campana de apertura',d:'Sal a la bolsa.',f:S=>!!S.ipo},
 {id:'buy',n:'Adquisición',d:'Compra un estudio rival.',f:S=>S.rivals.some(r=>r.owned)},
 {id:'esport',n:'Espectáculo',d:'Crea una liga de esports.',f:S=>(S.leagues||[]).length>0},
 {id:'decor',n:'Decorador',d:'Compra toda la decoración.',f:S=>DECOR.every(d=>(S.decor||{})[d.id])});
