
import React, { useState } from 'react';
import { generateCampaignStrategy } from '../services/geminiService';
import { StrategyRequest, StrategyResponse } from '../types';

const StrategyGenerator: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [request, setRequest] = useState<StrategyRequest>({
    candidateName: '',
    location: '',
    mainGoals: '',
    politicalCurrent: 'Centro'
  });
  const [result, setResult] = useState<StrategyResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await generateCampaignStrategy(request);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error al generar la estrategia.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black mb-4">IA Estratega Política</h1>
          <p className="text-slate-500 dark:text-slate-400">
            Utilice nuestra inteligencia artificial avanzada para generar borradores de estrategia basados en perfiles políticos específicos.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white dark:bg-surface-dark p-8 rounded-2xl border border-slate-200 dark:border-border-dark shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-slate-400">Nombre del Candidato</label>
                <input 
                  type="text" 
                  required
                  value={request.candidateName}
                  onChange={e => setRequest({...request, candidateName: e.target.value})}
                  className="w-full bg-slate-100 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Ej: Lic. Roberto García"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-slate-400">Ubicación / Distrito</label>
                <input 
                  type="text" 
                  required
                  value={request.location}
                  onChange={e => setRequest({...request, location: e.target.value})}
                  className="w-full bg-slate-100 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Ej: CDMX - Alcaldía Miguel Hidalgo"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-slate-400">Metas Principales</label>
                <textarea 
                  required
                  value={request.mainGoals}
                  onChange={e => setRequest({...request, mainGoals: e.target.value})}
                  className="w-full bg-slate-100 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-xl px-4 py-3 h-24 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Ej: Incrementar visibilidad en jóvenes, mejorar percepción de seguridad..."
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 uppercase tracking-wider text-slate-400">Corriente Política</label>
                <select 
                  value={request.politicalCurrent}
                  onChange={e => setRequest({...request, politicalCurrent: e.target.value})}
                  className="w-full bg-slate-100 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option>Centro</option>
                  <option>Izquierda</option>
                  <option>Derecha</option>
                  <option>Liberal</option>
                  <option>Conservador</option>
                  <option>Independiente</option>
                </select>
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                    Generando Estrategia...
                  </>
                ) : 'Generar Estrategia IA'}
              </button>
            </form>
          </div>

          {/* Results Area */}
          <div className="relative">
            {!result && !loading && (
              <div className="h-full border-2 border-dashed border-slate-200 dark:border-border-dark rounded-2xl flex flex-col items-center justify-center p-8 text-center opacity-50">
                <span className="material-symbols-outlined text-6xl mb-4">smart_toy</span>
                <p className="text-lg font-medium">Complete el formulario para recibir una propuesta estratégica inmediata.</p>
              </div>
            )}

            {loading && (
              <div className="h-full bg-slate-50 dark:bg-surface-dark/50 rounded-2xl flex flex-col items-center justify-center p-8 text-center animate-pulse">
                <span className="material-symbols-outlined text-6xl text-primary mb-4 animate-bounce">rocket_launch</span>
                <h3 className="text-xl font-bold mb-2">Analizando datos electorales...</h3>
                <p className="text-sm text-slate-500">Nuestros modelos están procesando el contexto político para usted.</p>
              </div>
            )}

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-6 rounded-2xl">
                <h3 className="font-bold mb-2">Error de Generación</h3>
                <p>{error}</p>
              </div>
            )}

            {result && !loading && (
              <div className="bg-white dark:bg-surface-dark p-8 rounded-2xl border border-slate-200 dark:border-border-dark shadow-2xl space-y-8 animate-fadeIn">
                <div>
                  <h3 className="text-2xl font-black mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">verified</span>
                    Brief Estratégico
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed italic border-l-4 border-primary pl-4">
                    "{result.brief}"
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest text-slate-400 mb-4">Pilares de Campaña</h4>
                  <ul className="grid gap-3">
                    {result.keyPillars.map((pillar, i) => (
                      <li key={i} className="bg-slate-50 dark:bg-background-dark p-3 rounded-lg flex items-center gap-3 text-sm font-medium">
                        <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px] font-bold">{i+1}</span>
                        {pillar}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest text-slate-400 mb-4">Acciones Recomendadas</h4>
                  <ul className="space-y-3">
                    {result.recommendedActions.map((action, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed">
                        <span className="material-symbols-outlined text-green-500 shrink-0">check_circle</span>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex gap-4">
                  <button className="flex-1 bg-slate-900 dark:bg-slate-700 text-white py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors">
                    Exportar PDF
                  </button>
                  <button onClick={() => setResult(null)} className="flex-1 border border-slate-200 dark:border-border-dark py-3 rounded-xl font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    Nueva Estrategia
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategyGenerator;
