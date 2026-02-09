
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-500 py-12 px-6 text-center border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <p className="text-sm font-medium mb-4">
          Guia Carro Barato na Prática &copy; {new Date().getFullYear()} - Todos os direitos reservados.
        </p>
        <p className="text-xs max-w-2xl mx-auto leading-relaxed opacity-50">
          Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. Depois que você sair do Facebook, a responsabilidade não é deles e sim do nosso site. Fazemos todos os esforços para indicar claramente e mostrar todas as provas do produto e usamos resultados reais.
        </p>
      </div>
    </footer>
  );
};
