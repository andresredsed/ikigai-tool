// 15 preguntas destiladas que cubren los 4 círculos del ikigai + intersecciones críticas

export type QuestionType = "text" | "longText" | "choice";

export interface Question {
  id: string;
  stage: 1 | 2 | 3 | 4;
  stageName: string;
  stageDescription: string;
  type: QuestionType;
  question: string;
  hint?: string;
  placeholder?: string;
  options?: string[];
  /** dimensión del ikigai que mapea */
  dimension: "passion" | "talent" | "mission" | "market" | "synthesis";
}

export const STAGES = {
  1: {
    name: "Lo que amas",
    description: "Las actividades que te absorben sin que te des cuenta del tiempo.",
    color: "#3B82A8",
  },
  2: {
    name: "En lo que eres bueno",
    description: "Los talentos donde tú destacas, no donde solo cumples.",
    color: "#5B9270",
  },
  3: {
    name: "Lo que el mundo necesita",
    description: "Los problemas que te importan al punto de querer cambiarlos.",
    color: "#C4843D",
  },
  4: {
    name: "Por lo que te pueden pagar",
    description: "El espacio donde tu valor se encuentra con el mercado.",
    color: "#A85555",
  },
};

export const QUESTIONS: Question[] = [
  // ETAPA 1 — PASIÓN (3 preguntas)
  {
    id: "p1",
    stage: 1,
    stageName: STAGES[1].name,
    stageDescription: STAGES[1].description,
    type: "longText",
    dimension: "passion",
    question: "Cuando tienes un día libre sin obligaciones, ¿en qué se te va el tiempo sin darte cuenta?",
    hint: "La versión real de los últimos meses, no la idealizada. Sé concreto: actividades específicas, no categorías.",
    placeholder: "Por ejemplo: leer ensayos largos en internet, cocinar elaborado, caminar sin rumbo por la ciudad...",
  },
  {
    id: "p2",
    stage: 1,
    stageName: STAGES[1].name,
    stageDescription: STAGES[1].description,
    type: "longText",
    dimension: "passion",
    question: "¿Qué tema podrías explicar durante dos horas sin notas y sin aburrirte?",
    hint: "Puede ser frívolo o serio. No filtres. La fascinación genuina es lo que importa.",
    placeholder: "Ese tema sobre el que tus amigos ya te dijeron que hablas demasiado...",
  },
  {
    id: "p3",
    stage: 1,
    stageName: STAGES[1].name,
    stageDescription: STAGES[1].description,
    type: "longText",
    dimension: "passion",
    question: "De niño o adolescente, ¿qué hacías que tus padres tenían que pedirte que pararas?",
    hint: "A veces el ikigai está enterrado en lo que ya hacías antes de tener obligaciones.",
    placeholder: "Construir cosas, leer hasta tarde, dibujar, desarmar aparatos...",
  },

  // ETAPA 2 — TALENTO (4 preguntas)
  {
    id: "t1",
    stage: 2,
    stageName: STAGES[2].name,
    stageDescription: STAGES[2].description,
    type: "longText",
    dimension: "talent",
    question: "¿En qué tareas concretas la gente acude a ti pidiendo ayuda u opinión?",
    hint: "Momentos específicos donde alguien dijo: 'necesito que tú veas esto'. No talentos abstractos.",
    placeholder: "Resolver conflictos, estructurar presentaciones, dar consejos sobre carrera...",
  },
  {
    id: "t2",
    stage: 2,
    stageName: STAGES[2].name,
    stageDescription: STAGES[2].description,
    type: "longText",
    dimension: "talent",
    question: "¿Qué haces tan naturalmente que asumes que cualquiera lo puede hacer, y luego te das cuenta de que no?",
    hint: "Los talentos invisibles son los más difíciles de identificar porque te parecen triviales.",
    placeholder: "Leer entre líneas, recordar caras, hacer cálculos rápidos, calmar a la gente...",
  },
  {
    id: "t3",
    stage: 2,
    stageName: STAGES[2].name,
    stageDescription: STAGES[2].description,
    type: "longText",
    dimension: "talent",
    question: "¿Qué retroalimentación positiva has recibido más de tres veces, de personas distintas?",
    hint: "El feedback que se repite entre fuentes no relacionadas es la señal más confiable de un talento real.",
    placeholder: "Por ejemplo: 'eres muy claro explicando', 'tienes paciencia', 'ves cosas que otros no ven'...",
  },
  {
    id: "t4",
    stage: 2,
    stageName: STAGES[2].name,
    stageDescription: STAGES[2].description,
    type: "longText",
    dimension: "talent",
    question: "Y la incómoda: ¿en qué eres notablemente malo, que evitas aunque 'debería' ser parte de tu rol?",
    hint: "Saber qué NO eres es tan diagnóstico como saber qué sí eres.",
    placeholder: "Ser confrontativo, mantener orden, hacer follow-up, hablar en público...",
  },

  // ETAPA 3 — MISIÓN (4 preguntas)
  {
    id: "m1",
    stage: 3,
    stageName: STAGES[3].name,
    stageDescription: STAGES[3].description,
    type: "longText",
    dimension: "mission",
    question: "¿Qué problema te indigna genuinamente cuando lo ves, al punto que te cuesta no opinar?",
    hint: "No la respuesta de LinkedIn — la real, esa que comentas con tu pareja o familia.",
    placeholder: "Desigualdad educativa, desperdicio de talento, deshumanización del trabajo...",
  },
  {
    id: "m2",
    stage: 3,
    stageName: STAGES[3].name,
    stageDescription: STAGES[3].description,
    type: "longText",
    dimension: "mission",
    question: "Si dieras una charla TED mañana sin preparación, ¿de qué hablarías?",
    hint: "La idea que ya tienes formada y argumentada en tu cabeza desde hace tiempo.",
    placeholder: "Ese tema sobre el que sientes que tienes algo único que decir...",
  },
  {
    id: "m3",
    stage: 3,
    stageName: STAGES[3].name,
    stageDescription: STAGES[3].description,
    type: "longText",
    dimension: "mission",
    question: "¿Qué consejo te encuentras dándole a otros una y otra vez?",
    hint: "Lo que repites es lo que crees que el mundo necesita oír.",
    placeholder: "Por ejemplo: 'no esperes a estar listo', 'invierte en relaciones, no en cosas'...",
  },
  {
    id: "m4",
    stage: 3,
    stageName: STAGES[3].name,
    stageDescription: STAGES[3].description,
    type: "longText",
    dimension: "mission",
    question: "Si alguien que amas te dijera dentro de 20 años 'hiciste una diferencia real en este tema', ¿qué tema te haría sentir que valió la pena?",
    hint: "Una sola respuesta. La primera que se te venga.",
    placeholder: "El tema específico, no la categoría amplia...",
  },

  // ETAPA 4 — MERCADO (3 preguntas)
  {
    id: "k1",
    stage: 4,
    stageName: STAGES[4].name,
    stageDescription: STAGES[4].description,
    type: "longText",
    dimension: "market",
    question: "¿Qué cosa haces hoy (gratis o por trabajo) por la que la gente claramente pagaría si la empacaras bien?",
    hint: "El 'consejo de café' que repites, los análisis que regalas, las introducciones que haces.",
    placeholder: "Asesoría informal sobre X, organización de eventos, edición de textos...",
  },
  {
    id: "k2",
    stage: 4,
    stageName: STAGES[4].name,
    stageDescription: STAGES[4].description,
    type: "longText",
    dimension: "market",
    question: "¿Qué tendencias de los próximos 10 años harán más valioso lo que tú haces?",
    hint: "No te limites a tu industria — piensa amplio: IA, demografía, regulación, cultura.",
    placeholder: "Envejecimiento poblacional, automatización de tareas rutinarias, búsqueda de propósito...",
  },
  {
    id: "k3",
    stage: 4,
    stageName: STAGES[4].name,
    stageDescription: STAGES[4].description,
    type: "longText",
    dimension: "market",
    question: "¿Qué activo intangible tienes hoy que sería costosísimo replicar?",
    hint: "Tu foso competitivo: red de contactos, reputación, conocimiento tácito, base de datos, sistema de trabajo.",
    placeholder: "Por ejemplo: 15 años en una industria, una red específica, dominio de cierto método...",
  },

  // SÍNTESIS — PRUEBA DE REALIDAD (1 pregunta crítica)
  {
    id: "s1",
    stage: 4,
    stageName: "Prueba final",
    stageDescription: "Una última pregunta que define la articulación de tu ikigai.",
    type: "longText",
    dimension: "synthesis",
    question: "Si tuvieras renta pasiva suficiente para no trabajar nunca más, ¿qué seguirías haciendo de tu trabajo actual?",
    hint: "Sé honesto. Esa respuesta es la pista más importante. Si dejarías todo, también dilo.",
    placeholder: "La parte que harías aunque nadie te pagara nunca más...",
  },
];

export function getStageQuestions(stage: 1 | 2 | 3 | 4): Question[] {
  return QUESTIONS.filter(q => q.stage === stage);
}

export function getQuestionByIndex(index: number): Question | null {
  return QUESTIONS[index] ?? null;
}

export const TOTAL_QUESTIONS = QUESTIONS.length;
