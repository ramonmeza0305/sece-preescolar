import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleDot,
  HelpCircle,
  LocateFixed,
  Lock,
} from 'lucide-react';
import { SUPERVISOR_AUTHOR } from './SupervisorGuidePanel';

export type ClinicalStageId = 'expediente' | 'doll' | 'idea' | 'inclusion' | 'auditoria';

interface ClinicalProgressBarProps {
  practitionerFullName: string;
  visitedTabsCount: number;
  nextUnreadTabLabel: string | null;
  dollAnswered: number;
  ideaAnswered: number;
  inclusionCompletedCount: number;
  isDollUnlocked: boolean;
  isIdeaUnlocked: boolean;
  isInclusionUnlocked: boolean;
  isAuditUnlocked: boolean;
  isAuditing: boolean;
  isAudited?: boolean;
  activeConsoleTab: 'doll' | 'idea' | 'inclusion';
  onSelectStage: (stage: ClinicalStageId) => void;
  onPrimaryAction: () => void;
  onShowSpotlight: () => void;
  onOpenFullGuide: () => void;
}

interface StageItem {
  id: ClinicalStageId;
  num: number;
  label: string;
  metric: string;
  status: 'done' | 'active' | 'locked';
  isCurrentFocus: boolean;
}

export const ClinicalProgressBar: React.FC<ClinicalProgressBarProps> = ({
  practitionerFullName,
  visitedTabsCount,
  nextUnreadTabLabel,
  dollAnswered,
  ideaAnswered,
  inclusionCompletedCount,
  isDollUnlocked,
  isIdeaUnlocked,
  isInclusionUnlocked,
  isAuditUnlocked,
  isAuditing,
  isAudited = false,
  activeConsoleTab,
  onSelectStage,
  onPrimaryAction,
  onShowSpotlight,
  onOpenFullGuide,
}) => {
  const expedienteFraction = Math.min(1, visitedTabsCount / 3);
  const dollFraction = Math.min(1, dollAnswered / 24);
  const ideaFraction = Math.min(1, ideaAnswered / 12);
  const inclusionFraction = Math.min(1, inclusionCompletedCount / 10);
  const auditFraction = isAudited ? 1 : 0;

  const totalPercent = Math.round(
    (expedienteFraction + dollFraction + ideaFraction + inclusionFraction + auditFraction) * 20
  );

  const isExpedienteDone = visitedTabsCount >= 3;
  const isDollDone = isDollUnlocked && dollAnswered === 24;
  const isIdeaDone = isIdeaUnlocked && ideaAnswered === 12;
  const isInclusionDone = isInclusionUnlocked && inclusionCompletedCount === 10;

  const stages: StageItem[] = [
    {
      id: 'expediente',
      num: 1,
      label: 'Expediente',
      metric: `${visitedTabsCount}/3`,
      status: isExpedienteDone ? 'done' : 'active',
      isCurrentFocus: !isExpedienteDone,
    },
    {
      id: 'doll',
      num: 2,
      label: 'Doll',
      metric: `${dollAnswered}/24`,
      status: isDollDone ? 'done' : isDollUnlocked ? 'active' : 'locked',
      isCurrentFocus: isDollUnlocked && activeConsoleTab === 'doll' && !isDollDone,
    },
    {
      id: 'idea',
      num: 3,
      label: 'IDEA',
      metric: `${ideaAnswered}/12`,
      status: isIdeaDone ? 'done' : isIdeaUnlocked ? 'active' : 'locked',
      isCurrentFocus: isIdeaUnlocked && activeConsoleTab === 'idea' && !isIdeaDone,
    },
    {
      id: 'inclusion',
      num: 4,
      label: 'Inclusión',
      metric: `${inclusionCompletedCount}/10`,
      status: isInclusionDone ? 'done' : isInclusionUnlocked ? 'active' : 'locked',
      isCurrentFocus: isInclusionUnlocked && activeConsoleTab === 'inclusion' && !isInclusionDone,
    },
    {
      id: 'auditoria',
      num: 5,
      label: 'Auditoría',
      metric: isAudited ? 'Listo' : isAuditUnlocked ? 'Disponible' : 'Bloqueado',
      status: isAudited ? 'done' : isAuditUnlocked ? 'active' : 'locked',
      isCurrentFocus: isAuditUnlocked && !isAudited,
    },
  ];

  const completedStagesCount = stages.filter((s) => s.status === 'done').length;

  // Single unambiguous next action
  let stepBadge = 'Paso 1 de 5';
  let actionTitle = `Lee las 3 partes del expediente izquierdo (falta ${nextUnreadTabLabel ?? 'una sección'}).`;
  let ctaLabel = nextUnreadTabLabel ? `Abrir ${nextUnreadTabLabel}` : 'Revisar expediente';
  let isFinalReady = false;

  if (isDollUnlocked && !isIdeaUnlocked) {
    stepBadge = 'Paso 2 de 5';
    actionTitle = `Califica los 24 reactivos de Escala Edgar Doll en el panel derecho (${dollAnswered}/24).`;
    ctaLabel = 'Ir a Edgar Doll';
  } else if (isIdeaUnlocked && !isInclusionUnlocked) {
    stepBadge = 'Paso 3 de 5';
    actionTitle = `Evalúa las 12 dimensiones del Inventario IDEA de 0 a 8 puntos (${ideaAnswered}/12).`;
    ctaLabel = 'Ir a Inventario IDEA';
  } else if (isInclusionUnlocked && !isAuditUnlocked) {
    stepBadge = 'Paso 4 de 5';
    actionTitle = `Completa Diagnóstico, BAP y Ajustes Razonables (${inclusionCompletedCount}/10).`;
    ctaLabel = 'Ir a Inclusión y BAP';
  } else if (isAuditUnlocked) {
    stepBadge = 'Paso 5 de 5 · Listo';
    actionTitle =
      'Todo completado. Audita tu dictamen, exporta el PDF y manda tu reporte al supervisor Psic. Ramón Meza.';
    ctaLabel = isAuditing ? 'Guardando...' : 'Finalizar y Auditar Caso';
    isFinalReady = true;
  }

  return (
    <section
      aria-label="Progreso clínico y siguiente paso"
      className="bg-white border border-slate-200 rounded-xl px-4 py-3.5 mb-4 space-y-3"
    >
      {/* Top: Linear Progress Bar + 5 Stage Nodes */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-bold text-[#0F172A]">
              Progreso del Caso
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="font-mono-tabular text-slate-500">
              {completedStagesCount}/5 etapas
            </span>
            <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
              ·
            </span>
            <span className="text-slate-500 hidden sm:inline">
              Practicante: <strong className="text-slate-800">{practitionerFullName}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 hidden md:inline">{SUPERVISOR_AUTHOR}</span>
            <span aria-hidden="true" className="text-slate-300 hidden md:inline">
              ·
            </span>
            <span className="font-mono-tabular text-sm font-bold text-[#0D9488]">
              {totalPercent}%
            </span>
          </div>
        </div>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={totalPercent}
          aria-label="Avance total a través de las 5 etapas clínicas"
          className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
        >
          <div
            className="h-full bg-[#0D9488] rounded-full transition-all duration-300 ease-out motion-reduce:transition-none"
            style={{ width: `${totalPercent}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-0.5">
          {stages.map((st) => {
            const isLocked = st.status === 'locked';
            const isDone = st.status === 'done';

            return (
              <button
                key={st.id}
                type="button"
                disabled={isLocked}
                onClick={() => onSelectStage(st.id)}
                title={
                  isLocked
                    ? `Etapa ${st.num} (${st.label}) bloqueada hasta completar la anterior`
                    : `Ir a ${st.label}`
                }
                className={`px-2.5 py-1.5 rounded-lg border text-left transition-colors flex items-center justify-between gap-2 ${
                  isLocked
                    ? 'bg-slate-50 border-slate-200/70 text-slate-400 cursor-not-allowed'
                    : st.isCurrentFocus
                    ? 'bg-[#0F172A] border-[#0F172A] text-white'
                    : isDone
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900 hover:border-emerald-400'
                    : 'bg-white border-slate-200 text-[#0F172A] hover:border-[#0D9488]'
                }`}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  {isDone ? (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        st.isCurrentFocus ? 'text-teal-300' : 'text-emerald-600'
                      }`}
                    />
                  ) : isLocked ? (
                    <Lock className="w-3 h-3 text-slate-300 shrink-0" />
                  ) : (
                    <CircleDot
                      className={`w-3.5 h-3.5 shrink-0 ${
                        st.isCurrentFocus ? 'text-teal-300' : 'text-[#0D9488]'
                      }`}
                    />
                  )}
                  <span className="text-xs font-semibold truncate">
                    {st.num}. {st.label}
                  </span>
                </div>

                <span
                  className={`font-mono-tabular text-[11px] shrink-0 ${
                    isLocked
                      ? 'text-slate-400'
                      : st.isCurrentFocus
                      ? 'text-teal-200'
                      : isDone
                      ? 'text-emerald-700 font-semibold'
                      : 'text-slate-500'
                  }`}
                >
                  {st.metric}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom: Single Clear Action Row ("Acción Única") */}
      <div className="pt-2.5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-baseline gap-2.5 min-w-0">
          <span className="font-mono-tabular text-xs font-bold text-[#0D9488] whitespace-nowrap shrink-0">
            {stepBadge}:
          </span>
          <p className="text-xs sm:text-sm font-medium text-[#0F172A] truncate sm:whitespace-normal">
            {actionTitle}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
          <button
            type="button"
            onClick={onShowSpotlight}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0F172A] transition-colors whitespace-nowrap"
          >
            <LocateFixed className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>Señalar</span>
          </button>

          <button
            type="button"
            onClick={onOpenFullGuide}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0F172A] transition-colors whitespace-nowrap"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Guía</span>
          </button>

          <button
            type="button"
            disabled={isFinalReady && isAuditing}
            onClick={onPrimaryAction}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-teal-700 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>{ctaLabel}</span>
            {isFinalReady ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowRight className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
