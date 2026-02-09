
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-dark text-white pt-20 pb-24 md:pt-32 md:pb-40 px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight mb-8">
          Descubra como pessoas comuns estão comprando carros <span className="text-emerald-400">pagando muito menos que a FIPE</span>
        </h1>
        
        <p className="text-lg md:text-2xl font-light text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
          Aprenda, passo a passo, como funciona o método usado para comprar carros pagando muito menos que a FIPE e usar esses carros para vender ou alugar.
        </p>

        <a 
          href="#initial-cta"
          className="inline-block bg-emerald-500 hover:bg-emerald-400 text-dark font-extrabold py-5 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.3)] text-lg uppercase tracking-wide"
        >
          Quero aprender o método agora
        </a>
      </div>
    </section>
  );
};
