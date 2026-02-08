
import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-primary p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-2xl">leaderboard</span>
          </div>
          <h2 className="text-xl font-black tracking-tight uppercase">
            Impulsores<span className="text-primary">Electorales</span>
          </h2>
        </Link>
        <div className="hidden md:flex items-center gap-10">
          <Link to="/" className="text-sm font-semibold hover:text-primary transition-colors">Inicio</Link>
          <a href="#strategy" className="text-sm font-semibold hover:text-primary transition-colors">Estrategia</a>
          <Link to="/strategy-generator" className="text-sm font-semibold hover:text-primary transition-colors text-primary animate-pulse">IA Estratega</Link>
          <a href="#about" className="text-sm font-semibold hover:text-primary transition-colors">Nosotros</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden sm:block px-6 py-2 text-sm font-bold hover:text-primary transition-colors">Log In</button>
          <button className="bg-primary text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
            Consultoría Gratis
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
