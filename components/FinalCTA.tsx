import React from 'react';
import { MessageCircle, Globe, Star, Instagram } from 'lucide-react';

const FinalCTA: React.FC = () => {
  return (
    <section className="bg-white px-6 py-20 text-black pb-0">
      <div className="max-w-md mx-auto flex flex-col items-center">
        
        {/* Buttons */}
        <div className="w-full space-y-4 mb-16">
          <a 
            href="https://wa.me/18609608861"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full bg-[#25D366] text-white py-4 px-6 rounded-2xl font-semibold text-lg shadow-xl hover:bg-black hover:text-[#25D366] transition-all duration-300 flex items-center justify-center gap-3 transform hover:-translate-y-1"
          >
            <MessageCircle size={22} />
            <span>Fale Comigo</span>
          </a>

          <a 
            href="https://cpcwebmarketing.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full border border-black text-black py-4 px-6 rounded-2xl font-medium text-lg hover:bg-black hover:text-white transition-all duration-300 flex items-center justify-center gap-3"
          >
            <Globe size={22} />
            <span>Visite Nosso Site</span>
          </a>

          <a 
            href="https://g.page/r/CT4i_Vr2qaZwEAE/review"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full bg-gray-100 border border-gray-200 text-gray-800 py-4 px-6 rounded-2xl font-medium text-lg hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-3"
          >
            <Star size={22} />
            <span>Reviews Google</span>
          </a>

          <a 
            href="https://www.instagram.com/cpc_webmarketing?igsh=ZzBybmZscHpqMWZ6&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-black py-4 px-6 rounded-2xl font-bold text-lg shadow-xl hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-3 transform hover:-translate-y-1"
          >
            <Instagram size={22} className="text-black" />
            <span>Instagram CPC Web MKT</span>
          </a>
        </div>

        {/* Map */}
        <div className="w-full h-64 rounded-2xl overflow-hidden shadow-2xl border border-gray-200 mb-[-2rem] relative z-10">
           {/* Embed for Middletown, Connecticut, 06457 */}
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47661.35246757159!2d-72.69766904128537!3d41.56272580766323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e64a66a1f8c115%3A0xc66513d7d4c20f18!2sMiddletown%2C%20CT%2006457!5e0!3m2!1sen!2sus!4v1709400000000!5m2!1sen!2sus" 
             width="100%" 
             height="100%" 
             style={{border: 0}} 
             allowFullScreen={true} 
             loading="lazy" 
             referrerPolicy="no-referrer-when-downgrade"
             title="Middletown, CT Map"
           ></iframe>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;