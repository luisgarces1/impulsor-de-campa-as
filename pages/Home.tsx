
import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import DashboardPreview from '../components/DashboardPreview';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="pt-20">
      <Hero />
      <Stats />
      <Services />
      <DashboardPreview />
      
      {/* CTA Section */}
      <section className="py-24 lg:py-40 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center relative z-10">
          <h2 className="text-4xl lg:text-6xl font-black mb-8 tracking-tighter">¿Listo para Ganar tu Próxima Elección?</h2>
          <p className="text-xl text-slate-500 dark:text-slate-400 mb-12 max-w-2xl mx-auto">
            Únase a los líderes que ya están utilizando nuestra tecnología para cambiar el futuro. La estrategia ganadora comienza aquí.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/strategy-generator" className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-xl text-xl font-bold shadow-2xl shadow-primary/40 hover:scale-105 transition-transform">
              Agenda una Consulta Estratégica
            </Link>
            <button className="w-full sm:w-auto border border-slate-300 dark:border-border-dark px-10 py-5 rounded-xl text-xl font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Descargar Reporte 2024
            </button>
          </div>
        </div>
        {/* Background Decorative Element */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.03] dark:opacity-[0.07] pointer-events-none">
          <span className="text-[300px] font-black uppercase tracking-tighter select-none">IMPULSORES</span>
        </div>
      </section>
    </div>
  );
};

export default Home;
