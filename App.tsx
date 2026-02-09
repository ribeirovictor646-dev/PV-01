
import React from 'react';
import { Hero } from './components/Hero';
import { PricingSection } from './components/PricingSection';
import { LearningIntro } from './components/LearningIntro';
import { Outcomes } from './components/Outcomes';
import { TargetAudience } from './components/TargetAudience';
import { Benefits } from './components/Benefits';
import { Footer } from './components/Footer';

/**
 * App Component - High Conversion Sales Page
 * Layout focused on cold traffic, minimalist design, and Montserrat typography.
 */
const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* DOBRA 1: Hero Section */}
      <Hero />

      {/* DOBRA 2: Initial Pricing / CTA */}
      <PricingSection
        id="initial-cta"
        bgColor="bg-gray-50"
        title="ACESSO IMEDIATO"
        subtitle="O que está incluído:"
        items={[
          "Acesso vitalício ao Guia Carro Barato na Prática",
          "Bônus: Checklist de Compra Segura"
        ]}
        price="R$ 17"
        buttonText="CLIQUE AQUI PARA LIBERAR SEU ACESSO"
      />

      {/* DOBRA 3: Context & Value */}
      <LearningIntro />

      {/* DOBRA 4: Learning Outcomes */}
      <Outcomes />

      {/* DOBRA 5: Target Audience */}
      <TargetAudience />

      {/* DOBRA 6: Benefits */}
      <Benefits />

      {/* DOBRA 7: Final Pricing / CTA */}
      <PricingSection
        id="final-cta"
        bgColor="bg-slate-900"
        textColor="text-white"
        title="Garanta agora o acesso ao Guia Carro Barato na Prática"
        subtitle="ACESSO IMEDIATO"
        items={[
          "Acesso vitalício ao Guia Carro Barato na Prática",
          "Bônus: Checklist de Compra Segura"
        ]}
        price="R$ 17"
        buttonText="CLIQUE AQUI PARA LIBERAR SEU ACESSO"
      />

      <Footer />
    </div>
  );
}

export default App;
