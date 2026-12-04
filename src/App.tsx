import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  ArrowLeft,
  ClipboardList,
  FileCheck2,
  Layers,
  Lock,
  RotateCcw,
} from 'lucide-react';
import { AuditReportView } from './components/AuditReportView';
import {
  ClinicalProgressBar,
  ClinicalStageId,
} from './components/ClinicalProgressBar';
import { DatabaseHistoryModal } from './components/DatabaseHistoryModal';
import { DollCaptureTab } from './components/DollCaptureTab';
import { ExpedientePanel, RecordTab } from './components/ExpedientePanel';
import { IdeaCaptureTab } from './components/IdeaCaptureTab';
import { InclusionTab } from './components/InclusionTab';
import { PractitionerSelector } from './components/PractitionerSelector';
import {
  SpotlightTourOverlay,
  TourGuideStepConfig,
} from './components/SpotlightTourOverlay';
import { SupervisorProtocolModal } from './components/SupervisorGuidePanel';
import { CLINICAL_CASES } from './data/cases';
import {
  auth,
  DEFAULT_DELIVERY_DAYS,
  EvaluationDraftDoc,
  PractitionerProfileDoc,
  saveAuditSubmission,
  saveEvaluationDraft,
  savePractitionerProfile,
  saveSupervisorConfig,
  signInPractitionerWithGoogle,
  signOutPractitioner,
  SubmissionDoc,
  subscribeAllEvaluationDrafts,
  subscribePractitionerProfile,
  subscribeSubmissions,
  subscribeSupervisorConfig,
  subscribeUserEvaluations,
  SUPERVISOR_EMAIL,
  SupervisorConfigDoc,
} from './firebase';
import {
  ClinicalCase,
  DollScoreValue,
  InclusionFormData,
  PractitionerId,
  PractitionerSessionState,
} from './types/clinical';
import { evaluateAuditReport } from './utils/scoring';

const INITIAL_TIMER_SECONDS = 0;

function computeElapsedDays(startedAt?: number, endAt?: number): number {
  if (!startedAt) return 1;
  const diff = Math.max(0, (endAt ?? Date.now()) - startedAt);
  return Math.max(1, Math.floor(diff / 86400000) + 1);
}

type ConsoleTab = 'doll' | 'idea' | 'inclusion';

const RECORD_TAB_LABELS: Record<RecordTab, string> = {
  canalizacion: 'Canalización',
  desarrollo: 'Historia (Padres)',
  escolar: 'Contexto Escolar',
};

const RECORD_TAB_ORDER: RecordTab[] = ['canalizacion', 'desarrollo', 'escolar'];

function createEmptyInclusion(): InclusionFormData {
  return {
    diagnosticCategory: '',
    diagnosticJustification: '',
    bapActitudinales: '',
    bapPedagogicas: '',
    bapOrganizativas: '',
    ajusteMetodologia: '',
    ajusteMateriales: '',
    ajusteEspacios: '',
    ajusteEvaluacion: '',
    marcoNormativo: '',
  };
}

function createInitialSession(caseId: string): PractitionerSessionState {
  return {
    caseId,
    dollScores: {},
    ideaScores: {},
    inclusion: createEmptyInclusion(),
    timerSecondsLeft: INITIAL_TIMER_SECONDS,
    timerRunning: false,
    startedAt: Date.now(),
    lastUpdated: Date.now(),
  };
}

export default function App() {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<PractitionerProfileDoc | null>(null);
  const [dbEvaluationsMeta, setDbEvaluationsMeta] = useState<Record<string, boolean>>({});
  const [submissions, setSubmissions] = useState<SubmissionDoc[]>([]);
  const [draftEvaluations, setDraftEvaluations] = useState<EvaluationDraftDoc[]>([]);
  const [supervisorConfig, setSupervisorConfig] = useState<SupervisorConfigDoc>({
    deliveryDays: DEFAULT_DELIVERY_DAYS,
    deliveryNotes: '',
    updatedByEmail: SUPERVISOR_EMAIL,
  });
  const [hasSupervisorConfigInDb, setHasSupervisorConfigInDb] = useState(false);
  const [asyncError, setAsyncError] = useState<Error | null>(null);

  const [selectedPractitioner, setSelectedPractitioner] = useState<PractitionerId | null>(null);
  const [activeRecordTab, setActiveRecordTab] = useState<RecordTab>('canalizacion');
  const [visitedRecordTabs, setVisitedRecordTabs] = useState<Record<string, RecordTab[]>>({});
  const [activeConsoleTab, setActiveConsoleTab] = useState<ConsoleTab>('doll');
  const [showAudit, setShowAudit] = useState(false);
  const [savedAuditToDb, setSavedAuditToDb] = useState(false);
  const [isAuditing, setIsAuditing] = useState(false);

  const [reviewedRecord, setReviewedRecord] = useState<{
    clinicalCase: ClinicalCase;
    practitionerFullName: string;
    practitionerEmail?: string;
    dollScores: Record<string, DollScoreValue | undefined>;
    ideaScores: Record<string, number | undefined>;
    inclusion: InclusionFormData;
    deliveryDaysAssigned: number;
    elapsedDays: number;
    isDraftPreview: boolean;
  } | null>(null);

  const [showGuideModal, setShowGuideModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  const [sessions, setSessions] = useState<Record<string, PractitionerSessionState>>({});
  const saveTimeoutRef = useRef<number | null>(null);

  if (asyncError) {
    throw asyncError;
  }

  const isSupervisor = Boolean(
    authUser?.email &&
      authUser.email.toLowerCase() === SUPERVISOR_EMAIL.toLowerCase() &&
      authUser.emailVerified
  );

  // Firebase Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      setAuthReady(true);
      if (!user) {
        setProfile(null);
        setSessions({});
        setDbEvaluationsMeta({});
        setSubmissions([]);
        setDraftEvaluations([]);
        setReviewedRecord(null);
        setSelectedPractitioner(null);
        setVisitedRecordTabs({});
        setShowAudit(false);
      }
    });
    return () => unsub();
  }, []);

  // Firestore listeners when authenticated
  useEffect(() => {
    if (!authUser) return;

    const unsubProfile = subscribePractitionerProfile(
      authUser.uid,
      (prof) => setProfile(prof),
      (err) => setAsyncError(err)
    );

    const unsubEvals = subscribeUserEvaluations(
      authUser.uid,
      (evalMap) => {
        setSessions((prev) => {
          const next = { ...prev };
          const meta: Record<string, boolean> = {};
          const hydratedVisited: Record<string, RecordTab[]> = {};

          Object.entries(evalMap).forEach(([caseId, entry]) => {
            meta[caseId] = entry.existsInDb;
            const hasDollAnswers =
              Object.values(entry.data.dollScores).filter(Boolean).length > 0;
            if (hasDollAnswers) {
              hydratedVisited[caseId] = ['canalizacion', 'desarrollo', 'escolar'];
            }
            if (!next[caseId] || entry.data.lastUpdated > next[caseId].lastUpdated) {
              next[caseId] = {
                ...entry.data,
                timerRunning: next[caseId]?.timerRunning ?? false,
              };
            }
          });
          setDbEvaluationsMeta(meta);
          setVisitedRecordTabs((vPrev) => ({ ...hydratedVisited, ...vPrev }));
          return next;
        });
      },
      (err) => setAsyncError(err)
    );

    const unsubSubs = subscribeSubmissions(
      authUser.uid,
      isSupervisor,
      (list) => setSubmissions(list),
      (err) => setAsyncError(err)
    );

    const unsubDrafts = subscribeAllEvaluationDrafts(
      isSupervisor,
      (list) => setDraftEvaluations(list),
      (err) => setAsyncError(err)
    );

    const unsubConfig = subscribeSupervisorConfig(
      (cfg, exists) => {
        setSupervisorConfig(cfg);
        setHasSupervisorConfigInDb(exists);
      },
      (err) => setAsyncError(err)
    );

    return () => {
      unsubProfile();
      unsubEvals();
      unsubSubs();
      unsubDrafts();
      unsubConfig();
    };
  }, [authUser, isSupervisor]);

  const activeCase = useMemo(
    () => CLINICAL_CASES.find((c) => c.practitionerId === selectedPractitioner) ?? null,
    [selectedPractitioner]
  );

  const activeSession: PractitionerSessionState | null = useMemo(() => {
    if (!activeCase) return null;
    return sessions[activeCase.id] ?? createInitialSession(activeCase.id);
  }, [activeCase, sessions]);

  const currentVisitedTabs: RecordTab[] = activeCase
    ? visitedRecordTabs[activeCase.id] ?? ['canalizacion']
    : ['canalizacion'];
  const nextUnreadTab = RECORD_TAB_ORDER.find((t) => !currentVisitedTabs.includes(t)) ?? null;
  const nextUnreadTabLabel = nextUnreadTab ? RECORD_TAB_LABELS[nextUnreadTab] : null;

  const dollAnswered = activeSession
    ? Object.values(activeSession.dollScores).filter(Boolean).length
    : 0;
  const ideaAnswered = activeSession
    ? Object.values(activeSession.ideaScores).filter((v) => typeof v === 'number').length
    : 0;
  const inclusionFieldsList: (keyof InclusionFormData)[] = [
    'diagnosticCategory',
    'diagnosticJustification',
    'bapActitudinales',
    'bapPedagogicas',
    'bapOrganizativas',
    'ajusteMetodologia',
    'ajusteMateriales',
    'ajusteEspacios',
    'ajusteEvaluacion',
    'marcoNormativo',
  ];
  const inclusionCompletedCount = activeSession
    ? inclusionFieldsList.filter((k) => {
        const val = activeSession.inclusion[k].trim();
        return k === 'diagnosticCategory' ? val.length > 0 : val.length >= 3;
      }).length
    : 0;

  const isExpedienteDone = currentVisitedTabs.length >= 3;
  const isDollUnlocked = isExpedienteDone;
  const isIdeaUnlocked = isDollUnlocked && dollAnswered === 24;
  const isInclusionUnlocked = isIdeaUnlocked && ideaAnswered === 12;
  const isAuditUnlocked = isInclusionUnlocked && inclusionCompletedCount === 10;

  // Debounced auto-save draft to Firestore
  useEffect(() => {
    if (!authUser || !profile || !activeCase || !activeSession || showAudit) {
      return;
    }

    if (saveTimeoutRef.current) {
      window.clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = window.setTimeout(() => {
      const existsInDb = Boolean(dbEvaluationsMeta[activeCase.id]);
      saveEvaluationDraft(
        authUser.uid,
        profile.fullName,
        activeCase.id,
        activeCase.practitionerId,
        activeSession,
        existsInDb
      )
        .then(() => {
          setDbEvaluationsMeta((prev) => ({ ...prev, [activeCase.id]: true }));
        })
        .catch((err) => {
          setAsyncError(err instanceof Error ? err : new Error(String(err)));
        });
    }, 900);

    return () => {
      if (saveTimeoutRef.current) {
        window.clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [
    authUser,
    profile,
    activeCase,
    activeSession?.dollScores,
    activeSession?.ideaScores,
    activeSession?.inclusion,
    showAudit,
    dbEvaluationsMeta,
  ]);

  const savedProgressSummary = useMemo(() => {
    const map: Record<string, { dollCount: number; ideaCount: number; startedAt?: number }> = {};
    CLINICAL_CASES.forEach((c) => {
      const sess = sessions[c.id];
      if (sess) {
        map[c.id] = {
          dollCount: Object.values(sess.dollScores).filter(Boolean).length,
          ideaCount: Object.values(sess.ideaScores).filter((v) => typeof v === 'number').length,
          startedAt: sess.startedAt,
        };
      }
    });
    return map;
  }, [sessions]);

  const handleSignIn = async () => {
    await signInPractitionerWithGoogle();
  };

  const handleSignOut = async () => {
    await signOutPractitioner();
  };

  const handleSaveProfile = async (fullName: string, institutionalGroup: string) => {
    if (!authUser || !authUser.email) return;
    await savePractitionerProfile(
      authUser.uid,
      fullName,
      institutionalGroup,
      authUser.email,
      Boolean(profile)
    );
  };

  const handleSaveSupervisorConfig = async (days: number, notes: string) => {
    if (!authUser || !authUser.email || !isSupervisor) return;
    await saveSupervisorConfig(days, notes, authUser.email, hasSupervisorConfigInDb);
    setHasSupervisorConfigInDb(true);
  };

  const handleSelectPractitioner = (pId: PractitionerId) => {
    const targetCase = CLINICAL_CASES.find((c) => c.practitionerId === pId);
    if (!targetCase) return;

    const existingSession = sessions[targetCase.id];
    const hasDollProgress =
      existingSession && Object.values(existingSession.dollScores).filter(Boolean).length > 0;

    setVisitedRecordTabs((prev) => {
      if (prev[targetCase.id] && prev[targetCase.id].length > 0) return prev;
      return {
        ...prev,
        [targetCase.id]: hasDollProgress
          ? ['canalizacion', 'desarrollo', 'escolar']
          : ['canalizacion'],
      };
    });

    setSessions((prev) => {
      if (prev[targetCase.id]) {
        return {
          ...prev,
          [targetCase.id]: {
            ...prev[targetCase.id],
            startedAt: prev[targetCase.id].startedAt ?? Date.now(),
          },
        };
      }
      return {
        ...prev,
        [targetCase.id]: createInitialSession(targetCase.id),
      };
    });
    setSelectedPractitioner(pId);
    setActiveRecordTab('canalizacion');
    setActiveConsoleTab('doll');
    setShowAudit(false);
    setSavedAuditToDb(false);
    setSpotlightOpen(false);
  };

  const handleSelectRecordTab = (tab: RecordTab) => {
    setActiveRecordTab(tab);
    setSpotlightOpen(false);
    if (!activeCase) return;
    setVisitedRecordTabs((prev) => {
      const current = prev[activeCase.id] ?? ['canalizacion'];
      if (current.includes(tab)) return prev;
      return {
        ...prev,
        [activeCase.id]: [...current, tab],
      };
    });
  };

  const handleChangeDollScore = (itemId: string, value: DollScoreValue) => {
    if (!activeCase) return;
    setSessions((prev) => {
      const current = prev[activeCase.id] ?? createInitialSession(activeCase.id);
      return {
        ...prev,
        [activeCase.id]: {
          ...current,
          dollScores: {
            ...current.dollScores,
            [itemId]: value,
          },
          lastUpdated: Date.now(),
        },
      };
    });
  };

  const handleChangeIdeaScore = (dimensionId: string, score: number) => {
    if (!activeCase) return;
    setSessions((prev) => {
      const current = prev[activeCase.id] ?? createInitialSession(activeCase.id);
      return {
        ...prev,
        [activeCase.id]: {
          ...current,
          ideaScores: {
            ...current.ideaScores,
            [dimensionId]: score,
          },
          lastUpdated: Date.now(),
        },
      };
    });
  };

  const handleChangeInclusionField = (field: keyof InclusionFormData, value: string) => {
    if (!activeCase) return;
    setSessions((prev) => {
      const current = prev[activeCase.id] ?? createInitialSession(activeCase.id);
      return {
        ...prev,
        [activeCase.id]: {
          ...current,
          inclusion: {
            ...current.inclusion,
            [field]: value,
          },
          lastUpdated: Date.now(),
        },
      };
    });
  };

  const handleResetCaseCapture = () => {
    if (!activeCase) return;
    setSessions((prev) => ({
      ...prev,
      [activeCase.id]: createInitialSession(activeCase.id),
    }));
    setVisitedRecordTabs((prev) => ({
      ...prev,
      [activeCase.id]: ['canalizacion'],
    }));
    setActiveRecordTab('canalizacion');
    setActiveConsoleTab('doll');
  };

  const auditReport = useMemo(() => {
    if (!showAudit || !activeCase || !activeSession) return null;
    return evaluateAuditReport(
      activeCase,
      activeSession.dollScores,
      activeSession.ideaScores,
      activeSession.inclusion
    );
  }, [showAudit, activeCase, activeSession]);

  const handleFinalizeAndAudit = async () => {
    if (!activeCase || !activeSession || !authUser || !profile) return;
    setIsAuditing(true);
    setSavedAuditToDb(false);

    const computedReport = evaluateAuditReport(
      activeCase,
      activeSession.dollScores,
      activeSession.ideaScores,
      activeSession.inclusion
    );

    try {
      await saveEvaluationDraft(
        authUser.uid,
        profile.fullName,
        activeCase.id,
        activeCase.practitionerId,
        activeSession,
        Boolean(dbEvaluationsMeta[activeCase.id])
      );
      setDbEvaluationsMeta((prev) => ({ ...prev, [activeCase.id]: true }));

      await saveAuditSubmission(
        authUser.uid,
        profile.fullName,
        authUser.email || profile.email,
        activeCase,
        activeSession,
        computedReport,
        supervisorConfig.deliveryDays
      );
      setSavedAuditToDb(true);
      setShowAudit(true);
    } catch (err) {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setIsAuditing(false);
    }
  };

  const reviewedAuditReport = useMemo(() => {
    if (!reviewedRecord) return null;
    return evaluateAuditReport(
      reviewedRecord.clinicalCase,
      reviewedRecord.dollScores,
      reviewedRecord.ideaScores,
      reviewedRecord.inclusion
    );
  }, [reviewedRecord]);

  const handleInspectSubmission = (sub: SubmissionDoc) => {
    const matchedCase = CLINICAL_CASES.find((c) => c.id === sub.caseId);
    if (!matchedCase) return;
    setReviewedRecord({
      clinicalCase: matchedCase,
      practitionerFullName: sub.practitionerFullName,
      practitionerEmail: sub.practitionerEmail,
      dollScores: sub.dollScores || {},
      ideaScores: sub.ideaScores || {},
      inclusion: sub.inclusion || createEmptyInclusion(),
      deliveryDaysAssigned: sub.deliveryDaysAssigned ?? supervisorConfig.deliveryDays,
      elapsedDays: 1,
      isDraftPreview: false,
    });
    setShowHistoryModal(false);
  };

  const handleInspectDraft = (draft: EvaluationDraftDoc) => {
    const matchedCase = CLINICAL_CASES.find((c) => c.id === draft.caseId);
    if (!matchedCase) return;
    const draftStart = draft.createdAt?.toMillis ? draft.createdAt.toMillis() : undefined;
    const draftEnd = draft.updatedAt?.toMillis ? draft.updatedAt.toMillis() : Date.now();
    setReviewedRecord({
      clinicalCase: matchedCase,
      practitionerFullName: draft.practitionerFullName,
      dollScores: draft.dollScores || {},
      ideaScores: draft.ideaScores || {},
      inclusion: draft.inclusion || createEmptyInclusion(),
      deliveryDaysAssigned: supervisorConfig.deliveryDays,
      elapsedDays: computeElapsedDays(draftStart, draftEnd),
      isDraftPreview: true,
    });
    setShowHistoryModal(false);
  };

  if (reviewedRecord && reviewedAuditReport) {
    return (
      <AuditReportView
        clinicalCase={reviewedRecord.clinicalCase}
        practitionerFullName={reviewedRecord.practitionerFullName}
        practitionerEmail={reviewedRecord.practitionerEmail}
        savedToDb={!reviewedRecord.isDraftPreview}
        dollScores={reviewedRecord.dollScores}
        ideaScores={reviewedRecord.ideaScores}
        inclusion={reviewedRecord.inclusion}
        report={reviewedAuditReport}
        deliveryDaysAssigned={reviewedRecord.deliveryDaysAssigned}
        elapsedDays={reviewedRecord.elapsedDays}
        isSupervisorReview={isSupervisor}
        reviewSourceLabel={
          reviewedRecord.isDraftPreview
            ? 'Borrador en Progreso'
            : 'Dictamen Auditado en Base de Datos'
        }
        backButtonLabel={
          isSupervisor ? 'Volver al Panel de Supervisión' : 'Volver a Mis Capturas'
        }
        onBackToWorkspace={() => {
          setReviewedRecord(null);
          setShowHistoryModal(true);
        }}
        onChangePractitioner={() => {
          setReviewedRecord(null);
          setSelectedPractitioner(null);
        }}
      />
    );
  }

  if (!activeCase || !activeSession || !profile) {
    return (
      <>
        <PractitionerSelector
          cases={CLINICAL_CASES}
          savedProgress={savedProgressSummary}
          deliveryDays={supervisorConfig.deliveryDays}
          deliveryNotes={supervisorConfig.deliveryNotes}
          authUser={authUser}
          authReady={authReady}
          profile={profile}
          isSupervisor={isSupervisor}
          submissionsCount={submissions.length}
          draftsCount={draftEvaluations.length}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
          onSaveProfile={handleSaveProfile}
          onSelectPractitioner={handleSelectPractitioner}
          onOpenHistory={() => setShowHistoryModal(true)}
          onOpenFullGuide={() => setShowGuideModal(true)}
        />
        <SupervisorProtocolModal
          open={showGuideModal}
          onClose={() => setShowGuideModal(false)}
          deliveryDays={supervisorConfig.deliveryDays}
          deliveryNotes={supervisorConfig.deliveryNotes}
        />
        <DatabaseHistoryModal
          open={showHistoryModal}
          onClose={() => setShowHistoryModal(false)}
          submissions={submissions}
          draftEvaluations={draftEvaluations}
          isSupervisor={isSupervisor}
          currentPractitionerName={profile?.fullName || authUser?.email || 'Practicante'}
          deliveryDays={supervisorConfig.deliveryDays}
          deliveryNotes={supervisorConfig.deliveryNotes}
          onSaveSupervisorConfig={isSupervisor ? handleSaveSupervisorConfig : undefined}
          onInspectSubmission={handleInspectSubmission}
          onInspectDraft={handleInspectDraft}
        />
      </>
    );
  }

  if (showAudit && auditReport) {
    const elapsedDays = computeElapsedDays(activeSession.startedAt);
    return (
      <AuditReportView
        clinicalCase={activeCase}
        practitionerFullName={profile.fullName}
        institutionalGroup={profile.institutionalGroup}
        savedToDb={savedAuditToDb}
        dollScores={activeSession.dollScores}
        ideaScores={activeSession.ideaScores}
        inclusion={activeSession.inclusion}
        report={auditReport}
        deliveryDaysAssigned={supervisorConfig.deliveryDays}
        elapsedDays={elapsedDays}
        onBackToWorkspace={() => setShowAudit(false)}
        onChangePractitioner={() => {
          setShowAudit(false);
          setSelectedPractitioner(null);
        }}
      />
    );
  }

  const handleNavigateConsoleTab = (tab: ConsoleTab) => {
    if (tab === 'doll' && !isDollUnlocked) return;
    if (tab === 'idea' && !isIdeaUnlocked) return;
    if (tab === 'inclusion' && !isInclusionUnlocked) return;
    setActiveConsoleTab(tab);
    setSpotlightOpen(false);
  };

  const handleSelectProgressStage = (stage: ClinicalStageId) => {
    if (stage === 'expediente') {
      handleSelectRecordTab(nextUnreadTab ?? 'canalizacion');
      return;
    }
    if (stage === 'doll') {
      handleNavigateConsoleTab('doll');
      return;
    }
    if (stage === 'idea') {
      handleNavigateConsoleTab('idea');
      return;
    }
    if (stage === 'inclusion') {
      handleNavigateConsoleTab('inclusion');
      return;
    }
    if (stage === 'auditoria' && isAuditUnlocked && !isAuditing) {
      setSpotlightOpen(false);
      void handleFinalizeAndAudit();
    }
  };

  const activeTourStep: TourGuideStepConfig | null = (() => {
    if (!isExpedienteDone && nextUnreadTab) {
      const numLabel = nextUnreadTab === 'desarrollo' ? '2' : nextUnreadTab === 'escolar' ? '3' : '1';
      return {
        id: `step2-${nextUnreadTab}`,
        targetSelector: `[data-tour-target="tab-${nextUnreadTab}"]`,
        stepBadge: `Paso 2 de 5 · Leídas ${currentVisitedTabs.length}/3`,
        title: `Abre el botón ${numLabel}. ${RECORD_TAB_LABELS[nextUnreadTab]}`,
        description:
          'Lee las 3 secciones numeradas del expediente en el panel izquierdo para poder calificar la Escala Edgar Doll.',
        actionLabel: `Abrir sección ${numLabel}`,
        onAction: () => handleSelectRecordTab(nextUnreadTab),
      };
    }
    if (isDollUnlocked && !isIdeaUnlocked) {
      return {
        id: 'step3-doll',
        targetSelector: '[data-tour-target="console-tab-doll"]',
        stepBadge: `Paso 3 de 5 · Doll ${dollAnswered}/24`,
        title: 'Califica los 24 reactivos en Edgar Doll',
        description:
          'Ya leíste todo el expediente (3/3). Entra a "1. Captura Edgar Doll" y marca +, +/-, - o NO en los 24 reactivos.',
        actionLabel: 'Ir a Edgar Doll',
        onAction: () => handleNavigateConsoleTab('doll'),
      };
    }
    if (isIdeaUnlocked && !isInclusionUnlocked) {
      return {
        id: 'step4-idea',
        targetSelector: '[data-tour-target="console-tab-idea"]',
        stepBadge: `Paso 4 de 5 · IDEA ${ideaAnswered}/12`,
        title: 'Puntúa las 12 dimensiones del Inventario IDEA',
        description:
          'Completaste Edgar Doll (24/24). Ahora abre "2. Captura IDEA" y selecciona de 0 a 8 pts en cada dimensión.',
        actionLabel: 'Ir a Inventario IDEA',
        onAction: () => handleNavigateConsoleTab('idea'),
      };
    }
    if (isInclusionUnlocked && !isAuditUnlocked) {
      return {
        id: 'step5-inclusion',
        targetSelector: '[data-tour-target="console-tab-inclusion"]',
        stepBadge: `Paso 5 de 5 · Inclusión ${inclusionCompletedCount}/10`,
        title: 'Redacta Diagnóstico, BAP y Ajustes (LGE)',
        description:
          'IDEA completo (12/12). Abre "3. Integración e Inclusión" y completa los 10 apartados de barreras y ajustes razonables.',
        actionLabel: 'Ir a Inclusión y BAP',
        onAction: () => handleNavigateConsoleTab('inclusion'),
      };
    }
    if (isAuditUnlocked) {
      return {
        id: 'step5-audit',
        targetSelector: '[data-tour-target="btn-finalizar-auditar"]',
        stepBadge: 'Paso 5 de 5 · Listo para auditar',
        title: 'Finaliza y audita contra la Clave Maestra',
        description:
          'Completaste todos los instrumentos. Haz clic aquí para obtener tu dictamen, guardar en Firestore y exportar el PDF.',
        actionLabel: isAuditing ? 'Guardando...' : 'Finalizar y Auditar',
        onAction: () => {
          setSpotlightOpen(false);
          void handleFinalizeAndAudit();
        },
      };
    }
    return null;
  })();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Bar Contract: 3 zones */}
      <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 md:gap-8">
          <button
            type="button"
            onClick={() => setSelectedPractitioner(null)}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0F172A] hover:text-[#0D9488] transition-colors truncate min-w-0 text-left"
          >
            Expedientes Psicoeducativos USAER 50
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedPractitioner(null)}
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Inicio y Perfil
            </button>
            <button
              type="button"
              onClick={() => setShowHistoryModal(true)}
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Historial BD ({submissions.length})
            </button>
            <button
              type="button"
              onClick={() => setShowGuideModal(true)}
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Guía 5 Pasos
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              data-tour-target="btn-finalizar-auditar"
              disabled={!isAuditUnlocked || isAuditing}
              onClick={handleFinalizeAndAudit}
              title={
                isAuditUnlocked
                  ? 'Finalizar y auditar caso contra Clave Maestra'
                  : 'Completa los pasos previos (Expediente → Doll → IDEA → Inclusión) para auditar'
              }
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-teal-700 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              {!isAuditUnlocked && <Lock className="w-3.5 h-3.5" />}
              <span>{isAuditing ? 'Guardando...' : 'Finalizar y Auditar'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Split-Screen Clinical Workspace */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-4 sm:py-5">
        {/* Single Unified Top Card: 5-Stage Linear Progress + Direct Action */}
        <ClinicalProgressBar
          practitionerFullName={profile.fullName}
          visitedTabsCount={currentVisitedTabs.length}
          nextUnreadTabLabel={nextUnreadTabLabel}
          dollAnswered={dollAnswered}
          ideaAnswered={ideaAnswered}
          inclusionCompletedCount={inclusionCompletedCount}
          isDollUnlocked={isDollUnlocked}
          isIdeaUnlocked={isIdeaUnlocked}
          isInclusionUnlocked={isInclusionUnlocked}
          isAuditUnlocked={isAuditUnlocked}
          isAuditing={isAuditing}
          isAudited={savedAuditToDb}
          activeConsoleTab={activeConsoleTab}
          onSelectStage={handleSelectProgressStage}
          onPrimaryAction={() => {
            if (!isDollUnlocked && nextUnreadTab) {
              handleSelectRecordTab(nextUnreadTab);
            } else if (isDollUnlocked && !isIdeaUnlocked) {
              handleNavigateConsoleTab('doll');
            } else if (isIdeaUnlocked && !isInclusionUnlocked) {
              handleNavigateConsoleTab('idea');
            } else if (isInclusionUnlocked && !isAuditUnlocked) {
              handleNavigateConsoleTab('inclusion');
            } else if (isAuditUnlocked && !isAuditing) {
              void handleFinalizeAndAudit();
            }
          }}
          onShowSpotlight={() => setSpotlightOpen(true)}
          onOpenFullGuide={() => setShowGuideModal(true)}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Panel: Clinical Record (Expediente) */}
          <div className="lg:col-span-5">
            <ExpedientePanel
              clinicalCase={activeCase}
              activeTab={activeRecordTab}
              visitedTabs={currentVisitedTabs}
              onSelectTab={handleSelectRecordTab}
              deliveryDays={supervisorConfig.deliveryDays}
              startedAt={activeSession.startedAt}
              onJumpToDoll={() => handleNavigateConsoleTab('doll')}
            />
          </div>

          {/* Right Panel: Consola de Captura y Dictamen */}
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl flex flex-col lg:h-[calc(100vh-16rem)] lg:min-h-[500px] overflow-hidden">
            {/* Console Sub-Header & Gated Tabs */}
            <div className="p-3.5 sm:px-5 border-b border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full">
                <button
                  type="button"
                  data-tour-target="console-tab-doll"
                  disabled={!isDollUnlocked}
                  onClick={() => handleNavigateConsoleTab('doll')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    !isDollUnlocked
                      ? 'text-slate-400 cursor-not-allowed'
                      : activeConsoleTab === 'doll'
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {isDollUnlocked ? (
                    <ClipboardList className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                  <span>1. Captura Edgar Doll</span>
                  <span className="font-mono-tabular text-[11px] text-slate-400">
                    ({dollAnswered}/24)
                  </span>
                </button>

                <button
                  type="button"
                  data-tour-target="console-tab-idea"
                  disabled={!isIdeaUnlocked}
                  onClick={() => handleNavigateConsoleTab('idea')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    !isIdeaUnlocked
                      ? 'text-slate-400 cursor-not-allowed'
                      : activeConsoleTab === 'idea'
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {isIdeaUnlocked ? (
                    <Layers className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                  <span>2. Captura IDEA</span>
                  <span className="font-mono-tabular text-[11px] text-slate-400">
                    ({ideaAnswered}/12)
                  </span>
                </button>

                <button
                  type="button"
                  data-tour-target="console-tab-inclusion"
                  disabled={!isInclusionUnlocked}
                  onClick={() => handleNavigateConsoleTab('inclusion')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    !isInclusionUnlocked
                      ? 'text-slate-400 cursor-not-allowed'
                      : activeConsoleTab === 'inclusion'
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {isInclusionUnlocked ? (
                    <FileCheck2 className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                  <span>3. Integración e Inclusión</span>
                  <span className="font-mono-tabular text-[11px] text-slate-400">
                    ({inclusionCompletedCount}/10)
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetCaseCapture}
                title="Limpiar respuestas del caso actual"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Limpiar captura</span>
              </button>
            </div>

            {/* Scrollable Console Body with Guided Step Lock */}
            <div className="flex-1 overflow-y-auto clinical-scroll p-4 sm:p-5">
              {!isDollUnlocked ? (
                <div className="h-full flex items-center justify-center p-6">
                  <div className="max-w-md w-full bg-slate-50 border border-slate-200 rounded-xl p-6 text-center space-y-4">
                    <div className="w-10 h-10 rounded-full bg-[#0F172A] text-white flex items-center justify-center mx-auto">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-base font-bold text-[#0F172A]">
                        Termina de leer el expediente primero ({currentVisitedTabs.length}/3)
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Abre las 3 secciones numeradas de la izquierda para habilitar Edgar Doll.
                      </p>
                    </div>
                    {nextUnreadTab && (
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleSelectRecordTab(nextUnreadTab)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-teal-700 rounded-lg transition-colors"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Abrir {RECORD_TAB_LABELS[nextUnreadTab]}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  {activeConsoleTab === 'doll' && (
                    <DollCaptureTab
                      chronologicalAgeMonths={activeCase.chronologicalAgeMonths}
                      scores={activeSession.dollScores}
                      onChangeScore={handleChangeDollScore}
                    />
                  )}

                  {activeConsoleTab === 'idea' && (
                    <IdeaCaptureTab
                      scores={activeSession.ideaScores}
                      onChangeScore={handleChangeIdeaScore}
                    />
                  )}

                  {activeConsoleTab === 'inclusion' && (
                    <InclusionTab
                      formData={activeSession.inclusion}
                      onChangeField={handleChangeInclusionField}
                    />
                  )}
                </>
              )}
            </div>
          </section>
        </div>
      </main>

      <SpotlightTourOverlay
        open={spotlightOpen && !showGuideModal && !showHistoryModal}
        step={activeTourStep}
        onDismiss={() => setSpotlightOpen(false)}
      />
      <SupervisorProtocolModal
        open={showGuideModal}
        onClose={() => setShowGuideModal(false)}
        deliveryDays={supervisorConfig.deliveryDays}
        deliveryNotes={supervisorConfig.deliveryNotes}
      />
      <DatabaseHistoryModal
        open={showHistoryModal}
        onClose={() => setShowHistoryModal(false)}
        submissions={submissions}
        draftEvaluations={draftEvaluations}
        isSupervisor={isSupervisor}
        currentPractitionerName={profile.fullName}
        deliveryDays={supervisorConfig.deliveryDays}
        deliveryNotes={supervisorConfig.deliveryNotes}
        onSaveSupervisorConfig={isSupervisor ? handleSaveSupervisorConfig : undefined}
        onInspectSubmission={handleInspectSubmission}
        onInspectDraft={handleInspectDraft}
      />
    </div>
  );
}
