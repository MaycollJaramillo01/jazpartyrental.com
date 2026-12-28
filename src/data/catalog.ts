import type { ImageMetadata } from 'astro';
export type Lang = 'en' | 'es';
export type T = Record<Lang, string>;

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*', { eager: true });
/** Foto por el final de su nombre original (así cada unidad se rastrea hasta su archivo). */
export function photo(id: string): ImageMetadata {
  const hit = Object.entries(files).find(([k]) => k.replace(/\.\w+$/, '').endsWith(id));
  if (!hit) throw new Error(`Falta la foto ${id}`);
  return hit[1].default;
}

export interface Unit { id: string; name: string; photo: string; alt: T; tone?: 'bright' | 'pink'; pos?: string }
export interface Category { id: string; slug: T; name: T; h1: T; title: T; note: T; lead: T; meta: T; units: Unit[]; cover: string; ratio: string; one: T }

const castle = (id: string, name: string, photo: string, tone: 'bright' | 'pink', en: string, es: string): Unit =>
  ({ id, name, photo, tone, alt: { en: `Bounce house ${name}: ${en}`, es: `Brincolín ${name}: ${es}` } });
const unit = (id: string, name: string, photo: string, en: string, es: string, pos?: string): Unit =>
  ({ id, name, photo, alt: { en, es }, pos });

export const categories: Category[] = [
  {
    id: 'bounce', cover: '7312930', ratio: '4 / 5',
    slug: { en: 'bounce-houses', es: 'brincolines' },
    name: { en: 'Bounce houses', es: 'Brincolines' }, one: { en: 'Bounce house', es: 'Brincolín' },
    h1: { en: 'Bounce house rentals', es: 'Renta de brincolines' },
    title: { en: 'Bounce House Rentals in Houston, TX', es: 'Renta de Brincolines en Houston, TX' },
    note: { en: 'castles', es: 'castillos' },
    lead: { en: 'Castles with a front panel that changes with the party. Up to eight kids at a time, ages eight and under.', es: 'Castillos con un panel al frente que cambia según la fiesta. Hasta ocho niños a la vez, de ocho años o menos.' },
    meta: { en: '25 bounce houses to rent in Houston, Pearland, Sugar Land and nearby. See every castle and check your date with Jaz Party Rental.', es: '25 brincolines en renta en Houston, Pearland, Sugar Land y alrededores. Mira cada castillo y revisa tu fecha con Jaz Party Rental.' },
    units: [
      castle('bh-corona', 'Corona', '7172158', 'bright', 'red and blue castle with crown-shaped towers', 'castillo rojo y azul con torres en forma de corona'),
      castle('bh-girl-1', 'Girl #1', '7170016', 'pink', 'purple castle with blue spires and a pink front', 'castillo morado con puntas azules y frente rosa'),
      castle('bh-arcoiris', 'Arcoíris', '7171701', 'bright', 'red and purple castle with a rainbow front', 'castillo rojo y morado con frente de arcoíris'),
      castle('bh-girl-globo', 'Girl Globo', '7170145', 'pink', 'lilac castle with pink spires, blue flags and balloons', 'castillo lila con puntas rosas, banderas azules y globos'),
      castle('bh-blue', 'Blue', '7171996', 'bright', 'all-blue castle with yellow trim', 'castillo azul con detalles amarillos'),
      castle('bh-girl-2', 'Girl #2', '7170400', 'pink', 'pink and purple castle with yellow arch', 'castillo rosa y morado con arco amarillo'),
      castle('bh-circus', 'Circus', '7171681', 'bright', 'red and blue castle with orange towers and flags', 'castillo rojo y azul con torres naranjas y banderas'),
      castle('bh-girl-corona', 'Girl Corona', '7170115', 'pink', 'pink and blue castle with a crown on top', 'castillo rosa y azul con una corona arriba'),
      castle('bh-choro', 'Choro', '7171894', 'bright', 'green, red and orange castle with dotted mushroom towers', 'castillo verde, rojo y naranja con torres de hongo'),
      castle('bh-girl-sol', 'Girl Sol', '7170282', 'pink', 'pink castle with blue towers and a sun arch', 'castillo rosa con torres azules y arco de sol'),
      castle('bh-boy-1', 'Boy #1', '7171715', 'bright', 'red, green and yellow castle', 'castillo rojo, verde y amarillo'),
      castle('bh-girl-3', 'Girl #3', '7170004', 'pink', 'purple castle with pink towers and a yellow arch', 'castillo morado con torres rosas y arco amarillo'),
      castle('bh-red', 'Red', '7171693', 'bright', 'red and black castle', 'castillo rojo y negro'),
      castle('bh-girl-4', 'Girl #4', '7170120', 'pink', 'pink castle with blue pointed towers', 'castillo rosa con torres azules en punta'),
      castle('bh-boy-3', 'Boy #3', '7171721', 'bright', 'blue castle with orange towers', 'castillo azul con torres naranjas'),
      castle('bh-girl-choro', 'Girl Choro', '7170271', 'pink', 'purple castle with blue dotted mushroom towers', 'castillo morado con torres azules de hongo'),
      castle('bh-sol', 'Sol', '7171680', 'bright', 'blue and red castle with an orange sun arch', 'castillo azul y rojo con arco de sol naranja'),
      castle('bh-girl-5', 'Girl #5', '7171398', 'pink', 'pink and blue castle with striped arch', 'castillo rosa y azul con arco de rayas'),
      castle('bh-boy-4', 'Boy #4', '7171921', 'bright', 'orange and green castle with red spires', 'castillo naranja y verde con puntas rojas'),
      castle('bh-girl-6', 'Girl #6', '7169994', 'pink', 'pink and purple castle with blue towers', 'castillo rosa y morado con torres azules'),
      castle('bh-boy-5', 'Boy #5', '7172255', 'bright', 'green, blue and orange castle with yellow and orange spires', 'castillo verde, azul y naranja con puntas amarilla y naranja'),
      castle('bh-girl-7', 'Girl #7', '7170358', 'pink', 'lilac castle with tall window towers and pink spires', 'castillo lila con torres altas de ventana y puntas rosas'),
      castle('bh-girl-2f', 'Girl #2F', '7163975', 'pink', 'pink castle with a yellow arch and pink and blue spires', 'castillo rosa con arco amarillo y puntas rosas y azules'),
      castle('bh-girl-8', 'Girl #8', '7170433', 'pink', 'blue and green castle with pink towers', 'castillo azul y verde con torres rosas'),
      castle('bh-girl-9', 'Girl #9', '7171434', 'pink', 'magenta and purple castle', 'castillo magenta y morado'),
    ],
  },
  {
    id: 'combo', cover: '20220517_100231', ratio: '4 / 3',
    slug: { en: 'combos', es: 'combos' }, name: { en: 'Combos 3 in 1', es: 'Combos 3 en 1' }, one: { en: 'Combo 3 in 1', es: 'Combo 3 en 1' },
    h1: { en: 'Combo rentals', es: 'Renta de combos' },
    title: { en: 'Combo Bounce House with Slide Rentals in Houston, TX', es: 'Renta de Combos: Brincolín con Tobogán en Houston, TX' },
    note: { en: 'with slide and pool', es: 'con tobogán y alberca' },
    lead: { en: 'A bounce house, a slide and a splash pool in one piece.', es: 'Un brincolín, un tobogán y una alberca en una sola pieza.' },
    meta: { en: 'Eight 3 in 1 combos to rent around Houston: bounce house, slide and splash pool together. Pick one and check your date.', es: 'Ocho combos 3 en 1 en renta en Houston: brincolín, tobogán y alberca juntos. Elige uno y revisa tu fecha.' },
    units: [
      unit('co-girl-corona', 'Girl Corona', '20220521_142107', 'Pink and purple combo with a crown, double slide and blue pool', 'Combo rosa y morado con corona, tobogán doble y alberca azul'),
      unit('co-boy-circus', 'Boy Circus', '20220517_100231', 'Red and blue combo with orange towers, double slide and pool', 'Combo rojo y azul con torres naranjas, tobogán doble y alberca'),
      unit('co-blue', 'Blue', '7172303', 'Blue combo with yellow and silver slide', 'Combo azul con tobogán amarillo y plateado', '50% 30%'),
      unit('co-girl-circus', 'Girl Circus', 'IMG_20221024_213829', 'Purple combo with pink and yellow slide and a long pool', 'Combo morado con tobogán rosa y amarillo y alberca larga'),
      unit('co-carlitos', 'Carlitos', '7312444', 'Red, green and yellow combo with a double slide and a long pool', 'Combo rojo, verde y amarillo con tobogán doble y alberca larga'),
      unit('co-girl-1', 'Girl #1', '7170079', 'Pink and purple combo with a side slide and pool', 'Combo rosa y morado con tobogán lateral y alberca'),
      unit('co-colores', 'Colores', '7312684', 'Rainbow combo with green and yellow slide', 'Combo de colores con tobogán verde y amarillo'),
      unit('co-girl-2', 'Girl #2', '7171452', 'Pink combo with a blue and yellow slide into a pool', 'Combo rosa con tobogán azul y amarillo hacia la alberca'),
    ],
  },
  {
    id: 'water', cover: '7313250', ratio: '1 / 1',
    slug: { en: 'water-slides', es: 'toboganes-de-agua' }, name: { en: 'Water slides', es: 'Toboganes de agua' }, one: { en: 'Water slide', es: 'Tobogán de agua' },
    h1: { en: 'Water slide rentals', es: 'Toboganes de agua' },
    title: { en: 'Water Slide Rentals in Houston, TX', es: 'Renta de Toboganes de Agua en Houston, TX' },
    note: { en: 'with a pool', es: 'con alberca' },
    lead: { en: 'Tall slides that end in a pool, for the Houston heat.', es: 'Toboganes altos que terminan en una alberca, para el calor de Houston.' },
    meta: { en: 'Inflatable water slides with a pool, delivered in Houston and nearby cities. See the four slides and check your date.', es: 'Toboganes inflables de agua con alberca, con entrega en Houston y ciudades cercanas. Mira los cuatro y revisa tu fecha.' },
    units: [
      unit('ws-wave', 'Blue and White', '7313250', 'Blue and white double-lane water slide on a lawn', 'Tobogán de agua azul y blanco de dos carriles en un jardín'),
      unit('ws-colors', 'Colors', '7313557', 'Orange, blue and yellow double-lane water slide', 'Tobogán de agua naranja, azul y amarillo de dos carriles'),
      unit('ws-dolphin', 'Dolphins', '6874907', 'Blue and white wave water slide with two dolphins', 'Tobogán de agua azul y blanco en forma de ola con dos delfines'),
      unit('ws-blue-20', 'Blue 20', '7172280', 'Tall blue and white water slide on a lawn', 'Tobogán de agua azul y blanco alto en un jardín'),
    ],
  },
  {
    id: 'dry', cover: '7313094', ratio: '4 / 3',
    slug: { en: 'dry-slides', es: 'toboganes-secos' }, name: { en: 'Dry slides', es: 'Toboganes secos' }, one: { en: 'Dry slide', es: 'Tobogán seco' },
    h1: { en: 'Dry slide rentals', es: 'Toboganes secos' },
    title: { en: 'Dry Slide Bounce House Rentals in Houston, TX', es: 'Renta de Toboganes Secos en Houston, TX' },
    note: { en: 'without water', es: 'sin agua' },
    lead: { en: 'A castle with a slide and no water, for days when nobody wants to get wet.', es: 'Un castillo con tobogán y sin agua, para cuando nadie se quiere mojar.' },
    meta: { en: 'Bounce houses with a dry slide to rent in Houston and nearby. See them all and check your date with Jaz Party Rental.', es: 'Brincolines con tobogán seco en renta en Houston y alrededores. Míralos todos y revisa tu fecha con Jaz Party Rental.' },
    units: [
      unit('ds-colores', 'Colores', '7313094', 'Castle with green towers and a purple and green dry slide', 'Castillo con torres verdes y tobogán seco morado y verde'),
      unit('ds-girl-1', 'Girl #1', '7170105', 'Pink and purple castle with a side dry slide', 'Castillo rosa y morado con tobogán seco lateral'),
      unit('ds-boy-2', 'Boy #2', '7313117', 'Castle with yellow towers and a purple dry slide', 'Castillo con torres amarillas y tobogán seco morado'),
      unit('ds-color', 'Color', '7172019', 'Red, green and orange castle with a green dry slide', 'Castillo rojo, verde y naranja con tobogán seco verde'),
      unit('ds-blue-2', 'Blue #2', '7172209', 'Blue castle with yellow towers and a side dry slide', 'Castillo azul con torres amarillas y tobogán seco lateral'),
    ],
  },
  {
    id: 'extras', cover: '7171817', ratio: '1 / 1',
    slug: { en: 'tables-and-treats', es: 'mesas-y-botanas' }, name: { en: 'Tables and treats', es: 'Mesas y botanas' }, one: { en: 'Extra', es: 'Extra' },
    h1: { en: 'Tables and treats', es: 'Mesas y botanas' },
    title: { en: 'Table, Chair, Popcorn and Snow Cone Rentals in Houston', es: 'Renta de Mesas, Sillas, Palomitas y Raspados en Houston' },
    note: { en: 'extras', es: 'extras' },
    lead: { en: 'Tables and chairs for kids and adults, plus popcorn and snow cone machines with the supplies included.', es: 'Mesas y sillas para niños y adultos, más máquinas de palomitas y de raspados con los insumos incluidos.' },
    meta: { en: 'Add kids tables, folding chairs, a popcorn machine or a snow cone machine to your bounce house rental in Houston.', es: 'Agrega mesas para niños, sillas plegables, máquina de palomitas o de raspados a tu renta de brincolín en Houston.' },
    units: [
      unit('ex-kids', 'Kids tables and chairs', '7171817', 'Wooden table with pink and blue kids folding chairs', 'Mesa de madera con sillas plegables rosas y azules para niños'),
      unit('ex-chairs', 'Resin folding chairs', '7312524', 'White resin folding chair with a padded seat', 'Silla plegable blanca de resina con asiento acolchado', '50% 60%'),
      unit('ex-machines', 'Popcorn and snow cones', '7171973', 'Snow cone machine and popcorn machine on a red table', 'Máquina de raspados y máquina de palomitas sobre una mesa roja'),
    ],
  },
];
export const inflatables = categories.filter((c) => c.id !== 'extras').flatMap((c) => c.units);

const spanishNames: Record<string, string> = { 'ws-wave': 'Azul y Blanco', 'ws-colors': 'Colores', 'ws-dolphin': 'Delfines', 'ex-kids': 'Mesas y sillas para niños', 'ex-chairs': 'Sillas plegables de resina', 'ex-machines': 'Palomitas y raspados' };
export const unitName = (u: Unit, lang: Lang) => (lang === 'es' && spanishNames[u.id]) || u.name;

const panelFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/panels/*.png', { eager: true });
const panelImg = (n: string) => panelFiles[`../assets/panels/${n}.png`].default;
/** Zona del panel dentro de castle.png, en % (la calcula scripts/cutouts.py). */
export const panelBox = { left: 30.044, top: 37.387, width: 55.987 };
export const panels = ([
  ['dinos', 'Dinosaurs', 'Dinosaurios'], ['farm', 'Farm', 'Granja'], ['emoji', 'Emojis', 'Emojis'], ['princess', 'Pink birthday', 'Cumpleaños rosa'],
  ['sports', 'Sports', 'Deportes'], ['birthday', 'Big letters', 'Letras grandes'], ['feliz', 'Feliz Cumpleaños', 'Feliz Cumpleaños'], ['airbrush', 'Airbrush', 'Aerógrafo'], ['cupcake', 'Cupcake', 'Pastelito'],
] as const).map(([id, en, es]) => ({ id, name: { en, es } as T, flat: panelImg(id), on: panelImg(`on-${id}`) }));

export const gallery: { photo: string; alt: T; wide?: boolean }[] = [
  { photo: '7312869', wide: true, alt: { en: 'Pink and purple combo with a birthday panel', es: 'Combo rosa y morado con panel de cumpleaños' } },
  { photo: '7312930', alt: { en: 'Red and blue castle with the dinosaur panel', es: 'Castillo rojo y azul con panel de dinosaurios' } },
  { photo: '7312776', alt: { en: 'Castle on a lawn with the big letters birthday panel', es: 'Castillo en el jardín con panel de cumpleaños de letras grandes' } },
  { photo: '7312468', alt: { en: 'Purple castle with the pink birthday panel', es: 'Castillo morado con panel de cumpleaños rosa' } },
  { photo: '7171667', wide: true, alt: { en: 'Combo with a Happy Birthday and Feliz Cumpleaños panel', es: 'Combo con panel de Happy Birthday y Feliz Cumpleaños' } },
  { photo: '7312897', alt: { en: 'Red and black castle with the farm panel', es: 'Castillo rojo y negro con panel de granja' } },
  { photo: '7171866', alt: { en: 'Red and blue castle with the emoji panel', es: 'Castillo rojo y azul con panel de emojis' } },
  { photo: '7312798', wide: true, alt: { en: 'Blue combo with water slide in a backyard', es: 'Combo azul con tobogán de agua en un patio' } },
  { photo: '7312944', alt: { en: 'Green castle with balloons and a cupcake panel', es: 'Castillo verde con globos y panel de pastelito' } },
  { photo: '7312503', alt: { en: 'Pink and blue castle on a driveway with a birthday panel', es: 'Castillo rosa y azul en la entrada con panel de cumpleaños' } },
  { photo: '7312561', alt: { en: 'Red and purple castle with the airbrush birthday panel', es: 'Castillo rojo y morado con panel de cumpleaños de aerógrafo' } },
  { photo: '7312707', alt: { en: 'Orange and green castle with the sports panel', es: 'Castillo naranja y verde con panel de deportes' } },
  { photo: '7171665', alt: { en: 'Blue castle with a yellow and blue dry slide', es: 'Castillo azul con tobogán seco amarillo y azul' } },
  { photo: '7171817', alt: { en: 'Kids table with pink and blue folding chairs', es: 'Mesa para niños con sillas plegables rosas y azules' } },
  { photo: '7312524', alt: { en: 'White resin folding chair', es: 'Silla plegable blanca de resina' } },
  { photo: '7171973', wide: true, alt: { en: 'Snow cone and popcorn machines', es: 'Máquinas de raspados y palomitas' } },
];
