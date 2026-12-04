import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Database, Eye, Lock, Search, ShieldCheck, X } from 'lucide-react';
import { CLINICAL_CASES } from '../data/cases';
import { EvaluationDraftDoc, SubmissionDoc, SUPERVISOR_EMAIL } from '../firebase';

interface DatabaseHistoryModalProps {
  open: boolean;
  onClose: () => void;
  submissions: SubmissionDoc[];
  draftEvaluations?: EvaluationDraftDoc[];
  isSupervisor: boolean;
  currentPractitionerName: string;
  deliveryDays: number;
  deliveryNotes: string;
  onSaveSupervisorConfig?: (days: number, notes: string) => Promise<void>;
  onInspectSubmission: (submission: SubmissionDoc) => void;
  onInspectDraft?: (draft: EvaluationDraftDoc) => void;
}

export const DatabaseHistoryModal: React.FC<DatabaseHistoryModalProps> = ({
  open,
  onClose,
  submissions,
  draftEvaluations = [],
  isSupervisor,
  currentPractitionerName,
  deliveryDays,
  deliveryNotes,
  onSaveSupervisorConfig,
  onInspectSubmission,
  onInspectDraft,
}) => {
  const [filterText, setFilterText] = useState('');
  const [caseFilter, setCaseFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'submissions' | 'drafts'>('submissions');
  const [daysInput, setDaysInput] = useState<number>(deliveryDays);
  const [notesInput, setNotesInput] = useState<string>(deliveryNotes);
  const [savingConfig, setSavingConfig] = useState(false);
  const [configSavedNotice, setConfigSavedNotice] = useState(false);
  const [configError, setConfigError] = useState('');

  useEffect(() => {
    setDaysInput(deliveryDays);
    setNotesInput(deliveryNotes);
  }, [deliveryDays, deliveryNotes, open]);

  const handleSaveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSaveSupervisorConfig) return;
    const validDays = Math.max(1, Math.min(365, Math.round(Number(daysInput) || 7)));
    setSavingConfig(true);
    setConfigError('');
    setConfigSavedNotice(false);
    try {
      await onSaveSupervisorConfig(validDays, notesInput.trim());
      setDaysInput(validDays);
      setConfigSavedNotice(true);
    } catch (err) {
      setConfigError(
        err instanceof Error ? err.message : 'No se pudo guardar la temporalidad en días.'
      );
    } finally {
      setSavingConfig(false);
    }
  };

  const caseNameById = useMemo(() => {
    const map: Record<string, string> = {};
    CLINICAL_CASES.forEach((c) => {
      map[c.id] = c.patientName;
    });
    return map;
  }, []);

  const filteredSubmissions = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return submissions.filter((s) => {
      if (caseFilter !== 'all' && s.caseId !== caseFilter) return false;
      if (!q) return true;
      return (
        s.practitionerFullName.toLowerCase().includes(q) ||
        s.practitionerEmail.toLowerCase().includes(q) ||
        s.patientName.toLowerCase().includes(q) ||
        s.diagnosticCategory.toLowerCase().includes(q)
      );
    });
  }, [submissions, filterText, caseFilter]);

  const filteredDrafts = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return draftEvaluations.filter((d) => {
      if (caseFilter !== 'all' && d.caseId !== caseFilter) return false;
      if (!q) return true;
      const pName = (caseNameById[d.caseId] || d.caseId).toLowerCase();
      return (
        d.practitionerFullName.toLowerCase().includes(q) ||
        pName.includes(q) ||
        (d.inclusion?.diagnosticCategory || '').toLowerCase().includes(q)
      );
    });
  }, [draftEvaluations, filterText, caseFilter, caseNameById]);

  if (!open) return null;

  const effectiveTab = isSupervisor ? activeTab : 'submissions';

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="db-history-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-5xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-[#0D9488] shrink-0" />
            <div>
              <h2
                id="db-history-title"
                className="font-display text-base font-bold text-[#0F172A]"
              >
                {isSupervisor
                  ? 'Panel de Supervisión USAER 50 · Revisión Individual de Casos'
                  : 'Registro de Capturas y Dictámenes · USAER 50'}
              </h2>
              <p className="text-xs text-slate-500">
                {isSupervisor
                  ? `Acceso exclusivo autorizado: Psic. Ramón Meza (${SUPERVISOR_EMAIL})`
                  : `Mostrando tus dictámenes guardados como: ${currentPractitionerName}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-200/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Supervisor Lock Banner */}
        <div
          className={`px-5 py-2.5 border-b text-xs flex flex-wrap items-center justify-between gap-2 ${
            isSupervisor
              ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
              : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          <div className="flex items-center gap-2">
            {isSupervisor ? (
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
            ) : (
              <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            )}
            <span>
              {isSupervisor
                ? 'Candado de Supervisor activo: puedes inspeccionar cada caso en particular y definir la temporalidad de entrega en días.'
                : `Vista privada de practicante. Temporalidad vigente de entrega: ${deliveryDays} ${deliveryDays === 1 ? 'día' : 'días'}.`}
            </span>
          </div>
          {!isSupervisor && deliveryNotes.trim().length > 0 && (
            <span className="text-slate-500">{deliveryNotes}</span>
          )}
        </div>

        {/* Supervisor Delivery Schedule Config (Exclusive to rmezag@bcedu.mx) */}
        {isSupervisor && onSaveSupervisorConfig && (
          <form
            onSubmit={handleSaveSchedule}
            className="px-5 py-3.5 border-b border-slate-200 bg-slate-50/80 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                <CalendarDays className="w-4 h-4 text-[#0D9488] shrink-0" />
                <span>Temporalidad de entrega asignada a practicantes (en días)</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {[3, 5, 7, 14, 30].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setDaysInput(preset);
                      setConfigSavedNotice(false);
                    }}
                    className={`px-2 py-1 text-[11px] font-mono-tabular font-semibold rounded border transition-colors ${
                      daysInput === preset
                        ? 'bg-[#0F172A] text-white border-[#0F172A]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#0D9488]'
                    }`}
                  >
                    {preset} d
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <div className="flex items-center gap-2 shrink-0">
                <label htmlFor="supervisor-delivery-days" className="text-xs text-slate-600">
                  Días:
                </label>
                <input
                  id="supervisor-delivery-days"
                  type="number"
                  min={1}
                  max={365}
                  required
                  value={daysInput}
                  onChange={(e) => {
                    setDaysInput(Number(e.target.value));
                    setConfigSavedNotice(false);
                  }}
                  className="w-20 px-2.5 py-1.5 text-xs font-mono-tabular font-bold bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0D9488]"
                />
              </div>

              <input
                type="text"
                maxLength={300}
                value={notesInput}
                onChange={(e) => {
                  setNotesInput(e.target.value);
                  setConfigSavedNotice(false);
                }}
                placeholder="Nota breve de entrega (opcional), ej. Mandar PDF al finalizar..."
                aria-label="Indicaciones de entrega"
                className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0D9488]"
              />

              <button
                type="submit"
                disabled={savingConfig}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0D9488] hover:bg-teal-700 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                {savingConfig ? 'Guardando...' : 'Guardar temporalidad'}
              </button>
            </div>

            {configSavedNotice && (
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  Temporalidad actualizada a {deliveryDays} {deliveryDays === 1 ? 'día' : 'días'} para
                  todos los expedientes.
                </span>
              </div>
            )}
            {configError && (
              <div className="text-xs text-red-700">{configError}</div>
            )}
          </form>
        )}

        {/* Controls: Tabs + Case filter + Text search */}
        <div className="p-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {isSupervisor && (
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab('submissions')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    effectiveTab === 'submissions'
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Dictámenes Auditados ({submissions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('drafts')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    effectiveTab === 'drafts'
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  Borradores en Progreso ({draftEvaluations.length})
                </button>
              </div>
            )}

            <select
              aria-label="Filtrar por caso clínico"
              value={caseFilter}
              onChange={(e) => setCaseFilter(e.target.value)}
              className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:border-[#0D9488]"
            >
              <option value="all">Todos los casos</option>
              {CLINICAL_CASES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.patientName} ({c.practitionerLabel})
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Buscar practicante o diagnóstico..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0D9488]"
              />
            </div>
          </div>

          <span className="text-xs font-mono-tabular text-slate-500">
            {effectiveTab === 'submissions'
              ? `${filteredSubmissions.length} dictamen${filteredSubmissions.length === 1 ? '' : 'es'}`
              : `${filteredDrafts.length} borrador${filteredDrafts.length === 1 ? '' : 'es'}`}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto clinical-scroll p-4">
          {effectiveTab === 'submissions' ? (
            filteredSubmissions.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <p className="text-sm font-medium text-slate-700">
                  No hay dictámenes auditados que coincidan con el filtro.
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Cuando un practicante presione “Finalizar y Auditar Caso”, su captura completa quedará disponible aquí para revisión individual.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                      <th className="py-2.5 pr-3">Practicante (Nombre Completo)</th>
                      <th className="py-2.5 px-3">Caso</th>
                      <th className="py-2.5 px-3 text-right">Doll (ES / CS)</th>
                      <th className="py-2.5 px-3 text-right">IDEA</th>
                      <th className="py-2.5 px-3 text-right">Calibración</th>
                      <th className="py-2.5 px-3">Hipótesis</th>
                      <th className="py-2.5 px-3 text-right">Plazo</th>
                      <th className="py-2.5 px-3">Fecha</th>
                      <th className="py-2.5 pl-3 text-right">Detalle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredSubmissions.map((sub) => {
                      const dateLabel = sub.createdAt?.toDate
                        ? sub.createdAt.toDate().toLocaleString('es-MX', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : 'Reciente';
                      const assignedDays = sub.deliveryDaysAssigned ?? deliveryDays;

                      return (
                        <tr key={sub.id} className="hover:bg-slate-50/70">
                          <td className="py-2.5 pr-3 align-top">
                            <div className="font-semibold text-[#0F172A]">
                              {sub.practitionerFullName}
                            </div>
                            <div className="text-[11px] text-slate-500">{sub.practitionerEmail}</div>
                          </td>
                          <td className="py-2.5 px-3 align-top font-medium text-slate-800 whitespace-nowrap">
                            {sub.patientName}
                          </td>
                          <td className="py-2.5 px-3 align-top text-right font-mono-tabular whitespace-nowrap">
                            {sub.esMonths} m · CS {sub.cs}
                          </td>
                          <td className="py-2.5 px-3 align-top text-right font-mono-tabular whitespace-nowrap">
                            {sub.ideaTotal}/96
                          </td>
                          <td className="py-2.5 px-3 align-top text-right font-mono-tabular font-semibold text-[#0D9488]">
                            {sub.calibrationPercent}%
                          </td>
                          <td className="py-2.5 px-3 align-top text-slate-600 max-w-[170px] truncate">
                            {sub.diagnosticCategory || 'Sin seleccionar'}
                          </td>
                          <td className="py-2.5 px-3 align-top text-right font-mono-tabular text-slate-600 whitespace-nowrap">
                            {assignedDays} d
                          </td>
                          <td className="py-2.5 px-3 align-top text-slate-500 whitespace-nowrap font-mono-tabular">
                            {dateLabel}
                          </td>
                          <td className="py-2.5 pl-3 align-top text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => onInspectSubmission(sub)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-[#0F172A] hover:bg-[#0D9488] rounded-md transition-colors"
                            >
                              <Eye className="w-3 h-3" />
                              <span>Revisar caso</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )
          ) : filteredDrafts.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-medium text-slate-700">
                No hay borradores en progreso que coincidan con el filtro.
              </p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Aquí aparecen los expedientes que los practicantes están capturando en tiempo real antes de enviar su auditoría final.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-semibold">
                    <th className="py-2.5 pr-3">Practicante (Nombre Completo)</th>
                    <th className="py-2.5 px-3">Caso</th>
                    <th className="py-2.5 px-3 text-right">Avance Doll</th>
                    <th className="py-2.5 px-3 text-right">Avance IDEA</th>
                    <th className="py-2.5 px-3">Hipótesis preliminar</th>
                    <th className="py-2.5 px-3">Último guardado</th>
                    <th className="py-2.5 pl-3 text-right">Detalle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredDrafts.map((draft) => {
                    const dollCount = Object.values(draft.dollScores || {}).filter(Boolean).length;
                    const ideaCount = Object.values(draft.ideaScores || {}).filter(
                      (v) => typeof v === 'number'
                    ).length;
                    const dateLabel = draft.updatedAt?.toDate
                      ? draft.updatedAt.toDate().toLocaleString('es-MX', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : 'Reciente';

                    return (
                      <tr key={draft.id} className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3 align-top font-semibold text-[#0F172A]">
                          {draft.practitionerFullName}
                        </td>
                        <td className="py-2.5 px-3 align-top font-medium text-slate-800 whitespace-nowrap">
                          {caseNameById[draft.caseId] || draft.caseId}
                        </td>
                        <td className="py-2.5 px-3 align-top text-right font-mono-tabular whitespace-nowrap">
                          {dollCount}/24
                        </td>
                        <td className="py-2.5 px-3 align-top text-right font-mono-tabular whitespace-nowrap">
                          {ideaCount}/12
                        </td>
                        <td className="py-2.5 px-3 align-top text-slate-600 max-w-[180px] truncate">
                          {draft.inclusion?.diagnosticCategory || 'En captura'}
                        </td>
                        <td className="py-2.5 px-3 align-top text-slate-500 whitespace-nowrap font-mono-tabular">
                          {dateLabel}
                        </td>
                        <td className="py-2.5 pl-3 align-top text-right whitespace-nowrap">
                          {onInspectDraft && (
                            <button
                              type="button"
                              onClick={() => onInspectDraft(draft)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-white bg-[#0F172A] hover:bg-[#0D9488] rounded-md transition-colors"
                            >
                              <Eye className="w-3 h-3" />
                              <span>Revisar avance</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
