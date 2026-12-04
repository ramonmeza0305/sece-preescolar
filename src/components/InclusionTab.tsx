import React from 'react';
import { InclusionFormData } from '../types/clinical';

interface InclusionTabProps {
  formData: InclusionFormData;
  onChangeField: (field: keyof InclusionFormData, value: string) => void;
}

const DIAGNOSTIC_OPTIONS = [
  '',
  'TEA Nivel 1',
  'TEA Nivel 2',
  'TEA Nivel 3',
  'Retraso Global del Desarrollo',
  'Trastorno del Desarrollo del Lenguaje (TDL)',
  'Discapacidad Intelectual Leve / Moderada',
  'Otro trastorno del neurodesarrollo / Rezago contextual',
];

export const InclusionTab: React.FC<InclusionTabProps> = ({ formData, onChangeField }) => {
  const fieldsList: (keyof InclusionFormData)[] = [
    'diagnosticCategory',
    'diagnosticJustification',
    'bapActitudinales',
    'bapPedagogicas',
    'bapOrganizativas',
    'ajusteMetodologia',
    'ajusteMateriales',
    'ajusteEspacios',
    'ajusteEvaluacion',
    'marcoNormativo',
  ];
  const completedCount = fieldsList.filter((k) => {
    const val = formData[k].trim();
    return k === 'diagnosticCategory' ? val.length > 0 : val.length >= 3;
  }).length;

  return (
    <div className="space-y-6">
      {/* Intro & Live Completion */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1 max-w-xl">
          <h3 className="font-display text-sm font-semibold text-[#0F172A]">
            Integración Psicopedagógica, BAP y Ajustes Razonables
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Llena los 10 apartados (diagnóstico, 3 tipos de BAP, 4 ajustes y marco LGE) para desbloquear la auditoría final.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-right shrink-0">
          <div className="text-[10px] text-slate-500">Apartados completos</div>
          <div className="font-mono-tabular text-sm font-bold text-[#0D9488]">
            {completedCount} / 10
          </div>
        </div>
      </div>

      {/* Section 1: Differential Diagnosis */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="border-b border-slate-100 pb-2">
          <h4 className="font-display text-sm font-semibold text-[#0F172A]">
            01. Impresión Diagnóstica Diferencial (Trastornos del Neurodesarrollo)
          </h4>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="diag-category"
            className="block text-xs font-semibold text-slate-800"
          >
            Hipótesis diagnóstica principal
          </label>
          <select
            id="diag-category"
            value={formData.diagnosticCategory}
            onChange={(e) => onChangeField('diagnosticCategory', e.target.value)}
            className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] focus:outline-none focus:border-[#0D9488]"
          >
            <option value="">Selecciona una categoría diagnóstica...</option>
            {DIAGNOSTIC_OPTIONS.filter(Boolean).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="diag-justification"
            className="block text-xs font-semibold text-slate-800"
          >
            Argumentación clínica y diagnóstico diferencial (correlación Doll vs. IDEA)
          </label>
          <textarea
            id="diag-justification"
            rows={4}
            value={formData.diagnosticJustification}
            onChange={(e) => onChangeField('diagnosticJustification', e.target.value)}
            placeholder="Sustenta por qué los indicadores observados confirman la hipótesis principal y descartan otros cuadros (ej. diferenciando pragmatismo vs. retraso global, o TDL/inhibición reactiva vs. TEA)."
            className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D9488] leading-relaxed"
          />
        </div>
      </div>

      {/* Section 2: BAP */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="border-b border-slate-100 pb-2">
          <h4 className="font-display text-sm font-semibold text-[#0F172A]">
            02. Identificación de Barreras para el Aprendizaje y la Participación (BAP)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Analiza los obstáculos presentes en el entorno escolar y familiar, evitando atribuir la barrera al déficit del alumno.
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="bap-act" className="block text-xs font-semibold text-slate-800">
            BAP Actitudinales (creencias, expectativas, prejuicios, sobreprotección o rechazo)
          </label>
          <textarea
            id="bap-act"
            rows={3}
            value={formData.bapActitudinales}
            onChange={(e) => onChangeField('bapActitudinales', e.target.value)}
            placeholder="Describe actitudes docentes, de pares o familiares detectadas en el expediente que restringen la participación..."
            className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D9488] leading-relaxed"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="bap-ped" className="block text-xs font-semibold text-slate-800">
            BAP Pedagógicas (metodología de enseñanza, ausencia de DUA, apoyos visuales o evaluación rígida)
          </label>
          <textarea
            id="bap-ped"
            rows={3}
            value={formData.bapPedagogicas}
            onChange={(e) => onChangeField('bapPedagogicas', e.target.value)}
            placeholder="Señala prácticas áulicas no diversificadas, tipo de consignas, falta de SAAC o ausencia de mediación docente..."
            className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D9488] leading-relaxed"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="bap-org" className="block text-xs font-semibold text-slate-800">
            BAP Organizativas (rutinas, tiempos, infraestructura, normativa interna o coordinación interinstitucional)
          </label>
          <textarea
            id="bap-org"
            rows={3}
            value={formData.bapOrganizativas}
            onChange={(e) => onChangeField('bapOrganizativas', e.target.value)}
            placeholder="Identifica factores de organización escolar, condiciones sensoriales/espaciales, protocolos de higiene o vinculación con USAER 50..."
            className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D9488] leading-relaxed"
          />
        </div>
      </div>

      {/* Section 3: Reasonable Adjustments & Legal Framework */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="border-b border-slate-100 pb-2">
          <h4 className="font-display text-sm font-semibold text-[#0F172A]">
            03. Propuesta de Ajustes Razonables y Marco Normativo
          </h4>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="aj-met" className="block text-xs font-semibold text-slate-800">
              Ajustes en Metodología
            </label>
            <textarea
              id="aj-met"
              rows={2}
              value={formData.ajusteMetodologia}
              onChange={(e) => onChangeField('ajusteMetodologia', e.target.value)}
              placeholder="Estrategias didácticas, anticipación, andamiaje, modelamiento, trabajo en binas..."
              className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="aj-mat" className="block text-xs font-semibold text-slate-800">
              Ajustes en Materiales
            </label>
            <textarea
              id="aj-mat"
              rows={2}
              value={formData.ajusteMateriales}
              onChange={(e) => onChangeField('ajusteMateriales', e.target.value)}
              placeholder="Pictogramas, tableros de comunicación, adaptadores motores, reguladores sensoriales..."
              className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="aj-esp" className="block text-xs font-semibold text-slate-800">
              Ajustes en Espacios
            </label>
            <textarea
              id="aj-esp"
              rows={2}
              value={formData.ajusteEspacios}
              onChange={(e) => onChangeField('ajusteEspacios', e.target.value)}
              placeholder="Ubicación preferencial, rincón de calma, mobiliario ergonómico, adecuación acústica/visual o área de higiene..."
              className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="aj-eva" className="block text-xs font-semibold text-slate-800">
              Ajustes en Evaluación
            </label>
            <textarea
              id="aj-eva"
              rows={2}
              value={formData.ajusteEvaluacion}
              onChange={(e) => onChangeField('ajusteEvaluacion', e.target.value)}
              placeholder="Evaluación formativa multimodal, portafolios, listas de cotejo funcionales, alternativas a exposición oral..."
              className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D9488]"
            />
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            <label htmlFor="marco-normativo" className="block text-xs font-semibold text-slate-800">
              Justificación bajo la Ley General de Educación (Enfoque de Educación Inclusiva) y Derechos de la Niñez
            </label>
            <textarea
              id="marco-normativo"
              rows={3}
              value={formData.marcoNormativo}
              onChange={(e) => onChangeField('marcoNormativo', e.target.value)}
              placeholder="Fundamenta la obligatoriedad de los ajustes razonables y eliminación de BAP conforme a la Ley General de Educación (Arts. 61–68), ENEI y derechos de niñas, niños y adolescentes..."
              className="w-full text-sm bg-white border border-slate-300 rounded-lg px-3 py-2 text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0D9488]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
