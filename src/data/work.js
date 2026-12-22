// ─── Capturas ───
// Generadas desde cada sitio en vivo y optimizadas; viven en el repo para no
// depender de ningún servicio externo.
import licitPortada from "../images/work/licitaciones/licit-portada.jpg";
import licitPortales from "../images/work/licitaciones/licit-portales.jpg";
import licitReacciones from "../images/work/licitaciones/licit-reacciones.jpg";
import licitAnalisis from "../images/work/licitaciones/licit-analisis.jpg";
import licitContraste from "../images/work/licitaciones/licit-contraste.jpg";
import licitLector from "../images/work/licitaciones/licit-lector.jpg";
import licitAntes from "../images/work/licitaciones/licit-antes.jpg";
import licitDespues from "../images/work/licitaciones/licit-despues.jpg";
import licitFlujo from "../images/work/licitaciones/licit-flujo.jpg";
import licitSupuestos from "../images/work/licitaciones/licit-supuestos.jpg";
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
    // Cifras al 21 de diciembre de 2026, tomadas de DynamoDB y del historial de
    // Make. El mensaje de Slack es de un proceso publico ya cerrado.
    slug: "licitaciones-ia",
    title: "Licitaciones con IA",
    title_en: "AI for public tenders",
    subtitle: { es: "Agentes que leen pliegos y estiman costos", en: "Agents that read tenders and estimate costs" },
    role: { es: "Diseño del flujo, backend & IA", en: "Pipeline design, backend & AI" },
    highlight: {
      es: "69 capítulos leídos y un costo armado en 3 min 49 s",
      en: "69 chapters read and a cost drafted in 3 min 49 s",
    },
    credits: { es: "Invent.io", en: "Invent.io" },
    location: "Bogotá, Colombia",
    year: "2026",
    accent: "#3246B8",
    liveUrl: "",
    repoUrl: "",
    stack: ["Python", "AWS Lambda", "DynamoDB", "S3", "Make AI Agents", "GPT", "Qwen & Llama", "Tesseract OCR", "Playwright", "Next.js", "Slack"],
    categories: ["ml"],
    featured: true,
    intro: {
      es: "Un sistema que busca oportunidades en diez portales, las lleva a Slack, lee los pliegos y prepara el costo. El equipo decide en cada paso.",
      en: "A system that finds opportunities on ten portals, brings them to Slack, reads the tenders and drafts the cost. The team decides at every step.",
    },
    body: {
      es: [
        "Las oportunidades están repartidas en muchos portales. Cada una trae un pliego largo, requisitos distintos y una fecha de cierre. El equipo necesitaba saber pronto cuáles valían la pena.",
        "Diseñé un flujo que busca en diez portales, lleva lo nuevo a Slack, lee los pliegos y prepara el costo de producción. Un agente lee cada capítulo, hasta cinco a la vez, y otro reúne los hechos y arma el cuadro. Si un capítulo falla, los demás siguen.",
        "La IA lee, resume y propone. Las personas eligen, revisan y presentan la oferta.",
      ],
      en: [
        "Opportunities are spread across many portals. Each one comes with a long document, its own requirements and a closing date. The team needed to know early which ones were worth it.",
        "I designed a flow that searches ten portals, brings what is new to Slack, reads the tenders and drafts the production cost. One agent reads each chapter, up to five at a time, and another gathers the facts and builds the table. If a chapter fails, the rest carry on.",
        "The AI reads, summarizes and proposes. People choose, review and submit the bid.",
      ],
    },
    flow: {
      es: {
        labels: { zoom: "Ampliar", close: "Cerrar" },
        figures: [
          { value: "59.713", label: "oportunidades registradas" },
          { value: "10", label: "portales en la búsqueda principal" },
          { value: "69", label: "capítulos leídos en 3 min 49 s" },
        ],
        figuresNote: "Datos al 21 de diciembre de 2026. La lectura es de una ejecución del 26 de noviembre, y el tiempo incluye armar el borrador del costo, que queda listo para que una persona lo revise.",
        title: "Del portal a la oferta",
        steps: [
          {
            name: "Encontrar",
            text: "A las 6:00 a. m. el sistema consulta los portales y guarda lo nuevo en una sola base. Si un portal falla, sigue con los demás.",
            shot: { src: licitPortales, w: 1240, h: 505, alt: "Flujo en Make que consulta los portales uno tras otro; cada uno tiene un salto si falla" },
            caption: "Parte del flujo real en Make. Los círculos verdes saltan el portal que falle.",
          },
          {
            name: "Decidir en Slack",
            text: "A las 8:00 a. m. las oportunidades llegan a Slack. El equipo reacciona al mensaje y el sistema hace el resto.",
            shot: { src: licitReacciones, w: 700, h: 505, alt: "Flujo ramificado que actúa según la reacción del equipo en Slack" },
            caption: "El flujo que responde a las reacciones. Cada rama es una decisión posible.",
            message: {
              fields: [
                ["Portal", "SECOP"],
                ["Entidad", "Gobernación Norte de Santander"],
                ["Título", "Reforestación y aislamiento (Fase de Selección)"],
                ["Objeto", "Recuperación y sostenibilidad de las funciones ecosistémicas del departamento a través de la reforestación y aislamiento de zonas específicas en Norte de Santander"],
                ["Referencia", "LP-SMARNS-03227-2026"],
                ["Cuantía", "2.699.877.551 COP"],
                ["Termina", "08-Oct-2026 08:00"],
              ],
              reactions: ["👍 Abre el estudio, crea la carpeta y agenda el cierre", "❌ La descarta"],
              note: "Recreación a partir de un mensaje real, de un proceso público que ya cerró.",
            },
          },
          {
            name: "Leer el pliego",
            text: "Los agentes extraen la experiencia exigida, los indicadores financieros y los entregables. Cuando el documento no trae un dato, lo dicen.",
            shot: { src: licitAnalisis, w: 1240, h: 505, alt: "Flujo con agentes que leen los documentos y publican el análisis en Slack" },
            caption: "El flujo que analiza la experiencia y el alcance.",
            quote: {
              text: "«…basándome en la información disponible en esta página, no es posible extraer: 1. Número mínimo o máximo de proyectos o referencias a presentar.»",
              note: "Respuesta real del agente, 18 de diciembre de 2026. Solo tenía el aviso, no el pliego.",
            },
          },
          {
            name: "Comprobar si cumple",
            text: "Otro agente compara cada requisito con la experiencia registrada de la empresa. También propone candidatos para cada cargo, que una persona verifica.",
            shot: { src: licitContraste, w: 1240, h: 505, alt: "Agente que compara los requisitos con la experiencia de la empresa" },
            caption: "El agente que contrasta los requisitos con la experiencia.",
          },
          {
            name: "Calcular el costo",
            text: "Los agentes arman el primer cuadro, pero la IA no hace las cuentas finales: el sistema recalcula cada total con fórmulas y muestra de dónde salió cada cifra.",
            shot: { src: licitLector, w: 980, h: 430, alt: "Tres pasos: recibir un capítulo, extraer los hechos y devolverlos" },
            caption: "El agente lector. Se ejecuta una vez por capítulo.",
          },
          {
            name: "Preparar la oferta",
            text: "El sistema no presenta ofertas. El equipo revisa el costo, reúne los soportes, conforma consorcios, responde observaciones y firma.",
          },
        ],
        cost: {
          title: "La IA propone y las fórmulas suman",
          text: "Si alguien cambia un dato, la pantalla recalcula en el momento. Prueba con la dedicación del director.",
          legend: "Dedicación del director",
          options: [
            {
              label: "50 %",
              shot: { src: licitAntes, w: 1848, h: 1064, alt: "Cuadro de costo con el director al 50 % y un total de 228.240.000" },
              result: "Total: $228.240.000, dentro del presupuesto oficial de $240.000.000.",
            },
            {
              label: "100 %",
              shot: { src: licitDespues, w: 1848, h: 1064, alt: "Cuadro de costo con el director al 100 % y un total de 286.560.000, en rojo" },
              result: "Total: $286.560.000. Supera el presupuesto oficial y el resumen se pone rojo.",
            },
          ],
          caption: "Capturas del módulo real con datos de prueba.",
          details: [
            {
              shot: { src: licitFlujo, w: 1848, h: 962, alt: "Formas de pago y flujo de caja mes a mes" },
              caption: "Formas de pago y flujo de caja mes a mes, con datos de prueba.",
            },
            {
              shot: { src: licitSupuestos, w: 1848, h: 568, alt: "Lista de supuestos que declara el agente" },
              caption: "Lo que el agente supuso, escrito para que una persona lo revise.",
            },
          ],
        },
      },
      en: {
        labels: { zoom: "Enlarge", close: "Close" },
        figures: [
          { value: "59,713", label: "opportunities recorded" },
          { value: "10", label: "portals in the main search" },
          { value: "69", label: "chapters read in 3 min 49 s" },
        ],
        figuresNote: "Data as of December 21, 2026. The reading is from a single run on November 26, and the time includes drafting the cost, which is then ready for a person to review.",
        title: "From the portal to the bid",
        steps: [
          {
            name: "Find",
            text: "At 6:00 a.m. the system checks the portals and saves what is new in a single database. If one portal fails, it carries on with the rest.",
            shot: { src: licitPortales, w: 1240, h: 505, alt: "Make flow that checks the portals one after another, each with a skip if it fails" },
            caption: "Part of the real flow in Make. The green circles skip any portal that fails.",
          },
          {
            name: "Decide in Slack",
            text: "At 8:00 a.m. the opportunities reach Slack. The team reacts to the message and the system does the rest.",
            shot: { src: licitReacciones, w: 700, h: 505, alt: "Branching flow that acts on the team's reaction in Slack" },
            caption: "The flow that answers the reactions. Each branch is a possible decision.",
            message: {
              fields: [
                ["Portal", "SECOP"],
                ["Entity", "Gobernación Norte de Santander"],
                ["Title", "Reforestation and fencing (Selection phase)"],
                ["Purpose", "Recovery and sustainability of the department's ecosystem functions through the reforestation and fencing of specific areas in Norte de Santander"],
                ["Reference", "LP-SMARNS-03227-2026"],
                ["Amount", "COP 2,699,877,551"],
                ["Closes", "08-Oct-2026 08:00"],
              ],
              reactions: ["👍 Opens the study, creates the folder and schedules the closing date", "❌ Discards it"],
              note: "Recreated from a real message, translated, about a public process that has already closed.",
            },
          },
          {
            name: "Read the tender",
            text: "The agents extract the required experience, the financial indicators and the deliverables. When the document lacks a fact, they say so.",
            shot: { src: licitAnalisis, w: 1240, h: 505, alt: "Flow with agents that read the documents and post the analysis to Slack" },
            caption: "The flow that analyzes experience and scope.",
            quote: {
              text: "“…based on the information available on this page, it is not possible to extract: 1. Minimum or maximum number of projects or references to submit.”",
              note: "Real answer from the agent, translated, December 18, 2026. It only had the notice, not the full tender.",
            },
          },
          {
            name: "Check the fit",
            text: "Another agent compares each requirement with the company's registered experience. It also suggests candidates for each role, and a person verifies them.",
            shot: { src: licitContraste, w: 1240, h: 505, alt: "Agent that compares the requirements with the company's experience" },
            caption: "The agent that checks the requirements against the experience.",
          },
          {
            name: "Work out the cost",
            text: "The agents build the first table, but the AI does not do the final math: the system recalculates every total with formulas and shows where each figure came from.",
            shot: { src: licitLector, w: 980, h: 430, alt: "Three steps: receive a chapter, extract the facts and return them" },
            caption: "The reader agent. It runs once per chapter.",
          },
          {
            name: "Prepare the bid",
            text: "The system does not submit bids. The team reviews the cost, gathers the documents, forms consortia, answers comments and signs.",
          },
        ],
        cost: {
          title: "The AI proposes, formulas add up",
          text: "If someone changes a value, the screen recalculates at once. Try the director's dedication.",
          legend: "Director's dedication",
          options: [
            {
              label: "50%",
              shot: { src: licitAntes, w: 1848, h: 1064, alt: "Cost table with the director at 50% and a total of 228,240,000" },
              result: "Total: COP 228,240,000, within the official budget of COP 240,000,000.",
            },
            {
              label: "100%",
              shot: { src: licitDespues, w: 1848, h: 1064, alt: "Cost table with the director at 100% and a total of 286,560,000, in red" },
              result: "Total: COP 286,560,000. It exceeds the official budget and the summary turns red.",
            },
          ],
          caption: "Screenshots of the real module with test data. The interface is in Spanish.",
          details: [
            {
              shot: { src: licitFlujo, w: 1848, h: 962, alt: "Payment terms and month-by-month cash flow" },
              caption: "Payment terms and month-by-month cash flow, with test data.",
            },
            {
              shot: { src: licitSupuestos, w: 1848, h: 568, alt: "List of assumptions the agent declares" },
              caption: "What the agent assumed, written down for a person to review.",
            },
          ],
        },
      },
    },
    gallery: [
      { src: licitPortada, alt: "Cuadro de costo con la procedencia de cada cifra, con datos de prueba", hero: true },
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
