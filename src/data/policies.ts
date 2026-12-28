import type { Lang } from './catalog';

// Texto de la página "Proper use policies" del sitio anterior. En inglés solo se corrigieron erratas;
// la versión en español es una traducción y conviene que el negocio la revise.
interface Policies { charges: [string, string][]; max: [string, number][]; rules: string[]; terms: string[] }

export const policies: Record<Lang, Policies> = {
  en: {
    charges: [
      ['Damaged or lost chair', '$20 each'], ['Damaged or lost table', '$50 each'], ['Damaged or lost banner or electrical extension cord', '$50'],
      ['Damaged or lost blower', '$200'], ['Damage to the moonwalk (holes)', '$500'], ['Moonwalk cleaning fee', 'up to $80'], ['Any other damage or loss of equipment', 'up to $2,500'],
    ],
    max: [['Children 8 and under', 8], ['Children 9 to 12', 6], ['Older teens', 4], ['Adults', 2]],
    rules: [
      'Adult supervision is absolutely required at all times.',
      'If the jumper starts to deflate, all persons must exit immediately. If the motor has stopped, check the cord connection at the outlet, near the motor and where the unit plugs into the house, to make sure they have not come undone. If the motor continues to run, check for blockage of the air intake screen on the side of the blower. Also check both air tubes on the back of the unit and tighten the ties if necessary. If you cannot correct the problem, call 832-475-1172.',
      'All persons must remove shoes before playing in the jumper.',
      'To avoid neck, back and other injuries, flips, somersaults and roughhousing are not allowed.',
      'Remove all eyeglasses before entering.',
      'No sharp objects inside.',
      'No food, drinks, candy, gum or balloons inside.',
      'No silly string on or inside the unit.',
      'Do not pull or hang on the netting.',
      'Only compatible age groups and sizes shall play in the unit at the same time.',
      'It is unsafe to stay inside if winds exceed 15 miles per hour. Have all persons exit, unplug the blower and let the unit deflate. If winds subside, plug the blower back in and re-inflate.',
      'During severe weather (rain, high winds and similar), Jaz Party Rental reserves the right to cancel your reservation.',
      'The lessee agrees to keep the unit in their custody and not to sublease, rent, sell or remove it from the delivery address.',
    ],
    terms: [
      'This is a rental contract only and not a sale. The undersigned renter agrees that they are renting the items described upon the express condition that they will at all times remain the property of the rental company, that they have examined the items, found them to be in good condition and will return them in as good condition as when received, ordinary wear and tear excepted. The renter will promptly advise the rental agent of any item that does not function normally. Any damage to rented items will be charged as listed above.',
      'If the renter fails to return the items at the agreed time or fails to abide by any of the terms of this contract, the rental agent may repossess them without notice to the renter, and the rental agent is released from all claims arising from the rental. All charges are based on the time the items are in the renter’s possession.',
      'Jaz Party Rental is not responsible for accidents, claims, demands, losses, costs, expenses, obligations, liabilities, damages or attorney fees that arise or result from or relate to the use of the jumper unit by the renter, a guest of the renter or any other persons using the unit, or to any claim by any other persons injured directly or indirectly by or on account of the unit while it is in the possession of the renter.',
      'The lessee shall be in charge of the unit’s operation and is fully responsible for its operation and for its return in good working order. Lessor and its officers, shareholders, directors, employees and agents are not responsible for injury occurring to the lessee, to any guests of the lessee or to any other persons using the unit while it is in the possession of the lessee.',
      'The lessee shall defend, indemnify and hold harmless the lessor and its officers, shareholders, directors, employees and agents against and in respect of all claims, demands, losses, costs, expenses, obligations, liabilities, damages, recoveries and deficiencies, including interest, penalties and reasonable attorney fees, that the lessor shall incur or suffer, which arise, result from or relate to the use of the unit by the lessee, any guest of the lessee or any other person using it, or to a claim by any other person injured by or on account of the unit while it is in the possession of the lessee.',
      'Children’s safety depends on you. Your supervision at all times is absolutely required. As the lessee of the unit, the safety of all riders is your responsibility. The lessee acknowledges that they have read the rules to follow during the use of the unit, understand them, agree to keep them, and have been instructed about and fully understand its safe operation.',
      'Our priority is to secure each jumper, canopy or tent the safest way possible. Jaz Party Rental is not responsible for any damaged water, gas or other pipe lines. Any damage or accident caused to people or property by any Jaz Party Rental unit is the responsibility of the lessee.',
      'Jaz Party Rental reserves the right to cancel a reservation at any time.',
    ],
  },
  es: {
    charges: [
      ['Silla dañada o perdida', '$20 cada una'], ['Mesa dañada o perdida', '$50 cada una'], ['Lona o extensión eléctrica dañada o perdida', '$50'],
      ['Motor (soplador) dañado o perdido', '$200'], ['Daño al brincolín (hoyos)', '$500'], ['Limpieza del brincolín', 'hasta $80'], ['Cualquier otro daño o pérdida de equipo', 'hasta $2,500'],
    ],
    max: [['Niños de 8 años o menos', 8], ['Niños de 9 a 12 años', 6], ['Adolescentes', 4], ['Adultos', 2]],
    rules: [
      'La supervisión de un adulto es obligatoria en todo momento.',
      'Si el brincolín se empieza a desinflar, todos deben salir de inmediato. Si el motor se detuvo, revisa la conexión del cable junto al motor y donde se conecta a la casa. Si el motor sigue funcionando, revisa que nada bloquee la rejilla de entrada de aire a un lado del soplador. Revisa también los dos tubos de aire de la parte de atrás y aprieta las ataduras si hace falta. Si no puedes corregirlo, llama al 832-475-1172.',
      'Todos deben quitarse los zapatos antes de jugar.',
      'Para evitar lesiones de cuello, espalda y otras, no se permiten maromas, volteretas ni juegos bruscos.',
      'Quítate los lentes antes de entrar.',
      'No se permiten objetos filosos adentro.',
      'No se permiten comida, bebidas, dulces, chicle ni globos adentro.',
      'No se permite serpentina en aerosol sobre el inflable ni adentro.',
      'No jales la malla ni te cuelgues de ella.',
      'Solo deben jugar al mismo tiempo personas de edad y tamaño compatibles.',
      'No es seguro permanecer adentro con vientos de más de 15 millas por hora. Haz que todos salgan, desconecta el soplador y deja que se desinfle. Si el viento baja, conecta el soplador y vuelve a inflarlo.',
      'Con clima severo (lluvia, vientos fuertes y similares), Jaz Party Rental se reserva el derecho de cancelar tu reservación.',
      'El arrendatario acepta mantener la unidad bajo su custodia y no subarrendarla, rentarla, venderla ni sacarla del domicilio de entrega.',
    ],
    terms: [
      'Este es un contrato de renta y no una venta. El arrendatario acepta que renta los artículos descritos con la condición expresa de que seguirán siendo en todo momento propiedad de la compañía de renta, que los examinó, los encontró en buenas condiciones y los devolverá en las mismas condiciones en que los recibió, salvo el desgaste normal. El arrendatario avisará de inmediato si algún artículo no funciona con normalidad. Cualquier daño a los artículos rentados se cobrará según la lista de arriba.',
      'Si el arrendatario no devuelve los artículos a la hora acordada o no cumple alguno de los términos de este contrato, el agente de renta puede recuperarlos sin previo aviso y queda liberado de todo reclamo derivado de la renta. Todos los cargos se basan en el tiempo que los artículos están en posesión del arrendatario.',
      'Jaz Party Rental no es responsable de accidentes, reclamos, demandas, pérdidas, costos, gastos, obligaciones, responsabilidades, daños ni honorarios de abogados que surjan, resulten o se relacionen con el uso del inflable por el arrendatario, sus invitados o cualquier otra persona, ni de reclamos de terceros lesionados directa o indirectamente por el inflable mientras esté en posesión del arrendatario.',
      'El arrendatario queda a cargo de la operación de la unidad y es totalmente responsable de su operación y de devolverla en buen estado de funcionamiento. El arrendador y sus funcionarios, accionistas, directores, empleados y agentes no son responsables de lesiones que sufran el arrendatario, sus invitados o cualquier otra persona que use la unidad mientras esté en posesión del arrendatario.',
      'El arrendatario defenderá, indemnizará y mantendrá libre de daño al arrendador y a sus funcionarios, accionistas, directores, empleados y agentes frente a todos los reclamos, demandas, pérdidas, costos, gastos, obligaciones, responsabilidades, daños, recuperaciones y deficiencias, incluidos intereses, multas y honorarios razonables de abogados, que surjan, resulten o se relacionen con el uso de la unidad por el arrendatario, sus invitados o cualquier otra persona, o con el reclamo de cualquier persona lesionada por la unidad mientras esté en posesión del arrendatario.',
      'La seguridad de los niños depende de ti. Tu supervisión en todo momento es absolutamente obligatoria. Como arrendatario, la seguridad de todos los usuarios es tu responsabilidad. El arrendatario reconoce que leyó las reglas de uso de la unidad, las entiende, acepta cumplirlas y recibió instrucciones sobre su operación segura, la cual comprende por completo.',
      'Nuestra prioridad es asegurar cada inflable, toldo o carpa de la manera más segura posible. Jaz Party Rental no es responsable de daños a tuberías de agua, gas u otras. Cualquier daño o accidente causado a personas o propiedad por una unidad de Jaz Party Rental es responsabilidad del arrendatario.',
      'Jaz Party Rental se reserva el derecho de cancelar una reservación en cualquier momento.',
    ],
  },
};
