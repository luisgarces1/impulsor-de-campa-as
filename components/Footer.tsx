
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 dark:bg-background-dark border-t border-slate-200 dark:border-border-dark pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-1.5 rounded-lg text-white">
                <span className="material-symbols-outlined text-xl">leaderboard</span>
              </div>
              <h2 className="text-lg font-black tracking-tight uppercase">Impulsores<span className="text-primary">Electorales</span></h2>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm text-sm leading-relaxed">
              Líderes en consultoría política y tecnología electoral. Nuestra misión es empoderar a los candidatos con las mejores herramientas de análisis de datos del mercado.
            </p>
            <div className="flex gap-4">
              {['public', 'alternate_email', 'share'].map((icon) => (
                <a key={icon} className="w-10 h-10 rounded-full border border-slate-300 dark:border-border-dark flex items-center justify-center hover:bg-primary hover:text-white transition-all text-slate-600 dark:text-slate-400 hover:border-primary" href="#">
                  <span className="material-symbols-outlined text-sm">{icon}</span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Plataforma</h5>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/strategy-generator" className="hover:text-primary transition-colors">IA Estratega</Link></li>
              <li><a className="hover:text-primary transition-colors" href="#">Análisis de Datos</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Segmentación</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">App para Voluntarios</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Compañía</h5>
            <ul className="space-y-4 text-sm font-medium">
              <li><a className="hover:text-primary transition-colors" href="#">Sobre Nosotros</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Casos de Estudio</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Blog Político</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Carreras</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-400">Soporte</h5>
            <ul className="space-y-4 text-sm font-medium">
              <li><a className="hover:text-primary transition-colors" href="#">Contacto</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Documentación</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Seguridad</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Legal</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-200 dark:border-border-dark flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
          <p>© 2024 Impulsores Electorales. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a className="hover:text-primary" href="#">Términos de Servicio</a>
            <a className="hover:text-primary" href="#">Política de Privacidad</a>
            <a className="hover:text-primary" href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
