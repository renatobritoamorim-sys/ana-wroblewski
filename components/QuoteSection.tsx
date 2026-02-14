import React from 'react';
import { MessageCircle } from 'lucide-react';

const QuoteSection: React.FC = () => {
  return (
    <section className="bg-white px-8 py-12 text-center flex flex-col items-center">
      {/* Divider */}
      <div className="w-12 h-[1px] bg-black/10 mb-8 shadow-sm"></div>

      {/* Quote */}
      <blockquote className="text-gray-800 italic font-light text-lg mb-8 leading-relaxed max-w-xs mx-auto drop-shadow-sm">
        "Sua marca é o que as pessoas dizem sobre você quando você não está na sala."
        <span className="block text-xs mt-3 not-italic text-gray-500 uppercase tracking-wider">— Jeff Bezos</span>
      </blockquote>

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/18609608861"
        target="_blank"
        rel="noopener noreferrer"
        className="group w-full max-w-xs bg-[#25D366] text-white py-4 px-6 rounded-full font-semibold text-lg shadow-lg hover:bg-black hover:text-[#25D366] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3"
      >
        <MessageCircle size={24} />
        <span>Fale Comigo no WhatsApp</span>
      </a>
    </section>
  );
};

export default QuoteSection;