type Translation = readonly [string, string, string];

export const featuredMuseums = ['museo-de-dalcahue', 'casa-museo-francisco-coloane'] as const;

export const museumGuides: Record<string, {
  map: string;
  architecture: Translation;
  tips: Translation;
  photo: Translation;
  walk: Translation;
  question: Translation;
  answer: Translation;
}> = {
  'museo-de-dalcahue': {
    map: 'Museo Histórico Etnográfico Municipal de Dalcahue, Pedro Montt 40, Dalcahue',
    architecture: [
      'La Municipalidad de Dalcahue conserva aquí piezas de navegación, trabajo y vida doméstica. Tras la reapertura de 2026, las terrazas y la pasarela exterior renovada enlazan la visita interior con el entorno del canal.',
      'The Municipality of Dalcahue preserves objects from seafaring, work and home life here. Following the 2026 reopening, the terraces and refurbished exterior walkway connect the galleries with their setting by the channel.',
      '达尔卡韦市政府在这里保存航海、劳作与家庭生活相关的器物。博物馆于2026年重新开放，新增的露台和翻修后的室外步道让参观路线从展厅延伸到海峡边的街区。',
    ],
    tips: [
      'Empieza por la dalca reconstruida. Fíjate en cómo se unen las tablas del casco y busca luego en las salas objetos de otros oficios del archipiélago.',
      'Start with the reconstructed dalca. Look at how its hull planks join, then look for objects from the archipelago’s other trades in the galleries.',
      '先看复原的达尔卡舟，留意船身木板的接合方式，再在展厅里找一找与岛上其他传统行业有关的器物。',
    ],
    photo: [
      'Desde la acera de Pedro Montt, prueba un encuadre oblicuo del acceso para incluir la pasarela. Dentro, consulta si puedes fotografiar la dalca y evita el flash.',
      'From the Pedro Montt pavement, frame the entrance at an angle to include the walkway. Inside, ask whether you can photograph the dalca and leave the flash off.',
      '在佩德罗蒙特街的人行道上斜拍入口，把室外步道纳入画面。入馆后先询问能否拍摄达尔卡舟，拍摄时关闭闪光灯。',
    ],
    walk: [
      'Desde Pedro Montt 40, vuelve a pie a la feria artesanal y termina en la costanera frente al canal. Deja el tramo exterior para después del museo si llueve al llegar.',
      'From Pedro Montt 40, walk back to the craft market and finish on the waterfront facing the channel. If it is raining when you arrive, save the outdoor stretch for after the museum.',
      '从佩德罗蒙特街40号步行返回手工艺市场，再到海峡边的滨水步道。抵达时若在下雨，可以先入馆，把户外路段留到参观之后。',
    ],
    question: ['¿Qué pieza merece una primera parada?', 'Which exhibit should I see first?', '入馆后值得先看哪件展品？'],
    answer: ['La dalca reconstruida permite entender cómo se armaban las embarcaciones que comunicaban las islas.', 'The reconstructed dalca shows how the boats that linked the islands were built.', '复原的达尔卡舟展示了过去往来各岛的船只如何组装。'],
  },
  'casa-museo-francisco-coloane': {
    map: 'Casa Museo Francisco Coloane, Avenida Yungay 22, Quemchi',
    architecture: [
      'En 2010, una minga trasladó por mar esta casa de madera hasta su emplazamiento junto a la biblioteca. Sus pilotes evocan los antiguos palafitos de Quemchi y en las salas se presenta la vida y obra del escritor.',
      'In 2010, a community house move known as a minga brought this timber building by sea to its site beside the library. Its stilts recall Quemchi’s old waterfront houses, and the rooms introduce the writer’s life and work.',
      '2010年，当地居民通过传统的明加协作，把这座木屋从海上搬到图书馆旁。木桩撑起的屋身延续了克姆奇旧时滨水高脚屋的形制，室内展览介绍作家的生平与作品。',
    ],
    tips: [
      'Antes de entrar, observa la vivienda y su relación con el agua desde el espacio público. Pregunta por el documental al llegar para organizar el resto del recorrido.',
      'Before going inside, look at how the house sits beside the water from the public approach. Ask about the documentary on arrival so you can plan the rest of the visit around it.',
      '入馆前先从公共通道观察木屋与水岸的相对位置。抵达后先问纪录片的播放安排，再决定看展和步行的顺序。',
    ],
    photo: [
      'Prueba un encuadre lateral desde el acceso público junto a la biblioteca para que se vean el volumen de madera y los pilotes. Evita apoyarte en la fachada o bloquear la entrada.',
      'From the public approach beside the library, try a side angle that includes the timber house and its stilts. Keep the doorway clear and avoid leaning against the façade.',
      '从图书馆旁的公共通道斜拍，把木屋和下方的木桩一起收入画面。拍摄时给入口留出通道，也避免倚靠木墙。',
    ],
    walk: [
      'En avenida Yungay 22, identifica primero la biblioteca y luego el acceso a la casa museo. Después de la visita, continúa a pie por el sector público de la ribera y mira hacia el canal.',
      'At Avenida Yungay 22, look for the library first and then the house museum entrance. After the visit, continue on foot along the public waterfront and look out over the channel.',
      '到永盖大道22号后，先认准公共图书馆，再找旁边的纪念馆入口。参观结束后，可沿开放的滨水路段步行，眺望海峡。',
    ],
    question: ['¿La casa siempre estuvo junto a la biblioteca?', 'Has the house always stood beside the library?', '这座木屋一直在图书馆旁吗？'],
    answer: ['La comunidad la trasladó por mar en 2010 para celebrar el centenario del nacimiento de Coloane.', 'The community moved it there by sea in 2010 to mark the centenary of Coloane’s birth.', '2010年，为纪念科洛阿内诞辰百年，当地居民把木屋经海路搬到这里。'],
  },
};
