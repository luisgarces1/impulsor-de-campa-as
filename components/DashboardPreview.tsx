
import React from 'react';

const DashboardPreview: React.FC = () => {
  return (
    <section className="py-24 bg-surface-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-3xl lg:text-4xl font-bold text-white">Centro de Operaciones Digital</h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              Nuestra plataforma unificada permite a los jefes de campaña tomar decisiones críticas basadas en evidencia, no en intuición.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white font-medium">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                Mapas de calor de intención de voto
              </li>
              <li className="flex items-center gap-3 text-white font-medium">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                Tracking diario de opinión pública
              </li>
              <li className="flex items-center gap-3 text-white font-medium">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                Alertas tempranas de crisis mediáticas
              </li>
            </ul>
            <div className="pt-4">
              <a className="inline-flex items-center gap-2 text-primary font-bold hover:underline" href="#">
                Explora el Dashboard Interactivo
                <span className="material-symbols-outlined">arrow_outward</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl border border-border-dark bg-[#0a0f18] p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-6 px-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Live Campaign Data | v.2.4</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background-dark/50 rounded-lg p-4 border border-border-dark">
                  <p className="text-[10px] text-slate-500 uppercase font-bold mb-4">Alcance Social</p>
                  <div className="h-32 flex items-end gap-2">
                    <div className="flex-1 bg-primary/20 h-1/2 rounded-t-sm"></div>
                    <div className="flex-1 bg-primary/40 h-2/3 rounded-t-sm"></div>
                    <div className="flex-1 bg-primary/60 h-3/4 rounded-t-sm"></div>
                    <div className="flex-1 bg-primary h-full rounded-t-sm"></div>
                    <div className="flex-1 bg-primary/80 h-4/5 rounded-t-sm"></div>
                  </div>
                </div>
                <div className="bg-background-dark/50 rounded-lg p-4 border border-border-dark flex flex-col justify-center">
                  <div className="text-center">
                    <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Índice de Sentimiento</p>
                    <p className="text-4xl font-black text-green-500">84%</p>
                    <p className="text-[10px] text-slate-400 font-medium">Momentum Positivo</p>
                  </div>
                </div>
                <div className="col-span-2 bg-background-dark/50 rounded-lg p-4 border border-border-dark">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Penetración Territorial</p>
                    <span className="text-[10px] text-primary flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
                      Live Updates
                    </span>
                  </div>
                  <div className="h-40 bg-slate-800/30 rounded flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                      <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0,50 Q150,150 300,50 T600,50" fill="none" stroke="white" stroke-width="1"></path>
                        <path d="M50,0 Q150,150 50,300" fill="none" stroke="white" stroke-width="1"></path>
                      </svg>
                    </div>
                    <span className="material-symbols-outlined text-primary text-4xl animate-bounce">location_on</span>
                    <div className="absolute bottom-2 left-2 text-[8px] font-mono text-slate-500">LAT: 19.4326 | LONG: -99.1332</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
