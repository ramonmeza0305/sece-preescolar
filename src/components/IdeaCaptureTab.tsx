import React, { useMemo, useState } from 'react';
import { IDEA_AREAS, IDEA_DIMENSIONS } from '../data/instruments';
import { computeIdeaMetrics } from '../utils/scoring';
import { IdeaRadarChart } from './IdeaRadarChart';

interface IdeaCaptureTabProps {
  scores: Record<string, number | undefined>;
  onChangeScore: (dimensionId: string, score: number) => void;
}

const SCORE_VALUES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export const IdeaCaptureTab: React.FC<IdeaCaptureTabProps> = ({ scores, onChangeScore }) => {
  const [selectedArea, setSelectedArea] = useState<string>('all');

  const metrics = useMemo(() => computeIdeaMetrics(scores), [scores]);

  const visibleAreas =
    selectedArea === 'all' ? IDEA_AREAS : IDEA_AREAS.filter((a) => a.id === selectedArea);

  return (
    <div className="space-y-5">
      {/* Live IDEA Summary Header */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">
              Inventario del Espectro Autista (IDEA de Ángel Rivière)
            </h3>
            <p className="text-xs text-slate-500">
              12 dimensiones (0–8 pts c/u · Máximo 96 pts). Puntuaciones pares son anclajes canónicos; impares son grados intermedios.
            </p>
          </div>
          <span className="text-xs font-mono-tabular text-slate-600">
            Dimensiones evaluadas: {metrics.answeredCount}/12
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {IDEA_AREAS.map((area) => (
            <div key={area.id} className="bg-white border border-slate-200 rounded-lg p-2.5">
              <div className="text-[11px] text-slate-500 truncate">{area.shortTitle}</div>
              <div className="font-mono-tabular text-base font-bold text-[#0F172A] mt-0.5">
                {metrics.areaTotals[area.id]}{' '}
                <span className="text-xs font-normal text-slate-400">/ 24</span>
              </div>
            </div>
          ))}
          <div className="bg-[#0F172A] text-white rounded-lg p-2.5 col-span-2 sm:col-span-1">
            <div className="text-[11px] text-slate-300">Puntaje Total IDEA</div>
            <div className="font-mono-tabular text-lg font-bold text-white mt-0.5">
              {metrics.totalScore}{' '}
              <span className="text-xs font-normal text-slate-300">/ 96</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1">
          <div className="text-xs font-semibold text-[#0D9488]">
            Lectura dimensional orientativa: {metrics.interpretationLabel}
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">{metrics.interpretationNote}</p>
        </div>
      </div>

      {/* Live Radar / Bar Profile */}
      <IdeaRadarChart userScores={scores} />

      {/* Area Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
        <button
          type="button"
          onClick={() => setSelectedArea('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
            selectedArea === 'all'
              ? 'bg-white text-[#0F172A] shadow-xs'
              : 'text-slate-600 hover:text-[#0F172A]'
          }`}
        >
          Todas las áreas (12)
        </button>
        {IDEA_AREAS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setSelectedArea(a.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              selectedArea === a.id
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {a.shortTitle}
          </button>
        ))}
      </div>

      {/* 12 Dimensions Selector Cards */}
      <div className="space-y-6">
        {visibleAreas.map((area) => {
          const dims = IDEA_DIMENSIONS.filter((d) => d.areaId === area.id);
          return (
            <div key={area.id} className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                <h4 className="font-display text-xs font-bold text-[#0F172A]">
                  {area.title}
                </h4>
                <span className="font-mono-tabular text-xs font-semibold text-[#0D9488]">
                  Subtotal: {metrics.areaTotals[area.id]} / 24
                </span>
              </div>

              <div className="space-y-3">
                {dims.map((dim) => {
                  const currentVal = scores[dim.id];
                  const activeDescriptor =
                    typeof currentVal === 'number'
                      ? dim.levels.find((l) => l.score === currentVal)
                      : null;

                  return (
                    <div
                      key={dim.id}
                      className="bg-white border border-slate-200 rounded-xl p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <h5 className="text-sm font-semibold text-[#0F172A]">
                            {dim.title}
                          </h5>
                          <p className="text-xs text-slate-500">{dim.clinicalFocus}</p>
                        </div>
                        <span className="font-mono-tabular text-xs font-semibold text-slate-700 shrink-0">
                          {typeof currentVal === 'number' ? `${currentVal} / 8 pts` : 'Sin asignar'}
                        </span>
                      </div>

                      {/* 0..8 Selector Grid */}
                      <div
                        className="grid grid-cols-9 gap-1 bg-slate-100 p-1 rounded-lg"
                        role="group"
                        aria-label={`Puntuación para ${dim.title}`}
                      >
                        {SCORE_VALUES.map((val) => {
                          const isSelected = currentVal === val;
                          const isEven = val % 2 === 0;
                          return (
                            <button
                              key={val}
                              type="button"
                              onClick={() => onChangeScore(dim.id, val)}
                              title={dim.levels.find((l) => l.score === val)?.label}
                              className={`h-9 rounded-md font-mono-tabular text-xs font-semibold transition-colors ${
                                isSelected
                                  ? val === 0
                                    ? 'bg-[#0D9488] text-white shadow-xs'
                                    : val <= 3
                                    ? 'bg-sky-700 text-white shadow-xs'
                                    : val <= 5
                                    ? 'bg-amber-600 text-white shadow-xs'
                                    : 'bg-[#0F172A] text-white shadow-xs'
                                  : isEven
                                  ? 'bg-white/75 text-slate-800 hover:bg-white'
                                  : 'text-slate-500 hover:bg-white/60 hover:text-slate-800'
                              }`}
                            >
                              {val}
                            </button>
                          );
                        })}
                      </div>

                      {/* Clinical Descriptor for Selected Level */}
                      {activeDescriptor ? (
                        <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#0F172A]">
                              Nivel {activeDescriptor.score}: {activeDescriptor.label}
                            </span>
                            <span className="text-[11px] text-slate-500 shrink-0">
                              {activeDescriptor.isCanonical ? 'Descriptor canónico' : 'Grado intermedio'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {activeDescriptor.description}
                          </p>
                        </div>
                      ) : (
                        <div className="text-xs text-slate-400 italic px-1">
                          Selecciona una puntuación de 0 a 8 para visualizar el descriptor clínico correspondiente.
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
