import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[85vh] w-full bg-brand-black overflow-hidden flex flex-col justify-end">
      {/* 
        Image Layer
        Preserving object-position: center 25% as requested.
        This keeps the face in the upper/middle portion.
      */}
      <img 
        src="https://cpcwebmarketing.com/wp-content/uploads/2026/02/Agencia-de-Markting-CPC-Web-Marketing_Connecticut.png" 
        alt="Ana Wroblewski - CPC Web Marketing" 
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ objectPosition: 'center 25%' }}
      />
      
      {/* Overlay Beige #CFC6B8 at 10% opacity */}
      <div className="absolute inset-0 bg-[#CFC6B8] opacity-10 z-10 pointer-events-none"></div>

      {/* Gradients */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Subtle Top Gradient */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/30 to-transparent"></div>
        {/* Strong Bottom Gradient for Text Readability at the bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
      </div>

      {/* BOTTOM CONTENT: Name and Title */}
      {/* Padding adjusted back to pb-12 for straight transition */}
      <div className="relative z-20 px-8 pb-12 text-center flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-serif text-brand-beige mb-3 tracking-wide drop-shadow-lg">
          Ana Wroblewski
        </h1>
        <p className="text-white/95 text-sm uppercase tracking-widest font-medium drop-shadow-md">
          Especialista em Marketing para Negócios Locais nos EUA
        </p>
      </div>
    </section>
  );
};

export default Hero;