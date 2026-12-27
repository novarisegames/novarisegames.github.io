/* =========================================================
   CONFIGURACIÓN — edita solo esta parte
   Los campos terminados en _en son la versión en inglés
   (se usan en /en/). Si falta uno, se muestra el texto en español.
   ========================================================= */

/* Tienda: todos los botones de compra de la web llevan a este enlace */
window.TIENDA = {
  url: "https://novarisegames.itch.io/reinos-de-leyenda",
  precio: "1,99 $"
};

/* Diario de desarrollo (sección «Novedades»). La más reciente, arriba.
   fecha: "AAAA-MM-DD" (opcional) · etiqueta: texto corto, p. ej. "v0.4" o "Demo" */
// Promoción temporal: se muestra sola entre "desde" y "hasta" (hora de Madrid)
window.PROMO = {
  id:"invierno-2026", desde:"2026-12-17T19:00:00+01:00", hasta:"2027-01-05T19:00:00+01:00",
  url:"https://itch.io/s/239575/rebajas-de-invierno-novarise-winter-sale",
  texto:"❄️ Rebajas de invierno: Reinos de Leyenda y Tidebound a 0,99 $, o los dos por 1,49 $",
  texto_en:"❄️ Winter sale: Realms of Legend and Tidebound for $0.99, or both for $1.49",
  boton:"Ver la oferta", boton_en:"See the deal",
  precio:[["1,99 $","0,99 $"],["$1.99","$0.99"]]  // precio normal → rebajado en botones de compra
};

// Detalle de Navidad en el logo (se muestra solo entre estas fechas)
window.NAVIDAD = { desde:"2026-12-01T00:00:00+01:00", hasta:"2027-01-07T00:00:00+01:00" };

window.NOVEDADES = [
  { fecha:"2026-12-27", etiqueta:"Nuevo", etiqueta_en:"New",
    titulo:"Llega Nova, nuestra red social", titulo_en:"Meet Nova, our social network",
    texto:"Publica, mira videos y cortos, ve cine libre y chatea con tus amigos, todo con la misma cuenta. Gratis y desde 14 años. <a href=\"nova/\">Descubre Nova</a>.",
    texto_en:"Post, watch videos and shorts, enjoy free films and chat with friends, all with one account. Free, ages 14 and up (in Spanish). <a href=\"../nova/\">About Nova</a>." },
  { fecha:"2026-12-26", etiqueta:"Nueva sección", etiqueta_en:"New section",
    titulo:"Nace NovaRise Academy con un ebook de IA", titulo_en:"NovaRise Academy launches with an AI ebook",
    texto:"Nuestra nueva sección para aprender con inteligencia artificial estrena su primer título: «ChatGPT y Claude desde cero», un ebook de 52 páginas con 100 prompts, plantillas y código comentado para crear, programar y automatizar. <a href=\"academy/\">Conócelo</a>.",
    texto_en:"Our new section for learning with artificial intelligence launches its first title: «ChatGPT y Claude desde cero», a 52-page ebook in Spanish with 100 prompts, templates and commented code to create, program and automate. <a href=\"../academy/\">Learn more</a>." },
  { fecha:"2026-12-12", etiqueta:"Nuevo juego", etiqueta_en:"New game",
    titulo:"¡Llega Nova Imperium, estrategia espacial multijugador!", titulo_en:"Nova Imperium is here: multiplayer space strategy!",
    texto:"Abrimos la alpha de nuestro juego más ambicioso: un universo persistente y gratis en el navegador donde cuatro razas se disputan cinco galaxias. Desarrolla tu planeta, investiga, construye flotas, explora con expediciones y forma alianzas con otros jugadores. <a href=\"nova-imperium/\">Descúbrelo</a>.",
    texto_en:"We're opening the alpha of our most ambitious game: a free, persistent universe in your browser where four races fight over five galaxies. Develop your planet, research, build fleets, explore with expeditions and form alliances with other players. <a href=\"nova-imperium/\">Discover it</a>." },
  { fecha:"2026-12-06", etiqueta:"Actualización", etiqueta_en:"Update",
    titulo:"Planeta Nova crece: llega el Planeta Enigma", titulo_en:"Planeta Nova grows: Planet Enigma arrives",
    texto:"Nuevo planeta de lógica con series, balanzas, sudokus, «¿quién es quién?» y la torre de Hanói; 30 niveles de código con 5 jefes; duelos, 10 mascotas que evolucionan y eventos semanales. Y en el panel docente: tareas con fecha límite, informe semanal para familias y duelo de clase en el proyector. <a href=\"planeta-nova/\">Ver Planeta Nova</a>.",
    texto_en:"A new logic planet with series, balances, sudokus, guess who and the Tower of Hanoi; 30 coding levels with 5 bosses; duels, 10 evolving pets and weekly events. And in the teacher dashboard: assignments with due dates, a weekly report for families and a class duel on the projector. <a href=\"planeta-nova/\">See Planeta Nova</a>." },
  { fecha:"2026-12-05", etiqueta:"Nuevo juego", etiqueta_en:"New game",
    titulo:"¡Llega Planeta Nova: mates y código con Nova!", titulo_en:"Planeta Nova is here: math and code with Nova!",
    texto:"Nuestro segundo juego educativo gratis para niños de 6 a 12 años: retos de matemáticas que se adaptan a cada niño, 24 niveles de programación por bloques y un Laboratorio de IA para reparar la nave de Nova. Con panel docente gratuito, sin anuncios y sin registro para jugar. <a href=\"planeta-nova/\">Descúbrelo</a>.",
    texto_en:"Our second free educational game for kids aged 6 to 12: math challenges that adapt to each child, 24 block-coding levels and an AI Lab to repair Nova’s ship. With a free teacher dashboard, no ads and no sign-up to play. <a href=\"planeta-nova/\">Discover it</a>." },
  { fecha:"2026-12-03", etiqueta:"Nueva sección", etiqueta_en:"New section",
    titulo:"Abrimos la sección de juegos educativos", titulo_en:"Our new educational games section",
    texto:"Reunimos en un solo lugar nuestros juegos para aprender jugando, para niños de 6 a 12 años: gratis, sin anuncios y con guía didáctica para clase y casa. CRONOMAPA es el primero y ya estamos preparando el siguiente. <a href=\"juegos-educativos/\">Ver la sección</a>.",
    texto_en:"All our games for learning by playing, for kids aged 6 to 12, now in one place: free, no ads, and with a teaching guide for class and home. CRONOMAPA is the first, and the next one is on its way. <a href=\"educational-games/\">See the section</a>." },
  { fecha:"2026-12-02", etiqueta:"Nuevo juego", etiqueta_en:"New game",
    titulo:"¡Llega CRONOMAPA, nuestro primer juego gratis!", titulo_en:"CRONOMAPA is here, our first free game!",
    texto:"Un juego educativo de historia y geografía para niños de 6 a 12 años, totalmente gratis en la web: viaja por 20 épocas, de los dinosaurios a la Luna, encuentra cada lugar en el mapa del mundo y repara la máquina del tiempo de la Dra. Brújula. Gratis, sin anuncios, en español e inglés, y se instala como una app en el móvil, la tablet o el ordenador.",
    texto_en:"An educational history and geography game for kids aged 6 to 12, completely free on the web: travel through 20 eras, from the dinosaurs to the Moon, find each place on the world map and repair Dr. Compass’s time machine. Free, no ads, in English and Spanish, and it installs as an app on your phone, tablet or computer." },
  { fecha:"2026-11-22", etiqueta:"Anuncio", etiqueta_en:"Announcement",
    titulo:"Presentamos Cronos City, nuestro próximo juego", titulo_en:"Introducing Cronos City, our next game",
    texto:"Ya estamos trabajando en nuestro tercer juego: construye tu ciudad, vive la vida de sus habitantes y conquista ciudades rivales a través de 10 eras, de la Prehistoria al futuro. Todavía no tiene fecha: síguenos en itch.io para enterarte primero.",
    texto_en:"We're already working on our third game: build your city, live the lives of its people and conquer rival cities across 10 eras, from prehistory to the future. No release date yet: follow us on itch.io to hear first." },
  { fecha:"2026-11-22", etiqueta:"Nuevo juego", etiqueta_en:"New game",
    titulo:"¡Tidebound ya está en itch.io!", titulo_en:"Tidebound is out on itch.io!",
    texto:"Nuestro segundo juego, por 1,99 $: supervivencia en alta mar. Tu barco dispara solo; tú navegas, recoges madera y mejoras tu navío. Se juega en el navegador con teclado, mando o pantalla táctil, y su demo gratuita ya se puede jugar desde esta web.",
    texto_en:"Our second game, for $1.99: survival on the open sea. Your ship fires on its own; you sail, collect wood and upgrade your vessel. Plays in the browser with keyboard, gamepad or touch, and its free demo is playable right here on this site." },
  { fecha:"2026-11-22", etiqueta:"Actualización", etiqueta_en:"Update",
    titulo:"¡Nuevos mapas para elegir!", titulo_en:"New maps to choose from!",
    texto:"Hemos añadido seis mapas nuevos de los siete reinos: cordilleras, archipiélagos, cañones, ríos y lagos. Ahora puedes escoger en cuál librar tu partida.",
    texto_en:"We've added six new maps of the seven realms: mountain ranges, archipelagos, canyons, rivers and lakes. You can now choose where to wage your war." },
  { fecha:"2026-11-22", etiqueta:"Demo", etiqueta_en:"Demo",
    titulo:"Demo gratuita en la web", titulo_en:"Free demo on the website",
    texto:"Ya puedes jugar gratis los primeros 5 días de Reinos de Leyenda directamente en el navegador, sin registrarte ni instalar nada.",
    texto_en:"You can now play the first 5 days of Realms of Legend for free, right in your browser, with no sign-up and nothing to install." },
  { fecha:"2026-11-22", etiqueta:"Web", etiqueta_en:"Website",
    titulo:"Nueva web de NovaRise Games", titulo_en:"New NovaRise Games website",
    texto:"Estrenamos casa: toda la información de Reinos de Leyenda, sus héroes y nuestros próximos proyectos en un solo sitio, en español e inglés.",
    texto_en:"We have a new home: everything about Realms of Legend, its heroes and our upcoming projects in one place, in Spanish and English." },
  { fecha:"2026-11-21", etiqueta:"Lanzamiento", etiqueta_en:"Launch",
    titulo:"¡Reinos de Leyenda ya está a la venta en itch.io!", titulo_en:"Realms of Legend is out now on itch.io!",
    texto:"Lanzamos el juego completo en acceso anticipado por 1,99 $: campaña de 6 misiones, 7 reinos, 14 héroes y 39 criaturas. Y seguimos trabajando en él.",
    texto_en:"We launched the full game in early access for $1.99: a 6-mission campaign, 7 realms, 14 heroes and 39 creatures. And we keep working on it." }
];

/* Añade aquí cada nuevo proyecto. status: "live" | "early" | "dev" | "soon"
   Usa "imagen" con la ruta de una imagen propia, o "arte" para una ilustración provisional.
   enlaces: enlaces de texto (Descubrir, Demo…). boton: botón principal al pie de la tarjeta.
   Cada uno: {texto, texto_en, url}; añade ancla:true para "#seccion" o interno:true para rutas de la web. */
window.PROYECTOS = [
  { titulo:"Nova Imperium", titulo_en:"Nova Imperium",
    texto:"Estrategia espacial multijugador y gratis en el navegador: elige entre cuatro razas, desarrolla tu planeta, construye flotas y conquista cinco galaxias con tus aliados. Alpha abierta.",
    texto_en:"Free multiplayer space strategy in your browser: choose one of four races, develop your planet, build fleets and conquer five galaxies with your allies. Open alpha.",
    status:"early", chips:["Gratis","Estrategia espacial","Multijugador"], chips_en:["Free","Space strategy","Multiplayer"],
    imagen:"assets/img/nova-imperium/portada-es.webp", imagen_en:"assets/img/nova-imperium/portada-en.webp",
    enlaces:[ {texto:"Descubrir", texto_en:"Discover", url:"nova-imperium/", url_en:"nova-imperium/", pagina:true},
              {texto:"Demo sin registro", texto_en:"Demo, no sign-up", url:"https://jonelpd.github.io/-Nova-Imperium/index.html"} ],
    boton:{texto:"Jugar gratis", texto_en:"Play for free", url:"https://jonelpd.github.io/-Nova-Imperium/online.html"} },
  { titulo:"Planeta Nova", titulo_en:"Planeta Nova",
    texto:"Juego educativo y gratuito de matemáticas, programación y lógica para niños de 6 a 12 años: retos que se adaptan a cada niño, 30 niveles de código por bloques, el Planeta Enigma de lógica y panel docente gratis.",
    texto_en:"A free educational math, coding and logic game for kids aged 6 to 12: challenges that adapt to each child, 30 block-coding levels, the Planet Enigma logic puzzles and a free teacher dashboard.",
    status:"live", chips:["Gratis","Educativo","6-12 años"], chips_en:["Free","Educational","Ages 6-12"],
    imagen:"assets/img/planeta-nova/portada-es.webp", imagen_en:"assets/img/planeta-nova/portada-en.webp",
    enlaces:[ {texto:"Descubrir", texto_en:"Discover", url:"planeta-nova/", url_en:"planeta-nova/", pagina:true},
              {texto:"Panel docente", texto_en:"Teacher dashboard", url:"planeta-nova/jugar/docente.html", url_en:"planeta-nova/jugar/docente.html", interno:true} ],
    boton:{texto:"Jugar gratis", texto_en:"Play for free", url:"planeta-nova/jugar/", interno:true} },
  { titulo:"CRONOMAPA", titulo_en:"CRONOMAPA",
    texto:"Juego educativo y gratuito de historia y geografía para niños de 6 a 12 años: viaja por 20 épocas, encuentra cada lugar en el mapa y repara la máquina del tiempo. Sin anuncios y se instala como app.",
    texto_en:"A free educational history and geography game for kids aged 6 to 12: travel through 20 eras, find each place on the map and repair the time machine. No ads, and it installs as an app.",
    status:"live", chips:["Gratis","Educativo","6-12 años"], chips_en:["Free","Educational","Ages 6-12"],
    imagen:"assets/img/cronomapa/portada-es.webp", imagen_en:"assets/img/cronomapa/portada-en.webp",
    enlaces:[ {texto:"Descubrir", texto_en:"Discover", url:"cronomapa/", url_en:"cronomapa/", pagina:true},
              {texto:"Instalar la app", texto_en:"Install the app", url:"cronomapa/#instalar", url_en:"cronomapa/#instalar", pagina:true} ],
    boton:{texto:"Jugar gratis", texto_en:"Play for free", url:"cronomapa/jugar/", interno:true} },
  { titulo:"Reinos de Leyenda", titulo_en:"Realms of Legend",
    texto:"Estrategia fantástica por turnos. Ya jugable en acceso anticipado por 1,99&nbsp;$, y sigue creciendo.",
    texto_en:"Turn-based fantasy strategy. Playable now in early access for $1.99, and still growing.",
    status:"early", chips:["Estrategia","Por turnos","Navegador"], chips_en:["Strategy","Turn-based","Browser"],
    imagen:"assets/img/portada/portada-es.webp", imagen_en:"assets/img/portada/portada-en.webp",
    enlaces:[ {texto:"Descubrir", texto_en:"Discover", url:"reinos-de-leyenda/", url_en:"realms-of-legend/", pagina:true},
              {texto:"Demo gratis", texto_en:"Free demo", url:"demo/", interno:true} ],
    boton:{texto:"Comprar · 1,99 $", texto_en:"Buy · $1.99", url:"https://novarisegames.itch.io/reinos-de-leyenda"} },
  { titulo:"Tidebound", titulo_en:"Tidebound",
    texto:"Sobrevive en alta mar. Tu barco dispara solo: tú solo navega, recoge madera y mejora tu navío entre tormentas, noches cerradas y tesoros. Juego completo por 1,99&nbsp;$.",
    texto_en:"Survive on the open sea. Your ship fires on its own: just sail, collect wood and upgrade your vessel through storms, dark nights and treasure. Full game for $1.99.",
    status:"live", chips:["Supervivencia naval","Acción","Navegador"], chips_en:["Naval survival","Action","Browser"],
    imagen:"assets/img/tidebound/portada.webp", arte:"olas",
    enlaces:[ {texto:"Descubrir", texto_en:"Discover", url:"tidebound/", url_en:"tidebound/", pagina:true},
              {texto:"Demo gratis", texto_en:"Free demo", url:"tidebound/demo/", interno:true} ],
    boton:{texto:"Comprar · 1,99 $", texto_en:"Buy · $1.99", url:"https://novarisegames.itch.io/tidebound"} },
  { titulo:"Cronos City", titulo_en:"Cronos City",
    texto:"Construye tu ciudad, vive la vida de sus habitantes y conquista ciudades rivales a través de 10 eras de la historia. En desarrollo.",
    texto_en:"Build your city, live the lives of its people and conquer rival cities across 10 eras of history. In development.",
    status:"dev", chips:["Construcción","Simulación","Estrategia"], chips_en:["City building","Simulation","Strategy"],
    imagen:"assets/img/cronos/cronos-portada.webp?v=3",
    enlaces:[ {texto:"Descubrir", texto_en:"Discover", url:"#cronos", ancla:true} ],
    boton:{texto:"Seguir el desarrollo", texto_en:"Follow development", url:"https://novarisegames.itch.io", sec:true} }
];

/* Reinos del juego: color de acento y nombre oficial en inglés */
window.REINOS = {
  "Alba Violeta":      "#b98cff",
  "Torre Azul":        "#5d8dff",
  "Fortaleza Bermeja": "#e5483d",
  "Corona de Hielo":   "#9fe3ff",
  "Ceniza Ardiente":   "#ff7a2f",
  "Puerto Sur":        "#4fb3e8",
  "Oasis Dorado":      "#f0c94a"
};
window.REINOS_EN = {
  "Alba Violeta":"Violet Dawn", "Torre Azul":"Blue Tower", "Fortaleza Bermeja":"Crimson Fortress",
  "Corona de Hielo":"Crown of Ice", "Ceniza Ardiente":"Burning Ash", "Puerto Sur":"South Harbor", "Oasis Dorado":"Golden Oasis"
};

/* Héroes que aparecen en la galería. Las imágenes están en assets/img/heroes/
   (archivo.webp para la miniatura y archivo-grande.webp para el visor).
   bio: frase opcional que se muestra al abrir el retrato. */
window.HEROES = [
  { nombre:"Aldric",  clase:"Guardabosques", clase_en:"Ranger", reino:"Alba Violeta", img:"guardabosques-flores",
    bio:"Criado entre los bosques violeta, conoce cada sendero del reino y nunca se pierde.",
    bio_en:"Raised among the violet woods, he knows every trail of the realm and never gets lost." },
  { nombre:"Elowen",  clase:"Guardabosques", clase_en:"Ranger", reino:"Alba Violeta", img:"arquera-elfica" },
  { nombre:"Selene",  clase:"Archimaga", clase_en:"Archmage", reino:"Torre Azul", img:"archimaga-azul",
    bio:"Estudió siglos en la Torre Azul; prefiere un buen conjuro a una espada.",
    bio_en:"She studied for centuries in the Blue Tower; she prefers a good spell to a sword." },
  { nombre:"Roland",  clase:"Caballero", clase_en:"Knight", reino:"Fortaleza Bermeja", img:"caballero-leon",
    bio:"Jinete leal de la guardia roja, cree que el honor se demuestra a caballo.",
    bio_en:"Loyal rider of the red guard, he believes honor is proven on horseback." },
  { nombre:"Brienne", clase:"Caballera", clase_en:"Knight", reino:"Fortaleza Bermeja", img:"guerrera-leon" },
  { nombre:"Isolde",  clase:"Hechicera de escarcha", clase_en:"Frost sorceress", reino:"Corona de Hielo", img:"reina-de-hielo",
    bio:"Hechicera de las cumbres heladas: su susurro congela el aliento.",
    bio_en:"Sorceress of the frozen peaks: her whisper freezes the breath." },
  { nombre:"Bjorn",   clase:"Hechicero de escarcha", clase_en:"Frost sorcerer", reino:"Corona de Hielo", img:"guerrero-del-norte" },
  { nombre:"Kharn",   clase:"Señor de la guerra", clase_en:"Warlord", reino:"Ceniza Ardiente", img:"senor-volcanico",
    bio:"Veterano del volcán, manda con el hierro y el miedo.",
    bio_en:"Veteran of the volcano, he rules with iron and fear." },
  { nombre:"Marea",   clase:"Capitana corsaria", clase_en:"Corsair captain", reino:"Puerto Sur", img:"marea-guardiana" },
  { nombre:"Amon",    clase:"Hechicero del desierto", clase_en:"Desert sorcerer", reino:"Oasis Dorado", img:"rey-del-desierto",
    bio:"Sabio del desierto que lee el destino en la arena.",
    bio_en:"Desert sage who reads destiny in the sand." }
];

/* Mapas que se pueden escoger en el juego (sección «Elige tu mapa»).
   Imágenes en assets/img/mapas/ (archivo.webp miniatura, archivo-grande.webp visor). */
window.MAPAS = [
  { img:"tierras-rotas", nombre:"Tierras Rotas", nombre_en:"Broken Lands", etiqueta:"Original", etiqueta_en:"Original",
    texto:"El mapa original de Reinos de Leyenda: un reino dividido donde empieza la leyenda.",
    texto_en:"The original Realms of Legend map: a divided realm where the legend begins." },
  { img:"costa-de-los-faros", nombre:"Costa de los Faros", nombre_en:"Lighthouse Coast", etiqueta:"Nuevo", etiqueta_en:"New",
    texto:"Los faros vigilan la costa mientras un mar interior rodea el castillo central.",
    texto_en:"Lighthouses watch over the coast while an inland sea surrounds the central castle." },
  { img:"corona-de-cristal", nombre:"Corona de Cristal", nombre_en:"Crystal Crown", etiqueta:"Nuevo", etiqueta_en:"New",
    texto:"Ríos y cascadas descienden entre cuevas de cristal hasta el corazón del continente.",
    texto_en:"Rivers and waterfalls run past crystal caves down to the heart of the continent." },
  { img:"reinos-elementales", nombre:"Reinos Elementales", nombre_en:"Elemental Realms", etiqueta:"Nuevo", etiqueta_en:"New",
    texto:"Hielo, fuego, arena y bosque rodean una meseta central cercada por cañones y puentes de piedra.",
    texto_en:"Ice, fire, sand and forest surround a central plateau ringed by canyons and stone bridges." },
  { img:"confin-de-los-siete-reinos", nombre:"Confín de los Siete Reinos", nombre_en:"Edge of the Seven Realms", etiqueta:"Nuevo", etiqueta_en:"New",
    texto:"Caminos y arroyos unen los siete reinos hasta el último confín, con minas de oro en cada rincón.",
    texto_en:"Trails and streams link the seven realms to the farthest edge, with gold mines in every corner." },
  { img:"cordillera-blanca", nombre:"La Cordillera Blanca", nombre_en:"The White Ridge", etiqueta:"Nuevo", etiqueta_en:"New",
    texto:"Una gran cordillera nevada parte el continente en dos. Elegir por dónde cruzarla lo cambia todo.",
    texto_en:"A great snowy ridge splits the continent in two. Choosing where to cross changes everything." },
  { img:"archipielago", nombre:"El Archipiélago", nombre_en:"The Archipelago", etiqueta:"Nuevo", etiqueta_en:"New",
    texto:"Los siete reinos repartidos en islas unidas por puentes: quien controla los pasos, controla el mapa.",
    texto_en:"The seven realms spread across islands linked by bridges: whoever holds the crossings holds the map." }
];

/* Tidebound: las 7 épocas de barcos y los jefes (imágenes en assets/img/tidebound/) */
window.TB_ERAS = [
  { img:"era-prehistoria", nombre:"Prehistoria", nombre_en:"Prehistoric", texto:"Canoa de troncos con vela de piel", texto_en:"Log canoe with a hide sail" },
  { img:"era-antigua",     nombre:"Antigua",     nombre_en:"Ancient",     texto:"Galera de remos con espolón de bronce", texto_en:"Oared galley with a bronze ram" },
  { img:"era-medieval",    nombre:"Medieval",    nombre_en:"Medieval",    texto:"Coca fortificada con castillos de proa y popa", texto_en:"Fortified cog with fore and aft castles" },
  { img:"era-piratas",     nombre:"Piratas",     nombre_en:"Pirates",     texto:"Galeón de guerra cargado de cañones", texto_en:"War galleon bristling with cannons" },
  { img:"era-industrial",  nombre:"Industrial",  nombre_en:"Industrial",  texto:"Vapor de ruedas que desafía la tormenta", texto_en:"Paddle steamer that defies the storm" },
  { img:"era-moderna",     nombre:"Moderna",     nombre_en:"Modern",      texto:"Fragata con helipuerto entre el hielo", texto_en:"Frigate with a helipad among the ice" },
  { img:"era-futurista",   nombre:"Futurista",   nombre_en:"Futuristic",  texto:"Nave flotante de energía sobre el océano", texto_en:"Hovering energy ship above the ocean" }
];
window.TB_JEFES = [
  { img:"jefe-kraken",   nombre:"El Kraken",   nombre_en:"The Kraken",   texto:"¡El Kraken despierta! Sus tentáculos surgen del agua en plena noche.", texto_en:"The Kraken awakens! Its tentacles rise from the water in the dead of night." },
  { img:"jefe-leviatan", nombre:"El Leviatán", nombre_en:"The Leviathan", texto:"¡Un Leviatán se acerca! Una mole de roca y fuego bajo la tormenta.", texto_en:"A Leviathan approaches! A mass of rock and fire beneath the storm." }
];

/* Capturas de la sección "Así se juega". Las imágenes están en assets/img/capturas/
   (archivo.webp para la miniatura y archivo-grande.webp para la vista grande). */
window.CAPTURAS = [
  { img:"mapa-exploracion",
    texto:"Explorando el mapa con Aldric, el Guardabosques: recursos, hechizos y el diario de cada día.",
    texto_en:"Exploring the map with Aldric the Ranger: resources, spells and the daily log." },
  { img:"mapa-tutorial",
    texto:"El tutorial guiado enseña a capturar minas para conseguir recursos cada día.",
    texto_en:"The guided tutorial teaches you to capture mines to earn resources every day." }
];
/* ========================================================= */

// Carrusel de destacados de la portada (estilo Steam). Cada juego enlaza a su página propia.
// "capturas": img = miniatura, grande = imagen que se muestra al pasar el ratón.
window.CARRUSEL = [
  { titulo:"Nova Imperium", titulo_en:"Nova Imperium", fuente:"cinzel", color:"#f3d28c",
    pagina:"nova-imperium/", pagina_en:"nova-imperium/",
    portada:"assets/img/nova-imperium/portada-es.webp", portada_en:"assets/img/nova-imperium/portada-en.webp",
    texto:"Estrategia espacial multijugador en el navegador. Cuatro razas se disputan cinco galaxias: desarrolla tu planeta, construye flotas, explora y forma alianzas en un universo persistente.",
    texto_en:"Multiplayer space strategy in your browser. Four races fight over five galaxies: develop your planet, build fleets, explore and form alliances in a persistent universe.",
    status:"early", tags:["Gratis","Estrategia espacial","Multijugador","Navegador"], tags_en:["Free","Space strategy","Multiplayer","Browser"],
    precio:"Gratis", precio_en:"Free", gratis:true,
    demo:"https://jonelpd.github.io/-Nova-Imperium/online.html", extra:{texto:"🛰️ Demo sin registro", texto_en:"🛰️ Demo, no sign-up", url:"https://jonelpd.github.io/-Nova-Imperium/index.html", url_en:"https://jonelpd.github.io/-Nova-Imperium/index.html"},
    capturas:[
      {img:"assets/img/nova-imperium/cap-planeta.webp", grande:"assets/img/nova-imperium/cap-planeta-grande.webp"},
      {img:"assets/img/nova-imperium/cap-batalla.webp", grande:"assets/img/nova-imperium/cap-batalla-grande.webp"},
      {img:"assets/img/nova-imperium/cap-galaxia.webp", grande:"assets/img/nova-imperium/cap-galaxia-grande.webp"},
      {img:"assets/img/nova-imperium/cap-razas.webp", grande:"assets/img/nova-imperium/cap-razas-grande.webp"} ] },
  { titulo:"Planeta Nova", titulo_en:"Planeta Nova", fuente:"", color:"#ffd23a",
    pagina:"planeta-nova/", pagina_en:"planeta-nova/",
    portada:"assets/img/planeta-nova/portada-es.webp", portada_en:"assets/img/planeta-nova/portada-en.webp",
    texto:"Juego educativo gratis de matemáticas y programación para niños de 6 a 12 años. Repara la nave de Nova con retos de mates adaptativos, programación por bloques y los enigmas de lógica del Planeta Enigma.",
    texto_en:"A free educational math and coding game for kids aged 6 to 12. Repair Nova’s ship with adaptive math challenges, block coding and the logic puzzles of Planet Enigma.",
    status:"live", tags:["Gratis","Educativo","Niños 6-12","Mates y programación"], tags_en:["Free","Educational","Kids 6-12","Math & coding"],
    precio:"Gratis", precio_en:"Free", gratis:true,
    demo:"planeta-nova/jugar/", extra:{texto:"📊 Panel docente", texto_en:"📊 Teacher dashboard", url:"planeta-nova/#docentes", url_en:"planeta-nova/#docentes"},
    capturas:[
      {img:"assets/img/planeta-nova/cap-numeros-es.webp", grande:"assets/img/planeta-nova/cap-numeros-es-grande.webp"},
      {img:"assets/img/planeta-nova/cap-codigo-es.webp", grande:"assets/img/planeta-nova/cap-codigo-es-grande.webp"},
      {img:"assets/img/planeta-nova/cap-enigma-es.webp", grande:"assets/img/planeta-nova/cap-enigma-es-grande.webp"},
      {img:"assets/img/planeta-nova/cap-portada-es.webp", grande:"assets/img/planeta-nova/portada-grande-es.webp"} ] },
  { titulo:"CRONOMAPA", titulo_en:"CRONOMAPA", fuente:"", color:"#ffd24a",
    pagina:"cronomapa/", pagina_en:"cronomapa/",
    portada:"assets/img/cronomapa/portada-es.webp", portada_en:"assets/img/cronomapa/portada-en.webp",
    texto:"Juego educativo gratis de historia y geografía para niños de 6 a 12 años. Viaja por 20 épocas, encuentra el lugar en el mapa del mundo y repara la máquina del tiempo de la Dra. Brújula.",
    texto_en:"A free educational history and geography game for kids aged 6 to 12. Travel through 20 eras, find the place on the world map and repair Dr. Compass’s time machine.",
    status:"live", tags:["Gratis","Educativo","Niños 6-12","Historia y geografía"], tags_en:["Free","Educational","Kids 6-12","History & geography"],
    precio:"Gratis", precio_en:"Free", gratis:true,
    demo:"cronomapa/jugar/", extra:{texto:"📲 Instalar la app", texto_en:"📲 Install the app", url:"cronomapa/#instalar", url_en:"cronomapa/#instalar"},
    capturas:[
      {img:"assets/img/cronomapa/cap-mapa-es.webp", grande:"assets/img/cronomapa/cap-mapa-es-grande.webp"},
      {img:"assets/img/cronomapa/cap-preguntas-es.webp", grande:"assets/img/cronomapa/cap-preguntas-es-grande.webp"},
      {img:"assets/img/cronomapa/cap-pasaporte-es.webp", grande:"assets/img/cronomapa/cap-pasaporte-es-grande.webp"},
      {img:"assets/img/cronomapa/cap-portada-es.webp", grande:"assets/img/cronomapa/portada-grande-es.webp"} ] },
  { titulo:"Reinos de Leyenda", titulo_en:"Realms of Legend", fuente:"cinzel", color:"#ffd98a",
    pagina:"reinos-de-leyenda/", pagina_en:"realms-of-legend/",
    portada:"assets/img/portada/portada-es.webp", portada_en:"assets/img/portada/portada-en.webp",
    texto:"Estrategia fantástica por turnos. Siete reinos luchan por la supremacía: elige el tuyo, recluta a sus héroes y conviértelo en leyenda.",
    texto_en:"Turn-based fantasy strategy. Seven realms fight for supremacy: choose yours, recruit its heroes and turn it into a legend.",
    status:"early", tags:["Estrategia","Por turnos","Fantasía","Navegador"], tags_en:["Strategy","Turn-based","Fantasy","Browser"],
    precio:"1,99 $", precio_en:"$1.99",
    demo:"demo/", compra:"https://novarisegames.itch.io/reinos-de-leyenda",
    capturas:[
      {img:"assets/img/capturas/mapa-exploracion.webp", grande:"assets/img/capturas/mapa-exploracion-grande.webp?v=wm1"},
      {img:"assets/img/banner-caballero.webp", grande:"assets/img/banner-caballero.webp"},
      {img:"assets/img/mapas/costa-de-los-faros.webp", grande:"assets/img/mapas/costa-de-los-faros-grande.webp?v=wm1"},
      {img:"assets/img/capturas/mapa-tutorial.webp", grande:"assets/img/capturas/mapa-tutorial-grande.webp?v=wm1"} ] },
  { titulo:"Tidebound", titulo_en:"Tidebound", fuente:"cinzel", color:"#7fd8ff",
    pagina:"tidebound/", pagina_en:"tidebound/",
    portada:"assets/img/tidebound/portada.webp",
    texto:"Supervivencia en alta mar. Tu barco dispara solo: tú navega, recoge madera y evoluciónalo a través de 7 épocas, del Kraken al Leviatán.",
    texto_en:"Survival on the open sea. Your ship fires on its own: you sail, collect wood and evolve it through 7 eras, from the Kraken to the Leviathan.",
    status:"live", tags:["Supervivencia naval","Acción","Navegador"], tags_en:["Naval survival","Action","Browser"],
    precio:"1,99 $", precio_en:"$1.99",
    demo:"tidebound/demo/", compra:"https://novarisegames.itch.io/tidebound",
    capturas:[
      {img:"assets/img/tidebound/jefe-kraken.webp", grande:"assets/img/tidebound/jefe-kraken-grande.webp?v=wm1"},
      {img:"assets/img/tidebound/era-piratas.webp", grande:"assets/img/tidebound/era-piratas-grande.webp?v=wm1"},
      {img:"assets/img/tidebound/era-futurista.webp", grande:"assets/img/tidebound/era-futurista-grande.webp?v=wm1"},
      {img:"assets/img/tidebound/jefe-leviatan.webp", grande:"assets/img/tidebound/jefe-leviatan-grande.webp?v=wm1"} ] }
];
