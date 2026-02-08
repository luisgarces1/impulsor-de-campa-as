
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { value: '5M+', label: 'Votos Influenciados' },
    { value: '120+', label: 'Campañas Ganadas' },
    { value: '1.2B', label: 'Data Points' },
    { value: '98%', label: 'Tasa de Retención' },
  ];

  return (
    <section className="py-12 border-y border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className={`text-center ${idx !== 0 ? 'border-l border-slate-200 dark:border-border-dark' : ''}`}>
              <p className="text-4xl font-black text-primary mb-1">{stat.value}</p>
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
