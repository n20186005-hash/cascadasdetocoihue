type Copy = readonly [string, string, string];

export const visitProfiles = {
  church: {
    kind: ['Iglesia de madera · Patrimonio Mundial', 'Wooden church · World Heritage', '木构教堂 · 世界遗产'],
    hours: ['Interior con el comité de capilla local. Recorre el exterior de día y coordina la visita antes de desplazarte.', 'Arrange interior access with the local chapel committee. Visit the exterior in daylight and arrange entry before travelling.', '入内由当地礼拜堂委员会协调。外观建议白天参观，专程入内请在出发前联系。'],
    fee: ['La ruta no tiene una entrada única. Consulta en la iglesia si se pide un aporte para la visita interior.', 'There is no single ticket for the church route. Ask at the church about any contribution for an interior visit.', '教堂游览线路没有统一门票。入内参观是否需要捐助，请向该教堂询问。'],
    tip: ['Empieza en la explanada, da unos pasos hacia un costado y vuelve al pórtico. Durante un oficio, deja libre la entrada y espera a que termine para hacer fotos dentro.', 'Start in the forecourt, move to one side and return to the porch. During a service, keep the entrance clear and wait until it ends to photograph inside.', '先站在教堂前场看全貌，再走几步到侧面，最后回到门廊。遇到礼拜时，让出入口，等仪式结束再考虑入内拍摄。'],
    photo: ["Encuadra de frente desde la explanada y toma después una vista diagonal para incluir el costado. Si hay culto, reserva las fotos para el exterior.", "Frame the front from the forecourt, then take an oblique view that includes the side. During services, take your photos outside.", "先从前场拍正面，再走到斜侧方把侧立面收入画面。礼拜期间在室外拍摄。"],
    faq: ['¿Qué hago si la iglesia está cerrada?', 'What can I do if the church is closed?', '教堂关门时怎么游览？'],
    answer: ['Observa desde el espacio público la torre, el pórtico y el volumen lateral de la nave. Evita pasar cercos o abrir puertas del recinto.', 'From public ground, look at the tower, porch and side of the nave. Stay outside fences and leave gates as you find them.', '从公共区域观察塔楼、门廊和中殿侧立面。请留在围栏外，按现场指示通行。'],
  },
  shore: {
    kind: ['Paseo, mirador o ribera', 'Promenade, lookout or shoreline', '滨水步道、观景点或岸线'],
    hours: ['Recorre el sector exterior con luz de día. En la ribera, planifica el paseo según la marea.', 'Visit the outdoor area in daylight. At the shore, plan the walk around the tide.', '白天游览户外区域，安排岸边步行时留意潮汐。'],
    fee: ['La observación desde el espacio público no requiere entrada. Un servicio de guía o navegación se contrata aparte.', 'Viewing from public ground requires no ticket. Arrange guiding or boat services separately.', '从公共区域观景无需门票。导览或船程需另外安排。'],
    tip: ['Escoge un punto fijo del paseo y vuelve a mirarlo antes de marcharte. La posición del agua, el viento y la luz cambian el encuadre durante la visita.', 'Pick one spot on the promenade and look again before you leave. Water level, wind and light change the view during your visit.', '沿步道先选一个固定观察点，离开前再回望一次。水位、风和光线的变化会让同一角度呈现不同画面。'],
    photo: ["Busca un punto elevado del paseo público. El contraluz destaca los perfiles y la luz lateral deja ver mejor las texturas del agua.", "Find a raised point on the public promenade. Backlighting highlights outlines, while side light reveals texture in the water.", "从略高的公共步道取景。逆光适合拍轮廓，侧光更容易表现水面纹理。"],
    faq: ['¿Cómo puedo acercarme al agua sin salir del paseo?', 'How can I get a closer view of the water from the promenade?', '怎样留在步道上也能看清水边？'],
    answer: ['Usa los miradores o los espacios públicos con vista despejada. Los prismáticos o el zoom permiten seguir los detalles desde tierra firme.', 'Use lookouts or public areas with a clear view. Binoculars or a zoom lens help you pick out details from firm ground.', '选视野开阔的公共观景点，用望远镜或变焦镜头观察岸线细节，脚下保持在稳固地面。'],
  },
  island: {
    kind: ['Isla o poblado insular', 'Island or island settlement', '岛屿或海岛聚落'],
    hours: ['Organiza el recorrido con luz de día y ajusta la visita a la conexión de regreso o a los avisos del acceso.', 'Plan a daylight visit and allow time for the return crossing or posted access restrictions.', '安排白天游览，并根据返程班次或入口通行公告调整停留时间。'],
    fee: ['Pregunta en el embarque por el valor de la ida y vuelta cuando uses transporte marítimo.', 'Ask at the landing for the return fare if your visit involves boat transport.', '如需搭船，在码头询问往返船费。'],
    tip: ['Localiza primero el punto de regreso y guarda el teléfono del operador si viajas en lancha. Recorre los caminos públicos sin atajar por patios.', 'Locate your return point first and keep the boat operator’s number if you are travelling by boat. Follow public paths rather than cutting through yards.', '先确认返程地点。搭船时留好运营方电话，沿公共道路行走，经过民居时绕开私人院落。'],
    photo: ["Empieza con una vista amplia desde el desembarcadero. Al caminar por el pueblo, encuadra desde caminos abiertos al público.", "Start with a wide view from the landing. In the village, frame your shots from paths open to the public.", "先从码头拍一张开阔全景，进村后在开放的公共道路上选机位。"],
    faq: ['¿Qué conviene resolver antes de salir?', 'What should I arrange before setting out?', '出发前先安排什么？'],
    answer: ['Deja resuelto cómo regresar y lleva abrigo para la espera en la orilla. En la isla, usa solo los accesos abiertos al público.', 'Arrange your return and bring a layer for the wait at the shore. On the island, use the access points open to visitors.', '先落实返程，并带一件可在岸边候船时挡风的外套。上岛后走开放的公共通道。'],
  },
  fort: {
    kind: ['Fortificación histórica', 'Historic fortification', '历史防御工事'],
    hours: ['Visita de día y sigue el horario que indique el acceso al recinto.', 'Visit in daylight and follow the hours posted at the entrance.', '建议白天游览，入场按堡区入口公示时间安排。'],
    fee: ['Las condiciones de ingreso se indican en el acceso al recinto.', 'Admission arrangements are shown at the entrance.', '入场安排以堡区入口公布的信息为准。'],
    tip: ['Empieza en el acceso y rodea el recinto por el recorrido permitido. Desde allí, mira primero la bahía y luego la posición de los cañones respecto a la entrada del canal.', 'Start at the entrance and follow the permitted route around the fort. Look towards the bay first, then compare the position of the guns with the channel entrance.', '从入口沿允许通行的路线游览。先看海湾，再观察火炮相对于海峡入口的位置。'],
    photo: ["Desde el sendero autorizado, toma una vista abierta que reúna el muro y el canal. Para los detalles, acércate solo hasta las barreras.", "From the permitted path, take a wide shot with the wall and channel together. For details, approach only as far as the barriers.", "在允许通行的路线上拍一张兼有堡墙和水道的广角照片。拍细节时止步于围栏前。"],
    faq: ['¿Desde dónde se entiende mejor la posición del fuerte?', 'Where can I best read the fort’s position?', '从哪里最容易看懂堡垒的位置？'],
    answer: ['Busca un punto del camino autorizado que reúna muro, pendiente y agua en la misma vista. No hace falta subir a los muros.', 'Find a point on the permitted path where you can see wall, slope and water together. There is no need to climb the walls.', '从允许通行的路线上找一个能同时看到墙体、坡地和水面的角度，在地面就能看清。'],
  },
  venue: {
    kind: ['Equipamiento cultural o mercado', 'Cultural venue or market', '文化场馆或市集'],
    hours: ['Organiza la visita con los horarios que publica el recinto o la atención de sus puestos.', 'Plan around the venue’s published hours or the opening times of its stalls.', '按馆方公布的时间或市集摊位营业情况安排游览。'],
    fee: ['Consulta en el recinto las condiciones de entrada y los servicios que se ofrecen por separado.', 'Check the venue’s admission arrangements and any separately priced services.', '入场方式和另外收费的服务可向场馆询问。'],
    tip: ['Empieza por el acceso principal para ubicar los espacios abiertos ese día. Deja bolsos voluminosos y compras para después del recorrido interior.', 'Start at the main entrance to see which spaces are open that day. Leave bulky bags and purchases until after the interior visit.', '先到正门了解当天开放的区域，带大件物品或购物可以安排在室内参观之后。'],
    photo: ["Fotografía el acceso o el exterior desde un punto que deje paso. Para salas, puestos y personas, pregunta antes de sacar la cámara.", "Photograph the entrance or exterior from a spot that leaves room for others. Ask before taking photos of galleries, stalls or people.", "拍入口或外观时给行人留出通道。拍摄展厅、摊位或人物前先征求同意。"],
    faq: ['¿Cómo aprovecho una visita corta?', 'How can I make the most of a short visit?', '停留时间短，怎么安排？'],
    answer: ['Dedica primero el tiempo al espacio principal y deja el patio, los alrededores o las compras para el final.', 'Spend your time in the main space first and leave the courtyard, surrounding area or shopping until the end.', '先看主要空间，再把庭院、周边散步或购物留到最后。'],
  },
  trail: {
    kind: ['Sendero o área natural', 'Trail or natural area', '步道或自然区域'],
    hours: ['Empieza con luz de día y consulta las aperturas en el acceso o con el operador antes de iniciar el recorrido.', 'Start in daylight and check trail or service openings at the entrance or with the operator before setting off.', '白天出发，并在入口或向运营方确认当天步道或服务开放安排。'],
    fee: ['Consulta la modalidad de acceso y los servicios pagados en el punto de entrada.', 'Check access arrangements and any paid services at the entrance.', '从入口了解入场方式和需另付费用的服务。'],
    tip: ['Lleva abrigo, agua y calzado con suela adherente. Empieza por el tramo abierto más corto y reserva luz de día para el retorno.', 'Bring a layer, water and shoes with good grip. Start with the shortest open section and allow daylight for the return.', '带上外套、饮水和防滑鞋。先走当天开放的较短路线，预留白天时间返程。'],
    photo: ["Para una vista amplia, detente en un punto habilitado del recorrido. Usa el zoom para ver fauna o detalles sin salir de la ruta.", "For a wide shot, stop at a permitted point along the route. Zoom in on wildlife or details without leaving the route.", "拍全景时停在路线允许停留的位置。想拍动物或细节时，用变焦镜头，避免离开规定路线。"],
    faq: ['¿Qué hago si cambia el tiempo durante el paseo?', 'What should I do if the weather changes during the walk?', '走到一半天气变了怎么办？'],
    answer: ['Acorta el paseo por el camino señalizado y vuelve a la entrada. Sigue las instrucciones del personal local si hay restricciones.', 'Shorten the outing by following the marked route back to the entrance. Follow local staff instructions if restrictions are in place.', '沿标记路线缩短行程并返回入口。如现场限制通行，按工作人员指引行动。'],
  },
} satisfies Record<string, Record<string, Copy>>;

type Profile = keyof typeof visitProfiles;

export const profileByPlace: Record<string, Profile> = {
  "casa-museo-francisco-coloane": 'venue',
  "museo-de-dalcahue": 'venue',
  'isla-aucar': 'shore', 'humedal-curaco-de-velez': 'shore', 'feria-artesanal-dalcahue': 'venue',
  'costanera-dalcahue': 'shore', 'isla-mechuque': 'island', 'palafitos-gamboa': 'shore', 'mam-chiloe': 'venue',
  'costanera-chonchi': 'shore', 'parque-nacional-chiloe': 'trail', 'muelle-de-las-almas': 'trail',
  'islotes-de-punihuil': 'trail', 'playa-mar-brava-ancud': 'shore', 'fuerte-san-antonio-ancud': 'fort',
  'castillo-de-agui': 'fort', 'museo-regional-ancud': 'venue',
};

export const visitOverrides: Record<string, { hours?: Copy; fee?: Copy; source?: string }> = {
  "casa-museo-francisco-coloane": { hours: ["El registro publica horarios de viernes y de fin de semana en meses seleccionados. Llega al menos 15 minutos antes del cierre para ver el documental.", "The museum register lists Friday hours and weekend openings in selected months. Arrive at least 15 minutes before closing to watch the documentary.", "博物馆名录列有周五以及部分月份的周末开放时间。想看纪录片，请至少在闭馆前15分钟抵达。"], fee: ["Entrada gratuita.", "Free admission.", "免费入馆。"], source: "https://www.registromuseoschile.cl/663/w3-article-53428.html" },
  "museo-de-dalcahue": { hours: ["Consulta el horario vigente con el museo antes de subir desde la costanera.", "Check the current opening hours with the museum before walking up from the waterfront.", "从滨水区步行前往前，先向博物馆查询当日开放时间。"], fee: ["Entrada gratuita.", "Free admission.", "免费入馆。"], source: "https://www.registromuseoschile.cl/663/w3-article-91203.html" },
  'museo-regional-ancud': {
    hours: ['Martes a jueves de 10:00 a 17:30, viernes hasta las 16:30. Sábados de 10:00 a 16:00 en enero y febrero, y de 10:00 a 14:00 de marzo a diciembre.', 'Tuesday to Thursday 10:00–17:30 and Friday 10:00–16:30. Saturdays 10:00–16:00 in January and February, and 10:00–14:00 from March to December.', '周二至周四 10:00–17:30，周五 10:00–16:30。周六在 1–2 月为 10:00–16:00，3–12 月为 10:00–14:00。'],
    fee: ['Entrada gratuita.', 'Free admission.', '免费入馆。'],
    source: 'https://www.museodeancud.gob.cl/servicios/visitar-el-museo-publico-general',
  },
  'mam-chiloe': {
    hours: ['Organiza la visita con la programación de exposiciones del MAM.', 'Plan your visit around the MAM exhibition programme.', '按 MAM 的展览安排决定到馆时间。'],
    fee: ['El MAM recibe aportes voluntarios de visitantes.', 'The MAM accepts voluntary visitor contributions.', 'MAM 接受游客自愿捐助。'],
    source: 'https://www.mamchiloe.cl/mam/',
  },
  'parque-nacional-chiloe': {
    hours: ['Selecciona la fecha de visita en Pases Parques para ver la apertura y la última hora de ingreso de Cucao–Chanquín.', 'Select your visit date in Pases Parques for the opening hours and last entry at Cucao–Chanquín.', '在 Pases Parques 选择参观日期，查询库考–钱金入口的开放与最晚入园时间。'],
    fee: ['Compra el pase para Cucao–Chanquín en Pases Parques. Selecciona fecha y categoría para ver la tarifa.', 'Buy the Cucao–Chanquín pass through Pases Parques. Select a date and visitor category to view the fare.', '库考–钱金入口在 Pases Parques 售票。选择日期和游客类别即可查看对应票价。'],
    source: 'https://www.pasesparques.cl/es/chiloe-373/parque-nacional-chiloe-3406',
  },
  'islotes-de-punihuil': {
    hours: ['Consulta en la caleta las salidas autorizadas del día. El oleaje y el viento determinan la operación de las lanchas.', 'Ask at the cove for authorised departures that day. Swell and wind determine whether boats operate.', '当天获准出航的班次请在渔湾查看。船只运行取决于海浪和风况。'],
    fee: ['La observación desde la costa no incluye transporte. Contrata la navegación en la caleta.', 'Viewing from shore requires no boat fare. Book boat trips at the cove.', '从岸上观景无需购买船票。出海观赏需在渔湾另订船程。'],
    source: 'https://www.conaf.cl/parque_nacionales/monumento-natural-islotes-de-punihuil/',
  },
  'isla-aucar': {
    hours: ['La observación exterior se hace de día. Para cruzar, sigue los avisos en el acceso de la pasarela.', 'View the island from the shore in daylight. For crossing, follow signs at the footbridge entrance.', '岸边观景安排在白天。需要过桥时，按栈桥入口公告通行。'],
    fee: ['La observación desde la ribera pública no requiere entrada.', 'Viewing from the public shore requires no ticket.', '在公共岸边观景无需门票。'],
  },
  'muelle-de-las-almas': {
    hours: ['Pregunta en el acceso de Punta Pirulil por la última salida al sendero y reserva tiempo para el regreso a pie.', 'Ask at the Punta Pirulil entrance for the last trail entry and allow time to walk back.', '在蓬塔皮鲁里尔入口查看步道最晚放行时间，并预留徒步返回的时间。'],
    fee: ['El acceso de Punta Pirulil informa el precio del tramo de sendero. El pase del Parque Nacional Chiloé corresponde a otra entrada.', 'The Punta Pirulil trailhead lists the trail fee. The Chiloé National Park pass covers a separate entrance.', '步道费用在蓬塔皮鲁里尔入口公示。奇洛埃国家公园门票对应另一处入口。'],
  },
};

export const lodgingByRoute: readonly Copy[] = [
  ['Duerme en Quemchi para seguir hacia Aucar o coordinar una lancha. Elige Dalcahue si al día siguiente quieres cruzar a Quinchao.', 'Stay in Quemchi for Aucar or to arrange a boat. Choose Dalcahue if you plan to cross to Quinchao the next day.', '若下一站是奥卡尔岛或要联系渡船，可住肯奇。次日计划过海到奇瑙岛，可住达尔卡韦。'],
  ['Dalcahue facilita una salida desde la rampa; Achao sirve de base si tu recorrido continúa por Quinchao o hacia Caguach.', 'Dalcahue is convenient for the ferry ramp; Achao is a useful base for continuing around Quinchao or towards Caguach.', '以达尔卡韦为住宿点，次日容易到渡船坡道。继续游览奇瑙岛或前往卡瓜奇，可考虑住阿乔。'],
  ['Castro es una base para combinar el centro, Gamboa y la península de Rilán. Si te alojas en palafitos, confirma el acceso con tu alojamiento.', 'Castro is a base for the centre, Gamboa and the Rilán peninsula. If staying in a stilt house, check access with your host.', '住卡斯特罗，方便串联市中心、甘博阿和里兰半岛。若选择高脚屋住宿，入住前向房东了解入口。'],
  ['Quédate en Chonchi para enlazar con el transbordador de Lemuy. Para empezar temprano los senderos de la costa, busca alojamiento en Cucao.', 'Stay in Chonchi for the Lemuy ferry. For an early start on the coastal trails, look for accommodation in Cucao.', '要接驳莱穆伊渡船可住琼奇。若想上午早点上太平洋海岸步道，可住库考。'],
  ['Ancud sirve de base para el museo, los fuertes y una salida a Puñihuil. Si duermes en la costa, organiza la cena y el regreso antes del anochecer.', 'Ancud is a base for the museum, forts and a trip to Puñihuil. If staying on the coast, arrange dinner and your return before dusk.', '安库德适合安排博物馆、堡垒和普尼维尔一日游。若住海岸，建议天黑前安排好晚餐与返程。'],
];

export const visitHighlights: Record<string, Copy> = {
  "casa-museo-francisco-coloane": ["El palafito junto a la biblioteca pública alberga una muestra sobre el escritor nacido en Quemchi. En el interior, fíjate en cómo los objetos domésticos y el documental sitúan su obra en el paisaje insular.", "The stilt house beside the public library contains an exhibition about the Quemchi-born writer. Inside, look at how household objects and the documentary place his work in its island setting.", "公共图书馆旁的高脚木屋展示这位出生于克姆奇的作家的生平。入馆后，留意生活器物与纪录片怎样把他的作品放回群岛生活的背景中。"],
  "museo-de-dalcahue": ["Una reconstrucción de la dalca ayuda a imaginar cómo se navegaba entre las islas. Las colecciones del museo conectan la vida marítima con los oficios, la agricultura y las creencias chilotas.", "A reconstructed dalca shows how islanders travelled by water. The museum’s collections connect seafaring with Chiloé’s crafts, farming and beliefs.", "馆内复原的达尔卡舟让人看见岛民如何在群岛间往来。馆藏也把航海与奇洛埃的手工艺、农业和信仰联系起来。"],
  "iglesia-de-tenaun": [
    "Colócate en el extremo de la calle para ver juntas las tres torres; desde el lateral se distingue mejor la profundidad del templo.",
    "Stand at the end of the street for all three towers together. Move to the side to read the church’s depth.",
    "站在街道轴线尽端可一次看清三座塔；移到侧面更容易看清教堂纵深。"
  ],
  "iglesia-de-san-juan": [
    "Combina la fachada con un paseo por la ribera pública. Observa cómo la ensenada protegida y el trabajo de la madera conectan pueblo e iglesia.",
    "Pair the façade with a walk along the public shore. The sheltered inlet and local woodworking connect village and church.",
    "看过教堂正面后沿公共岸边散步，留意避风海湾与木工传统怎样把村落和教堂联系起来。"
  ],
  "iglesia-de-dalcahue": [
    "Haz primero la iglesia desde la plaza y baja después a la feria. Así ves cómo cambia el paisaje entre el pórtico y el canal.",
    "Start at the church from the square and then head down to the market to see the change from porch to channel.",
    "先从广场看教堂，再下行到手工艺市场，沿途观察门廊、街道和水道之间的变化。"
  ],
  "iglesia-de-colo": [
    "La explanada es la mejor primera parada. Permite leer el frente de madera en relación con el camino rural sin entrar al recinto.",
    "Start in the forecourt, where the timber front can be seen in its rural setting without entering the church.",
    "先到教堂前场，从外部便可把木构正面与乡间道路一同看清。"
  ],
  "isla-aucar": [
    "El paseo empieza en tierra firme. Usa el extremo continental de la pasarela para reconocer la forma del islote, antes de decidir si el acceso está abierto.",
    "Start on the mainland. The shore end of the footbridge gives a view of the islet before you check whether crossing is open.",
    "从大岛一侧开始游览。站在栈桥陆端即可看出小岛轮廓，再查看现场通行安排。"
  ],
  "humedal-curaco-de-velez": [
    "Dedica la parada a la orilla que queda al descubierto con la marea. Desde la costanera se aprecia sin pisar el fango.",
    "Focus on the shoreline exposed by the tide. The promenade gives you a clear view without stepping into the mud.",
    "把观察重点放在随潮汐露出的岸线。从滨水步道即可看清，脚下无需离开铺装。"
  ],
  "iglesia-de-achao": [
    "Reserva tiempo en la plaza para ver el pórtico de frente. Si entras, mira hacia arriba al recorrer la nave: la madera de la bóveda cambia completamente la percepción del espacio.",
    "Pause in the square for the porch. Inside, look up along the nave: the timber vault changes the way the space feels.",
    "先在广场留一点时间正看门廊。入内后沿中殿抬头观察，木拱顶会改变对建筑高度和纵深的感受。"
  ],
  "iglesia-de-quinchao": [
    "Haz la parada en Villa Quinchao después de Achao. La explanada de este templo permite ver de una sola vez el ancho de su fachada.",
    "Visit Villa Quinchao after Achao. Its open forecourt gives you a view of the entire width of the church façade.",
    "从阿乔继续前往奇瑙村。教堂前场开阔，可一次看到整个正面宽度。"
  ],
  "iglesia-de-caguach": [
    "Piensa la visita desde el desembarcadero: el camino hacia la explanada ayuda a entender cómo llegan los grupos de peregrinos.",
    "Start your visit at the landing. The approach to the forecourt helps explain how groups of pilgrims arrive.",
    "从码头走向教堂前场，可看出朝圣队伍上岸后怎样进入村落。"
  ],
  "iglesia-de-chelin": [
    "En el tramo final, toma el tiempo para mirar la iglesia y el cementerio como un conjunto de ladera desde el camino.",
    "On the final approach, pause on the road to see how the church and cemetery share the hillside.",
    "在最后一段路上停下来，从公共道路看教堂和墓园如何共同坐落在山坡上。"
  ],
  "iglesia-san-francisco-castro": [
    "Cruza la Plaza de Armas para abarcar las dos torres. La posición de la iglesia permite seguir a pie por el centro una vez terminada la visita.",
    "Cross Plaza de Armas to frame both towers. The central location makes it easy to continue your walk through town.",
    "穿过武器广场到对侧，把双塔一起收入视线。参观完可直接步行游览市中心。"
  ],
  "iglesia-de-rilan": [
    "Conviene mirar la torre desde la plaza y la nave desde el lateral. Son los dos ángulos que mejor explican la forma del templo en la península.",
    "Look at the tower from the square and the nave from the side. Together these angles explain the church’s form on the peninsula.",
    "从广场看塔楼，再换到侧面看中殿。这两个角度最容易读懂半岛上这座教堂的构造。"
  ],
  "iglesia-de-nercon": [
    "La secuencia entre explanada, pórtico y nave se ve al caminar hacia la puerta. Si el interior abre, deja el recorrido exterior para la vuelta.",
    "As you approach, notice the forecourt, porch and nave in sequence. If the interior is open, walk around the outside afterwards.",
    "走向教堂正门时，可依次观察前场、门廊和中殿。若当天可以入内，可参观后再绕外侧。"
  ],
  "iglesia-de-chonchi": [
    "La plaza alta es el comienzo natural del paseo; desde la iglesia, calle Centenario conduce hacia el muelle.",
    "The upper square is a natural starting point. From the church, Calle Centenario leads down towards the pier.",
    "高处广场是顺路的起点。从教堂沿百年街下行，可走到码头。"
  ],
  "iglesia-de-vilupulli": [
    "Desde el pórtico fíjate en las uniones de madera. Al retroceder, compara la torre delgada con el cuerpo bajo del templo.",
    "Look at the timber joints at the porch, then step back to compare the slender tower with the low church body.",
    "在门廊旁近看木构接点，再退后比较细高塔楼与低矮教堂主体。"
  ],
  "iglesia-de-ichuac": [
    "Después del transbordador, esta parada permite ver de cerca el contraste entre el frente vertical y la cubierta longitudinal de la nave.",
    "After the ferry crossing, this stop gives you a close look at the contrast between the vertical front and the long nave roof.",
    "搭渡船上岛后，可在伊丘阿克近看竖向立面与纵向中殿屋顶之间的对比。"
  ],
  "iglesia-de-aldachildo": [
    "Toma distancia hacia el camino para apreciar la escala del templo frente a las casas del poblado costero.",
    "Step back towards the road to compare the church’s scale with the nearby houses of the coastal village.",
    "朝道路方向退几步，把教堂与海边村落的民居放在同一视野中比较尺度。"
  ],
  "iglesia-de-detif": [
    "Deja Detif para el extremo sur del recorrido por Lemuy. El espacio abierto permite incluir la cubierta y el paisaje en una misma mirada.",
    "Leave Detif for the southern end of the Lemuy route. The open ground takes in both the roof and the surrounding landscape.",
    "可把德蒂夫排在莱穆伊岛南线尽头。建筑周围开阔，适合同时看屋顶和岛南地景。"
  ],
  "feria-artesanal-dalcahue": [
    "Compara en una primera vuelta cestos y tejidos. En la segunda, pregunta qué fibras usa el artesano y decide qué pieza llevar.",
    "Compare baskets and textiles on a first lap. On the second, ask which fibres the maker uses before choosing a piece.",
    "第一圈先比较篮具和织品，第二圈向摊主问清材料，再决定买哪件。"
  ],
  "costanera-dalcahue": [
    "Camina por el lado peatonal para ver el canal y el embarque. Deja libre la rampa por la que entran y salen vehículos.",
    "Follow the pedestrian side for views of the channel and boarding. Keep clear of the vehicle ramp.",
    "走人行侧观察水道和渡船装卸，把车辆上下船的坡道留给作业。"
  ],
  "isla-mechuque": [
    "Pon el regreso en primer lugar y recorre después el poblado desde el desembarcadero. Los puentes y pilotes se entienden mejor mirando el conjunto desde la ribera.",
    "Arrange your return first, then walk through the village from the landing. The bridges and pilings are easiest to understand from a broad shoreside view.",
    "先落实返程，再从码头步行进村。站在岸边看整体，更容易理解木桥与高脚屋木桩的布局。"
  ],
  "palafitos-gamboa": [
    "Si te interesan los pilotes, ve con marea baja. Si buscas reflejos, elige una marea más alta y encuadra desde el mirador público.",
    "Go at low tide to see the pilings. For reflections, choose a higher tide and frame the houses from the public viewpoint.",
    "想看木桩就选低潮，想拍倒影就选较高潮位。从公共观景点取景。"
  ],
  "mam-chiloe": [
    "Mira primero la exposición que te interese y reserva unos minutos para el exterior: la madera del museo se entiende mejor junto al parque.",
    "See the exhibition you came for first and leave a few minutes for the exterior: the museum’s timber buildings make more sense beside the park.",
    "先看你想看的展览，再留几分钟到外面，结合公园环境观察木构馆舍。"
  ],
  "costanera-chonchi": [
    "Baja desde Centenario y gira en el muelle para mirar de vuelta hacia la plaza. Así se hace visible la pendiente histórica del pueblo.",
    "Walk down from Calle Centenario and turn at the pier to look back towards the square. This angle reveals how the historic town follows the slope.",
    "从百年街下行，到码头回望广场，就能看出老镇如何顺着坡地铺开。"
  ],
  "parque-nacional-chiloe": [
    "Empieza por el acceso Cucao–Chanquín y elige el sendero abierto que encaje con tu tiempo. En el tramo de dunas, nota cómo se abre el paisaje entre el bosque y la costa.",
    "Start at Cucao–Chanquín and choose an open trail that fits your time. On the dunes route, notice how the forest gives way to open coast.",
    "从库考–钱金入口出发，挑选与停留时间相符的开放步道。走到沙丘路段，留意森林怎样过渡到开阔海岸。"
  ],
  "muelle-de-las-almas": [
    "Empieza en Punta Pirulil con tiempo para la vuelta. El mejor encuadre de la obra suele estar antes del extremo de la pasarela, desde el tramo autorizado.",
    "Start at Punta Pirulil with time for the return. Frame the artwork from the permitted trail before the end of the walkway.",
    "从蓬塔皮鲁里尔出发，留足返程时间。在栈道尽头之前的许可步道路段，就可以把作品收入画面。"
  ],
  "islotes-de-punihuil": [
    "Mira primero el mar desde la caleta. Si salen lanchas autorizadas, lleva prismáticos y escucha al patrón antes de acercarte a la borda.",
    "Check the sea from the cove first. If authorised boats are running, bring binoculars and follow the skipper’s directions near the rail.",
    "先在渔湾看海况。当日有获准出航的船时，可带望远镜，靠近船舷前听从船长指示。"
  ],
  "playa-mar-brava-ancud": [
    "Quédate en la parte alta y busca un ángulo paralelo a la orilla para ver las líneas de espuma que entran desde el Pacífico.",
    "Stay on the upper beach and look along the shore to see lines of foam coming in from the Pacific.",
    "留在较高的沙滩，沿平行于岸线的方向观浪，可看出太平洋浪花层层推进。"
  ],
  "fuerte-san-antonio-ancud": [
    "Antes de mirar los cañones, abre la vista hacia la bahía. Su posición resulta más clara al comparar el muro con la entrada de agua.",
    "Look out over the bay before turning to the guns. Compare the wall with the channel approach to see the logic of its position.",
    "先朝海湾远眺，再看火炮。把堡墙和水道入口放在一起观察，能理解这里的布防位置。"
  ],
  "castillo-de-agui": [
    "En la península de Lacuy, recorre el exterior del castillo para ver cómo el muro aprovecha la pendiente y mira hacia la entrada del canal.",
    "On the Lacuy peninsula, walk around the castle to see how the walls make use of the slope and face the channel entrance.",
    "在拉库伊半岛沿堡垒外侧走一段，观察墙体如何利用坡地并面向海峡入口。"
  ],
  "museo-regional-ancud": [
    "Entra por Libertad 370, mira primero las salas de historia insular y deja los torreones del patio para el final.",
    "Enter at Libertad 370, see the island-history galleries first and leave the courtyard turrets until the end.",
    "从 Libertad 370 入馆，先看群岛历史展厅，最后到庭院看角楼。"
  ]
};
