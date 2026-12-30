const visitorData = {
  "paises": [
    {
      "pais": "Argentina",
      "llegadas": 2856441,
      "var": "+36,8%",
      "part": "47,6%"
    },
    {
      "pais": "Brasil",
      "llegadas": 681649,
      "var": "-13,4%",
      "part": "11,4%"
    },
    {
      "pais": "Bolivia",
      "llegadas": 562729,
      "var": "+20,1%",
      "part": "9,4%"
    },
    {
      "pais": "Perú",
      "llegadas": 352353,
      "var": "-3,6%",
      "part": "5,9%"
    },
    {
      "pais": "Estados Unidos",
      "llegadas": 250460,
      "var": "-0,4%",
      "part": "4,2%"
    },
    {
      "pais": "Colombia",
      "llegadas": 149592,
      "var": "-8,6%",
      "part": "2,5%"
    },
    {
      "pais": "España",
      "llegadas": 80821,
      "var": "+7,7%",
      "part": "1,3%"
    }
  ],
  "arquetipos": [
    {
      "id": "A1",
      "nombre": "Explorador de Naturaleza Épica",
      "desc": "Paisajes únicos, aventura y experiencias transformadoras (Patagonia, Atacama, parques).",
      "mercados": [
        "Estados Unidos",
        "Alemania",
        "Francia",
        "España",
        "Australia/Reino Unido"
      ],
      "perfil": "Adultos 28–60, parejas o amigos, ingreso medio-alto/alto. Viaja independiente o en grupos pequeños; planifica con anticipación.",
      "dato": "El 38 % de las motivaciones del mercado español corresponde a naturaleza y paisaje. El informe de Estados Unidos registra 14 noches y US$ 1.499 de gasto promedio por viaje.",
      "emp": {
        "piensa": [
          "Quiero vivir algo auténtico e irrepetible",
          "La naturaleza me recarga",
          "Me importa viajar con propósito"
        ],
        "ve": [
          "Torres del Paine, Atacama, cielos limpios",
          "Fotos/reels de paisajes extremos",
          "Rutas y parques en mapas"
        ],
        "oye": [
          "‘Chile es seguro y diverso’",
          "Reviews de trekkers y agencias outdoor",
          "Alertas de clima y estado de rutas"
        ],
        "dice": [
          "Planifica con meses de anticipación",
          "Reserva tours/parques online",
          "Combina Santiago + naturaleza"
        ],
        "dolores": [
          "Distancias y traslados internos largos",
          "Costos altos en destinos remotos",
          "Clima incierto y disponibilidad en alta temporada"
        ],
        "ganancias": [
          "Paisajes icónicos de clase mundial",
          "Sensación de logro y aventura",
          "Buena infraestructura en destinos clave"
        ]
      }
    },
    {
      "id": "A2",
      "nombre": "Cultural-Gastronómico Urbano",
      "desc": "Ciudad, cultura, vino y gastronomía; barrios patrimoniales y vida local.",
      "mercados": [
        "España",
        "Estados Unidos",
        "Brasil",
        "Colombia",
        "Europa"
      ],
      "perfil": "25–55 años, parejas/solos/amigos. Busca experiencias auténticas, buena comida y cultura.",
      "dato": "En el mercado español, el enoturismo y la gastronomía representan el 21 % de las motivaciones, la cultura y el patrimonio el 17 % y las escapadas urbanas y la cultura contemporánea el 11 %.",
      "emp": {
        "piensa": [
          "Quiero conocer la identidad local",
          "Busco buena comida y vino",
          "Prefiero experiencias auténticas"
        ],
        "ve": [
          "Valparaíso, Santiago, viñedos, museos",
          "Oferta gastronómica y festivales",
          "Street art y barrios patrimoniales"
        ],
        "oye": [
          "‘El vino chileno es imperdible’",
          "Recomendaciones de restaurantes",
          "Consejos de locales y amigos"
        ],
        "dice": [
          "Reserva tours de vino y restaurantes",
          "Camina la ciudad y usa apps",
          "Comparte experiencias en redes"
        ],
        "dolores": [
          "Información desigual en otros idiomas",
          "Percepción de inseguridad en algunas zonas",
          "Tiempos de traslado ciudad–valle"
        ],
        "ganancias": [
          "Vinos y gastronomía premiados",
          "Patrimonio y vida urbana vibrante",
          "Conectividad aérea a Santiago"
        ]
      }
    },
    {
      "id": "A3",
      "nombre": "Nieve & Familia Activa",
      "desc": "Invierno, centros de esquí, deporte y tiempo en familia.",
      "mercados": [
        "Brasil",
        "Argentina",
        "Estados Unidos",
        "Venezuela",
        "Colombia"
      ],
      "perfil": "Familias y adultos 30–44, grupos de amigos/familia. Gasto alto en experiencia de montaña.",
      "dato": "En la encuesta de nieve de 2025, Brasil y Argentina representaron el 37 % y el 25 % de los visitantes internacionales, respectivamente. El 43 % reservó en la web del centro.",
      "emp": {
        "piensa": [
          "Quiero que la familia disfrute segura",
          "La nieve es el viaje del año",
          "Busco buena experiencia por el precio"
        ],
        "ve": [
          "Centros de esquí cordilleranos",
          "Estado de nieve/clima",
          "Paquetes y clases para familia"
        ],
        "oye": [
          "Recomendaciones de otros viajeros",
          "Influencers y redes",
          "Alertas de caminos/cadenas"
        ],
        "dice": [
          "Compra pases online",
          "Arrienda equipo",
          "Combina nieve con Santiago"
        ],
        "dolores": [
          "Congestión y cadenas en ruta de montaña",
          "Costo de tickets/alojamiento/equipo",
          "Dependencia del clima",
          "Cupos limitados en peak"
        ],
        "ganancias": [
          "Nieve de calidad cerca de Santiago",
          "Recuerdo familiar memorable",
          "Servicios y paisajes cordilleranos"
        ]
      }
    },
    {
      "id": "A4",
      "nombre": "Descanso & Bienestar Escénico",
      "desc": "Desconexión, termas, lagos, rutas lentas y confort en naturaleza.",
      "mercados": [
        "Brasil",
        "Estados Unidos",
        "Europa",
        "Argentina"
      ],
      "perfil": "Parejas y familias multigeneracionales 35–65. Valora confort, seguridad y ritmo tranquilo.",
      "dato": "El informe de SERNATUR sobre Estados Unidos identifica el bienestar y la naturaleza entre las motivaciones para viajar a Chile.",
      "emp": {
        "piensa": [
          "Necesito desconectarme",
          "Quiero calma y paisaje",
          "Valoro comodidad y seguridad"
        ],
        "ve": [
          "Lagos, termas, Chiloé, sur verde",
          "Alojamientos con vista",
          "Rutas escénicas"
        ],
        "oye": [
          "‘El sur de Chile es mágico’",
          "Recomendaciones slow travel",
          "Opiniones sobre clima"
        ],
        "dice": [
          "Busca paquetes alojamiento+experiencias",
          "Viaja en temporada media",
          "Prioriza descanso sobre agenda intensa"
        ],
        "dolores": [
          "Clima impredecible",
          "Conectividad terrestre/aérea limitada en sur",
          "Información turística fragmentada"
        ],
        "ganancias": [
          "Desconexión real",
          "Hospitalidad local",
          "Paisajes/termas y bienestar"
        ]
      }
    },
    {
      "id": "A5",
      "nombre": "Escapador Regional Conectado",
      "desc": "Escapada cercana desde países vecinos; precio y facilidad mandan.",
      "mercados": [
        "Argentina",
        "Bolivia",
        "Perú",
        "Colombia"
      ],
      "perfil": "18–50 años, familias/parejas/grupos. Presupuesto medio, estadías cortas/medias, viaje terrestre o aéreo corto.",
      "dato": "Argentina aportó el 47,6 % de las llegadas de 2025. De enero a agosto de 2026, las llegadas desde Argentina cayeron un 41 % frente al mismo período de 2025.",
      "emp": {
        "piensa": [
          "Quiero una escapada fácil y cercana",
          "Cuido el presupuesto",
          "Quiero aprovechar el viaje al máximo"
        ],
        "ve": [
          "Playas, ciudades, nieve y familia",
          "Tipo de cambio y precios",
          "Opciones de bus/auto/vuelo"
        ],
        "oye": [
          "‘Chile está caro/barato según cambio’",
          "Experiencias de frontera",
          "Promociones y ofertas"
        ],
        "dice": [
          "Compara precios antes de salir",
          "Cruza por tierra o compra low cost",
          "Combina visita familiar + turismo"
        ],
        "dolores": [
          "Tipo de cambio desfavorable",
          "Filas/congestión en pasos fronterizos",
          "Percepción de costos altos"
        ],
        "ganancias": [
          "Destino cercano y conocido",
          "Diversidad de paisajes",
          "Posibilidad de viajar más seguido"
        ]
      }
    }
  ],
  "combos": [
    {
      "ids": [
        "A1",
        "A2"
      ],
      "nombre": "Explorador cultural",
      "texto": "Combina los barrios y la gastronomía de Santiago con una ruta por Atacama o la Patagonia."
    },
    {
      "ids": [
        "A3",
        "A2"
      ],
      "nombre": "Nieve + urbano",
      "texto": "Esquí en cordillera y días urbanos/gastronómicos en Santiago."
    },
    {
      "ids": [
        "A1",
        "A4"
      ],
      "nombre": "Naturaleza total",
      "texto": "Aventura en parques y descanso escénico en lagos/termas."
    },
    {
      "ids": [
        "A5",
        "A3"
      ],
      "nombre": "Escapada regional de invierno",
      "texto": "Una escapada desde un país vecino para disfrutar de la nieve y pasar unos días en la cordillera."
    },
    {
      "ids": [
        "A2",
        "A4"
      ],
      "nombre": "Cultura slow",
      "texto": "Vino, cultura y descanso en paisajes."
    },
    {
      "ids": [
        "A1",
        "A2",
        "A4"
      ],
      "nombre": "Gran viaje a Chile",
      "texto": "Itinerario largo: íconos naturales + cultura + bienestar."
    }
  ]
};

const questions = [
  ['piensa', '¿Qué piensa y siente?'],
  ['ve', '¿Qué ve?'],
  ['oye', '¿Qué oye?'],
  ['dice', '¿Qué dice y hace?'],
  ['dolores', '¿Qué le dificulta el viaje?'],
  ['ganancias', '¿Qué espera encontrar?'],
];
const sources = {
  arrivals: 'https://www.sernatur.cl/chile-supera-los-6-millones-de-turistas-extranjeros-en-2025-la-mejor-cifra-desde-2017-y-el-mayor-registro-pospandemia/',
  series: 'https://www.subturismo.gob.cl/estadisticas-y-estudios/estadisticas-de-la-demanda/turismo-receptivo/llegadas-de-turistas-extranjeros-al-pais/',
  us: 'https://www.sernatur.cl/wp-content/uploads/2025/10/EE.UU-Chile-Travel-Market-Report-2025.pdf',
  spain: 'https://www.sernatur.cl/wp-content/uploads/2026/05/ESPANA-Chile-Travel-Market-Report-2026.pdf',
  snow: 'https://fedetur.cl/estudio-duoc-uc-fedetur-aceski-confirma-liderazgo-de-turistas-brasilenos-y-argentinos-en-temporada-de-nieve/',
};
const evidence = [sources.us, sources.spain, sources.snow, sources.us, sources.series];
const { arquetipos, combos, paises } = visitorData;


const buttons = [...document.querySelectorAll('[data-id]')];
const get = id => document.getElementById(id);
const selected = new Set(['A1']);
function element(name, text) {
  const node = document.createElement(name);
  node.textContent = text;
  return node;
}
function render() {
  const profiles = arquetipos.filter(item => selected.has(item.id));
  const match = combos.find(combo => combo.ids.length === selected.size && combo.ids.every(id => selected.has(id)));
  buttons.forEach(button => button.setAttribute('aria-pressed', selected.has(button.dataset.id)));
  get('clear').disabled = !selected.size;
  get('details').hidden = !selected.size;
  get('title').textContent = match?.nombre ?? (profiles.length === 1 ? profiles[0].nombre : profiles.length ? 'Perfil combinado' : 'Elige un perfil para comenzar');
  get('description').textContent = match?.texto ?? profiles.map(item => item.desc).join(' ');
  if (!profiles.length) return;
  const sections = questions.map(([key, label]) => {
    const article = document.createElement('article');
    const list = document.createElement('ul');
    const items = [...new Set(profiles.flatMap(profile => profile.emp[key]))].slice(0,6);
    list.append(...items.map(item => element('li', item)));
    article.append(element('h3', label), list);
    return article;
  });
  document.querySelector('.profiles-grid').replaceChildren(...sections);
  get('markets').textContent = [...new Set(profiles.flatMap(profile => profile.mercados))].join(', ') + '.';
  get('evidence').replaceChildren(...profiles.map(profile => {
    const row = document.createElement('div');
    row.className = 'profiles-evidence';
    const detail = document.createElement('div');
    const text = element('p', profile.dato + ' ');
    const link = element('a', profile.id === 'A1' ? 'Estados Unidos' : 'Consultar fuente');
    link.href = evidence[arquetipos.indexOf(profile)];
    if (profile.id === 'A1') {
      const spain = element('a', 'España');
      spain.href = sources.spain;
      text.append(spain);
    }
    text.append(link);
    detail.append(element('p',profile.perfil), text);
    row.dataset.id = profile.id;
    const heading = element('h3', profile.nombre);
    const portrait = document.createElement('span');
    portrait.className = 'profiles-art';
    portrait.setAttribute('aria-hidden', 'true');
    heading.prepend(portrait);
    row.append(heading, detail);
    return row;
  }));
}
buttons.forEach(button => button.addEventListener('click', () => {
  const id = button.dataset.id;
  if (selected.has(id)) selected.delete(id);
  else selected.add(id);
  render();
}));
get('clear').onclick = () => { selected.clear(); render(); };
get('example').onclick = () => { selected.clear(); selected.add('A1'); selected.add('A2'); render(); };
for (const item of paises) {
  const row = document.createElement('tr');
  const country = element('th', item.pais);
  country.scope = 'row';
  row.append(country, element('td',item.llegadas.toLocaleString('es-CL')), element('td',item.var), element('td',item.part));
  document.querySelector('tbody').append(row);
}
render();

