
import React from 'react';

export const TargetAudience: React.FC = () => {
  const personas = [
    {
      title: "Pessoas comuns que querem comprar carro barato",
      desc: "Que querem pagar menos que a FIPE e não entendem nada de mercado automotivo."
    },
    {
      title: "Quem quer fazer dinheiro com carro",
      desc: "Seja revendendo ou alugando, mesmo começando do zero."
    },
    {
      title: "Quem está cansado de pagar caro em carro",
      desc: "E quer aprender um jeito mais inteligente de comprar."
    },
    {
      title: "Quem busca uma renda extra",
      desc: "E quer usar carros como uma forma simples de gerar dinheiro."
    },
    {
      title: "Quem quer aprender algo prático",
      desc: "Sem termos difíceis, sem enrolação e sem precisar ser expert."
    }
  ];

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-dark mb-16 text-center">
          Este guia é perfeito para:
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {personas.map((item, idx) => (
            <div key={idx} className="flex flex-col h-full bg-slate-50 p-8 rounded-3xl transition-all duration-300 hover:shadow-lg border border-slate-100">
              <div className="text-3xl mb-6 bg-white w-12 h-12 flex items-center justify-center rounded-xl shadow-sm">👤</div>
              <h3 className="text-xl font-bold text-dark mb-4 leading-tight">
                {item.title}
              </h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
