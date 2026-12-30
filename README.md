# Eventos PDE

Agenda de eventos de Punta del Este. Sitio estático (HTML, CSS y JS puros): se sube tal cual a GitHub Pages, Netlify o cualquier hosting.

> Lo que está apagado, de prueba o esperando algo tuyo: [PENDIENTES.md](PENDIENTES.md).

## Cómo gana plata la web (sin trabajo para vos)

Desde noviembre de 2026 la web trabaja sola. **Lo único que hay que hacer es conseguir códigos de RRPP con las productoras** (ver "Códigos de RRPP"). No llega ningún pedido para resolver:

- **Entradas:** el botón "Comprar" lleva a la ticketera oficial; con `rrpp: true` en el evento sale con tu código y cobrás comisión por cada entrada.
- **Armar plan:** es una guía. Las entradas van con tu código, Uber a cada fiesta, cómo llegar desde el aeropuerto con links (ómnibus, barco, Uber) y alojamiento en Booking. No se cotiza nada ni se cobra nada (`CONFIG.gestion: false` en `js/config.js`).
- **Sumá tu evento** (`publicar.html`): gratis para la productora. El formulario arma un mensaje que te llega por WhatsApp o mail con el link de venta y si acepta darte RRPP; vos cargás el evento siguiendo "Agregar eventos".
- **Herramientas:**
  - `node tools/buscar-eventos.js` busca eventos nuevos.
  - `node tools/revisar-eventos.js --links` revisa que todo esté en orden.
  - `node tools/precios.js` muestra qué precio cambió en Venti, CobraTicket, Entraste y RedTickets (`--write` lo cambia en `data.js`). El robot de GitHub lo corre solo todos los días.
  - `node tools/servir.js` levanta la web en tu compu, en http://localhost:8765.

Las cotizaciones de traslados, los alojamientos con aliados y el cobro por día de publicación quedaron apagados. El código sigue ahí: con `CONFIG.gestion: true` vuelve el plan con cotizaciones, y lo de abajo sobre traslados, aliados, Mercado Pago y planes queda como referencia.

## Estructura

```
index.html          home: slider de portada, filtros, lista y calendario (botón de calendario antes de "Todos")
publicar.html       planes, cómo funciona, formulario, pago y preguntas frecuentes
plan.html           Armar plan: el planificador de viaje (entradas, traslados y alojamiento)
nosotros.html       Quiénes somos (qué hacemos, cómo trabajamos y contacto; los textos se editan en el HTML)
404.html            página para links rotos (GitHub Pages la muestra sola)
css/
  styles.css        base compartida (colores, botones, pie de página)
  eventos.css       hero, filtros y grilla de tarjetas
  calendario.css    calendario
  portada.css       slider de portada
  plan.css          Armar plan y la píldora "Tu plan · Continuar"
  nosotros.css      Quiénes somos
  publicar.css      planes y pago
js/
  config.js         contacto, pagos, categorías, afiliados y planes  (se edita una vez)
  data.js           los eventos                                      (se edita seguido)
  utils.js          utilidades compartidas
  analytics.js      Google Analytics y conteo de clics
  i18n.js           idiomas: español, inglés y portugués (diccionario D y reglas para fechas y números); va después de utils.js en todas las páginas
  site.js           barra de arriba (cápsula con Agenda, Calendario, Mapa, Publicar evento, Quiénes somos y el botón "Armar mi plan"; en el celular, botón + menú ☰; los links van a /#agenda, /#calendario y /#mapa), pie de página (marca, columnas Agenda / Trabajá con nosotros / Contacto; los links se cambian acá) y animación de todas las preguntas frecuentes (.faq y .pl-faq)
  cards.js          piezas de una publicación y tarjeta
  tarifas.js        zonas de Punta y cálculo del precio de los traslados (los precios están en config.js, TARIFAS)
  traslado.js       "Traslado con chofer" de la página de cada evento (precio al instante y pago con tarjeta)
  plan.js           la lista de eventos del plan y la píldora "Tu plan · Continuar"
  planner.js        Armar plan (plan.html)
  pagar.js          página de pago (pagar.html): solo tarjeta, con Mercado Pago
  portada.js        slider de portada
  calendar.js       calendario con pósters: cada día muestra el póster del evento (como el mapa), con el número del día y la cantidad
  app.js            filtros, lista e inicio
  publicar.js       página de publicar
```

## Idiomas (español, inglés y portugués)

- La barra tiene **ES · EN · PT** (en el celular, adentro del menú ☰). La primera vez se elige solo según el idioma del teléfono (portugués → PT, inglés → EN, el resto → español) y después queda el que la persona eligió. Un link con `?lang=pt` (o `en`, `es`) abre la web en ese idioma, para compartir con brasileños.
- Se traduce todo lo de la interfaz: barra, botones, filtros, fechas, Armar plan, la página de cada evento, Pagar, Publicar, Quiénes somos y los mensajes. **Lo que escribe cada organizador queda en español** (nombre del evento, descripción y lugar).
- Booking se abre en el idioma elegido. Los mails al cliente y lo que nos llega por WhatsApp o mail siguen en español (en el pedido de Armar plan figura el idioma de la persona).
- Para traducir un texto nuevo: agregalo en `js/i18n.js`, en `D`, con sus dos traducciones (`"Texto": ["English", "Português"]`). Sin traducción se ve en español, nunca vacío. Los textos con números o fechas van en `RULES`.

## Páginas para Google (/agenda/…)

Para aparecer cuando alguien busca "eventos en Punta del Este", "fiestas en Punta del Este", "Año Nuevo en Punta del Este" o "qué hacer este fin de semana", el build (`tools/build-eventos.js`, el mismo de las páginas de eventos) arma páginas fijas en `agenda/`:
- `/agenda/`: todos los eventos, por mes ("Eventos en Punta del Este 2026–2027: agenda completa").
- Una por categoría con eventos (`/agenda/fiestas-en-punta-del-este/`…), Año Nuevo, cada mes con eventos y "este fin de semana" (se actualiza sola: GitHub rearma todo cada día).
- Van en el sitemap, con datos para Google (lista de eventos y migas de pan), y se enlazan entre sí, desde el pie ("Agenda por mes y categoría") y desde cada evento ("Más fiestas en Punta del Este →").
- Los textos de arriba de cada una están en `CAT_GUIDE` y `guideList` (tools/paginas.js). No hay que tocar nada para que se mantengan: salen de data.js.

## Mail

- **Contacto oficial: `contacto@eventospde.com`** (web, mails a clientes, media kit). No es una casilla aparte: Namecheap lo reenvía al Gmail `eventospde.uy@gmail.com`, que sigue administrando todo (planilla, script, Mercado Pago, Analytics, GitHub).
- Desde Gmail se responde como contacto@ (Configuración > Cuentas e importación > Enviar como). El script manda los mails a clientes desde contacto@ si ese alias está configurado (`probarMail` lo comprueba); los avisos internos llegan al Gmail.

## Antes de publicar (una sola vez, en `js/config.js`)

1. `whatsapp`: tu número con código de país, sin `+` (hoy es de ejemplo).
2. `ga`: el ID de Google Analytics 4 (`G-XXXXXXXXXX`).
3. `paypal`: tu usuario de paypal.me.
4. `bank`: titular, banco, tipo y número de cuenta. Si la cuenta es en pesos: `moneda: "UYU"` y la cotización en `uyuRate`.
5. `AFFILIATES`: la ticketera de ejemplo (`tuticketera.com`) es falsa; reemplazala por una real cuando tengas el acuerdo.

## Tareas de todos los días (en `js/data.js`)

- **Agregar un evento:** copiá uno existente y cambiá los campos. La lista de campos está al principio del archivo. Seguí el paso a paso de "Agregar eventos" (abajo) sin saltear nada.
- **Poner un evento en la portada (slider):** agregale `portada: true` al evento. Se ven hasta 6, los más cercanos primero. Los eventos sin `portada` solo aparecen en la agenda, ordenada por fecha.
- **Publicaciones pagas (por día):** al cargar el evento poné `from` (primer día pagado) y `until` (último día pagado; con 7 días contratados desde el 1/12, `until` es el 7/12). Pasado `until` deja de verse solo, aunque el evento sea después.
- **Un evento vence solo** después de su fecha (`date`, o `endDate` si dura varios días). No hace falta borrarlo.
- **Links:** cada publicación muestra un solo embed.
  - `tickets`: link de entradas. Si el dominio está en `AFFILIATES`, se le agrega tu código y se marca como "enlace de referido".
  - `affiliate: true`: para un link de afiliado que ya viene armado.
  - `link` + `linkLabel`: link libre (web, programa, reservas) cuando no hay entradas.
  - `contact`: botón de WhatsApp, Instagram o `mailto:`.

## Agregar eventos: paso a paso (no saltear nada)

Un evento no está "cargado" hasta que se cumplen todos los pasos. Es la misma lista que `CLAUDE.md`, con lo aprendido en cada carga.

1. **Buscar.** Corré `node tools/buscar-eventos.js`. Recorre Venti, Entraste, CobraTicket y RedTickets y marca con **NUEVO** lo que todavía no está en `data.js` (salta los que ya pasaron). En CobraTicket ya te trae el precio en venta, la edad, las coordenadas y el link del póster, y reconoce un evento ya cargado aunque le hayan cambiado el nombre al link (se fija en el número del final). De **RedTickets** recorre todas las secciones (el número manda: 2 Música, 3 Teatro, 4 Fiestas, 6 Especiales, 7 Turismo, 8 Deportes; páginas desde la 0) y la cartelera de Medio y Medio, y elige la zona por las coordenadas; los que dicen "SIN GEO" hay que mirarlos. Tarda menos de un minuto. Después mirá a mano:
   - **Passline**, en el navegador, porque bloquea a los programas;
   - la guía de verano de **Estilo Punta** (muestras, autos clásicos, golf, polo, cine) y **Fever** (Candlelight);
   - las agendas de **Urubus**, **Modo Punta**, **Cadena del Mar**, el **Centro de Convenciones** y **Conciertos del Este**. La página de verano de Modo Punta ("Events in Punta del Este, Summer") trae el link de venta de cada fiesta: así aparecieron las de **Mi Entrada** (Punta Verano), que el buscador no recorre.
   Un "NUEVO" puede ser el mismo evento vendido en otra ticketera: fijate por el título antes de cargarlo dos veces.
2. **Confirmar en la página de venta:**
   - **Fecha y hora:** en 24 h. Las ticketeras dan la hora en UTC: restale 3. Las 02:59 UTC son las 23:59 de Uruguay.
   - **Lugar:** si la página no lo dice, mirá el póster. Muchas veces está ahí, como el "Festival 08.01" en Open Park.
   - **Zona:** solo Punta del Este y alrededores (La Barra, Manantiales, José Ignacio, Maldonado, Punta Ballena y Solanas). Montevideo, Canelones y "Sauce" no van.
   - **Precio:** el **lote más barato que está a la venta**, no el agotado. Los canjes Santander o Itaú a USD 0 no cuentan. Dónde se ve en cada ticketera:
     - **Entraste:** los lotes aparecen recién al abrir la página; vale el primero sin "AGOTADO".
     - **CobraTicket y Mi Entrada:** hay que tocar "Comprar" o "Comprar ahora".
     - **RedTickets:** el precio final con cargo de servicio, sin mesas, packs ni estacionamiento (lo calcula `tools/redtickets.js`).
     - **Venti:** dice "Precio desde". Ojo: si una fecha se vende desde Venti Argentina, el precio viene en pesos argentinos y no sirve.
     - **Lugar en el póster:** el lugar del póster manda sobre el de la ticketera. Por ejemplo, La Juanita figura en Venti como "La Juanita", pero el póster dice Medellín Polo Club.
3. **Cargar en `js/data.js`.** Va al final, debajo de un comentario con la fecha y las fuentes. Los campos obligatorios son `title`, `cat`, `date`, `time`, `place` y `desc`; además van `tickets`, `price` y `photo`. Si dura varios días, `endDate`. Los links van sin `utm_`, `fbclid` ni códigos de otros vendedores.
4. **Mapa.** El pin sale si `place` contiene un nombre de `VENUES` (`js/config.js`). Si el lugar es nuevo, agregalo a `VENUES` con coordenadas reales. Sirven, en este orden:
   - las que da la ticketera (Venti y CobraTicket las traen);
   - OpenStreetMap;
   - el código Plus de Google.
   **Sin lugar anunciado:** `place: "Punta del Este (lugar a confirmar)"` y `traslado: false`, y anotalo en PENDIENTES.
5. **Cómo ir y volver (Uber).** Sale solo en Fiestas y Música en vivo con `tickets` y pin. El build avisa si a alguno le falta el lugar.
6. **Foto.** Usá el póster oficial (el `og:image` de la ticketera). Pasalo a webp, de 900 a 1200 px de ancho y menos de ~300 KB, en `img/eventos/artista-lugar.webp`. Si no hay póster, una foto de Unsplash con el comentario de foto genérica, y anotala en PENDIENTES.
7. **Traducción.** El texto del evento queda en español; fechas, categorías y botones se traducen solos. Si agregaste un texto nuevo de la interfaz, va a `D` en `js/i18n.js`.
8. **Build y versión:**
   - subí `?v=` en **todos** los `.html` si cambió algún JS o CSS (`data.js` y `config.js` también cuentan);
   - corré `node tools/build-eventos.js` y revisá la cantidad de páginas, la de Uber y los avisos.
9. **Probar a 375 px** (`node tools/servir.js` y abrí http://localhost:8765). Antes corré `node tools/revisar-eventos.js --links`, que revisa datos, fotos, pines, precios y links:
   - la tarjeta y la página del evento;
   - el botón de compra con su precio;
   - el pin (`geoOf(evento)` en la consola) y Uber;
   - que no haya fotos rotas, nada que se salga de costado ni errores nuevos en la consola.
10. **Documentar:**
    - **PENDIENTES.md:** fotos genéricas, eventos sin pin, sin precio o sin lugar, y lo que no se cargó y por qué.
    - **Planilla de RRPP:** la productora de cada fiesta nueva va en `_rrpp/contactos-rrpp.xlsx`. Esa carpeta no se sube a git.
    - **README.md:** se actualiza si cambia cómo funciona algo.
11. **Subir y controlar:** `git pull --rebase`, commit y push. Después confirmá en eventospde.com que la página nueva da 200 y que se sirve el `?v=` nuevo.
12. **Precios de lo ya cargado:** se ponen al día solos. Todos los días el robot de GitHub corre `tools/precios.js --write`, que lee el lote más barato en venta de Venti (en USD o pesos uruguayos, nunca argentinos), CobraTicket y Entraste (sin canjes a 0 ni lotes de socios) y RedTickets (sin entradas con código, mesas ni estacionamiento), y lo cambia en `data.js`. Un precio que no empieza con "Desde" (como "Mesa para 2: $ 5.280") se toma como puesto a mano y no lo toca. Si un evento se agota, deja el precio que tenía: cambialo a mano por `"Agotado"`. Los de Passline, GETIN, Ingresse, Mi Entrada y Fever siguen a mano.

## Qué hace la web sola

- **Filtros rápidos:** debajo de las categorías aparecen **Hoy**, **Este finde** (de viernes a domingo) y **Gratis** (`gratis: true` en el evento, o un precio que diga "gratis" o "libre"). Un filtro sin eventos no se muestra, y se combinan con la categoría y la búsqueda.
- **Compartir con póster:** en la página de cada evento, "Compartir" abre en el celular el menú del teléfono con el póster, el nombre y el link, así se puede mandar por WhatsApp o subir a una historia de Instagram. En la PC queda el link de WhatsApp.

- **Entradas:** un evento con `tickets` muestra "Entradas" en la tarjeta y un botón fijo abajo del detalle. El botón de la portada siempre dice "Ver evento" (lleva a la página del evento, donde están las entradas).
- **Agendar:** cada detalle tiene un botón que agrega el evento a Google Calendar (con hora: 3 horas; "A confirmar": día completo).
- **Para organizadores:** en la grilla aparece una tarjeta que lleva a publicar.html, con el precio más bajo de `PLANS`.
- **Google:** cada evento vigente se describe como schema.org/Event para que Google pueda mostrarlo en sus resultados de eventos.
- **Búsqueda:** sin tildes y también por fecha ("diciembre", "sábado").
- **Volver a la agenda:** desde la página de un evento (con "atrás", "‹ Todos los eventos" o el logo) se vuelve a la misma altura, vista y filtros. También en iPhone y en el navegador de Instagram, que guardan la página entera y la mostraban arriba de todo (`pageshow` en `js/app.js`).
- **Un solo botón de entradas en el celular:** con link de entradas, el botón va fijo abajo y no se repite en la página.

## Página propia de cada evento (SEO)

- Cada evento vigente tiene su página: `eventospde.com/evento/<nombre-fecha>/` (HTML completo, con póster, datos para Google y botones). Al compartirla en WhatsApp o Instagram se ve el póster.
- **No se hacen a mano.** Las arma GitHub solo (`.github/workflows/eventos.yml` → `tools/build-eventos.js` → `tools/paginas.js`) cada vez que cambia `js/data.js`, y todos los días a las 6:15 para borrar las de eventos vencidos. En la corrida diaria, antes, pone al día los precios (`tools/precios.js`) y sube también `js/data.js`. También rehace `sitemap.xml` (no editarlo a mano).
- **Para verlas en tu compu antes de subir** (por ejemplo con Live Server): un evento nuevo no tiene página hasta que GitHub la arma, así que su link da "Cannot GET". Para armarlas a mano hace falta Node: `node tools/build-eventos.js` (rehace todas las páginas y el sitemap, igual que GitHub). Si no tenés Node, subí el cambio y esperá uno o dos minutos.
- **Fotos de eventos vencidos:** el mismo robot borra de `img/eventos/` la foto de cada evento que terminó hace más de 3 días (solo si ningún evento vigente la usa; una foto que todavía no está en `data.js` no se toca). El evento puede quedar en `data.js`: la web ya no lo muestra.
- Como el robot sube esos cambios a `main`, antes de subir algo desde tu compu hacé **`git pull`** (o "Fetch/Pull" en GitHub Desktop).

## Armar plan (planificador de viaje): el único lugar para pedir entradas, traslados y alojamiento

**Hoy (`CONFIG.gestion: false`):** tiene tres pasos.
1. **Eventos:** cada uno con su botón Comprar y Uber.
2. **Cómo llegás:** según cómo llegue, links a Uber desde Laguna del Sauce, a COT y COPSA desde Carrasco, o a Buquebus y Colonia Express si viene en barco.
3. **Dónde te quedás:** solo Booking.

No hay paso "Tus datos" ni cotización: el botón lleva a Booking o al paso que falta. Lo que sigue describe el plan con `gestion: true`.


Pensado sobre todo para quien viene de afuera y quiere resolver todo en un solo lugar. No hay formularios aparte: `servicios.html` quedó solo para los links viejos (lleva a `plan.html` y, con `?e=<id>`, suma ese evento).

- Se llama **"Armar plan"** en todo el sitio. Se llega desde un solo lugar por pantalla, para no repetirlo:
  - Inicio: la tarjeta clara debajo de la portada ("¿Necesitás traslado o alojamiento?" → **Armar plan**). En PC también está en la cabecera.
  - Página de cada evento: el bloque **"Traslado con chofer"** (ver abajo) y, adentro, el link "¿Venís de afuera? Armá tu plan…" (`plan.html?add=<id>`, suma ese evento). Las tarjetas de la agenda no lo repiten.
  - El pie de página de todas las páginas.
- La lista queda guardada en el navegador de la persona. Si ya tiene eventos en su plan, abajo aparece la píldora **"Tu plan · Continuar"** (nunca tapa el pie: la página deja lugar debajo).
- `plan.html` tiene cuatro pasos y un resumen fijo al costado (en el celular, una barra abajo):
  1. **Elegí tus eventos:** la agenda adentro del plan, en su propio panel (buscador, categorías y mini tarjetas que se deslizan) para sumar o sacar eventos. Por cada evento elegido: el botón **"Comprar"** de las entradas (va a la ticketera con nuestro código de afiliado; las entradas ya no se cotizan) y, **solo en fiestas y música en vivo con entradas**, "Cómo ir y volver" con Uber ("Para ir" y "Para volver"). Con `CHOFER.propio: true`, en lugar de Uber sale el chofer (**ida y vuelta, solo ida, solo vuelta o no**) con la hora a la que la buscamos. Eventos gratis o sin datos de entradas no muestran opciones.
  2. **Llegada y regreso:** avión a Montevideo o a Punta, barco a Montevideo o Colonia, ómnibus o por su cuenta; día, hora y vuelo, y el traslado con chofer (**ida y vuelta, solo llegada, solo regreso o no**).
  3. **Dónde te quedás:** viene **apagado** ("Necesito alojamiento"). Prendido: un **mini calendario** con la llegada y la salida llenas y las noches del medio pintadas (los días de sus eventos, con el número en celeste) y las **noches** con − y +. **La estadía siempre cubre los eventos:** por defecto va del día antes del primer evento al día después del último (nunca antes de hoy); con eventos, un toque cambia la llegada (hasta el día del primer evento) o la salida (desde el día después del último), y los días del medio no se pueden sacar. Las fechas elegidas valen para esos eventos: si suma o saca uno, o prende el alojamiento, vuelven a las de por defecto, un mapa con las zonas y sus eventos, los minutos de cada zona a sus eventos (recomienda la más cercana) y tipo; el botón **"Ver alojamientos en Booking"** abre Booking con esas fechas, la zona, las personas y el tipo ya puestos (ver "Alojamiento en Booking"). Si hay **alojamientos con convenio** en `STAYS` (`js/config.js`), aparecen para elegir con pin en el mapa, y esos sí se cotizan. La llegada del paso 2 usa las mismas fechas por defecto.
  4. **Tus datos:** nombre, mail, WhatsApp, país e idioma. **Solo aparece si hay algo que resolvemos nosotros** (traslado del aeropuerto, "Que me lo busquen ustedes" o chofer).
- Se puede pedir **sin eventos** (solo traslado o solo alojamiento).
- **Solo traslados = pago al instante:** si no pide alojamiento ni que le consigamos entradas ("Las compro yo", el valor por defecto) y eligió su zona, el resumen muestra el **total** y el botón "Pagar US$ X con tarjeta" (reserva `TRS-XXXXX`, igual que en la página del evento). Un evento sin ubicación o una llegada sin precio vuelven a "Pedir cotización".
- **Sin nada que resolvamos nosotros** (entradas en la ticketera, alojamiento en Booking, Uber) no hay paso 4 y el botón lleva a lo que falta: **"Ver alojamientos en Booking"** (abre Booking con fechas, zona y personas) o, sin alojamiento, **"Buscar alojamiento"** (lo prende y baja al paso 3).
- **Con algo que resolvemos** el botón dice qué pide: "Pedir precio del traslado", "… y del alojamiento".
- Si no, manda **una sola cotización**: entra a la pestaña "Servicios" (referencia `PLN-XXXXX`). En "Algo más" va el itinerario, una línea "•" por tramo (llegada, cada evento con entradas y chofer, regreso), más país e idioma. El mail de cotización y `pagar.html` muestran esas líneas completas, así que no hay que borrarlas de la planilla.
- Un link `plan.html?e=...` abre un plan compartido (con el botón "Guardarlo en mi plan").
- Abajo de todo, `plan.html` tiene **preguntas frecuentes** (costo, pago, solo traslado o alojamiento, entradas, cambios de fecha, aeropuerto), escritas en el HTML con sus datos para Google (FAQPage). Si cambia cómo trabajan, actualizá el texto y el bloque `ld+json` del encabezado.

## Alojamiento: Booking (afiliado) o aliados (inmobiliarias y hoteles)

En el paso 3 de Armar plan, con fechas, zona y tipo elegidos, la persona elige **cómo reservar**:

- **"Lo reservo yo en Booking"** (el valor por defecto): el botón abre Booking con fechas, zona, personas y tipo ya puestos. Elige, reserva y paga ahí; no pasa por la planilla. Si el plan tiene traslados, se pagan al instante igual (en el pedido queda "Alojamiento: lo reserva en Booking"; sin hotel todavía, la dirección dice "Hotel a confirmar").
- **"Que me lo busquen ustedes"**: pedido a inmobiliarias y hoteles aliados, con presupuesto por noche. Se cotiza como siempre (pestaña Servicios, `PLN-`). **El script le reenvía el pedido solo a los aliados** de la propiedad `AVISO_ALOJAMIENTO` (mails separados por coma, en copia oculta), **sin los datos del cliente**: responden a contacto@ con opciones y precio, vos armás la cotización con tu margen o la comisión acordada, y la reserva pasa por Eventos PDE.
- **Catálogo con convenio** (`STAYS` en `js/config.js`): propiedades de aliados con foto, pin en el mapa, precio desde y `partner` (de qué inmobiliaria u hotel es). Se cotizan. Solo con datos reales y permiso del aliado.

**Script de Travelpayouts:** el código que da la cuenta (Herramientas > Drive) está en el `<head>` de `index.html` y `plan.html`. Sirve para verificar el sitio y convierte solo los links a Booking en links de afiliado. En la compu (localhost) da "config is not valid": es normal, solo valida en eventospde.com.

**Estado (28/10):** Travelpayouts **rechazó** el programa de Booking. El botón sigue funcionando, pero sin comisión. Las alternativas están en PENDIENTES.md (Agoda Partners directo, o Trip.com y Expedia en la misma cuenta de Travelpayouts); cuando aprueben una, el botón de Armar plan se pasa a ese sitio.

**Comisión de Booking desde Uruguay:** el programa propio de Booking (por CJ) es para Europa y algunos países; desde acá se usa **Travelpayouts** ([travelpayouts.com](https://www.travelpayouts.com/)), que acepta cualquier país, tiene a Booking.com entre sus programas y paga por PayPal o transferencia. Creá la cuenta, agregá eventospde.com, sumate al programa de Booking.com y, en "Links", generá un link a booking.com. Copiá todo lo que va **antes** de la dirección de Booking (termina en `u=`) y pegalo en `BOOKING.link` (`js/config.js`); la web le agrega la búsqueda. Sirve igual para CJ (`url=`) o Awin (`ued=`). **Vacío, los links funcionan pero sin comisión.** Cada link lleva `label=eventospde-plan`. Debajo del botón se avisa que es un enlace de referido.

**Hoteles e inmobiliarias que quieran sumarse:** la sección "Para hoteles e inmobiliarias" de `nosotros.html` (link en el pie, "Hoteles e inmobiliarias") explica cómo trabajamos y tiene el botón "Quiero sumarme" (mail a contacto@).

## Códigos de RRPP (comisión por cada entrada vendida)

Un **RRPP** vende entradas de una fiesta con un **código propio**: cada entrada que se compra desde su link queda a su nombre y la productora le paga un monto por entrada (lo acuerdan entre ellos: un porcentaje o un fijo, y cuándo se paga). Eventos PDE es un RRPP más, pero con una web llena de gente buscando fiestas.

**Cómo se arma (Entraste, que vende 17 de las fiestas cargadas):**
1. Entrá a app.entraste.com con la cuenta de Eventos PDE y abrí **Mi cuenta > "Soy RRPP"**: ahí está tu perfil y tu código.
2. Pedile a cada productora que te **dé de alta como RRPP en su evento** (el código tiene que estar aprobado en ese evento; si no, la venta sale sin tu nombre, pero la compra anda igual).
3. Poné tu código una vez en `RRPP` (`js/config.js`) y `rrpp: true` en cada evento aprobado (`js/data.js`). El botón "Comprar entradas" sale con `?rrpp=TU_CODIGO` y marcado como enlace de referido. Si una productora te da un código distinto: `rrpp: "ESE-CODIGO"`.
4. Las ventas se ven en el panel de RRPP de Entraste. En la web, cada clic queda en Analytics como `referido`, para cruzarlo con lo que te paguen.

**Otras ticketeras (Venti, RedTickets, Passline, CobraTicket, culpa.events):** pedile a la productora **su link de RRPP para vos** (lo arman desde su panel) y pegalo entero en `tickets` con `affiliate: true`. No hay que sacarle el código: los parámetros que se borran son los de rastreo o de otros vendedores, no los tuyos.

## Chofer propio o Uber (interruptor `CHOFER.propio` en `js/config.js`)

**Hoy está apagado** (`CHOFER = { propio: false }`), porque todavía no hay choferes propios. Mientras tanto:
- En la página de cada fiesta o show con entradas sale **"Cómo ir y volver"** con dos botones de **Uber**: "Para ir" (destino: el evento) y "Para volver" (origen: el evento; el destino lo pone la persona en Uber). Se abre la app de Uber o su web, con el lugar ya cargado. Sin comisión.
- En Armar plan no se ofrece chofer a los eventos, y el traslado del aeropuerto o del puerto **se cotiza** (no se paga al instante): lo coordinás con un remise o chofer por pedido.
- Al final del paso 2, solo si pidió algún traslado, una pregunta: **"Para el chofer: ¿dónde te alojás?"** (zona, que se completa sola con la del alojamiento, y dirección opcional; si falta, se pide por WhatsApp).

**Cuando tengan choferes:** poné `propio: true`, subí el cambio y vuelve todo lo de abajo (reserva con precio al instante y pago con tarjeta, en la página del evento y en Armar plan). Revisá también la pregunta frecuente "¿Cómo voy y vuelvo de los eventos?" y la de "¿Cómo pago?" en `plan.html` (texto y bloque `ld+json`).

## Traslados con chofer: reservar y pagar al instante

Para turistas y también para la gente de acá (la vuelta de la fiesta sin manejar ni buscar taxi).

- **En qué eventos:** solo los que tienen **entradas a la venta** (`tickets`) y son **Fiestas o Música en vivo** (`RIDE_CATS` en `js/config.js`): ahí la gente sale tarde y conviene no manejar. Un evento puntual se fuerza con `traslado: true` o se apaga con `traslado: false` en `data.js`. Es una sola regla (`rideOK`, `js/cards.js`) para la página del evento y Armar plan. En los demás eventos la página muestra solo una línea discreta: "¿Venís de afuera? Armá tu plan…".
- **Dónde y cómo:** en la página del evento, debajo de los botones, el bloque **"Traslado con chofer"**, pensado para que cualquiera lo use: pasos numerados con preguntas simples. **1. ¿Qué viaje necesitás?** (ida y vuelta, solo ida o solo vuelta, cada una con su explicación) · **2. ¿Dónde te buscamos?** (zona y dirección; en solo vuelta, ¿a dónde te llevamos?) · **3. ¿Cuántos son y a qué hora?** (personas, día si dura varios y hora en formato 24 h) · resumen tipo ticket con cada tramo y el total · **4. Tus datos** y pagar. La vuelta no tiene hora: avisa por WhatsApp cuando quiere irse.
- **Letra grande y campos de 16 px o más** en todo el sitio, para que el iPhone no agrande la pantalla al tocar un campo.
- **Precio:** sale solo con `TARIFAS` (`js/config.js`): un precio por tramo según los km desde su zona hasta el evento, por auto de hasta 4 personas; de 5 a 8, camioneta (× `grupo`). Las llegadas (aeropuertos, puertos, terminal) tienen precio fijo por tramo. **Hoy son precios de ejemplo: ajustalos a lo que te cobre tu chofer o empresa más tu margen.**
- **Pago:** "Reservar" pide nombre, mail y WhatsApp → "Pagar US$ X con tarjeta" → el script vuelve a calcular el precio (no confía en el de la web), guarda la fila en "Servicios" con el precio y Estado **"Por pagar"** (referencia `TRS-XXXXX`) y abre Mercado Pago. Al aprobarse: Estado **"Pagado"**, mail al cliente con el itinerario, mail a vos y **mail automático a la empresa de traslados** con el viaje ya pagado (pasajero, WhatsApp, dónde buscarlo, horario).
- **Empresa de traslados (cuando haya convenio):** en Apps Script, Configuración del proyecto → Propiedades del script → `AVISO_TRASLADOS` con su mail (o varios separados por coma). Vacío = el aviso te llega solo a vos.
- **Si al reservar dice "No encontramos el pedido" o "No pudimos abrir el pago":** el script publicado es una versión vieja, sin traslados. En Apps Script: pegá el `Code.gs` de GitHub, guardá y **Implementar → Gestionar implementaciones → lápiz → Versión: Nueva versión → Implementar** (pegar y guardar no alcanza). La web ya no manda a pagar si el script no devuelve una reserva `TRS-`.
- **Copias que tienen que coincidir:** `TARIFAS` en `js/config.js` y en `apps-script/Code.gs`, y las zonas de `js/tarifas.js` y `ZONAS` del script. La web muestra el precio, pero cobra el script.
- **Siempre con precio, nunca "a cotizar":** antes de elegir zona muestra "Desde US$ X"; con la zona, el total y el desglose (ida + vuelta, por auto, no por persona). Para calcularlo usa el lugar del evento (`VENUES` o `geo`) o, si el lugar solo nombra una zona ("La Barra"), el centro de esa zona. Si un evento que debería tenerlo no tiene lugar, no sale el bloque y `tools/build-eventos.js` lo avisa ("Sin traslado por falta de ubicación…" en el registro de GitHub Actions).

## Mapa

- **Calendario:** cada día con eventos muestra el póster (marco blanco y franja del color de la categoría, igual que los pines del mapa), el número del día y, si hay varios, otro póster detrás y la cantidad. Primero van los eventos que empiezan ese día; los días en que un evento largo solo continúa (festival de una semana) se ven atenuados.
- El botón del pin, al lado del calendario, muestra los eventos en un mapa (los de hoy laten). El pin sale solo si el lugar está en `VENUES` (`js/config.js`); si no, se le pone `geo: [lat, lng]` al evento. Los eventos sin ubicación siguen en la lista y el calendario.

## Cobros online (Mercado Pago, sin que el cliente tenga que escribirnos)

**Hoy apagado:** con `CONFIG.gestion: false` nadie llega a pagar nada en la web, y Sumá tu evento es gratis. Queda como referencia por si se vuelve a prender.


- **Armar plan (entradas, traslados y alojamiento):** el cliente pide en `plan.html` (con su mail) → le llega un mail de confirmación → vos completás en la pestaña "Servicios" las columnas **"Detalle para el cliente"** y **"Precio USD"** → al poner el precio le llega solo la cotización con el botón de pago → paga en `pagar.html` con tarjeta (Mercado Pago, monto exacto) → se marca **"Pagado"** y les llega un mail a los dos.
- **Traslados (página del evento o plan solo de traslados):** el precio sale solo y se paga al reservar, sin cotizar (ver "Traslados con chofer").
- **Solo tarjeta:** el pago se abre en Mercado Pago con tarjeta de crédito, débito o saldo de Mercado Pago, y se aprueba o rechaza al instante (sin efectivo ni "pendiente"). `pagar.html` y Publicar ya no ofrecen transferencia ni depósito (la cuenta queda en `config.js` solo como dato).
- **Publicaciones:** al enviar el formulario, el botón de Mercado Pago ya trae el monto exacto (menos la Portada, que se confirma antes).
- Configuración (una vez): token de Mercado Pago en Apps Script (Propiedades del script → `MP_TOKEN`), correr `instalar` y publicar una nueva versión. `instalar` activa dos cosas: el aviso al poner un precio y un reloj que cada 10 minutos manda las cotizaciones que hayan quedado pendientes (si un mail falla, la fila queda en "Nuevo" y se reintenta sola). Detalle en el encabezado de `apps-script/Code.gs`.
- El precio se puede escribir como `120`, `US$ 120` o `1.250,50`. Lo que llega de la web (por ejemplo un celular `+598 …`) se guarda como texto, así la planilla no lo confunde con una fórmula (`#ERROR!`).

## Precios (en `js/config.js`, `PLANS`)

Se cobra por día publicado y cada tramo sale más barato: `tiers: [[hastaElDía, precioPorDía], ...]`. Los tramos se suman (7 días nunca cuestan menos que 6). Hoy: Básico US$ 6 los días 1-2, US$ 3 del 3 al 7, US$ 2 del 8 al 30 y US$ 1 desde el 31; Portada US$ 30, 12, 8 y 5. `MAX_DAYS` es el tope de días por pedido. La página recalcula tarjetas, total y mensajes sola.

## Cobro de publicaciones

**Ya no se usa:** `publicar.html` ahora es "Sumá tu evento", gratis y con RRPP. `PLANS` en `config.js` queda solo como referencia.


1. La persona elige plan, completa el formulario y recibe una referencia (`PDE-XXXXX`).
2. Paga con tarjeta en Mercado Pago (monto exacto; se marca solo en la planilla y se publica sin que tenga que mandar nada). El link de monto libre (`mercadopago.link`) queda de respaldo si el script no responde.
3. La cotización del dólar está en dos lugares que tienen que coincidir: `COTIZACION` en `apps-script/Code.gs` y `mercadopago.uyuRate` en `config.js`.
4. Con el pago confirmado, cargás el evento en `data.js` (`from`/`until`) y subís el cambio (`git pull` antes).

## Aviso automático de solicitudes (opcional, gratis)

Con esto, cada vez que alguien envía el formulario se agrega una fila a una planilla tuya y te llega un mail. Se hace una sola vez:

1. Creá una planilla nueva en Google Sheets (con la cuenta eventospde.uy@gmail.com).
2. Menú **Extensiones > Apps Script**. Borrá lo que haya y pegá el contenido de `apps-script/Code.gs`. Guardá.
3. **Implementar > Nueva implementación > Aplicación web**. Ejecutar como: *Yo*. Quién tiene acceso: *Cualquier persona*. Implementar y aceptar los permisos.
4. Copiá la dirección que termina en `/exec` y pegala en `formUrl` de `js/config.js`.
5. Si cambiás el script después, hay que volver a implementar (Nueva versión) para que tome el cambio.

La pestaña "Solicitudes" tiene las columnas "Pagó", "Publicado desde" y "Hasta" para que llenes vos. Límite: Gmail deja mandar unos 100 avisos por día desde una cuenta gratis; si se pasara, las filas igual quedan guardadas en la planilla.

## Notas

- Categorías (8): Fiestas, Música en vivo, Náutica, Autos, Deportes, Festivales, Gastronomía y Teatro y humor. Para cambiar una, editá `CATS` (`config.js`); una nueva también lleva su texto en `CAT_GUIDE` (`tools/paginas.js`) y sus traducciones en `js/i18n.js`.
- Dominio: las direcciones públicas (canonical, og:url, og:image y sitemap) apuntan a https://eventospde.com/. Al activarlo en GitHub Pages, el archivo `CNAME` tiene que quedar en la raíz del repo.

- **Fotos de eventos:** guardalas en `img/eventos/` con nombre `artista-lugar.webp` (minúsculas y guiones) y en data.js poné solo `photo: "artista-lugar.webp"`. Si el archivo no existe, la tarjeta usa el degradé de color. **Mejor una foto que el degradé:** si no hay póster oficial, usá una foto libre de Unsplash relacionada con el evento (licencia libre, sin pedir permiso) y anotá al lado `// foto genérica de Unsplash…` para cambiarla cuando llegue el póster. Una foto del Instagram del organizador, solo con su permiso.
- **Solo Punta del Este:** la agenda es local; los eventos de Montevideo u otras ciudades no se publican.
