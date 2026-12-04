import React, { useMemo, useState } from 'react';
import { DOLL_BASAL_MONTHS, DOLL_ITEMS } from '../data/instruments';
import { DollScoreValue } from '../types/clinical';
import { computeDollMetrics } from '../utils/scoring';

interface DollCaptureTabProps {
  chronologicalAgeMonths: number;
  scores: Record<string, DollScoreValue | undefined>;
  onChangeScore: (itemId: string, value: DollScoreValue) => void;
}

const SCORE_OPTIONS: { value: DollScoreValue; label: string; title: string }[] = [
  { value: '+', label: '+', title: 'Lo hace habitualmente (1.0 crédito)' },
  { value: '+/-', label: '+/-', title: 'En transición / emergente (0.5 crédito)' },
  { value: '-', label: '-', title: 'No lo hace (0.0 crédito)' },
  { value: 'NO', label: 'NO', title: 'Sin oportunidad contextual' },
];

export const DollCaptureTab: React.FC<DollCaptureTabProps> = ({
  chronologicalAgeMonths,
  scores,
  onChangeScore,
}) => {
  const [bandFilter, setBandFilter] = useState<string>('all');

  const metrics = useMemo(
    () => computeDollMetrics(scores, chronologicalAgeMonths),
    [scores, chronologicalAgeMonths]
  );

  const bands = useMemo(() => {
    const map = new Map<string, { id: string; label: string; items: typeof DOLL_ITEMS }>();
    DOLL_ITEMS.forEach((item) => {
      if (!map.has(item.bandId)) {
        map.set(item.bandId, { id: item.bandId, label: item.bandLabel, items: [] });
      }
      map.get(item.bandId)!.items.push(item);
    });
    return Array.from(map.values());
  }, []);

  const visibleBands = bandFilter === 'all' ? bands : bands.filter((b) => b.id === bandFilter);

  return (
    <div className="space-y-5">
      {/* Live Psychometric Readout */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">
              Escala de Madurez Social de Vineland (Edgar Doll)
            </h3>
            <p className="text-xs text-slate-500">
              Cálculo en tiempo real · Base evolutiva {DOLL_BASAL_MONTHS} m + créditos acumulados · Fórmula:{' '}
              <span className="font-mono-tabular">CS = (ES / EC) × 100</span>
            </p>
          </div>
          <span className="text-xs font-mono-tabular text-slate-600">
            Reactivos capturados: {metrics.answeredCount}/{metrics.totalItems}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <div className="text-[11px] text-slate-500">Edad Cronológica (EC)</div>
            <div className="font-mono-tabular text-lg font-bold text-[#0F172A] mt-0.5">
              {chronologicalAgeMonths} m
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <div className="text-[11px] text-slate-500">Edad Social (ES)</div>
            <div className="font-mono-tabular text-lg font-bold text-[#0D9488] mt-0.5">
              {metrics.esMonths.toFixed(1)} m
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <div className="text-[11px] text-slate-500">Cociente Social (CS)</div>
            <div className="font-mono-tabular text-lg font-bold text-[#0F172A] mt-0.5">
              {metrics.cs}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3 col-span-2 sm:col-span-1">
            <div className="text-[11px] text-slate-500">Rango Adaptativo</div>
            <div className="text-xs font-semibold text-slate-800 mt-1 leading-snug">
              {metrics.classification}
            </div>
          </div>
        </div>

        {/* Category mini-bars to detect disharmony */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-200/70">
          {metrics.categoryBreakdown.map((cat) => (
            <div key={cat.code} className="text-[11px]">
              <div className="flex items-center justify-between text-slate-600">
                <span className="truncate font-medium">{cat.code}: {cat.label.replace('Autoayuda ', 'A. ')}</span>
                <span className="font-mono-tabular shrink-0 ml-1">{cat.percent}%</span>
              </div>
              <div className="h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                <div
                  className="h-full bg-[#0D9488] rounded-full transition-all duration-200"
                  style={{ width: `${cat.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scoring Legend & Band Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          <span>
            <strong className="font-mono-tabular text-slate-900">+</strong> Habitual
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>
            <strong className="font-mono-tabular text-slate-900">+/-</strong> En transición
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>
            <strong className="font-mono-tabular text-slate-900">-</strong> No lo hace
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>
            <strong className="font-mono-tabular text-slate-900">NO</strong> Sin oportunidad
          </span>
        </div>

        <select
          value={bandFilter}
          onChange={(e) => setBandFilter(e.target.value)}
          aria-label="Filtrar nivel de edad en Edgar Doll"
          className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:border-[#0D9488]"
        >
          <option value="all">Todos los niveles (1 a 6 años)</option>
          {bands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>
      </div>

      {/* Items List */}
      <div className="space-y-6">
        {visibleBands.map((band) => (
          <div key={band.id} className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
              <h4 className="font-display text-xs font-bold text-[#0F172A]">
                {band.label}
              </h4>
              <span className="text-[11px] text-slate-500 font-mono-tabular">
                {band.items[0].monthWeight} meses / ítem
              </span>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl bg-white overflow-hidden">
              {band.items.map((item) => {
                const selected = scores[item.id];
                return (
                  <div
                    key={item.id}
                    className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 text-[11px] text-slate-500">
                        <span className="font-mono-tabular font-semibold text-slate-700">
                          Ítem {item.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0D9488] font-medium">
                          {item.category} ({item.categoryLabel})
                        </span>
                      </div>
                      <div className="text-sm font-medium text-[#0F172A] leading-snug">
                        {item.title}
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div
                      className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg shrink-0 self-start sm:self-center"
                      role="group"
                      aria-label={`Calificación ítem ${item.number}`}
                    >
                      {SCORE_OPTIONS.map((opt) => {
                        const isActive = selected === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            title={opt.title}
                            onClick={() => onChangeScore(item.id, opt.value)}
                            className={`min-w-[40px] h-9 px-2 text-xs font-mono-tabular font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                              isActive
                                ? opt.value === '+'
                                  ? 'bg-[#0D9488] text-white shadow-xs'
                                  : opt.value === '+/-'
                                  ? 'bg-amber-600 text-white shadow-xs'
                                  : opt.value === '-'
                                  ? 'bg-[#0F172A] text-white shadow-xs'
                                  : 'bg-slate-600 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
