
import React from 'react';

const Services: React.FC = () => {
  const features = [
    {
      icon: 'insights',
      title: 'Análisis Demográfico',
      description: 'Inmersión profunda en el comportamiento electoral con modelado avanzado por IA.'
    },
    {
      icon: 'ads_click',
      title: 'Estrategia Digital',
      description: 'Presencia digital de alto impacto en todas las plataformas sociales con micro-segmentación.'
    },
    {
      icon: 'map',
      title: 'Movilización Territorial',
      description: 'Coordinación eficiente en tierra y gestión de voluntarios mediante geolocalización.'
    },
    {
      icon: 'monitoring',
      title: 'Monitoreo Real-time',
      description: 'Tablero en vivo rastreando el sentimiento de la campaña y alcance mediático.'
    }
  ];

  return (
    <section className="py-24 lg:py-32" id="strategy">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-primary text-sm font-black uppercase tracking-[0.2em] mb-4">Nuestros Servicios</h2>
            <h3 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Arquitectura Tecnológica para el <br /> <span className="text-slate-500">Dominio Electoral</span>
            </h3>
          </div>
          <p className="max-w-md text-slate-500 dark:text-slate-400 text-lg leading-relaxed pb-2">
            Proporcionamos el respaldo tecnológico necesario para la movilización política exitosa y el dominio estratégico.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="group bg-background-light dark:bg-surface-dark p-8 rounded-2xl border border-slate-200 dark:border-border-dark hover:border-primary/50 transition-all shadow-sm hover:shadow-xl flex flex-col justify-between h-full">
              <div>
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                </div>
                <h4 className="text-xl font-bold mb-4">{feature.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
              <div className="mt-8 flex items-center text-primary text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Saber Más <span className="material-symbols-outlined text-sm ml-1">arrow_forward</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
