import React, { useEffect, useRef, useState } from 'react';
import { Globe, Search, MapPin, Share2, MousePointer, Target } from 'lucide-react';

const services = [
  {
    icon: <Globe />,
    title: "Desenvolvimento de Websites",
    desc: "Sites otimizados para SEO, projetados para atrair tráfego local e converter visitantes em clientes reais."
  },
  {
    icon: <Search />,
    title: "Otimização para mecanismos de busca",
    desc: "SEO técnico e de conteúdo para aumentar posicionamento orgânico, visibilidade e geração consistente de leads."
  },
  {
    icon: <MapPin />,
    title: "Serviços de SEO local",
    desc: "Otimização do Google Business Profile e sinais locais para melhorar presença no Maps, ligações e leads qualificados."
  },
  {
    icon: <Share2 />,
    title: "Marketing de mídia social",
    desc: "Estratégia e gestão para construir autoridade, manter consistência e transformar atenção em oportunidades reais."
  },
  {
    icon: <MousePointer />,
    title: "Gerenciamento de anúncios do Google",
    desc: "Campanhas focadas em intenção de compra para gerar ligações, formulários e agendamentos com controle e mensuração."
  },
  {
    icon: <Target />,
    title: "Meta Anúncios",
    desc: "Anúncios no Facebook e Instagram voltados para leads qualificados, conversões e crescimento escalável."
  }
];

const Services: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Trigger animation only once
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the section is visible
        rootMargin: "0px 0px -50px 0px" // Slight offset
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="bg-brand-black px-6 py-20 text-brand-beige overflow-hidden"
    >
      <div className="max-w-md mx-auto">
        <h2 className="text-3xl font-serif mb-4 text-center tracking-wide text-brand-beige">Serviços CPC Web Marketing</h2>
        <p className="text-center text-white/70 mb-12 font-light">
          Criamos estratégias para ajudar você a ser encontrado, ganhar a confiança e ser escolhido online.
        </p>

        <div className="grid gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`
                group border border-brand-beige/20 bg-white/5 p-6 rounded-2xl 
                hover:bg-brand-beige/10 transition-all duration-700 ease-out
                transform
                ${isVisible 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 -translate-x-16'
                }
              `}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="mb-4 text-brand-beige opacity-80 group-hover:opacity-100 transition-opacity">
                {React.cloneElement(service.icon as React.ReactElement<any>, { size: 28 })}
              </div>
              <h3 className="text-xl font-medium mb-2 text-white">{service.title}</h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;