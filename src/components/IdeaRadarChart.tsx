import React, { useState } from 'react';
import { IDEA_AREAS, IDEA_DIMENSIONS } from '../data/instruments';

interface IdeaRadarChartProps {
  userScores: Record<string, number | undefined>;
  masterScores?: Record<string, number>;
  compact?: boolean;
}

export const IdeaRadarChart: React.FC<IdeaRadarChartProps> = ({
  userScores,
  masterScores,
  compact = false,
}) => {
  const [viewMode, setViewMode] = useState<'radar' | 'bars'>('radar');

  const size = compact ? 290 : 340;
  const center = size / 2;
  const maxRadius = compact ? 92 : 112;
  const levels = [2, 4, 6, 8];

  const getPoint = (index: number, value: number, totalAxes: number) => {
    const angle = (Math.PI * 2 * index) / totalAxes - Math.PI / 2;
    const r = (Math.max(0, Math.min(8, value)) / 8) * maxRadius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const buildPolygonPoints = (values: number[]) => {
    return values
      .map((val, idx) => {
        const pt = getPoint(idx, val, values.length);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');
  };

  const userDimValues = IDEA_DIMENSIONS.map((d) => userScores[d.id] ?? 0);
  const masterDimValues = masterScores
    ? IDEA_DIMENSIONS.map((d) => masterScores[d.id] ?? 0)
    : null;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Perfil Gráfico del Espectro (IDEA)
          </h4>
          <p className="text-xs text-slate-500">
            12 dimensiones · Escala 0 (conservado) a 8 (afectación severa)
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setViewMode('radar')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'radar'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Gráfico Radar
          </button>
          <button
            type="button"
            onClick={() => setViewMode('bars')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'bars'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Barras por Área
          </button>
        </div>
      </div>

      {viewMode === 'radar' ? (
        <div className="flex flex-col items-center">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="max-w-full h-auto overflow-visible"
            role="img"
            aria-label="Gráfico radar de las 12 dimensiones del Inventario IDEA"
          >
            {/* Concentric grid rings */}
            {levels.map((lvl) => {
              const pts = IDEA_DIMENSIONS.map((_, i) => {
                const p = getPoint(i, lvl, IDEA_DIMENSIONS.length);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              }).join(' ');
              return (
                <polygon
                  key={lvl}
                  points={pts}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth={lvl === 8 ? 1.25 : 1}
                  strokeDasharray={lvl === 4 ? '3 3' : undefined}
                />
              );
            })}

            {/* Axes lines & dimension numbers */}
            {IDEA_DIMENSIONS.map((dim, idx) => {
              const outer = getPoint(idx, 8, IDEA_DIMENSIONS.length);
              const labelPt = getPoint(idx, 9.6, IDEA_DIMENSIONS.length);
              return (
                <g key={dim.id}>
                  <line
                    x1={center}
                    y1={center}
                    x2={outer.x}
                    y2={outer.y}
                    stroke="#E2E8F0"
                    strokeWidth={1}
                  />
                  <text
                    x={labelPt.x}
                    y={labelPt.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-slate-600 text-[10px] font-mono-tabular font-medium"
                  >
                    D{dim.number}
                  </text>
                </g>
              );
            })}

            {/* Scale numeric markers on top axis */}
            {levels.map((lvl) => {
              const pt = getPoint(0, lvl, IDEA_DIMENSIONS.length);
              return (
                <text
                  key={`num-${lvl}`}
                  x={pt.x + 6}
                  y={pt.y}
                  className="fill-slate-400 text-[9px] font-mono-tabular"
                  dominantBaseline="central"
                >
                  {lvl}
                </text>
              );
            })}

            {/* Master Key Polygon (if auditing) */}
            {masterDimValues && (
              <polygon
                points={buildPolygonPoints(masterDimValues)}
                fill="rgba(15, 23, 42, 0.08)"
                stroke="#0F172A"
                strokeWidth={2}
                strokeDasharray="5 3"
              />
            )}

            {/* User Polygon */}
            <polygon
              points={buildPolygonPoints(userDimValues)}
              fill="rgba(13, 148, 136, 0.18)"
              stroke="#0D9488"
              strokeWidth={2.25}
            />

            {/* Data Points */}
            {userDimValues.map((val, idx) => {
              const pt = getPoint(idx, val, IDEA_DIMENSIONS.length);
              return (
                <circle
                  key={`pt-${idx}`}
                  cx={pt.x}
                  cy={pt.y}
                  r={3.5}
                  fill="#0D9488"
                  stroke="#FFFFFF"
                  strokeWidth={1.5}
                />
              );
            })}
          </svg>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-5 mt-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="inline-block w-3 h-3 rounded-xs bg-[#0D9488]/25 border-2 border-[#0D9488]" />
              <span>Captura del Practicante</span>
            </div>
            {masterDimValues && (
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded-xs bg-slate-900/10 border-2 border-dashed border-slate-900" />
                <span>Clave Maestra (Supervisor)</span>
              </div>
            )}
          </div>

          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            <div>D1–D3: Relación Social</div>
            <div>D4–D6: Comunicación</div>
            <div>D7–D9: Anticipación/Flex.</div>
            <div>D10–D12: Simbolización</div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 py-1">
          {IDEA_AREAS.map((area) => {
            const dims = IDEA_DIMENSIONS.filter((d) => d.areaId === area.id);
            const userSum = dims.reduce((acc, d) => acc + (userScores[d.id] ?? 0), 0);
            const masterSum = masterScores
              ? dims.reduce((acc, d) => acc + (masterScores[d.id] ?? 0), 0)
              : null;
            const userPct = Math.round((userSum / area.maxScore) * 100);
            const masterPct =
              masterSum !== null ? Math.round((masterSum / area.maxScore) * 100) : null;

            return (
              <div key={area.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-800">{area.title}</span>
                  <div className="flex items-center gap-2 font-mono-tabular">
                    <span className="font-semibold text-[#0D9488]">
                      {userSum} / {area.maxScore}
                    </span>
                    {masterSum !== null && (
                      <>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-700 font-medium">
                          Clave: {masterSum}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <div className="relative h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0D9488] rounded-full transition-all duration-200"
                    style={{ width: `${userPct}%` }}
                  />
                  {masterPct !== null && (
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-slate-900"
                      style={{ left: `${Math.min(99, masterPct)}%` }}
                      title={`Clave Maestra: ${masterSum} pts`}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
