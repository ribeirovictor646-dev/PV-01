
import React from 'react';

export const Benefits: React.FC = () => {
  const benefits = [
    {
      title: "Comprar carro pagando muito menos",
      desc: "Ao entender como funciona esse processo, você passa a enxergar oportunidades que a maioria das pessoas não vê e evita pagar preços inflados em carros."
    },
    {
      title: "Método simples, sem complicação",
      desc: "Nada de termos difíceis ou processos confusos. O método é explicado passo a passo, para qualquer pessoa conseguir aplicar."
    },
    {
      title: "Possibilidade real de fazer dinheiro",
      desc: "Com carros comprados mais baratos, fica muito mais fácil vender, alugar ou usar o veículo para gerar renda extra."
    }
  ];

  return (
    <section className="bg-emerald-50/50 py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-black text-dark mb-16 text-center leading-tight">
          3 grandes benefícios de aprender esse método
        </h2>
        
        <div className="space-y-12">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex flex-col md:flex-row gap-6 md:gap-10 items-start group">
              <div className="text-4xl md:text-5xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110">👍</div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-dark mb-4">
                  {benefit.title}
                </h3>
                <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-light">
                  {benefit.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
