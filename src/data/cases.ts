import { ClinicalCase } from '../types/clinical';

export const CLINICAL_CASES: ClinicalCase[] = [
  // ============================================================================
  // CASO 1: PRACTICANTE 1 - MATEO (TEA NIVEL 1)
  // ============================================================================
  {
    id: 'case_mateo',
    practitionerId: 'p1',
    practitionerLabel: 'Practicante 1',
    practitionerFocus: 'Perfil TEA Nivel 1 · Disarmonía Adaptativa y Rigidez Pragmática',
    patientName: 'Mateo R. V.',
    patientCode: 'EXP-2026-014',
    chronologicalAgeLabel: '4 años 2 meses',
    chronologicalAgeMonths: 50,
    sex: 'Masculino',
    difficultyBadge: 'Caso A · Perfil Pragmático y Flexibilidad',
    briefSummary:
      'Preescolar con buena autonomía física básica, ecolalia funcional, intereses absorbentes en sistemas de transporte y desregulación ante cambios imprevistos de rutina.',
    record: {
      referralReason: {
        date: '14 de octubre de 2026',
        schoolName: 'Jardín de Niños "Sor Juana Inés de la Cruz" (Turno Matutino)',
        grade: '2° de Preescolar (Grupo B)',
        referredBy: 'Mtra. Laura Domínguez (Docente titular) y Dirección Escolar vía solicitud a USAER 50',
        serviceContext: 'Canalización inicial para evaluación psicopedagógica y valoración de apoyos de educación especial.',
        summary:
          'Mateo es canalizado debido a dificultades persistentes para integrarse a las actividades grupales, rechazo a cambiar de actividad cuando suena la campana y respuestas verbales repetitivas ("como si repitiera frases de caricaturas"). La docente reporta que "es muy inteligente para armar rompecabezas y saberse las estaciones del Metro, pero no juega con sus compañeros y hace berrinches intensos si movemos las mesas".',
        initialObservations: [
          'Edad Cronológica (EC): 4 años 2 meses (50 meses exactos).',
          'Asistencia regular desde 1° de preescolar; sin ausentismo médico relevante.',
          'Tamizaje auditivo y visual reportados sin alteraciones en cartilla médica.',
        ],
      },
      developmentalHistory: {
        informants: 'Entrevista clínica realizada a ambos padres (Sra. Valeria V., 31 años, contadora; Sr. Alejandro R., 34 años, técnico en sistemas).',
        pregnancyAndPerinatal:
          'Embarazo normoevolutivo, parto eutócico a las 39 SDG, Apgar 9/9, peso al nacer 3,250 g. Sin hospitalizaciones neonatales ni antecedentes convulsivos.',
        motorMilestones:
          'Sostén cefálico a los 3 meses, sedestación a los 6 meses, marcha independiente a los 13 meses. Actualmente sube y baja escaleras alternando pies sin sujetarse del barandal. Buena coordinación visomotriz fina: arma bloques complejos y traza con lápiz círculos, vagones de tren y figuras geométricas reconocibles.',
        languageTrajectory:
          'Primeras palabras aisladas a los 14 meses ("agua", "tren"). A los 2 años comenzó a repetir diálogos completos de videos infantiles fuera de contexto. Actualmente construye oraciones gramaticalmente correctas para pedir lo que quiere ("Quiero el vagón azul", "Dame galleta de chocolate") e incluso repite frases aprendidas ("¡Próxima estación, Pantitlán! ¡No se apresure al bajar!") cuando está emocionado o nervioso (ecolalia diferida funcional). No conversa recíprocamente sobre lo que hizo en la escuela ni relata experiencias cotidianas espontáneamente; si se le pregunta "¿qué hiciste hoy?", responde literalmente "¿qué hiciste hoy?" o cambia de tema hacia los trenes. Presenta ligera inversión pronominal ocasional ("Mateo quiere agua").',
        autonomyAndSelfHelp: {
          feeding:
            'Come de forma totalmente independiente con cuchara y tenedor desde los 2 años y medio; bebe de vaso abierto sin derramar. Desenvuelve sus propios alimentos empaquetados (galletas, barritas), aunque rechaza texturas pegajosas o mezcladas.',
          dressing:
            'Se quita y se pone sin ayuda su chamarra, playera, pantalón y tenis de velcro desde hace más de un año. Únicamente presenta dificultad parcial con botones pequeños o cierres duros porque se desespera rápidamente cuando la prenda se atora.',
          toiletingAndHygiene:
            'Control de esfínteres diurno y nocturno consolidado desde los 2 años 8 meses; avisa y acude solo al baño, realiza su limpieza básica y jala la cadena. Se lava las manos y la cara sin ayuda siguiendo una secuencia exacta de pasos (si falta el jabón líquido habitual, se niega a lavarse).',
          mobilityAndPlay:
            'Ayuda en casa a guardar sus juguetes, ordenando carritos y piezas estrictamente por color y tamaño. Por seguridad urbana siempre sale acompañado de sus padres en la calle; en casa reconoce los espacios perfectamente.',
        },
        sensoryAndBehavioral:
          'Presenta hipersensibilidad auditiva ante licuadora, cohetes y micrófonos escolares (se cubre los oídos con ambas manos). Cuando se entusiasma viendo girar las ruedas de un carrito, realiza breves sacudidas de manos. Se altera intensamente si cambian el camino habitual hacia la escuela o si la mamá cambia la colcha de su cama.',
        familyDynamics:
          'Padres comprometidos y cooperadores, aunque el padre tiende a justificar las conductas ("yo también era así de serio y obsesivo de niño") mientras la madre se siente angustiada y evita llevarlo a fiestas infantiles por temor a crisis.',
      },
      schoolObservation: {
        teacherName: 'Mtra. Laura Domínguez (14 años de experiencia frente a grupo)',
        observerRole: 'Observación directa en aula, patio de recreo y ceremonia cívica (2 sesiones de 45 min por Psicología Educativa).',
        classroomRoutine:
          'Durante el pase de lista, Mateo responde "Presente" solo si la maestra pronuncia su nombre exacto y lo mira directamente; si dice "Mateíto", la ignora. Sigue la rutina matutina escrita en el pizarrón cuando es idéntica todos los días. El martes, al suspenderse el recreo en patio por lluvia e improvisar una activación física con música alta dentro del salón, Mateo se arrojó al suelo gritando y repitiendo "¡Al patio no, llueve no, música no!" durante 12 minutos.',
        peerInteraction:
          'No inicia acercamientos espontáneos hacia sus compañeros. En el área de construcción, juega en paralelo junto a otros niños, pero si alguien toma una pieza que él considera parte de "su vía de tren", la arrebata sin mediar palabra o empuja al compañero. No participa en juegos competitivos grupales (lotería, carreras, atrapadas) porque no tolera esperar turno ni perder. Cuando un compañero llora tras caerse en el patio, Mateo pasa de largo mirando el piso sin mostrar reacción afectiva ni voltear hacia la educadora para buscar referencia.',
        communicationInClass:
          'Cuando necesita abrir un envase de plastilina, ocasionalmente toma la mano de la docente y la coloca sobre la tapa o dice "Abre tapa verde" sin mirar a los ojos. No señala objetos lejanos para compartir interés con la maestra (ausencia de protodeclarativos); solo pide lo que necesita (protoimperativos). Comprende órdenes directas cortas ("Guarda el libro", "Siéntate en tu silla"), pero interpreta de manera literal expresiones como "ponte las pilas" o "échale un ojo a tu mochila" (miró fijamente su mochila sin abrirla). Copia letras simples y escribe su nombre "MATEO" con modelo visual en la mesa.',
        playAndFlexibility:
          'No desarrolla juego simbólico compartido (en el rincón de la casita, en lugar de jugar a cocinar o al doctor, alinea los platos de plástico por tamaño y gira las perillas de la estufa de juguete repetitivamente). Imita movimientos de canciones solo si el adulto lo modela frente a él individualmente, pero en los bailables o actos cívicos grupales se paraliza, no actúa ni canta ante otros y se tapa los oídos. No cumple encargos verbales fuera del salón (se bloqueó al pedirle llevar una hoja a la dirección).',
        teacherAttitudeAndPractices:
          'La docente muestra disposición para ayudarlo, pero expresa en entrevista: "Siento que Mateo sí entiende todo y solo me manipula con sus berrinches para salirse con la suya; cuando grita lo siento en la esquina del escritorio para que aprenda a obedecer como los demás". Las consignas grupales las da exclusivamente de forma verbal rápida desde el frente del aula, sin apoyos visuales ni agenda anticipatoria. Los materiales de trabajo se comparten en mesas grupales sin delimitación espacial.',
        environmentalAndOrgFactors:
          'El salón cuenta con iluminación fluorescente intensa, paredes saturadas de carteles coloridos y 26 alumnos en espacio reducido. La campana del recreo suena con timbre metálico agudo sin aviso previo. No existe protocolo de coordinación formal entre la escuela, la familia y el servicio de apoyo para anticipar cambios de horario o actos cívicos.',
      },
    },
    masterKey: {
      dollItems: {
        doll_28: { score: '+', rationale: 'Come con cuchara y tenedor de manera totalmente independiente desde los 2 años y medio.' },
        doll_31: { score: '+', rationale: 'Usa palabras funcionales cotidianas para nombrar objetos de su interés y necesidades.' },
        doll_33: { score: '+', rationale: 'Desenvuelve galletas y barritas empaquetadas sin ayuda.' },
        doll_34: { score: '+', rationale: 'Construye oraciones espontáneas funcionales de más de 2-3 palabras ("Quiero el vagón azul"), más allá de su ecolalia.' },
        doll_35: { score: '+', rationale: 'Control diurno y nocturno de esfínteres consolidado desde los 2a 8m.' },
        doll_39: { score: '+', rationale: 'Bebe de vaso abierto sin derramar y maneja cubiertos con autonomía.' },
        doll_40: { score: '+', rationale: 'Se quita chamarra, playera y pantalón sin ayuda.' },
        doll_42: { score: '+', rationale: 'Se pone prendas superiores sin asistencia desde hace más de un año.' },
        doll_44: { score: '-', rationale: 'No relata experiencias cotidianas recíprocas; ante preguntas sobre su día responde con ecolalia o evade hacia temas restringidos.' },
        doll_45: { score: '+', rationale: 'Baja escaleras alternando un pie por escalón sin sostenerse del barandal.' },
        doll_46: { score: '-', rationale: 'Juega únicamente en paralelo y arrebata piezas; no logra juego cooperativo ni turnos a nivel preescolar.' },
        doll_47: { score: '+/-', rationale: 'Se viste solo pero presenta dificultad parcial/frustración rápida con botones pequeños.' },
        doll_48: { score: '+', rationale: 'Guarda sus juguetes sistemáticamente en casa y materiales en rutina.' },
        doll_50: { score: '+', rationale: 'Se lava y seca las manos solo siguiendo su secuencia habitual.' },
        doll_49: { score: '-', rationale: 'Se paraliza y tapa oídos en actos cívicos o bailables; no actúa ni canta ante otros.' },
        doll_51: { score: '+', rationale: 'Acude al sanitario solo, realiza limpieza básica y jala la cadena.' },
        doll_52: { score: '+', rationale: 'Se lava la cara sin ayuda.' },
        doll_54: { score: '+', rationale: 'Se viste completamente solo (playera, pantalón, tenis de velcro) salvo botones/cierres complejos.' },
        doll_55: { score: '+', rationale: 'Dibuja con lápiz círculos, vagones y figuras geométricas reconocibles.' },
        doll_53: { score: '-', rationale: 'Requiere acompañamiento adulto fuera de espacios altamente rutinarios; no se desplaza solo por el plantel para encargos.' },
        doll_56: { score: '-', rationale: 'Rechaza juegos competitivos con reglas (lotería, carreras) y no tolera esperar turnos ni perder.' },
        doll_58: { score: '+', rationale: 'Copia letras simples y escribe su nombre "MATEO" con modelo visual.' },
        doll_60: { score: '-', rationale: 'Se bloqueó al intentar llevar un recado/hoja a dirección; no cumple encargos comunicativos fuera del aula.' },
        doll_61: { score: 'NO', rationale: 'Entorno urbano con acompañamiento parental obligatorio; sin oportunidad evolutiva/contextual.' },
      },
      ideaDimensions: {
        idea_1: {
          score: 4,
          rationale: 'No hay aislamiento completo (vínculo con padres y respuesta al adulto si le habla directo), pero presenta relaciones nulas/infrecuentes con iguales en juego paralelo y sin reciprocidad.',
        },
        idea_2: {
          score: 4,
          rationale: 'Atención conjunta muy limitada: no señala para compartir interés (sin protodeclarativos) ni voltea a mirar a la maestra ante el llanto de un par; solo logra atención en demandas muy dirigidas.',
        },
        idea_3: {
          score: 4,
          rationale: 'Pasa de largo sin reacción afectiva cuando un compañero llora y no interpreta intenciones/estados emocionales ajenos en interacción natural.',
        },
        idea_4: {
          score: 4,
          rationale: 'Pide objetos/acciones (protoimperativos verbales o llevando la mano del adulto), pero carece de funciones declarativas o comentarios recíprocos.',
        },
        idea_5: {
          score: 4,
          rationale: 'Lenguaje oracional funcional combinado con ecolalia diferida funcional ("¡Próxima estación...!"), ligera inversión pronominal y habla repetitiva.',
        },
        idea_6: {
          score: 4,
          rationale: 'Comprende órdenes simples directas, pero presenta literalidad marcada ("échale un ojo a tu mochila") y dificultad con consignas grupales complejas.',
        },
        idea_7: {
          score: 4,
          rationale: 'Incorpora rutinas escolares diarias, pero sufre desregulación intensa (12 min de crisis) ante cambios imprevistos (suspensión de recreo por lluvia o cambio de ruta).',
        },
        idea_8: {
          score: 4,
          rationale: 'Intereses restringidos intensos (estaciones del Metro, ruedas), alineación rígida de objetos por color/tamaño y sacudidas de manos ante excitación.',
        },
        idea_9: {
          score: 2,
          rationale: 'Completa actividades escolares estructuradas (rompecabezas, trazos, escritura con modelo), pero se desorganiza en tareas abiertas o cambios de meta.',
        },
        idea_10: {
          score: 6,
          rationale: 'En el rincón de la casita no hay juego de "como si" ni ficción; alinea platos y gira perillas repetitivamente (juego funcional estereotipado sin componente simbólico).',
        },
        idea_11: {
          score: 4,
          rationale: 'Imita únicamente acciones concretas bajo modelamiento individual directo, sin utilizar la imitación espontánea grupal para integrarse en canciones o rutinas.',
        },
        idea_12: {
          score: 4,
          rationale: 'Dependencia literal de propiedades reales de los objetos y comprensión literal del lenguaje; no suspende significados para ficción ni metáforas cotidianas.',
        },
      },
      primaryDiagnosis: 'TEA Nivel 1',
      acceptedDiagnosisKeywords: [
        'tea',
        'espectro autista',
        'nivel 1',
        'grado 1',
        'pragm',
        'flexibilidad',
        'disarmon',
        'ecolalia',
      ],
      differentialRationale:
        'Mateo cumple criterios de Trastorno del Espectro Autista (TEA) Nivel 1: comunicación social con déficit pragmático (ausencia de protodeclarativos, literalidad, ecolalia funcional, escasa reciprocidad con pares) y patrón restringido/repetitivo (intereses absorbentes en el Metro, alineación, rigidez ante cambios de rutina, hipersensibilidad auditiva). En Edgar Doll su CS global es promedio (~96) con fuerte perfil disarmónico (autoayuda conservada vs. socialización/comunicación descendidas), descartando Discapacidad Intelectual o Retraso Global del Desarrollo.',
      bapCriteria: {
        actitudinales: [
          {
            id: 'm_bap_act_1',
            label: 'Atribución de intencionalidad manipuladora / castigo punitivo',
            keywords: ['manipul', 'berrinch', 'obedec', 'castig', 'esquina', 'actitud', 'etiquet', 'prejuicio'],
            expectedConcept: 'La docente interpreta las crisis sensoriales/de rigidez como "manipulación o berrinches" y lo aísla en una esquina como medida punitiva.',
          },
          {
            id: 'm_bap_act_2',
            label: 'Rechazo o exclusión en interacciones sociales / miedo familiar',
            keywords: ['fiesta', 'exclus', 'aisla', 'compañer', 'evita', 'comprensi'],
            expectedConcept: 'Falta de comprensión de la neurodiversidad por pares y evitación social por temor a crisis.',
          },
        ],
        pedagogicas: [
          {
            id: 'm_bap_ped_1',
            label: 'Instrucciones exclusivamente verbales sin apoyos visuales',
            keywords: ['visual', 'pictograma', 'consigna', 'verbal', 'literal', 'agenda', 'dua'],
            expectedConcept: 'Consignas grupales rápidas exclusivamente verbales y con lenguaje figurado, sin apoyos visuales ni Diseño Universal para el Aprendizaje (DUA).',
          },
          {
            id: 'm_bap_ped_2',
            label: 'Ausencia de mediación para juego cooperativo y turnos',
            keywords: ['turno', 'cooperativ', 'mediaci', 'juego', 'estructur', 'metodolog'],
            expectedConcept: 'Falta de estrategias estructuradas de enseñanza de habilidades sociales, turnos y juego guiado.',
          },
        ],
        organizativas: [
          {
            id: 'm_bap_org_1',
            label: 'Cambios de rutina sin anticipación y timbre agudo',
            keywords: ['rutina', 'anticip', 'cambio', 'campana', 'timbre', 'lluvia', 'horario'],
            expectedConcept: 'Cambios imprevistos de actividad (activación física por lluvia) y timbre metálico agudo sin aviso ni protocolo de transición.',
          },
          {
            id: 'm_bap_org_2',
            label: 'Sobrecarga sensorial en aula y falta de coordinación escuela-familia-apoyo',
            keywords: ['iluminaci', 'ruido', 'sobrecarga', 'sensorial', 'carteles', 'coordinaci', 'espacio', 'hacinamiento', '26'],
            expectedConcept: 'Aula saturada visual/acústicamente (luz fluorescente, 26 alumnos, paredes cargadas) y nula articulación docente-familia-USAER 50.',
          },
        ],
      },
      adjustmentsCriteria: {
        metodologia: [
          {
            id: 'm_aj_met_1',
            label: 'Anticipación visual y lenguaje literal claro',
            keywords: ['anticip', 'agenda', 'visual', 'literal', 'concret', 'paso', 'cort'],
            expectedConcept: 'Uso de agenda visual diaria, anticipación de cambios de rutina e instrucciones breves, literales y segmentadas.',
          },
          {
            id: 'm_aj_met_2',
            label: 'Apoyo conductual positivo y enseñanza de habilidades pragmáticas',
            keywords: ['positiv', 'autorregul', 'turno', 'model', 'pare', 'interés', 'metro', 'tren'],
            expectedConcept: 'Sustituir sanciones punitivas por regulación emocional, modelamiento de turnos y aprovechamiento de su interés (Metro) como puente pedagógico.',
          },
        ],
        materiales: [
          {
            id: 'm_aj_mat_1',
            label: 'Pictogramas, tarjetas de comunicación y reguladores sensoriales',
            keywords: ['pictograma', 'tarjeta', 'auditiv', 'audífono', 'orejera', 'sensorial', 'material', 'visual'],
            expectedConcept: 'Tablero de anticipación con pictogramas, tarjetas de turnos, protectores auditivos (orejeras) para actos cívicos/ruido y delimitación de materiales.',
          },
        ],
        espacios: [
          {
            id: 'm_aj_esp_1',
            label: 'Rincón de calma y organización visual del aula',
            keywords: ['calma', 'rincón', 'tranquil', 'luz', 'despej', 'mesa', 'espacio', 'delimit'],
            expectedConcept: 'Habilitar rincón de autorregulación sensorial, reducir saturación visual de paredes y delimitar zonas de trabajo en mesa.',
          },
        ],
        evaluacion: [
          {
            id: 'm_aj_eva_1',
            label: 'Evaluación flexible multimodal sin exposición grupal forzada',
            keywords: ['evalua', 'portafolio', 'observa', 'individu', 'dibujo', 'oral', 'exposi', 'flexible'],
            expectedConcept: 'Evaluar aprendizajes mediante productos gráficos, observación directa y demostraciones individuales o en parejas sin exigir exposición oral frente al grupo.',
          },
        ],
        normativa: [
          {
            id: 'm_aj_nor_1',
            label: 'Ley General de Educación / Educación Inclusiva / Derechos',
            keywords: ['ley general', 'lge', 'inclusi', 'artículo', 'derecho', 'bap', 'ajuste razonable', 'equidad', 'enei'],
            expectedConcept: 'Fundamentación en la Ley General de Educación (Enfoque de Educación Inclusiva, Art. 61–68), eliminación de BAP, ENEI y derechos de la niñez.',
          },
        ],
      },
      supervisorReferenceReport: {
        diagnosticSynthesis:
          'Trastorno del Espectro Autista (TEA) Nivel 1 (DSM-5-TR). El perfil en Edgar Doll arroja una Edad Social global cercana a la cronológica (ES = 48.0 m; CS = 96, Rango Promedio), pero con marcada disarmonía entre autoayuda/grafomotricidad conservadas y severo rezago en Socialización y Comunicación recíproca. En el Inventario IDEA obtiene 48/96 puntos (afectación moderada-leve distribuida en las 4 áreas: alteración pragmática, ecolalia diferida funcional, ausencia de protodeclarativos, intereses restringidos en el Metro, rigidez ante cambios y ausencia de juego simbólico compartido), descartando Discapacidad Intelectual y TDL aislado.',
        bapSummary: {
          actitudinales:
            'Interpretación errónea de las crisis de desregulación como "manipulación o berrinches", uso de aislamiento punitivo en la esquina del aula y evitación familiar de espacios sociales.',
          pedagogicas:
            'Consignas exclusivamente verbales con lenguaje figurado ("échale un ojo"), ausencia de apoyos visuales (DUA) y falta de mediación estructurada para turnos y juego cooperativo.',
          organizativas:
            'Cambios imprevistos de horario sin anticipación (activación física por lluvia), timbre metálico agudo, saturación visual/lumínica con 26 alumnos y falta de coordinación escuela-familia-USAER 50.',
        },
        adjustmentsSummary: {
          metodologia:
            'Implementar agenda visual de rutina diaria y anticipación previa ante cambios; dar consignas cortas, concretas y literales; sustituir castigos por apoyo conductual positivo y mediación de turnos partiendo de su interés por los trenes.',
          materiales:
            'Pictogramas de secuencia (TEACCH/DUA), reloj visual de tiempo restante para transiciones, protectores auditivos para ceremonias cívicas y charolas individuales para delimitar material compartido.',
          espacios:
            'Acondicionar un rincón de calma/regulación con baja estimulación sensorial, ubicar su mesa lejos de luminarias parpadeantes o altavoces y depurar estímulos visuales excesivos en paredes.',
          evaluacion:
            'Evaluación formativa mediante observación en actividades estructuradas, producciones gráficas (dibujo/escritura) y verificación individual de aprendizajes en lugar de exposiciones grupales forzadas.',
          normativeBasis:
            'Sustentado en la Ley General de Educación (Capítulo VIII De la Educación Inclusiva, Arts. 61–68), la Estrategia Nacional de Educación Inclusiva (ENEI) y la Ley General de los Derechos de Niñas, Niños y Adolescentes, garantizando el derecho a ajustes razonables para eliminar BAP sin discriminación.',
        },
      },
    },
  },

  // ============================================================================
  // CASO 2: PRACTICANTE 2 - SOFÍA (DIAGNÓSTICO DIFERENCIAL RGD VS TEA NIVEL 2)
  // ============================================================================
  {
    id: 'case_sofia',
    practitionerId: 'p2',
    practitionerLabel: 'Practicante 2',
    practitionerFocus: 'Diagnóstico Diferencial Complejo · Retraso Global del Desarrollo vs. TEA Nivel 2',
    patientName: 'Sofía M. L.',
    patientCode: 'EXP-2026-027',
    chronologicalAgeLabel: '3 años 8 meses',
    chronologicalAgeMonths: 44,
    sex: 'Femenino',
    difficultyBadge: 'Caso B · Diferencial RGD vs. TEA Nivel 2',
    briefSummary:
      'Niña con marcada dependencia en alimentación, vestido y esfínteres, ausencia de juego simbólico y escasa intención comunicativa verbal; requiere discriminar entre RGD y TEA Nivel 2.',
    record: {
      referralReason: {
        date: '19 de octubre de 2026',
        schoolName: 'Centro de Atención Infantil y Preescolar "Benito Juárez"',
        grade: '1° de Preescolar (Grupo A)',
        referredBy: 'Mtra. Patricia Morales (Educadora) con autorización de la madre',
        serviceContext: 'Evaluación interdisciplinaria solicitada por sospecha inicial de "autismo severo o retraso madurativo" al ingresar por primera vez al preescolar.',
        summary:
          'Sofía ingresó hace dos meses a 1° de preescolar. La docente reporta que "no habla casi nada, todavía usa pañal, no sabe ponerse su suéter ni comer sola sin regar la comida y se queda sentada mirando a los demás niños sin jugar con los muñecos". Preocupa determinar si corresponde a un Trastorno del Espectro Autista Nivel 2 o a un Retraso Global del Desarrollo.',
        initialObservations: [
          'Edad Cronológica (EC): 3 años 8 meses (44 meses exactos).',
          'Primer ciclo de escolarización formal; previamente cuidada únicamente en casa por abuela materna.',
          'Seguimiento pediátrico irregular tras el primer año de vida; sin diagnóstico neurológico previo.',
        ],
      },
      developmentalHistory: {
        informants: 'Entrevista clínica a la madre (Sra. Carmen L., 26 años, empleada de comercio) y abuela materna (Sra. Rosa, 58 años).',
        pregnancyAndPerinatal:
          'Embarazo con amenaza de parto prematuro; nacimiento a las 34 SDG por cesárea de urgencia ante preeclampsia materna. Peso al nacer 1,890 g, estancia en UCIN durante 11 días por hipoxia perinatal leve y dificultad respiratoria transitoria. Hipotonía muscular leve reportada al egreso.',
        motorMilestones:
          'Retraso psicomotor generalizado: sostén cefálico a los 5 meses, sedestación sin apoyo a los 10 meses, gateo a los 14 meses y marcha independiente hasta los 21 meses. Actualmente camina con ligera torpeza motriz; baja escaleras paso a paso sujetándose firmemente del barandal o de la mano del adulto (no alterna pies). En motricidad fina, toma crayolas con agarre palmar inmaduro realizando únicamente garabatos circulares sin dirección representacional.',
        languageTrajectory:
          'Balbuceo tardío alrededor de los 12 meses. Primeras palabras aisladas hacia los 26 meses. Actualmente utiliza alrededor de 8 palabras funcionales consistentes ("mamá", "agua", "teta/leche", "más", "no", "abue", "pan", "ven") combinadas con vocalizaciones y señalamientos globales con toda la mano. No combina frases de dos palabras ni relata experiencias cotidianas. Comprende consignas muy simples acompañadas de gesto ("ven", "dame el vaso", "siéntate aquí"), pero se pierde ante indicaciones verbales de dos pasos.',
        autonomyAndSelfHelp: {
          feeding:
            'Come sola con cuchara alimentos suaves o picados, aunque con derrame moderado frecuente; la abuela suele terminar de darle de comer en la boca para "no ensuciar". Bebe líquidos en vaso entrenador con asas; al darle vaso abierto derrama gran parte del agua. Desenvuelve dulces o galletas si el empaque ya viene ligeramente rasgado o abierto.',
          dressing:
            'Se quita prendas sencillas desabrochadas (gorro, calcetines, suéter abierto si se le desabotona) con mínima guía. No logra ponerse sola el suéter ni la playera (confunde mangas y abertura), no se abotona ni se viste de forma independiente.',
          toiletingAndHygiene:
            'Aún utiliza pañal diurno y nocturno; ocasionalmente se toca el pañal cuando ya evacuó, pero no avisa con anticipación para ir al baño. Requiere asistencia total del adulto para lavarse manos y cara.',
          mobilityAndPlay:
            'En casa permanece muy pasiva; si la abuela le indica paso a paso "mete el cubo en la caja" y modela junto a ella, logra guardar un par de piezas, pero se distrae rápido. Nunca sale sola al exterior.',
        },
        sensoryAndBehavioral:
          'No presenta aleteos, balanceos repetitivos, giros sobre sí misma ni rituales rígidos de alineación. Tolera razonablemente cambios de recorrido o de comida sin crisis de pánico, aunque llora buscando los brazos de su madre ante entornos desconocidos. Cuando se lastima o asusta, corre hacia su madre, la mira a los ojos buscando consuelo y apoya su rostro en el hombro materno. Sonríe ampliamente al jugar "las escondidas con manta" o cosquillas con su mamá.',
        familyDynamics:
          'Sobreprotección marcada por la abuela cuidadora ("como nació chiquita y prematura, yo le hago todo para que no sufra ni se canse"). Escasa estimulación comunicativa en el hogar: anticipan todas sus necesidades antes de que intente pedirlas.',
      },
      schoolObservation: {
        teacherName: 'Mtra. Patricia Morales (4 años de servicio)',
        observerRole: 'Observación directa en aula de 1° de preescolar y patio durante jornada regular (2 sesiones de 45 min).',
        classroomRoutine:
          'Sofía permanece sentada en su silla con actitud tranquila y algo pasiva. Voltea cuando la educadora la llama por su nombre con tono afectuoso y sonríe tímidamente. Sigue transiciones simples si la auxiliar la toma suavemente de la mano o imita de inmediato lo que ve hacer a la maestra con objetos concretos (guardar la lonchera). No muestra resistencia obsesiva ni rituales ante cambios de actividad en el salón.',
        peerInteraction:
          'Observa con curiosidad a otros niños que corren o juegan cerca, sonriendo cuando un compañero le hace gestos graciosos, pero no toma iniciativa para integrarse ni sabe cómo sostener un juego cooperativo de turnos. Cuando una compañerita lloró al caerse, Sofía se acercó despacio, la miró con expresión preocupada y volteó a ver a la maestra señalando a la niña caída (referencia conjunta y respuesta afectiva básica presentes).',
        communicationInClass:
          'Su intención comunicativa verbal es escasa (usa gestos simples de señalar con la mano, vocalizaciones y palabras sueltas como "agua" o "más" mirando el rostro del adulto para pedir lo que desea). No utiliza a las personas como herramientas mecánicas sin mirarlas; por el contrario, establece contacto visual cálido y alterna brevemente la mirada entre el juguete que quiere y la educadora cuando esta se agacha a su altura. No ha desarrollado lenguaje discursivo ni copia letras.',
        playAndFlexibility:
          'En el área de juguetes no realiza juego simbólico de ficción (no da de comer al muñeco ni juega a la comidita): explora los muñecos golpeándolos suavemente contra la mesa, apilando 2 o 3 bloques grandes o rodando un carrito adelante y atrás de manera simple y poco variada. No presenta intereses absorbentes anómalos ni fijación sensorial con partes de objetos. Imita gestos motores sencillos (aplaudir, decir adiós, levantar brazos) cuando la maestra se los modela directamente frente a ella.',
        teacherAttitudeAndPractices:
          'La educadora refiere sentirse rebasada y expresa: "Como trae pañal y no habla, creo que pertenece mejor a un CAM (Centro de Atención Multiple) y no a un preescolar regular; aquí no podemos estar cambiándola ni dándole de comer en la boca". Durante las clases, mantiene a Sofía sentada al fondo con una hoja en blanco y crayolas mientras el resto del grupo realiza actividades dirigidas complejas sin adaptar consignas ni modelar juego.',
        environmentalAndOrgFactors:
          'El plantel no cuenta con cambiador ni protocolo de apoyo en higiene y control de esfínteres (condicionan la permanencia de la niña a que la madre acuda al plantel a cambiarle el pañal o de lo contrario la regresan a casa). No existe mesa/silla ergonómica ajustada a su talla ni canalización a evaluación neuropediátrica/terapia física. Tampoco hay articulación con USAER 50 para plan de intervención.',
      },
    },
    masterKey: {
      dollItems: {
        doll_28: { score: '+', rationale: 'Come sola con cuchara alimentos suaves/picados con derrame moderado aceptable para el nivel inicial.' },
        doll_31: { score: '+', rationale: 'Utiliza ~8 palabras funcionales consistentes ("mamá", "agua", "más", "no", etc.) para pedir o nombrar.' },
        doll_33: { score: '+', rationale: 'Desenvuelve alimentos si el empaque está iniciado; logra retirar envoltura simple.' },
        doll_34: { score: '-', rationale: 'No combina aún frases espontáneas de dos palabras.' },
        doll_35: { score: '-', rationale: 'Usa pañal diurno y nocturno; no avisa con anticipación para ir al baño.' },
        doll_39: { score: '+/-', rationale: 'Bebe en vaso entrenador con asas, pero derrama en vaso abierto; requiere asistencia parcial en comidas.' },
        doll_40: { score: '+', rationale: 'Se quita prendas sencillas desabrochadas (gorro, calcetines, suéter abierto) con mínima guía.' },
        doll_42: { score: '-', rationale: 'No logra ponerse el suéter ni la playera sola; confunde mangas y abertura.' },
        doll_44: { score: '-', rationale: 'No relata experiencias cotidianas.' },
        doll_45: { score: '-', rationale: 'Baja escaleras paso a paso sujetada firmemente del barandal o adulto; no alterna pies.' },
        doll_46: { score: '-', rationale: 'Observa a pares sin iniciar ni sostener juego cooperativo ni turnos.' },
        doll_47: { score: '-', rationale: 'No realiza abotonamiento.' },
        doll_48: { score: '+/-', rationale: 'Guarda 1–2 cubos solo bajo guía física/verbal directa paso a paso del adulto.' },
        doll_50: { score: '-', rationale: 'Requiere asistencia total del adulto para lavarse las manos.' },
        doll_49: { score: '-', rationale: 'No actúa ni canta expresivamente ante otros.' },
        doll_51: { score: '-', rationale: 'Usa pañal y depende del adulto en higiene.' },
        doll_52: { score: '-', rationale: 'Asistencia total para lavarse la cara.' },
        doll_54: { score: '-', rationale: 'Dependiente en vestido completo.' },
        doll_55: { score: '-', rationale: 'Agarre palmar inmaduro con garabatos sin formas reconocibles.' },
        doll_53: { score: '-', rationale: 'No se desplaza con autonomía.' },
        doll_56: { score: '-', rationale: 'No participa en juegos de reglas competitivos.' },
        doll_58: { score: '-', rationale: 'No copia letras.' },
        doll_60: { score: '-', rationale: 'No realiza encargos.' },
        doll_61: { score: 'NO', rationale: 'Edad y entorno urbano impiden trayectos independientes.' },
      },
      ideaDimensions: {
        idea_1: {
          score: 2,
          rationale: 'Presenta apego claro hacia madre y abuela, responde con sonrisa a gestos afectivos de pares y busca contacto, aunque sus iniciativas sociales con iguales son muy escasas por retraso comunicativo y pasividad.',
        },
        idea_2: {
          score: 2,
          rationale: 'Pautas básicas de referencia conjunta conservadas: mira al rostro del adulto al pedir, voltea a su nombre y miró a la maestra señalando cuando una compañera lloró (diferencial clave frente a TEA Nivel 2).',
        },
        idea_3: {
          score: 2,
          rationale: 'Expresión emocional correlativa presente (busca consuelo mirándole los ojos a mamá, muestra preocupación al ver llorar a una niña), limitada por su edad mental (~24–26 m) sin ausencia autista.',
        },
        idea_4: {
          score: 4,
          rationale: 'Pide con gestos globales, vocalizaciones y palabras sueltas mirando al adulto (protoimperativos con contacto ocular), pero escasa función declarativa compleja.',
        },
        idea_5: {
          score: 6,
          rationale: 'Emite palabras sueltas (~8 palabras funcionales) sin frases productivas; ausencia de ecolalia estereotipada autista, reflejando retraso expresivo severo acorde a nivel madurativo.',
        },
        idea_6: {
          score: 4,
          rationale: 'Comprende órdenes simples muy apoyadas en gestos y contexto inmediato, fallando en instrucciones verbales de dos pasos.',
        },
        idea_7: {
          score: 0,
          rationale: 'Sin rigidez ni crisis ante cambios de rutina o recorridos; se adapta con acompañamiento afectivo.',
        },
        idea_8: {
          score: 0,
          rationale: 'Ausencia total de estereotipias motoras, rituales de alineación o intereses restringidos absorbentes (dato clínico clave para descartar TEA Nivel 2).',
        },
        idea_9: {
          score: 4,
          rationale: 'Actividad muy pasiva que depende de la guía directa del adulto; sin deambulación errática autista pero con bajo sentido de actividad autónoma por retraso global.',
        },
        idea_10: {
          score: 6,
          rationale: 'Ausencia de juego simbólico de ficción; explora objetos golpeándolos, apilando pocos cubos o rodando carritos de forma simple, consistente con edad madurativa global de ~24–26 meses.',
        },
        idea_11: {
          score: 4,
          rationale: 'Imita gestos motores simples (aplaudir, decir adiós) cuando se le modelan directamente frente a ella, pero escasa imitación espontánea compleja.',
        },
        idea_12: {
          score: 4,
          rationale: 'Aún no suspende propiedades reales de objetos para crear ficción ni simbolización compleja, acorde a su nivel madurativo global.',
        },
      },
      primaryDiagnosis: 'Retraso Global del Desarrollo',
      acceptedDiagnosisKeywords: [
        'retraso global',
        'rgd',
        'descart',
        'tea',
        'prematur',
        'hipoxia',
        'intersubjetiv',
        'referencia conjunta',
        'estereotipia',
      ],
      differentialRationale:
        'El perfil clínico corresponde primariamente a Retraso Global del Desarrollo (RGD) secundario a antecedente de prematurez/hipoxia perinatal y agravado por sobreprotección familiar, descartando TEA Nivel 2 como diagnóstico primario. En Edgar Doll presenta ES = 25.8 meses y CS = 59 (déficit adaptativo global significativo en motor, vestido, esfínteres, alimentación y lenguaje). Aunque en IDEA obtiene 38 puntos por la afectación en Lenguaje y Simbolización, el perfil cualitativo demuestra preservación de la calidez afectiva, contacto visual comunicativo, referencia conjunta al llorar una par, consuelo recíproco y ausencia total de estereotipias o rigidez conductual.',
      bapCriteria: {
        actitudinales: [
          {
            id: 's_bap_act_1',
            label: 'Prejuicio segregador / derivación a CAM y bajas expectativas',
            keywords: ['cam', 'segreg', 'pertenec', 'prejuicio', 'expectativa', 'rebasad', 'exclui', 'rechaz'],
            expectedConcept: 'La educadora asume que Sofía "pertenece a un CAM" por usar pañal y no hablar, manteniéndola aislada al fondo sin expectativas de aprendizaje.',
          },
          {
            id: 's_bap_act_2',
            label: 'Sobreprotección familiar limitante de autonomía',
            keywords: ['sobreprote', 'abuela', 'hace todo', 'anticipa', 'autonom'],
            expectedConcept: 'Sobreprotección en el hogar (le dan de comer en la boca y anticipan necesidades) que frena la adquisición de habilidades adaptativas.',
          },
        ],
        pedagogicas: [
          {
            id: 's_bap_ped_1',
            label: 'Falta de diversificación curricular y abandono pedagógico en aula',
            keywords: ['hoja en blanco', 'fondo', 'adapt', 'dua', 'model', 'juego', 'sac', 'comunicaci', 'consigna'],
            expectedConcept: 'Mantenerla al fondo con una hoja en blanco sin modelamiento, sin Sistemas Aumentativos/Alternativos de Comunicación (SAAC) ni adecuación de actividades a su nivel evolutivo.',
          },
        ],
        organizativas: [
          {
            id: 's_bap_org_1',
            label: 'Condicionamiento de permanencia por pañal y falta de infraestructura',
            keywords: ['pañal', 'cambiador', 'regresan', 'condicion', 'higiene', 'protocolo', 'usaer', 'neuropediat', 'mobiliario', 'ergon'],
            expectedConcept: 'Condicionar su estancia escolar a que la madre acuda a cambiar el pañal (exclusión normativa), falta de cambiador/mobiliario adaptado y ausencia de vinculación con USAER 50 y salud.',
          },
        ],
      },
      adjustmentsCriteria: {
        metodologia: [
          {
            id: 's_aj_met_1',
            label: 'Andamiaje motor/comunicativo y modelamiento de juego funcional-simbólico',
            keywords: ['andamiaje', 'model', 'paso a paso', 'saac', 'gesto', 'juego', 'rutina', 'higiene', 'esfínter'],
            expectedConcept: 'Enseñanza paso a paso con modelamiento directo, estimulación de SAAC/tableros básicos de petición, programa gradual de control de esfínteres y juego mediado con pares.',
          },
        ],
        materiales: [
          {
            id: 's_aj_mat_1',
            label: 'Materiales adaptados de motricidad fina, alimentación y comunicación',
            keywords: ['grues', 'crayola', 'engrosador', 'cuchara', 'vaso', 'tablero', 'pictograma', 'velcro', 'adaptad'],
            expectedConcept: 'Crayolas gruesas/adaptadores de pinza, cubiertos ergonómicos, tarjetas de comunicación concreta (objetos/fotos reales) y prendas de fácil manejo.',
          },
        ],
        espacios: [
          {
            id: 's_aj_esp_1',
            label: 'Mobiliario ergonómico, ubicación cercana y área digna de higiene',
            keywords: ['silla', 'mesa', 'ergon', 'cerca', 'frente', 'baño', 'cambiador', 'acceso', 'desplaza'],
            expectedConcept: 'Silla y mesa ajustadas a su estatura en zona cercana a la docente, pasamanos/apoyo seguro en escalones y adecuación de área digna para higiene/cambio sin excluirla.',
          },
        ],
        evaluacion: [
          {
            id: 's_aj_eva_1',
            label: 'Evaluación basada en progreso individual e hitos funcionales',
            keywords: ['progreso', 'individual', 'funcional', 'lista de cotejo', 'registro', 'observa', 'avances', 'portafolio'],
            expectedConcept: 'Evaluación procesual referida a criterio propio (avances en intención comunicativa, agarre, seguimiento de rutina) mediante registro anecdótico y listas de cotejo funcionales.',
          },
        ],
        normativa: [
          {
            id: 's_aj_nor_1',
            label: 'Ley General de Educación / No condicionamiento de inscripción/permanencia',
            keywords: ['ley general', 'lge', 'inclusi', 'condicion', 'pañal', 'derecho', 'rechaz', 'enei', 'artículo'],
            expectedConcept: 'Ley General de Educación (Arts. 61–68) y lineamientos SEP de Educación Inclusiva: prohíben condicionar la permanencia escolar por uso de pañal o discapacidad, garantizando atención en escuela regular con USAER 50.',
          },
        ],
      },
      supervisorReferenceReport: {
        diagnosticSynthesis:
          'Retraso Global del Desarrollo (RGD) moderado, con perfil adaptativo descendido de forma homogénea en Edgar Doll (ES = 25.8 meses; CS = 59). Aunque en IDEA alcanza 38/96 puntos por rezago en lenguaje expresivo, ausencia de juego simbólico y pasividad motora, se descarta TEA Nivel 2 como diagnóstico primario debido a la conservación de la reciprocidad afectiva, contacto ocular comunicativo, referencia conjunta ante el malestar de pares y ausencia de estereotipias o rigidez conductual. Se sugiere interconsulta con Neuropediatría y Terapia Física/Lenguaje.',
        bapSummary: {
          actitudinales:
            'Prejuicio de segregación ("debería ir a un CAM"), bajas expectativas docentes y sobreprotección de la abuela que impide ensayos de autonomía en alimentación y vestido.',
          pedagogicas:
            'Aislamiento pedagógico al fondo del aula con una hoja en blanco, ausencia de modelamiento paso a paso, falta de SAAC y actividades no ajustadas a su nivel madurativo.',
          organizativas:
            'Condicionamiento discriminatorio de permanencia escolar por uso de pañal, carencia de área de higiene/mobiliario adaptado y falta de articulación con USAER 50 y sector salud.',
        },
        adjustmentsSummary: {
          metodologia:
            'Andamiaje con modelamiento directo paso a paso, introducción de gestos naturales y tablero visual básico de petición (SAAC), entrenamiento gradual en alimentación y esfínteres en acuerdo familia-escuela, y juego paralelo guiado.',
          materiales:
            'Engrosadores para crayolas, tijeras de resorte, cuchara anatómica, tarjetas fotográficas reales para elección de actividades y juguetes de encaje/causa-efecto funcionales.',
          espacios:
            'Ubicarla cerca de la docente y de pares modelos positivos, dotar mesa y silla acordes a su talla con apoyo podal, y habilitar espacio privado e higiénico para cambio sin retirar a la niña del plantel.',
          evaluacion:
            'Evaluación formativa por logros funcionales (incremento de señalamientos comunicativos, permanencia en tarea breve, participación en rutinas) sin comparar con el estándar cronológico grupal.',
          normativeBasis:
            'Ley General de Educación (Arts. 61–68), Constitución Art. 3° y LGDNNA: garantizan la permanencia, accesibilidad y provisión de ajustes razonables, prohibiendo rechazar o condicionar el servicio educativo por control de esfínteres o retraso del desarrollo.',
        },
      },
    },
  },

  // ============================================================================
  // CASO 3: PRACTICANTE 3 - LEO (TDL SEVERO + INHIBICIÓN SOCIAL REACTIVA)
  // ============================================================================
  {
    id: 'case_leo',
    practitionerId: 'p3',
    practitionerLabel: 'Practicante 3',
    practitionerFocus: 'Criterio Diferencial · TDL Severo con Inhibición Social Reactiva (Evitar Sobrediagnóstico TEA)',
    patientName: 'Leonardo "Leo" G. T.',
    patientCode: 'EXP-2026-039',
    chronologicalAgeLabel: '4 años 10 meses',
    chronologicalAgeMonths: 58,
    sex: 'Masculino',
    difficultyBadge: 'Caso C · Trampa Diagnóstica (TDL vs. TEA)',
    briefSummary:
      'Niño con lenguaje oral severamente ininteligible y retraimiento social en aula que el docente sospecha como autismo; presenta alta autonomía, simbolización rica y comunicación no verbal intacta.',
    record: {
      referralReason: {
        date: '23 de octubre de 2026',
        schoolName: 'Jardín de Niños "Narciso Mendoza"',
        grade: '3° de Preescolar (Grupo A)',
        referredBy: 'Mtro. Ernesto Salinas (Educador) preocupado por "mutismo selectivo o rasgos autistas"',
        serviceContext: 'Solicitud urgente de evaluación por rezago comunicativo e inhibición grupal previo al paso a educación primaria.',
        summary:
          'El docente canaliza a Leo señalando que "casi no habla, se queda callado en los círculos, no juega a la lotería ni recita con el grupo y parece que no entiende cuando se le dan indicaciones largas; en internet leí que eso puede ser autismo leve". Solicita confirmar o descartar TEA y orientar la intervención.',
        initialObservations: [
          'Edad Cronológica (EC): 4 años 10 meses (58 meses exactos).',
          'Asistencia regular; buen estado nutricional y agudeza auditiva normal (potenciales evocados auditivos normales a los 3 años).',
          'Hermano menor de 2 años con desarrollo típico.',
        ],
      },
      developmentalHistory: {
        informants: 'Entrevista clínica a ambos padres (Sra. Daniela T., 33 años, enfermera; Sr. Javier G., 35 años, comerciante).',
        pregnancyAndPerinatal:
          'Embarazo y parto a término sin complicaciones; Apgar 9/9. Sin antecedentes neurológicos ni hospitalizaciones.',
        motorMilestones:
          'Desarrollo motor típico y ágil: caminó a los 12 meses. Actualmente sube y baja escaleras alternando pies corriendo con equilibrio, anda en bicicleta con rueditas y tiene excelente motricidad fina (dibuja figura humana completa, árboles, dinosaurios y escenas detalladas con lápiz; recorta con precisión).',
        languageTrajectory:
          'Las primeras palabras aparecieron tardíamente a los 26 meses con múltiples omisiones de sílabas y sustitución severa de fonemas. Actualmente produce frases cortas telegráficas de 2 a 3 palabras ("papa cayo", "eta mía", "ma vamo paque") con inteligibilidad muy reducida (~35–40% para extraños) y agramatismo marcado. Sin embargo, se esfuerza intensamente por hacerse entender mediante mímica expresiva, señalamientos claros, cambios de entonación emocional y llevando objetos para explicar lo que ocurrió. Nunca ha presentado ecolalia ni inversión pronominal. Al contar una experiencia del día, se frustra y baja la mirada cuando nota que no le entienden, optando por callarse. Comprende bien conversaciones cotidianas en casa, aunque se confunde ante oraciones largas con subordinadas o consignas múltiples sin apoyo gestual.',
        autonomyAndSelfHelp: {
          feeding:
            'Totalmente independiente con cubiertos, vaso y empaques desde los 3 años; sin selectividad alimentaria sensorial.',
          dressing:
            'Se viste y desviste completamente solo (playera, pantalón, botones grandes de su bata escolar, suéter y calzado de velcro); únicamente solicita apoyo para nudos finos de agujetas.',
          toiletingAndHygiene:
            'Control total de esfínteres; acude solo al baño, realiza higiene adecuada y se lava manos y cara sin ayuda ni recordatorios.',
          mobilityAndPlay:
            'Ayuda activamente en tareas de casa (pone servilletas, guarda sus cosas). Se desplaza con seguridad en el patio y áreas conocidas de su unidad habitacional bajo vista de sus padres; sin embargo, en la escuela le da pena ir solo a pedir algo a otro salón o llevar un recado verbal a dirección porque teme que no le entiendan cuando habla. En su cuaderno traza bien líneas y círculos, aunque al copiar palabras de más de 4 letras se detiene inseguro por su dificultad fonológica-grafomotora.',
        },
        sensoryAndBehavioral:
          'Sin hipersensibilidad sensorial, sin estereotipias motoras ni rituales. Acepta con total tranquilidad cambios de horario, rutas o profesores suplentes. Muestra alta sensibilidad emocional: cuando ve a su hermano menor llorar o a un personaje triste en un cuento, frunce el ceño, se acerca a acariciarles el brazo y busca a mamá mirándola con preocupación para avisarle.',
        familyDynamics:
          'Padres afectuosos y atentos. Últimamente la madre ha empezado a responder por él frente a otros adultos ("es que Leo es muy penoso y no sabe decirlo") para evitar que se burle la gente o pase vergüenza, reforzando inadvertidamente su evitación verbal en público.',
      },
      schoolObservation: {
        teacherName: 'Mtro. Ernesto Salinas (6 años de experiencia)',
        observerRole: 'Observación directa en aula, patio de recreo y actividad de lectura en voz alta (2 sesiones de 45 min).',
        classroomRoutine:
          'Leo conoce perfectamente las rutinas y las sigue con flexibilidad. Cuando el maestro anunció de imprevisto que irían al salón de usos múltiples en lugar de usar plastilina, Leo sonrió entusiasmado, guardó sus cosas y se formó en la fila sin molestia alguna. No manifiesta conductas repetitivas.',
        peerInteraction:
          'Al inicio del recreo observa desde una banca, mostrando inhibición social reactiva cuando varios niños hablan rápido al mismo tiempo. Sin embargo, tiene un amigo cercano (Mateo S.) con quien juega intensamente a "los bomberos" y a "construir puentes": negocian roles mediante gestos y palabras cortas, se ríen juntos mirando al compañero para compartir la broma y comparten turnos. En cambio, en juegos competitivos verbales organizados por el maestro (como "Lotería de palabras" o "Simón dice rápido"), Leo se retira hacia la orilla y evita participar por vergüenza cuando los demás dicen "habla bien raro". Se niega totalmente a pasar al frente a cantar, recitar o exponer trabajos ante el grupo.',
        communicationInClass:
          'Presenta comunicación no verbal riquísima: hace contacto ocular cálido, alterna la mirada entre el avión que pasa por el patio y el observador señalándolo con el dedo índice para compartir el asombro (protodeclarativo intacto), usa gestos descriptivos amplios y responde inmediatamente cuando lo llaman por su nombre. Solo falla al decodificar instrucciones verbales largas dadas de espaldas por el docente mientras escribe en el pizarrón.',
        playAndFlexibility:
          'Juego simbólico sumamente rico y creativo: en el rincón de dramatización usó un bloque de madera como teléfono celular, fingió llamar a los bomberos haciendo sonidos de sirena, colocó un muñeco herido en una caja ("ambulancia") y le puso un curita imaginario. Imita espontáneamente bailes, gestos graciosos de sus amigos y acciones nuevas con fluidez.',
        teacherAttitudeAndPractices:
          'El docente mantiene una actitud bienintencionada pero confunde la inhibición comunicativa con autismo o falta de capacidad cognitiva, dejando de hacerle preguntas en clase ("para no exhibirlo, mejor ya no le pregunto nada y lo dejo dibujando"). Las actividades centrales del grupo dependen casi en un 90% de exposición oral, recitación coral rápida y dictado de instrucciones verbales complejas sin apoyo visual ni tiempo de procesamiento.',
        environmentalAndOrgFactors:
          'El grupo presenta burlas sutiles de dos compañeros cuando Leo intenta hablar ("habla como bebé"), sin que exista una estrategia escolar de sensibilización socioemocional ni reglas activas contra la burla. No se han implementado sistemas de apoyo visual/comunicativo en el aula ni canalización a Terapia de Lenguaje / USAER 50.',
      },
    },
    masterKey: {
      dollItems: {
        doll_28: { score: '+', rationale: 'Come de forma totalmente independiente desde los 3 años.' },
        doll_31: { score: '+', rationale: 'Utiliza palabras funcionales cotidianas.' },
        doll_33: { score: '+', rationale: 'Desenvuelve empaques de alimentos sin ayuda.' },
        doll_34: { score: '+/-', rationale: 'Combina 2 a 3 palabras telegráficas ("papa cayo", "ma vamo paque"), pero con inteligibilidad severamente reducida (~35–40%) y agramatismo.' },
        doll_35: { score: '+', rationale: 'Control total de esfínteres.' },
        doll_39: { score: '+', rationale: 'Bebe de vaso abierto y maneja cubiertos con total autonomía.' },
        doll_40: { score: '+', rationale: 'Se quita prendas sin ayuda.' },
        doll_42: { score: '+', rationale: 'Se pone suéter, playera y pantalón solo.' },
        doll_44: { score: '-', rationale: 'Cuando intenta relatar experiencias cotidianas no logra hacerse entender verbalmente y se inhibe bajando la mirada.' },
        doll_45: { score: '+', rationale: 'Sube y baja escaleras alternando pies corriendo con agilidad.' },
        doll_46: { score: '+/-', rationale: 'Juega cooperativamente con un amigo cercano en juego simbólico libre, pero se retira e inhibe en actividades grupales verbales del aula.' },
        doll_47: { score: '+', rationale: 'Se abotona botones grandes de su bata escolar solo.' },
        doll_48: { score: '+', rationale: 'Ayuda activamente guardando cosas y poniendo servilletas en casa.' },
        doll_50: { score: '+', rationale: 'Se lava y seca las manos sin ayuda.' },
        doll_49: { score: '-', rationale: 'Inhibición reactiva total para cantar, recitar o exponer trabajos frente al grupo.' },
        doll_51: { score: '+', rationale: 'Acude solo al sanitario y realiza higiene adecuada.' },
        doll_52: { score: '+', rationale: 'Se lava la cara sin ayuda ni recordatorios.' },
        doll_54: { score: '+', rationale: 'Se viste completamente solo excepto nudos finos de agujetas.' },
        doll_55: { score: '+', rationale: 'Excelente grafomotricidad: dibuja figura humana completa, árboles y escenas detalladas.' },
        doll_53: { score: '-', rationale: 'Le da pena desplazarse solo a otros salones o áreas escolares por temor a interactuar verbalmente.' },
        doll_56: { score: '-', rationale: 'Se retira de juegos competitivos con reglas verbales (lotería, Simón dice) ante burlas y frustración expresiva.' },
        doll_58: { score: '-', rationale: 'Traza dibujos pero se detiene inseguro al copiar letras/palabras por dificultad fonológico-grafomotora.' },
        doll_60: { score: '-', rationale: 'Rechaza llevar recados verbales a dirección por miedo a no hacerse entender.' },
        doll_61: { score: 'NO', rationale: 'Entorno urbano con supervisión adulta; sin oportunidad.' },
      },
      ideaDimensions: {
        idea_1: {
          score: 1,
          rationale: 'Puntuación 0 o máximo 1 (intermedio no autista): mantiene vínculo afectivo cálido con familia y juego recíproco con un amigo; su retraimiento en grupo grande es inhibición reactiva secundaria al TDL y burlas, NO déficit cualitativo autista.',
        },
        idea_2: {
          score: 0,
          rationale: 'Atención conjunta e intención protodeclarativa plenamente conservadas (señala aviones alternando mirada para compartir asombro, ríe mirando al compañero).',
        },
        idea_3: {
          score: 0,
          rationale: 'Capacidades intersubjetivas y empatía intactas (acaricia al hermano menor cuando llora, busca a mamá con preocupación para avisarle).',
        },
        idea_4: {
          score: 0,
          rationale: 'Todas las funciones comunicativas conservadas (pide, rechaza, comenta, bromea y comparte) mediante gestos descriptivos expresivos, mímica, entonación y palabras cortas; dificultad de habla NO equivale a déficit de función comunicativa.',
        },
        idea_5: {
          score: 2,
          rationale: 'Presenta severa limitación expresiva estructural (TDL fonológico-sintáctico, frases telegráficas), pero SIN ecolalia, inversión pronominal ni prosodia autista; no debe sobrepuntuarse en 4–6.',
        },
        idea_6: {
          score: 2,
          rationale: 'Comprende conversaciones cotidianas y lenguaje no literal/emocional, mostrando dificultad únicamente ante enunciados largos o subordinados complejos sin apoyo contextual (propio de TDL mixto/receptivo leve, no sordera central ni literalidad autista).',
        },
        idea_7: {
          score: 0,
          rationale: 'Anticipación flexible; acepta con entusiasmo cambios imprevistos de salón y horario.',
        },
        idea_8: {
          score: 0,
          rationale: 'Ausencia total de estereotipias motoras, rituales o intereses restringidos.',
        },
        idea_9: {
          score: 0,
          rationale: 'Sentido de la actividad propio intacto y creativo.',
        },
        idea_10: {
          score: 0,
          rationale: 'Juego simbólico rico y complejo (usa bloque como teléfono, crea escena de bomberos/ambulancia y curita imaginario). Dato decisivo para descartar TEA.',
        },
        idea_11: {
          score: 0,
          rationale: 'Imita espontáneamente bailes, gestos graciosos y acciones nuevas de sus compañeros.',
        },
        idea_12: {
          score: 0,
          rationale: 'Suspensión simbólica intacta: sustituye propiedades reales de objetos (bloque = teléfono) y usa gestos representacionales complejos.',
        },
      },
      primaryDiagnosis: 'Trastorno del Desarrollo del Lenguaje (TDL)',
      acceptedDiagnosisKeywords: [
        'tdl',
        'tel',
        'lenguaje',
        'inhibici',
        'reactiva',
        'descarta tea',
        'no es tea',
        'simbólico',
        'pragm',
      ],
      differentialRationale:
        'Leo presenta un Trastorno del Desarrollo del Lenguaje (TDL) severo (componente fonológico-morfosintáctico expresivo y leve afectación receptiva en estructuras complejas) con inhibición social reactiva secundaria a la frustración comunicativa y burlas escolares. Se DESCARTA categóricamente TEA: en IDEA obtiene apenas 5/96 puntos (muy por debajo de cualquier perfil del espectro), demostrando protodeclarativos intactos, empatía afectiva, juego simbólico complejo, imitación espontánea y total flexibilidad ante cambios. En Edgar Doll (ES = 51.3 m; CS = 88, Normal Bajo) las habilidades de autoayuda están conservadas (>58 m), concentrándose el rezago exclusivamente en los ítems de comunicación verbal y socialización expuesta.',
      bapCriteria: {
        actitudinales: [
          {
            id: 'l_bap_act_1',
            label: 'Burlas de pares y sobreprotección/exclusión participativa',
            keywords: ['burla', 'habla como bebé', 'vergüenza', 'sobreprote', 'no le pregunto', 'exhibir', 'prejuicio', 'exclui'],
            expectedConcept: 'Burlas de compañeros ("habla como bebé") sin intervención normativa, sumadas a que el docente dejó de hacerle preguntas y la madre habla por él.',
          },
        ],
        pedagogicas: [
          {
            id: 'l_bap_ped_1',
            label: 'Prácticas centradas 90% en oralidad rápida sin apoyos visuales ni tiempos de respuesta',
            keywords: ['oral', 'verbal', 'exposi', 'visual', 'espaldas', 'pizarrón', 'tiempo', 'dua', 'alternativ'],
            expectedConcept: 'Dependencia casi total de exposición oral y consignas largas dadas de espaldas sin apoyos visuales, gestuales ni alternativas de expresión no verbal.',
          },
        ],
        organizativas: [
          {
            id: 'l_bap_org_1',
            label: 'Falta de protocolo anti-burlas y ausencia de canalización USAER 50 / Terapia de Lenguaje',
            keywords: ['protocolo', 'convivencia', 'burla', 'usaer', 'terapia de lenguaje', 'canaliza', 'sensibiliz', 'reglas'],
            expectedConcept: 'Ausencia de acuerdos de convivencia inclusiva contra burlas lingüísticas y falta de articulación con Terapia de Lenguaje / USAER 50 antes del tránsito a primaria.',
          },
        ],
      },
      adjustmentsCriteria: {
        metodologia: [
          {
            id: 'l_aj_met_1',
            label: 'Modelamiento lingüístico positivo, consignas cortas y participación multimodal',
            keywords: ['model', 'expan', 'frente', 'cort', 'gesto', 'tiempo', 'pareja', 'pequeño', 'no forzar'],
            expectedConcept: 'Dar consignas de frente con apoyo gestual/visual, expandir sus frases sin corregir punitivamente, respetar tiempo de respuesta y fomentar participación en parejas o grupos pequeños.',
          },
        ],
        materiales: [
          {
            id: 'l_aj_mat_1',
            label: 'Apoyos visuales, tarjetas de vocabulario y tableros para juegos con reglas',
            keywords: ['visual', 'tarjeta', 'imagen', 'pictograma', 'lotería', 'secuencia', 'dibujo', 'apoyo'],
            expectedConcept: 'Tarjetas visuales de vocabulario/rutina, apoyos gráficos en juegos de mesa (ej. lotería visual sin exigir respuesta oral rápida) y recursos para expresión por dibujo/señalamiento.',
          },
        ],
        espacios: [
          {
            id: 'l_aj_esp_1',
            label: 'Ubicación frontal con visibilidad facial y rincones de trabajo en parejas',
            keywords: ['frente', 'cerca', 'visib', 'cara', 'pareja', 'ruido', 'acústic', 'espacio'],
            expectedConcept: 'Ubicarlo frente al docente para lectura labio-facial y gestual, reducir ruido ambiental en momentos de instrucción y habilitar mesas de trabajo en binas con su amigo guía.',
          },
        ],
        evaluacion: [
          {
            id: 'l_aj_eva_1',
            label: 'Evaluación por desempeño no verbal, dibujos, señalamiento y productos',
            keywords: ['dibujo', 'señal', 'no verbal', 'producto', 'portafolio', 'sin exponer', 'oral', 'observa'],
            expectedConcept: 'Evaluar comprensión y aprendizajes mediante señalamiento de imágenes, dramatización con títeres/dibujos y demostración práctica, evitando calificarlo negativamente por ininteligibilidad oral.',
          },
        ],
        normativa: [
          {
            id: 'l_aj_nor_1',
            label: 'Ley General de Educación / Derecho a la no discriminación y participación',
            keywords: ['ley general', 'lge', 'inclusi', 'discrimin', 'participa', 'derecho', 'bap', 'ajuste razonable'],
            expectedConcept: 'Ley General de Educación (Arts. 61–68), DUA y Derechos de la Niñez: garantizar el derecho a expresarse por múltiples vías y erradicar la discriminación lingüística en el aula.',
          },
        ],
      },
      supervisorReferenceReport: {
        diagnosticSynthesis:
          'Trastorno del Desarrollo del Lenguaje (TDL) severo de predominio expresivo (fonológico-morfosintáctico) con inhibición social reactiva secundaria. El Inventario IDEA arroja apenas 5/96 puntos, descartando rotundamente un Trastorno del Espectro Autista: Leo posee atención conjunta y protodeclarativos intactos, empatía afectiva, juego simbólico elaborado (bloque como teléfono, escena de bomberos) y plena flexibilidad. En Edgar Doll alcanza ES = 51.3 meses (CS = 88, Normal Bajo), mostrando un rezago selectivo en comunicación verbal y socialización expuesta frente a una excelente autonomía física.',
        bapSummary: {
          actitudinales:
            'Burlas de compañeros por su forma de hablar, omisión participativa del docente ("para no exhibirlo ya no le pregunto") y sobreprotección comunicativa de la madre al responder por él.',
          pedagogicas:
            'Metodología centrada en el canal oral rápido y exposición frente al grupo, consignas largas dadas de espaldas sin apoyos visuales y ausencia de formas alternativas de participación.',
          organizativas:
            'Inexistencia de protocolos escolares de convivencia inclusiva contra burlas y falta de canalización oportuna a Terapia de Lenguaje / USAER 50 previa al ingreso a primaria.',
        },
        adjustmentsSummary: {
          metodologia:
            'Instrucciones breves dadas de frente con apoyo visual y gestual; reformulación positiva de sus enunciados sin corrección humillante; trabajo colaborativo en parejas o tríos antes de dinámicas grupales y talleres áulicos de respeto a la diversidad comunicativa.',
          materiales:
            'Tarjetas de apoyo visual para secuencias narrativas, lotería/juegos con pictogramas que permitan señalar o parear sin presión oral, y cuaderno puente casa-escuela con imágenes del día.',
          espacios:
            'Asiento preferencial frente al docente para favorecer contacto visual y lectura gestual; zonas acústicamente cuidadas para diálogo en grupos pequeños.',
          evaluacion:
            'Valoración de aprendizajes mediante producciones gráficas (dibujos detallados), ejecución práctica, señalamiento y dramatización guiada, evitando que la expresión oral sea el único criterio evaluativo.',
          normativeBasis:
            'Enmarcado en la Ley General de Educación (Arts. 61–68 sobre Educación Inclusiva y Diseño Universal), la ENEI y la LGDNNA, asegurando su derecho a ser escuchado y evaluado con equidad comunicativa libre de burlas.',
        },
      },
    },
  },
];
