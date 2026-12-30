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
    cat: "Fiestas", date: "2027-01-03", time: "17:00",
    place: "Narbona Wine Lodge, Punta del Este",
    tickets: "https://venti.live/evento/artbat-mind-against-mariano-mellino-plastik-funk-descoqueo", price: "Desde USD 35",
    desc: "Tres nombres del melodic techno en una sola noche en Narbona Wine Lodge: Artbat, el dúo ucraniano que llena festivales en todo el mundo, Mind Against y Mellino. También tocan Plastik Funk y Descoqueo.",
    photo: "artbat-mind-against-mellino.webp"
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
    cat: "Música en vivo", date: "2027-01-06", time: "20:00",
    place: "Finca El Sosiego, Punta Ballena",
    tickets: "https://ticketfacil.uy/31-Festival-Internacional-de-Jazz/registerToEvent", price: "Desde USD 100", traslado: false,
    desc: "31.ª edición del Festival Internacional de Jazz de Punta del Este, declarada de interés nacional, con dirección musical de Paquito D'Rivera: cinco noches de conciertos en la Finca El Sosiego, de 20:00 a 23:00. La entrada es por noche y los menores de 12 no pagan.",
    endDate: "2027-01-10",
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
    tickets: "https://app.entraste.com/events/sensation-new-years-eve", price: "Desde USD 150",
    contact: "https://instagram.com/sensation_pde",
    photo: "sensation-pde.webp",
    portada: true
  },
  {
    title: "Volvé Mi Negra",
    cat: "Fiestas", date: "2027-01-02", time: "23:59",
    place: "El Bosque, Ruta 10 km 169",
    tickets: "https://app.entraste.com/events/volve-mi-negra-pde-0201", price: "Desde USD 65",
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
    tickets: "https://redtickets.uy/evento/MONTOYA-NYE/34168/", price: "Desde USD 230",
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
    tickets: "https://app.entraste.com/events/fantasy-nye-2027", price: "Desde USD 112",
    photo: "fantasy-nye-open-park.webp"
  },
  {
    title: "El Templo: NYE 2027",
    cat: "Fiestas", date: "2026-12-31", time: "23:59",
    place: "El Bosque, Ruta 10 km 169",
    desc: "El Templo recibe el 2027 en El Bosque con dos escenarios, el Commercial Stage y el Humanos Stage. Para mayores de 30, con entradas generales, VIP y opción con consumo incluido.",
    tickets: "https://app.entraste.com/events/el-templo-nye-2027", price: "Desde USD 150",
    photo: "el-templo-nye-el-bosque.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Palito Bombón",
    cat: "Fiestas", date: "2026-12-29", time: "23:59",
    place: "Ruta 104 km 3,5, Manantiales",
    desc: "Palito Bombón, el martes 29 de diciembre en Ruta 104 km 3,5. Sector general para mayores de 23 y VIP Standing para mayores de 25.",
    tickets: "https://app.entraste.com/events/palito-bombon", price: "Desde USD 60",
    photo: "palito-bombon-ruta-104.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Lovers",
    cat: "Fiestas", date: "2027-01-02", time: "23:59",
    place: "Ruta 104 km 3,5, Manantiales",
    desc: "Lovers, el sábado 2 de enero en Ruta 104 km 3,5. Sector general para mayores de 21 y VIP Standing para mayores de 24.",
    tickets: "https://app.entraste.com/events/lovers", price: "Desde USD 45",
    photo: "lovers-ruta-104.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Arde By JW 2027",
    cat: "Fiestas", date: "2027-01-03", time: "23:59",
    place: "Open Park, El Placer",
    desc: "Arde By JW vuelve a Open Park el domingo 3 de enero, bajo la carpa de El Placer, junto al puente de La Barra. Hay sector general, VIP Standing (mayores de 22) y Backstage (mayores de 25).",
    tickets: "https://app.entraste.com/events/arde-by-jw-2027", price: "Desde USD 64",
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
    tickets: "https://redtickets.uy/evento/La-Fiesta-Punta-2027/33292/", price: "Desde USD 220",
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
    tickets: "https://www.cobraticket.uy/e/meller-open-bar-50127-468751", price: "Desde USD 120",
    contact: "https://melleruruguay.com/pages/open-bar",
    traslado: false,   // sin lugar confirmado no hay pin ni Uber: sacalo cuando anuncien dónde es
    photo: "meller-open-bar-pde.webp"
  },
  {
    title: "Bresh en Open Park",
    cat: "Fiestas", date: "2027-01-06", time: "23:59",
    place: "Open Park, Punta del Este",
    desc: "La fiesta Bresh, nacida en Buenos Aires, llega a Open Park de la mano de Piano Piano. Entradas General y VIP (+23).",
    tickets: "https://app.entraste.com/events/bresh-pde", price: "Desde USD 60",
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
    gratis: true,
    link: "https://www.cobraticket.uy/e/dex-design-experience-520331", linkLabel: "Pedir entrada gratis",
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
    tickets: "https://app.entraste.com/events/pimienta-0301", price: "Desde USD 60",
    traslado: false,   // sin lugar confirmado no hay pin ni Uber: sacalo cuando anuncien dónde es
    photo: "pimienta-pde.webp"
  },
  {
    title: "Festival Fernet Branca",
    cat: "Fiestas", date: "2027-01-08", time: "23:59",
    place: "Open Park, Punta del Este",
    desc: "Festival de Fernet Branca y Brothers en Open Park. Entradas General (+19), VIP Standing (+22) y Backstage (+25).",
    tickets: "https://app.entraste.com/events/festival-0801", price: "Desde USD 60",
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
    tickets: "https://app.entraste.com/events/pixel", price: "Desde USD 56",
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
    price: "Desde USD 25",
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
    price: "Desde USD 30",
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
  },
  /* Cargados el 30/12 (fuentes: RedTickets, Venti, CobraTicket, Entraste, sitios oficiales, El Observador y Estilo Punta) */
  {
    title: "74.º Abierto Uruguayo de Polo",
    cat: "Deportes", date: "2026-12-26", time: "A confirmar",
    place: "Punta del Este Polo Club, Edén Rock",
    desc: "El torneo más importante del polo uruguayo, con partidos en José Ignacio, Edén Rock y Medellín. La final es en la cancha 1 del Punta del Este Polo Club.",
    endDate: "2027-01-04",
    link: "https://www.elobservador.com.uy/polideportivo/asi-sera-la-agenda-del-polo-el-verano-2027-mira-las-fechas-confirmadas-y-los-torneos-nacionales-e-internacionales-que-habra-uruguay-n6068011", linkLabel: "Más información",
    photo: "74-abierto-uruguayo-de-polo.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Mood Matinée: Open Summer",
    cat: "Fiestas", date: "2026-12-30", time: "19:00",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Matinée para chicos de 12 a 15 años en La Barra.",
    tickets: "https://redtickets.uy/evento/MOOD--Open-Summer-2027/35571/", price: "Desde $ 1.150",
    geo: [-34.91545, -54.85244],
    photo: "mood-matinee-open-summer.webp"
  },
  {
    title: "Cuarteto Nelson Cedrés y Yamile Burich",
    cat: "Música en vivo", date: "2026-12-30", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Nelson Cedrés, baterista histórico de Ruben Rada, y la saxofonista argentina Yamile Burich, en cuarteto.",
    tickets: "https://venti.live/evento/cuarteto-nelson-cedres-y-yamile-burich", price: "Desde USD 20",
    photo: "cuarteto-nelson-cedres-y-yamile-burich.webp"
  },
  {
    title: "The Last Sunset en Tanganika",
    cat: "Fiestas", date: "2026-12-31", time: "14:00",
    place: "Tanganika Sushi Bar, Casapueblo, Punta Ballena",
    desc: "Despedida del año en Casapueblo con techengue, house y cachengue hasta el atardecer, con consumición incluida. Para mayores de 21.",
    tickets: "https://www.cobraticket.uy/e/fiesta-de-fin-de-ano-mediodia-222606", price: "Desde $ 1.200",
    photo: "the-last-sunset-en-tanganika.webp"
  },
  {
    title: "Fiesta Polenta: Año Nuevo",
    cat: "Fiestas", date: "2026-12-31", time: "23:55",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La fiesta Polenta recibe el 2027 en Medio y Medio. Para mayores de 18.",
    tickets: "https://redtickets.uy/evento/FIESTA-POLENTA/35216/", price: "Desde $ 1.520",
    geo: [-34.88816, -55.04185],
    photo: "fiesta-polenta-ano-nuevo.webp"
  },
  {
    title: "Phonotheque: Año Nuevo 2027",
    cat: "Fiestas", date: "2026-12-31", time: "23:59",
    place: "Club del Lago Golf, Punta Ballena",
    desc: "Año Nuevo electrónico de Phonotheque con Fefio B2B Manuel Jelen, Kino, Elias Sternin B2B Christian Bonanata y DJ Koolt. Para mayores de 18.",
    tickets: "https://redtickets.uy/evento/Phonotheque-presenta-Ano-Nuevo-2027/35824/", price: "Desde $ 1.199",
    geo: [-34.866, -55.05459],
    photo: "phonotheque-ano-nuevo-2027.webp"
  },
  {
    title: "Año Nuevo en Ferona",
    cat: "Fiestas", date: "2026-12-31", time: "23:59",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Ferona recibe el año con música en vivo: Lucio Memi a la 1:00, Los Amigos de Ferona a las 2:30 y Mr. Koolt en la boite.",
    tickets: "https://venti.live/evento/a-o-nuevo-en-ferona", price: "Desde USD 40",
    photo: "ano-nuevo-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Lost in Sound en Café del Mar",
    cat: "Fiestas", date: "2027-01-01", time: "17:00",
    place: "Café del Mar, Serena Hotel, Parada 24, Playa Mansa",
    desc: "Sunset de Año Nuevo frente al mar, con puertas a las 17:00. La entrada más barata es con ingreso hasta las 18:00.",
    tickets: "https://redtickets.uy/evento/LOST-IN-SOUND-at-Cafe-del-Mar-Sunset-01012027/35884/", price: "Desde USD 17",
    photo: "lost-in-sound-en-cafe-del-mar.webp"
  },
  {
    title: "Experiencia Jurásica",
    cat: "Festivales", date: "2027-01-01", time: "22:15",
    place: "Punta Shopping, Avenida Roosevelt, Punta del Este",
    desc: "Exposición de dinosaurios para toda la familia frente a Punta Shopping, todos los días, con turnos cada 45 minutos.",
    endDate: "2027-01-31",
    tickets: "https://redtickets.uy/evento/Expo-Experiencia-Jurasica-en-Punta-del-Este/35533/", price: "Desde $ 550",
    geo: [-34.94075, -54.93441],
    photo: "experiencia-jurasica.webp"
  },
  {
    title: "Close x Festa",
    cat: "Fiestas", date: "2027-01-01", time: "23:59",
    place: "Open Park, Maldonado",
    desc: "Fiesta +15 para arrancar el año: Close y La Festa se unen por primera vez en Open Park.",
    tickets: "https://redtickets.uy/evento/CLOSE-x-FESTA--Open-Park/35476/", price: "Desde USD 40",
    geo: [-34.91437, -54.87705],
    photo: "close-x-festa.webp"
  },
  {
    title: "Toda Flor Classic 2027",
    cat: "Autos", date: "2027-01-02", time: "14:00",
    place: "Chacra Toda Flor, Manantiales",
    desc: "Séptimo concurso de elegancia de autos clásicos, de los de preguerra a los del 2000. Los autos llegan entre las 14:00 y las 15:00 y la premiación es a las 20:00.",
    link: "https://todaflorclassic.com/", linkLabel: "Sitio oficial",
    photo: "toda-flor-classic-2027.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Race One: simuladores de carrera",
    cat: "Autos", date: "2027-01-02", time: "17:00",
    place: "Centro de Convenciones de Punta del Este",
    desc: "Siete minutos al volante de un Superturismo Uruguayo en simulador, solo o contra dos amigos. Cupos limitados.",
    tickets: "https://redtickets.uy/evento/RACE-ONE-PUNTA-DEL-ESTE--Enero/35822/", price: "Desde $ 633",
    geo: [-34.91949, -54.92151],
    photo: "race-one-simuladores-de-carrera.webp"
  },
  {
    title: "Mood Matinée: New Year White Party",
    cat: "Fiestas", date: "2027-01-02", time: "19:00",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Matinée de blanco para chicos de 12 a 15 años en La Barra.",
    tickets: "https://redtickets.uy/evento/MOOD--NEW-YEAR/35654/", price: "Desde $ 1.150",
    geo: [-34.91545, -54.85244],
    photo: "mood-matinee-new-year-white-party.webp"
  },
  {
    title: "Fran Burghi: Only Frans",
    cat: "Teatro y humor", date: "2027-01-02", time: "21:00",
    place: "Casa Trompo Club de Teatro, 18 de Julio, Maldonado",
    desc: "Humor con personajes, improvisación y comedia física. Para mayores de 13.",
    tickets: "https://redtickets.uy/evento/Fran-Burghi-con-Only-Frans-en-CasaTrompo/33070/", price: "Desde $ 869",
    geo: [-34.91551, -54.95835],
    photo: "fran-burghi-only-frans.webp"
  },
  {
    title: "Zorrito Von y Los Gustocks en Ferona",
    cat: "Música en vivo", date: "2027-01-02", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Un clásico del verano: el Zorrito y Los Gustocks con los clásicos del rock.",
    tickets: "https://venti.live/evento/zorrito-von-y-los-gustocks", price: "Desde USD 40",
    photo: "zorrito-von-y-los-gustocks-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Cruzando el Charco",
    cat: "Música en vivo", date: "2027-01-02", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La banda argentina de rock toca dos noches seguidas en el Festival Medio y Medio.",
    endDate: "2027-01-03",
    tickets: "https://redtickets.uy/evento/CRUZANDO-EL-CHARCO/35217/", price: "Desde $ 2.320",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Adrián Berra en Narakan",
    cat: "Música en vivo", date: "2027-01-02", time: "22:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "El cantautor argentino presenta Antes de saltar, junto a sus canciones más queridas.",
    tickets: "https://redtickets.uy/evento/Adrian-Berra-I-Punta-del-Este-l-02-de-Enero/35512/", price: "Desde $ 1.480",
    geo: [-34.96583, -54.9502],
    photo: "adrian-berra-en-narakan.webp"
  },
  {
    title: "Paradise: 2Fancy x Odisea x Set",
    cat: "Fiestas", date: "2027-01-02", time: "23:55",
    place: "Centro de Convenciones de Punta del Este",
    desc: "Tres fiestas juntas en una sola noche en el Centro de Convenciones. VIP +21 y backstage +25.",
    tickets: "https://redtickets.uy/evento/PARADISE--2-FANCY-X-ODISEA-X-SET/34991/", price: "Desde USD 29",
    geo: [-34.91949, -54.92151],
    photo: "paradise-2fancy-x-odisea-x-set.webp"
  },
  {
    title: "Yacht Party Loka by Hango",
    cat: "Fiestas", date: "2027-01-03", time: "16:00",
    place: "Puerto de Punta del Este",
    desc: "Fiesta a bordo al atardecer: se sale a navegar desde el puerto. Para mayores de 18.",
    tickets: "https://redtickets.uy/evento/Yacht-Party-Loka-by-Hango/35784/", price: "Desde USD 22",
    geo: [-34.96395, -54.95102],
    photo: "yacht-party-loka-by-hango.webp"
  },
  {
    title: "Narakan Jam Session",
    cat: "Música en vivo", date: "2027-01-03", time: "21:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "La banda residente abre con soul, R&B y funk, y después el escenario queda abierto para que se sumen músicos.",
    tickets: "https://redtickets.uy/evento/NARAKAN-JAM-SESSION-I-Punta-del-Este/35873/", price: "Desde $ 495",
    geo: [-34.96581, -54.95014],
    photo: "narakan-jam-session.webp"
  },
  {
    title: "Vinocio en Ferona",
    cat: "Música en vivo", date: "2027-01-03", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Vuelven los Vinocio con música en vivo para bailar.",
    tickets: "https://venti.live/evento/vinocio-en-ferona-parte-2", price: "Desde USD 25",
    photo: "vinocio-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Enzo y la Sub 21 en Amici",
    cat: "Música en vivo", date: "2027-01-03", time: "23:00",
    place: "Amici, Strip Center Mirá, Punta Ballena",
    desc: "Cumbia, plena y charanga desde Salto en el escenario 360° de Amici. Puertas a las 21:00.",
    tickets: "https://redtickets.uy/evento/Enzo-y-la-Sub-21--Amici-Punta-Ballena/35750/", price: "Desde $ 400",
    geo: [-34.87871, -55.05158],
    photo: "enzo-y-la-sub-21-en-amici.webp"
  },
  {
    title: "Punta del Este FIP Gold 2027",
    cat: "Deportes", date: "2027-01-04", time: "09:00",
    place: "Parada 6 y 7, Playa Brava, Punta del Este",
    desc: "Torneo internacional de pádel del circuito oficial de la Federación Internacional de Pádel (FIP), a metros de Playa Brava.",
    endDate: "2027-01-10",
    tickets: "https://redtickets.uy/evento/PUNTA-DEL-ESTE-FIP-GOLD-2027/35299/", price: "Desde USD 53",
    geo: [-34.95109, -54.92787],
    photo: "punta-del-este-fip-gold-2027.webp"
  },
  {
    title: "Ñu en Narakan",
    cat: "Música en vivo", date: "2027-01-04", time: "21:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Música bailable improvisada y dirigida por señas, distinta en cada concierto: electrónica, jazz, candombe, hip hop y más. Puertas a las 20:30.",
    tickets: "https://redtickets.uy/evento/Nu-VERANO-Narakan/35631/", price: "Desde $ 450",
    geo: [-34.96583, -54.9502],
    photo: "nu-en-narakan.webp"
  },
  {
    title: "Colectivo Obligado en Ferona",
    cat: "Música en vivo", date: "2027-01-04", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Colectivo Obligado, música en vivo para bailar en Ferona.",
    tickets: "https://venti.live/evento/colectivo-obligado", price: "Desde USD 25",
    photo: "colectivo-obligado-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "404 Summer Edition",
    cat: "Fiestas", date: "2027-01-04", time: "23:55",
    place: "Club Puerto, Rambla General Artigas 652, Punta del Este",
    desc: "Noche de reggaetón viejo en la Península. Backstage +23.",
    tickets: "https://redtickets.uy/evento/404-SUMMER-EDITION--0401/35509/", price: "Desde $ 550",
    geo: [-34.96523, -54.95053],
    photo: "404-summer-edition.webp"
  },
  {
    title: "Lu Lú en Ferona",
    cat: "Fiestas", date: "2027-01-05", time: "19:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Lu Lú llega a Ferona, desde las 19:00.",
    tickets: "https://venti.live/evento/lu-l", price: "Desde USD 20",
    photo: "lu-lu-en-ferona.webp"
  },
  {
    title: "Zorrito Von y Los Gustocks + La Grecia",
    cat: "Música en vivo", date: "2027-01-05", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Zorrito Von Quintiero y Los Gustocks, un clásico del verano, con La Grecia como invitada.",
    tickets: "https://redtickets.uy/evento/ZORRITO-VON--Los-Gustocks--Inv-LA-GRECIA/35219/", price: "Desde $ 1.920",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Taumaturgos: Lo que la piedra cuenta",
    cat: "Teatro y humor", date: "2027-01-05", time: "21:30",
    place: "La Cava de Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Magia de cerca, mentalismo y comedia en un encuentro íntimo, con un mago distinto en cada función. Puertas a las 20:30.",
    tickets: "https://redtickets.uy/evento/Taumaturgos--Lo-que-la-piedra-cuenta/35592/", price: "Desde $ 880",
    geo: [-34.96583, -54.9502],
    photo: "taumaturgos-lo-que-la-piedra-cuenta.webp"
  },
  {
    title: "Pablo Novak: Pablo canta de Chico",
    cat: "Música en vivo", date: "2027-01-05", time: "22:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Pablo Novak homenajea a su padre, Chico Novarro, con canciones como \"Algo contigo\" y \"Cuenta conmigo\", y anécdotas familiares. Al piano, Raúl Medina.",
    tickets: "https://redtickets.uy/evento/PABLO-NOVAK-I-Pablo-Canta-de-Chico/35322/", price: "Desde $ 2.080",
    geo: [-34.96583, -54.9502],
    photo: "pablo-novak-pablo-canta-de-chico.webp"
  },
  {
    title: "Escandalito",
    cat: "Fiestas", date: "2027-01-05", time: "23:55",
    place: "Ruta 104 km 4, La Barra",
    desc: "Las fiestas Escándalo y Mambito juntas en una sola noche con barra libre. General +21 y VIP +25.",
    tickets: "https://redtickets.uy/evento/ESCANDALITO-OPEN-BAR---PUNTA-DEL-ESTE-0501/33053/", price: "Desde USD 104",
    geo: [-34.84474, -54.82611],
    photo: "escandalito.webp"
  },
  {
    title: "La K'onga + DJ Sanata",
    cat: "Fiestas", date: "2027-01-05", time: "23:55",
    place: "Centro de Convenciones de Punta del Este",
    desc: "La K'onga, la banda cordobesa de cuarteto, y DJ Sanata en la fiesta de Cordon Beer. Para mayores de 18.",
    tickets: "https://redtickets.uy/evento/CORDON-BEER--LA-KONGA--X-DJ-SANATA/34942/", price: "Desde USD 35",
    geo: [-34.91949, -54.92151],
    photo: "la-k-onga-dj-sanata.webp"
  },
  {
    title: "Una Noche Bárbara",
    cat: "Fiestas", date: "2027-01-05", time: "23:59",
    place: "Puerto de Punta del Este",
    desc: "Fiesta de Blackout y Global en el Puerto.",
    tickets: "https://app.entraste.com/events/una-noche-barbara", price: "Desde USD 12",
    photo: "una-noche-barbara.webp"
  },
  {
    title: "Torneo de polo El Milagro",
    cat: "Deportes", date: "2027-01-05", time: "A confirmar",
    place: "El Milagro, Ruta 10 km 171, Edén Rock",
    desc: "Uno de los torneos de polo de mayor hándicap de enero, junto con el Abierto Uruguayo.",
    endDate: "2027-01-10",
    link: "https://www.elobservador.com.uy/polideportivo/asi-sera-la-agenda-del-polo-el-verano-2027-mira-las-fechas-confirmadas-y-los-torneos-nacionales-e-internacionales-que-habra-uruguay-n6068011", linkLabel: "Más información",
    photo: "torneo-de-polo-el-milagro.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Festival Bum Bum",
    cat: "Festivales", date: "2027-01-06", time: "21:00",
    place: "Centro de Convenciones de Punta del Este",
    desc: "El festival cordobés llega por primera vez a Punta: Andrés Calamaro, La Mona Jiménez, Calu con La Bomba de Tiempo, Martín Huergo y DJ Gianluk.",
    tickets: "https://redtickets.uy/evento/Festival-Bum-Bum-Punta-del-Este-27/35079/", price: "Desde USD 58",
    geo: [-34.91949, -54.92151],
    photo: "festival-bum-bum.webp"
  },
  {
    title: "Nico Bereciartua en Ferona",
    cat: "Música en vivo", date: "2027-01-06", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "El guitarrista Nico Bereciartua vuelve a tocar en Ferona.",
    tickets: "https://venti.live/evento/nico-bereciartua-en-ferona", price: "Desde USD 35",
    photo: "nico-bereciartua-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "The La Planta",
    cat: "Música en vivo", date: "2027-01-06", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La banda argentina toca en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/THE-LA-PLANTA/35220/", price: "Desde $ 1.920",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Martes on Fire",
    cat: "Música en vivo", date: "2027-01-06", time: "21:30",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Francisco Fattoruso dirige este encuentro de funk, soul, jazz, rock y candombe, con músicos invitados que se suman a improvisar.",
    tickets: "https://redtickets.uy/evento/MARTES-ON-FIRE-I-PUNTA-DEL-ESTE/35447/", price: "Desde $ 1.880",
    geo: [-34.96583, -54.9502],
    photo: "martes-on-fire.webp"
  },
  {
    title: "100 años de Mario Arroyo en el Museo Ralli",
    cat: "Festivales", date: "2027-01-07", time: "19:00",
    place: "Museo Ralli, Los Arrayanes, Beverly Hills",
    desc: "Cuarenta pinturas originales del pintor uruguayo por el centenario de su nacimiento. Inaugura el 7 de enero a las 19:00, con entrada libre.",
    endDate: "2027-01-22",
    gratis: true,
    link: "https://estilopunta.com/mario-arroyo-100-anos-museos-ralli-punta-del-este/", linkLabel: "Más información",
    photo: "100-anos-de-mario-arroyo-en-el-museo-ralli.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Adrián Berra: concierto íntimo",
    cat: "Música en vivo", date: "2027-01-07", time: "20:30",
    place: "Casa Hamsa, Manantiales",
    desc: "El cantautor argentino en un concierto íntimo en Casa Hamsa.",
    tickets: "https://redtickets.uy/evento/Adrian-Berra--Concierto-Intimo/35582/", price: "Desde $ 1.800",
    geo: [-34.84315, -54.82303],
    photo: "adrian-berra-concierto-intimo.webp"
  },
  {
    title: "Pablo Cordonet: Vengo de los 80's",
    cat: "Teatro y humor", date: "2027-01-07", time: "21:00",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "Pablo Cordonet presenta \"Vengo de los 80's\" en Punta del Este.",
    tickets: "https://redtickets.uy/evento/Vengo-de-los-80s--Pablo-Cordonet--Punta-del-Este/34444/", price: "Desde $ 1.300",
    geo: [-34.92468, -54.94564],
    photo: "pablo-cordonet-vengo-de-los-80-s.webp"
  },
  {
    title: "Turf + Marttein",
    cat: "Música en vivo", date: "2027-01-07", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Turf, la banda argentina de \"Pasos al costado\", toca en el Festival Medio y Medio. Abre Marttein.",
    tickets: "https://redtickets.uy/evento/TURF--Abre-Marttein/35221/", price: "Agotado",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Matrimonio por conveniencia",
    cat: "Teatro y humor", date: "2027-01-07", time: "21:30",
    place: "Teatro de la Casa de la Cultura, Rafael Pérez del Puerto 745, Maldonado",
    desc: "Una obra sobre un matrimonio de muchos años que convive con una regla: saber cuándo hablar y cuándo callar.",
    tickets: "https://redtickets.uy/evento/Matrimonio-por-conveniencia--Maldonado/35740/", price: "Desde $ 750",
    geo: [-34.91019, -54.95662],
    photo: "matrimonio-por-conveniencia.webp"
  },
  {
    title: "El Club de la Cumbia en Open Park",
    cat: "Música en vivo", date: "2027-01-07", time: "22:00",
    place: "Open Park, Maldonado",
    desc: "Noche de cumbia en Open Park. Para mayores de 18.",
    tickets: "https://redtickets.uy/evento/EL-CLUB-DE-LA-CUMBIA--Open-Park/35314/", price: "Desde $ 2.490",
    geo: [-34.91437, -54.87705],
    photo: "el-club-de-la-cumbia-en-open-park.webp"
  },
  {
    title: "K4OS en Open Park",
    cat: "Música en vivo", date: "2027-01-08", time: "21:00",
    place: "Open Park, Maldonado",
    desc: "K4OS toca en vivo en Open Park.",
    tickets: "https://redtickets.uy/evento/K4OS--Open-Park/34772/", price: "Desde $ 2.620",
    geo: [-34.91437, -54.87705],
    photo: "k4os-en-open-park.webp"
  },
  {
    title: "Sueños diarios",
    cat: "Teatro y humor", date: "2027-01-08", time: "21:00",
    place: "Casa Trompo Club de Teatro, 18 de Julio, Maldonado",
    desc: "Teatro de improvisación en Casa Trompo.",
    tickets: "https://redtickets.uy/evento/Suenos-Diarios-teatro-impro/35864/", price: "Desde $ 539",
    geo: [-34.91551, -54.95835],
    photo: "suenos-diarios.webp"
  },
  {
    title: "Chinwezz y amigos en Ferona",
    cat: "Música en vivo", date: "2027-01-08", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Chinwezz y amigos en vivo en Ferona, La Juanita.",
    tickets: "https://venti.live/evento/chinwezz-y-amigos", price: "Desde USD 20",
    photo: "chinwezz-y-amigos-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Zoe Gotusso + Juan Ingaramo",
    cat: "Música en vivo", date: "2027-01-08", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Dos voces del pop argentino comparten la noche en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/ZOE-GOTUSSO---JUAN-INGARAMO/35222/", price: "Desde $ 1.820",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Loli Molina en Narakan",
    cat: "Música en vivo", date: "2027-01-08", time: "22:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "La cantautora y guitarrista argentina en una noche íntima de guitarra, voz y canciones.",
    tickets: "https://redtickets.uy/evento/Loli-Molina-I-Punta-del-Este-I-08-de-Enero/35547/", price: "Desde $ 770",
    geo: [-34.96583, -54.9502],
    photo: "loli-molina-en-narakan.webp"
  },
  {
    title: "Polenta en Punta",
    cat: "Fiestas", date: "2027-01-08", time: "23:55",
    place: "Centro de Convenciones de Punta del Este",
    desc: "Láser, baile y goce: la fiesta Polenta llega al Centro de Convenciones.",
    tickets: "https://redtickets.uy/evento/POLENTA-0801--PUNTA-DEL-ESTE/35462/", price: "Desde USD 35",
    geo: [-34.91949, -54.92151],
    photo: "polenta-en-punta.webp"
  },
  {
    title: "404 Summer Edition (2.ª fecha)",
    cat: "Fiestas", date: "2027-01-08", time: "23:55",
    place: "Club Puerto, Rambla General Artigas 652, Punta del Este",
    desc: "Segunda noche de reggaetón viejo en la Península. Backstage +23.",
    tickets: "https://redtickets.uy/evento/404-SUMMER-EDITION--0801/35848/", price: "Desde $ 550",
    geo: [-34.96523, -54.95053],
    photo: "404-summer-edition-2-fecha.webp"
  },
  {
    title: "Abierto de La Barra Golf",
    cat: "Deportes", date: "2027-01-08", time: "A confirmar",
    place: "La Barra Golf Club, Manantiales",
    desc: "El primer gran torneo de golf del año en el este, sobre 18 hoyos entre montes de pinos.",
    endDate: "2027-01-10",
    link: "https://www.aug.org.uy/calendario-de-torneos", linkLabel: "Calendario oficial",
    photo: "abierto-de-la-barra-golf.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Candlelight: Vivaldi, Ed Sheeran y Coldplay",
    cat: "Música en vivo", date: "2027-01-09", time: "17:30",
    place: "Jean Clevers Parque Hotel, Punta del Este",
    desc: "Cuarteto de cuerdas a la luz de las velas. Las Cuatro Estaciones de Vivaldi a las 17:30 y 19:30, y Ed Sheeran y Coldplay a las 21:30.",
    tickets: "https://feverup.com/es/punta-del-este-uruguay/candlelight", price: "Desde $ 1.645",
    photo: "candlelight-punta-del-este.webp"
  },
  {
    title: "Mono Roots + Slow Burnin",
    cat: "Música en vivo", date: "2027-01-09", time: "20:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Fiesta de música al aire libre con Mono Roots, la banda de Emiliano Brancciari. Abre Slow Burnin.",
    tickets: "https://venti.live/evento/mono-roots-slow-burnin", price: "Desde USD 15",
    photo: "mono-roots-slow-burnin.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Gato Negro Rock N Roll Sessions",
    cat: "Música en vivo", date: "2027-01-09", time: "21:00",
    place: "Narbona Wine Lodge, Punta del Este",
    desc: "Noche de rock and roll en Narbona.",
    tickets: "https://redtickets.uy/evento/GATO-NEGRO-ROCK-N-ROLL-SESSIONS/35494/", price: "Desde $ 1.500",
    geo: [-34.87146, -54.84897],
    photo: "gato-negro-rock-n-roll-sessions.webp"
  },
  {
    title: "Fran Burghi: Only Frans",
    cat: "Teatro y humor", date: "2027-01-09", time: "21:00",
    place: "Casa Trompo Club de Teatro, 18 de Julio, Maldonado",
    desc: "Humor con personajes, improvisación y comedia física. Para mayores de 13.",
    tickets: "https://redtickets.uy/evento/Fran-Burghi-con-Only-Frans-en-CasaTrompo/33070/", price: "Desde $ 869",
    geo: [-34.91551, -54.95835],
    photo: "fran-burghi-only-frans.webp"
  },
  {
    title: "Sebastián Wainraich: Íntimo",
    cat: "Teatro y humor", date: "2027-01-09", time: "21:00",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "El humorista argentino en un show de puro stand up sobre la vida cotidiana.",
    tickets: "https://redtickets.uy/evento/Sebastian-Wainraich-Intimo/34728/", price: "Desde $ 2.480",
    geo: [-34.92468, -54.94564],
    photo: "sebastian-wainraich-intimo.webp"
  },
  {
    title: "Ratones Paranoicos: 40 años",
    cat: "Música en vivo", date: "2027-01-09", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La banda argentina de rock festeja sus 40 años con dos noches en el Festival Medio y Medio.",
    endDate: "2027-01-10",
    tickets: "https://redtickets.uy/evento/RATONES-PARANOICOS--40-ANOS/35224/", price: "Desde $ 2.120",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "La Triple Nelson",
    cat: "Música en vivo", date: "2027-01-09", time: "22:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "El trío uruguayo de rock y blues toca en Pueblo Narakan.",
    tickets: "https://redtickets.uy/evento/La-Triple-Nelson-l-Punta-del-Este-l-9-de-Enero/35318/", price: "Desde $ 1.880",
    geo: [-34.96583, -54.9502],
    photo: "la-triple-nelson.webp"
  },
  {
    title: "Oversize XXL",
    cat: "Fiestas", date: "2027-01-09", time: "23:55",
    place: "Centro de Convenciones de Punta del Este",
    desc: "La fiesta Oversize en su versión XXL en el Centro de Convenciones. Backstage +23.",
    tickets: "https://redtickets.uy/evento/OVERSIZE-XXL--0901/35378/", price: "Desde USD 35",
    geo: [-34.91949, -54.92151],
    photo: "oversize-xxl.webp"
  },
  {
    title: "Permitidos: Endless Summer",
    cat: "Fiestas", date: "2027-01-09", time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Fiesta Permitidos en OAK Lotus, hasta las 6:00. Para mayores de 20.",
    tickets: "https://www.cobraticket.uy/e/permitidos-681663", price: "Desde USD 20",
    photo: "permitidos-endless-summer.webp"
  },
  {
    title: "MACA: Esculpir la luz y José Gurvich",
    cat: "Festivales", date: "2027-01-10", time: "17:00",
    place: "MACA, Ruta 104 km 4,5, Manantiales",
    desc: "El MACA festeja 20 años de la Fundación Atchugarry: abren dos muestras y hay música, danza, un documental y un homenaje a Ruben Rada. Gratis, con reserva.",
    gratis: true,
    link: "https://macamuseo.org/eventosmaca/esculpir-la-luz-jose-gurvich-10-enero", linkLabel: "Reservar gratis",
    photo: "maca-esculpir-la-luz-y-jose-gurvich.webp"
  },
  {
    title: "Narakan Jam Session",
    cat: "Música en vivo", date: "2027-01-10", time: "21:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "La banda residente abre con soul, R&B y funk, y después el escenario queda abierto para que se sumen músicos.",
    tickets: "https://redtickets.uy/evento/NARAKAN-JAM-SESSION-I-Punta-del-Este/35873/", price: "Desde $ 495",
    geo: [-34.96581, -54.95014],
    photo: "narakan-jam-session.webp"
  },
  {
    title: "Jorge Drexler: Taracá",
    cat: "Música en vivo", date: "2027-01-10", time: "21:00",
    place: "Open Park, Maldonado",
    desc: "Jorge Drexler presenta Taracá, su último disco, con siete músicos en escena y un repaso por toda su carrera.",
    tickets: "https://redtickets.uy/evento/Jorge-Drexler--Taraca--Open-Park/34875/", price: "Desde $ 2.920",
    geo: [-34.91437, -54.87705],
    photo: "jorge-drexler-taraca.webp"
  },
  {
    title: "Joaco Burgos en Ferona",
    cat: "Música en vivo", date: "2027-01-10", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Joaco Burgos toca en vivo en Ferona, La Juanita.",
    tickets: "https://venti.live/evento/joaco-burgos", price: "Desde USD 20",
    photo: "joaco-burgos-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Ñu en Narakan",
    cat: "Música en vivo", date: "2027-01-11", time: "21:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Música bailable improvisada y dirigida por señas, distinta en cada concierto: electrónica, jazz, candombe, hip hop y más. Puertas a las 20:30.",
    tickets: "https://redtickets.uy/evento/Nu-VERANO-Narakan/35631/", price: "Desde $ 450",
    geo: [-34.96583, -54.9502],
    photo: "nu-en-narakan.webp"
  },
  {
    title: "Pablo Molinari: Demasiado",
    cat: "Teatro y humor", date: "2027-01-12", time: "21:00",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "El humorista argentino Pablo Molinari presenta su nuevo espectáculo.",
    tickets: "https://redtickets.uy/evento/DEMASIADO--PABLO-MOLINARI-NUEVO-ESPECTACULO-en-Punta-del-Este/34446/", price: "Desde $ 1.160",
    geo: [-34.92468, -54.94564],
    photo: "pablo-molinari-demasiado.webp"
  },
  {
    title: "Benicio y Catalina en Ferona",
    cat: "Música en vivo", date: "2027-01-12", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Benicio, de familia Spinetta, y Catalina comparten una noche de canciones en Ferona.",
    tickets: "https://venti.live/evento/benicio-catalina", price: "Desde USD 20",
    photo: "benicio-y-catalina-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Zorrito Von y Los Gustocks + Walas",
    cat: "Música en vivo", date: "2027-01-12", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Zorrito Von Quintiero y Los Gustocks reciben a Walas, el cantante de Massacre.",
    tickets: "https://redtickets.uy/evento/ZORRITO-VON--Los-Gustocks--Inv-WALAS/35225/", price: "Desde $ 1.620",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Dominic Miller: Diana",
    cat: "Música en vivo", date: "2027-01-12", time: "23:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Dominic Miller, el guitarrista de Sting, presenta su nuevo disco, Diana, en dos únicas noches.",
    endDate: "2027-01-13",
    tickets: "https://redtickets.uy/evento/DOMINIC-MILLER-I-12-Y-13-DE-ENERO-I-PUNTA-DEL-ESTE/35317/", price: "Mesa para 2: $ 5.280",
    geo: [-34.96583, -54.9502],
    photo: "dominic-miller-diana.webp"
  },
  {
    title: "Anita Álvarez de Toledo Septeto",
    cat: "Música en vivo", date: "2027-01-13", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Soul, funk, candombe beat y rock con un seleccionado uruguayo: Urbano Moraes, Nicolás y Martín Ibarburu, Juan Pablo Chapital y más.",
    tickets: "https://venti.live/evento/anita-alvarez-de-toledo-septeto", price: "Desde USD 30",
    photo: "anita-alvarez-de-toledo-septeto.webp"
  },
  {
    title: "Florian: Acto de gentileza",
    cat: "Música en vivo", date: "2027-01-13", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Florian presenta Acto de gentileza en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/ACTO-DE-GENTILEZA-por-FLORIAN/35226/", price: "Desde $ 1.320",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Samba do Marcio: Roda de Samba",
    cat: "Música en vivo", date: "2027-01-14", time: "20:00",
    place: "Amici, Strip Center Mirá, Punta Ballena",
    desc: "Roda de samba con escenario 360° en medio de la pista: samba tradicional, pagode y sambas enredo.",
    tickets: "https://redtickets.uy/evento/Samba-do-Marcio--Punta-Ballena---Roda-de-Samba/35893/", price: "Desde $ 501",
    geo: [-34.87871, -55.05158],
    photo: "samba-do-marcio-roda-de-samba.webp"
  },
  {
    title: "Agarrate Catalina + La Valenti",
    cat: "Música en vivo", date: "2027-01-14", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La murga uruguaya Agarrate Catalina llega a Medio y Medio. Abre La Valenti.",
    tickets: "https://redtickets.uy/evento/AGARRATE-CATALINA--Abre-La-Valenti/35227/", price: "Desde $ 1.920",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Club Jueves",
    cat: "Fiestas", date: "2027-01-14", time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "Club Jueves con La Casa del Reggaetón, Thiago Prati e Ivvo en OAK Lotus, hasta las 6:00. Para mayores de 18.",
    tickets: "https://www.cobraticket.uy/e/club-jueves-266458", price: "Desde USD 20",
    photo: "club-jueves-1401.webp"
  },
  {
    title: "Mr. Koolt y Melina SerSer en Ferona",
    cat: "Fiestas", date: "2027-01-15", time: "19:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Festejo del cumpleaños de Melina SerSer a puro baile, con Mr. Koolt.",
    tickets: "https://venti.live/evento/mr-koolt-y-melina-serser", price: "Desde USD 20",
    photo: "mr-koolt-y-melina-serser-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Agustina Aguilar: Casi presente",
    cat: "Teatro y humor", date: "2027-01-15", time: "21:00",
    place: "Casa Trompo Club de Teatro, 18 de Julio, Maldonado",
    desc: "La comediante presenta su nuevo show de stand up, entre recuerdos de la infancia y la vida con algoritmos.",
    tickets: "https://redtickets.uy/evento/Agustina-Aguilar-CASI-PRESENTE-en-MALDONADO/29282/", price: "Desde $ 1.450",
    geo: [-34.91551, -54.95835],
    photo: "agustina-aguilar-casi-presente.webp"
  },
  {
    title: "Juampi González: Oveja negra",
    cat: "Teatro y humor", date: "2027-01-15", time: "21:00",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "El cuarto unipersonal de humor de Juampi González, sobre acercarse a los 40 sin cumplir los casilleros.",
    tickets: "https://redtickets.uy/evento/JUAMPI-GONZALEZ--OVEJA-NEGRA--PUNTA-DEL-ESTE/34619/", price: "Desde $ 1.380",
    geo: [-34.92468, -54.94564],
    photo: "juampi-gonzalez-oveja-negra.webp"
  },
  {
    title: "Marilina Bertoldi",
    cat: "Música en vivo", date: "2027-01-15", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La cantante y guitarrista argentina de rock toca en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/MARILINA-BERTOLDI/35223/", price: "Desde $ 1.920",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Falta y Resto en Narakan",
    cat: "Música en vivo", date: "2027-01-15", time: "22:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "La histórica murga uruguaya se presenta en Pueblo Narakan.",
    tickets: "https://redtickets.uy/evento/Falta-y-Resto-l-Punta-del-Este-l-15-de-Enero/35514/", price: "Desde $ 1.880",
    geo: [-34.96583, -54.9502],
    photo: "falta-y-resto-en-narakan.webp"
  },
  {
    title: "Fran Burghi: Only Frans",
    cat: "Teatro y humor", date: "2027-01-16", time: "21:00",
    place: "Casa Trompo Club de Teatro, 18 de Julio, Maldonado",
    desc: "Humor con personajes, improvisación y comedia física. Para mayores de 13.",
    tickets: "https://redtickets.uy/evento/Fran-Burghi-con-Only-Frans-en-CasaTrompo/33070/", price: "Desde $ 869",
    geo: [-34.91551, -54.95835],
    photo: "fran-burghi-only-frans.webp"
  },
  {
    title: "Zorrito Von y Los Gustocks en Ferona (2.ª fecha)",
    cat: "Música en vivo", date: "2027-01-16", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Segunda fecha del Zorrito y Los Gustocks en Ferona, con los clásicos del rock.",
    tickets: "https://venti.live/evento/zorrito-von-y-los-gustocks-2", price: "Desde USD 40",
    photo: "zorrito-von-y-los-gustocks-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Cinema Lírico: Héroe Lírico Pop",
    cat: "Música en vivo", date: "2027-01-16", time: "21:30",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "Un trío de lírico pop canta las músicas de Cinema Paradiso, El Padrino, Titanic y otros clásicos del cine.",
    tickets: "https://redtickets.uy/evento/CINEMA-LIRICO--Heroe-Lirico-Pop-en-Punta-del-Este/34898/", price: "Desde $ 1.500",
    geo: [-34.92468, -54.94564],
    photo: "cinema-lirico-heroe-lirico-pop.webp"
  },
  {
    title: "El Plan de la Mariposa",
    cat: "Música en vivo", date: "2027-01-16", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La banda argentina toca dos noches en el Festival Medio y Medio. Las entradas generales están agotadas.",
    endDate: "2027-01-17",
    tickets: "https://redtickets.uy/evento/EL-PLAN-DE-LA-MARIPOSA/35229/", price: "Agotado",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Sasha en OAK",
    cat: "Fiestas", date: "2027-01-16", time: "23:00",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "El británico Sasha, pionero del progressive house, llega a La Barra. Abre Joaquín Trigo. Para mayores de 21.",
    tickets: "https://redtickets.uy/evento/SASHA--OAK-Club--La-Barra/35595/", price: "Desde USD 81",
    geo: [-34.91545, -54.85244],
    photo: "sasha-en-oak.webp"
  },
  {
    title: "Narakan Jam Session",
    cat: "Música en vivo", date: "2027-01-17", time: "21:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "La banda residente abre con soul, R&B y funk, y después el escenario queda abierto para que se sumen músicos.",
    tickets: "https://redtickets.uy/evento/NARAKAN-JAM-SESSION-I-Punta-del-Este/35873/", price: "Desde $ 495",
    geo: [-34.96581, -54.95014],
    photo: "narakan-jam-session.webp"
  },
  {
    title: "Rodri Suárez: Una madre insoportable",
    cat: "Teatro y humor", date: "2027-01-17", time: "21:00",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "Comedia con Rodrigo Suárez, que se sube por primera vez a las tablas.",
    tickets: "https://redtickets.uy/evento/RODRI-SUAREZ--UNA-MADRE-INSOPORTABLE--PUNTA-DEL-ESTE/35078/", price: "Desde $ 980",
    geo: [-34.92468, -54.94564],
    photo: "rodri-suarez-una-madre-insoportable.webp"
  },
  {
    title: "Semana de Clásicos: veleros de época",
    cat: "Náutica", date: "2027-01-17", time: "A confirmar",
    place: "Yacht Club Punta del Este, Puerto de Punta del Este",
    desc: "Regatas de veleros clásicos entre La Barra, Punta Ballena, la Playa Mansa y la isla Gorriti. Se ven desde la costa.",
    endDate: "2027-01-21",
    link: "https://yca.org.ar/2026/12/08/semana-de-clasicos-punta-del-este-2027/", linkLabel: "Sitio oficial",
    photo: "semana-de-clasicos-veleros-de-epoca.webp"
  },
  {
    title: "Hernán Jacinto + Mateo Ottonello",
    cat: "Música en vivo", date: "2027-01-18", time: "20:30",
    place: "El Caracol, Maldonado",
    desc: "El pianista argentino Hernán Jacinto en The Secret Sessions, con Mateo Ottonello, Camila Ferrari, Nacho Mateu y artistas sorpresa.",
    tickets: "https://redtickets.uy/evento/Hernan-Jacinto---Mateo-Ottonello/35681/", price: "Desde USD 55",
    geo: [-34.8004, -54.56661],
    photo: "hernan-jacinto-mateo-ottonello.webp"
  },
  {
    title: "Ñu en Narakan",
    cat: "Música en vivo", date: "2027-01-18", time: "21:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Música bailable improvisada y dirigida por señas, distinta en cada concierto: electrónica, jazz, candombe, hip hop y más. Puertas a las 20:30.",
    tickets: "https://redtickets.uy/evento/Nu-VERANO-Narakan/35631/", price: "Desde $ 450",
    geo: [-34.96583, -54.9502],
    photo: "nu-en-narakan.webp"
  },
  {
    title: "Zorrito Von: Hello! El Unplugged",
    cat: "Música en vivo", date: "2027-01-19", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Zorrito Von Quintiero en formato acústico en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/ZORRITO-VON--HELLO-EL-UNPLUGGED/35230/", price: "Desde $ 1.820",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Taumaturgos: Lo que la piedra cuenta",
    cat: "Teatro y humor", date: "2027-01-19", time: "21:30",
    place: "La Cava de Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Magia de cerca, mentalismo y comedia en un encuentro íntimo, con un mago distinto en cada función. Puertas a las 20:30.",
    tickets: "https://redtickets.uy/evento/Taumaturgos--Lo-que-la-piedra-cuenta/35592/", price: "Desde $ 880",
    geo: [-34.96583, -54.9502],
    photo: "taumaturgos-lo-que-la-piedra-cuenta.webp"
  },
  {
    title: "Oney1 + Cerounno",
    cat: "Música en vivo", date: "2027-01-20", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Oney1 y Cerounno comparten la noche en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/ONEY1---CEROUNNO/35248/", price: "Desde $ 1.720",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Coti y Los Brillantes",
    cat: "Música en vivo", date: "2027-01-21", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Coti, el autor de \"Nada fue un error\", toca con Los Brillantes en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/COTI-Y-LOS-BRILLANTES/35249/", price: "Desde $ 2.020",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "El Show de Creedence",
    cat: "Música en vivo", date: "2027-01-21", time: "21:30",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "Tributo a Creedence Clearwater Revival, con la historia y los éxitos de la banda.",
    tickets: "https://redtickets.uy/evento/El-Show-de-Creedence/35885/", price: "Desde $ 880",
    geo: [-34.92468, -54.94564],
    photo: "el-show-de-creedence.webp"
  },
  {
    title: "Club Jueves",
    cat: "Fiestas", date: "2027-01-21", time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "La noche de los jueves en OAK Lotus, hasta las 6:00. Para mayores de 18.",
    tickets: "https://www.cobraticket.uy/e/club-jueves-201616", price: "Desde USD 20",
    photo: "club-jueves-2101.webp"
  },
  {
    title: "Copa de Oro de golf",
    cat: "Deportes", date: "2027-01-21", time: "A confirmar",
    place: "Cantegril Country Club, Punta del Este",
    desc: "Edición 74 del torneo de golf más tradicional del Cantegril Country Club.",
    endDate: "2027-01-24",
    link: "https://www.aug.org.uy/calendario-de-torneos", linkLabel: "Calendario oficial",
    photo: "copa-de-oro-de-golf.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Impropio de verano",
    cat: "Teatro y humor", date: "2027-01-22", time: "21:00",
    place: "Casa Trompo Club de Teatro, 18 de Julio, Maldonado",
    desc: "Improvisación teatral en Casa Trompo.",
    tickets: "https://redtickets.uy/evento/IMPROPIO-de-verano/35865/", price: "Desde $ 539",
    geo: [-34.91551, -54.95835],
    photo: "impropio-de-verano.webp"
  },
  {
    title: "Palta and the Moods en Ferona",
    cat: "Música en vivo", date: "2027-01-22", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Palta and the Moods en vivo en Ferona, La Juanita.",
    tickets: "https://venti.live/evento/palta-and-the-moods", price: "Desde USD 20",
    photo: "palta-and-the-moods-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Ave Fénix",
    cat: "Música en vivo", date: "2027-01-22", time: "21:30",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "Un cuarteto de cuerdas que cruza la música clásica con rock, pop y bandas sonoras de cine. Dirige Manuel Wirzt.",
    tickets: "https://redtickets.uy/evento/AVE-FENIX--PUNTA-DEL-ESTE/35272/", price: "Desde $ 1.400",
    geo: [-34.92468, -54.94564],
    photo: "ave-fenix.webp"
  },
  {
    title: "Los Cafres",
    cat: "Música en vivo", date: "2027-01-22", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La banda argentina de reggae toca en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/LOS-CAFRES/35245/", price: "Desde $ 2.020",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Farrazo en Open Park",
    cat: "Fiestas", date: "2027-01-22", time: "23:59",
    place: "Open Park, Maldonado",
    desc: "La fiesta Farra llega a Open Park, hasta las 6:00. Campo general +20; backstage, mujeres +23 y hombres +25.",
    tickets: "https://app.entraste.com/events/farrazo-punta-del-este", price: "Desde USD 20",
    photo: "farrazo-en-open-park.webp"
  },
  {
    title: "Candlelight: Hans Zimmer y Serrat",
    cat: "Música en vivo", date: "2027-01-23", time: "17:30",
    place: "Jean Clevers Parque Hotel, Punta del Este",
    desc: "Cuarteto de cuerdas a la luz de las velas. Lo mejor de Hans Zimmer a las 17:30 y 21:30, y tributo a Joan Manuel Serrat a las 19:30.",
    tickets: "https://feverup.com/es/punta-del-este-uruguay/candlelight", price: "Desde $ 1.645",
    photo: "candlelight-punta-del-este.webp"
  },
  {
    title: "PlayMe Summer 2027",
    cat: "Fiestas", date: "2027-01-23", time: "20:00",
    place: "Roll and Rock Beach House, Parada 8, Playa Brava",
    desc: "Fiesta de música electrónica frente al mar, del atardecer al amanecer: cumple 12 años. Para mayores de 18.",
    tickets: "https://redtickets.uy/evento/PlayMe-Summer-2027/35545/", price: "Desde $ 1.900",
    geo: [-34.94856, -54.92381],
    photo: "playme-summer-2027.webp"
  },
  {
    title: "Fiesta Viejo Jack en Narbona",
    cat: "Fiestas", date: "2027-01-23", time: "21:00",
    place: "Narbona Wine Lodge, Punta del Este",
    desc: "Octava edición de la fiesta de Viejo Jack: música en vivo, DJs y gastronomía en Narbona. Para mayores de 18.",
    tickets: "https://redtickets.uy/evento/FIESTA-VIEJO-JACK-en-Narbona-PDE/35877/", price: "Desde USD 58",
    geo: [-34.87146, -54.84897],
    photo: "fiesta-viejo-jack-en-narbona.webp"
  },
  {
    title: "Fran Burghi: Only Frans",
    cat: "Teatro y humor", date: "2027-01-23", time: "21:00",
    place: "Casa Trompo Club de Teatro, 18 de Julio, Maldonado",
    desc: "Humor con personajes, improvisación y comedia física. Para mayores de 13.",
    tickets: "https://redtickets.uy/evento/Fran-Burghi-con-Only-Frans-en-CasaTrompo/33070/", price: "Desde $ 869",
    geo: [-34.91551, -54.95835],
    photo: "fran-burghi-only-frans.webp"
  },
  {
    title: "El Mar",
    cat: "Teatro y humor", date: "2027-01-23", time: "21:00",
    place: "Club de Teatro Fernandino, Maldonado",
    desc: "Dos mujeres palestinas y una israelí pasan una noche juntas en una casa rodeada por la guerra. Para mayores de 9.",
    tickets: "https://redtickets.uy/evento/EL-MAR/35717/", price: "Desde $ 550",
    geo: [-34.90913, -54.9592],
    photo: "el-mar.webp"
  },
  {
    title: "Conociendo Rusia + Mateo",
    cat: "Música en vivo", date: "2027-01-23", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "El proyecto del argentino Mateo Sujatovich toca dos noches en el Festival Medio y Medio.",
    endDate: "2027-01-24",
    tickets: "https://redtickets.uy/evento/CONOCIENDO-RUSIA--MATEO/35242/", price: "Desde $ 1.820",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Carmen Barbieri y El Gran Gustaf: Quedan los artistas",
    cat: "Teatro y humor", date: "2027-01-23", time: "21:30",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "Carmen Barbieri y El Gran Gustaf en dos funciones en el Cantegril.",
    endDate: "2027-01-24",
    tickets: "https://redtickets.uy/evento/QUEDAN-LOS-ARTISTAS--CARMEN-BARBIERI-Y-EL-GRAN-GUSTAF/35775/", price: "Desde $ 1.780",
    geo: [-34.92468, -54.94564],
    photo: "carmen-barbieri-y-el-gran-gustaf-quedan-los-artistas.webp"
  },
  {
    title: "José Ignacio International Film Festival",
    cat: "Festivales", date: "2027-01-23", time: "A confirmar",
    place: "José Ignacio, Maldonado",
    desc: "17.ª edición del festival de cine de autor, con funciones en José Ignacio y en Garzón.",
    endDate: "2027-01-31",
    link: "https://estilopunta.com/el-jose-ignacio-international-film-festival-fija-su-17-a-edicion-del-23-al-31-de-enero-de-2027-y-abre-sus-convocatorias/", linkLabel: "Más información",
    photo: "jose-ignacio-international-film-festival.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Candlelight: Coldplay, Ed Sheeran y Vivaldi",
    cat: "Música en vivo", date: "2027-01-24", time: "16:30",
    place: "Jean Clevers Parque Hotel, Punta del Este",
    desc: "Cuarteto de cuerdas a la luz de las velas. Ed Sheeran y Coldplay a las 16:30 y 20:30, y Las Cuatro Estaciones de Vivaldi a las 18:30.",
    tickets: "https://feverup.com/es/punta-del-este-uruguay/candlelight", price: "Desde $ 1.645",
    photo: "candlelight-punta-del-este.webp"
  },
  {
    title: "Vengadores Dooms Tour",
    cat: "Teatro y humor", date: "2027-01-24", time: "17:30",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "Show en vivo para toda la familia: los superhéroes enfrentan al Doctor Doom con la ayuda de los chicos.",
    tickets: "https://redtickets.uy/evento/VENGADORES-DOOMS-TOUR--SHOW-EN-VIVO--PUNTA-DEL-ESTE/35722/", price: "Desde $ 880",
    geo: [-34.92468, -54.94564],
    photo: "vengadores-dooms-tour.webp"
  },
  {
    title: "Narakan Jam Session",
    cat: "Música en vivo", date: "2027-01-24", time: "21:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "La banda residente abre con soul, R&B y funk, y después el escenario queda abierto para que se sumen músicos.",
    tickets: "https://redtickets.uy/evento/NARAKAN-JAM-SESSION-I-Punta-del-Este/35873/", price: "Desde $ 495",
    geo: [-34.96581, -54.95014],
    photo: "narakan-jam-session.webp"
  },
  {
    title: "Ñu en Narakan",
    cat: "Música en vivo", date: "2027-01-25", time: "21:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Música bailable improvisada y dirigida por señas, distinta en cada concierto: electrónica, jazz, candombe, hip hop y más. Puertas a las 20:30.",
    tickets: "https://redtickets.uy/evento/Nu-VERANO-Narakan/35631/", price: "Desde $ 450",
    geo: [-34.96583, -54.9502],
    photo: "nu-en-narakan.webp"
  },
  {
    title: "Zorrito Von: su cumple, noche sorpresa",
    cat: "Música en vivo", date: "2027-01-26", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Zorrito Von Quintiero festeja su cumpleaños arriba del escenario, con sorpresas.",
    tickets: "https://redtickets.uy/evento/ZORRITO-VON--SU-CUMPLE-NOCHE-SORPRESA/35240/", price: "Desde $ 1.820",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Taumaturgos: Lo que la piedra cuenta",
    cat: "Teatro y humor", date: "2027-01-26", time: "21:30",
    place: "La Cava de Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Magia de cerca, mentalismo y comedia en un encuentro íntimo, con un mago distinto en cada función. Puertas a las 20:30.",
    tickets: "https://redtickets.uy/evento/Taumaturgos--Lo-que-la-piedra-cuenta/35592/", price: "Desde $ 880",
    geo: [-34.96583, -54.9502],
    photo: "taumaturgos-lo-que-la-piedra-cuenta.webp"
  },
  {
    title: "HA Dúo: Hugo Fattoruso y Albana Barrocas",
    cat: "Música en vivo", date: "2027-01-26", time: "22:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Piano, teclados, batería y percusión, con temas propios y versiones de compositores uruguayos.",
    tickets: "https://redtickets.uy/evento/Ha-Duo-Fattoruso--Barrocas-I-Punta-del-Este-I-26-de-enero/35550/", price: "Desde $ 770",
    geo: [-34.96583, -54.9502],
    photo: "ha-duo-hugo-fattoruso-y-albana-barrocas.webp"
  },
  {
    title: "Anita Álvarez de Toledo Septeto (2.ª fecha)",
    cat: "Música en vivo", date: "2027-01-27", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "Segunda fecha de Anita Álvarez de Toledo con su septeto en Ferona.",
    tickets: "https://venti.live/evento/anita-alvarez-de-toledo-septeto-2", price: "Desde USD 35",
    photo: "anita-alvarez-de-toledo-banda.webp"
  },
  {
    title: "Adrián Lacroix, ilusionista",
    cat: "Teatro y humor", date: "2027-01-27", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Una noche de ilusionismo en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/ADRIAN-LACROIX--ILUSIONISTA/35231/", price: "Desde $ 1.620",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Ezequiel Campa: Dije un chiste",
    cat: "Teatro y humor", date: "2027-01-28", time: "20:00",
    place: "Cantegril, Punta del Este",
    desc: "El nuevo show de stand up de uno de los referentes del género en Argentina.",
    tickets: "https://redtickets.uy/evento/DIJE-UN-CHISTE--EZEQUIEL-CAMPA/35045/", price: "Desde $ 1.480",
    geo: [-34.92853, -54.94705],
    photo: "ezequiel-campa-dije-un-chiste.webp"
  },
  {
    title: "Moska + Lisandro Aristimuño + Martín Buscaglia",
    cat: "Música en vivo", date: "2027-01-28", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Un brasileño, un argentino y un uruguayo juntos en dos noches en el Festival Medio y Medio.",
    endDate: "2027-01-29",
    tickets: "https://redtickets.uy/evento/MOSKA---ARISTIMUNO---BUSCAGLIA/35232/", price: "Desde $ 1.820",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Club Jueves",
    cat: "Fiestas", date: "2027-01-28", time: "23:59",
    place: "OAK Lotus La Barra, Ruta 10, La Barra",
    desc: "La noche de los jueves en OAK Lotus, hasta las 6:00. Para mayores de 18.",
    tickets: "https://www.cobraticket.uy/e/club-jueves-767510", price: "Desde USD 20",
    photo: "club-jueves-2801.webp"
  },
  {
    title: "Dan Tumburús: Estoy bien... gracias",
    cat: "Teatro y humor", date: "2027-01-29", time: "21:00",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "El primer unipersonal de stand up de Dan Tumburús: familia, maternidad, terapia y vínculos.",
    tickets: "https://redtickets.uy/evento/Dan-TURBURUS--ESTOY-BIEN-Gracias/35721/", price: "Desde $ 1.100",
    geo: [-34.92468, -54.94564],
    photo: "dan-tumburus-estoy-bien-gracias.webp"
  },
  {
    title: "Las Pelotas",
    cat: "Música en vivo", date: "2027-01-30", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La banda argentina cierra a puro rock el enero de Medio y Medio.",
    tickets: "https://redtickets.uy/evento/LAS-PELOTAS/35234/", price: "Desde $ 2.320",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Narakan Jam Session",
    cat: "Música en vivo", date: "2027-01-31", time: "21:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "La banda residente abre con soul, R&B y funk, y después el escenario queda abierto para que se sumen músicos.",
    tickets: "https://redtickets.uy/evento/NARAKAN-JAM-SESSION-I-Punta-del-Este/35873/", price: "Desde $ 495",
    geo: [-34.96581, -54.95014],
    photo: "narakan-jam-session.webp"
  },
  {
    title: "Música en el Faro: Escalandrum",
    cat: "Música en vivo", date: "2027-02-04", time: "19:30",
    place: "Parador La Huella, José Ignacio",
    desc: "El sexteto de tango y jazz de Pipi Piazzolla abre el ciclo Música en el Faro, que cumple 25 años. Entrada libre y gratuita.",
    gratis: true,
    link: "https://musicaenelfaro.com/", linkLabel: "Sitio oficial",
    geo: [-34.84224, -54.63417],
    photo: "musica-en-el-faro.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "POW en Ferona",
    cat: "Música en vivo", date: "2027-02-04", time: "21:00",
    place: "Ferona Club Social, calle Albatros, La Juanita",
    desc: "El trío que lidera Paco Gallardo toca en Ferona, La Juanita.",
    tickets: "https://venti.live/evento/pow", price: "Desde USD 20",
    photo: "pow-en-ferona.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Balta + Julieta Rada",
    cat: "Música en vivo", date: "2027-02-04", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Balta y Julieta Rada comparten la noche en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/BALTA---JULIETA-RADA/35236/", price: "Desde $ 1.620",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Mundial de Polo FIP 2027",
    cat: "Deportes", date: "2027-02-04", time: "A confirmar",
    place: "Punta del Este (canchas a confirmar)",
    desc: "Uruguay es sede del XIII Campeonato Mundial de la Federación Internacional de Polo.",
    endDate: "2027-02-14",
    link: "https://www.gub.uy/presidencia/comunicacion/noticias/uruguay-sera-sede-del-mundial-polo-febrero-2027-punta-del", linkLabel: "Más información",
    photo: "74-abierto-uruguayo-de-polo.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Silvestre y la Naranja + Daniela Spalla",
    cat: "Música en vivo", date: "2027-02-05", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La banda Silvestre y la Naranja y la cantante Daniela Spalla, las dos de Argentina, en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/SILVESTRE-Y-LA-NARANJA---DANIELA-SPALLA/35239/", price: "Desde $ 2.020",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Fernando Cabrera en Narakan",
    cat: "Música en vivo", date: "2027-02-05", time: "22:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Uno de los grandes autores de la canción uruguaya toca en Pueblo Narakan.",
    tickets: "https://redtickets.uy/evento/Fernando-Cabrera-I-Punta-del-Este-I-05-de-febrero/35548/", price: "Desde $ 1.480",
    geo: [-34.96583, -54.9502],
    photo: "fernando-cabrera-en-narakan.webp"
  },
  {
    title: "Nadatón Solidaria",
    cat: "Deportes", date: "2027-02-06", time: "09:30",
    place: "Parada 1, Playa Mansa, Punta del Este",
    desc: "Travesía en aguas abiertas, nadando o en SUP, a beneficio de la Fundación Peluffo Giguens.",
    tickets: "https://redtickets.uy/evento/Nadaton-Solidaria-Prowellness-a-favor-de-La-Peluffo/35580/", price: "Desde $ 1.000",
    geo: [-34.95563, -54.94002],
    photo: "nadaton-solidaria.webp"
  },
  {
    title: "Candlelight: Queen vs. ABBA",
    cat: "Música en vivo", date: "2027-02-06", time: "17:30",
    place: "Jean Clevers Parque Hotel, Punta del Este",
    desc: "Cuarteto de cuerdas a la luz de las velas. Ed Sheeran y Coldplay a las 17:30, y Queen vs. ABBA a las 19:30 y 21:30.",
    tickets: "https://feverup.com/es/punta-del-este-uruguay/candlelight", price: "Desde $ 1.645",
    photo: "candlelight-punta-del-este.webp"
  },
  {
    title: "Plácido Domingo en el MACA",
    cat: "Música en vivo", date: "2027-02-06", time: "20:30",
    place: "MACA, Ruta 104 km 4,5, Manantiales",
    desc: "El tenor español canta por primera vez en el este, con la Orquesta Sinfónica de Uruguay dirigida por Beatrice Venezi, Nancy Fabiola Herrera y Thiago Arancam.",
    tickets: "https://redtickets.uy/evento/Placido-Domingo-en-el-MACA/35644/", price: "Desde $ 5.090",
    geo: [-34.86602, -54.82059],
    photo: "placido-domingo-en-el-maca.webp"
  },
  {
    title: "Sergio Feferovich: La música de las ideas",
    cat: "Teatro y humor", date: "2027-02-06", time: "21:00",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "Sergio Feferovich presenta La música de las ideas en el Cantegril.",
    tickets: "https://redtickets.uy/evento/LA-MUSICA-DE-LAS-IDEAS--SERGIO-FEFEROVICH-en-Punta-del-Este/35000/", price: "Desde $ 1.350",
    geo: [-34.92468, -54.94564],
    photo: "sergio-feferovich-la-musica-de-las-ideas.webp"
  },
  {
    title: "León Gieco",
    cat: "Música en vivo", date: "2027-02-06", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "El cantautor argentino de \"Sólo le pido a Dios\" toca en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/LEON-GIECO/35263/", price: "Desde $ 2.320",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "La Ruta de José Ignacio 5K y 10K",
    cat: "Deportes", date: "2027-02-07", time: "08:00",
    place: "Faro de José Ignacio",
    desc: "Carrera trail solidaria del Faro a Las Musas, por el pueblo, la playa y el campo, con desayuno en la llegada. El precio es el de la inscripción.",
    tickets: "https://redtickets.uy/evento/La-Ruta-de-Jose-Ignacio--Las-Musas/35130/", price: "Desde $ 1.360",
    geo: [-34.84613, -54.63275],
    photo: "la-ruta-de-jose-ignacio-5k-y-10k.webp"
  },
  {
    title: "Sebastián Wainraich: Íntimo",
    cat: "Teatro y humor", date: "2027-02-07", time: "21:00",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "El humorista argentino en un show de puro stand up sobre la vida cotidiana.",
    tickets: "https://redtickets.uy/evento/Sebastian-Wainraich-Intimo/34728/", price: "Desde $ 2.480",
    geo: [-34.92468, -54.94564],
    photo: "sebastian-wainraich-intimo.webp"
  },
  {
    title: "Alejandro Lerner",
    cat: "Música en vivo", date: "2027-02-07", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "El cantante y pianista argentino repasa sus canciones en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/ALEJANDRO-LERNER/35264/", price: "Desde $ 2.320",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Gilsons",
    cat: "Música en vivo", date: "2027-02-08", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "El trío brasileño de la familia de Gilberto Gil toca en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/GILSONS/35253/", price: "Desde $ 2.020",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Martes on Fire",
    cat: "Música en vivo", date: "2027-02-09", time: "21:30",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "Francisco Fattoruso dirige este encuentro de funk, soul, jazz, rock y candombe, con músicos invitados que se suman a improvisar.",
    tickets: "https://redtickets.uy/evento/MARTES-ON-FIRE-I-PUNTA-DEL-ESTE/35447/", price: "Desde $ 1.880",
    geo: [-34.96583, -54.9502],
    photo: "martes-on-fire.webp"
  },
  {
    title: "Dalia Gutmann: No me calmo nada",
    cat: "Teatro y humor", date: "2027-02-10", time: "21:00",
    place: "Cine Teatro Cantegril, Punta del Este",
    desc: "Unipersonal de comedia sobre llegar a los 50, los hijos adolescentes y la pareja de toda la vida. Dura unos 70 minutos.",
    tickets: "https://redtickets.uy/evento/Experiencia-Dalia-Gutmann-No-me-calmo-nada/35046/", price: "Desde $ 1.480",
    geo: [-34.92468, -54.94564],
    photo: "dalia-gutmann-no-me-calmo-nada.webp"
  },
  {
    title: "Chacho Ramos y Los Amos del Swing",
    cat: "Música en vivo", date: "2027-02-10", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Noche para bailar música tropical con Chacho Ramos en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/CHACHO-RAMOS-Y-LOS-AMOS-DEL-SWING/35254/", price: "Desde $ 1.520",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Música en el Faro: Camerata Bariloche",
    cat: "Música en vivo", date: "2027-02-11", time: "20:00",
    place: "Pavilion Vik, José Ignacio",
    desc: "La Camerata Bariloche en el ciclo Música en el Faro, que cumple 25 años. Entrada libre y gratuita.",
    gratis: true,
    link: "https://musicaenelfaro.com/", linkLabel: "Sitio oficial",
    geo: [-34.84207, -54.6404],
    photo: "musica-en-el-faro.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Eté y Los Problems + Niña Lobo",
    cat: "Música en vivo", date: "2027-02-11", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "Dos bandas del rock uruguayo comparten la noche en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/ETE-Y-LOS-PROBLEMS---NINA-LOBO/35256/", price: "Desde $ 1.520",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Abierto de golf Fasano Las Piedras",
    cat: "Deportes", date: "2027-02-11", time: "A confirmar",
    place: "Fasano Las Piedras, Maldonado",
    desc: "Torneo de golf en el campo de Las Piedras, entre arroyos, lagunas y rocas de granito.",
    endDate: "2027-02-13",
    link: "https://www.aug.org.uy/calendario-de-torneos", linkLabel: "Calendario oficial",
    photo: "abierto-de-la-barra-golf.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Punta Seven 2027",
    cat: "Deportes", date: "2027-02-12", time: "20:00",
    place: "International College, Avenida del Mar, Punta del Este",
    desc: "Cuarta edición del torneo internacional de hockey, del 12 al 14 de febrero.",
    endDate: "2027-02-14",
    link: "https://redtickets.uy/evento/PUNTA-SEVEN-2027/33294/", linkLabel: "Inscripciones",
    geo: [-34.92617, -54.93995],
    photo: "punta-seven-2027.webp"
  },
  {
    title: "El Kanka",
    cat: "Música en vivo", date: "2027-02-12", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "El cantautor malagueño toca en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/EL-KANKA/35267/", price: "Desde $ 2.620",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Lenine: Eita",
    cat: "Música en vivo", date: "2027-02-13", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "El brasileño Lenine presenta Eita en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/LENINE-presenta-EITA/35257/", price: "Desde $ 2.020",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Adriana Varela en Narakan",
    cat: "Música en vivo", date: "2027-02-16", time: "22:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "La cantante de tangos, a voz y piano con Marcelo Macri: Cadícamo, Gardel, Expósito, Manzi y más.",
    tickets: "https://redtickets.uy/evento/Adriana-Varela--l-Punta-del-Este-l-16-de-Febrero/35513/", price: "Desde $ 2.080",
    geo: [-34.96583, -54.9502],
    photo: "adriana-varela-en-narakan.webp"
  },
  {
    title: "Música en el Faro: Karin Lechner",
    cat: "Música en vivo", date: "2027-02-18", time: "20:00",
    place: "Fundación Cervieri Monsuárez, José Ignacio",
    desc: "La pianista argentina Karin Lechner cierra el ciclo Música en el Faro. Entrada libre y gratuita.",
    gratis: true,
    link: "https://musicaenelfaro.com/", linkLabel: "Sitio oficial",
    photo: "musica-en-el-faro.webp"   // foto genérica de Unsplash (licencia libre): cambiala por el póster oficial cuando lo tengas
  },
  {
    title: "Buitres",
    cat: "Música en vivo", date: "2027-02-18", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La banda uruguaya de rock toca en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/BUITRES/35259/", price: "Desde $ 1.520",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Él Mató a un Policía Motorizado + Boom Boom Kid",
    cat: "Música en vivo", date: "2027-02-19", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La banda platense de indie rock y Boom Boom Kid, juntos en el Festival Medio y Medio.",
    tickets: "https://redtickets.uy/evento/EL-MATO-A-UN-POLICIA-MOTORIZADO---Boom-Boom-Kid/35260/", price: "Desde $ 2.320",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Candlelight: Vivaldi y De Música Ligera",
    cat: "Música en vivo", date: "2027-02-20", time: "17:30",
    place: "Jean Clevers Parque Hotel, Punta del Este",
    desc: "Cuarteto de cuerdas a la luz de las velas. Las Cuatro Estaciones de Vivaldi a las 17:30 y 19:30, y De Música Ligera a las 21:30.",
    tickets: "https://feverup.com/es/punta-del-este-uruguay/candlelight", price: "Desde $ 1.645",
    photo: "candlelight-punta-del-este.webp"
  },
  {
    title: "El Kuelgue",
    cat: "Música en vivo", date: "2027-02-20", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La banda argentina que mezcla música y humor toca dos noches en el Festival Medio y Medio.",
    endDate: "2027-02-21",
    tickets: "https://redtickets.uy/evento/EL-KUELGUE/35261/", price: "Desde $ 2.020",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Candlelight: Coldplay, Ed Sheeran y Adele",
    cat: "Música en vivo", date: "2027-02-21", time: "16:30",
    place: "Jean Clevers Parque Hotel, Punta del Este",
    desc: "Cuarteto de cuerdas a la luz de las velas. Ed Sheeran y Coldplay a las 16:30 y 18:30, y tributo a Adele a las 20:30.",
    tickets: "https://feverup.com/es/punta-del-este-uruguay/candlelight", price: "Desde $ 1.645",
    photo: "candlelight-punta-del-este.webp"
  },
  {
    title: "Nito Mestre en Narakan",
    cat: "Música en vivo", date: "2027-02-26", time: "22:00",
    place: "Pueblo Narakan, Juan Díaz de Solís 678, Punta del Este",
    desc: "El cantante de Sui Generis se presenta en Pueblo Narakan.",
    tickets: "https://redtickets.uy/evento/Nito-Mestre-I-Punta-del-Este-I-26-de-Febrero/35515/", price: "Desde $ 2.580",
    geo: [-34.96583, -54.9502],
    photo: "nito-mestre-en-narakan.webp"
  },
  {
    title: "La Delio Valdez",
    cat: "Música en vivo", date: "2027-02-27", time: "21:30",
    place: "Medio y Medio, Avenida del Parador Viejo, Punta Ballena",
    desc: "La orquesta argentina de cumbia cierra la temporada de Medio y Medio.",
    tickets: "https://redtickets.uy/evento/LA-DELIO-VALDEZ/35266/", price: "Desde $ 2.020",
    geo: [-34.88816, -55.04185],
    photo: "medio-y-medio.webp"
  },
  {
    title: "Prandissimo Gravel Race 2027",
    cat: "Deportes", date: "2027-02-28", time: "07:30",
    place: "Prandissimo Café Ciclista, Avenida del Cerro Eguzquiza, La Barra",
    desc: "Carrera de gravel de 60 o 120 km entre viñedos, chacras y rutas costeras. El precio es el de la inscripción.",
    tickets: "https://redtickets.uy/evento/PRANDISSIMO-GRAVEL-RACE-2027/33593/", price: "Desde USD 110",
    geo: [-34.91635, -54.86768],
    photo: "prandissimo-gravel-race-2027.webp"
  },
  {
    title: "Candlelight: Serrat y Taylor Swift",
    cat: "Música en vivo", date: "2027-03-06", time: "17:30",
    place: "Jean Clevers Parque Hotel, Punta del Este",
    desc: "Cuarteto de cuerdas a la luz de las velas. Tributo a Joan Manuel Serrat a las 17:30 y 19:30, y tributo a Taylor Swift a las 21:30.",
    tickets: "https://feverup.com/es/punta-del-este-uruguay/candlelight", price: "Desde $ 1.645",
    photo: "candlelight-punta-del-este.webp"
  },
  {
    title: "Punta Anime 2027",
    cat: "Festivales", date: "2027-03-13", time: "12:00",
    place: "Teatro de la Casa de la Cultura, Rafael Pérez del Puerto 745, Maldonado",
    desc: "Cultura japonesa, concursos, torneos, actores de doblaje y más de 30 expositores.",
    endDate: "2027-03-14",
    tickets: "https://redtickets.uy/evento/PUNTA-ANIME--2027-Vol-1/35691/", price: "Desde $ 250",
    geo: [-34.91019, -54.95662],
    photo: "punta-anime-2027.webp"
  },
  {
    title: "Expoconvention 2027",
    cat: "Festivales", date: "2027-04-17", time: "14:00",
    place: "Centro de Convenciones de Punta del Este",
    desc: "Novena edición del encuentro de cultura pop en el Centro de Convenciones.",
    endDate: "2027-04-19",
    tickets: "https://redtickets.uy/evento/EXPOCONVENTION--Punta-del-Este-2027/32743/", price: "Desde $ 429",
    geo: [-34.91949, -54.92151],
    photo: "expoconvention-2027.webp"
  }
];
