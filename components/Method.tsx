import React from 'react';
import { Palette, Monitor, FileText, TrendingUp, Users } from 'lucide-react';

const steps = [
  {
    icon: <Palette className="w-5 h-5" />,
    title: "FASE 1 — Identidade Visual da Empresa",
    desc: "Criamos uma identidade profissional que transmite credibilidade, autoridade e posicionamento estratégico no mercado americano."
  },
  {
    icon: <Monitor className="w-5 h-5" />,
    title: "FASE 2 — Criação de Website e Google Business Profile",
    desc: "Desenvolvemos website otimizado para conversão e estruturamos Google Profile com foco em SEO local."
  },
  {
    icon: <FileText className="w-5 h-5" />,
    title: "FASE 3 — Criação de Conteúdo Online",
    desc: "Produzimos conteúdo que gera autoridade, prova social e fortalece sua presença digital constantemente."
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    title: "FASE 4 — Tráfego pago + SEO Local",
    desc: "Implementamos anúncios pagos e estratégias orgânicas para gerar clientes imediatos e crescimento previsível."
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "FASE 5 — CRM Gestão de Leads",
    desc: "Organizamos e automatizamos seus contatos para aumentar conversão e evitar perda de oportunidades."
  }
];

const Method: React.FC = () => {
  return (
    <section className="bg-white px-6 py-20 text-brand-black">
      <div className="max-w-md mx-auto">
        <h2 className="text-3xl font-serif mb-4 text-center tracking-wide">Método Start</h2>
        <p className="text-center text-gray-600 mb-12 font-light">
          Sem presença digital, seu negócio perde clientes todos os dias.
        </p>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="border border-gray-100 bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 bg-black text-brand-beige rounded-full flex-shrink-0">
                  {step.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 leading-tight">{step.title}</h3>
                  <p className="text-sm text-gray-600 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Method;