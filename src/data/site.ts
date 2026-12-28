import { categories, inflatables, type Lang, type T } from './catalog';

export const business = {
  name: 'Jaz Party Rental',
  phone: '832-475-1172',
  tel: '+18324751172',
  wa: '18324751172',
  zip: '77085',
  owners: { en: 'Jaz and Carlos Aguilar', es: 'Jaz y Carlos Aguilar' } as T,
  facebook: 'https://facebook.com/jazpartyrental',
  instagram: 'https://instagram.com/jazpartyrental',
  email: import.meta.env.PUBLIC_BOOKING_EMAIL || '',
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
};
export const cities = ['Houston', 'Pearland', 'Sugar Land', 'Missouri City', 'Pasadena', 'Stafford', 'Manvel', 'Fresno', 'Rosharon', 'Arcola', 'Iowa Colony', 'Sienna', 'Galena Park'];

export const langs: Lang[] = ['en', 'es'];
export type View = 'home' | 'rentals' | 'category' | 'gallery' | 'policies' | 'book';
const paths: Record<Exclude<View, 'category'>, T> = {
  home: { en: '/', es: '/es/' },
  rentals: { en: '/rentals/', es: '/es/renta/' },
  gallery: { en: '/gallery/', es: '/es/galeria/' },
  policies: { en: '/policies/', es: '/es/politicas/' },
  book: { en: '/book/', es: '/es/reservar/' },
};
export function path(view: View, lang: Lang, cat?: string) {
  if (view !== 'category') return paths[view][lang];
  return paths.rentals[lang] + categories.find((c) => c.id === cat)!.slug[lang] + '/';
}

const count = inflatables.length;
export const ui = {
  en: {
    other: 'Español', skip: 'Skip to content', menu: 'Menu', close: 'Close', call: 'Call', navLabel: 'Main',
    nav: { rentals: 'Rentals', gallery: 'Photos', policies: 'Rules' }, bookCta: 'Check your date',
    home: {
      title: 'Bounce House Rental in Houston, TX | Jaz Party Rental',
      desc: `Rent bounce houses, combos and water slides from Jaz and Carlos in Houston, TX. ${count} inflatables, delivered to 13 cities. Call or text 832-475-1172.`,
      h1: ['Bounce houses', 'for Houston'],
      lead: 'Castles, combos and water slides from Jaz and Carlos, delivered to your yard in Houston and 12 cities around it.',
      all: `See all ${count}`, heroAlt: 'Pink, purple and blue combo with a birthday panel, a double slide and a splash pool',
      listH: 'What we bring',
      panelH: 'Pick the front panel', panelLead: 'The picture on the front of the castle changes with the party. These nine are ours. Tap one to put it up.',
      panelLegend: 'Front panel', panelCta: 'Book this panel', panelAsk: 'Want another theme? Ask us.', castleAlt: 'Green, yellow and blue bounce house with the chosen panel on the front',
      limitH: 'How many can jump?', limitLead: 'The most at one time. Keep kids of about the same age and size together.',
      limits: [[8, 'Kids 8 and under'], [6, 'Ages 9 to 12'], [4, 'Older teens'], [2, 'Adults']] as [number, string][],
      limitRulesH: 'For everyone', limitRules: ['An adult watches the whole time.', 'Shoes and glasses stay outside.', 'No flips and no rough play.', 'Everybody out if wind passes 15 mph.'],
      extraH: 'Seats and snacks too', extraLead: 'Add them to any inflatable, for the kids and for the grown-ups.',
      extras: [['Kids tables and chairs', 'Pink and blue folding chairs around a long table.'], ['Resin folding chairs', 'White, with a padded seat, for the grown-ups.'], ['Popcorn and snow cones', 'Both machines come with the supplies included.']] as [string, string][],
      areaH: 'We drive to 13 cities', areaLead: 'Not on the list? Call us and ask.', areaAlt: 'Red and blue combo with slide and pool set up on a driveway',
      faqH: 'Before you book', faqMore: 'Read all the rules',
    },
    faq: [
      ['How do I hold a date?', 'Call or text 832-475-1172 with the day, the city and the inflatable you like. Every rental needs a deposit, in cash or check.'],
      ['What if I cancel?', 'The deposit is not refunded, so be sure of the day before you leave it.'],
      ['What if the weather turns bad?', 'We may cancel for rain, high wind or other severe weather. During the party, if wind goes over 15 mph, get everyone out, unplug the blower and let the unit go down. When the wind drops, plug it back in.'],
      ['Who watches the kids?', 'You do, or an adult you choose, for as long as anyone is inside.'],
      ['What stays outside?', 'Shoes, glasses, sharp objects, food, drinks, candy, gum, balloons and silly string.'],
      ['What if the castle starts to sag?', 'Get everyone out first. Check that the blower is plugged in at both ends, that nothing covers its air intake and that the two air tubes at the back are tied tight. If it still sags, call us.'],
      ['What if something gets damaged?', 'A chair is $20, a table $50, a banner or extension cord $50, a blower $200 and a hole in the unit $500. Cleaning is up to $80, and other damage or loss up to $2,500.'],
    ] as [string, string][],
    rentals: { title: `All ${count} Inflatables for Rent in Houston | Jaz Party Rental`, desc: `Every bounce house, combo, water slide and dry slide Jaz Party Rental delivers around Houston, with photos. Pick one and check your date.`, h1: 'Everything we rent', lead: 'Every photo is one of our own units. Tap one to see it large and ask for your date.', filter: 'Show', all: 'All', bright: 'Bright colors', pink: 'Pinks and purples', shown: 'shown', more: 'More to rent', see: 'See', zoom: 'See photo', bookThis: 'Ask for this one', prev: 'Previous', next: 'Next' },
    gallery: { title: 'Photo Gallery: Bounce Houses Set Up in Houston | Jaz Party Rental', desc: 'Photos and video of Jaz Party Rental castles, combos, slides, tables and machines set up in yards and driveways around Houston.', h1: 'Set up and ready', lead: 'Our castles and slides in real yards and driveways, most with a party panel up. Tap a photo to see it large.', video: 'On video', videoLead: 'Three castles on one driveway, in twenty-five seconds. Without a panel, the front is plain.', videoLabel: 'Video of three bounce houses set up on a driveway' },
    policies: { title: 'Rental Rules and Policies | Jaz Party Rental, Houston', desc: 'Deposit, damage charges, safety rules and rental terms for Jaz Party Rental bounce houses, slides, tables and chairs in Houston, TX.', h1: 'Rules and policies', lead: 'A deposit in cash or check is required on all rentals. There is no refund in case of cancellation.', chargesH: 'Damage charges', item: 'Item', charge: 'Charge', rulesH: 'Using the inflatable', maxH: 'Riders at one time', group: 'Group', max: 'Maximum', termsH: 'Rental terms', note: '' },
    book: { title: 'Check Your Date | Jaz Party Rental, Houston', desc: 'Ask Jaz Party Rental for a bounce house, combo or slide on your date. Send it by text or WhatsApp, or call 832-475-1172.', h1: 'Check your date', lead: 'Tell us the day and the city, then choose how to send it. We answer with availability and price.', deposit: 'Every rental needs a deposit, in cash or check. It is not refunded if you cancel.' },
    form: {
      name: 'Your name', date: 'Party date', city: 'City', cityPick: 'Choose a city', cityOther: 'Another city', unit: 'Inflatable or extra', unitAny: 'Not sure yet', panel: 'Front panel', panelAny: 'Not sure yet', kids: 'Kids and ages', kidsHint: 'For example, 10 kids, ages 5 to 7', phone: 'Your phone', phoneHint: 'So we can answer an email', notes: 'Anything else',
      sms: 'Text it', wa: 'WhatsApp', email: 'Email it', orCall: 'Or call', optional: 'optional',
      errName: 'Add your name so we know who is asking.', errDate: 'Choose the day of the party.', errPast: 'That day has passed. Choose a later one.', errCity: 'Choose the city where the party is.', errPhone: 'Add a phone number so we can answer.',
      opened: 'Your message is ready. If nothing opened, copy it and send it to 832-475-1172.', copy: 'Copy message', copied: 'Copied', sending: 'Sending…', sent: 'Sent. We will answer at the number you gave us.', failed: 'It could not be sent. Try a text or call 832-475-1172.',
      msg: { hi: 'Hi Jaz! I am', ask: 'I would like to check a date.', date: 'Date', city: 'City', unit: 'Rental', panel: 'Panel', kids: 'Kids', phone: 'Phone', notes: 'Notes' },
    },
    footer: { h: 'Call or text', by: 'Run by', area: 'Delivering in Houston and 12 nearby cities', rights: 'All rights reserved' },
    notFound: { title: 'Page not found | Jaz Party Rental', h1: 'This page popped', lead: 'The address is wrong or the page moved. The castles are still here.', cta: 'See the rentals' },
  },
  es: {
    other: 'English', skip: 'Ir al contenido', menu: 'Menú', close: 'Cerrar', call: 'Llamar', navLabel: 'Principal',
    nav: { rentals: 'Renta', gallery: 'Fotos', policies: 'Reglas' }, bookCta: 'Revisa tu fecha',
    home: {
      title: 'Renta de Brincolines en Houston, TX | Jaz Party Rental',
      desc: `Renta brincolines, combos y toboganes de agua con Jaz y Carlos en Houston, TX. ${count} inflables con entrega en 13 ciudades. Llama o escribe al 832-475-1172.`,
      h1: ['Brincolines', 'para Houston'],
      lead: 'Castillos, combos y toboganes de agua de Jaz y Carlos, entregados en tu casa en Houston y 12 ciudades cercanas.',
      all: `Ver los ${count}`, heroAlt: 'Combo rosa, morado y azul con panel de cumpleaños, tobogán doble y alberca',
      listH: 'Lo que llevamos',
      panelH: 'Elige el panel del frente', panelLead: 'La imagen del frente del castillo cambia según la fiesta. Estas nueve son nuestras. Toca una para ponerla.',
      panelLegend: 'Panel del frente', panelCta: 'Reservar este panel', panelAsk: '¿Buscas otro tema? Pregúntanos.', castleAlt: 'Brincolín verde, amarillo y azul con el panel elegido al frente',
      limitH: '¿Cuántos pueden brincar?', limitLead: 'El máximo a la vez. Junta a niños de edad y tamaño parecidos.',
      limits: [[8, 'Niños de 8 o menos'], [6, 'De 9 a 12 años'], [4, 'Adolescentes'], [2, 'Adultos']] as [number, string][],
      limitRulesH: 'Para todos', limitRules: ['Un adulto vigila todo el tiempo.', 'Zapatos y lentes se quedan afuera.', 'Sin maromas ni juegos bruscos.', 'Todos afuera si el viento pasa de 15 mph.'],
      extraH: 'También mesas y botanas', extraLead: 'Agrégalas a cualquier inflable, para niños y para adultos.',
      extras: [['Mesas y sillas para niños', 'Sillas plegables rosas y azules alrededor de una mesa larga.'], ['Sillas plegables de resina', 'Blancas, con asiento acolchado, para los adultos.'], ['Palomitas y raspados', 'Las dos máquinas incluyen los insumos.']] as [string, string][],
      areaH: 'Llegamos a 13 ciudades', areaLead: '¿No está la tuya? Llámanos y pregunta.', areaAlt: 'Combo rojo y azul con tobogán y alberca instalado en una entrada',
      faqH: 'Antes de reservar', faqMore: 'Leer todas las reglas',
    },
    faq: [
      ['¿Cómo aparto una fecha?', 'Llama o escribe al 832-475-1172 con el día, la ciudad y el inflable que te gusta. Toda renta necesita un depósito, en efectivo o cheque.'],
      ['¿Y si cancelo?', 'El depósito no se devuelve, así que confirma bien el día antes de dejarlo.'],
      ['¿Y si hay mal clima?', 'Podemos cancelar por lluvia, viento fuerte u otro clima severo. Durante la fiesta, si el viento pasa de 15 mph, saca a todos, desconecta el motor y deja que baje. Cuando se calme, conéctalo otra vez.'],
      ['¿Quién cuida a los niños?', 'Tú, o un adulto que elijas, mientras haya alguien adentro.'],
      ['¿Qué se queda afuera?', 'Zapatos, lentes, objetos filosos, comida, bebidas, dulces, chicle, globos y serpentina en aerosol.'],
      ['¿Y si el castillo se empieza a bajar?', 'Primero saca a todos. Revisa que el motor esté conectado en los dos extremos, que nada tape la entrada de aire y que los dos tubos de atrás estén bien amarrados. Si sigue bajando, llámanos.'],
      ['¿Y si algo se daña?', 'Una silla cuesta $20, una mesa $50, una lona o extensión $50, un motor $200 y un hoyo en el inflable $500. La limpieza es de hasta $80 y otros daños o pérdidas de hasta $2,500.'],
    ] as [string, string][],
    rentals: { title: `Los ${count} Inflables en Renta en Houston | Jaz Party Rental`, desc: 'Todos los brincolines, combos, toboganes de agua y toboganes secos que Jaz Party Rental entrega en Houston, con fotos. Elige uno y revisa tu fecha.', h1: 'Todo lo que rentamos', lead: 'Cada foto es de una de nuestras unidades. Toca una para verla en grande y preguntar por tu fecha.', filter: 'Mostrar', all: 'Todos', bright: 'Colores vivos', pink: 'Rosas y morados', shown: 'en pantalla', more: 'Más para rentar', see: 'Ver', zoom: 'Ver foto', bookThis: 'Preguntar por este', prev: 'Anterior', next: 'Siguiente' },
    gallery: { title: 'Fotos de Brincolines Instalados en Houston | Jaz Party Rental', desc: 'Fotos y video de los castillos, combos, toboganes, mesas y máquinas de Jaz Party Rental instalados en patios y entradas de Houston.', h1: 'Listos para la fiesta', lead: 'Nuestros castillos y toboganes en patios y entradas reales, casi todos con su panel puesto. Toca una foto para verla en grande.', video: 'En video', videoLead: 'Tres castillos en una entrada, en veinticinco segundos. Sin panel, el frente es liso.', videoLabel: 'Video de tres brincolines instalados en una entrada' },
    policies: { title: 'Reglas y Políticas de Renta | Jaz Party Rental, Houston', desc: 'Depósito, cargos por daños, reglas de seguridad y términos de renta de los brincolines, toboganes, mesas y sillas de Jaz Party Rental en Houston, TX.', h1: 'Reglas y políticas', lead: 'Toda renta requiere un depósito en efectivo o cheque. No hay reembolso en caso de cancelación.', chargesH: 'Cargos por daños', item: 'Artículo', charge: 'Cargo', rulesH: 'Uso del inflable', maxH: 'Personas a la vez', group: 'Grupo', max: 'Máximo', termsH: 'Términos de renta', note: 'Traducción al español para facilitar la lectura. El texto original de los términos está en inglés.' },
    book: { title: 'Revisa tu Fecha | Jaz Party Rental, Houston', desc: 'Pregunta a Jaz Party Rental por un brincolín, combo o tobogán para tu fecha. Envíalo por mensaje o WhatsApp, o llama al 832-475-1172.', h1: 'Revisa tu fecha', lead: 'Dinos el día y la ciudad, y elige cómo enviarlo. Te respondemos con disponibilidad y precio.', deposit: 'Toda renta necesita un depósito, en efectivo o cheque. No se devuelve si cancelas.' },
    form: {
      name: 'Tu nombre', date: 'Fecha de la fiesta', city: 'Ciudad', cityPick: 'Elige una ciudad', cityOther: 'Otra ciudad', unit: 'Inflable o extra', unitAny: 'Aún no sé', panel: 'Panel del frente', panelAny: 'Aún no sé', kids: 'Niños y edades', kidsHint: 'Por ejemplo, 10 niños de 5 a 7 años', phone: 'Tu teléfono', phoneHint: 'Para poder responder un correo', notes: 'Algo más',
      sms: 'Enviar mensaje', wa: 'WhatsApp', email: 'Enviar correo', orCall: 'O llama al', optional: 'opcional',
      errName: 'Escribe tu nombre para saber quién pregunta.', errDate: 'Elige el día de la fiesta.', errPast: 'Ese día ya pasó. Elige uno más adelante.', errCity: 'Elige la ciudad de la fiesta.', errPhone: 'Escribe un teléfono para poder responderte.',
      opened: 'Tu mensaje está listo. Si no se abrió nada, cópialo y envíalo al 832-475-1172.', copy: 'Copiar mensaje', copied: 'Copiado', sending: 'Enviando…', sent: 'Enviado. Te respondemos al teléfono que nos diste.', failed: 'No se pudo enviar. Manda un mensaje o llama al 832-475-1172.',
      msg: { hi: '¡Hola Jaz! Soy', ask: 'Quiero revisar una fecha.', date: 'Fecha', city: 'Ciudad', unit: 'Renta', panel: 'Panel', kids: 'Niños', phone: 'Teléfono', notes: 'Notas' },
    },
    footer: { h: 'Llama o escribe', by: 'Atendido por', area: 'Entrega en Houston y 12 ciudades cercanas', rights: 'Todos los derechos reservados' },
    notFound: { title: 'Página no encontrada | Jaz Party Rental', h1: 'Esta página se desinfló', lead: 'La dirección no es correcta o la página se movió. Los castillos siguen aquí.', cta: 'Ver la renta' },
  },
};
