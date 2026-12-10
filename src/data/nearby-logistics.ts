type Translation = readonly [string, string, string];

const quinchaoCrossing: Translation = [
  'Desde la Isla Grande, cruza el canal en la barcaza desde la rampa El Pasaje en Dalcahue hasta Coyumbe. Una vez en la isla Quinchao, continúa por carretera hacia el lugar de la visita y deja margen para el cruce de regreso.',
  'From the main island, take the ferry from El Pasaje in Dalcahue to Coyumbe. Once on Quinchao Island, continue by road to the site and leave time for the return crossing.',
  '从奇洛埃大岛出发，在达尔卡韦的埃尔帕萨赫码头（El Pasaje）搭渡轮到科云韦（Coyumbe）。抵达金乔岛后继续走公路前往景点，并给返程渡轮留出时间。',
];

export const nearbyLogistics: Record<string, Translation> = {
  'humedal-curaco-de-velez': quinchaoCrossing,
  'iglesia-de-achao': quinchaoCrossing,
  'iglesia-de-quinchao': quinchaoCrossing,
  'isla-aucar': [
    'Desde Quemchi, busca el acceso continental de la pasarela de Aucar. Empieza con la vista desde la ribera. Si la pasarela está abierta, cruza y vuelve por el mismo camino.',
    'From Quemchi, head for the mainland entrance to the Aucar footbridge. Start with the view from shore. If the footbridge is open, cross and return the same way.',
    '从克姆奇前往奥卡尔栈桥在大岛一侧的入口，先从岸边观景。栈桥开放时，再沿原桥往返。',
  ],
  'islotes-de-punihuil': [
    'Desde Ancud, viaja por carretera hasta el embarque de Caleta Puñihuil. Allí se organizan las salidas de observación de fauna que operan según el estado del mar.',
    'From Ancud, travel by road to the Caleta Puñihuil boarding point. Wildlife trips leave from the cove when sea conditions permit.',
    '从安库德沿公路前往普尼维尔渔湾的登船点。观赏野生动物的船只从这里出发，班次视海况而定。',
  ],
  'museo-de-dalcahue': [
    'Desde la feria artesanal y la costanera, sigue a pie hasta Pedro Montt 40. Usa la entrada del museo para iniciar la visita interior.',
    'From the craft market and waterfront, walk to Pedro Montt 40. Enter the museum there to begin the indoor visit.',
    '从手工艺市场或滨水区步行到佩德罗蒙特街40号，由博物馆入口开始室内参观。',
  ],
  'casa-museo-francisco-coloane': [
    'Una vez en el centro de Quemchi, camina por avenida Yungay hasta el número 22. La casa museo se encuentra junto a la biblioteca pública.',
    'In central Quemchi, follow Avenida Yungay to number 22. The house museum is beside the public library.',
    '抵达克姆奇镇中心后，沿永盖大道步行到22号。纪念馆就在公共图书馆旁。',
  ],
};
