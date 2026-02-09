
import React from 'react';

interface PricingSectionProps {
  id: string;
  bgColor: string;
  textColor?: string;
  title: string;
  subtitle: string;
  items: string[];
  price: string;
  buttonText: string;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  id,
  bgColor,
  textColor = 'text-slate-900',
  title,
  subtitle,
  items,
  price,
  buttonText
}) => {
  const isDark = bgColor.includes('slate-900') || bgColor.includes('dark');

  return (
    <section id={id} className={`${bgColor} ${textColor} py-16 md:py-24 px-6`}>
      <div className="max-w-3xl mx-auto">
        <div className={`rounded-3xl p-8 md:p-12 ${isDark ? 'bg-white/5 border border-white/10' : 'bg-white shadow-xl'}`}>
          <div className="text-center mb-10">
            <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black mb-4 uppercase tracking-tighter leading-none ${isDark ? 'text-white' : 'text-dark'}`}>
              {title}
            </h2>
            <div className="w-24 h-1.5 bg-emerald-500 mx-auto mb-6 rounded-full"></div>
            <p className={`text-xl md:text-2xl font-bold uppercase tracking-wide ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
              {subtitle}
            </p>
          </div>

          <div className="space-y-4 mb-10 max-w-md mx-auto">
            {items.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="text-emerald-500 text-xl flex-shrink-0 mt-1">✅</span>
                <span className={`text-lg md:text-xl font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{item}</span>
              </div>
            ))}
          </div>

          <div className="text-center pt-6 border-t border-slate-100/10">
            <p className={`text-sm uppercase font-bold tracking-widest mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              POR APENAS
            </p>
            <p className={`text-6xl md:text-8xl font-black mb-10 ${isDark ? 'text-white' : 'text-dark'} tabular-nums`}>
              {price}
            </p>

            <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-dark font-black py-6 px-4 md:px-8 rounded-2xl text-xl md:text-2xl transition-all duration-300 transform hover:scale-[1.02] shadow-[0_10px_30px_rgba(16,185,129,0.3)] uppercase leading-tight">
              {buttonText}
            </button>
            
            <p className={`mt-6 text-xs font-semibold opacity-60 uppercase tracking-widest`}>
              Compra segura • Acesso imediato • Pagamento Único
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
