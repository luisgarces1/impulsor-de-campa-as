
import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px]"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              Elecciones 2024-2025
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tighter">
              Transformando Datos en <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 text-shadow-sm">Victoria Política</span>
            </h1>
            <p className="text-lg lg:text-xl text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
              Potenciamos su campaña con inteligencia electoral, estrategias basadas en datos en tiempo real y herramientas de crecimiento profesional para líderes modernos.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/strategy-generator" className="bg-primary text-white px-8 py-4 rounded-xl text-lg font-bold shadow-xl shadow-primary/30 hover:bg-blue-700 transition-colors">
                Iniciar Campaña
              </Link>
              <button className="bg-slate-200 dark:bg-surface-dark border border-slate-300 dark:border-border-dark px-8 py-4 rounded-xl text-lg font-bold flex items-center gap-2 hover:bg-slate-300 dark:hover:bg-slate-800 transition-all">
                <span className="material-symbols-outlined">play_circle</span>
                Ver Demo
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-500 rounded-2xl blur opacity-30"></div>
            <div className="relative bg-surface-dark rounded-2xl border border-border-dark overflow-hidden shadow-2xl">
              <img 
                alt="Auditorio político" 
                className="w-full h-auto object-cover min-h-[400px]" 
                src="https://images.unsplash.com/photo-1540910419316-ce7224081977?auto=format&fit=crop&q=80&w=1200"
              />
              <div className="absolute bottom-4 right-4 bg-background-dark/90 backdrop-blur border border-border-dark p-4 rounded-xl shadow-lg flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                  <span className="material-symbols-outlined">trending_up</span>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Alcance Estimado</p>
                  <p className="text-xl font-bold text-white">+5,240,000</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
