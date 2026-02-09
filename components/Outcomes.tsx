
import React from 'react';

export const Outcomes: React.FC = () => {
  const outcomes = [
    {
      text: "Entender como funciona a compra de carros de pessoas endividadas, e como negociar a dívida do veículo de forma correta."
    },
    {
      text: "Avaliar se um carro realmente vale a pena, evitando erros que fazem muita gente perder dinheiro."
    },
    {
      text: "Regularizar o veículo após a compra, entendendo os cuidados básicos antes de vender ou alugar."
    },
    {
      text: "Usar carros baratos para gerar dinheiro, seja revendendo ou alugando, de forma simples e prática."
    }
  ];

  return (
    <section className="bg-gray-50 py-20 px-6 border-y border-gray-100">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-dark mb-12 text-center md:text-left">
          Ao concluir o guia, você vai saber:
        </h2>
        
        <div className="grid grid-cols-1 gap-6">
          {outcomes.map((outcome, idx) => (
            <div key={idx} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4">
              <span className="text-2xl flex-shrink-0">✅</span>
              <p className="text-lg md:text-xl text-slate-700 font-medium leading-relaxed">
                {outcome.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
