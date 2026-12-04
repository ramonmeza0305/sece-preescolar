import React, { useMemo } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Search,
  X,
} from 'lucide-react';
import { ClinicalCase } from '../types/clinical';

export type RecordTab = 'canalizacion' | 'desarrollo' | 'escolar';

interface ExpedientePanelProps {
  clinicalCase: ClinicalCase;
  activeTab: RecordTab;
  visitedTabs: RecordTab[];
  onSelectTab: (tab: RecordTab) => void;
  deliveryDays: number;
  startedAt?: number;
  onJumpToDoll: () => void;
}

const RECORD_TAB_META: {
  id: RecordTab;
  num: number;
  label: string;
}[] = [
  { id: 'canalizacion', num: 1, label: 'Canalización' },
  { id: 'desarrollo', num: 2, label: 'Historia (Padres)' },
  { id: 'escolar', num: 3, label: 'Contexto Escolar' },
];

export const ExpedientePanel: React.FC<ExpedientePanelProps> = ({
  clinicalCase,
  activeTab,
  visitedTabs,
  onSelectTab,
  deliveryDays,
  startedAt,
  onJumpToDoll,
}) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const safeDeliveryDays = Math.max(1, Math.round(deliveryDays || 7));
  const elapsedMs = startedAt ? Math.max(0, Date.now() - startedAt) : 0;
  const currentDay = Math.max(1, Math.floor(elapsedMs / (1000 * 60 * 60 * 24)) + 1);
  const remainingDays = Math.max(0, safeDeliveryDays - currentDay + 1);
  const isLastDay = remainingDays === 1;
  const isOverdue = currentDay > safeDeliveryDays;

  const { record } = clinicalCase;

  const isExpedienteDone = visitedTabs.length >= 3;
  const nextUnreadTab = RECORD_TAB_META.find((t) => !visitedTabs.includes(t.id)) ?? null;

  const highlightText = useMemo(() => {
    const q = searchTerm.trim();
    return (text: string): React.ReactNode => {
      if (!q || q.length < 2) return text;
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(${escaped})`, 'gi');
      const parts = text.split(regex);
      return parts.map((part, idx) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark key={idx} className="bg-amber-200/80 text-slate-900 px-0.5 rounded-xs">
            {part}
          </mark>
        ) : (
          part
        )
      );
    };
  }, [searchTerm]);

  return (
    <section className="bg-white border border-slate-200 rounded-xl flex flex-col lg:h-[calc(100vh-16rem)] lg:min-h-[500px] overflow-hidden">
      {/* Compact Header: Patient Info + 45-min Timer + 3 Numbered Sections */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/70 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#0D9488]">{clinicalCase.practitionerLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{clinicalCase.patientCode}</span>
              <span aria-hidden="true">·</span>
              <span>
                EC: {clinicalCase.chronologicalAgeLabel} ({clinicalCase.chronologicalAgeMonths} m)
              </span>
            </div>
            <h2 className="font-display text-lg font-bold text-[#0F172A] truncate">
              {clinicalCase.patientName}
            </h2>
          </div>

          {/* Supervisor-Configured Delivery Timeframe (in Days) */}
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 shrink-0">
            <CalendarDays
              className={`w-4 h-4 shrink-0 ${
                isOverdue
                  ? 'text-red-600'
                  : isLastDay
                  ? 'text-amber-600'
                  : 'text-[#0D9488]'
              }`}
            />
            <div className="text-right leading-tight">
              <div
                className={`font-mono-tabular text-xs font-bold ${
                  isOverdue
                    ? 'text-red-700'
                    : isLastDay
                    ? 'text-amber-700'
                    : 'text-[#0F172A]'
                }`}
              >
                Plazo: {safeDeliveryDays} {safeDeliveryDays === 1 ? 'día' : 'días'}
              </div>
              <div className="font-mono-tabular text-[10px] text-slate-500">
                {isOverdue
                  ? `Día ${currentDay} · Fuera de plazo`
                  : `Día ${currentDay} de ${safeDeliveryDays}`}
              </div>
            </div>
          </div>
        </div>

        {/* Clean 1-2-3 Section Buttons + Evidence Search */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-700">
              Expediente clínico ({visitedTabs.length}/3 leídas)
            </span>

            <div className="relative w-full sm:w-44 shrink-0">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar evidencia..."
                aria-label="Buscar evidencia en expediente"
                className="w-full pl-8 pr-7 py-1 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0D9488]"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {RECORD_TAB_META.map((t) => {
              const isVisited = visitedTabs.includes(t.id);
              const isActive = activeTab === t.id;

              return (
                <button
                  key={t.id}
                  type="button"
                  data-tour-target={`tab-${t.id}`}
                  onClick={() => onSelectTab(t.id)}
                  className={`text-left rounded-lg px-2.5 py-2 border transition-colors flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : isVisited
                      ? 'bg-emerald-50/70 text-[#0F172A] border-emerald-200 hover:border-emerald-400'
                      : 'bg-white text-[#0F172A] border-amber-300 hover:border-[#0D9488]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md font-mono-tabular text-[11px] font-bold flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-[#0D9488] text-white'
                        : isVisited
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-500 text-white'
                    }`}
                  >
                    {t.num}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold truncate leading-tight">{t.label}</div>
                    <div
                      className={`inline-flex items-center gap-1 text-[10px] font-medium mt-0.5 ${
                        isActive
                          ? 'text-teal-300'
                          : isVisited
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {isVisited ? (
                        <>
                          <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                          <span>{isActive ? 'Leyendo' : 'Leído'}</span>
                        </>
                      ) : (
                        <>
                          <ArrowRight className="w-2.5 h-2.5 shrink-0" />
                          <span>Falta leer</span>
                        </>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scrollable Clinical Body */}
      <div className="flex-1 overflow-y-auto clinical-scroll p-5 space-y-5 text-sm leading-relaxed text-slate-700">
        {activeTab === 'canalizacion' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4 border-b border-slate-100 text-xs">
              <div>
                <span className="text-slate-500 block">Fecha de ingreso al expediente</span>
                <span className="font-medium text-slate-900">{record.referralReason.date}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Grado escolar</span>
                <span className="font-medium text-slate-900">{record.referralReason.grade}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-slate-500 block">Plantel educativo</span>
                <span className="font-medium text-slate-900">{record.referralReason.schoolName}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-slate-500 block">Referido por</span>
                <span className="font-medium text-slate-900">{record.referralReason.referredBy}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Motivo de Canalización y Contexto de Servicio
              </h3>
              <p className="text-xs text-[#0D9488] font-medium">
                {highlightText(record.referralReason.serviceContext)}
              </p>
              <p className="text-slate-700">{highlightText(record.referralReason.summary)}</p>
            </div>

            <div className="space-y-2 pt-3 border-t border-slate-100">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Datos Preliminares de Ficha
              </h3>
              <ul className="space-y-1.5 list-disc pl-5 text-slate-700">
                {record.referralReason.initialObservations.map((obs, i) => (
                  <li key={i}>{highlightText(obs)}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'desarrollo' && (
          <div className="space-y-5">
            <div className="pb-3 border-b border-slate-100 text-xs text-slate-600">
              <span className="font-semibold text-slate-900">Informantes: </span>
              {highlightText(record.developmentalHistory.informants)}
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Antecedentes Prenatales y Perinatales
              </h3>
              <p>{highlightText(record.developmentalHistory.pregnancyAndPerinatal)}</p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-100">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Desarrollo Psicomotor y Grafomotricidad
              </h3>
              <p>{highlightText(record.developmentalHistory.motorMilestones)}</p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-100">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Trayectoria de Comunicación y Lenguaje
              </h3>
              <p>{highlightText(record.developmentalHistory.languageTrajectory)}</p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Autonomía y Conducta Adaptativa en Hogar
              </h3>
              <div className="space-y-2.5 bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 text-[13px]">
                <div>
                  <span className="font-semibold text-slate-900">Alimentación: </span>
                  <span>{highlightText(record.developmentalHistory.autonomyAndSelfHelp.feeding)}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Vestido: </span>
                  <span>{highlightText(record.developmentalHistory.autonomyAndSelfHelp.dressing)}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Control de esfínteres e higiene: </span>
                  <span>
                    {highlightText(record.developmentalHistory.autonomyAndSelfHelp.toiletingAndHygiene)}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Ocupación y desplazamiento: </span>
                  <span>
                    {highlightText(record.developmentalHistory.autonomyAndSelfHelp.mobilityAndPlay)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-100">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Perfil Sensorial, Flexibilidad y Regulación Emocional
              </h3>
              <p>{highlightText(record.developmentalHistory.sensoryAndBehavioral)}</p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-100">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Dinámica Familiar y Crianza
              </h3>
              <p>{highlightText(record.developmentalHistory.familyDynamics)}</p>
            </div>
          </div>
        )}

        {activeTab === 'escolar' && (
          <div className="space-y-5">
            <div className="pb-3 border-b border-slate-100 text-xs space-y-1 text-slate-600">
              <div>
                <span className="font-semibold text-slate-900">Docente titular: </span>
                {highlightText(record.schoolObservation.teacherName)}
              </div>
              <div>
                <span className="font-semibold text-slate-900">Observación clínica: </span>
                {highlightText(record.schoolObservation.observerRole)}
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Rutina Áulica y Respuesta a Transiciones
              </h3>
              <p>{highlightText(record.schoolObservation.classroomRoutine)}</p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-100">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Interacción con Pares y Respuesta Socioemocional
              </h3>
              <p>{highlightText(record.schoolObservation.peerInteraction)}</p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-100">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Comunicación Funcional en el Aula
              </h3>
              <p>{highlightText(record.schoolObservation.communicationInClass)}</p>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-slate-100">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Juego, Simbolización e Imitación
              </h3>
              <p>{highlightText(record.schoolObservation.playAndFlexibility)}</p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Contexto Docente, Organizativo y Barreras (Insumo BAP)
              </h3>
              <div className="space-y-2.5 bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 text-[13px]">
                <div>
                  <span className="font-semibold text-slate-900">Actitud y prácticas docentes: </span>
                  <span>{highlightText(record.schoolObservation.teacherAttitudeAndPractices)}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Factores ambientales y organizativos: </span>
                  <span>{highlightText(record.schoolObservation.environmentalAndOrgFactors)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Clear Bottom Navigation Cue after reading current section */}
        <div className="pt-4 mt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          {!isExpedienteDone && nextUnreadTab ? (
            <>
              <span className="text-xs text-slate-500">
                Continúa con la sección {nextUnreadTab.num} para desbloquear Edgar Doll.
              </span>
              <button
                type="button"
                onClick={() => onSelectTab(nextUnreadTab.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#0D9488] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>
                  Siguiente: {nextUnreadTab.num}. {nextUnreadTab.label}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <>
              <span className="text-xs font-medium text-emerald-700 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Paso 2 completado (3/3 secciones leídas)</span>
              </span>
              <button
                type="button"
                onClick={onJumpToDoll}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-teal-700 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Ir al Paso 3: Escala Edgar Doll</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
