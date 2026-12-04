import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  type Firestore,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import {
  AuditReport,
  ClinicalCase,
  DollScoreValue,
  InclusionFormData,
  PractitionerId,
  PractitionerSessionState,
} from './types/clinical';

const app = initializeApp(firebaseConfig);
let dbInstance: Firestore;
try {
  dbInstance = initializeFirestore(
    app,
    { experimentalForceLongPolling: true },
    firebaseConfig.firestoreDatabaseId
  );
} catch {
  dbInstance = getFirestore(app, firebaseConfig.firestoreDatabaseId);
}
export const db = dbInstance;
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const SUPERVISOR_EMAIL = 'rmezag@bcedu.mx';
export const SUPERVISOR_DISPLAY_NAME = 'Psic. Ramón Meza';
export const DEFAULT_DELIVERY_DAYS = 7;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Connection validation check on boot
async function testConnection() {
  const attempt = async () => {
    await getDocFromServer(doc(db, 'test', 'connection'));
  };

  try {
    await attempt();
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      try {
        await attempt();
      } catch (retryError) {
        if (
          retryError instanceof Error &&
          retryError.message.includes('the client is offline')
        ) {
          console.error('Firebase Firestore está sin conexión. Verifica tu configuración.');
        }
      }
    }
  }
}
void testConnection();

export interface PractitionerProfileDoc {
  uid: string;
  fullName: string;
  institutionalGroup: string;
  email: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface SupervisorConfigDoc {
  deliveryDays: number;
  deliveryNotes: string;
  updatedByEmail: string;
  updatedAt?: Timestamp;
}

export interface SubmissionDoc {
  id: string;
  ownerId: string;
  practitionerFullName: string;
  practitionerEmail: string;
  caseId: string;
  patientName: string;
  status: 'auditado';
  esMonths: number;
  cs: number;
  ideaTotal: number;
  calibrationPercent: number;
  diagnosticCategory: string;
  elapsedMinutes: number;
  deliveryDaysAssigned?: number;
  dollScores: Record<string, DollScoreValue>;
  ideaScores: Record<string, number>;
  inclusion: InclusionFormData;
  createdAt?: Timestamp;
}

export interface EvaluationDraftDoc {
  id: string;
  ownerId: string;
  practitionerFullName: string;
  caseId: string;
  practitionerSlot: PractitionerId;
  status: 'en_progreso';
  dollScores: Record<string, DollScoreValue>;
  ideaScores: Record<string, number>;
  inclusion: InclusionFormData;
  timerSecondsLeft: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export async function signInPractitionerWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutPractitioner(): Promise<void> {
  await signOut(auth);
}

function clampStr(val: string | undefined, maxLen: number): string {
  return (val ?? '').trim().slice(0, maxLen);
}

function sanitizeInclusion(inc: InclusionFormData): InclusionFormData {
  return {
    diagnosticCategory: clampStr(inc.diagnosticCategory, 120),
    diagnosticJustification: clampStr(inc.diagnosticJustification, 3000),
    bapActitudinales: clampStr(inc.bapActitudinales, 3000),
    bapPedagogicas: clampStr(inc.bapPedagogicas, 3000),
    bapOrganizativas: clampStr(inc.bapOrganizativas, 3000),
    ajusteMetodologia: clampStr(inc.ajusteMetodologia, 3000),
    ajusteMateriales: clampStr(inc.ajusteMateriales, 3000),
    ajusteEspacios: clampStr(inc.ajusteEspacios, 3000),
    ajusteEvaluacion: clampStr(inc.ajusteEvaluacion, 3000),
    marcoNormativo: clampStr(inc.marcoNormativo, 3000),
  };
}

function sanitizeDollScores(
  raw: Record<string, DollScoreValue | undefined>
): Record<string, DollScoreValue> {
  const clean: Record<string, DollScoreValue> = {};
  Object.entries(raw).forEach(([k, v]) => {
    if (v === '+' || v === '+/-' || v === '-' || v === 'NO') {
      clean[k] = v;
    }
  });
  return clean;
}

function sanitizeIdeaScores(
  raw: Record<string, number | undefined>
): Record<string, number> {
  const clean: Record<string, number> = {};
  Object.entries(raw).forEach(([k, v]) => {
    if (typeof v === 'number' && v >= 0 && v <= 8) {
      clean[k] = v;
    }
  });
  return clean;
}

export async function savePractitionerProfile(
  uid: string,
  fullName: string,
  institutionalGroup: string,
  email: string,
  hasExistingProfile: boolean
): Promise<void> {
  const path = `practitioners/${uid}`;
  const cleanName = clampStr(fullName, 120);
  const cleanGroup = clampStr(institutionalGroup, 80);
  const cleanEmail = clampStr(email, 160);

  if (cleanName.length < 3) {
    throw new Error('El nombre completo debe tener al menos 3 caracteres.');
  }

  try {
    const ref = doc(db, 'practitioners', uid);
    if (hasExistingProfile) {
      await setDoc(
        ref,
        {
          fullName: cleanName,
          institutionalGroup: cleanGroup,
          email: cleanEmail,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } else {
      await setDoc(ref, {
        uid,
        fullName: cleanName,
        institutionalGroup: cleanGroup,
        email: cleanEmail,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveEvaluationDraft(
  uid: string,
  practitionerFullName: string,
  caseId: string,
  practitionerSlot: PractitionerId,
  session: PractitionerSessionState,
  existsInDb: boolean
): Promise<void> {
  const evalId = `${uid}_${caseId}`;
  const path = `evaluations/${evalId}`;
  const cleanName = clampStr(practitionerFullName, 120);
  if (cleanName.length < 3) return;

  const timerVal = Math.max(0, Math.min(2700, Math.round(session.timerSecondsLeft)));

  try {
    const ref = doc(db, 'evaluations', evalId);
    if (existsInDb) {
      await setDoc(
        ref,
        {
          practitionerFullName: cleanName,
          dollScores: sanitizeDollScores(session.dollScores),
          ideaScores: sanitizeIdeaScores(session.ideaScores),
          inclusion: sanitizeInclusion(session.inclusion),
          timerSecondsLeft: timerVal,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } else {
      await setDoc(ref, {
        ownerId: uid,
        practitionerFullName: cleanName,
        caseId,
        practitionerSlot,
        status: 'en_progreso',
        dollScores: sanitizeDollScores(session.dollScores),
        ideaScores: sanitizeIdeaScores(session.ideaScores),
        inclusion: sanitizeInclusion(session.inclusion),
        timerSecondsLeft: timerVal,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveAuditSubmission(
  uid: string,
  practitionerFullName: string,
  practitionerEmail: string,
  clinicalCase: ClinicalCase,
  session: PractitionerSessionState,
  report: AuditReport,
  deliveryDaysAssigned: number
): Promise<string> {
  const submissionId = `${uid}_${clinicalCase.id}_${Date.now()}`;
  const path = `submissions/${submissionId}`;

  try {
    await setDoc(doc(db, 'submissions', submissionId), {
      ownerId: uid,
      practitionerFullName: clampStr(practitionerFullName, 120),
      practitionerEmail: clampStr(practitionerEmail, 160),
      caseId: clinicalCase.id,
      patientName: clampStr(clinicalCase.patientName, 80),
      status: 'auditado',
      esMonths: Number(report.userES.toFixed(1)),
      cs: Math.round(report.userCS),
      ideaTotal: Math.round(report.userIdeaTotal),
      calibrationPercent: Math.round(report.overallCalibrationPercent),
      diagnosticCategory: clampStr(session.inclusion.diagnosticCategory, 120),
      elapsedMinutes: 0,
      deliveryDaysAssigned: Math.max(1, Math.min(365, Math.round(deliveryDaysAssigned))),
      dollScores: sanitizeDollScores(session.dollScores),
      ideaScores: sanitizeIdeaScores(session.ideaScores),
      inclusion: sanitizeInclusion(session.inclusion),
      createdAt: serverTimestamp(),
    });
    return submissionId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveSupervisorConfig(
  deliveryDays: number,
  deliveryNotes: string,
  updatedByEmail: string,
  existsInDb: boolean
): Promise<void> {
  const path = 'config/supervisorSettings';
  const cleanDays = Math.max(1, Math.min(365, Math.round(deliveryDays)));
  const cleanNotes = clampStr(deliveryNotes, 300);
  const cleanEmail = clampStr(updatedByEmail, 160);

  try {
    const ref = doc(db, 'config', 'supervisorSettings');
    const payload = {
      deliveryDays: cleanDays,
      deliveryNotes: cleanNotes,
      updatedByEmail: cleanEmail,
      updatedAt: serverTimestamp(),
    };
    if (existsInDb) {
      await setDoc(ref, payload, { merge: true });
    } else {
      await setDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeSupervisorConfig(
  onData: (config: SupervisorConfigDoc, existsInDb: boolean) => void,
  onError: (err: Error) => void
) {
  const path = 'config/supervisorSettings';
  return onSnapshot(
    doc(db, 'config', 'supervisorSettings'),
    (snap) => {
      if (snap.exists()) {
        const d = snap.data() as SupervisorConfigDoc;
        onData(
          {
            deliveryDays:
              typeof d.deliveryDays === 'number' && d.deliveryDays >= 1
                ? Math.round(d.deliveryDays)
                : DEFAULT_DELIVERY_DAYS,
            deliveryNotes: typeof d.deliveryNotes === 'string' ? d.deliveryNotes : '',
            updatedByEmail: d.updatedByEmail || SUPERVISOR_EMAIL,
            updatedAt: d.updatedAt,
          },
          true
        );
      } else {
        onData(
          {
            deliveryDays: DEFAULT_DELIVERY_DAYS,
            deliveryNotes: '',
            updatedByEmail: SUPERVISOR_EMAIL,
          },
          false
        );
      }
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribePractitionerProfile(
  uid: string,
  onData: (profile: PractitionerProfileDoc | null) => void,
  onError: (err: Error) => void
) {
  const path = `practitioners/${uid}`;
  return onSnapshot(
    doc(db, 'practitioners', uid),
    (snap) => {
      onData(snap.exists() ? (snap.data() as PractitionerProfileDoc) : null);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeUserEvaluations(
  uid: string,
  onData: (evals: Record<string, { data: PractitionerSessionState; existsInDb: boolean }>) => void,
  onError: (err: Error) => void
) {
  const path = 'evaluations';
  const q = query(collection(db, 'evaluations'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, { data: PractitionerSessionState; existsInDb: boolean }> = {};
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        map[d.caseId] = {
          existsInDb: true,
          data: {
            caseId: d.caseId,
            dollScores: (d.dollScores || {}) as Record<string, DollScoreValue | undefined>,
            ideaScores: (d.ideaScores || {}) as Record<string, number | undefined>,
            inclusion: d.inclusion as InclusionFormData,
            timerSecondsLeft: typeof d.timerSecondsLeft === 'number' ? d.timerSecondsLeft : 2700,
            timerRunning: false,
            startedAt: d.createdAt?.toMillis ? d.createdAt.toMillis() : Date.now(),
            lastUpdated: d.updatedAt?.toMillis ? d.updatedAt.toMillis() : Date.now(),
          },
        };
      });
      onData(map);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeSubmissions(
  uid: string,
  isSupervisor: boolean,
  onData: (list: SubmissionDoc[]) => void,
  onError: (err: Error) => void
) {
  const path = 'submissions';
  const q = isSupervisor
    ? query(collection(db, 'submissions'), orderBy('createdAt', 'desc'))
    : query(collection(db, 'submissions'), where('ownerId', '==', uid));

  return onSnapshot(
    q,
    (snap) => {
      const list: SubmissionDoc[] = [];
      snap.forEach((docSnap) => {
        list.push({
          id: docSnap.id,
          ...(docSnap.data() as Omit<SubmissionDoc, 'id'>),
        });
      });
      list.sort((a, b) => {
        const aTime = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
        const bTime = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
        return bTime - aTime;
      });
      onData(list);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeAllEvaluationDrafts(
  isSupervisor: boolean,
  onData: (list: EvaluationDraftDoc[]) => void,
  onError: (err: Error) => void
) {
  if (!isSupervisor) {
    onData([]);
    return () => {};
  }

  const path = 'evaluations';
  const q = query(collection(db, 'evaluations'));

  return onSnapshot(
    q,
    (snap) => {
      const list: EvaluationDraftDoc[] = [];
      snap.forEach((docSnap) => {
        list.push({
          id: docSnap.id,
          ...(docSnap.data() as Omit<EvaluationDraftDoc, 'id'>),
        });
      });
      list.sort((a, b) => {
        const aTime = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : 0;
        const bTime = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : 0;
        return bTime - aTime;
      });
      onData(list);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}
