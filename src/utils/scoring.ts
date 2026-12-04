import { DOLL_BASAL_MONTHS, DOLL_CATEGORIES, DOLL_ITEMS, IDEA_AREAS, IDEA_DIMENSIONS } from '../data/instruments';
import {
  AuditMatchStatus,
  AuditReport,
  ClinicalCase,
  DollCategoryCode,
  DollItemAudit,
  DollScoreValue,
  IdeaDimensionAudit,
  InclusionFormData,
  RubricCategoryAudit,
  RubricCriterion,
} from '../types/clinical';

function normalizeSpanish(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function dollNumericCredit(score: DollScoreValue | undefined, itemIndex: number, allScores: Record<string, DollScoreValue | undefined>): number {
  if (!score || score === '-') return 0;
  if (score === '+') return 1;
  if (score === '+/-') return 0.5;
  // Rule for 'NO' (Sin oportunidad) in Vineland / Edgar Doll:
  // Full credit (1.0) if below lowest failure (basal region), 0.5 if between basal and ceiling (items passed above), 0 if above ceiling.
  let hasPassedAbove = false;
  for (let i = itemIndex + 1; i < DOLL_ITEMS.length; i++) {
    const s = allScores[DOLL_ITEMS[i].id];
    if (s === '+' || s === '+/-') {
      hasPassedAbove = true;
      break;
    }
  }
  let hasFailedBelow = false;
  for (let i = 0; i < itemIndex; i++) {
    const s = allScores[DOLL_ITEMS[i].id];
    if (s === '-' || s === '+/-') {
      hasFailedBelow = true;
      break;
    }
  }
  if (!hasFailedBelow && hasPassedAbove) return 1;
  if (hasPassedAbove) return 0.5;
  return 0;
}

export interface DollMetrics {
  esMonths: number;
  cs: number;
  classification: string;
  answeredCount: number;
  totalItems: number;
  categoryBreakdown: {
    code: DollCategoryCode;
    label: string;
    earned: number;
    possible: number;
    percent: number;
  }[];
}

export function getCsClassification(cs: number): string {
  if (cs >= 115) return 'Madurez Social Superior';
  if (cs >= 90) return 'Madurez Social Promedio (Normal)';
  if (cs >= 80) return 'Normal Bajo / Limítrofe';
  if (cs >= 70) return 'Zona Marginal (Rezago Adaptativo Leve)';
  if (cs >= 55) return 'Déficit Adaptativo Moderado';
  return 'Déficit Adaptativo Significativo';
}

export function computeDollMetrics(
  scores: Record<string, DollScoreValue | undefined>,
  chronologicalAgeMonths: number
): DollMetrics {
  let addedMonths = 0;
  let answeredCount = 0;

  const catTotals: Record<string, { earned: number; possible: number }> = {};

  DOLL_ITEMS.forEach((item, index) => {
    const val = scores[item.id];
    if (val) answeredCount += 1;
    const credit = dollNumericCredit(val, index, scores);
    addedMonths += credit * item.monthWeight;

    if (!catTotals[item.category]) {
      catTotals[item.category] = { earned: 0, possible: 0 };
    }
    catTotals[item.category].earned += credit;
    catTotals[item.category].possible += 1;
  });

  const esMonths = Number((DOLL_BASAL_MONTHS + addedMonths).toFixed(1));
  const cs = chronologicalAgeMonths > 0 ? Math.round((esMonths / chronologicalAgeMonths) * 100) : 0;

  const categoryBreakdown = (Object.keys(DOLL_CATEGORIES) as DollCategoryCode[])
    .filter((code) => catTotals[code])
    .map((code) => {
      const { earned, possible } = catTotals[code];
      return {
        code,
        label: DOLL_CATEGORIES[code],
        earned: Number(earned.toFixed(1)),
        possible,
        percent: possible > 0 ? Math.round((earned / possible) * 100) : 0,
      };
    });

  return {
    esMonths,
    cs,
    classification: getCsClassification(cs),
    answeredCount,
    totalItems: DOLL_ITEMS.length,
    categoryBreakdown,
  };
}

export interface IdeaMetrics {
  areaTotals: Record<string, number>;
  totalScore: number;
  answeredCount: number;
  interpretationLabel: string;
  interpretationNote: string;
}

export function getIdeaInterpretation(total: number): { label: string; note: string } {
  if (total <= 18) {
    return {
      label: 'Sin perfil clínico compatible con TEA',
      note: 'Puntaje muy bajo; si existen elevaciones aisladas en Lenguaje/Relación, valorar diagnósticos diferenciales (TDL, timidez/inhibición reactiva) antes de atribuir espectro autista.',
    };
  }
  if (total <= 29) {
    return {
      label: 'Zona limítrofe / Rasgos leves (valorar diferencial)',
      note: 'Puede observarse en perfiles TEA muy leves o en Retraso Global del Desarrollo / trastornos específicos sin núcleo autista. Requiere analizar si hay afectación cualitativa en las 4 áreas.',
    };
  }
  if (total <= 45) {
    return {
      label: 'Perfil compatible con TEA Nivel 1 / Moderado-Leve',
      note: 'Alteración cualitativa significativa distribuida en relación social, comunicación pragmática, flexibilidad y simbolización; correlacionar con Edad Social.',
    };
  }
  if (total <= 65) {
    return {
      label: 'Perfil compatible con TEA Nivel 2 / Moderado-Severo',
      note: 'Compromiso marcado de la comunicación funcional, intersubjetividad, anticipación y actividad simbólica; requiere apoyos sustanciales.',
    };
  }
  return {
    label: 'Perfil compatible con TEA Nivel 3 / Severo',
    note: 'Afectación profunda del espectro (cuadro clásico severo); requiere apoyos muy sustanciales y sistemas aumentativos/alternativos.',
  };
}

export function computeIdeaMetrics(scores: Record<string, number | undefined>): IdeaMetrics {
  const areaTotals: Record<string, number> = {
    area_1: 0,
    area_2: 0,
    area_3: 0,
    area_4: 0,
  };
  let totalScore = 0;
  let answeredCount = 0;

  IDEA_DIMENSIONS.forEach((dim) => {
    const val = scores[dim.id];
    if (typeof val === 'number') {
      answeredCount += 1;
      areaTotals[dim.areaId] += val;
      totalScore += val;
    }
  });

  const interp = getIdeaInterpretation(totalScore);

  return {
    areaTotals,
    totalScore,
    answeredCount,
    interpretationLabel: interp.label,
    interpretationNote: interp.note,
  };
}

function compareDollScore(
  userScore: DollScoreValue | undefined,
  masterScore: DollScoreValue,
  itemIndex: number,
  userAll: Record<string, DollScoreValue | undefined>,
  masterAll: Record<string, DollScoreValue | undefined>
): AuditMatchStatus {
  if (!userScore) return 'critical';
  if (userScore === masterScore) return 'exact';

  const uVal = dollNumericCredit(userScore, itemIndex, userAll);
  const mVal = dollNumericCredit(masterScore, itemIndex, masterAll);
  const diff = Math.abs(uVal - mVal);
  if (diff <= 0.5) return 'minor';
  return 'critical';
}

function evaluateRubricCriteria(text: string, criteria: RubricCriterion[], categoryLabel: string): RubricCategoryAudit {
  const norm = normalizeSpanish(text);
  const matchedCriteria: string[] = [];
  const missedCriteria: { label: string; expectedConcept: string }[] = [];

  criteria.forEach((c) => {
    const hit = c.keywords.some((kw) => norm.includes(normalizeSpanish(kw)));
    if (hit && norm.length >= 15) {
      matchedCriteria.push(c.label);
    } else {
      missedCriteria.push({ label: c.label, expectedConcept: c.expectedConcept });
    }
  });

  const scorePercent = criteria.length > 0 ? Math.round((matchedCriteria.length / criteria.length) * 100) : 100;
  let status: AuditMatchStatus = 'critical';
  if (scorePercent >= 80) status = 'exact';
  else if (scorePercent >= 40) status = 'minor';

  return {
    categoryLabel,
    matchedCriteria,
    missedCriteria,
    scorePercent,
    status,
  };
}

export function evaluateAuditReport(
  clinicalCase: ClinicalCase,
  dollScores: Record<string, DollScoreValue | undefined>,
  ideaScores: Record<string, number | undefined>,
  inclusion: InclusionFormData
): AuditReport {
  const masterDollMap: Record<string, DollScoreValue> = {};
  DOLL_ITEMS.forEach((it) => {
    masterDollMap[it.id] = clinicalCase.masterKey.dollItems[it.id].score;
  });

  const userDollMetrics = computeDollMetrics(dollScores, clinicalCase.chronologicalAgeMonths);
  const masterDollMetrics = computeDollMetrics(masterDollMap, clinicalCase.chronologicalAgeMonths);

  let dollExactCount = 0;
  let dollMinorCount = 0;
  let dollCriticalCount = 0;

  const dollAudits: DollItemAudit[] = DOLL_ITEMS.map((item, idx) => {
    const masterEntry = clinicalCase.masterKey.dollItems[item.id];
    const userScore = dollScores[item.id] ?? null;
    const status = compareDollScore(dollScores[item.id], masterEntry.score, idx, dollScores, masterDollMap);
    if (status === 'exact') dollExactCount += 1;
    else if (status === 'minor') dollMinorCount += 1;
    else dollCriticalCount += 1;

    return {
      item,
      userScore,
      masterScore: masterEntry.score,
      status,
      rationale: masterEntry.rationale,
    };
  });

  const masterIdeaMap: Record<string, number> = {};
  IDEA_DIMENSIONS.forEach((dim) => {
    masterIdeaMap[dim.id] = clinicalCase.masterKey.ideaDimensions[dim.id].score;
  });

  const userIdeaMetrics = computeIdeaMetrics(ideaScores);
  const masterIdeaMetrics = computeIdeaMetrics(masterIdeaMap);

  let ideaExactCount = 0;
  let ideaMinorCount = 0;
  let ideaCriticalCount = 0;

  const ideaAudits: IdeaDimensionAudit[] = IDEA_DIMENSIONS.map((dimension) => {
    const masterEntry = clinicalCase.masterKey.ideaDimensions[dimension.id];
    const uScore = typeof ideaScores[dimension.id] === 'number' ? (ideaScores[dimension.id] as number) : null;
    const diff = uScore === null ? 99 : Math.abs(uScore - masterEntry.score);

    let status: AuditMatchStatus = 'critical';
    if (diff === 0) {
      status = 'exact';
      ideaExactCount += 1;
    } else if (diff === 1) {
      status = 'minor';
      ideaMinorCount += 1;
    } else {
      status = 'critical';
      ideaCriticalCount += 1;
    }

    return {
      dimension,
      userScore: uScore,
      masterScore: masterEntry.score,
      diff,
      status,
      rationale: masterEntry.rationale,
    };
  });

  // Differential Diagnosis Audit
  const categoryMatch =
    normalizeSpanish(inclusion.diagnosticCategory) === normalizeSpanish(clinicalCase.masterKey.primaryDiagnosis);
  const diagText = normalizeSpanish(`${inclusion.diagnosticCategory} ${inclusion.diagnosticJustification}`);
  const keywordsMatched = clinicalCase.masterKey.acceptedDiagnosisKeywords.filter((kw) =>
    diagText.includes(normalizeSpanish(kw))
  );

  let diagStatus: AuditMatchStatus = 'critical';
  if (categoryMatch && keywordsMatched.length >= 3) {
    diagStatus = 'exact';
  } else if (categoryMatch || keywordsMatched.length >= 2) {
    diagStatus = 'minor';
  }

  const diagnosisAudit = {
    categoryMatch,
    keywordsMatched,
    keywordsTotal: clinicalCase.masterKey.acceptedDiagnosisKeywords.length,
    status: diagStatus,
    feedback: clinicalCase.masterKey.differentialRationale,
  };

  // BAP Audits
  const bapAudits: RubricCategoryAudit[] = [
    evaluateRubricCriteria(
      inclusion.bapActitudinales,
      clinicalCase.masterKey.bapCriteria.actitudinales,
      'BAP Actitudinales'
    ),
    evaluateRubricCriteria(
      inclusion.bapPedagogicas,
      clinicalCase.masterKey.bapCriteria.pedagogicas,
      'BAP Pedagógicas'
    ),
    evaluateRubricCriteria(
      inclusion.bapOrganizativas,
      clinicalCase.masterKey.bapCriteria.organizativas,
      'BAP Organizativas'
    ),
  ];

  // Adjustments Audits
  const adjustmentsAudits: RubricCategoryAudit[] = [
    evaluateRubricCriteria(
      inclusion.ajusteMetodologia,
      clinicalCase.masterKey.adjustmentsCriteria.metodologia,
      'Ajustes en Metodología'
    ),
    evaluateRubricCriteria(
      inclusion.ajusteMateriales,
      clinicalCase.masterKey.adjustmentsCriteria.materiales,
      'Ajustes en Materiales'
    ),
    evaluateRubricCriteria(
      inclusion.ajusteEspacios,
      clinicalCase.masterKey.adjustmentsCriteria.espacios,
      'Ajustes en Espacios'
    ),
    evaluateRubricCriteria(
      inclusion.ajusteEvaluacion,
      clinicalCase.masterKey.adjustmentsCriteria.evaluacion,
      'Ajustes en Evaluación'
    ),
    evaluateRubricCriteria(
      inclusion.marcoNormativo,
      clinicalCase.masterKey.adjustmentsCriteria.normativa,
      'Marco Normativo (LGE / Inclusión)'
    ),
  ];

  // Overall Calibration Score (Weighted: Doll 30%, IDEA 35%, Diagnosis 15%, BAP+Adjustments 20%)
  const dollScorePct = ((dollExactCount * 1 + dollMinorCount * 0.5) / DOLL_ITEMS.length) * 100;
  const ideaScorePct = ((ideaExactCount * 1 + ideaMinorCount * 0.5) / IDEA_DIMENSIONS.length) * 100;
  const diagScorePct = diagStatus === 'exact' ? 100 : diagStatus === 'minor' ? 60 : 15;
  const rubricAll = [...bapAudits, ...adjustmentsAudits];
  const rubricPct =
    rubricAll.reduce((acc, r) => acc + r.scorePercent, 0) / Math.max(1, rubricAll.length);

  const overallCalibrationPercent = Math.round(
    dollScorePct * 0.3 + ideaScorePct * 0.35 + diagScorePct * 0.15 + rubricPct * 0.2
  );

  return {
    dollAudits,
    userES: userDollMetrics.esMonths,
    userCS: userDollMetrics.cs,
    masterES: masterDollMetrics.esMonths,
    masterCS: masterDollMetrics.cs,
    dollExactCount,
    dollMinorCount,
    dollCriticalCount,
    ideaAudits,
    userIdeaAreas: userIdeaMetrics.areaTotals,
    masterIdeaAreas: masterIdeaMetrics.areaTotals,
    userIdeaTotal: userIdeaMetrics.totalScore,
    masterIdeaTotal: masterIdeaMetrics.totalScore,
    ideaExactCount,
    ideaMinorCount,
    ideaCriticalCount,
    diagnosisAudit,
    bapAudits,
    adjustmentsAudits,
    overallCalibrationPercent,
  };
}

export function getAreaMeta(areaId: string) {
  return IDEA_AREAS.find((a) => a.id === areaId);
}
