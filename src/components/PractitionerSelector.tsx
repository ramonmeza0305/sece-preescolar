import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Database,
  LogIn,
  LogOut,
  MailCheck,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  PractitionerProfileDoc,
  SUPERVISOR_DISPLAY_NAME,
  SUPERVISOR_EMAIL,
} from '../firebase';
import { ClinicalCase, PractitionerId } from '../types/clinical';
import { SUPERVISOR_AUTHOR, SUPERVISOR_STEPS } from './SupervisorGuidePanel';

interface PractitionerSelectorProps {
  cases: ClinicalCase[];
  savedProgress: Record<string, { dollCount: number; ideaCount: number; startedAt?: number }>;
  deliveryDays: number;
  deliveryNotes?: string;
  authUser: User | null;
  authReady: boolean;
  profile: PractitionerProfileDoc | null;
  isSupervisor: boolean;
  submissionsCount: number;
  draftsCount: number;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onSaveProfile: (fullName: string, institutionalGroup: string) => Promise<void>;
  onSelectPractitioner: (practitionerId: PractitionerId) => void;
  onOpenHistory: () => void;
  onOpenFullGuide: () => void;
}

export const PractitionerSelector: React.FC<PractitionerSelectorProps> = ({
  cases,
  savedProgress,
  deliveryDays,
  deliveryNotes,
  authUser,
  authReady,
  profile,
  isSupervisor,
  submissionsCount,
  draftsCount,
  onSignIn,
  onSignOut,
  onSaveProfile,
  onSelectPractitioner,
  onOpenHistory,
  onOpenFullGuide,
}) => {
  const [fullNameInput, setFullNameInput] = useState('');
  const [groupInput, setGroupInput] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [profileSavedNotice, setProfileSavedNotice] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullNameInput(profile.fullName);
      setGroupInput(profile.institutionalGroup || '');
    } else if (isSupervisor) {
      setFullNameInput(SUPERVISOR_DISPLAY_NAME);
      setGroupInput('USAER 50 · Supervisión Clínica');
    } else if (authUser?.displayName) {
      setFullNameInput(authUser.displayName);
    }
  }, [profile, authUser, isSupervisor]);

  const handleLogin = async () => {
    setAuthLoading(true);
    setProfileError('');
    try {
      await onSignIn();
    } catch (err) {
      setProfileError(
        err instanceof Error
          ? err.message
          : 'No se pudo iniciar sesión con Google. Intenta nuevamente.'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = fullNameInput.trim();
    if (clean.length < 3) {
      setProfileError('Ingresa tu nombre completo (mínimo 3 caracteres) para identificar tus capturas.');
      return;
    }
    setSavingProfile(true);
    setProfileError('');
    setProfileSavedNotice(false);
    try {
      await onSaveProfile(clean, groupInput.trim());
      setProfileSavedNotice(true);
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Error al guardar el perfil.');
    } finally {
      setSavingProfile(false);
    }
  };

  const isRegistered = Boolean(authUser && profile && profile.fullName.trim().length >= 3);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Bar Contract: 3 zones (mobile-safe without overflow) */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 md:gap-8">
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0F172A] truncate min-w-0">
            Expedientes Psicoeducativos USAER 50
          </span>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 shrink-0">
            <a href="#registro" className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0">
              Identificación
            </a>
            <a href="#instrucciones" className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0">
              Instrucciones
            </a>
            <a href="#perfiles" className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0">
              Casos Clínicos
            </a>
            <button
              type="button"
              onClick={onOpenHistory}
              disabled={!authUser}
              className="hover:text-[#0F172A] disabled:opacity-45 transition-colors whitespace-nowrap shrink-0"
            >
              Base de Datos ({submissionsCount})
            </button>
          </nav>

          <div className="shrink-0">
            <a
              href="#perfiles"
              className="inline-flex items-center px-3.5 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Ver Casos
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 md:py-12 space-y-8 md:space-y-10">
        {/* Hero Clinical Brief */}
        <section className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#0D9488]">
            <span>USAER 50 · Psicología Educativa y Educación Especial</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-500">Simulador Clínico de Neurodesarrollo e Inclusión</span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0F172A] text-balance leading-tight">
            Expedientes Psicoeducativos USAER 50
          </h1>

          <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
            Inicia sesión y registra tu nombre completo para diferenciar quién captura cada expediente. Sigue el tour guiado de la USAER 50 para evaluar con Edgar Doll, IDEA y la Ley General de Educación.
          </p>
        </section>

        {/* STEP 1: Practitioner Identification & Database Registration */}
        <section id="registro" className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                01. Registro e Identificación del Practicante (Base de Datos)
              </h2>
              <p className="text-xs text-slate-500">
                Cada practicante ingresa con su cuenta y nombre completo para guardar sus avances y dictámenes por separado.
              </p>
            </div>
            {authUser && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenHistory}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0D9488] bg-[#0D9488]/10 hover:bg-[#0D9488]/15 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>
                    {isSupervisor ? 'Ver Registros (Supervisión)' : `Mis Capturas (${submissionsCount})`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Cerrar sesión</span>
                </button>
              </div>
            )}
          </div>

          {!authReady ? (
            <div className="py-4 text-xs text-slate-500">
              Conectando con el servicio de autenticación y base de datos...
            </div>
          ) : !authUser ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="space-y-1">
                <div className="text-sm font-semibold text-[#0F172A]">
                  Paso inicial requerido: Inicia sesión para habilitar tu expediente en la base de datos
                </div>
                <p className="text-xs text-slate-600">
                  Una vez autenticado(a), podrás escribir tu nombre completo exacto y guardar tus evaluaciones en Firestore.
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogin}
                disabled={authLoading}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0D9488] hover:bg-teal-700 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="w-4 h-4" />
                <span>{authLoading ? 'Conectando...' : 'Entrar con Google'}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {isSupervisor ? (
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                      <ShieldCheck className="w-4 h-4 text-emerald-700" />
                      <span>
                        Candado de Supervisión Verificado · {SUPERVISOR_DISPLAY_NAME} ({SUPERVISOR_EMAIL})
                      </span>
                    </div>
                    <p className="text-xs text-emerald-800 leading-relaxed">
                      Tienes acceso exclusivo para revisar cada caso en particular: dictámenes auditados ({submissionsCount}) y borradores en progreso ({draftsCount}) de todos los practicantes.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenHistory}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0D9488] hover:bg-teal-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Database className="w-4 h-4" />
                    <span>Revisar Casos (Panel de Supervisión)</span>
                  </button>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-600 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>
                    Acceso de practicante activo. La supervisión global de expedientes está bloqueada exclusivamente para{' '}
                    <strong className="text-slate-800">{SUPERVISOR_DISPLAY_NAME}</strong> ({SUPERVISOR_EMAIL}).
                  </span>
                </div>
              )}

            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                <div className="md:col-span-5 space-y-1.5">
                  <label
                    htmlFor="practitioner-fullname"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Nombre completo del practicante (obligatorio)
                  </label>
                  <input
                    id="practitioner-fullname"
                    type="text"
                    required
                    minLength={3}
                    maxLength={120}
                    value={fullNameInput}
                    onChange={(e) => {
                      setFullNameInput(e.target.value);
                      setProfileSavedNotice(false);
                    }}
                    placeholder="Ej. María Fernanda López García"
                    className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
                  />
                </div>

                <div className="md:col-span-4 space-y-1.5">
                  <label
                    htmlFor="practitioner-group"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Grupo / Sede clínica (opcional)
                  </label>
                  <input
                    id="practitioner-group"
                    type="text"
                    maxLength={80}
                    value={groupInput}
                    onChange={(e) => {
                      setGroupInput(e.target.value);
                      setProfileSavedNotice(false);
                    }}
                    placeholder="Ej. Práctica Preescolar · Grupo 901"
                    className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
                  />
                </div>

                <div className="md:col-span-3">
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#0D9488] disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap"
                  >
                    {savingProfile
                      ? 'Guardando...'
                      : profile
                      ? 'Actualizar Nombre en BD'
                      : 'Registrar Nombre en BD'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2 text-slate-600">
                  <span>Cuenta activa: <strong className="text-slate-900">{authUser.email}</strong></span>
                  {isSupervisor && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#0D9488]">
                        Evaluador USAER 50 (Supervisión)
                      </span>
                    </>
                  )}
                  {profile && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Identificado como: {profile.fullName}
                      </span>
                    </>
                  )}
                </div>

                {profileSavedNotice && (
                  <span className="text-emerald-700 font-medium">
                    Perfil guardado correctamente en Firestore.
                  </span>
                )}
              </div>
            </form>
            </div>
          )}

          {profileError && (
            <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {profileError}
            </div>
          )}
        </section>

        {/* STEP 2: Supervisor Instructions Guide + Relocated Protocol Button */}
        <section id="instrucciones" className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-start sm:items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#0D9488]/10 text-[#0D9488] flex items-center justify-center shrink-0">
                <BookOpenCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                  02. Instrucciones de Supervisión ({SUPERVISOR_AUTHOR})
                </h2>
                <p className="text-xs text-slate-500">
                  Tour guiado obligatorio: cada paso se desbloquea al completar el anterior.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenFullGuide}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#0D9488] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
            >
              <BookOpenCheck className="w-3.5 h-3.5" />
              <span>Protocolo del Supervisor</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs">
            <div className="flex items-center gap-2 text-slate-700">
              <CalendarDays className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span>
                Temporalidad de entrega establecida por el supervisor:{' '}
                <strong className="font-mono-tabular text-[#0F172A]">
                  {deliveryDays} {deliveryDays === 1 ? 'día' : 'días'}
                </strong>
              </span>
            </div>
            {deliveryNotes && deliveryNotes.trim().length > 0 && (
              <span className="text-slate-600">{deliveryNotes}</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {SUPERVISOR_STEPS.map((st) => (
              <div
                key={st.stepNumber}
                className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 space-y-1.5"
              >
                <div className="text-[11px] font-mono-tabular font-semibold text-[#0D9488]">
                  Paso {st.stepNumber} · {st.targetArea}
                </div>
                <div className="text-xs font-bold text-[#0F172A] leading-snug">
                  {st.title}
                </div>
                <p className="text-[11px] text-slate-700 leading-snug">
                  {st.shortDirective}
                </p>
                <p className="text-[10px] font-medium text-slate-500">
                  {st.unlockRule}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-emerald-950">
            <MailCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <span>
              <strong>Instrucción final de entrega:</strong> al concluir tu evaluación dentro del
              plazo de{' '}
              <strong className="font-mono-tabular">
                {deliveryDays} {deliveryDays === 1 ? 'día' : 'días'}
              </strong>
              , exporta tu Dictamen Clínico en PDF y manda el reporte al supervisor{' '}
              <strong>Psic. Ramón Meza</strong> (<strong>rmezag@bcedu.mx</strong>).
            </span>
          </div>
        </section>

        {/* STEP 3: Practitioner Case Cards */}
        <section id="perfiles" className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
            <h2 className="font-display text-lg font-semibold text-[#0F172A]">
              03. Selección de Caso Clínico Asignado
            </h2>
            <span className="text-xs text-slate-500">
              {isRegistered
                ? `Capturando como: ${profile!.fullName}`
                : 'Registra tu nombre completo en el paso 01 para abrir un expediente'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {cases.map((c) => {
              const prog = savedProgress[c.id];
              const hasProgress = prog && (prog.dollCount > 0 || prog.ideaCount > 0);
              const safeDays = Math.max(1, Math.round(deliveryDays || 7));
              const elapsedDays = prog?.startedAt
                ? Math.max(1, Math.floor(Math.max(0, Date.now() - prog.startedAt) / 86400000) + 1)
                : 1;

              return (
                <article
                  key={c.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-colors hover:border-[#0D9488]/60"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-[#0D9488]">{c.practitionerLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{c.patientCode}</span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold text-[#0F172A]">
                        Caso “{c.patientName.split(' ')[0]}”
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{c.chronologicalAgeLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">EC: {c.chronologicalAgeMonths} m</span>
                        <span aria-hidden="true">·</span>
                        <span>{c.sex}</span>
                      </div>
                    </div>

                    <p className="text-sm font-medium text-slate-800">
                      {c.practitionerFocus}
                    </p>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {c.briefSummary}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 space-y-4">
                    {hasProgress ? (
                      <div className="flex items-center justify-between text-xs text-slate-600 font-mono-tabular">
                        <span>Avance: Doll {prog.dollCount}/24 · IDEA {prog.ideaCount}/12</span>
                        <span>Día {elapsedDays}/{safeDays}</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>Temporalidad de entrega</span>
                        <span className="font-mono-tabular font-semibold text-[#0F172A]">
                          {safeDays} {safeDays === 1 ? 'día' : 'días'}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={!isRegistered}
                      onClick={() => onSelectPractitioner(c.practitionerId)}
                      className="w-full py-2.5 px-4 bg-[#0F172A] hover:bg-[#0D9488] disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <span>
                        {!isRegistered
                          ? 'Registra tu nombre primero'
                          : hasProgress
                          ? 'Reanudar Expediente'
                          : 'Abrir Expediente Clínico'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Instruments Overview */}
        <section id="instrumentos" className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-[#0D9488]">
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Escala de Madurez Social (Edgar Doll)
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Calificación por reactivos clave del rango preescolar (<span className="font-mono-tabular">+, +/-, -, NO</span>) con cálculo automático de Edad Social (<span className="font-mono-tabular">ES</span>) y Cociente Social (<span className="font-mono-tabular">CS = (ES/EC)×100</span>).
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-[#0D9488]">
              <BookOpen className="w-4 h-4 shrink-0" />
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Inventario IDEA (Ángel Rivière)
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Evaluación dimensional de 12 procesos en 4 escalas (<span className="font-mono-tabular">0–8 pts</span> cada una, total <span className="font-mono-tabular">0–96</span>) con descriptores clínicos y perfil gráfico radar.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-[#0D9488]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Auditoría BAP y Ley General de Educación
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Identificación de Barreras Actitudinales, Pedagógicas y Organizativas, diseño de Ajustes Razonables y guardado permanente en base de datos.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-4">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <UserCheck className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Expedientes Psicoeducativos USAER 50 · Entrenamiento Clínico en Psicología Educativa</span>
          </div>
          <span>Basado en Vineland (E. Doll), Inventario IDEA (Á. Rivière) y Ley General de Educación (México)</span>
        </div>
      </footer>
    </div>
  );
};
