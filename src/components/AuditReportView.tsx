import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Printer,
  XCircle,
} from 'lucide-react';
import { IDEA_AREAS, IDEA_DIMENSIONS } from '../data/instruments';
import {
  AuditMatchStatus,
  AuditReport,
  ClinicalCase,
  DollScoreValue,
  InclusionFormData,
} from '../types/clinical';
import { IdeaRadarChart } from './IdeaRadarChart';

interface AuditReportViewProps {
  clinicalCase: ClinicalCase;
  practitionerFullName: string;
  practitionerEmail?: string;
  institutionalGroup?: string;
  savedToDb: boolean;
  dollScores: Record<string, DollScoreValue | undefined>;
  ideaScores: Record<string, number | undefined>;
  inclusion: InclusionFormData;
  report: AuditReport;
  deliveryDaysAssigned: number;
  elapsedDays?: number;
  isSupervisorReview?: boolean;
  reviewSourceLabel?: string;
  backButtonLabel?: string;
  onBackToWorkspace: () => void;
  onChangePractitioner: () => void;
}

const StatusIndicator: React.FC<{ status: AuditMatchStatus; customLabel?: string }> = ({
  status,
  customLabel,
}) => {
  if (status === 'exact') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        <span>{customLabel ?? 'Exacto'}</span>
      </span>
    );
  }
  if (status === 'minor') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-md whitespace-nowrap">
        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
        <span>{customLabel ?? 'Desviación ±1'}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-semibold text-red-800 bg-red-50 border border-red-200 rounded-md whitespace-nowrap">
      <XCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />
      <span>{customLabel ?? 'Desviación crítica'}</span>
    </span>
  );
};

export const AuditReportView: React.FC<AuditReportViewProps> = ({
  clinicalCase,
  practitionerFullName,
  practitionerEmail,
  institutionalGroup,
  savedToDb,
  ideaScores,
  inclusion,
  report,
  deliveryDaysAssigned,
  elapsedDays = 1,
  isSupervisorReview = false,
  reviewSourceLabel,
  backButtonLabel,
  onBackToWorkspace,
  onChangePractitioner,
}) => {
  const [dollFilter, setDollFilter] = useState<'all' | 'discrepancies'>('all');
  const [showSupervisorModel, setShowSupervisorModel] = useState(true);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const masterIdeaScoresMap = useMemo(() => {
    const map: Record<string, number> = {};
    IDEA_DIMENSIONS.forEach((d) => {
      map[d.id] = clinicalCase.masterKey.ideaDimensions[d.id].score;
    });
    return map;
  }, [clinicalCase]);

  const visibleDollAudits =
    dollFilter === 'all'
      ? report.dollAudits
      : report.dollAudits.filter((d) => d.status !== 'exact');

  const handlePrint = () => {
    window.print();
  };

  const reportSummaryText = useMemo(() => {
    return [
      `Reporte Clínico USAER 50 - ${clinicalCase.patientName} (${clinicalCase.patientCode})`,
      `Practicante: ${practitionerFullName}${institutionalGroup ? ` (${institutionalGroup})` : ''}`,
      `Temporalidad asignada: ${deliveryDaysAssigned} ${deliveryDaysAssigned === 1 ? 'día' : 'días'} (Entrega en día ${elapsedDays})`,
      `Calibración global frente a Clave Maestra: ${report.overallCalibrationPercent}%`,
      `Edgar Doll: ES ${report.userES.toFixed(1)} m / CS ${report.userCS}`,
      `Inventario IDEA: ${report.userIdeaTotal}/96 pts`,
      `Hipótesis diagnóstica: ${inclusion.diagnosticCategory || 'No especificada'}`,
      `Nota: Adjunto Dictamen Clínico exportado en PDF.`,
    ].join('\n');
  }, [
    clinicalCase,
    practitionerFullName,
    institutionalGroup,
    deliveryDaysAssigned,
    elapsedDays,
    report,
    inclusion.diagnosticCategory,
  ]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Reporte Clínico USAER 50 - ${clinicalCase.patientName} - ${practitionerFullName}`
    );
    const body = encodeURIComponent(reportSummaryText);
    return `mailto:rmezag@bcedu.mx?subject=${subject}&body=${body}`;
  }, [clinicalCase.patientName, practitionerFullName, reportSummaryText]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(reportSummaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Screen-only Top Action Bar */}
      <header className="no-print sticky top-0 z-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToWorkspace}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0F172A] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{backButtonLabel ?? 'Volver al Expediente'}</span>
            </button>
            <span className="text-slate-300" aria-hidden="true">|</span>
            <span className="font-display text-sm font-bold text-[#0F172A] whitespace-nowrap">
              {isSupervisorReview
                ? 'Revisión de Supervisión · Psic. Ramón Meza'
                : 'Auditoría y Dictamen Clínico'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onChangePractitioner}
              className="px-3 py-2 text-xs font-medium text-slate-700 hover:text-[#0F172A] border border-slate-200 rounded-lg bg-white transition-colors whitespace-nowrap"
            >
              {isSupervisorReview ? 'Ir al Inicio' : 'Cambiar Practicante'}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-teal-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>Exportar PDF / Imprimir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {!isSupervisorReview && (
          <section className="no-print bg-emerald-50/75 border border-emerald-200 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-emerald-900">
                Instrucción Final · Entrega de Reporte al Supervisor
              </div>
              <p className="text-xs text-emerald-950 leading-relaxed">
                1) Haz clic en <strong>Exportar PDF / Imprimir</strong> para guardar tu dictamen en PDF.{' '}
                2) <strong>Manda tu reporte al supervisor Psic. Ramón Meza</strong> (
                <strong>rmezag@bcedu.mx</strong>) adjuntando el PDF exportado. Tu registro también ya
                quedó guardado en el Panel de Supervisión.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#0D9488] rounded-lg transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>Mandar reporte al supervisor</span>
              </a>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-900 bg-white border border-emerald-300 hover:border-emerald-500 rounded-lg transition-colors whitespace-nowrap"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Resumen copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar resumen</span>
                  </>
                )}
              </button>
            </div>
          </section>
        )}
        {/* Formal Clinical Header (visible both on screen & print) */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#0D9488]">
                Expedientes Psicoeducativos USAER 50 · Reporte de Calibración Clínica e Inclusión Educativa
              </div>
              <h1 className="font-display text-2xl font-bold text-[#0F172A]">
                Dictamen Psicopedagógico: {clinicalCase.patientName}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span>
                  Capturado por:{' '}
                  <strong className="text-[#0F172A]">{practitionerFullName}</strong>
                </span>
                {practitionerEmail && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-500">{practitionerEmail}</span>
                  </>
                )}
                {institutionalGroup && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{institutionalGroup}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{clinicalCase.practitionerLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{clinicalCase.patientCode}</span>
                <span aria-hidden="true">·</span>
                <span>
                  EC: {clinicalCase.chronologicalAgeLabel} ({clinicalCase.chronologicalAgeMonths} m)
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  Temporalidad: {deliveryDaysAssigned} {deliveryDaysAssigned === 1 ? 'día' : 'días'} (Día {elapsedDays})
                </span>
              </div>
              {isSupervisorReview && (
                <div className="no-print text-xs font-medium text-[#0D9488] pt-1">
                  Supervisión Clínica USAER 50 (Psic. Ramón Meza · rmezag@bcedu.mx)
                  {reviewSourceLabel ? ` · ${reviewSourceLabel}` : ''}
                </div>
              )}
              {savedToDb && !isSupervisorReview && (
                <div className="no-print text-xs font-medium text-emerald-700 pt-1">
                  Dictamen guardado en base de datos bajo el nombre de {practitionerFullName}.
                </div>
              )}
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-right shrink-0">
              <div className="text-[11px] font-medium text-slate-500">
                Índice Global de Calibración
              </div>
              <div className="font-mono-tabular text-2xl font-bold text-[#0F172A]">
                {report.overallCalibrationPercent}%
              </div>
              <div className="text-[11px] text-slate-500">
                Frente a Clave Maestra del Supervisor
              </div>
            </div>
          </div>

          {/* High-Level KPI Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 space-y-1">
              <div className="text-xs text-slate-500">Edgar Doll · Edad Social</div>
              <div className="flex items-baseline justify-between">
                <span className="font-mono-tabular text-lg font-bold text-[#0D9488]">
                  {report.userES.toFixed(1)} m
                </span>
                <span className="font-mono-tabular text-xs text-slate-600">
                  Clave: {report.masterES.toFixed(1)} m
                </span>
              </div>
              <div className="text-[11px] text-slate-600 font-mono-tabular">
                CS Practicante: {report.userCS} · CS Clave: {report.masterCS}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 space-y-1">
              <div className="text-xs text-slate-500">Inventario IDEA · Puntaje Total</div>
              <div className="flex items-baseline justify-between">
                <span className="font-mono-tabular text-lg font-bold text-[#0D9488]">
                  {report.userIdeaTotal} / 96
                </span>
                <span className="font-mono-tabular text-xs text-slate-600">
                  Clave: {report.masterIdeaTotal} / 96
                </span>
              </div>
              <div className="text-[11px] text-slate-600 font-mono-tabular">
                Diferencia neta: {Math.abs(report.userIdeaTotal - report.masterIdeaTotal)} pts
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 space-y-1">
              <div className="text-xs text-slate-500">Precisión Reactivos (Doll + IDEA)</div>
              <div className="font-mono-tabular text-xs text-slate-700 space-y-0.5 pt-0.5">
                <div className="flex justify-between">
                  <span className="text-emerald-700 font-medium">Exactos:</span>
                  <span className="font-semibold">
                    {report.dollExactCount + report.ideaExactCount} / 36
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-700 font-medium">Desviación ±1:</span>
                  <span className="font-semibold">
                    {report.dollMinorCount + report.ideaMinorCount}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-red-700 font-medium">Críticos (&gt;1):</span>
                  <span className="font-semibold">
                    {report.dollCriticalCount + report.ideaCriticalCount}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 space-y-1.5">
              <div className="text-xs text-slate-500">Hipótesis Diagnóstica</div>
              <div>
                <StatusIndicator
                  status={report.diagnosisAudit.status}
                  customLabel={
                    report.diagnosisAudit.status === 'exact'
                      ? 'Concordante'
                      : report.diagnosisAudit.status === 'minor'
                      ? 'Parcial'
                      : 'Divergente'
                  }
                />
              </div>
              <div className="text-[11px] text-slate-600 truncate">
                Esperado: {clinicalCase.masterKey.primaryDiagnosis}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: EDGAR DOLL AUDIT */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                01. Auditoría Psicométrica: Escala de Madurez Social (Edgar Doll)
              </h2>
              <p className="text-xs text-slate-500">
                Comparativa reactivo por reactivo frente a la Clave Maestra ·{' '}
                <span className="font-mono-tabular">
                  {report.dollExactCount} exactos · {report.dollMinorCount} desviación leve ·{' '}
                  {report.dollCriticalCount} críticos
                </span>
              </p>
            </div>

            <div className="no-print flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setDollFilter('all')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  dollFilter === 'all'
                    ? 'bg-white text-[#0F172A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Todos (24)
              </button>
              <button
                type="button"
                onClick={() => setDollFilter('discrepancies')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  dollFilter === 'discrepancies'
                    ? 'bg-white text-[#0F172A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Solo discrepancias ({report.dollMinorCount + report.dollCriticalCount})
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                  <th className="py-2.5 pr-3">Reactivo</th>
                  <th className="py-2.5 px-3 text-center">Practicante</th>
                  <th className="py-2.5 px-3 text-center">Clave</th>
                  <th className="py-2.5 px-3">Estado</th>
                  <th className="py-2.5 pl-3">Evidencia del Expediente y Criterio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleDollAudits.map((row) => (
                  <tr
                    key={row.item.id}
                    className={
                      row.status === 'critical'
                        ? 'bg-red-50/40'
                        : row.status === 'minor'
                        ? 'bg-amber-50/35'
                        : ''
                    }
                  >
                    <td className="py-2.5 pr-3 align-top">
                      <div className="font-mono-tabular text-[11px] text-slate-500">
                        #{row.item.number} · {row.item.category}
                      </div>
                      <div className="font-medium text-[#0F172A]">{row.item.title}</div>
                    </td>
                    <td className="py-2.5 px-3 text-center align-top font-mono-tabular font-bold text-slate-800">
                      {row.userScore ?? '—'}
                    </td>
                    <td className="py-2.5 px-3 text-center align-top font-mono-tabular font-bold text-[#0F172A]">
                      {row.masterScore}
                    </td>
                    <td className="py-2.5 px-3 align-top">
                      <StatusIndicator
                        status={row.status}
                        customLabel={
                          row.status === 'exact'
                            ? 'Exacto'
                            : row.status === 'minor'
                            ? 'Desviación leve'
                            : 'Crítico'
                        }
                      />
                    </td>
                    <td className="py-2.5 pl-3 align-top text-slate-600 leading-relaxed">
                      {row.rationale}
                    </td>
                  </tr>
                ))}
                {visibleDollAudits.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-slate-500">
                      Sin discrepancias: todos los reactivos coinciden exactamente con la Clave Maestra.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 2: IDEA INVENTORY AUDIT */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 print-page-break">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              02. Auditoría Psicométrica: Inventario del Espectro Autista (IDEA)
            </h2>
            <p className="text-xs text-slate-500">
              Verde: coincidencia exacta · Ámbar: desviación ±1 pt · Rojo: desviación crítica (&gt;1 pt) con justificación clínica
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <IdeaRadarChart userScores={ideaScores} masterScores={masterIdeaScoresMap} compact />

              <div className="border border-slate-200 rounded-xl p-4 space-y-2.5">
                <h3 className="text-xs font-semibold text-[#0F172A]">
                  Comparativa por Escala (Máx. 24 c/u)
                </h3>
                {IDEA_AREAS.map((area) => {
                  const u = report.userIdeaAreas[area.id] ?? 0;
                  const m = report.masterIdeaAreas[area.id] ?? 0;
                  const diff = Math.abs(u - m);
                  return (
                    <div
                      key={area.id}
                      className="flex items-center justify-between text-xs py-1 border-b border-slate-100 last:border-0"
                    >
                      <span className="text-slate-700 font-medium">{area.shortTitle}</span>
                      <div className="flex items-center gap-3 font-mono-tabular">
                        <span className="text-[#0D9488] font-semibold">Tú: {u}</span>
                        <span className="text-slate-700 font-semibold">Clave: {m}</span>
                        <span
                          className={`text-[11px] font-semibold ${
                            diff === 0
                              ? 'text-emerald-700'
                              : diff <= 2
                              ? 'text-amber-700'
                              : 'text-red-700'
                          }`}
                        >
                          ({u - m >= 0 ? `+${u - m}` : u - m})
                        </span>
                      </div>
                    </div>
                  );
                })}
                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200 font-bold">
                  <span className="text-[#0F172A]">Total IDEA (0–96)</span>
                  <div className="flex items-center gap-3 font-mono-tabular">
                    <span className="text-[#0D9488]">Tú: {report.userIdeaTotal}</span>
                    <span className="text-[#0F172A]">Clave: {report.masterIdeaTotal}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                    <th className="py-2 pr-3">Dimensión IDEA</th>
                    <th className="py-2 px-2 text-center">Tú</th>
                    <th className="py-2 px-2 text-center">Clave</th>
                    <th className="py-2 px-2">Calibración</th>
                    <th className="py-2 pl-2">Criterio Clínico</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {report.ideaAudits.map((row) => (
                    <tr
                      key={row.dimension.id}
                      className={
                        row.status === 'critical'
                          ? 'bg-red-50/45'
                          : row.status === 'minor'
                          ? 'bg-amber-50/35'
                          : ''
                      }
                    >
                      <td className="py-2.5 pr-3 align-top font-medium text-[#0F172A] min-w-[160px]">
                        {row.dimension.title}
                      </td>
                      <td className="py-2.5 px-2 text-center align-top font-mono-tabular font-bold text-[#0D9488]">
                        {row.userScore !== null ? row.userScore : '—'}
                      </td>
                      <td className="py-2.5 px-2 text-center align-top font-mono-tabular font-bold text-[#0F172A]">
                        {row.masterScore}
                      </td>
                      <td className="py-2.5 px-2 align-top">
                        <StatusIndicator
                          status={row.status}
                          customLabel={
                            row.status === 'exact'
                              ? 'Exacto'
                              : row.status === 'minor'
                              ? '±1 pt'
                              : row.userScore === null
                              ? 'Sin captura'
                              : `Desv. ${row.diff} pts`
                          }
                        />
                      </td>
                      <td className="py-2.5 pl-2 align-top text-slate-600 leading-relaxed">
                        {row.rationale}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 3: INCLUSION, BAP & DIFFERENTIAL DIAGNOSIS AUDIT */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 print-break-inside-avoid">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              03. Auditoría de Diagnóstico Diferencial, BAP y Ajustes Razonables
            </h2>
            <p className="text-xs text-slate-500">
              Evaluación por rúbrica estructurada de conceptos clínicos, barreras escolares y apego a la Ley General de Educación
            </p>
          </div>

          {/* Differential Diagnosis Review */}
          <div className="border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Impresión Diagnóstica Diferencial
              </h3>
              <StatusIndicator
                status={report.diagnosisAudit.status}
                customLabel={
                  report.diagnosisAudit.status === 'exact'
                    ? 'Acertada y fundamentada'
                    : report.diagnosisAudit.status === 'minor'
                    ? 'Fundamentación parcial'
                    : 'Requiere recalibración'
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-50 rounded-lg p-3 space-y-1.5">
                <div className="font-semibold text-slate-700">Tu dictamen redactado:</div>
                <div className="font-semibold text-[#0D9488]">
                  Categoría: {inclusion.diagnosticCategory || 'No seleccionada'}
                </div>
                <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                  {inclusion.diagnosticJustification || 'Sin argumentación registrada.'}
                </p>
                <div className="text-[11px] text-slate-500 pt-1">
                  Conceptos clave detectados ({report.diagnosisAudit.keywordsMatched.length}/
                  {report.diagnosisAudit.keywordsTotal}):{' '}
                  {report.diagnosisAudit.keywordsMatched.length > 0
                    ? report.diagnosisAudit.keywordsMatched.join(', ')
                    : 'ninguno'}
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-3 space-y-1.5">
                <div className="font-semibold text-[#0F172A]">
                  Criterio Diagnóstico del Supervisor: {clinicalCase.masterKey.primaryDiagnosis}
                </div>
                <p className="text-slate-700 leading-relaxed">
                  {report.diagnosisAudit.feedback}
                </p>
              </div>
            </div>
          </div>

          {/* BAP Rubric Audit */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">
              Rúbrica de Barreras para el Aprendizaje y la Participación (BAP)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {report.bapAudits.map((bap) => (
                <div
                  key={bap.categoryLabel}
                  className="border border-slate-200 rounded-xl p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0F172A]">{bap.categoryLabel}</span>
                    <StatusIndicator status={bap.status} customLabel={`${bap.scorePercent}%`} />
                  </div>

                  {bap.matchedCriteria.length > 0 && (
                    <div className="text-xs text-emerald-800 space-y-1">
                      <div className="font-semibold">Identificadas:</div>
                      <ul className="list-disc pl-4 space-y-0.5">
                        {bap.matchedCriteria.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {bap.missedCriteria.length > 0 && (
                    <div className="text-xs text-slate-600 space-y-1">
                      <div className="font-semibold text-amber-800">Por fortalecer / omitidas:</div>
                      <ul className="space-y-1.5">
                        {bap.missedCriteria.map((m, i) => (
                          <li key={i} className="bg-slate-50 p-2 rounded-md border border-slate-100">
                            <span className="font-semibold text-slate-800 block">{m.label}:</span>
                            <span>{m.expectedConcept}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Reasonable Adjustments & LGE Audit */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">
              Rúbrica de Ajustes Razonables y Marco Normativo (LGE)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {report.adjustmentsAudits.map((adj) => (
                <div
                  key={adj.categoryLabel}
                  className="border border-slate-200 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0F172A]">{adj.categoryLabel}</span>
                    <StatusIndicator status={adj.status} customLabel={`${adj.scorePercent}%`} />
                  </div>

                  {adj.matchedCriteria.length > 0 && (
                    <div className="text-xs text-emerald-800">
                      <span className="font-semibold">Logrado: </span>
                      {adj.matchedCriteria.join('; ')}
                    </div>
                  )}

                  {adj.missedCriteria.length > 0 && (
                    <div className="text-xs text-slate-600 space-y-1">
                      {adj.missedCriteria.map((m, i) => (
                        <div key={i} className="bg-slate-50 p-2 rounded-md border border-slate-100">
                          <span className="font-semibold text-slate-800 block">{m.label}:</span>
                          <span>{m.expectedConcept}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Practicante's Full Inclusion Proposal (for printable PDF completeness) */}
          <div className="border-t border-slate-200 pt-5 space-y-3">
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">
              Registro Textual Completo del Practicante (Plan de Inclusión)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-3">
                <div className="font-semibold text-slate-800 mb-1">BAP Actitudinales</div>
                <p className="text-slate-600 whitespace-pre-line">
                  {inclusion.bapActitudinales || 'Sin registro.'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-3">
                <div className="font-semibold text-slate-800 mb-1">BAP Pedagógicas</div>
                <p className="text-slate-600 whitespace-pre-line">
                  {inclusion.bapPedagogicas || 'Sin registro.'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-3">
                <div className="font-semibold text-slate-800 mb-1">BAP Organizativas</div>
                <p className="text-slate-600 whitespace-pre-line">
                  {inclusion.bapOrganizativas || 'Sin registro.'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-3">
                <div className="font-semibold text-slate-800 mb-1">Ajustes en Metodología</div>
                <p className="text-slate-600 whitespace-pre-line">
                  {inclusion.ajusteMetodologia || 'Sin registro.'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-3">
                <div className="font-semibold text-slate-800 mb-1">Ajustes en Materiales</div>
                <p className="text-slate-600 whitespace-pre-line">
                  {inclusion.ajusteMateriales || 'Sin registro.'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-3">
                <div className="font-semibold text-slate-800 mb-1">Ajustes en Espacios</div>
                <p className="text-slate-600 whitespace-pre-line">
                  {inclusion.ajusteEspacios || 'Sin registro.'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-3">
                <div className="font-semibold text-slate-800 mb-1">Ajustes en Evaluación</div>
                <p className="text-slate-600 whitespace-pre-line">
                  {inclusion.ajusteEvaluacion || 'Sin registro.'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-3">
                <div className="font-semibold text-slate-800 mb-1">Marco Normativo (LGE)</div>
                <p className="text-slate-600 whitespace-pre-line">
                  {inclusion.marcoNormativo || 'Sin registro.'}
                </p>
              </div>
            </div>
          </div>

          {/* Supervisor Reference Synthesis */}
          <div className="border-t border-slate-200 pt-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Dictamen de Referencia del Supervisor Clínico (Clave Maestra)
              </h3>
              <button
                type="button"
                onClick={() => setShowSupervisorModel((prev) => !prev)}
                className="no-print text-xs font-medium text-[#0D9488] hover:underline"
              >
                {showSupervisorModel ? 'Ocultar referencia' : 'Mostrar referencia'}
              </button>
            </div>

            {showSupervisorModel && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-xs text-slate-700 leading-relaxed">
                <div>
                  <span className="font-semibold text-[#0F172A]">Síntesis Diagnóstica: </span>
                  {clinicalCase.masterKey.supervisorReferenceReport.diagnosticSynthesis}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-slate-200/70">
                  <div>
                    <span className="font-semibold text-[#0F172A] block mb-0.5">
                      BAP Actitudinales esperadas:
                    </span>
                    {clinicalCase.masterKey.supervisorReferenceReport.bapSummary.actitudinales}
                  </div>
                  <div>
                    <span className="font-semibold text-[#0F172A] block mb-0.5">
                      BAP Pedagógicas esperadas:
                    </span>
                    {clinicalCase.masterKey.supervisorReferenceReport.bapSummary.pedagogicas}
                  </div>
                  <div>
                    <span className="font-semibold text-[#0F172A] block mb-0.5">
                      BAP Organizativas esperadas:
                    </span>
                    {clinicalCase.masterKey.supervisorReferenceReport.bapSummary.organizativas}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-200/70">
                  <div>
                    <span className="font-semibold text-[#0F172A]">Metodología: </span>
                    {clinicalCase.masterKey.supervisorReferenceReport.adjustmentsSummary.metodologia}
                  </div>
                  <div>
                    <span className="font-semibold text-[#0F172A]">Materiales: </span>
                    {clinicalCase.masterKey.supervisorReferenceReport.adjustmentsSummary.materiales}
                  </div>
                  <div>
                    <span className="font-semibold text-[#0F172A]">Espacios: </span>
                    {clinicalCase.masterKey.supervisorReferenceReport.adjustmentsSummary.espacios}
                  </div>
                  <div>
                    <span className="font-semibold text-[#0F172A]">Evaluación: </span>
                    {clinicalCase.masterKey.supervisorReferenceReport.adjustmentsSummary.evaluacion}
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200/70">
                  <span className="font-semibold text-[#0F172A]">Sustento Normativo: </span>
                  {clinicalCase.masterKey.supervisorReferenceReport.adjustmentsSummary.normativeBasis}
                </div>
              </div>
            )}
          </div>

          {/* Print Signature Block */}
          <div className="hidden print-only pt-10 grid grid-cols-2 gap-12 text-xs text-slate-700">
            <div className="border-t border-slate-400 pt-2 text-center">
              Firma del Practicante: {practitionerFullName}
              <div className="text-[10px] text-slate-500 mt-0.5">
                {clinicalCase.practitionerLabel}
                {institutionalGroup ? ` · ${institutionalGroup}` : ''}
              </div>
            </div>
            <div className="border-t border-slate-400 pt-2 text-center">
              Vo. Bo. Encargado y Evaluador USAER 50
              <div className="text-[10px] text-slate-500 mt-0.5">
                Psic. Ramón Meza · USAER 50 (rmezag@bcedu.mx)
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
