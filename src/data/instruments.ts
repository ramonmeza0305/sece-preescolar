import { DollCategoryCode, DollItem, IdeaDimension } from '../types/clinical';

export const DOLL_CATEGORIES: Record<DollCategoryCode, string> = {
  AG: 'Autoayuda General',
  AA: 'Autoayuda Alimentación',
  AV: 'Autoayuda Vestido',
  L: 'Locomoción',
  O: 'Ocupación',
  C: 'Comunicación',
  AD: 'Autodirección',
  S: 'Socialización',
};

export const DOLL_BASAL_MONTHS = 12;

export const DOLL_ITEMS: DollItem[] = [
  // Nivel I-II (12 a 24 meses) - 4 ítems x 3.0 meses = 12 meses (Límite superior: 24 meses)
  {
    id: 'doll_28',
    number: 28,
    bandId: 'band_1_2',
    bandLabel: 'Nivel I–II (12 a 24 meses)',
    category: 'AA',
    categoryLabel: DOLL_CATEGORIES.AA,
    title: 'Come con cuchara (con ayuda ocasional o mínimo derrame)',
    description: 'Lleva la cuchara a la boca para ingerir alimentos semisólidos o sólidos de manera funcional sin requerir alimentación asistida total.',
    monthWeight: 3.0,
  },
  {
    id: 'doll_31',
    number: 31,
    bandId: 'band_1_2',
    bandLabel: 'Nivel I–II (12 a 24 meses)',
    category: 'C',
    categoryLabel: DOLL_CATEGORIES.C,
    title: 'Usa nombres de objetos familiares o palabras funcionales',
    description: 'Emplea palabras aisladas o aproximaciones léxicas consistentes con intención comunicativa para pedir, nombrar o señalar necesidades básicas.',
    monthWeight: 3.0,
  },
  {
    id: 'doll_33',
    number: 33,
    bandId: 'band_1_2',
    bandLabel: 'Nivel I–II (12 a 24 meses)',
    category: 'AA',
    categoryLabel: DOLL_CATEGORIES.AA,
    title: 'Desenvuelve dulces o alimentos empaquetados',
    description: 'Retira envolturas simples (papel, bolsa abierta) antes de llevarse el alimento a la boca, discriminando lo comestible del empaque.',
    monthWeight: 3.0,
  },
  {
    id: 'doll_34',
    number: 34,
    bandId: 'band_1_2',
    bandLabel: 'Nivel I–II (12 a 24 meses)',
    category: 'C',
    categoryLabel: DOLL_CATEGORIES.C,
    title: 'Habla en frases cortas de 2 a 3 palabras',
    description: 'Combina al menos dos palabras de forma espontánea y no meramente imitativa para expresar deseos, acciones o pertenencia.',
    monthWeight: 3.0,
  },

  // Nivel II-III (24 a 36 meses) - 5 ítems x 2.4 meses = 12 meses (Límite superior: 36 meses)
  {
    id: 'doll_35',
    number: 35,
    bandId: 'band_2_3',
    bandLabel: 'Nivel II–III (24 a 36 meses)',
    category: 'AG',
    categoryLabel: DOLL_CATEGORIES.AG,
    title: 'Pide ir al baño (control de esfínteres diurno)',
    description: 'Reconoce la necesidad fisiológica y avisa verbal o gestualmente con tiempo suficiente para acudir al sanitario durante el día.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_39',
    number: 39,
    bandId: 'band_2_3',
    bandLabel: 'Nivel II–III (24 a 36 meses)',
    category: 'AA',
    categoryLabel: DOLL_CATEGORIES.AA,
    title: 'Bebe de vaso o taza sin derramar y come solo con cuchara',
    description: 'Ingiere líquidos en vaso abierto con ambas o una mano y maneja cuchara/tenedor de forma autónoma en comidas habituales.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_40',
    number: 40,
    bandId: 'band_2_3',
    bandLabel: 'Nivel II–III (24 a 36 meses)',
    category: 'AV',
    categoryLabel: DOLL_CATEGORIES.AV,
    title: 'Se quita prendas superiores desabrochadas (suéter/chamarra)',
    description: 'Retira por sí mismo prendas abiertas o sencillas sin necesidad de asistencia física directa del adulto.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_42',
    number: 42,
    bandId: 'band_2_3',
    bandLabel: 'Nivel II–III (24 a 36 meses)',
    category: 'AV',
    categoryLabel: DOLL_CATEGORIES.AV,
    title: 'Se pone el suéter o abrigo sin ayuda (sin abotonar)',
    description: 'Identifica mangas y coloca prendas superiores por sí mismo, requiriendo apoyo únicamente en botones o cierres finos.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_44',
    number: 44,
    bandId: 'band_2_3',
    bandLabel: 'Nivel II–III (24 a 36 meses)',
    category: 'C',
    categoryLabel: DOLL_CATEGORIES.C,
    title: 'Relata experiencias cotidianas breves',
    description: 'Comunica con sentido coherente sucesos inmediatos o vivencias simples ocurridas en casa o en la escuela.',
    monthWeight: 2.4,
  },

  // Nivel III-IV (36 a 48 meses) - 5 ítems x 2.4 meses = 12 meses (Límite superior: 48 meses)
  {
    id: 'doll_45',
    number: 45,
    bandId: 'band_3_4',
    bandLabel: 'Nivel III–IV (36 a 48 meses)',
    category: 'L',
    categoryLabel: DOLL_CATEGORIES.L,
    title: 'Baja escaleras alternando un pie por escalón',
    description: 'Desciende escalones de forma fluida alternando los pies sin apoyo continuo de barandal ni de la mano de un adulto.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_46',
    number: 46,
    bandId: 'band_3_4',
    bandLabel: 'Nivel III–IV (36 a 48 meses)',
    category: 'S',
    categoryLabel: DOLL_CATEGORIES.S,
    title: 'Juega cooperativamente a nivel preescolar',
    description: 'Participa en actividades lúdicas grupales (rondas, construcción compartida, juegos de rol sencillos) respetando turnos básicos.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_47',
    number: 47,
    bandId: 'band_3_4',
    bandLabel: 'Nivel III–IV (36 a 48 meses)',
    category: 'AV',
    categoryLabel: DOLL_CATEGORIES.AV,
    title: 'Se abotona prendas de vestir (botones accesibles)',
    description: 'Abrocha y desabrocha botones frontales medianos o grandes en suéter, bata o camisa escolar sin ayuda.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_48',
    number: 48,
    bandId: 'band_3_4',
    bandLabel: 'Nivel III–IV (36 a 48 meses)',
    category: 'O',
    categoryLabel: DOLL_CATEGORIES.O,
    title: 'Ayuda en tareas domésticas o escolares sencillas',
    description: 'Guarda sus juguetes, lleva su lonchera o reparte materiales en el aula ante una consigna simple y rutinaria.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_50',
    number: 50,
    bandId: 'band_3_4',
    bandLabel: 'Nivel III–IV (36 a 48 meses)',
    category: 'AG',
    categoryLabel: DOLL_CATEGORIES.AG,
    title: 'Se lava las manos sin ayuda y se las seca',
    description: 'Abre la llave, utiliza jabón, frota sus manos, enjuaga y seca con toalla manteniendo un resultado higiénico aceptable.',
    monthWeight: 2.4,
  },

  // Nivel IV-V (48 a 60 meses) - 5 ítems x 2.4 meses = 12 meses (Límite superior: 60 meses)
  {
    id: 'doll_49',
    number: 49,
    bandId: 'band_4_5',
    bandLabel: 'Nivel IV–V (48 a 60 meses)',
    category: 'S',
    categoryLabel: DOLL_CATEGORIES.S,
    title: 'Actúa o participa expresivamente ante otros',
    description: 'Canta, recita rimas, muestra trabajos o participa en pequeñas dramatizaciones frente a compañeros o familiares.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_51',
    number: 51,
    bandId: 'band_4_5',
    bandLabel: 'Nivel IV–V (48 a 60 meses)',
    category: 'AG',
    categoryLabel: DOLL_CATEGORIES.AG,
    title: 'Va al sanitario solo y realiza su higiene básica',
    description: 'Se baja y sube la ropa, usa el inodoro, realiza limpieza posterior básica y jala la cadena sin asistencia.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_52',
    number: 52,
    bandId: 'band_4_5',
    bandLabel: 'Nivel IV–V (48 a 60 meses)',
    category: 'AG',
    categoryLabel: DOLL_CATEGORIES.AG,
    title: 'Se lava la cara sin ayuda',
    description: 'Aplica agua y seca el rostro adecuadamente antes o después de comer o al levantarse, sin requerir corrección constante.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_54',
    number: 54,
    bandId: 'band_4_5',
    bandLabel: 'Nivel IV–V (48 a 60 meses)',
    category: 'AV',
    categoryLabel: DOLL_CATEGORIES.AV,
    title: 'Se viste solo excepto atar agujetas o cierres complejos',
    description: 'Coloca ropa interior, pantalón, playera y calzado (velcro/mocasín) en el orden y orientación correctos.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_55',
    number: 55,
    bandId: 'band_4_5',
    bandLabel: 'Nivel IV–V (48 a 60 meses)',
    category: 'O',
    categoryLabel: DOLL_CATEGORIES.O,
    title: 'Usa lápiz o crayón para dibujar formas reconocibles',
    description: 'Realiza trazos intencionales (figura humana simple, círculos, cruces o garabato representacional con nombre) con pinza funcional.',
    monthWeight: 2.4,
  },

  // Nivel V-VI (60 a 72 meses) - 5 ítems x 2.4 meses = 12 meses (Límite superior: 72 meses)
  {
    id: 'doll_53',
    number: 53,
    bandId: 'band_5_6',
    bandLabel: 'Nivel V–VI (60 a 72 meses)',
    category: 'L',
    categoryLabel: DOLL_CATEGORIES.L,
    title: 'Se desplaza solo en espacios conocidos (patio/vecindario inmediato)',
    description: 'Transita con autonomía y orientación segura dentro del plantel escolar (dirección, baños, patio) o frente a casa sin extraviarse.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_56',
    number: 56,
    bandId: 'band_5_6',
    bandLabel: 'Nivel V–VI (60 a 72 meses)',
    category: 'S',
    categoryLabel: DOLL_CATEGORIES.S,
    title: 'Participa en juegos competitivos sencillos con reglas',
    description: 'Juega a las escondidas, carreras, atrapadas o lotería comprendiendo quién gana/pierde y tolerando turnos grupales.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_58',
    number: 58,
    bandId: 'band_5_6',
    bandLabel: 'Nivel V–VI (60 a 72 meses)',
    category: 'C',
    categoryLabel: DOLL_CATEGORIES.C,
    title: 'Copia letras simples o escribe su nombre con modelo',
    description: 'Reproduce grafías convencionales legibles (inicial o nombre propio) empleando lápiz en actividades gráficas.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_60',
    number: 60,
    bandId: 'band_5_6',
    bandLabel: 'Nivel V–VI (60 a 72 meses)',
    category: 'AD',
    categoryLabel: DOLL_CATEGORIES.AD,
    title: 'Cumple encargos simples con responsabilidad (dinero/mensajes)',
    description: 'Entrega un recado verbal o lleva un objeto específico a otro adulto (ej. cooperativa escolar o dirección) y regresa.',
    monthWeight: 2.4,
  },
  {
    id: 'doll_61',
    number: 61,
    bandId: 'band_5_6',
    bandLabel: 'Nivel V–VI (60 a 72 meses)',
    category: 'L',
    categoryLabel: DOLL_CATEGORIES.L,
    title: 'Acude solo a la escuela o trayectos cortos habituales',
    description: 'Realiza trayectos exteriores breves sin acompañamiento adulto directo (valorar "NO" si el entorno urbano no lo permite).',
    monthWeight: 2.4,
  },
];

function buildIdeaLevels(anchors: Record<0 | 2 | 4 | 6 | 8, { label: string; description: string }>): IdeaDimension['levels'] {
  const result: IdeaDimension['levels'] = [];
  for (let s = 0; s <= 8; s++) {
    if (s === 0 || s === 2 || s === 4 || s === 6 || s === 8) {
      result.push({
        score: s,
        isCanonical: true,
        label: anchors[s].label,
        description: anchors[s].description,
      });
    } else {
      const lower = (s - 1) as 0 | 2 | 4 | 6;
      const upper = (s + 1) as 2 | 4 | 6 | 8;
      result.push({
        score: s,
        isCanonical: false,
        label: `Nivel intermedio (${s} pts) entre ${lower} y ${upper}`,
        description: `Presenta rasgos clínicos intermedios entre "${anchors[lower].label}" (${lower}) y "${anchors[upper].label}" (${upper}), con manifestación parcial o dependiente de contexto.`,
      });
    }
  }
  return result;
}

export const IDEA_AREAS = [
  { id: 'area_1', title: 'Área I. Relación Social', shortTitle: 'Relación Social', maxScore: 24 },
  { id: 'area_2', title: 'Área II. Comunicación y Lenguaje', shortTitle: 'Comunicación y Lenguaje', maxScore: 24 },
  { id: 'area_3', title: 'Área III. Anticipación y Flexibilidad', shortTitle: 'Anticipación y Flexibilidad', maxScore: 24 },
  { id: 'area_4', title: 'Área IV. Simbolización', shortTitle: 'Simbolización', maxScore: 24 },
] as const;

export const IDEA_DIMENSIONS: IdeaDimension[] = [
  // ÁREA I: RELACIÓN SOCIAL
  {
    id: 'idea_1',
    number: 1,
    areaId: 'area_1',
    areaTitle: 'Área I. Relación Social',
    title: '1. Trastorno cualitativo de la relación social',
    clinicalFocus: 'Aislamiento, vínculo con adultos vs. iguales, reciprocidad socioemocional.',
    levels: buildIdeaLevels({
      8: {
        label: 'Aislamiento completo',
        description: 'No hay apego a personas específicas. A veces no diferencia cognitiva o emocionalmente a las personas de las cosas.',
      },
      6: {
        label: 'Incapacidad de relación con iguales',
        description: 'Vínculo establecido con algunos adultos significativos, pero ausencia de relación con pares y falta de iniciativa social.',
      },
      4: {
        label: 'Relaciones inducidas o infrecuentes con iguales',
        description: 'Iniciativas muy escasas hacia iguales. Las interacciones suelen ser inducidas por el adulto o poco recíprocas.',
      },
      2: {
        label: 'Motivación de relación con iguales con dificultad de comprensión sutil',
        description: 'Desea relacionarse con compañeros, pero fracasa al interpretar claves sociales implícitas, turnos o reglas no escritas.',
      },
      0: {
        label: 'Sin trastorno cualitativo en la relación social',
        description: 'Establece relaciones recíprocas adecuadas a su edad tanto con adultos como con pares (puede mostrar timidez o inhibición reactiva explicable por lenguaje o contexto, sin alteración autista).',
      },
    }),
  },
  {
    id: 'idea_2',
    number: 2,
    areaId: 'area_1',
    areaTitle: 'Área I. Relación Social',
    title: '2. Trastorno de las capacidades de referencia conjunta',
    clinicalFocus: 'Atención conjunta, mirada referencial, protoimperativos vs. protodeclarativos.',
    levels: buildIdeaLevels({
      8: {
        label: 'Ausencia completa de acciones conjuntas',
        description: 'Falta total de interés por las otras personas y sus acciones; ignora miradas y señalamientos.',
      },
      6: {
        label: 'Realización de acciones conjuntas simples sin miradas significativas',
        description: 'Participa en rutinas de acción compartida (dar-tomar), pero sin alternancia de mirada ni referencia social.',
      },
      4: {
        label: 'Empleo de miradas de referencia conjunta en situaciones muy dirigidas',
        description: 'Logra atención conjunta básica cuando el adulto estructura intensamente el estímulo, pero no la inicia espontáneamente para compartir interés.',
      },
      2: {
        label: 'Pautas establecidas de atención y acción conjunta, pero no de preocupación conjunta',
        description: 'Comparte focos de atención y señala o muestra objetos, aunque con dificultades para sintonizar emocionalmente con estados afectivos sutiles.',
      },
      0: {
        label: 'Capacidades de referencia conjunta conservadas',
        description: 'Alterna la mirada de forma natural, sigue señalamientos y busca compartir disfrute o interés con otros.',
      },
    }),
  },
  {
    id: 'idea_3',
    number: 3,
    areaId: 'area_1',
    areaTitle: 'Área I. Relación Social',
    title: '3. Trastorno de las capacidades intersubjetivas y mentalistas',
    clinicalFocus: 'Lectura emocional, empatía afectiva, atribución de creencias/intenciones.',
    levels: buildIdeaLevels({
      8: {
        label: 'Ausencia de pautas de expresión emocional correlativa e intersubjetiva',
        description: 'Falta de respuesta emocional ante emociones ajenas; no hay indicios de atribución de mente.',
      },
      6: {
        label: 'Respuestas intersubjetivas primarias ocasionales',
        description: 'Responde brevemente a expresiones emocionales muy exageradas de adultos cercanos, sin comprensión de estados mentales.',
      },
      4: {
        label: 'Indicios de intersubjetividad secundaria sin atribución explícita de mente',
        description: 'Reconoce emociones básicas (alegría/enfado) en situaciones obvias, pero no comprende intenciones, engaños o puntos de vista distintos.',
      },
      2: {
        label: 'Conciencia explícita de que las personas tienen mente, con dificultad en procesos sutiles',
        description: 'Comprende que los otros sienten y piensan distinto en tareas simples, pero falla en situaciones sociales rápidas, ironía o dobles intenciones.',
      },
      0: {
        label: 'Capacidades intersubjetivas y mentalistas acordes a edad',
        description: 'Responde empáticamente ante el malestar ajeno, busca consuelo o comparte estados internos de forma acorde a su nivel evolutivo.',
      },
    }),
  },

  // ÁREA II: COMUNICACIÓN Y LENGUAJE
  {
    id: 'idea_4',
    number: 4,
    areaId: 'area_2',
    areaTitle: 'Área II. Comunicación y Lenguaje',
    title: '4. Trastorno de las funciones comunicativas',
    clinicalFocus: 'Intención comunicativa: uso instrumental vs. peticiones protoimperativas vs. declarativas.',
    levels: buildIdeaLevels({
      8: {
        label: 'Ausencia de comunicación',
        description: 'No existe conducta comunicativa intencional ni relación instrumental con las personas para pedir o declarar.',
      },
      6: {
        label: 'Actividades de pedir mediante uso instrumental de personas',
        description: 'Toma la mano del adulto como herramienta para alcanzar objetos, sin signos convencionales ni contacto ocular comunicativo.',
      },
      4: {
        label: 'Signos de petición (protoimperativos) sin función declarativa',
        description: 'Pide objetos o acciones mediante gestos, palabras o ecolalias funcionales para cambiar el mundo físico, pero no comenta para cambiar el mundo mental.',
      },
      2: {
        label: 'Empleo de conductas comunicativas de declarar y comentar escasas o poco recíprocas',
        description: 'Realiza algunos comentarios o preguntas, pero predominantemente centrados en sus temas de interés y con baja reciprocidad conversacional.',
      },
      0: {
        label: 'Funciones comunicativas conservadas (pedir, rechazar, comentar, preguntar)',
        description: 'Aunque exista limitación verbal/fonológica o timidez inicial, utiliza gestos, miradas y/o habla para pedir y compartir experiencias.',
      },
    }),
  },
  {
    id: 'idea_5',
    number: 5,
    areaId: 'area_2',
    areaTitle: 'Área II. Comunicación y Lenguaje',
    title: '5. Trastorno cualitativo del lenguaje expresivo',
    clinicalFocus: 'Mutismo, ecolalia inmediata/diferida, prosodia, pragmatismo expresivo.',
    levels: buildIdeaLevels({
      8: {
        label: 'Mutismo total o funcional',
        description: 'Ausencia total de lenguaje oral expresivo o emisiones vocálicas no comunicativas aisladas.',
      },
      6: {
        label: 'Lenguaje predominantemente ecolálico o palabras sueltas sin creación formal',
        description: 'Emite palabras sueltas o ecolalias inmediatas/diferidas sin estructuración sintáctica productiva.',
      },
      4: {
        label: 'Lenguaje oracional no meramente ecolálico, pero con alteraciones pragmáticas o ecolalia funcional',
        description: 'Construye frases u oraciones con valor funcional, pero persisten ecolalias diferidas, inversión pronominal, prosodia peculiar o uso estereotipado.',
      },
      2: {
        label: 'Lenguaje discursivo y conversacional con limitaciones pragmáticas y de prosodia',
        description: 'Oraciones gramaticalmente correctas, pero discurso pedante, literal, monologante o con dificultades para ajustar el registro al interlocutor.',
      },
      0: {
        label: 'Sin trastorno cualitativo de tipo autista en el lenguaje expresivo',
        description: 'El lenguaje expresivo puede estar conservado o presentar alteración estructural/fonológica/morfosintáctica propia de TDL, sin ecolalia estereotipada ni prosodia autista.',
      },
    }),
  },
  {
    id: 'idea_6',
    number: 6,
    areaId: 'area_2',
    areaTitle: 'Área II. Comunicación y Lenguaje',
    title: '6. Trastorno cualitativo del lenguaje receptivo',
    clinicalFocus: 'Comprensión literal, respuesta al nombre, comprensión del discurso social.',
    levels: buildIdeaLevels({
      8: {
        label: 'Sordera central',
        description: 'Ignora por completo el lenguaje; no responde al nombre ni a órdenes verbales ni a sonidos del habla.',
      },
      6: {
        label: 'Asociación de enunciados verbales con conductas propias sin comprensión discursiva',
        description: 'Comprende únicamente órdenes simples muy contextualizadas en rutinas conocidas.',
      },
      4: {
        label: 'Comprensión literal y poco flexible de enunciados',
        description: 'Comprende frases simples, pero interpreta de manera literal y le cuesta seguir consignas grupales o lenguaje figurado/implícito.',
      },
      2: {
        label: 'Comprende discurso, pero falla en matices, ironía, doble sentido o claves contextuales',
        description: 'Buena comprensión léxica y sintáctica básica con tropiezos ante lenguaje no literal o instrucciones extensas.',
      },
      0: {
        label: 'Comprensión lingüística cualitativamente conservada',
        description: 'Responde al nombre y comprende consignas contextuales y gestuales (aun cuando requiera apoyo visual por retraso léxico-gramatical específico).',
      },
    }),
  },

  // ÁREA III: ANTICIPACIÓN Y FLEXIBILIDAD
  {
    id: 'idea_7',
    number: 7,
    areaId: 'area_3',
    areaTitle: 'Área III. Anticipación y Flexibilidad',
    title: '7. Trastorno de las competencias de anticipación',
    clinicalFocus: 'Resistencia a cambios ambientales, dependencia de rutinas, ansiedad ante lo imprevisto.',
    levels: buildIdeaLevels({
      8: {
        label: 'Adherencia inflexible a estímulos que se repiten de forma idéntica',
        description: 'Resistencia intensa y extrema ante mínimos cambios del entorno; ausencia de anticipación temporal.',
      },
      6: {
        label: 'Conductas anticipatorias simples en rutinas cotidianas con oposición a cambios',
        description: 'Anticipa secuencias inmediatas muy repetidas, pero presenta crisis o desorganización fuerte ante cambios de rutina.',
      },
      4: {
        label: 'Estructuras temporales amplias incorporadas, pero con ansiedad ante cambios imprevistos',
        description: 'Comprende agendas o rutinas del día, aunque muestra rigidez, malestar notable o necesidad de verificación repetitiva si algo cambia.',
      },
      2: {
        label: 'Prefiere un orden claro y ambiente predecible, aceptando cambios con anticipación previa',
        description: 'Tolera variaciones cuando se le anticipan verbal o visualmente, aunque evidencia incomodidad inicial.',
      },
      0: {
        label: 'Competencias de anticipación flexibles y acordes a edad',
        description: 'Se adapta sin desorganización severa a cambios de actividad, horario o espacio propios de la dinámica preescolar.',
      },
    }),
  },
  {
    id: 'idea_8',
    number: 8,
    areaId: 'area_3',
    areaTitle: 'Área III. Anticipación y Flexibilidad',
    title: '8. Trastorno de la flexibilidad mental y comportamental',
    clinicalFocus: 'Estereotipias motoras, rituales, intereses restringidos o absorbentes.',
    levels: buildIdeaLevels({
      8: {
        label: 'Predominio masivo de conductas estereotipadas motoras',
        description: 'Balanceos, aleteos o giros constantes que ocupan casi toda la actividad vigil.',
      },
      6: {
        label: 'Rituales simples frecuentes y estereotipias ante excitación o frustración',
        description: 'Alineación rígida de objetos, rituales motores o de paso que interfieren significativamente con la actividad funcional.',
      },
      4: {
        label: 'Rituales complejos, apego excesivo a objetos o preguntas/temas obsesivos',
        description: 'Intereses restringidos muy intensos, insistencia en reglas invariables o rituales elaborados difíciles de redirigir.',
      },
      2: {
        label: 'Contenidos obsesivos y limitados de pensamiento; intereses poco funcionales o rígidos',
        description: 'Tendencia a volver reiteradamente a temas predilectos o formas rígidas de hacer tareas, aunque redirigible con mediación.',
      },
      0: {
        label: 'Flexibilidad mental y conductual conservada',
        description: 'Acepta propuestas alternativas de juego o trabajo, sin estereotipias motoras ni intereses absorbentes anómalos.',
      },
    }),
  },
  {
    id: 'idea_9',
    number: 9,
    areaId: 'area_3',
    areaTitle: 'Área III. Anticipación y Flexibilidad',
    title: '9. Trastorno del sentido de la actividad propia',
    clinicalFocus: 'Actividad con propósito vs. deambulación sin meta, autonomía en metas escolares.',
    levels: buildIdeaLevels({
      8: {
        label: 'Predominio masivo de conductas sin meta',
        description: 'Deambulación errática o manipulación repetitiva sin propósito ni conexión con el contexto.',
      },
      6: {
        label: 'Actividades funcionales breves solo ante consigna externa dirigida',
        description: 'Realiza acciones breves cuando el adulto guía paso a paso, abandonando la tarea si cesa la dirección externa.',
      },
      4: {
        label: 'Actividades autónomas de ciclo largo sin comprensión de su sentido global',
        description: 'Ejecuta secuencias completas aprendidas (armar, clasificar) de modo mecánico o por rutina, pero se bloquea ante tareas abiertas.',
      },
      2: {
        label: 'Actividades complejas con meta propia, aunque con dificultad para integrar proyectos a futuro',
        description: 'Sostiene metas escolares cotidianas, requiriendo apoyo para planificar tareas largas o cambiar de estrategia.',
      },
      0: {
        label: 'Sentido de la actividad acorde a nivel preescolar',
        description: 'Inicia y concluye actividades con propósito lúdico o escolar comprensible dentro de su nivel evolutivo.',
      },
    }),
  },

  // ÁREA IV: SIMBOLIZACIÓN
  {
    id: 'idea_10',
    number: 10,
    areaId: 'area_4',
    areaTitle: 'Área IV. Simbolización',
    title: '10. Trastorno de la ficción y de la imaginación',
    clinicalFocus: 'Juego funcional vs. juego simbólico ("hacer como si"), flexibilidad imaginativa.',
    levels: buildIdeaLevels({
      8: {
        label: 'Ausencia completa de juego funcional o simbólico',
        description: 'No utiliza objetos según su función convencional ni desarrolla ficción alguna; exploración puramente sensorial o motora.',
      },
      6: {
        label: 'Juegos funcionales poco flexibles y estereotipados sin componente simbólico',
        description: 'Empuja carritos o apila bloques de manera repetitiva y literal sin escenas imaginarias ni sustitución de objetos.',
      },
      4: {
        label: 'Juego simbólico muy escaso, poco espontáneo y repetitivo',
        description: 'Reproduce secuencias simbólicas aprendidas o inducidas (dar de comer al muñeco siempre igual) sin expansión creativa ni compartida.',
      },
      2: {
        label: 'Capacidades complejas de ficción, pero poco flexibles o centradas en temas obsesivos',
        description: 'Crea mundos imaginarios o guiones, pero repite la misma trama o le cuesta integrar ideas de otros niños.',
      },
      0: {
        label: 'Juego simbólico e imaginativo presente y funcional',
        description: 'Desarrolla juego de "como si" con muñecos, roles cotidianos y sustitución de objetos acorde a su edad.',
      },
    }),
  },
  {
    id: 'idea_11',
    number: 11,
    areaId: 'area_4',
    areaTitle: 'Área IV. Simbolización',
    title: '11. Trastorno de las capacidades de imitación',
    clinicalFocus: 'Imitación motora inmediata, imitación diferida, aprendizaje vicario en aula.',
    levels: buildIdeaLevels({
      8: {
        label: 'Ausencia completa de conductas de imitación',
        description: 'No imita gestos motores, acciones con objetos ni sonidos aun bajo modelamiento directo.',
      },
      6: {
        label: 'Imitaciones motoras simples evocadas, no espontáneas',
        description: 'Imita únicamente acciones muy concretas cuando el adulto solicita explícitamente y capta su atención física.',
      },
      4: {
        label: 'Imitación espontánea esporádica y poco versátil',
        description: 'Imita acciones aisladas o frases ecolálicas, pero no utiliza la imitación social para integrarse a dinámicas grupales.',
      },
      2: {
        label: 'Imitación establecida, aunque sin internalización plena de modelos sociales',
        description: 'Imita rutinas y modelos escolares, aunque de manera algo rígida o literal en gestos expresivos.',
      },
      0: {
        label: 'Capacidades de imitación conservadas',
        description: 'Observa e imita espontáneamente gestos, bailes, acciones cotidianas y modelos de sus pares o docente.',
      },
    }),
  },
  {
    id: 'idea_12',
    number: 12,
    areaId: 'area_4',
    areaTitle: 'Área IV. Simbolización',
    title: '12. Trastorno de la suspensión (capacidad de hacer significantes)',
    clinicalFocus: 'Pre-acciones simbólicas, uso de gestos comunicativos y metáforas.',
    levels: buildIdeaLevels({
      8: {
        label: 'No se suspenden pre-acciones para crear gestos comunicativos',
        description: 'Incapacidad para detener la acción directa sobre objetos y transformarla en gesto o símbolo.',
      },
      6: {
        label: 'No se suspenden acciones instrumentales para crear símbolos enactivos',
        description: 'Comprende algún gesto muy ligado a la acción real, pero no simula acciones en el vacío ni sustituye significantes.',
      },
      4: {
        label: 'No se suspenden propiedades reales de las cosas para crear ficción',
        description: 'Requiere objetos reales o réplicas exactas; dificultad para usar un bloque como teléfono o comprender metáforas simples.',
      },
      2: {
        label: 'No se dejan en suspenso representaciones para crear metáforas o ironías complejas',
        description: 'Realiza sustituciones simbólicas simples en juego, pero interpreta el lenguaje verbal de forma muy literal.',
      },
      0: {
        label: 'Capacidad de suspensión simbólica acorde a edad',
        description: 'Usa gestos representacionales, sustituye objetos en el juego y comprende significados simbólicos cotidianos.',
      },
    }),
  },
];
