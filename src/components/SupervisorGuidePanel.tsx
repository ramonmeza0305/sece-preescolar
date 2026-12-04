import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  LocateFixed,
  Lock,
  MailCheck,
  MessageSquareText,
  X,
} from 'lucide-react';

export interface SupervisorStep {
  stepNumber: number;
  title: string;
  shortDirective: string;
  unlockRule: string;
  targetArea: string;
}

export const SUPERVISOR_AUTHOR = 'Psic. Ramón Meza · Encargado y Evaluador USAER 50';

export const SUPERVISOR_STEPS: SupervisorStep[] = [
  {
    stepNumber: 1,
    title: 'Identificación',
    shortDirective: 'Entra con Google y guarda tu nombre completo.',
    unlockRule: 'Desbloquea los 3 casos clínicos.',
    targetArea: 'Inicio',
  },
  {
    stepNumber: 2,
    title: 'Leer Expediente',
    shortDirective: 'Abre los 3 botones numerados (1, 2 y 3) del panel izquierdo.',
    unlockRule: 'Desbloquea Escala Edgar Doll.',
    targetArea: 'Panel izquierdo',
  },
  {
    stepNumber: 3,
    title: 'Escala Edgar Doll',
    shortDirective: 'Califica los 24 reactivos (+, +/-, -, NO).',
    unlockRule: 'Desbloquea Inventario IDEA.',
    targetArea: 'Pestaña 1',
  },
  {
    stepNumber: 4,
    title: 'Inventario IDEA',
    shortDirective: 'Puntúa las 12 dimensiones (0 a 8 pts).',
    unlockRule: 'Desbloquea Integración e Inclusión.',
    targetArea: 'Pestaña 2',
  },
  {
    stepNumber: 5,
    title: 'Inclusión, Auditoría y Envío',
    shortDirective:
      'Llena los 10 apartados (BAP/LGE), audita el caso y manda tu reporte al supervisor.',
    unlockRule: 'Guarda en BD, exporta el PDF y envíalo a Psic. Ramón Meza (rmezag@bcedu.mx).',
    targetArea: 'Pestaña 3 y Auditoría',
  },
];

interface SupervisorBannerProps {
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
  onOpenFullGuide: () => void;
  onShowSpotlight: () => void;
  onNavigateRecordTab: () => void;
  onNavigateConsoleTab: (tab: 'doll' | 'idea' | 'inclusion') => void;
  onTriggerAudit: () => void;
}

export const SupervisorBanner: React.FC<SupervisorBannerProps> = ({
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
  onOpenFullGuide,
  onShowSpotlight,
  onNavigateRecordTab,
  onNavigateConsoleTab,
  onTriggerAudit,
}) => {
  let stepBadge = 'Paso 2 de 5';
  let headline = 'Abre los 3 botones numerados (1, 2 y 3) del expediente izquierdo.';
  let detail = `Te falta leer ${nextUnreadTabLabel ?? 'una sección'} (${visitedTabsCount}/3) para desbloquear Edgar Doll.`;
  let ctaLabel = nextUnreadTabLabel ? `Abrir ${nextUnreadTabLabel}` : 'Revisar expediente';
  let ctaAction: () => void = onNavigateRecordTab;
  let isFinalReady = false;

  if (isDollUnlocked && !isIdeaUnlocked) {
    stepBadge = 'Paso 3 de 5';
    headline = 'Califica los 24 reactivos de Escala Edgar Doll.';
    detail = `Llevas ${dollAnswered}/24 reactivos. Completa los 24 para desbloquear Inventario IDEA.`;
    ctaLabel = 'Ir a Edgar Doll';
    ctaAction = () => onNavigateConsoleTab('doll');
  } else if (isIdeaUnlocked && !isInclusionUnlocked) {
    stepBadge = 'Paso 4 de 5';
    headline = 'Evalúa las 12 dimensiones del Inventario IDEA (0–8).';
    detail = `Llevas ${ideaAnswered}/12 dimensiones. Al terminar se desbloqueará Integración e Inclusión.`;
    ctaLabel = 'Ir a Inventario IDEA';
    ctaAction = () => onNavigateConsoleTab('idea');
  } else if (isInclusionUnlocked && !isAuditUnlocked) {
    stepBadge = 'Paso 5 de 5';
    headline = 'Completa Diagnóstico, BAP y Ajustes Razonables.';
    detail = `Llevas ${inclusionCompletedCount}/10 apartados. Llena los 10 para desbloquear la Auditoría.`;
    ctaLabel = 'Ir a Inclusión y BAP';
    ctaAction = () => onNavigateConsoleTab('inclusion');
  } else if (isAuditUnlocked) {
    stepBadge = 'Paso 5 de 5 · Listo';
    headline = '¿Qué sigue? Finaliza y audita tu dictamen.';
    detail = 'Todos los pasos completados. Audita contra Clave Maestra para guardar en BD y generar tu PDF.';
    ctaLabel = isAuditing ? 'Guardando...' : 'Finalizar y Auditar Caso';
    ctaAction = onTriggerAudit;
    isFinalReady = true;
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div className="flex items-start gap-3 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-[#0D9488]/10 text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
          <MessageSquareText className="w-4 h-4" />
        </div>
        <div className="space-y-0.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-[#0F172A]">{SUPERVISOR_AUTHOR}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-mono-tabular font-semibold text-[#0D9488]">{stepBadge}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-500">
              Practicante: <strong className="text-slate-800">{practitionerFullName}</strong>
            </span>
          </div>
          <p className="text-xs text-slate-700 leading-snug">
            <strong className="text-[#0F172A]">{headline}</strong> {detail}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
        <button
          type="button"
          disabled={isFinalReady && isAuditing}
          onClick={ctaAction}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            isFinalReady
              ? 'bg-[#0D9488] hover:bg-teal-700 text-white'
              : 'text-[#0D9488] bg-[#0D9488]/10 hover:bg-[#0D9488]/15'
          }`}
        >
          <span>{ctaLabel}</span>
          {isFinalReady ? (
            <ArrowUpRight className="w-3.5 h-3.5" />
          ) : (
            <ArrowRight className="w-3.5 h-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={onShowSpotlight}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <LocateFixed className="w-3.5 h-3.5 text-[#0D9488]" />
          <span>Señalar qué sigue</span>
        </button>

        <button
          type="button"
          onClick={onOpenFullGuide}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Guía 5 Pasos</span>
        </button>
      </div>
    </div>
  );
};

interface SupervisorProtocolModalProps {
  open: boolean;
  onClose: () => void;
  deliveryDays?: number;
  deliveryNotes?: string;
}

export const SupervisorProtocolModal: React.FC<SupervisorProtocolModalProps> = ({
  open,
  onClose,
  deliveryDays = 7,
  deliveryNotes,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="supervisor-guide-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="w-5 h-5 text-[#0D9488] shrink-0" />
            <div>
              <h2
                id="supervisor-guide-title"
                className="font-display text-base font-bold text-[#0F172A]"
              >
                Instrucciones Rápidas de Evaluación (5 Pasos)
              </h2>
              <p className="text-xs text-slate-500">{SUPERVISOR_AUTHOR}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía"
            className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-200/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto clinical-scroll p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
            <div className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
              <span>Modo guiado activo: cada paso se desbloquea al completar el anterior.</span>
            </div>
            <span className="font-mono-tabular font-semibold text-[#0F172A]">
              Temporalidad: {deliveryDays} {deliveryDays === 1 ? 'día' : 'días'}
            </span>
          </div>

          {deliveryNotes && deliveryNotes.trim().length > 0 && (
            <div className="text-xs text-slate-700 bg-amber-50/70 border border-amber-200 rounded-lg px-3 py-2">
              <span className="font-semibold text-[#0F172A]">Indicaciones de entrega: </span>
              {deliveryNotes}
            </div>
          )}

          <div className="space-y-2.5">
            {SUPERVISOR_STEPS.map((step) => (
              <div
                key={step.stepNumber}
                className="border border-slate-200 rounded-xl p-3.5 flex items-start gap-3"
              >
                <div className="w-6 h-6 rounded-md bg-[#0F172A] text-white font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0">
                  {step.stepNumber}
                </div>
                <div className="space-y-0.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-sm font-bold text-[#0F172A]">
                      {step.title}
                    </h3>
                    <span className="text-[11px] text-slate-400">· {step.targetArea}</span>
                  </div>
                  <p className="text-xs text-slate-700">{step.shortDirective}</p>
                  <p className="text-[11px] text-[#0D9488] font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    <span>{step.unlockRule}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border border-emerald-200 bg-emerald-50/70 rounded-xl p-3.5 flex items-start gap-2.5">
            <MailCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-950 space-y-1">
              <div className="font-bold">Instrucción final obligatoria</div>
              <p className="leading-relaxed text-emerald-900">
                Al finalizar el dictamen dentro del plazo de{' '}
                <strong className="font-mono-tabular">
                  {deliveryDays} {deliveryDays === 1 ? 'día' : 'días'}
                </strong>
                , exporta el PDF y manda tu reporte al supervisor{' '}
                <strong>Psic. Ramón Meza</strong> (<strong>rmezag@bcedu.mx</strong>). Además, tu
                captura quedará visible en su Panel de Supervisión.
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
