import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: "Com que tipo de empresas você trabalha?",
    a: "Somos especializados em marketing para empresas de serviços nos EUA, como House Cleaning, Pintura, Plumbing, General Contractor, Home Improvements e Salão de Beleza."
  },
  {
    q: "Quanto tempo leva para entregar um Website Completo?",
    a: "Normalmente, entregamos em 2 a 3 semanas após recebermos as informações da empresa e os materiais de identidade visual."
  },
  {
    q: "O que está incluído no plano de Marketing mensal?",
    a: "Tudo depende do estágio atual da sua empresa. Trabalhamos com websites focados em conversão, SEO local, gestão e otimização de Google Business Profile, campanhas no Google Ads, Meta Ads e Google Local Services. Antes de implementar, fazemos uma análise estratégica para entender seu momento, identificar oportunidades e criar um plano personalizado alinhado aos seus objetivos."
  },
  {
    q: "Não sou muito bom com tecnologia, mesmo assim posso fazer isso?",
    a: "Sim. A maioria dos nossos clientes é focada na operação, não na tecnologia. Nós guiamos você passo a passo e cuidamos de toda a parte técnica."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white px-6 py-20 text-black">
      <div className="max-w-md mx-auto">
        <h2 className="text-3xl font-serif mb-10 text-center tracking-wide text-black">Perguntas Frequentes</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border-b border-gray-200 last:border-0"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center py-5 text-left focus:outline-none group"
              >
                <span className={`font-medium text-lg pr-4 transition-colors ${openIndex === index ? 'text-black font-semibold' : 'text-gray-800'}`}>
                  {faq.q}
                </span>
                <span className="text-gray-400 group-hover:text-black transition-colors">
                  {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </span>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-gray-600 font-light leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;