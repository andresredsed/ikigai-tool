// Motor de análisis heurístico para ikigai.
// Detecta patrones lingüísticos en las respuestas y produce una articulación personalizada.

import { Question, QUESTIONS } from "./questions";

export type Answers = Record<string, string>;

export interface IkigaiAnalysis {
  /** La frase central única del ikigai */
  ikigaiSentence: string;
  /** Versión completa, párrafo explicativo */
  fullArticulation: string;
  /** Resumen de cada dimensión con palabras del usuario */
  dimensions: {
    passion: { theme: string; keywords: string[]; verbatim: string };
    talent: { theme: string; keywords: string[]; verbatim: string };
    mission: { theme: string; keywords: string[]; verbatim: string };
    market: { theme: string; keywords: string[]; verbatim: string };
  };
  /** Insights detectados al cruzar dimensiones */
  insights: string[];
  /** Tensiones detectadas */
  tensions: string[];
  /** El arquetipo identificado */
  archetype: {
    name: string;
    description: string;
  };
}

// ---------- Diccionarios de patrones ----------

const ACTION_VERBS = [
  "construir", "crear", "diseñar", "hacer", "ejecutar", "producir", "fabricar",
  "vender", "liderar", "dirigir", "gestionar", "operar", "implementar", "lanzar",
];

const CONTEMPLATIVE_VERBS = [
  "leer", "estudiar", "investigar", "observar", "pensar", "reflexionar",
  "analizar", "absorber", "escuchar", "ver", "meditar", "contemplar", "entender",
];

const RELATIONAL_VERBS = [
  "ayudar", "acompañar", "guiar", "mentorear", "asesorar", "enseñar",
  "facilitar", "conectar", "apoyar", "cuidar", "escuchar", "aconsejar",
];

const CREATIVE_KEYWORDS = [
  "crear", "creativo", "creatividad", "diseñar", "imaginar", "innovar",
  "arte", "música", "escribir", "pintar", "componer", "inventar", "originalidad",
];

const ANALYTICAL_KEYWORDS = [
  "analizar", "estructurar", "estrategia", "estratégico", "datos", "modelo",
  "marco", "framework", "sistema", "lógica", "patrón", "métrica", "investigación",
  "investigar", "complejidad", "complejo", "simplificar",
];

const SOCIAL_KEYWORDS = [
  "personas", "gente", "familia", "amigos", "comunidad", "equipo", "relación",
  "relaciones", "social", "humano", "humanos", "conectar", "conexión",
];

const NATURE_KEYWORDS = [
  "naturaleza", "natural", "ambiente", "planeta", "ecología", "sostenibilidad",
  "animales", "plantas", "bosque", "mar", "fotografía", "paisaje",
];

const PURPOSE_KEYWORDS = [
  "propósito", "sentido", "legado", "trascender", "trascendencia", "espiritual",
  "espiritualidad", "filosofía", "valores", "misión",
];

const INJUSTICE_KEYWORDS = [
  "injusticia", "desigualdad", "pobreza", "discriminación", "exclusión",
  "corrupción", "abuso", "desperdicio", "ineficiencia",
];

const EDUCATION_KEYWORDS = [
  "educación", "aprender", "enseñar", "conocimiento", "formación", "estudiar",
  "estudiantes", "escuela", "universidad", "capacitación",
];

const BUSINESS_KEYWORDS = [
  "empresa", "negocio", "emprendedor", "emprendimiento", "pyme", "pymes",
  "startup", "industria", "mercado", "cliente", "clientes",
];

const HEALTH_KEYWORDS = [
  "salud", "bienestar", "mental", "físico", "ejercicio", "nutrición",
  "medicina", "terapia", "psicología",
];

// ---------- Utilidades ----------

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function countMatches(text: string, keywords: string[]): number {
  const t = normalize(text);
  return keywords.reduce((count, kw) => {
    const matches = t.split(normalize(kw)).length - 1;
    return count + matches;
  }, 0);
}

function extractTopThemes(text: string, dictionaries: Array<{ name: string; keywords: string[] }>): string[] {
  return dictionaries
    .map(d => ({ name: d.name, score: countMatches(text, d.keywords) }))
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(r => r.name);
}

function extractKeywords(text: string, maxWords: number = 5): string[] {
  // Stopwords ES básicas
  const stopwords = new Set([
    "el","la","los","las","un","una","unos","unas","de","del","al","a","en","y",
    "o","u","que","es","son","ser","estar","muy","más","menos","con","por","para",
    "como","cuando","donde","si","no","sí","me","te","se","mi","tu","su","lo","yo",
    "tú","él","ella","nosotros","ustedes","ellos","ellas","este","esta","esto",
    "esos","esas","aquello","hay","han","ha","he","has","habia","había","habías",
    "fue","fueron","era","eran","ese","esa","del","pero","aunque","porque","tambien",
    "también","ya","aun","aún","todo","todos","toda","todas","cada","mismo","misma",
    "puedo","puede","pueden","sin","sobre","entre","hacer","hace","hizo","hago",
  ]);

  const words = normalize(text)
    .replace(/[^\w\sñáéíóúü]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 3 && !stopwords.has(w));

  const freq: Record<string, number> = {};
  words.forEach(w => { freq[w] = (freq[w] || 0) + 1; });

  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxWords)
    .map(([w]) => w);
}

function detectArchetype(passion: string, talent: string, mission: string, market: string): { name: string; description: string } {
  const allText = `${passion} ${talent} ${mission} ${market}`;
  const scores = {
    architect: countMatches(allText, [...ANALYTICAL_KEYWORDS, "estructura", "estructurar", "diseño"]),
    catalyst: countMatches(allText, [...RELATIONAL_VERBS, "facilitar", "transformar", "cambio"]),
    creator: countMatches(allText, [...CREATIVE_KEYWORDS, "construir", "fabricar"]),
    sage: countMatches(allText, [...CONTEMPLATIVE_VERBS, ...PURPOSE_KEYWORDS, "sabiduría", "verdad"]),
    healer: countMatches(allText, [...HEALTH_KEYWORDS, "cuidar", "sanar", "ayudar", "bienestar"]),
    advocate: countMatches(allText, [...INJUSTICE_KEYWORDS, "defender", "luchar", "cambiar"]),
    explorer: countMatches(allText, ["explorar", "descubrir", "aventura", "viajar", "nuevo", "frontera"]),
    builder: countMatches(allText, [...BUSINESS_KEYWORDS, "construir", "emprender", "fundar"]),
  };

  const top = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];

  const archetypes: Record<string, { name: string; description: string }> = {
    architect: {
      name: "El Arquitecto",
      description: "Tomas sistemas complejos, los descompones y diseñas intervenciones. Tu valor está en la claridad estructural — donde otros ven caos, tú ves el patrón subyacente.",
    },
    catalyst: {
      name: "El Catalizador",
      description: "Tu trabajo es activar el potencial de otros. No ejecutas la transformación; facilitas que suceda. Tu valor está en el acompañamiento sustantivo, no en la dirección impuesta.",
    },
    creator: {
      name: "El Creador",
      description: "Necesitas materializar lo que imaginas. Tu satisfacción viene de ver una idea convertirse en algo concreto que antes no existía. La creación es tu lenguaje.",
    },
    sage: {
      name: "El Sabio",
      description: "Tu fuerza es la profundidad reflexiva. Buscas entender antes de actuar. Tu valor está en ofrecer perspectiva — el contexto que otros pasan por alto en su prisa.",
    },
    healer: {
      name: "El Sanador",
      description: "Atraes a personas en momentos de vulnerabilidad. Tu presencia regula a otros. Tu valor está en restaurar — bienestar, equilibrio, confianza.",
    },
    advocate: {
      name: "El Defensor",
      description: "Tu motor es la injusticia que no se está atacando. No descansas hasta que el problema se nombra. Tu valor está en hacer visible lo invisible.",
    },
    explorer: {
      name: "El Explorador",
      description: "Tu energía viene de territorios no mapeados. Te aburres en lo conocido. Tu valor está en abrir caminos donde otros ven muros.",
    },
    builder: {
      name: "El Constructor",
      description: "Tu satisfacción está en ver algo crecer bajo tu cuidado. Empresas, proyectos, instituciones. Tu valor está en la paciencia de construir lo que dura.",
    },
  };

  return archetypes[top[0]] ?? archetypes.builder;
}

function detectTheme(text: string): string {
  const themes = [
    { name: "información y aprendizaje", keywords: ["leer","aprender","estudiar","libros","podcast","investigar","conocimiento"] },
    { name: "creación y arte", keywords: CREATIVE_KEYWORDS },
    { name: "análisis y estrategia", keywords: ANALYTICAL_KEYWORDS },
    { name: "relaciones humanas", keywords: SOCIAL_KEYWORDS },
    { name: "naturaleza y entornos vivos", keywords: NATURE_KEYWORDS },
    { name: "propósito y sentido", keywords: PURPOSE_KEYWORDS },
    { name: "negocios y emprendimiento", keywords: BUSINESS_KEYWORDS },
    { name: "educación y enseñanza", keywords: EDUCATION_KEYWORDS },
    { name: "salud y bienestar", keywords: HEALTH_KEYWORDS },
    { name: "justicia social", keywords: INJUSTICE_KEYWORDS },
  ];

  const scores = themes.map(t => ({ name: t.name, score: countMatches(text, t.keywords) }));
  const top = scores.filter(s => s.score > 0).sort((a, b) => b.score - a.score)[0];
  return top?.name ?? "tu campo de interés";
}

function detectVerbStyle(text: string): "action" | "contemplative" | "relational" | "mixed" {
  const action = countMatches(text, ACTION_VERBS);
  const contemplative = countMatches(text, CONTEMPLATIVE_VERBS);
  const relational = countMatches(text, RELATIONAL_VERBS);

  const max = Math.max(action, contemplative, relational);
  if (max === 0) return "mixed";
  if (action === max) return "action";
  if (contemplative === max) return "contemplative";
  return "relational";
}

// ---------- Construcción de frase ikigai ----------

function buildIkigaiSentence(params: {
  passionTheme: string;
  talentTheme: string;
  missionTheme: string;
  marketTheme: string;
  verbStyle: "action" | "contemplative" | "relational" | "mixed";
  archetype: string;
  missionKeywords: string[];
  talentKeywords: string[];
}): string {
  const { missionTheme, talentTheme, verbStyle, archetype, missionKeywords, talentKeywords } = params;

  // Si talento y misión tienen el mismo tema, usar keywords específicas para diferenciar
  const sameTheme = missionTheme === talentTheme;

  const missionPhrase = sameTheme && missionKeywords[0]
    ? `${missionTheme} (especialmente ${missionKeywords.slice(0, 2).join(" y ")})`
    : missionTheme;

  const talentPhrase = sameTheme && talentKeywords[0]
    ? `mi capacidad de ${talentKeywords[0]} y ${talentKeywords[1] ?? "acompañar"}`
    : talentTheme;

  // Mapear arquetipo a función específica
  const archetypeFunction: Record<string, string> = {
    "El Arquitecto": "diseñar marcos claros para",
    "El Catalizador": "facilitar el cambio en",
    "El Creador": "dar forma concreta a",
    "El Sabio": "ofrecer perspectiva sobre",
    "El Sanador": "restaurar bienestar en",
    "El Defensor": "hacer visible la injusticia en",
    "El Explorador": "abrir camino en",
    "El Constructor": "construir lo que dura en",
  };

  const fn = archetypeFunction[archetype] ?? "trabajar en";

  // Construir variantes según el verbStyle
  if (verbStyle === "relational") {
    return `Acompaño a quienes navegan ${missionPhrase} con ${talentPhrase}, para que tomen decisiones que cambien sus vidas.`;
  }
  if (verbStyle === "contemplative") {
    return `Ilumino la complejidad de ${missionPhrase} con ${talentPhrase}, para que otros vean lo que estaba oculto.`;
  }
  if (verbStyle === "action") {
    return `Transformo ${missionPhrase} a través de ${talentPhrase}, para que mi trabajo deje algo más sólido que cuando empecé.`;
  }
  return `Ayudo a ${fn} ${missionPhrase} usando ${talentPhrase}, porque creo que el mundo necesita más de eso.`;
}

// ---------- Detección de tensiones ----------

function detectTensions(answers: Answers): string[] {
  const tensions: string[] = [];

  const passionText = `${answers.p1 ?? ""} ${answers.p2 ?? ""} ${answers.p3 ?? ""}`;
  const talentText = `${answers.t1 ?? ""} ${answers.t2 ?? ""} ${answers.t3 ?? ""}`;
  const synthesisText = answers.s1 ?? "";
  const marketText = `${answers.k1 ?? ""} ${answers.k2 ?? ""} ${answers.k3 ?? ""}`;
  const weakness = answers.t4 ?? "";

  const passionVerbs = detectVerbStyle(passionText);
  const talentVerbs = detectVerbStyle(talentText);

  // Tensión 1: pasión contemplativa vs talento activo
  if (passionVerbs === "contemplative" && talentVerbs === "action") {
    tensions.push("Tu pasión es contemplativa pero tu talento es activo. Tu vida actual probablemente premia la acción sobre la observación. Necesitas tiempo de absorción protegido para no agotar tu fuente.");
  }

  // Tensión 2: si dejaría todo en s1
  if (/dejar(\s+)?(todo|el trabajo)|nada|jubilar|no\s+trabajar(\s+m[aá]s)?/i.test(synthesisText) && synthesisText.length < 80) {
    tensions.push("Si dejarías todo si pudieras, tu trabajo actual te da utilidad pero no plenitud. Vale la pena identificar qué parte específica seguirías haciendo gratis — esa es tu verdadero ikigai.");
  }

  // Tensión 3: debilidad declarada coincide con rol esperado
  if (countMatches(weakness, ["vender","ventas","comercial","networking","público"]) > 0 &&
      countMatches(marketText, ["cliente","clientes","mercado","vender"]) > 0) {
    tensions.push("Lo que evitas (lo comercial) está en el corazón de tu mercado. O necesitas un socio que complemente este lado, o tu modelo de monetización tiene que reducir la dependencia de eso.");
  }

  // Tensión 4: misión vs mercado desalineados
  const missionThemes = extractTopThemes(`${answers.m1 ?? ""} ${answers.m2 ?? ""} ${answers.m3 ?? ""} ${answers.m4 ?? ""}`, [
    { name: "social", keywords: [...INJUSTICE_KEYWORDS, ...SOCIAL_KEYWORDS] },
    { name: "negocios", keywords: BUSINESS_KEYWORDS },
    { name: "naturaleza", keywords: NATURE_KEYWORDS },
  ]);
  const marketThemes = extractTopThemes(marketText, [
    { name: "social", keywords: [...INJUSTICE_KEYWORDS, ...SOCIAL_KEYWORDS] },
    { name: "negocios", keywords: BUSINESS_KEYWORDS },
    { name: "naturaleza", keywords: NATURE_KEYWORDS },
  ]);
  if (missionThemes[0] && marketThemes[0] && missionThemes[0] !== marketThemes[0] && missionThemes[0] === "social" && marketThemes[0] === "negocios") {
    tensions.push("Tu misión apunta a impacto social pero tu mercado actual es transaccional. La integración existe — muchos modelos de negocio resuelven problemas sociales rentablemente — pero requiere diseño consciente, no automático.");
  }

  return tensions;
}

// ---------- Insights de cruce ----------

function detectInsights(answers: Answers, archetype: string): string[] {
  const insights: string[] = [];

  const passionText = `${answers.p1 ?? ""} ${answers.p2 ?? ""} ${answers.p3 ?? ""}`;
  const talentText = `${answers.t1 ?? ""} ${answers.t2 ?? ""} ${answers.t3 ?? ""}`;
  const missionText = `${answers.m1 ?? ""} ${answers.m2 ?? ""} ${answers.m3 ?? ""} ${answers.m4 ?? ""}`;

  // Insight 1: recurrencia de palabras entre pasión y misión
  const passionKw = new Set(extractKeywords(passionText, 10));
  const missionKw = extractKeywords(missionText, 10);
  const overlap = missionKw.filter(k => passionKw.has(k));
  if (overlap.length >= 2) {
    insights.push(`Tu pasión y tu misión comparten un hilo: ${overlap.slice(0, 3).join(", ")}. Eso es raro — significa que lo que te apasiona no es escape del mundo sino conexión con él. Es la base más fuerte para un ikigai sostenible.`);
  }

  // Insight 2: pasión por aprender + talento de enseñar/explicar
  if (countMatches(passionText, ["leer","aprender","estudiar","investigar"]) >= 2 &&
      countMatches(talentText, ["explicar","enseñar","comunicar","claridad","claro"]) >= 1) {
    insights.push("Tu pasión por aprender se traduce en talento para enseñar. Esto es una intersección muy rentable — el mundo paga por traductores: personas que digieren complejidad y la devuelven accesible.");
  }

  // Insight 3: niñez relevante
  if (answers.p3 && answers.p3.length > 30) {
    const childhoodKw = extractKeywords(answers.p3, 3);
    const adultKw = new Set([...extractKeywords(talentText, 10), ...extractKeywords(answers.k1 ?? "", 5)]);
    const childhoodEcho = childhoodKw.filter(k => adultKw.has(k));
    if (childhoodEcho.length > 0) {
      insights.push(`Lo que hacías de niño (${childhoodKw.join(", ")}) sigue presente en lo que haces de adulto. Eso no es coincidencia — es consistencia. Tu ikigai probablemente lleva décadas formándose.`);
    }
  }

  // Insight 4: arquetipo
  insights.push(`Operas como ${archetype}. Este patrón aparece consistente a lo largo de tus respuestas — no es una etiqueta, es un modo de estar en el mundo. Las decisiones profesionales que respeten este modo van a sentirse coherentes; las que lo violen van a generar fatiga aunque parezcan racionales.`);

  return insights;
}

// ---------- Función principal ----------

export function analyzeIkigai(answers: Answers): IkigaiAnalysis {
  const passionText = `${answers.p1 ?? ""} ${answers.p2 ?? ""} ${answers.p3 ?? ""}`;
  const talentText = `${answers.t1 ?? ""} ${answers.t2 ?? ""} ${answers.t3 ?? ""}`;
  const missionText = `${answers.m1 ?? ""} ${answers.m2 ?? ""} ${answers.m3 ?? ""} ${answers.m4 ?? ""}`;
  const marketText = `${answers.k1 ?? ""} ${answers.k2 ?? ""} ${answers.k3 ?? ""}`;

  const passionTheme = detectTheme(passionText);
  const talentTheme = detectTheme(talentText);
  const missionTheme = detectTheme(missionText);
  const marketTheme = detectTheme(marketText);

  const verbStyle = detectVerbStyle(`${talentText} ${marketText}`);
  const archetype = detectArchetype(passionText, talentText, missionText, marketText);

  const ikigaiSentence = buildIkigaiSentence({
    passionTheme,
    talentTheme,
    missionTheme,
    marketTheme,
    verbStyle,
    archetype: archetype.name,
    missionKeywords: extractKeywords(missionText, 5),
    talentKeywords: extractKeywords(talentText, 5),
  });

  // Articulación completa
  const childhoodHint = (answers.p3 && answers.p3.length > 20)
    ? ` Esta vocación tiene raíces antiguas — algunos rasgos ya aparecían en tu niñez.`
    : "";

  const fullArticulation =
    `Como ${archetype.name}, tu lugar natural está en la intersección de cuatro dimensiones. ` +
    `Te energiza ${passionTheme}, eres particularmente bueno en ${talentTheme}, ` +
    `crees que el mundo necesita más trabajo serio en ${missionTheme}, ` +
    `y el mercado valora — o pronto valorará — tu contribución en ${marketTheme}.${childhoodHint} ` +
    `Tu ikigai no es un punto fijo sino un campo: cualquier proyecto que active estas cuatro dimensiones simultáneamente te dará coherencia. ` +
    `Cualquier proyecto que solo active dos o tres puede pagar bien o sentirse bien, pero no será sostenible a largo plazo.`;

  const insights = detectInsights(answers, archetype.name);
  const tensions = detectTensions(answers);

  return {
    ikigaiSentence,
    fullArticulation,
    dimensions: {
      passion: {
        theme: passionTheme,
        keywords: extractKeywords(passionText, 4),
        verbatim: (answers.p2 ?? answers.p1 ?? "").slice(0, 200),
      },
      talent: {
        theme: talentTheme,
        keywords: extractKeywords(talentText, 4),
        verbatim: (answers.t1 ?? answers.t2 ?? "").slice(0, 200),
      },
      mission: {
        theme: missionTheme,
        keywords: extractKeywords(missionText, 4),
        verbatim: (answers.m4 ?? answers.m2 ?? "").slice(0, 200),
      },
      market: {
        theme: marketTheme,
        keywords: extractKeywords(marketText, 4),
        verbatim: (answers.k1 ?? answers.k3 ?? "").slice(0, 200),
      },
    },
    insights,
    tensions,
    archetype,
  };
}
