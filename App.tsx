import React from 'react';
import Hero from './components/Hero';
import QuoteSection from './components/QuoteSection';
import About from './components/About';
import Method from './components/Method';
import Services from './components/Services';
import FAQ from './components/FAQ';
import Hours from './components/Hours';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppPopup from './components/WhatsAppPopup';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full flex justify-center bg-[#111]">
      {/* 
        Container Constraints: 
        Max width 520px (mobile-first layout preservation on desktop).
        Shadows to separate from desktop background.
      */}
      <main className="w-full max-w-[520px] bg-brand-black shadow-2xl overflow-hidden min-h-screen flex flex-col relative">
        <Hero />
        <QuoteSection />
        <About />
        <Method />
        <Services />
        <FAQ />
        <Hours />
        <FinalCTA />
        <Footer />
        <WhatsAppPopup />
      </main>
    </div>
  );
};

export default App;