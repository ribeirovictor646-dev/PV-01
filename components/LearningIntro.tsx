
import React from 'react';

export const LearningIntro: React.FC = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-black text-dark mb-6">
          O que você vai aprender neste guia
        </h2>
        <div className="w-20 h-2 bg-emerald-500 mx-auto mb-10 rounded-full"></div>
        <p className="text-xl md:text-2xl text-slate-600 font-light leading-relaxed max-w-3xl mx-auto">
          Você vai aprender, passo a passo, como funciona o processo para comprar carros pagando muito menos que a FIPE, mesmo que você nunca tenha feito isso antes.
        </p>
      </div>
    </section>
  );
};
