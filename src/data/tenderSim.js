// Ejercicio de ejemplo del caso de licitaciones. El mensaje recrea uno real;
// requisitos, contratos, cantidades y valores son de ejemplo.

/* Las mismas formulas del modulo de costos:
   personal = cantidad x meses x dedicacion x factor prestacional x valor mensual
   insumos  = cantidad x valor unitario */
export const BUDGET = 2699877551;
const FP = 1.62;
const MONTHS = 2;

const staff = (qty, dedication, monthly) =>
  Math.round(qty * MONTHS * dedication * FP * monthly);

export const WORKERS = { start: 120, min: 60, max: 140, step: 5 };

export const costRows = (workers) => [
  { id: "director", qty: 1, total: staff(1, 0.5, 12000000), source: "ai" },
  { id: "resident", qty: 1, total: staff(1, 1, 8000000), source: "ai" },
  { id: "workers", qty: workers, total: staff(workers, 1, 2500000), source: "ai" },
  { id: "trees", qty: 110000, total: 110000 * 8000, source: "tender" },
  { id: "fence", qty: 50000, total: 50000 * 16000, source: "tender" },
  { id: "transport", qty: MONTHS, total: MONTHS * 60000000, source: "ai" },
];

export const costTotal = (workers) =>
  costRows(workers).reduce((sum, { total }) => sum + total, 0);

export const tenderSim = {
  es: {
    locale: "es-CO",
    money: (n) => `$${n.toLocaleString("es-CO")}`,
    title: "Haz el recorrido",
    lead: "Te llega una oportunidad. Decide qué hacer con ella y llévala hasta la oferta.",
    note: "Ejercicio de ejemplo. El mensaje recrea uno real; los requisitos, contratos, cantidades y valores son de ejemplo.",
    progress: (n, total) => `Paso ${n} de ${total}`,
    rail: "Pasos del ejercicio",
    next: "Continuar",
    restart: "Empezar de nuevo",
    steps: [
      {
        name: "Decidir",
        title: "Llegó una oportunidad a Slack",
        text: "Son las 8:00 a. m. Reacciona al mensaje, como lo haría el equipo.",
      },
      {
        name: "Leer",
        title: "Envía el pliego a los agentes",
        text: "Cada agente lee un capítulo y devuelve los datos con su numeral. Pueden trabajar hasta cinco a la vez.",
      },
      {
        name: "Comprobar",
        title: "¿Con qué contratos cumple la empresa?",
        text: "Marca los que sirven y compara tu respuesta con la del agente.",
      },
      {
        name: "Costear",
        title: "El borrador se pasa del presupuesto",
        text: "La IA propuso 120 trabajadores de campo. Baja la cantidad hasta que el costo quepa.",
      },
      {
        name: "Preparar",
        title: "Desde aquí sigue el equipo",
        text: "El sistema no presenta ofertas. Marca lo que hace una persona antes de entregar.",
      },
    ],
    message: [
      ["Portal", "SECOP"],
      ["Entidad", "Gobernación Norte de Santander"],
      ["Título", "Reforestación y aislamiento (Fase de Selección)"],
      ["Objeto", "Recuperación y sostenibilidad de las funciones ecosistémicas del departamento a través de la reforestación y aislamiento de zonas específicas en Norte de Santander"],
      ["Referencia", "LP-SMARNS-03227-2026"],
      ["Cuantía", "2.699.877.551 COP"],
      ["Termina", "08-Oct-2026 08:00"],
    ],
    decide: {
      yes: "Crear la carpeta",
      no: "Descartar",
      working: "El sistema está trabajando…",
      actions: [
        ["Datos extraídos del mensaje", "Entidad, objeto, cuantía y fecha"],
        ["Carpeta creada", "LP-SMARNS-03227-2026"],
        ["Oportunidad movida a prefactibles", "El equipo ya la ve en su canal"],
        ["Cierre en el calendario", "8 de octubre de 2026, 8:00 a. m."],
      ],
      discarded: "Oportunidad descartada",
      discardedText: "El mensaje pasa al canal de descartados y sale de la lista. No se gasta tiempo en leer el pliego.",
      back: "Volver a decidir",
      outcomeYes: "Carpeta creada",
      next: "Abrir la carpeta",
    },
    read: {
      send: "Enviar",
      sendLabel: (name) => `Enviar a un agente: ${name}`,
      all: "Enviar los que faltan",
      reading: "Leyendo…",
      missing: "No está en el documento",
      outcome: "4 capítulos leídos",
      chapters: [
        {
          name: "Presupuesto y plazo",
          facts: [["Presupuesto oficial", "$2.699.877.551", "3.2"], ["Plazo", "2 meses", "3.4"]],
        },
        {
          name: "Experiencia",
          facts: [["Contratos", "Uno o dos, terminados desde el 1 de enero de 2023", "4.1"], ["Objeto", "Reforestación o restauración ecológica", "4.1"]],
        },
        {
          name: "Equipo de trabajo",
          facts: [["Director", "Dedicación del 50 %", "5.1"], ["Residente forestal", "Dedicación del 100 %", "5.1"], ["Salarios", null]],
        },
        {
          name: "Cantidades",
          facts: [["Árboles nativos", "110.000", "6.1"], ["Cerca de aislamiento", "50.000 metros", "6.2"]],
        },
      ],
      closing: "El documento no trae los salarios. El agente lo dice, y el valor que se use quedará marcado como propuesto por la IA.",
    },
    check: {
      requirement: "Requisito",
      requirementText: "Uno o dos contratos terminados desde el 1 de enero de 2023, de reforestación o restauración ecológica.",
      legend: "Contratos de la empresa",
      compare: "Comparar con el agente",
      ok: "Cumple",
      no: "No cumple",
      contracts: [
        { name: "Reforestación de una microcuenca", when: "Terminado en 2024", ok: true, why: "Objeto y fecha correctos" },
        { name: "Reforestación de un parque", when: "Terminado en 2021", ok: false, why: "Terminó antes de 2023" },
        { name: "Restauración ecológica de un humedal", when: "Terminado en 2025", ok: true, why: "Objeto y fecha correctos" },
        { name: "Restauración de un bosque", when: "En ejecución", ok: false, why: "Todavía no ha terminado" },
      ],
      right: "Coincides con el agente: dos contratos cumplen.",
      wrong: "El agente encontró dos contratos que cumplen. Mira la razón de cada uno.",
      verify: "En el trabajo real, una persona verifica este resultado.",
      outcome: "2 contratos cumplen",
    },
    cost: {
      slider: "Trabajadores de campo",
      concept: "Concepto",
      qty: "Cantidad",
      total: "Total",
      source: "Procedencia",
      tender: "Del pliego",
      ai: "Propuesto por IA",
      rows: {
        director: "Director",
        resident: "Residente forestal",
        workers: "Trabajadores de campo",
        trees: "Árboles nativos",
        fence: "Metros de cerca",
        transport: "Meses de transporte",
      },
      totalLabel: "Costo total",
      budget: "Presupuesto oficial",
      over: (m) => `Se pasa por ${m}`,
      under: (m) => `Cabe. Quedan ${m}`,
      formula: "La IA propone los valores, pero no hace las cuentas: cada total sale de una fórmula.",
      blocked: "Baja la cantidad para continuar",
      outcome: (n) => `${n} trabajadores`,
    },
    prepare: {
      legend: "Tareas del equipo",
      tasks: ["Revisar el costo y lo que propuso la IA", "Reunir certificaciones y hojas de vida", "Firmar y presentar la oferta en el portal"],
      doneTitle: "Recorrido completo",
      doneText: (n, total) =>
        `Elegiste la oportunidad, los agentes leyeron 4 capítulos, 2 contratos cumplieron y el costo quedó en ${total} con ${n} trabajadores. La última palabra la tuvo una persona.`,
      outcome: "Oferta lista",
    },
  },
  en: {
    locale: "en-US",
    money: (n) => `COP ${n.toLocaleString("en-US")}`,
    title: "Try it yourself",
    lead: "An opportunity comes in. Decide what to do with it and take it all the way to the bid.",
    note: "Example exercise. The message recreates a real one, translated; the requirements, contracts, quantities and amounts are examples.",
    progress: (n, total) => `Step ${n} of ${total}`,
    rail: "Exercise steps",
    next: "Continue",
    restart: "Start again",
    steps: [
      {
        name: "Decide",
        title: "An opportunity has reached Slack",
        text: "It is 8:00 a.m. React to the message, as the team would.",
      },
      {
        name: "Read",
        title: "Send the tender to the agents",
        text: "Each agent reads one chapter and returns the facts with their section number. Up to five can work at once.",
      },
      {
        name: "Check",
        title: "Which contracts meet the requirement?",
        text: "Tick the ones that count and compare your answer with the agent's.",
      },
      {
        name: "Cost",
        title: "The draft goes over budget",
        text: "The AI proposed 120 field workers. Lower the number until the cost fits.",
      },
      {
        name: "Prepare",
        title: "From here, the team takes over",
        text: "The system does not submit bids. Tick what a person does before handing it in.",
      },
    ],
    message: [
      ["Portal", "SECOP"],
      ["Entity", "Gobernación Norte de Santander"],
      ["Title", "Reforestation and fencing (Selection phase)"],
      ["Purpose", "Recovery and sustainability of the department's ecosystem functions through the reforestation and fencing of specific areas in Norte de Santander"],
      ["Reference", "LP-SMARNS-03227-2026"],
      ["Amount", "COP 2,699,877,551"],
      ["Closes", "08-Oct-2026 08:00"],
    ],
    decide: {
      yes: "Create the folder",
      no: "Discard",
      working: "The system is working…",
      actions: [
        ["Facts extracted from the message", "Entity, purpose, amount and date"],
        ["Folder created", "LP-SMARNS-03227-2026"],
        ["Opportunity moved to the shortlist", "The team can see it in its channel"],
        ["Closing date on the calendar", "October 8, 2026, 8:00 a.m."],
      ],
      discarded: "Opportunity discarded",
      discardedText: "The message moves to the discarded channel and leaves the list. No time is spent reading the tender.",
      back: "Decide again",
      outcomeYes: "Folder created",
      next: "Open the folder",
    },
    read: {
      send: "Send",
      sendLabel: (name) => `Send to an agent: ${name}`,
      all: "Send the rest",
      reading: "Reading…",
      missing: "Not in the document",
      outcome: "4 chapters read",
      chapters: [
        {
          name: "Budget and term",
          facts: [["Official budget", "COP 2,699,877,551", "3.2"], ["Term", "2 months", "3.4"]],
        },
        {
          name: "Experience",
          facts: [["Contracts", "One or two, finished since January 1, 2023", "4.1"], ["Purpose", "Reforestation or ecological restoration", "4.1"]],
        },
        {
          name: "Team",
          facts: [["Director", "50% dedication", "5.1"], ["Forestry resident", "100% dedication", "5.1"], ["Salaries", null]],
        },
        {
          name: "Quantities",
          facts: [["Native trees", "110,000", "6.1"], ["Protective fence", "50,000 metres", "6.2"]],
        },
      ],
      closing: "The document does not give the salaries. The agent says so, and whatever value is used will be marked as proposed by the AI.",
    },
    check: {
      requirement: "Requirement",
      requirementText: "One or two contracts finished since January 1, 2023, in reforestation or ecological restoration.",
      legend: "The company's contracts",
      compare: "Compare with the agent",
      ok: "Meets it",
      no: "Does not meet it",
      contracts: [
        { name: "Reforestation of a small river basin", when: "Finished in 2024", ok: true, why: "Right purpose and date" },
        { name: "Reforestation of a park", when: "Finished in 2021", ok: false, why: "Finished before 2023" },
        { name: "Ecological restoration of a wetland", when: "Finished in 2025", ok: true, why: "Right purpose and date" },
        { name: "Restoration of a forest", when: "In progress", ok: false, why: "Not finished yet" },
      ],
      right: "You agree with the agent: two contracts meet it.",
      wrong: "The agent found two contracts that meet it. See the reason for each one.",
      verify: "In real work, a person verifies this result.",
      outcome: "2 contracts meet it",
    },
    cost: {
      slider: "Field workers",
      concept: "Item",
      qty: "Quantity",
      total: "Total",
      source: "Source",
      tender: "From the tender",
      ai: "Proposed by AI",
      rows: {
        director: "Director",
        resident: "Forestry resident",
        workers: "Field workers",
        trees: "Native trees",
        fence: "Metres of fence",
        transport: "Months of transport",
      },
      totalLabel: "Total cost",
      budget: "Official budget",
      over: (m) => `Over by ${m}`,
      under: (m) => `It fits. ${m} left`,
      formula: "The AI proposes the values, but it does not do the math: every total comes from a formula.",
      blocked: "Lower the number to continue",
      outcome: (n) => `${n} workers`,
    },
    prepare: {
      legend: "Team tasks",
      tasks: ["Review the cost and what the AI proposed", "Gather certificates and CVs", "Sign and submit the bid on the portal"],
      doneTitle: "You reached the end",
      doneText: (n, total) =>
        `You chose the opportunity, the agents read 4 chapters, 2 contracts met the requirement and the cost came to ${total} with ${n} workers. A person had the final say.`,
      outcome: "Bid ready",
    },
  },
};
