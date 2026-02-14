import React from 'react';
import { Clock } from 'lucide-react';

const Hours: React.FC = () => {
  return (
    <section className="bg-black px-6 py-20 text-white">
      <div className="max-w-md mx-auto flex flex-col items-center">
        <div className="bg-brand-beige p-3 rounded-full mb-6 text-black shadow-lg shadow-brand-beige/20">
          <Clock size={32} />
        </div>
        <h2 className="text-3xl font-serif mb-8 text-center tracking-wide text-brand-beige">Horário</h2>
        
        <div className="space-y-4 text-center w-full">
          <div className="p-4 rounded-xl border border-white/10 bg-white/5 w-full min-w-[280px]">
            <p className="text-sm text-gray-400 uppercase tracking-widest mb-1">Segunda a Sexta</p>
            <p className="text-xl font-medium text-white">8:00am às 6:00pm</p>
          </div>
          
          <div className="p-4 rounded-xl border border-white/10 bg-white/5 w-full min-w-[280px]">
            <p className="text-sm text-gray-400 uppercase tracking-widest mb-1">Sábado</p>
            <p className="text-xl font-medium text-white">8:00am às 1:00pm</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hours;