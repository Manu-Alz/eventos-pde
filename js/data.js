/* data.js · los eventos
   Es el archivo que se edita cada vez que se publica algo.
   Los eventos desaparecen solos después de su fecha (date, o endDate si dura varios días).

   ┌─ CAMPOS ────────────────────────────────────────────────────────────────────────────┐
   │ title      nombre del evento                                          (obligatorio) │
   │ cat        categoría: tiene que existir en CATS (config.js)           (obligatorio) │
   │ date       fecha "AAAA-MM-DD"                                         (obligatorio) │
   │ time       hora "22:00" o "A confirmar"                               (obligatorio) │
   │ place      lugar; arma solo el link a Google Maps                     (obligatorio) │
   │ desc       descripción corta (1 o 2 líneas)                           (obligatorio) │
   │ contact    botón de contacto: link de WhatsApp, Instagram o "mailto:..."            │
   │ tickets    link de entradas -> embed "Comprar entradas"                             │
   │ affiliate  true si el link de tickets ya es un link de afiliado tuyo                │
   │ rrpp       true si la productora te aprobó como RRPP: suma tu código (RRPP, config) │
   │ gratis     true si la entrada es libre: sale en el filtro "Gratis" de la agenda      │
   │ price      precio de referencia, ej. "Desde USD 40" (sale en su página)             │
   │ link       otro link (web, programa, reservas) -> embed; solo si no hay tickets     │
   │ linkLabel  texto del embed de link, ej. "Ver programa" (por defecto "Más información")│
   │ map        link exacto de Google Maps (si no, se arma con place)                    │
   │ geo        [latitud, longitud] para el mapa. Si el lugar está en VENUES (config.js) │
   │            no hace falta: el pin sale solo                                          │
   │ endDate    último día, si dura varios días                                          │
   │ photo      nombre del archivo en img/eventos/, ej. "solomun-open-park.webp"         │
   │            (fondo de la tarjeta y póster de la portada; sin foto: degradé de color)  │
   │ portada    true -> aparece en el slider de la portada (máx. 6, los más cercanos)   │
   │ traslado   true/false: fuerza o apaga el "Traslado con chofer". Sin este campo sale   │
   │            solo en Fiestas y Música en vivo con tickets (RIDE_CATS, config.js)     │
   │ from       primer día visible, "AAAA-MM-DD" (opcional; si no, se ve ya)             │
   │ until      último día visible = fin de los días pagados (opcional)                │
   └─────────────────────────────────────────────────────────────────────────────────────┘

   SOLO PUNTA DEL ESTE: la agenda es local (Punta del Este, La Barra, Manantiales, José Ignacio,
   Maldonado). Los eventos de Montevideo u otras ciudades no se publican.
   FOTOS: nombre en minúsculas y con guiones, igual al evento: "artista-lugar.webp" (ej. adam-ten-polo-medellin.webp).
   PORTADA: el plan Portada = ponerle `portada: true` al evento. Sin eso solo sale en la agenda.
   Cada publicación muestra UN embed: primero entradas (tickets) y, si no hay, el link libre. */

const EV = [

  /* Fiestas: calendario de urubus.com.uy y ticketeras. Las horas y lugares marcados "A confirmar"
     se completan con cada organización antes de publicar. Categorías sin eventos: sumá los tuyos. */
  {
    title: "Solomun en Open Park",
    cat: "Fiestas", date: "2026-12-29", time: "23:59",
    place: "Open Park, El Placer (puente de La Barra)",
    desc: "Solomun, el DJ bosnio-alemán fundador del sello Diynamic y figura de Ibiza, llega a la carpa de Open Park con su deep y tech house melódico. Una de las noches más esperadas del cierre de 2026 en Punta del Este.",
    tickets: "https://app.entraste.com/events/solomun-pde-2026", price: "Desde USD 130",
    photo: "solomun-open-park.webp",
    portada: true
  },
  {
    title: "Black Coffee: Noche de Año Nuevo",
    cat: "Fiestas", date: "2026-12-31", time: "23:00",
    place: "Cipriani, Punta del Este",
    tickets: "https://get-in.com/en/ciprianinye31",
    desc: "El sudafricano Black Coffee, ganador de un Grammy y referente del afro house, recibe el 2027 en Cipriani para la noche más larga del año, en una de las sedes más exclusivas de la costa.",
    photo: "black-coffee-cipriani.webp",
    portada: true
  },
  {
    title: "Jamie Jones + Franky Rizardo",
    cat: "Fiestas", date: "2026-12-31", time: "A confirmar",
    place: "MACA, Punta del Este",
    desc: "Jamie Jones, del sello Hot Creations y las fiestas Paradise de Ibiza, junto al holandés Franky Rizardo: house y tech house de pista para despedir 2026 en MACA, dentro de Reveillon Punta del Este. Hora a confirmar con la organización.",
    tickets: "https://www.ingresse.com/reveillon-punta-del-este-2627/",
    portada: true,
    photo: "jamie-jones-franky-rizardo-maca.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Hot Since 82: NYE 2027",
    cat: "Fiestas", date: "2026-12-31", time: "23:55",
    place: "Medellín Polo Club, Ruta 10 km 176 (Punta del Este)",
    tickets: "https://venti.live/evento/hot-since-82-NYE-la-finca-%26-fragment", price: "Desde USD 120",
    desc: "Hot Since 82, el productor británico detrás de Knee Deep In Sound, encabeza el Año Nuevo en La Pista del Medellín Polo Club junto a Manu Desrets y Báez & Saint.",
    photo: "hot-since-82-polo-medellin.webp",
    portada: true
  },
  {
    title: "Music On: Marco Carola B2B Dennis Cruz",
    cat: "Fiestas", date: "2027-01-02", time: "23:00",
    place: "Open Park, El Placer",
    desc: "Marco Carola, el DJ italiano fundador de Music On, toca b2b con Dennis Cruz en Open Park, con Mau P, Frank Storm y Anto Zagu. Tech house de pista para abrir enero con una de las marcas más reconocidas del club.",
    tickets: "https://entraste.com/evento/music-on-pde-2027", price: "Desde USD 75",
    photo: "music-on-open-park.webp",
    portada: true
  },
  {
    title: "FOMO Fest",
    cat: "Fiestas", date: "2027-01-15", time: "16:00",
    place: "Open Park, El Placer",
    desc: "Festival de música electrónica de dos días en Open Park con Artbat, Boris Brejcha, Colyn, Innellea y Tale of Us: lo mejor del melodic techno y del high-tech minimal en un solo line-up. El viernes abren puertas a las 16:00.",
    link: "https://www.technoairlines.com/festival/fomo-fest-punta-del-este-uruguay-2027", linkLabel: "Más información",
    endDate: "2027-01-16",
    portada: true,
    photo: "fomo-fest-open-park.webp"
  },
  {
    title: "Adam Ten b2b Mita Gami",
    cat: "Fiestas", date: "2026-12-26", time: "23:00",
    place: "Medellín Polo Club, Ruta 10 km 176 (Punta del Este)",
    desc: "Adam Ten y Mita Gami, dos nombres de la escena house y tech house internacional, se juntan en un b2b para abrir la temporada en La Pista del Medellín Polo Club, con Facundo Mohrr y Mar Monzon en la previa.",
    tickets: "https://redtickets.uy/evento/PM-Pres-ADAM-TEN-b2b-MITA-GAMI/33628/", price: "Desde $ 2.520",
    photo: "adam-ten-polo-medellin.webp"
  },
  {
    title: "Nick Warren + Sébastien Léger",
    cat: "Fiestas", date: "2026-12-27", time: "19:00",
    place: "Narbona Wine Lodge, Punta del Este",
    tickets: "https://venti.live/evento/MY-TRIBE-Opening-You-Are-My-Tribe", price: "Desde USD 100",
    desc: "My Tribe en Narbona Wine Lodge, desde las 19:00: Nick Warren, leyenda del progressive house británico (Way Out West), junto al francés Sébastien Léger, ffiña y Jero Rosella. Música para el atardecer y para seguir de largo.",
    photo: "nick-warren-narbona.webp"
  },
  {
    title: "Blavicio en Open Park",
    cat: "Fiestas", date: "2026-12-28", time: "23:59",
    place: "Open Park, El Placer",
    desc: "Primera fecha de Blavicio en Open Park esta temporada: una noche de música electrónica bajo la carpa de El Placer, junto al puente de La Barra. Entradas en Entraste; la grilla se confirma con la organización.",
    tickets: "https://app.entraste.com/events/blavicio-1st-chapter-at-open-park", price: "Desde USD 50",
    photo: "blavicio-open-park.webp"
  },
  {
    title: "ANOTR en Cipriani",
    cat: "Fiestas", date: "2026-12-28", time: "23:00",
    place: "Cipriani, Punta del Este",
    tickets: "https://get-in.com/en/ciprianinye28",
    desc: "ANOTR, el dúo de house y techno melódico que llena pistas en todo el mundo, pasa por Cipriani en una de las sedes más exclusivas de Punta del Este.",
    photo: "anotr-cipriani.webp"
  },
  {
    title: "Corona Sunset",
    cat: "Fiestas", date: "2026-12-30", time: "18:00",
    place: "Ruta 104 km 3,5, Manantiales",
    desc: "Corona Sunset vuelve a Manantiales: música al atardecer desde las 18:00, con la mejor hora de luz de la costa. Line-up a confirmar.",
    tickets: "https://app.entraste.com/events/corona-sunset", price: "Desde USD 45",
    photo: "corona-sunset-manantiales.webp"
  },
  {
    title: "Artbat · Mind Against · Mellino",
    cat: "Fiestas", date: "2027-01-03", time: "A confirmar",
    place: "Narbona Wine Lodge, Punta del Este",
    tickets: "https://venti.live/evento/artbat-mind-against-mariano-mellino-x-endless-sound",
    desc: "Tres nombres del melodic techno en una sola noche en Narbona Wine Lodge: Artbat, el dúo ucraniano que llena festivales en todo el mundo, Mind Against y Mellino. Hora a confirmar.",
    photo: "artbat-mind-against-mellino.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Adriatique en Arcana",
    cat: "Fiestas", date: "2027-01-03", time: "16:00",
    place: "Arcana, Museo Atchugarry, Ruta 104 km 4,5 (Manantiales)",
    tickets: "https://venti.live/evento/arcana-experience-3-de-enero-en-punta-del-este", price: "Desde USD 35",
    desc: "Arcana Punta del Este en el Museo Atchugarry, con Adriatique, el dúo suizo de melodic house y techno detrás del sello Siamese, más NIM y Peter Guzman. Una tarde de música electrónica entre arte y escultura en Manantiales.",
    photo: "adriatique-arcana.webp"
  },
  {
    title: "Miss Monique y Juan Hansen en Open Park",
    cat: "Fiestas", date: "2027-01-04", time: "23:00",
    place: "Open Park, El Placer",
    tickets: "https://app.entraste.com/events/miss-monique-pde-2027", price: "Desde USD 60",
    desc: "Miss Monique, la DJ ucraniana referente del progressive house y el melodic techno, comparte noche con Juan Hansen en la carpa de Open Park.",
    photo: "miss-monique-open-park.webp"
  },
  {
    title: "Blavicio en Open Park (2.ª fecha)",
    cat: "Fiestas", date: "2027-01-05", time: "23:59",
    place: "Open Park, El Placer",
    tickets: "https://app.entraste.com/events/blavicio-5-de-enero", price: "Desde USD 70",
    desc: "Segunda fecha de Blavicio en Open Park esta temporada, bajo la carpa de El Placer, junto al puente de La Barra. Entradas en Entraste.",
    photo: "blavicio-open-park.webp"
  },
  {
    title: "Chris Stussy en Open Park",
    cat: "Fiestas", date: "2027-01-09", time: "23:00",
    place: "Open Park, El Placer",
    tickets: "https://app.entraste.com/events/key-presenta-chris-stassy", price: "Desde USD 38",
    desc: "Chris Stussy, el productor holandés del sello Up The Stuss, trae su house cálido y de groove a Open Park. Una noche de enero para bailar.",
    photo: "chris-stussy-open-park.webp"
  },
  {
    title: "Colyn en Playa Brava",
    cat: "Fiestas", date: "2026-12-27", time: "21:00",
    place: "Roll & Rock Beach House, Parada 8, Playa Brava",
    tickets: "https://venti.live/evento/colyn-27-de-diciembre-en-pde", price: "Desde USD 80",
    desc: "Colyn, uno de los nombres que más suena en el melodic techno actual, toca frente al mar en Roll & Rock Beach House (Parada 8, Playa Brava) junto a Belu Clavero y BIØY. Música al aire libre desde las 21:00.",
    photo: "colyn-playa-brava.webp"
  },
  {
    title: "Summer Tale: Pico Bussoli + BNN",
    cat: "Fiestas", date: "2026-12-28", time: "23:50",
    place: "El Bosque, Balneario Buenos Aires",
    tickets: "https://www.passline.com/eventos/bnn-pde-2812-uruguay",
    desc: "Summer Tale en El Bosque de Balneario Buenos Aires, con Pico Bussoli y BNN: una fiesta entre árboles, a pocos minutos de La Barra, con house y techno melódico.",
    photo: "pico-bussoli-el-bosque.webp"
  },
  {
    title: "Pasan Cosas en Narbona",
    cat: "Fiestas", date: "2026-12-29", time: "19:00",
    place: "Narbona Wine Lodge, Punta del Este",
    tickets: "https://venti.live/evento/MY-TRIBE-Pasan-Cosas", price: "Desde USD 70",
    desc: "My Tribe presenta Pasan Cosas en Narbona Wine Lodge: una tarde-noche de música electrónica entre viñedos, desde las 19:00.",
    photo: "pasan-cosas-narbona.webp"
  },
  {
    title: "Tommy Muñoz + Puli Demaria + Ale Schultz",
    cat: "Fiestas", date: "2026-12-31", time: "23:55",
    place: "Narbona Wine Lodge, Punta del Este",
    desc: "LA TM New Year's Eve en Narbona Wine Lodge con tres nombres de la escena local y regional: Tommy Muñoz, Puli Demaria y Ale Schultz. Hay entradas generales y VIP con open bar.",
    tickets: "https://www.passline.com/eventos/la-tm-new-years-eve-pde-narbona-3112", price: "Desde $ 3.280",
    photo: "tommy-munoz-narbona.webp"
  },
  {
    title: "Michael Bibi en Narbona",
    cat: "Fiestas", date: "2027-01-02", time: "18:00",
    place: "Narbona Wine Lodge, Punta del Este",
    tickets: "https://www.passline.com/eventos/sabado-201-michael-bibi",
    desc: "Michael Bibi, productor británico del sello Solid Grooves, trae su tech house de pista a Narbona Wine Lodge. Desde las 18:00, con la luz de la tarde de enero.",
    photo: "michael-bibi-narbona.webp"
  },
  {
    title: "You Are My Tribe",
    cat: "Fiestas", date: "2027-01-08", time: "19:00",
    place: "Narbona Wine Lodge, Punta del Este",
    tickets: "https://venti.live/evento/MY-TRIBE-Closing-you-are-my-tribe-closing", price: "Desde USD 70",
    desc: "My Tribe vuelve a Narbona Wine Lodge con una nueva fecha de la serie: música electrónica y tarde al aire libre desde las 19:00. Line-up a confirmar.",
    photo: "you-are-my-tribe-narbona.webp"
  },
  {
    title: "Festival Internacional de Jazz de Punta del Este",
    cat: "Música en vivo", date: "2027-01-04", time: "A confirmar",
    place: "Finca El Sosiego, Punta Ballena",
    desc: "31.ª edición del Festival Internacional de Jazz de Punta del Este, declarada de interés nacional, con dirección musical de Paquito D'Rivera: una semana de conciertos al aire libre en la Finca El Sosiego. Programación y horarios a confirmar.",
    endDate: "2027-01-11",
    photo: "festival-jazz-punta-del-este.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Rolex Circuito Atlántico Sur",
    cat: "Náutica", date: "2027-01-23", time: "A confirmar",
    place: "Yacht Club Punta del Este",
    desc: "El clásico de la vela rioplatense: la flota llega desde Buenos Aires al Yacht Club Punta del Este y compite en regatas hasta la Vuelta Gorriti del 29 de enero.",
    link: "https://rcas.org.ar/", linkLabel: "Ver calendario",
    endDate: "2027-01-29",
    photo: "rolex-circuito-atlantico-sur.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Festival de Cine de Punta del Este",
    cat: "Festivales", date: "2027-02-20", time: "A confirmar",
    place: "Maldonado y Punta del Este",
    gratis: true,
    desc: "29.ª edición del festival de cine de la ciudad, con funciones libres y gratuitas en Sala Cantegril, el Teatro Margarita Xirgú y Grupocine. Del 20 al 26 de febrero.",
    link: "https://cinepunta.uy/", linkLabel: "Ver programación",
    endDate: "2027-02-26",
    photo: "festival-cine-punta-del-este.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },

  /* Cargados el 23/10 (fuentes: fuk.uy, Cadena del Mar, conciertosdeleste.org.uy y calendarios de inscripción del IRONMAN) */
  {
    title: "Gran Premio Punta del Este de Karting",
    cat: "Autos", date: "2026-10-30", time: "A confirmar",
    place: "Estacionamiento de Los Dedos, Parada 1 de Playa Brava",
    desc: "4.ª edición del Gran Premio en un circuito armado en el estacionamiento de Los Dedos (La Mano): 8.ª fecha del Campeonato Nacional de la Federación Uruguaya de Karting y cierre del Torneo Clausura, con pilotos de todas las categorías.",
    link: "https://fuk.uy/", linkLabel: "Ver en la Federación",
    geo: [-34.95727, -54.93828],   // estacionamiento junto a La Mano (Los Dedos), sobre la rambla de Playa Brava
    map: "https://www.google.com/maps/search/?api=1&query=-34.95727,-54.93828",
    endDate: "2026-11-01",
    photo: "gran-premio-karting-punta-del-este.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "12 Violoncellos de Buenos Aires",
    cat: "Música en vivo", date: "2026-10-31", time: "19:30",
    place: "Grand Center, The Grand Hotel, Punta del Este",
    desc: "Doce violonchelistas de Buenos Aires en concierto, dentro de la temporada de Conciertos del Este. Entradas remanentes por mail o desde una hora antes en sala.",
    link: "https://www.conciertosdeleste.org.uy/", linkLabel: "Ver temporada",
    contact: "mailto:conciertosdeleste@gmail.com",
    photo: "12-violoncellos-grand-hotel.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Callas Trio en Conciertos del Este",
    cat: "Música en vivo", date: "2026-11-14", time: "19:30",
    place: "Hotel del Lago Golf & Art Resort, Punta del Este",
    desc: "El trío austríaco de violín, chelo y piano cierra la temporada 2026 de Conciertos del Este. Entradas remanentes por mail o desde una hora antes en sala.",
    link: "https://www.conciertosdeleste.org.uy/", linkLabel: "Ver temporada",
    contact: "mailto:conciertosdeleste@gmail.com",
    photo: "callas-trio-hotel-del-lago.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "IRONMAN 70.3 Punta del Este",
    cat: "Deportes", date: "2027-03-07", time: "07:00",
    place: "Rambla de Playa Mansa (Parada 3), Punta del Este",
    geo: [-34.95714, -54.94091],   // largada y transición frente al muelle de la Parada 3; llegada junto a la Liga de Fomento (edición 2025)
    desc: "1,9 km de natación, 90 km de bici y 21 km de carrera por la costa de Punta del Este: la fecha sudamericana del circuito mundial de triatlón, con atletas de toda la región.",
    link: "https://www.ironman.com/races/im703-punta-del-este", linkLabel: "Inscripciones y programa",
    photo: "ironman-punta-del-este.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },

  /* Cargados el 20/10 desde la lista de fiestas del equipo: solo se confirmó la fecha y el Instagram.
     Lugar y hora se completan con cada organizador. (Los eventos de Montevideo se sacaron: la agenda es solo PDE.) */
  {
    title: "Lo vi en Filosofía",
    cat: "Música en vivo", date: "2026-10-21", time: "21:00",
    place: "Box Garden, Punta del Este",
    desc: "Show en vivo de la banda de rock Lo vi en Filosofía en Box Garden. Una noche de música en vivo para arrancar la temporada, a las 21:00.",
    photo: "lo-vi-en-filosofia.webp",
    portada: true
  },
  {
    title: "The 30 Limones Experience",
    cat: "Fiestas", date: "2026-10-24", time: "23:59",
    place: "Mía Bistró, Parada 20, Playa Brava",
    desc: "The 30 Limones Experience llega a Mía Bistró, frente al mar, de 23:59 a 7:00. Hay DJ sets, guitarra y saxo en vivo, ritual de percusión de Cabo Polonio, arte en vivo y cocktail experience. Tocan Gregorio Funes, DGiovanni, 01 Primitivo y Tomás de los Santos. Barra libre de 00:00 a 1:30 e ingreso hasta las 2:00.",
    tickets: "https://kicket.club/events/30-limones", price: "Desde $ 1.600",
    contact: "https://instagram.com/30limones",
    photo: "30-limones-mia-bistro.webp"
  },
  {
    title: "2Fancy: Halloween Edition",
    cat: "Fiestas", date: "2026-10-31", time: "23:59",
    place: "OAK, Punta del Este",
    desc: "Fiesta 2Fancy en su edición de Halloween: sábado 31 de octubre en OAK, Punta del Este. Entradas en CobraTicket, con promo 3x2.",
    tickets: "https://cobraticket.uy/e/halloween-en-2fancy-361398", price: "Desde $ 466",
    photo: "2fancy-oak.webp"
  },
  {
    title: "Sensation Punta del Este",
    cat: "Fiestas", date: "2026-12-31", time: "23:59",
    place: "Ruta 104 km 3,5, Punta del Este",
    map: "https://www.google.com/maps/search/?api=1&query=-34.870806,-54.819389",
    desc: "Sensation, la fiesta que nació en Ámsterdam y se hizo famosa por su producción y su código de vestimenta, recibe el 2027 en Ruta 104 km 3,5. Entradas en Entraste; seguí su Instagram para novedades.",
    tickets: "https://app.entraste.com/events/sensation-new-years-eve", price: "Desde USD 130",
    contact: "https://instagram.com/sensation_pde",
    photo: "sensation-pde.webp",
    portada: true
  },
  {
    title: "Volvé Mi Negra",
    cat: "Fiestas", date: "2027-01-02", time: "23:59",
    place: "El Bosque, Ruta 10 km 169",
    tickets: "https://app.entraste.com/events/volve-mi-negra-pde-0201", price: "Desde USD 49",
    desc: "Volvé Mi Negra, sábado 2 de enero en El Bosque (Ruta 10 km 169): noche de fiesta de verano en Punta del Este. Entradas en Entraste.",
    contact: "https://instagram.com/volveminegra",
    photo: "volve-mi-negra-pde.webp"
  },
  {
    title: "Argy",
    cat: "Fiestas", date: "2027-01-15", time: "23:00",
    place: "Open Park, El Placer",
    tickets: "https://app.entraste.com/events/key-presenta-argy", price: "Desde USD 40",
    desc: "Argy en Open Park: una noche de música electrónica bajo la carpa de El Placer, junto al puente de La Barra.",
    contact: "https://instagram.com/argy",
    photo: "argy-open-park.webp"
  },

  /* Cargados el 22/10 desde las ticketeras (vía quejoda.uy/punta-del-este): fecha, hora, lugar y precio de referencia. */
  {
    title: "Cumbiancha: La cumbia nunca muere",
    cat: "Fiestas", date: "2026-10-23", time: "22:00",
    place: "Sala Maldonado, Maldonado",
    desc: "Noche de cumbia en Sala Maldonado: Cumbiancha y su fiesta \"La cumbia nunca muere\". Entrada con y sin límite de horario.",
    tickets: "https://www.passline.com/eventos/cumbiancha-la-cumbia-nunca-muere", price: "Desde $ 390",
    photo: "cumbiancha-sala-maldonado.webp"
  },
  {
    title: "MITIC en Soho",
    cat: "Fiestas", date: "2026-10-24", time: "23:59",
    place: "Soho, Rambla General Artigas, Punta del Este",
    desc: "MITIC llega a Soho, sobre la rambla de Punta del Este, con el español Sampol y Enzo en las bandejas.",
    tickets: "https://redtickets.uy/evento/MITIC--SOHO--24-DE-OCTUBRE/34171/", price: "Desde $ 500",
    photo: "mitic-soho.webp"
  },
  {
    title: "Mala Maldonado: Halloween",
    cat: "Fiestas", date: "2026-10-31", time: "23:55",
    place: "Sala Maldonado, Maldonado",
    desc: "Mala Maldonado festeja Halloween en Sala Maldonado: noche de disfraces y fiesta en la previa de la temporada.",
    tickets: "https://www.passline.com/eventos/mala-maldonado-halloween", price: "Desde $ 500",
    photo: "mala-sala-maldonado.webp"
  },
  {
    title: "Lokeo del Terror",
    cat: "Fiestas", date: "2026-10-31", time: "23:59",
    place: "Rambla General Artigas 652, Punta del Este",
    desc: "Lokeo vuelve con su edición de Halloween, el Lokeo del Terror, sobre la rambla de Punta del Este.",
    tickets: "https://cobraticket.uy/e/lokeo-del-terror-778506", price: "Desde $ 350",
    photo: "lokeo-del-terror-pde.webp"
  },
  {
    title: "Culpa: Halloween Edition",
    cat: "Fiestas", date: "2026-10-31", time: "23:59",
    place: "Syrah Premium, Punta Ballena",
    desc: "Culpa, el \"reggaetón de ultratumba\", hace su edición de Halloween en Syrah Premium, Punta Ballena: reggaetón old school y barra libre. Entradas General y Backstage, y combos con habitación de hotel.",
    tickets: "https://culpa.events/event/culpa-31-10-halloween-edition", price: "Desde USD 50",
    contact: "https://instagram.com/culpa_pde",
    photo: "culpa-syrah-premium.webp"   // imagen oficial de culpa.events (la que comparten); cambiala por el póster de Halloween cuando lo tengas
  },
  {
    title: "Custom by Coco Club",
    cat: "Fiestas", date: "2026-12-29", time: "23:55",
    place: "Centro de Convenciones de Punta del Este",
    desc: "Custom, de Coco Club, desembarca en el Centro de Convenciones de Punta del Este en la semana más fuerte de la temporada. Hay entradas generales y VIP Standing (+20).",
    tickets: "https://redtickets.uy/evento/CUSTOM-by-Coco-Club--PDE/34409/", price: "Desde USD 35",
    photo: "custom-centro-convenciones.webp"
  },
  {
    title: "Montoya New Year's Eve",
    cat: "Fiestas", date: "2026-12-31", time: "23:59",
    place: "Playa Montoya, La Barra",
    desc: "Fin de año frente al mar en Playa Montoya, La Barra, con open bar para recibir el 2027.",
    tickets: "https://redtickets.uy/evento/MONTOYA-NYE/34168/", price: "Desde USD 110",
    photo: "montoya-nye-playa-montoya.webp"
  },
  {
    title: "Box NYE 2027",
    cat: "Fiestas", date: "2026-12-31", time: "23:59",
    place: "La Barra, Punta del Este",
    desc: "Box recibe el 2027 en La Barra con open bar. Hay entradas generales y VIP Standing.",
    tickets: "https://app.entraste.com/events/box-nye-2027", price: "Desde USD 112",
    photo: "box-nye-la-barra.webp"
  },
  {
    title: "Fantasy NYE 2027",
    cat: "Fiestas", date: "2026-12-31", time: "23:59",
    place: "Open Park, El Placer",
    desc: "Fantasy, la fiesta de Año Nuevo de Open Park, con open bar junto al puente de La Barra. Organizan About, Blackout, Kabûl y Brothers.",
    tickets: "https://app.entraste.com/events/fantasy-nye-2027", price: "Desde USD 120",
    photo: "fantasy-nye-open-park.webp"
  },
  {
    title: "El Templo: NYE 2027",
    cat: "Fiestas", date: "2026-12-31", time: "23:59",
    place: "El Bosque, Ruta 10 km 169",
    desc: "El Templo recibe el 2027 en El Bosque con dos escenarios, el Commercial Stage y el Humanos Stage. Para mayores de 30, con entradas generales, VIP y opción con consumo incluido.",
    tickets: "https://app.entraste.com/events/el-templo-nye-2027", price: "Desde USD 120",
    photo: "el-templo-nye-el-bosque.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Palito Bombón",
    cat: "Fiestas", date: "2026-12-29", time: "23:59",
    place: "Ruta 104 km 3,5, Manantiales",
    desc: "Palito Bombón, el martes 29 de diciembre en Ruta 104 km 3,5. Sector general para mayores de 23 y VIP Standing para mayores de 25.",
    tickets: "https://app.entraste.com/events/palito-bombon", price: "Desde USD 40",
    photo: "palito-bombon-ruta-104.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Lovers",
    cat: "Fiestas", date: "2027-01-02", time: "23:59",
    place: "Ruta 104 km 3,5, Manantiales",
    desc: "Lovers, el sábado 2 de enero en Ruta 104 km 3,5. Sector general para mayores de 21 y VIP Standing para mayores de 24.",
    tickets: "https://app.entraste.com/events/lovers", price: "Desde USD 40",
    photo: "lovers-ruta-104.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Arde By JW 2027",
    cat: "Fiestas", date: "2027-01-03", time: "23:59",
    place: "Open Park, El Placer",
    desc: "Arde By JW vuelve a Open Park el domingo 3 de enero, bajo la carpa de El Placer, junto al puente de La Barra. Hay sector general, VIP Standing (mayores de 22) y Backstage (mayores de 25).",
    tickets: "https://app.entraste.com/events/arde-by-jw-2027", price: "Desde USD 70",
    photo: "arde-by-jw-open-park.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Franky Rizardo: Flow en Polo Medellín",
    cat: "Fiestas", date: "2027-01-03", time: "22:00",
    place: "Medellín Polo Club, Ruta 10 km 176 (Punta del Este)",
    desc: "Flow, la marca del DJ holandés Franky Rizardo, llega por primera vez a Punta del Este, en La Pista de Medellín. Suma residencias en Fabric London y Pacha Ibiza y escenario propio en Tomorrowland. Ingreso hasta las 4:00, solo mayores de 18.",
    tickets: "https://venti.live/evento/PM-Pres-LISTEN-TO-FLOW-FRANKY-RIZARDO", price: "Desde USD 110",
    photo: "franky-rizardo-polo-medellin.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "La Fiesta Punta: Réveillon 2027",
    cat: "Fiestas", date: "2026-12-31", time: "22:00",
    place: "Tommy Bistró, Hotel Tío Tom, Ruta Interbalnearia km 115,5 (Solanas)",
    desc: "Réveillon frente al mar en Solanas, con open bar, open food y fuegos artificiales, de 22:00 a 5:30. Se recomienda ir de blanco. Las entradas son para mayores de 18; los chicos de 7 a 17 entran con sus padres hasta las 00:30.",
    tickets: "https://redtickets.uy/evento/La-Fiesta-Punta-2027/33292/",
    photo: "la-fiesta-punta-solanas.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Épica Gravel 2026",
    cat: "Deportes", date: "2026-11-21", time: "07:00",
    place: "Laguna del Sauce, Punta del Este",
    desc: "Cuarta edición de la Épica Gravel, una carrera de ciclismo por los caminos de tierra de Laguna del Sauce. Hay recorridos de 50 y 100 millas, con tercer tiempo y premios al final. La inscripción es nominativa.",
    tickets: "https://redtickets.uy/evento/EPICA-GRAVEL-2026--Punta-del-Este-Uruguay/28720/", price: "Inscripción USD 160",
    photo: "epica-gravel-laguna-del-sauce.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "2.ª Copa Fundación Futuro del Este (golf)",
    cat: "Deportes", date: "2026-11-21", time: "08:00",
    place: "La Barra Golf Club, Ruta 104 km 2,5 (Manantiales)",
    desc: "Torneo solidario de golf en La Barra Golf Club. Lo recaudado va a la Escuela de Atletas Guía de la Fundación Futuro del Este, que acompaña a personas con discapacidad en el deporte.",
    tickets: "https://redtickets.uy/evento/TORNEO-DE-GOLF--SEGUNDA-COPA-FUNDACION-FUTURO-DEL-ESTE/34198/",
    photo: "copa-futuro-del-este-la-barra-golf.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  /* Cargados el 28/10 (fuentes: Venti, Entraste, CobraTicket y la Intendencia de Maldonado) */
  {
    title: "Halloween After Office en el Aeropuerto",
    cat: "Fiestas", date: "2026-10-31", time: "20:00",
    place: "Aeropuerto de Punta del Este (Laguna del Sauce), by View Point",
    desc: "After office de Halloween con DJ set en el Aeropuerto Internacional de Punta del Este, organizado por View Point y Makara. Para mayores de 24.",
    tickets: "https://www.cobraticket.uy/e/after-office-halloween-322801",
    photo: "halloween-after-office-aeropuerto.webp"
  },
  {
    title: "Under Rail: Elbio & Denis",
    cat: "Fiestas", date: "2026-12-27", time: "23:59",
    place: "OAK, Punta del Este",
    desc: "Under Rail arranca el verano en OAK con el dúo italiano Elbio & Denis (tech house, minimal y groove), más Cipolla & Myla y Otto.",
    tickets: "https://venti.live/evento/under-rail-punta-del-este-27-12", price: "Desde USD 50",
    photo: "under-rail-oak.webp"
  },
  {
    title: "Bonaire: Asamblea Hedonista",
    cat: "Fiestas", date: "2027-01-02", time: "23:00",
    place: "Aguaverde Wine Lodge, Camino del Cerro Eguzquiza km 7, La Barra",
    desc: "Bonaire vuelve a Aguaverde Wine Lodge con Pabels, Dobao, Juna, Pato Mallet, Loïc, Signo, Rockets e Isabella. Para mayores de 23.",
    tickets: "https://venti.live/evento/bonaire-punta-del-este-2027", price: "Desde USD 115",
    photo: "bonaire-aguaverde.webp"
  },
  {
    title: "Meller Open Bar",
    cat: "Fiestas", date: "2027-01-05", time: "23:30",
    place: "Punta del Este (lugar a confirmar)",
    desc: "Quinta edición de la fiesta de Meller, con barra libre toda la noche y hasta las 6:00. Entradas Silver (+25) y Club (+28); el lugar se anuncia más cerca de la fecha.",
    tickets: "https://www.cobraticket.uy/e/meller-open-bar-50127-468751", price: "Desde USD 115",
    contact: "https://melleruruguay.com/pages/open-bar",
    traslado: false,   // sin lugar confirmado no hay pin ni Uber: sacalo cuando anuncien dónde es
    photo: "meller-open-bar-pde.webp"
  },
  {
    title: "Bresh en Open Park",
    cat: "Fiestas", date: "2027-01-06", time: "23:59",
    place: "Open Park, Punta del Este",
    desc: "La fiesta Bresh, nacida en Buenos Aires, llega a Open Park de la mano de Piano Piano. Entradas General y VIP (+23).",
    tickets: "https://app.entraste.com/events/bresh-pde", price: "Desde USD 30",
    photo: "bresh-open-park.webp"
  },
  {
    title: "Expo Moto Salón 2027",
    cat: "Autos", date: "2027-02-19", time: "11:00",
    place: "Centro de Convenciones de Punta del Este",
    desc: "Feria internacional de motos, accesorios, indumentaria, repuestos y servicios, en pabellones temáticos. Se puede entrar y estacionar en moto dentro del predio. Abre de 11:00 a 21:00 los tres días.",
    link: "https://www.maldonado.gub.uy/noticias/punta-del-este-sera-sede-expo-moto-salon-2027", linkLabel: "Ver en la Intendencia",
    endDate: "2027-02-21",
    photo: "expo-moto-salon-centro-de-convenciones.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  /* Cargados el 4/11 (fuentes: Entraste, Venti, CobraTicket, RedTickets, Centro de Convenciones y GFNY) */
  {
    title: "Reggaeton & Hits en Soho",
    cat: "Fiestas", date: "2026-11-06", time: "23:59",
    place: "Soho, Rambla General Artigas, Punta del Este",
    desc: "La fiesta de la pista principal de Soho, sobre la rambla: reggaeton nuevo, viejo, hits y más.",
    tickets: "https://app.entraste.com/events/soho-pde", price: "Desde $ 500",
    photo: "reggaeton-hits-soho.webp"
  },
  {
    title: "Trilogy: Terry's Bday en Soho",
    cat: "Fiestas", date: "2026-11-07", time: "23:59",
    place: "Terraza de Soho, Rambla General Artigas, Punta del Este",
    desc: "Música electrónica en la terraza de Soho con Trilogy, hasta las 6:30. Tocan Terry Mood b2b Anto Bravo, Tatn b2b Izquierdo, Joaco Añón y Mr. Green b2b Nas You.",
    tickets: "https://app.entraste.com/events/trilogy-terrys-bday", price: "Desde $ 500",
    photo: "trilogy-terry-soho.webp"
  },
  {
    title: "Set at OAK",
    cat: "Fiestas", date: "2026-11-14", time: "23:59",
    place: "OAK, La Barra",
    desc: "Fiesta Set en OAK, La Barra, hasta las 6:00. Para mayores de 20.",
    tickets: "https://www.cobraticket.uy/e/set-at-oak-705932", price: "Desde $ 700",
    photo: "set-oak.webp"
  },
  {
    title: "SPOT en OAK Lotus",
    cat: "Fiestas", date: "2026-11-21", time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Fiesta SPOT en OAK Lotus, sobre la Ruta 10 en La Barra, hasta las 6:00. Para mayores de 21.",
    tickets: "https://www.cobraticket.uy/e/spot-316131", price: "Desde USD 15",
    photo: "spot-oak-lotus.webp"
  },
  {
    title: "Benja Torres: Como en casa",
    cat: "Música en vivo", date: "2026-12-11", time: "21:00",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "Benja Torres trae su show en vivo \"Como en casa\" al Cine Teatro Cantegril.",
    tickets: "https://redtickets.uy/evento/Benja-Torres-COMO-EN-CASA--Punta-del-Este/34697/", price: "Desde $ 1.380",
    photo: "benja-torres-cantegril.webp"
  },
  {
    title: "Collage NYE 2027",
    cat: "Fiestas", date: "2026-12-31", time: "23:59",
    place: "Aguaverde Wine Lodge, Camino del Cerro Eguzquiza km 7, La Barra",
    desc: "Collage Universe recibe el 2027 en Aguaverde Wine Lodge con Sibil b2b Mayell y Tomas Station b3b Gulp b3b Momo Trosman. Entradas limitadas.",
    tickets: "https://venti.live/evento/s31-12-2026-collage-nye-aguaverde-wine-lodge", price: "Desde USD 118",
    contact: "https://instagram.com/collage_universe_",
    photo: "collage-nye-aguaverde.webp"
  },
  {
    title: "Año Nuevo en el Mar",
    cat: "Fiestas", date: "2026-12-31", time: "16:00",
    place: "Puerto de Punta del Este",
    desc: "Fiesta en barco con 6 DJs, 2 pistas y canilla libre: sale del puerto a las 16:30, navega hasta la isla para ver el atardecer y vuelve a las 20:00. Hay dos fechas, el 31 de diciembre y el 1.º de enero. Para mayores de 18.",
    tickets: "https://redtickets.uy/evento/ANO-NUEVO-EN-EL-MAR/34109/", price: "Desde USD 80",
    endDate: "2027-01-01",
    photo: "ano-nuevo-en-el-mar-puerto.webp"
  },
  {
    title: "GFNY José Ignacio",
    cat: "Deportes", date: "2027-01-03", time: "A confirmar",
    place: "Pueblo Garzón (José Ignacio)",
    desc: "Gran fondo de ciclismo de la serie GFNY, con salida y llegada en Pueblo Garzón y dos recorridos por los caminos de la zona de José Ignacio.",
    link: "https://joseignacio.gfny.com/", linkLabel: "Ver e inscribirse",
    photo: "gfny-jose-ignacio-garzon.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Heart Chakra hosted by Yoyaku",
    cat: "Fiestas", date: "2027-01-05", time: "19:00",
    place: "Aguaverde Wine Lodge, Camino del Cerro Eguzquiza km 7, La Barra",
    desc: "Collage y el sello Yoyaku presentan Heart Chakra en Aguaverde Wine Lodge, con Satoshi Tomiie, Nicola Cruz y Sonja Moonear, entre otros.",
    tickets: "https://venti.live/evento/s05-01-2027-heart-chakra-hosted-by-yoyaku-aguaverde-wine-lodge", price: "Desde USD 55",
    contact: "https://instagram.com/collage_universe_",
    photo: "heart-chakra-aguaverde.webp"
  },
  {
    title: "MART 2027: Feria Internacional de Arte",
    cat: "Festivales", date: "2027-01-07", time: "10:30",
    place: "Centro de Convenciones de Punta del Este",
    desc: "Feria internacional de arte contemporáneo, con galerías y artistas en el Centro de Convenciones. Abre del 7 al 9 de enero, de 10:30 a 23:00.",
    link: "https://www.martpunta.com/", linkLabel: "Ver la feria",
    endDate: "2027-01-09",
    photo: "mart-centro-de-convenciones.webp"
  },
  {
    title: "Festivalona",
    cat: "Música en vivo", date: "2027-01-07", time: "17:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Segunda edición del festival al aire libre en La Juanita: dos escenarios con Hugo Fattoruso, Grela, Daltónica, La Grecia, El Crimen del Siglo y Abril Olivera, DJs de vinilos, food trucks y barra, de 17:00 a 00:00.",
    tickets: "https://venti.live/evento/festivalona", price: "Desde USD 50",
    photo: "festivalona-ferona.webp"
  },
  {
    title: "SOMOS Phonetec + Limonada",
    cat: "Fiestas", date: "2027-01-07", time: "23:59",
    place: "Ruta 104, La Barra",
    desc: "Fiesta con canilla libre y dos pistas, cachengue y electrónica, hasta las 6:00. Sector General +21 y VIP +25.",
    tickets: "https://www.cobraticket.uy/e/somos-phonetec-limonada-915720", price: "Desde USD 90",
    geo: [-34.87083, -54.81942],
    map: "https://www.google.com/maps/search/?api=1&query=-34.87083,-54.81942",
    photo: "somos-phonetec-ruta-104.webp"
  },
  {
    title: "Croqueta en Narbona",
    cat: "Fiestas", date: "2027-01-15", time: "23:30",
    place: "Narbona, Camino de la Vid, Punta del Este",
    desc: "La fiesta Croqueta vuelve a Narbona hasta que salga el sol. General +25 y VIP +29.",
    tickets: "https://www.cobraticket.uy/e/croqueta-join-the-experience-590567", price: "Desde USD 40",
    photo: "croqueta-narbona.webp"
  },
  {
    title: "DEX Design Experience",
    cat: "Festivales", date: "2027-01-21", time: "18:30",
    place: "Centro de Convenciones de Punta del Este",
    desc: "Las últimas tendencias en diseño, arquitectura, interiorismo y lifestyle. Abre del 21 al 23 de enero, de 18:30 a 23:00.",
    link: "https://centrodeconvenciones.com.uy/evento/dex-design-experience/", linkLabel: "Ver en el Centro de Convenciones",
    endDate: "2027-01-23",
    photo: "dex-centro-de-convenciones.webp"
  },
  {
    title: "GFNY Punta del Este",
    cat: "Deportes", date: "2027-03-14", time: "A confirmar",
    place: "Parador Pedro Figari, Playa Mansa, Punta del Este",
    desc: "Gran fondo de ciclismo de la serie GFNY: el recorrido sale junto al mar, va hacia Pan de Azúcar y termina en el Parador Pedro Figari, en Playa Mansa.",
    link: "https://puntadeleste.gfny.com/register/", linkLabel: "Inscribirse",
    photo: "gfny-punta-del-este.webp"
  },
  /* Cargados el 6/11 (fuente: Entraste) */
  {
    title: "Pimienta",
    cat: "Fiestas", date: "2027-01-02", time: "23:59",
    place: "Punta del Este (lugar a confirmar)",
    desc: "Fiesta Pimienta, con Bocaenboca y Brothers, de 23:59 a 5:00. Para mayores de 25; el lugar se anuncia más cerca de la fecha.",
    tickets: "https://app.entraste.com/events/pimienta-0301", price: "Desde USD 40",
    traslado: false,   // sin lugar confirmado no hay pin ni Uber: sacalo cuando anuncien dónde es
    photo: "pimienta-pde.webp"
  },
  {
    title: "Festival Fernet Branca",
    cat: "Fiestas", date: "2027-01-08", time: "23:59",
    place: "Open Park, Punta del Este",
    desc: "Festival de Fernet Branca y Brothers en Open Park. Entradas General (+19), VIP Standing (+22) y Backstage (+25).",
    tickets: "https://app.entraste.com/events/festival-0801", price: "Desde USD 45",
    photo: "festival-fernet-branca-open-park.webp"
  },
  {
    title: "Exodus",
    cat: "Fiestas", date: "2027-01-08", time: "23:00",
    place: "Punta del Este (lugar a confirmar)",
    desc: "Exodus, con barra libre y dos pistas: Mr. Koolt, Dobao b2b Nebula Estudio y Franretta b2b Sirio en una, y Mati Galli, Tomi Álvarez M y Johnny Terra en la otra. General +21, VIP +25 y VIP OG's +35.",
    tickets: "https://app.entraste.com/events/exodus", price: "Desde $ 4.750",
    traslado: false,   // sin lugar confirmado no hay pin ni Uber: sacalo cuando anuncien dónde es
    photo: "exodus-pde.webp"
  },
  /* Cargados el 14/11 (fuentes: Venti, Entraste, CobraTicket, Mi Entrada y Modo Punta) */
  {
    title: "Trail Run Punta Ballena",
    cat: "Deportes", date: "2026-11-24", time: "07:00",
    place: "Playa Solanas, Punta Ballena",
    desc: "Carrera de trail que sale de la arena de Solanas, entra al bosque del Arboretum Lussich y sube los senderos del cerro Punta Ballena. Distancias de 18 km y 10 km.",
    link: "https://adventurerace.com.uy/", linkLabel: "Inscribirse", price: "Inscripción $ 1.900",
    geo: [-34.88507, -55.04064],   // Solanas, Punta Ballena (OpenStreetMap): el punto exacto de largada no está publicado
    photo: "trail-run-punta-ballena.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Makara Sunset",
    cat: "Fiestas", date: "2026-11-27", time: "18:00",
    place: "Café del Mar, Serena Hotel, Parada 24, Playa Mansa",
    desc: "Makara arranca la temporada con un sunset frente al mar en Café del Mar: old hits, house y cachengue, de 18:00 a 00:30. Para mayores de 26.",
    tickets: "https://www.cobraticket.uy/e/makara-sunset-596053", price: "Desde $ 450",
    photo: "makara-sunset-cafe-del-mar.webp"
  },
  {
    title: "Plagio: La Fiesta Final",
    cat: "Música en vivo", date: "2026-12-18", time: "22:00",
    place: "Club Defensor, Bulevar Artigas y H. de Balzac, Maldonado",
    desc: "Plagio cierra el año con su última fiesta en Maldonado. Abre la noche Desintoxicados (tributo a Pity), con feria y barras de comida y bebida. Para mayores de 18.",
    tickets: "https://www.cobraticket.uy/e/plagio-la-fiesta-final-385557", price: "Desde $ 550",
    photo: "plagio-defensor-maldonado.webp"
  },
  {
    title: "Navidat 2026",
    cat: "Fiestas", date: "2026-12-25", time: "01:00",
    place: "Lobos Rugby Club, Maldonado",
    desc: "La fiesta de Navidad con barra libre: arranca a la 1:00 de la noche del 24 y sigue hasta las 6:00. General +18, VIP +22 y VIP Backstage +26.",
    tickets: "https://app.entraste.com/events/navidat-2026", price: "Desde $ 4.200",
    photo: "navidat-lobos-rugby.webp"
  },
  {
    title: "Roots",
    cat: "Fiestas", date: "2026-12-27", time: "23:59",
    place: "Punta del Este (lugar a confirmar)",
    desc: "Roots, una fiesta nueva de Brothers para el verano 2027. General +22 y VIP Standing +25; el lugar se anuncia más cerca de la fecha.",
    tickets: "https://app.entraste.com/events/roots", price: "Desde USD 70",
    traslado: false,   // sin lugar confirmado no hay pin ni Uber: sacalo cuando anuncien dónde es
    photo: "roots-pde.webp"
  },
  {
    title: "La Juanita Punta del Este: Innellea",
    cat: "Fiestas", date: "2026-12-28", time: "22:00",
    place: "La Pista, Medellín Polo Club",
    desc: "La Juanita trae a Innellea, con Chapa & Castelo, Bob Tosh y This & That, de 22:00 a 6:00 (se entra hasta las 4:00). Para mayores de 18.",
    tickets: "https://venti.live/evento/LajuanitaPuntadelEste", price: "Desde USD 80",
    photo: "la-juanita-innellea-polo-medellin.webp"
  },
  {
    title: "Punta Verano: Hedkandi",
    cat: "Fiestas", date: "2026-12-30", time: "16:00",
    place: "Narbona, Camino de la Vid, Punta del Este",
    desc: "Hedkandi vuelve con Punta Verano, junto a Albariño y Mar: tarde con barra libre premium y comida, con Lucas Borchardt, Pico Bussoli, Mati Carreño, João Veppo y Kalil.",
    tickets: "https://mientrada.com.uy/evento/punta-verano-2027-hedkandi-ampamp-albarino-y-mar-30350", price: "Desde $ 7.245",
    photo: "punta-verano-hedkandi-narbona.webp"
  },
  {
    title: "Punta Verano: Réveillon Unique",
    cat: "Fiestas", date: "2026-12-31", time: "23:00",
    place: "Serena Hotel, Playa Mansa",
    desc: "El Año Nuevo de Punta Verano vuelve a Playa Mansa, en el Serena Hotel: barra libre premium y comida de 23:00 a 7:00, con Marina Diniz, Pic Schmitz, João Veppo y Kalil.",
    tickets: "https://mientrada.com.uy/evento/punta-verano-2027-reveillon-unique-30351", price: "Desde $ 18.342",
    photo: "punta-verano-reveillon-unique-serena.webp"
  },
  {
    title: "Punta Verano: HUGEL",
    cat: "Fiestas", date: "2027-01-03", time: "19:00",
    place: "Manantiales Beach, Manantiales",
    desc: "Punta Verano presenta a HUGEL en un sunset con barra libre premium en Manantiales. Para mayores de 21.",
    tickets: "https://mientrada.com.uy/evento/punta-verano-2027-hugel-closing-season-30286", price: "Desde $ 9.430",
    geo: [-34.90591, -54.82386],   // Manantiales (OpenStreetMap): aproximado, "Manantiales Beach" no tiene dirección publicada
    photo: "punta-verano-hugel-manantiales.webp"
  },
  {
    title: "Este Arte #13",
    cat: "Festivales", date: "2027-01-05", time: "A confirmar",
    place: "Pavilion Vik, José Ignacio",
    desc: "Feria de arte contemporáneo en José Ignacio: 14 galerías de América y Europa, cada una con un artista. Del 5 al 8 de enero.",
    link: "https://www.estearte.com/", linkLabel: "Ver la feria",
    endDate: "2027-01-08",
    geo: [-34.84207, -54.64040],   // Playa Vik, José Ignacio (OpenStreetMap)
    photo: "este-arte-vik-jose-ignacio.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Space is a Dream: The Dream",
    cat: "Fiestas", date: "2027-01-06", time: "22:00",
    place: "Aguaverde Wine Lodge, La Barra",
    desc: "Space is a Dream presenta The Dream, con Quartino y artistas invitados: la entrada incluye barra libre, experiencia gastronómica y valet parking.",
    tickets: "https://app.entraste.com/events/spaces-is-a-dream-2027", price: "Desde USD 225",
    photo: "space-is-a-dream-aguaverde.webp"
  },
  {
    title: "Corrida de San Fernando 2027",
    cat: "Deportes", date: "2027-01-07", time: "19:30",
    place: "Parada 17, Playa Mansa, Punta del Este",
    desc: "La clásica corrida de verano, con 5 km (19:30) y 10 km (21:00) sobre la rambla de Playa Mansa. Los cupos se suelen agotar rápido.",
    link: "https://www.corridadesanfernando.com/", linkLabel: "Ver la corrida", price: "Inscripción $ 1.200",
    photo: "corrida-san-fernando.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  /* Cargados el 26/11 (fuentes: Venti, Entraste y CobraTicket) */
  {
    title: "Nico Bereciartua en Ferona",
    cat: "Música en vivo", date: "2026-11-28", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Nico Bereciartua presenta sus canciones en Ferona, con algunos invitados sorpresa.",
    tickets: "https://venti.live/evento/nico-bereciartua-ferona", price: "Desde USD 30",
    photo: "nico-bereciartua-ferona.webp"
  },
  {
    title: "2Fancy: Final Night",
    cat: "Fiestas", date: "2026-11-28", time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "La última 2Fancy del año, en OAK Lotus. Para mayores de 18, con promo 3x2 en el primer lote.",
    tickets: "https://www.cobraticket.uy/e/2fancy-645614", price: "Desde $ 550",
    photo: "2fancy-oak-lotus.webp"
  },
  {
    title: "Epic NYE 2027",
    cat: "Fiestas", date: "2027-01-01", time: "01:30",
    place: "Punta Ballena (lugar exacto el día del evento)",
    desc: "House of Epic recibe el año con 12 horas de fiesta, de 1:30 a 13:00, con Sherard, Malevo, Zafira Arion y Piccolino. Se lleva la bebida. Para mayores de 18.",
    tickets: "https://www.cobraticket.uy/e/epic-nye-2027-612186", price: "Desde USD 35",
    traslado: false,   // el lugar exacto se anuncia el día del evento: sin pin ni Uber hasta entonces
    photo: "epic-nye-punta-ballena.webp"
  },
  {
    title: "La Fiesta del Verano: Clarita x Alegría",
    cat: "Fiestas", date: "2027-01-01", time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Clarita y Alegría juntan a Uruguay y Argentina en la primera fiesta del 2027, en OAK Lotus. Para mayores de 15.",
    tickets: "https://www.cobraticket.uy/e/la-fiesta-del-verano-clarita-x-alegria-610676", price: "Desde USD 30",
    photo: "fiesta-del-verano-oak.webp"
  },
  {
    title: "Pixel",
    cat: "Fiestas", date: "2027-01-04", time: "23:59",
    place: "Ruta 104 km 3,5, Manantiales",
    desc: "Pixel, la fiesta de Brothers con barra libre, vuelve a la Ruta 104. General +19, VIP +21 y Backstage +23.",
    tickets: "https://app.entraste.com/events/pixel", price: "Desde USD 70",
    photo: "pixel-ruta-104.webp"
  },
  /* Cargados el 16/12 (fuentes: CobraTicket y Venti) */
  {
    title: "OAK Navidad by Spot",
    cat: "Fiestas",
    date: "2026-12-24",
    time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Fiesta de Navidad de Spot en OAK Lotus, hasta las 6:00. Para mayores de 21.",
    tickets: "https://www.cobraticket.uy/e/oak-navidad-by-spot-748734",
    price: "Desde USD 60",
    photo: "oak-navidad-spot.webp"
  },
  {
    title: "Sunset Makara",
    cat: "Fiestas",
    date: "2026-12-26",
    time: "18:00",
    place: "Café del Mar, Serena Hotel, Parada 24, Playa Mansa",
    desc: "Sunset de Makara frente al mar en Café del Mar: techengue, house y cachengue hasta la 1:00. Código de vestimenta: blanco o dorado. Para mayores de 24.",
    tickets: "https://www.cobraticket.uy/e/sunset-makara-854622",
    price: "Desde $ 750",
    photo: "sunset-makara-navidad.webp"
  },
  {
    title: "Chole Giannotti en Giros",
    cat: "Música en vivo",
    date: "2026-12-26",
    time: "21:00",
    place: "Giros, Ventura Alegre 1026, Maldonado",
    desc: "Chole Giannotti, cantante y fundador de Abuela Coca, repasa toda su discografía y canciones de otros. Para mayores de 18.",
    tickets: "https://www.cobraticket.uy/e/chole-en-maldonado-giros-847337",
    price: "Desde $ 300",
    photo: "chole-giros-maldonado.webp"
  },
  {
    title: "Picheo 808",
    cat: "Fiestas",
    date: "2026-12-26",
    time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Fiesta Picheo 808 en OAK Lotus, hasta las 6:00. Para mayores de 20.",
    tickets: "https://www.cobraticket.uy/e/picheo-808-131125",
    price: "Desde USD 25",
    photo: "picheo-808-oak-2612.webp"
  },
  {
    title: "Jazmín",
    cat: "Fiestas",
    date: "2026-12-28",
    time: "23:50",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "La última fiesta del año en La Barra, de Core Sound, Alegría y Clarita, hasta las 5:00. Para mayores de 15.",
    tickets: "https://www.cobraticket.uy/e/jazmin-710943",
    price: "Desde USD 35",
    photo: "jazmin-oak.webp"
  },
  {
    title: "Narciso en Ferona",
    cat: "Música en vivo",
    date: "2026-12-28",
    time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Narciso, una banda joven de Rosario con el rock de los 60 en la sangre (Los Gatos, Sandro, The Doors), toca en Ferona.",
    tickets: "https://venti.live/evento/narciso-en-ferona-28-12",
    price: "Desde USD 20",
    photo: "narciso-ferona.webp"
  },
  {
    title: "Daltónica en Ferona",
    cat: "Música en vivo",
    date: "2026-12-29",
    time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "La banda Daltónica toca en vivo en Ferona, La Juanita.",
    tickets: "https://venti.live/evento/daltonica",
    price: "Desde USD 20",
    photo: "daltonica-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Club House PDE",
    cat: "Fiestas",
    date: "2027-01-01",
    time: "23:59",
    place: "Playa Montoya, La Barra",
    desc: "Una fiesta en casa para arrancar el año entre amigos en Montoya, hasta las 5:00. Para mayores de 16.",
    tickets: "https://www.cobraticket.uy/e/club-house-pde-458596",
    price: "Desde $ 800",
    photo: "club-house-montoya.webp"
  },
  {
    title: "Loka Open Summer",
    cat: "Fiestas",
    date: "2027-01-02",
    time: "23:50",
    place: "Rambla General Artigas 652, Punta del Este",
    desc: "Fiesta Loka Open Summer sobre la rambla de la Península, hasta las 6:00. Para mayores de 18.",
    tickets: "https://www.cobraticket.uy/e/loka-open-summer-712712",
    price: "Desde USD 12",
    photo: "loka-open-summer.webp"
  },
  {
    title: "Picheo 808",
    cat: "Fiestas",
    date: "2027-01-02",
    time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Fiesta Picheo 808 en OAK Lotus, hasta las 6:00. Para mayores de 20.",
    tickets: "https://www.cobraticket.uy/e/picheo-808-994585",
    price: "Desde USD 25",
    photo: "picheo-808-oak-0201.webp"
  },
  {
    title: "Tinto",
    cat: "Fiestas",
    date: "2027-01-04",
    time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Fiesta Tinto en OAK Lotus, hasta las 6:00. Para mayores de 20.",
    tickets: "https://www.cobraticket.uy/e/tinto-594907",
    price: "Desde USD 20",
    photo: "tinto-oak.webp"
  },
  {
    title: "El Cielo",
    cat: "Fiestas",
    date: "2027-01-05",
    time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "El Cielo, verano 2027 en OAK Lotus, con Fer De Leo, Sebas Castro y Pedro Belguy, hasta las 6:00.",
    tickets: "https://www.cobraticket.uy/e/el-cielo-925253",
    price: "Desde USD 30",
    photo: "el-cielo-oak.webp"
  },
  {
    title: "Bardo",
    cat: "Fiestas",
    date: "2027-01-07",
    time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Fiesta Bardo en OAK Lotus, hasta las 6:00. Para mayores de 20.",
    tickets: "https://www.cobraticket.uy/e/bardo-475995",
    price: "Desde USD 20",
    photo: "bardo-oak.webp"
  },
  {
    title: "Collage meets Resolute",
    cat: "Fiestas",
    date: "2027-01-08",
    time: "20:00",
    place: "Aguaverde Wine Lodge, Camino del Cerro Eguzquiza km 7, La Barra",
    desc: "Collage cierra la temporada con Resolute, por primera vez en Punta: Ricardo Villalobos, Kenny Larkin, Cassy, Tania Vulcano, Konstantin y Pabels.",
    tickets: "https://venti.live/evento/s08-01-2027-collage-meets-resolute",
    price: "Desde USD 48",
    contact: "https://instagram.com/collage_universe_",
    photo: "collage-resolute-aguaverde.webp"
  },
  {
    title: "Picheo 808",
    cat: "Fiestas",
    date: "2027-01-08",
    time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Fiesta Picheo 808 en OAK Lotus, hasta las 6:00. Para mayores de 20.",
    tickets: "https://www.cobraticket.uy/e/picheo-808-371046",
    price: "Desde USD 20",
    photo: "picheo-808-oak-0801.webp"
  },
  {
    title: "Clarita x Alegría: Vol. II",
    cat: "Fiestas",
    date: "2027-01-11",
    time: "23:50",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Clarita y Alegría vuelven a juntar a Uruguay y Argentina en OAK Lotus. Para mayores de 15.",
    tickets: "https://www.cobraticket.uy/e/clarita-x-alegria-vol-ii-094028",
    price: "Desde USD 20",
    photo: "clarita-alegria-vol-ii-oak.webp"
  },
  {
    title: "Jazmín: Vol. II",
    cat: "Fiestas",
    date: "2027-01-18",
    time: "23:50",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Segunda fecha de Jazmín en OAK Lotus, hasta las 4:00. Para mayores de 15.",
    tickets: "https://www.cobraticket.uy/e/jazmin-vol-ii-678528",
    price: "Desde USD 25",
    photo: "jazmin-vol-ii-oak.webp"
  },
  {
    title: "La TM +35",
    cat: "Fiestas",
    date: "2027-01-23",
    time: "23:00",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "La TM para mayores de 35 en OAK Lotus, hasta las 5:00.",
    tickets: "https://www.cobraticket.uy/e/latm-35-885311",
    price: "Desde USD 50",
    photo: "latm-35-oak.webp"
  }
];
