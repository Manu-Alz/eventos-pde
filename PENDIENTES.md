# Pendientes de Eventos PDE

Cosas apagadas, de prueba o esperando algo tuyo. Cuando resuelvas una, borrala de acá.

## 1. Esperando algo tuyo

| Qué | Dónde | Qué hacer |
|---|---|---|
| **Comisión de alojamiento** (Travelpayouts rechazó Booking el 28/10) | `js/config.js` → `BOOKING.link` | El botón de Booking sigue andando, pero **sin comisión**. Para cobrar: (1) pedí **Agoda Partners** directo (partners.agoda.com: acepta cualquier país, paga por transferencia, hasta 7%); (2) en tu misma cuenta de Travelpayouts sumate a **Trip.com** y **Expedia/Hotels.com**, que no dependen de Booking. Cuando te aprueben uno, pasame el link o el ID y cambio el botón de Armar plan a ese sitio. |
| **Mails de inmobiliarias y hoteles aliados** | Apps Script → Configuración del proyecto → Propiedades del script → `AVISO_ALOJAMIENTO` | Poné los mails separados por coma. Les llega cada pedido de "Que me lo busquen ustedes" en copia oculta, sin los datos del cliente. Vacío = no le llega a nadie más que a vos. |
| **Mails de la empresa de traslados** | Propiedad `AVISO_TRASLADOS` | Mails que reciben cada traslado pagado. Vacío = solo vos. |
| **Alojamientos de aliados en el mapa** | `js/config.js` → `STAYS` | Vacío a propósito. Solo con permiso del aliado (fotos, ubicación, precio desde). |
| **Código de RRPP de Entraste** | `js/config.js` → `RRPP` | Vacío. Ponelo cuando lo tengas (Mi cuenta > "Soy RRPP" en app.entraste.com) y marcá con `rrpp: true` los eventos donde te aprueben. |
| **Ticketera de ejemplo** | `js/config.js` → `AFFILIATES` | `tuticketera.com` es un ejemplo. Cambiala por una ticketera real con la que tengas código, o borrala. |
| **PayPal** | `js/config.js` → `CONFIG.paypal` | Dice `TU_USUARIO_PAYPAL`. No se usa (se cobra con Mercado Pago), pero si no vas a usar PayPal, dejalo así. |

## 2. Funciones apagadas (se prenden con un cambio)

| Qué | Dónde | Hoy | Para prenderla |
|---|---|---|---|
| **Chofer propio a los eventos** | `js/config.js` → `CHOFER.propio` | `false`: los 37 eventos con entrada de Fiestas y Música en vivo muestran "Cómo ir y volver" con Uber. En Armar plan solo hay traslado del aeropuerto o del puerto. | Cuando tengas choferes, pasalo a `true`. Avisame para cambiar también las preguntas frecuentes de Armar plan ("¿Cómo voy y vuelvo de los eventos?"). |
| **Precios de traslados** | `TARIFAS` en `js/config.js` **y** en `apps-script/Code.gs` | Simbólicos (US$ 20 a 65 por evento, 50 a 320 aeropuerto/puerto). | Poné los precios reales en los **dos** archivos, iguales. Después pegá Code.gs y publicá una **Nueva versión**. |
| **Modo de alojamiento** | Armar plan, paso 3 | Booking (con afiliado) por defecto; la persona también puede elegir "Que me lo busquen ustedes" (va a los aliados). | Nada que hacer: anda solo. |

## 3. Cosas que hay que mantener al día

- **Cotización del dólar:** `uyuRate: 42` en `js/config.js` y `COTIZACION = 42` en `Code.gs`. Si cambia, cambiala en los dos y publicá Nueva versión del script.
- **Cada cambio en Code.gs:** pegalo en Apps Script y publicá **Implementar → Gestionar implementaciones → Editar → Nueva versión**. Si no, la web sigue usando el script viejo.
- **Fotos genéricas (Unsplash):** reemplazalas por los afiches oficiales cuando los tengas. Son las de Jamie Jones, el Festival de Jazz, el Rolex Circuito Atlántico Sur, el Festival de Cine, el Karting, 12 Violoncellos, Callas Trio, el IRONMAN, El Templo, Palito Bombón, Lovers, Arde By JW, Franky Rizardo, La Fiesta Punta, la Épica Gravel, la Copa Futuro del Este (golf), el Expo Moto Salón 2027, el GFNY José Ignacio, el Trail Run Punta Ballena, Este Arte #13, la Corrida de San Fernando y, desde el 30/12: varios de Ferona (Año Nuevo, Zorrito Von, Vinocio, Colectivo Obligado, Nico Bereciartua, Chinwezz, Mono Roots, Joaco Burgos, Benicio y Catalina, Mr. Koolt, Palta, POW), Música en el Faro, los torneos de polo y de golf, Toda Flor Classic, Mario Arroyo en el Ralli y el JIIFF.
- **Medio y Medio (30/12):** RedTickets usa el mismo banner del festival para todos los shows, así que comparten `medio-y-medio.webp`. Si el festival publica afiches por artista, van con su propio archivo.
- **Eventos sin pin en el mapa:** Festival de Jazz (Finca El Sosiego, Punta Ballena: no está en OpenStreetMap), Festival de Cine, Box NYE, la Épica Gravel (larga en Laguna del Sauce, falta el punto exacto) GFNY Punta del Este (el Parador Pedro Figari no está en OpenStreetMap) Pimienta (2/1), Exodus (8/1) y Meller Open Bar (5/1): sin lugar anunciado todavía (16/12: CobraTicket ya tiene un punto para Meller cerca de Montoya, pero sin nombre del lugar); cuando lo digan, poné el lugar en `place` y sacale `traslado: false`). Hace falta el lugar exacto. Corrida de San Fernando (Parada 17 de Playa Mansa: falta el punto exacto) y Roots (27/12, sin lugar anunciado).
- **Sin pin (30/12):** Toda Flor Classic (chacra Toda Flor, Manantiales), 74.º Abierto de Polo, El Milagro, el Mundial de Polo, el JIIFF (varias sedes) y Karin Lechner en Música en el Faro (Fundación Cervieri Monsuárez).
- **Sin hora publicada (30/12):** los torneos de polo y golf, la Semana de Clásicos y el JIIFF.
- **Sin cargar a propósito (30/12):** "Show sorpresa" en Medio y Medio (25 y 26/2: sin artista anunciado), la clínica del Cádiz CF, los congresos (Punta Tech, BHE Human), el cóctel de Cireneos, Día de la Danza y la meditación de Las Musas. "Costa Fin de Año" es en Dolores.
- **Agotado (30/12):** Turf + Marttein (7/1) y El Plan de la Mariposa (16 y 17/1, solo quedan livings). Si abren otro lote de Turf, el robot cambia el precio solo; el de El Plan, si quedan entradas generales, también.
- **Pin aproximado (14/11):** Punta Verano: HUGEL usa el centro de Manantiales ("Manantiales Beach" no tiene dirección publicada) y el Trail Run Punta Ballena usa Solanas (la largada exacta no está publicada). Este Arte #13 usa Playa Vik, en José Ignacio.
- **Para confirmar:** la fecha y el lugar del IRONMAN 70.3 (2027-03-07). La mayoría de las fiestas no tiene hora: sale "A confirmar".
- **Sin cargar a propósito (16/12):** el Combo Jazmín y Clarita y el Acceso Full Verano PDE de OAK (son paquetes de entradas de fiestas que ya están), y nada más.
- **Agotado (16/12):** Roots (27/12). Si abren otro lote, cambiá `price`.
- **Sin cargar a propósito:** Corona Sunsets 2027 (sin página de venta todavía), Fiesta del Tannat (es en Canelones) y Navidad en el Yacht (Montevideo).
- **Sin precio a la vista (14/11):** las fechas de Passline (Summer Tale, La TM NYE, Michael Bibi), Ingresse (Jamie Jones) y GETIN (Black Coffee, ANOTR), que bloquean a los programas. En CobraTicket el precio se ve al tocar "Comprar".
- **Para cargar cuando haya datos (7/11):** la Feria de la Cerveza Artesanal (10.ª edición, Gorlero y calle 27, de AMAU) se postergó por lluvia y no tiene fecha nueva. Surf Inclusivo (5/12, según Cadena del Mar) no tiene lugar ni organizador confirmados.
- **Sin cargar a propósito (4/11):** Vermut Session (en Entraste sin lugar ni ciudad), los torneos de polo El Milagro (5/1) y Punta Polo (11/1) (cancha a confirmar en el calendario de la AUP), New Source Showcase (es en Montevideo), Respira Primavera (es en Santiago de Chile), y los congresos y foros de negocios del Centro de Convenciones y The Grand Hotel (Agro en Punta y otros). Passline pide verificación anti-robots: su cartelera no se pudo recorrer entera.
- **Sin entradas encontradas (24/10):** Jamie Jones en MACA (31/12) y FOMO Fest (todavía no está en Ticketplus).

## 4. Limpieza de la planilla

- **Servicios:** borrá la fila de prueba **TRS-KA67F** ("PRUEBA Claude (borrar)").
- **Solicitudes:** borrá las filas vacías de prueba de antes.

## 5. Comisiones: de dónde sale plata

- **Booking:** hoy **no** (Travelpayouts rechazó el programa de Booking). Alternativas en la sección 1: Agoda Partners directo, o Trip.com y Expedia dentro de Travelpayouts.
- **Entradas por RRPP (la que más plata puede dar):** la web ya suma tu código sola (`RRPP` en `js/config.js` + `rrpp: true` en el evento). Falta: (1) tu código de Entraste (Mi cuenta > "Soy RRPP") y (2) que cada productora te apruebe como RRPP. En Venti y las demás, pediles el link de RRPP y va en `tickets` con `affiliate: true`. Paso a paso en README.md, "Códigos de RRPP".
- **Sumá tu evento:** las productoras te escriben gratis desde `publicar.html` (WhatsApp o mail, con el link de venta y si aceptan RRPP). Es la puerta para conseguir códigos.
- **Aliados (inmobiliarias y hoteles):** apagado desde el 26/11 (`CONFIG.gestion: false`): la web no manda pedidos para resolver.
- **Traslados con Mercado Pago:** apagado desde el 26/11 (`CONFIG.gestion: false`). Armar plan muestra cómo llegar con links (ómnibus, barco, Uber).
- **Uber:** **no.** Los botones de Uber son links comunes, sin código de afiliado. Uber tiene un programa de afiliados en algunos países (paga por cada usuario nuevo que hace su primer viaje), pero la página para Uruguay no responde. Si algún día lo habilitan, el código va en `uberUrl` en `js/cards.js`.
