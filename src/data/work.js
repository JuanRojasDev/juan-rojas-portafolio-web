// ─── Capturas ───
// Generadas desde cada sitio en vivo y optimizadas; viven en el repo para no
// depender de ningún servicio externo.
import licitacionesIa from "../images/work/licitaciones-ia.jpg";
import aitecShot from "../images/work/aitec.jpg";
import snakeMeta from "../images/work/snake-meta.jpg";
import aktua from "../images/work/aktua.jpg";
import unillanos from "../images/work/unillanos.jpg";
import inventioShot from "../images/work/inventio.jpg";
import inventioMobile from "../images/work/inventio-mobile.jpg";
import ganappiShot from "../images/work/ganappi.jpg";
import ganappiMobile from "../images/work/ganappi-mobile.jpg";
import ecoreservasShot from "../images/work/ecoreservas.jpg";
import ecoreservasMobile from "../images/work/ecoreservas-mobile.jpg";
import epmShot from "../images/work/geovisor-epm.jpg";
import cascajalShot from "../images/work/cascajal.jpg";
import manglarPortada from "../images/work/manglar-portada.jpg";
import manglarVisor from "../images/work/manglar-visor.jpg";
import manglarGestion from "../images/work/manglar-gestion.jpg";
import manglarReporte from "../images/work/manglar-reporte.jpg";
import epmMobile from "../images/work/geovisor-epm-mobile.jpg";
import triharShot from "../images/work/trihar.jpg";
import triharMobile from "../images/work/trihar-mobile.jpg";
import neertaShot from "../images/work/neerta.jpg";
import neerta2 from "../images/work/neerta-2.jpg";
import neerta3 from "../images/work/neerta-3.jpg";
import inventio2 from "../images/work/inventio-2.jpg";
import ganappiModulos from "../images/work/ganappi-modulos.jpg";
import ganappiComo from "../images/work/ganappi-como.jpg";
import ganappiPlataforma from "../images/work/ganappi-plataforma.jpg";

// ─── Work — modelo de datos de los case studies ───
// Cada proyecto se renderiza como una página propia en /work/:slug
//
// TODO(Juan): confirmar el rol exacto, el año y los créditos de los proyectos
// nuevos; los textos salen de lo que publica cada sitio.
// TODO(Juan): faltan las capturas. Mientras `gallery` esté vacío, el proyecto
// se muestra con su color de marca.

export const work = [
  {
    // Las cifras salen de la hoja de vida de Juan. El ejemplo es ficticio: no
    // usa pliegos ni nombres de clientes.
    slug: "licitaciones-ia",
    title: "Licitaciones con IA",
    title_en: "AI for public tenders",
    subtitle: { es: "Agentes que leen pliegos y estiman costos", en: "Agents that read tenders and estimate costs" },
    role: { es: "Diseño del flujo, backend & IA", en: "Pipeline design, backend & AI" },
    highlight: {
      es: "Más de 280 capítulos leídos por agentes, con la cita de cada dato",
      en: "280+ chapters read by agents, with a quote behind every fact",
    },
    credits: { es: "Invent.io", en: "Invent.io" },
    location: "Bogotá, Colombia",
    year: "2026",
    accent: "#3246B8",
    liveUrl: "",
    repoUrl: "",
    stack: ["Python", "AWS Lambda", "DynamoDB", "Make AI Agents", "GPT", "Qwen & Llama", "Tesseract OCR", "Playwright", "Slack"],
    categories: ["ml"],
    featured: true,
    intro: {
      es: "Un flujo de agentes de IA que lee pliegos de licitación capítulo por capítulo y estima cuánto cuesta ejecutar el proyecto.",
      en: "A flow of AI agents that reads public tenders chapter by chapter and estimates what the project costs to deliver.",
    },
    body: {
      es: [
        "Lo que define el costo de una licitación está repartido por todo el pliego: el personal que exigen, los plazos, los ensayos, los viajes. Antes de decidir si vale la pena ofertar, alguien tiene que leerlo completo.",
        "Diseñé un flujo de varios agentes que hace esa lectura. Los lectores revisan un capítulo cada uno y entregan los hechos que afectan el costo en JSON, con la cita literal del pliego. Otro agente los reúne y arma el costo de producción. Usan modelos GPT en Make y los coordino desde AWS Lambda con Python.",
        "También construí dos piezas que trabajan sobre las mismas licitaciones: los scrapers que revisan 11 portales de contratación a diario, y un analizador que lee los PDF, incluso escaneados, y compara cada requisito con la experiencia registrada de la empresa. Si el modelo principal falla, responde otro de respaldo.",
      ],
      en: [
        "What drives the cost of a public tender is spread across the whole document: the staff it requires, the deadlines, the lab tests, the travel. Before deciding whether to bid, someone has to read all of it.",
        "I designed a flow of several agents that does that reading. Each reader takes one chapter and returns the facts that affect cost as JSON, with the literal quote from the tender. Another agent brings them together into the production cost. They run on GPT models in Make, and I orchestrate them from AWS Lambda with Python.",
        "I also built two pieces that work on the same tenders: the scrapers that check 11 procurement portals every day, and an analyzer that reads the PDFs, scanned ones included, and compares each requirement with the company's registered experience. If the main model fails, a fallback model answers.",
      ],
    },
    flow: {
      es: {
        figures: [
          { value: "11", label: "portales revisados a diario" },
          { value: "280+", label: "capítulos leídos por agentes" },
          { value: "13", label: "estimaciones de costo entregadas" },
        ],
        title: "Del portal al costo del proyecto",
        steps: [
          { name: "Encontrar", text: "Los scrapers revisan los portales, guardan cada licitación en un mismo formato y avisan al equipo en Slack." },
          { name: "Leer", text: "Cada capítulo del pliego va a un agente lector, que busca solo lo que afecta el costo." },
          { name: "Citar", text: "Cada dato vuelve con la frase exacta del pliego, para que cualquiera pueda comprobarlo." },
          { name: "Estimar", text: "Un agente consolidador reúne los datos de todos los capítulos y arma el costo de producción." },
        ],
        example: {
          sourceTitle: "Lo que dice el pliego",
          before: "El contratista dispondrá del equipo mínimo de trabajo.",
          quote: "Se requieren dos (2) ingenieros de campo con dedicación del 100 % durante cuatro (4) meses.",
          after: "Las hojas de vida se entregarán antes del acta de inicio.",
          outputTitle: "Lo que entrega el agente",
          output: `{
  "tipo": "personal",
  "cargo": "Ingeniero de campo",
  "cantidad": 2,
  "dedicacion": 1.0,
  "meses": 4,
  "cita": "Se requieren dos (2) ingenieros de campo con dedicación del 100 % durante cuatro (4) meses."
}`,
          note: "Ejemplo ilustrativo con datos ficticios.",
        },
      },
      en: {
        figures: [
          { value: "11", label: "portals checked every day" },
          { value: "280+", label: "chapters read by agents" },
          { value: "13", label: "cost estimates delivered" },
        ],
        title: "From the portal to the project cost",
        steps: [
          { name: "Find", text: "The scrapers check the portals, save every tender in one format and alert the team on Slack." },
          { name: "Read", text: "Each chapter goes to a reader agent, which looks only for what affects the cost." },
          { name: "Quote", text: "Every fact comes back with the exact sentence from the tender, so anyone can check it." },
          { name: "Estimate", text: "A consolidator agent brings together the facts from every chapter and builds the production cost." },
        ],
        example: {
          sourceTitle: "What the tender says",
          before: "The contractor shall provide the minimum work team.",
          quote: "Two (2) field engineers are required at 100% dedication for four (4) months.",
          after: "CVs must be submitted before the start date.",
          outputTitle: "What the agent returns",
          output: `{
  "type": "staff",
  "role": "Field engineer",
  "quantity": 2,
  "dedication": 1.0,
  "months": 4,
  "quote": "Two (2) field engineers are required at 100% dedication for four (4) months."
}`,
          note: "Illustrative example with made-up data.",
        },
      },
    },
    gallery: [
      { src: licitacionesIa, alt: "Una frase del pliego convertida en datos con su cita", hero: true },
    ],
  },
  {
    // Repositorio privado de la entidad; el enlace es el sitio de pruebas (demo).
    slug: "manglar",
    title: "El manglar del Atlántico",
    subtitle: { es: "Plataforma geoespacial del manglar", en: "Mangrove geospatial platform" },
    role: { es: "Desarrollo full-stack & SIG", en: "Full-stack & GIS development" },
    highlight: {
      es: "Visor, tablero, trámites y registro comunitario en una plataforma",
      en: "Map viewer, dashboard, permits and community reports in one platform",
    },
    credits: { es: "Proyecto cliente", en: "Client project" },
    location: "Atlántico, Colombia",
    year: "2026",
    accent: "#2F6B4F",
    liveUrl: "https://d3588428c9qnsl.cloudfront.net/",
    repoUrl: "",
    stack: ["PostgreSQL + PostGIS", "GeoServer", "FastAPI", "OpenLayers", "Earth Engine", "PWA"],
    categories: ["web"],
    featured: true,
    intro: {
      es: "La información del manglar del Atlántico en un solo lugar: cómo cambia su cobertura, los permisos para intervenirlo y lo que reporta la comunidad.",
      en: "Everything about the Atlántico mangrove in one place: how its cover changes, the permits to intervene it and what the community reports.",
    },
    body: {
      es: [
        "Una plataforma de información geoespacial sobre el ecosistema de manglar del departamento del Atlántico, con tres flujos: coberturas y dinámica del manglar, permisos de intervención y registro comunitario de su estado.",
        "Construí la plataforma completa: el modelo de datos en PostgreSQL con PostGIS, los servicios WMS/WFS en GeoServer, una API en FastAPI con perfiles, permisos por capa y auditoría, y las interfaces en OpenLayers y JavaScript propio: un visor con comparación de periodos, un tablero de análisis, la gestión de trámites y un formulario comunitario que funciona como app (PWA).",
        "Las coberturas parten de mosaicos Sentinel-2 de 2021 a 2026 procesados en Google Earth Engine. Todo se instala de forma nativa en el servidor de la entidad, sin contenedores ni servicios de pago, con despliegues versionados y pruebas automáticas.",
      ],
      en: [
        "A geospatial information platform for the mangrove ecosystem of the Atlántico department, with three flows: mangrove cover and its change, intervention permits, and community reports on its condition.",
        "I built the whole platform: the PostgreSQL + PostGIS data model, WMS/WFS services on GeoServer, a FastAPI API with roles, per-layer permissions and auditing, and the interfaces in OpenLayers and plain JavaScript: a map viewer that compares periods, an analysis dashboard, permit management and a community form that works as an app (PWA).",
        "Land cover comes from Sentinel-2 mosaics for 2021 to 2026 processed in Google Earth Engine. Everything runs natively on the agency's own server, with no containers or paid services, versioned deployments and automated tests.",
      ],
    },
    gallery: [
      { src: manglarPortada, alt: "Portada de la plataforma El manglar del Atlántico", hero: true },
      {
        bg: "light",
        items: [
          { src: manglarVisor, alt: "Mapa del manglar con capas, mapa base y herramientas", device: "browser" },
        ],
      },
      {
        bg: "accent",
        items: [
          { src: manglarGestion, alt: "Revisión de los reportes comunitarios", device: "laptop" },
          { src: manglarReporte, alt: "Formulario para reportar un hallazgo desde el celular", device: "phone" },
        ],
      },
    ],
  },
  {
    slug: "aitec",
    title: "AITEC",
    subtitle: { es: "Sitio web corporativo", en: "Corporate website" },
    role: { es: "Diseño & Desarrollo", en: "Design & Development" },
    highlight: { es: "Sitio en Next.js con SEO, de cero a presencia digital", en: "Next.js site with SEO, from zero to an online presence" },
    credits: { es: "Cliente: AITEC S.A.S.", en: "Client: AITEC S.A.S." },
    location: "Colombia",
    year: "2026",
    accent: "#0E7C5A",
    liveUrl: "https://aitec.com.co/",
    repoUrl: "",
    stack: ["Next.js", "React", "JavaScript", "CSS", "SEO"],
    categories: ["web"],
    featured: true,
    intro: {
      es: "El sitio corporativo completo de una empresa de soluciones ambientales: identidad, arquitectura de contenido y rendimiento.",
      en: "The complete corporate site for an environmental solutions company: identity, content architecture and performance.",
    },
    body: {
      es: [
        "AITEC llegaba sin presencia digital propia y necesitaba un sitio que comunicara autoridad técnica sin caer en el lenguaje frío del sector industrial.",
        "Construí el sitio completo en Next.js: diseño responsivo, optimización SEO, formularios de contacto integrados y secciones de servicios y productos pensadas para que el equipo comercial pudiera dirigir tráfico a páginas concretas.",
      ],
      en: [
        "AITEC had no digital presence of its own and needed a site that conveyed technical authority without the cold language of the industrial sector.",
        "I built the entire site in Next.js: responsive design, SEO optimization, integrated contact forms, and service and product sections designed so the sales team could drive traffic to specific pages.",
      ],
    },
    gallery: [
      { src: aitecShot, alt: "Home del sitio corporativo de AITEC", hero: true },
    ],
  },
  {
    slug: "inventio",
    title: "Invent.io",
    subtitle: { es: "Plataforma corporativa de software", en: "Software company platform" },
    role: { es: "Diseño & Desarrollo", en: "Design & Development" },
    highlight: { es: "Sitio de una casa de software: sistemas, ArcGIS y apps", en: "Software house site: systems, ArcGIS and apps" },
    credits: { es: "Cliente: Invent.io", en: "Client: Invent.io" },
    location: "Colombia",
    year: "2026",
    accent: "#1D4ED8",
    liveUrl: "https://www.inventio.com.co/",
    repoUrl: "",
    stack: ["React", "JavaScript", "CSS", "SEO"],
    categories: ["web"],
    featured: true,
    intro: {
      es: "El sitio de una casa de software que construye sistemas empresariales, geovisores ArcGIS y aplicaciones nativas.",
      en: "The site of a software house building enterprise systems, ArcGIS geoviewers and native applications.",
    },
    body: {
      es: [
        "Invent.io ofrece desarrollo de sistemas cliente/servidor, portales web, aplicaciones geográficas ArcGIS, apps móviles iOS y Android, integración SOA y planes estratégicos PETI. El reto era ordenar ese catálogo tan amplio sin que el visitante se perdiera.",
        "Estructuré el sitio por servicios, con una ruta de lectura que va de la capacidad general al detalle de cada solución, y una sección de plataformas tecnológicas que respalda la propuesta con lo concreto: ArcGIS, CI/CD con Jenkins y Artifactory, y bases de datos relacionales y no relacionales.",
      ],
      en: [
        "Invent.io offers client/server systems, web portals, ArcGIS geographic applications, iOS and Android apps, SOA integration and PETI strategic plans. The challenge was organising that wide catalogue without losing the visitor.",
        "I structured the site around services, with a reading path that moves from the general capability to each solution's detail, plus a technology section backing the pitch with specifics: ArcGIS, CI/CD with Jenkins and Artifactory, and relational and non-relational databases.",
      ],
    },
    gallery: [
      { src: inventioShot, alt: "Home de Invent.io", hero: true },
      {
        bg: "light",
        items: [
          { src: inventio2, alt: "Portada de Invent.io", device: "monitor" },
        ],
      },
      {
        bg: "accent",
        items: [
          { src: inventioMobile, alt: "Invent.io en movil", device: "phone" },
        ],
      },
    ],
  },
  {
    slug: "ganappi",
    title: "GanAppi",
    subtitle: { es: "Software de gestión ganadera", en: "Livestock management software" },
    role: { es: "Diseño & Desarrollo", en: "Design & Development" },
    highlight: { es: "Producto propio, publicado en Google Play y App Store", en: "Own product, live on Google Play and the App Store" },
    credits: { es: "Producto propio", en: "Own product" },
    location: "Colombia",
    year: "2026",
    accent: "#2E7D32",
    liveUrl: "https://ganappi.com/",
    repoUrl: "",
    stack: ["React", "JavaScript", "CSS", "Android & iOS", "Web"],
    categories: ["web", "mobile"],
    featured: true,
    intro: {
      es: "Potreros, rotación, hato y sanidad en una sola plataforma, pensada para la finca real y no para la hoja de cálculo.",
      en: "Paddocks, rotation, herd and animal health in a single platform, built for the real farm rather than the spreadsheet.",
    },
    body: {
      es: [
        "La ganadería sigue funcionando con hojas sueltas: quién entró a qué potrero, cuánto descansó el pasto, qué animal recibió tratamiento. La información existe, pero no se puede consultar cuando hace falta.",
        "GanAppi organiza esa operación en módulos: control de áreas y ocupación de potreros, entradas, salidas y tiempos de descanso del pastoreo rotacional, inventario del hato con lotes y movimientos, y tareas de sanidad y mantenimiento.",
        "Cada movimiento registrado en campo se convierte en reportes de operación, sostenibilidad y productividad para administradores y asesores.",
      ],
      en: [
        "Cattle ranching still runs on loose sheets: which animals entered which paddock, how long the grass rested, which animal was treated. The information exists, but it cannot be consulted when it is needed.",
        "GanAppi organises that operation into modules: paddock area and occupancy control, entries, exits and rest times for rotational grazing, herd inventory with lots and movements, and health and maintenance tasks.",
        "Every movement recorded in the field becomes operational, sustainability and productivity reporting for managers and advisors.",
      ],
    },
    gallery: [
      { src: ganappiShot, alt: "Portada de GanAppi: Su finca, al día", hero: true },
      {
        bg: "light",
        items: [
          { src: ganappiModulos, alt: "Módulos de GanAppi", device: "monitor" },
        ],
      },
      {
        bg: "accent",
        items: [
          { src: ganappiComo, alt: "Cómo funciona GanAppi", device: "browser" },
        ],
      },
      {
        bg: "light",
        items: [
          { src: ganappiPlataforma, alt: "Una app para el dueño y para el encargado", device: "laptop" },
          { src: ganappiMobile, alt: "GanAppi en el celular", device: "phone" },
        ],
      },
    ],
  },
  {
    slug: "ecoreservas",
    title: "Red de Ecoreservas",
    subtitle: { es: "Visualización territorial para Ecopetrol", en: "Territorial visualisation for Ecopetrol" },
    role: { es: "Desarrollo & Visualización de datos", en: "Development & Data visualisation" },
    highlight: { es: "7 núcleos regionales contados como un recorrido", en: "7 regional hubs told as a journey" },
    credits: { es: "Cliente: Ecopetrol", en: "Client: Ecopetrol" },
    location: "Colombia",
    year: "2026",
    accent: "#00843D",
    liveUrl: "https://dvw8aqhptjkjt.cloudfront.net/red-de-ecoreservas.html",
    repoUrl: "",
    stack: ["JavaScript", "Visualización de datos", "AWS CloudFront"],
    categories: ["web"],
    featured: true,
    intro: {
      es: "La red de ecorreservas de Ecopetrol, designadas en siete núcleos regionales, contada como un recorrido por el territorio.",
      en: "Ecopetrol's network of eco-reserves, designated across seven regional hubs, told as a journey through the territory.",
    },
    body: {
      es: [
        "Un programa de conservación se suele comunicar con un PDF y un mapa estático. El objetivo aquí era que la red de ecorreservas se entendiera de un vistazo: cuántas son, dónde están y qué protege cada núcleo regional.",
        "Desarrollé una pieza de visualización que recorre las ecorreservas designadas en los siete núcleos, con el detalle de cada una accesible desde el propio recorrido.",
      ],
      en: [
        "A conservation programme is usually communicated with a PDF and a static map. The goal here was for the eco-reserve network to be understood at a glance: how many there are, where they are, and what each regional hub protects.",
        "I built a visualisation piece that walks through the eco-reserves designated across the seven hubs, with each one's detail reachable from the journey itself.",
      ],
    },
    gallery: [
      { src: ecoreservasShot, alt: "Red de Ecoreservas de Ecopetrol", hero: true },
      {
        bg: "light",
        items: [
          { src: ecoreservasShot, alt: "Recorrido por la red de ecoreservas", device: "monitor" },
        ],
      },
      {
        bg: "accent",
        items: [
          { src: ecoreservasMobile, alt: "Red de Ecoreservas en movil", device: "phone" },
        ],
      },
    ],
  },
  {
    slug: "geovisor-epm",
    title: "Monitoreo de Fauna",
    subtitle: { es: "Geovisor Hidroituango · EPM", en: "Hidroituango geoviewer · EPM" },
    role: { es: "Desarrollo & Visualización de datos", en: "Development & Data visualisation" },
    highlight: { es: "39 transectos y 23 estaciones de fototrampeo", en: "39 transects and 23 camera-trap stations" },
    credits: { es: "Cliente: Grupo EPM", en: "Client: Grupo EPM" },
    location: "Cañón del Cauca, Colombia",
    year: "2026",
    accent: "#14532D",
    liveUrl: "https://d2qzs8td102d7o.cloudfront.net/expedicion?periodo=2026-09",
    repoUrl: "",
    stack: ["JavaScript", "GIS", "Visualización de datos", "AWS CloudFront"],
    categories: ["web"],
    featured: true,
    intro: {
      es: "Treinta y nueve transectos y veintitrés estaciones de fototrampeo siguiendo felinos silvestres y nutria neotropical en el cañón del Cauca.",
      en: "Thirty-nine transects and twenty-three camera-trap stations tracking wild cats and neotropical otter in the Cauca canyon.",
    },
    body: {
      es: [
        "Entre Ituango y Toledo el Cauca corta un cañón de mil metros de desnivel. El monitoreo de fauna del proyecto Hidroituango recorre ese terreno registrando huellas, heces y rasguños, y dejando cámaras amarradas a la altura del pecho de un ocelote.",
        "El geovisor convierte esos datos de campo en un recorrido: cada transecto con su longitud, su desnivel y sus puntos GPS, y cada estación con sus registros y especies detectadas por franja horaria.",
        "La navegación es el propio scroll: avanzas por el cañón y los datos del tramo se van revelando a medida que subes el filo.",
      ],
      en: [
        "Between Ituango and Toledo the Cauca cuts a canyon a thousand metres deep. The Hidroituango fauna monitoring programme walks that terrain recording tracks, scat and scratches, and leaving cameras tied at the chest height of an ocelot.",
        "The geoviewer turns that field data into a journey: each transect with its length, elevation gain and GPS points, and each station with its records and species detected by time band.",
        "Navigation is the scroll itself: you move along the canyon and each section's data is revealed as you climb the ridge.",
      ],
    },
    gallery: [
      { src: epmShot, alt: "Geovisor de monitoreo de fauna de Hidroituango", hero: true },
      {
        bg: "light",
        items: [
          { src: epmShot, alt: "Recorrido virtual del geovisor", device: "laptop" },
        ],
      },
      {
        bg: "accent",
        items: [
          { src: epmMobile, alt: "Geovisor EPM en movil", device: "phone" },
        ],
      },
    ],
  },
  {
    slug: "trihar",
    title: "TRIHAR",
    subtitle: { es: "Dashboard de hato de cría", en: "Breeding herd dashboard" },
    role: { es: "Desarrollo & Visualización de datos", en: "Development & Data visualisation" },
    credits: { es: "Cliente: Trihar", en: "Client: Trihar" },
    location: "Colombia",
    year: "2026",
    accent: "#7C4A21",
    liveUrl: "https://d31m8xx3s8zm3h.cloudfront.net/",
    repoUrl: "",
    stack: ["React", "Visualización de datos", "3D", "AWS CloudFront"],
    categories: ["web"],
    featured: false,
    intro: {
      es: "El estado de un hato de cría completo —372 animales— con sus alertas, sus tendencias y un potrero en 3D que se puede recorrer.",
      en: "The state of a full breeding herd — 372 animals — with its alerts, trends and a 3D paddock you can walk through.",
    },
    body: {
      es: [
        "Un hato de cría genera indicadores que solo sirven si se leen a tiempo: intervalo entre partos, mortalidad al parto, preñeces confirmadas, animales que pierden peso.",
        "El panel abre con lo urgente —cuántos animales necesitan atención y cuántos son críticos— y desde ahí permite bajar al detalle: hembras paridas, preñez confirmada en palpación, inventario en pie valorizado y tendencias históricas.",
        "El potrero es navegable en 3D: cada animal lleva su orejera, las rojas marcan a los que hay que revisar, y al tocar uno se abre su ficha.",
      ],
      en: [
        "A breeding herd produces indicators that are only useful if read in time: calving interval, calving mortality, confirmed pregnancies, animals losing weight.",
        "The dashboard opens with what is urgent — how many animals need attention and how many are critical — and from there lets you drill down: calved females, pregnancy confirmed by palpation, valued standing inventory and historical trends.",
        "The paddock is navigable in 3D: every animal wears its ear tag, red ones mark those needing review, and tapping one opens its record.",
      ],
    },
    gallery: [
      { src: triharShot, alt: "Dashboard del hato de cria de TRIHAR", hero: true },
      {
        bg: "light",
        items: [
          { src: triharShot, alt: "Panorama del hato", device: "monitor" },
        ],
      },
      {
        bg: "accent",
        items: [
          { src: triharMobile, alt: "TRIHAR en movil", device: "phone" },
        ],
      },
    ],
  },
  {
    slug: "cascajal",
    title: "Geovisor Cascajal",
    subtitle: { es: "Geovisor de un estudio de riesgo costero", en: "Geoviewer for a coastal risk study" },
    role: { es: "Desarrollo web & SIG", en: "Web & GIS development" },
    highlight: {
      es: "302 hectáreas de riesgo costero, consultables en lenguaje natural",
      en: "302 hectares of coastal risk, searchable in plain language",
    },
    credits: { es: "Proyecto cliente", en: "Client project" },
    location: "Buenaventura, Colombia",
    year: "2026",
    accent: "#A45A2A",
    liveUrl: "https://d3o4oqp3v0aouo.cloudfront.net/",
    repoUrl: "",
    // Acceso de demostración que Juan quiere publicar junto al proyecto
    demoCredentials: { user: "Cascajal", password: "validacion" },
    stack: ["GeoServer", "JavaScript", "SQL", "IA", "AWS API Gateway", "AWS CloudFront"],
    categories: ["ml"],
    featured: false,
    intro: {
      es: "Un geovisor web que pone en un solo mapa el estudio de riesgo de la Isla Cascajal, en Buenaventura, y deja consultarlo hasta en lenguaje natural.",
      en: "A web geoviewer that puts the risk study of Cascajal Island, in Buenaventura, on a single map, and lets people query it even in plain language.",
    },
    body: {
      es: [
        "La Isla Cascajal tiene unas 302 hectáreas de terrenos ganados al mar y zonas de bajamar. El estudio analiza ahí tres amenazas: la licuación del suelo, el ascenso del nivel del mar y el tsunami, con cartografía de detalle levantada con LiDAR.",
        "El geovisor reúne esa información y la catastral en un solo lugar: búsqueda por atributos, consultas en SQL y en lenguaje natural con inteligencia artificial, visor 3D, comparación de imágenes en el tiempo, fotografías 360, reportes estadísticos y exportación de mapas en PDF.",
        "Monté el backend de autenticación y consultas sobre AWS API Gateway y publiqué el visor en CloudFront, con las capas servidas desde GeoServer.",
      ],
      en: [
        "Cascajal Island has about 302 hectares of land reclaimed from the sea and tidal flats. The study analyzes three hazards there: soil liquefaction, sea-level rise and tsunami, with detailed LiDAR mapping.",
        "The geoviewer brings that data and the cadastral layers together: attribute search, SQL and plain-language AI queries, a 3D viewer, image comparison over time, 360° photos, statistical reports and PDF map export.",
        "I built the authentication and query backend on AWS API Gateway and published the viewer on CloudFront, with layers served from GeoServer.",
      ],
    },
    gallery: [
      {
        src: cascajalShot,
        alt: "Geovisor con la imagen satelital de la Isla Cascajal, en Buenaventura",
        hero: true,
      },
    ],
  },
  {
    slug: "neerta",
    title: "Neerta",
    subtitle: { es: "Operaciones y transporte empresarial", en: "Operations and corporate transport" },
    role: { es: "Diseño & Desarrollo", en: "Design & Development" },
    credits: { es: "Cliente: Neerta", en: "Client: Neerta" },
    location: "Bogotá, D.C — Colombia",
    year: "2026",
    accent: "#0F3D3E",
    liveUrl: "https://www.neerta.com/",
    repoUrl: "",
    stack: ["React", "JavaScript", "CSS", "SEO"],
    categories: ["web"],
    featured: false,
    intro: {
      es: "Gestión confiable para operaciones que producen valor: transporte empresarial con trazabilidad y vehículos propios.",
      en: "Reliable management for operations that produce value: corporate transport with traceability and an own fleet.",
    },
    body: {
      es: [
        "Neerta alquila vehículos —camionetas, sobre todo— para apoyar la ejecución de contratos y operaciones empresariales, con experiencia probada en el Aeropuerto El Dorado y el Aeropuerto de Cartagena.",
        "El sitio ordena los servicios por línea de operación y apoya la propuesta en lo que diferencia a la empresa: coordinación operativa del servicio, trazabilidad, seguimiento y flota propia.",
      ],
      en: [
        "Neerta rents vehicles — pickups, mainly — to support the execution of corporate contracts and operations, with proven experience at El Dorado and Cartagena airports.",
        "The site organises services by operational line and backs the pitch with what sets the company apart: operational coordination, traceability, tracking and an own fleet.",
      ],
    },
    gallery: [
      { src: neertaShot, alt: "Home de Neerta", hero: true },
      {
        bg: "light",
        items: [
          { src: neerta2, alt: "Servicios de Neerta", device: "monitor" },
        ],
      },
      {
        bg: "accent",
        items: [
          { src: neerta3, alt: "Operacion de Neerta", device: "browser" },
        ],
      },
    ],
  },
  {
    slug: "snake-meta",
    title: "Snake Meta",
    subtitle: { es: "App de identificación de serpientes", en: "Snake identification app" },
    role: { es: "Desarrollo móvil & Backend", en: "Mobile & Backend Development" },
    credits: { es: "Universidad de los Llanos", en: "Universidad de los Llanos" },
    location: "Meta, Colombia",
    year: "2024",
    accent: "#2F5D3A",
    liveUrl: "https://drive.google.com/file/d/1_r6n5F9CfS1D_fHqH1YTVAttY6iJlGXn/view?usp=sharing",
    repoUrl: "https://github.com/JuanRojasDev/Snake-Meta/tree/main",
    stack: ["Flutter", "Python", "FastAPI", "SQLAlchemy", "Firebase", "Google Maps"],
    categories: ["mobile"],
    featured: false,
    intro: {
      es: "Una app para prevenir, informar y preservar las especies de serpientes del Meta, con georreferenciación de avistamientos.",
      en: "An app to prevent, inform and preserve the snake species of Meta, with sighting georeferencing.",
    },
    body: {
      es: [
        "En el Meta, el accidente ofídico se trata tarde porque nadie sabe qué especie mordió. La información existe, pero vive en documentos que nadie consulta en el campo.",
        "Construí una app en Flutter con arquitectura MVVM y Live Data, respaldada por una API en FastAPI que guarda la taxonomía, los datos y la información de cada especie del departamento.",
        "Integré la API de Google Maps para georreferenciar cada avistamiento en la base de datos local del usuario, de modo que la app funciona también sin señal — el escenario real de uso.",
      ],
      en: [
        "In Meta, snakebites are treated late because nobody knows which species bit. The information exists, but it lives in documents nobody reads in the field.",
        "I built a Flutter app with MVVM architecture and Live Data, backed by a FastAPI service storing the taxonomy, data and information for every species in the region.",
        "I integrated the Google Maps API to georeference each sighting in the user local database, so the app works offline too — the real usage scenario.",
      ],
    },
    gallery: [
      {
        src: snakeMeta,
        alt: "App Snake Meta en dos celulares",
        hero: true,
      },
    ],
  },
  {
    slug: "aktua",
    title: "Aktua",
    subtitle: { es: "Comunidades de barrio", en: "Neighborhood communities" },
    role: { es: "Backend & Arquitectura", en: "Backend & Architecture" },
    credits: { es: "Con Camila Santacruz", en: "With Camila Santacruz" },
    location: "Colombia",
    year: "2024",
    accent: "#B4472E",
    liveUrl: "https://cloud.protopie.io/p/9e25b9516ea6b9c252f5179d",
    repoUrl: "https://github.com/Aktua-co",
    stack: ["Flutter", "Python", "FastAPI", "PostgreSQL", "Docker", "JWT"],
    categories: ["mobile"],
    featured: false,
    intro: {
      es: "Una PWA construida en Scrum para crear comunidades de barrio unidas, seguras y colaborativas.",
      en: "A PWA built in Scrum to create united, safe and collaborative neighborhood communities.",
    },
    body: {
      es: [
        "Desarrollamos una PWA bajo marco Scrum con el objetivo de fomentar comunidades de vecinos conectadas.",
        "Del lado del servidor levanté los servicios de publicaciones, comentarios y calificaciones con FastAPI, Uvicorn y Poetry, con SQLAlchemy sobre PostgreSQL, y dockericé el proyecto para hacerlo multiplataforma.",
        "La aplicación móvil se construyó en Flutter, compatible con iOS y Android desde una sola base de código.",
      ],
      en: [
        "We developed a PWA under a Scrum framework aimed at fostering connected neighborhood communities.",
        "On the server side I built the posts, comments and ratings services with FastAPI, Uvicorn and Poetry, using SQLAlchemy over PostgreSQL, and dockerized the project to make it cross-platform.",
        "The mobile app was built in Flutter, compatible with iOS and Android from a single codebase.",
      ],
    },
    gallery: [
      {
        src: aktua,
        alt: "App Aktua en dos celulares",
        hero: true,
      },
    ],
  },
  {
    slug: "unillanos",
    title: "Unillanos",
    subtitle: { es: "Landing de agradecimientos", en: "Acknowledgments landing" },
    role: { es: "Diseño & Desarrollo", en: "Design & Development" },
    credits: { es: "Universidad de los Llanos", en: "Universidad de los Llanos" },
    location: "Meta, Colombia",
    year: "2024",
    accent: "#8A6B1F",
    liveUrl: "https://acknowledgment-c1.vercel.app/",
    repoUrl: "https://github.com/JuanRojasDev/landing-page-unillanos",
    stack: ["Astro", "Tailwind CSS", "Material UI", "JavaScript"],
    categories: ["web"],
    featured: false,
    intro: {
      es: "Una landing de agradecimientos para la graduación, bilingüe y con carrusel de la cohorte.",
      en: "A graduation acknowledgments landing page, bilingual and with a cohort carousel.",
    },
    body: {
      es: [
        "Diseñé y desarrollé en Astro y Tailwind una página dedicada a los agradecimientos de graduación de mis compañeros de estudio.",
        "El discurso se puede leer en español e inglés, y un carrusel recorre las fotos de quienes se graduaban.",
      ],
      en: [
        "I designed and built a page in Astro and Tailwind dedicated to my classmates graduation acknowledgments.",
        "The speech can be read in Spanish and English, and a carousel runs through photos of the graduating cohort.",
      ],
    },
    gallery: [
      {
        src: unillanos,
        alt: "Landing de agradecimientos de Unillanos",
        hero: true,
      },
    ],
  },
];

export const featuredWork = work.filter((p) => p.featured);

/* Algunos proyectos tienen nombre propio en ingles */
export const titleOf = (project, language) =>
  (language === "en" && project.title_en) || project.title;

export const getWork = (slug) => work.find((p) => p.slug === slug);

export const getNextWork = (slug) => {
  const i = work.findIndex((p) => p.slug === slug);
  return work[(i + 1) % work.length];
};
