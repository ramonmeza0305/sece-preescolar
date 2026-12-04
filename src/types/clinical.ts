export type PractitionerId = 'p1' | 'p2' | 'p3';

export type DollScoreValue = '+' | '+/-' | '-' | 'NO';

export type DollCategoryCode = 'AG' | 'AA' | 'AV' | 'L' | 'O' | 'C' | 'AD' | 'S';

export interface DollItem {
  id: string;
  number: number;
  bandId: 'band_1_2' | 'band_2_3' | 'band_3_4' | 'band_4_5' | 'band_5_6';
  bandLabel: string;
  category: DollCategoryCode;
  categoryLabel: string;
  title: string;
  description: string;
  monthWeight: number;
}

export interface IdeaLevelDescriptor {
  score: number; // 0 to 8
  isCanonical: boolean;
  label: string;
  description: string;
}

export interface IdeaDimension {
  id: string;
  number: number; // 1 to 12
  areaId: 'area_1' | 'area_2' | 'area_3' | 'area_4';
  areaTitle: string;
  title: string;
  clinicalFocus: string;
  levels: IdeaLevelDescriptor[]; // 0..8
}

export interface ClinicalRecordSection {
  referralReason: {
    date: string;
    schoolName: string;
    grade: string;
    referredBy: string;
    serviceContext: string;
    summary: string;
    initialObservations: string[];
  };
  developmentalHistory: {
    informants: string;
    pregnancyAndPerinatal: string;
    motorMilestones: string;
    languageTrajectory: string;
    autonomyAndSelfHelp: {
      feeding: string;
      dressing: string;
      toiletingAndHygiene: string;
      mobilityAndPlay: string;
    };
    sensoryAndBehavioral: string;
    familyDynamics: string;
  };
  schoolObservation: {
    teacherName: string;
    observerRole: string;
    classroomRoutine: string;
    peerInteraction: string;
    communicationInClass: string;
    playAndFlexibility: string;
    teacherAttitudeAndPractices: string;
    environmentalAndOrgFactors: string;
  };
}

export interface MasterKeyItemExplanation {
  score: DollScoreValue;
  rationale: string;
}

export interface MasterKeyIdeaExplanation {
  score: number;
  rationale: string;
}

export interface RubricCriterion {
  id: string;
  label: string;
  keywords: string[];
  expectedConcept: string;
}

export interface CaseMasterKey {
  dollItems: Record<string, MasterKeyItemExplanation>;
  ideaDimensions: Record<string, MasterKeyIdeaExplanation>;
  primaryDiagnosis: string;
  acceptedDiagnosisKeywords: string[];
  differentialRationale: string;
  bapCriteria: {
    actitudinales: RubricCriterion[];
    pedagogicas: RubricCriterion[];
    organizativas: RubricCriterion[];
  };
  adjustmentsCriteria: {
    metodologia: RubricCriterion[];
    materiales: RubricCriterion[];
    espacios: RubricCriterion[];
    evaluacion: RubricCriterion[];
    normativa: RubricCriterion[];
  };
  supervisorReferenceReport: {
    diagnosticSynthesis: string;
    bapSummary: {
      actitudinales: string;
      pedagogicas: string;
      organizativas: string;
    };
    adjustmentsSummary: {
      metodologia: string;
      materiales: string;
      espacios: string;
      evaluacion: string;
      normativeBasis: string;
    };
  };
}

export interface ClinicalCase {
  id: string;
  practitionerId: PractitionerId;
  practitionerLabel: string;
  practitionerFocus: string;
  patientName: string;
  patientCode: string;
  chronologicalAgeLabel: string;
  chronologicalAgeMonths: number;
  sex: 'Masculino' | 'Femenino';
  difficultyBadge: string;
  briefSummary: string;
  record: ClinicalRecordSection;
  masterKey: CaseMasterKey;
}

export interface InclusionFormData {
  diagnosticCategory: string;
  diagnosticJustification: string;
  bapActitudinales: string;
  bapPedagogicas: string;
  bapOrganizativas: string;
  ajusteMetodologia: string;
  ajusteMateriales: string;
  ajusteEspacios: string;
  ajusteEvaluacion: string;
  marcoNormativo: string;
}

export interface PractitionerSessionState {
  caseId: string;
  dollScores: Record<string, DollScoreValue | undefined>;
  ideaScores: Record<string, number | undefined>;
  inclusion: InclusionFormData;
  timerSecondsLeft: number;
  timerRunning: boolean;
  startedAt?: number;
  lastUpdated: number;
}

export type AuditMatchStatus = 'exact' | 'minor' | 'critical';

export interface DollItemAudit {
  item: DollItem;
  userScore: DollScoreValue | null;
  masterScore: DollScoreValue;
  status: AuditMatchStatus;
  rationale: string;
}

export interface IdeaDimensionAudit {
  dimension: IdeaDimension;
  userScore: number | null;
  masterScore: number;
  diff: number;
  status: AuditMatchStatus;
  rationale: string;
}

export interface RubricCategoryAudit {
  categoryLabel: string;
  matchedCriteria: string[];
  missedCriteria: { label: string; expectedConcept: string }[];
  scorePercent: number;
  status: AuditMatchStatus;
}

export interface AuditReport {
  dollAudits: DollItemAudit[];
  userES: number;
  userCS: number;
  masterES: number;
  masterCS: number;
  dollExactCount: number;
  dollMinorCount: number;
  dollCriticalCount: number;
  ideaAudits: IdeaDimensionAudit[];
  userIdeaAreas: Record<string, number>;
  masterIdeaAreas: Record<string, number>;
  userIdeaTotal: number;
  masterIdeaTotal: number;
  ideaExactCount: number;
  ideaMinorCount: number;
  ideaCriticalCount: number;
  diagnosisAudit: {
    categoryMatch: boolean;
    keywordsMatched: string[];
    keywordsTotal: number;
    status: AuditMatchStatus;
    feedback: string;
  };
  bapAudits: RubricCategoryAudit[];
  adjustmentsAudits: RubricCategoryAudit[];
  overallCalibrationPercent: number;
}
