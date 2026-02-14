import React from 'react';

const About: React.FC = () => {
  return (
    <section className="bg-black px-8 py-20 text-white">
      <div className="max-w-md mx-auto">
        <h2 className="text-3xl font-serif mb-8 text-center tracking-wide text-brand-beige">Sobre Mim</h2>
        
        <div className="space-y-6 text-base leading-relaxed font-light text-justify text-gray-300">
          <p>
            Sou <strong className="font-semibold text-white">Ana Wroblewski</strong>, formada em Administração e especialista em Marketing, com mais de 8 anos ajudando empresas de serviços nos Estados Unidos a se posicionarem e crescerem com estratégia.
          </p>
          <p>
            Sou fundadora da <strong className="font-semibold text-white">CPC Web Marketing</strong>, em Connecticut, onde trabalho ao lado de empreendedores locais que desejam fortalecer sua presença digital e construir um crescimento sólido no mercado americano.
          </p>
        </div>
        
        <div className="mt-12 w-full h-[1px] bg-white opacity-20"></div>
      </div>
    </section>
  );
};

export default About;