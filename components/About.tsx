import React from 'react';
import { Reveal } from './ui/Reveal';
import { HexagonBg } from './HexagonBg';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-palas-dark relative overflow-hidden">
      {/* Decorative Light Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div className="order-2 md:order-1">
          <Reveal>
            <h3 className="text-zinc-500 uppercase tracking-widest text-sm mb-2">Unser Handwerk</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Mehr als nur ein <span className="text-zinc-400">Haarschnitt</span>.</h2>
          </Reveal>
          
          <Reveal delay={200}>
            <div className="space-y-6 text-zinc-300 font-light leading-relaxed">
              <p>
                Willkommen bei Coiffeur Palas in Rauenberg. Wir verbinden klassische Barbier-Kunst mit modernem Lifestyle. Unser Salon ist nicht nur ein Ort für Pflege, sondern ein Rückzugsort für den modernen Mann.
              </p>
              <p>
                Das Interieur spiegelt unsere Philosophie wider: Klar, maskulin und hochwertig. Dunkle Töne treffen auf hexagonale Lichtakzente, die Präzision symbolisieren. Jeder Schnitt wird mit höchster Sorgfalt ausgeführt – ob klassischer Fade, präzises Bartstyling oder eine komplette Typveränderung.
              </p>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10 flex items-center space-x-8">
               <div className="text-center">
                 <span className="block text-3xl font-bold text-white">5+</span>
                 <span className="text-xs text-zinc-500 uppercase tracking-widest">Jahre Erfahrung</span>
               </div>
               <div className="w-px h-12 bg-zinc-800"></div>
               <div className="text-center">
                 <span className="block text-3xl font-bold text-white">100%</span>
                 <span className="text-xs text-zinc-500 uppercase tracking-widest">Zufriedenheit</span>
               </div>
            </div>
          </Reveal>
        </div>

        {/* Image Grid */}
        <div className="order-1 md:order-2 relative">
           <Reveal delay={300}>
              <div className="relative z-10 grid grid-cols-2 gap-4">
                 <img 
                   src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop" 
                   alt="Tools" 
                   className="rounded-lg object-cover h-64 w-full opacity-80 hover:opacity-100 transition-opacity duration-500 border border-white/10"
                 />
                 <img 
                   src="https://image.freepik.com/free-photo/professional-barber-working-his-barbershop_118628-129.jpg" 
                   alt="Barber working" 
                   className="rounded-lg object-cover h-64 w-full mt-12 opacity-80 hover:opacity-100 transition-opacity duration-500 border border-white/10"
                 />
              </div>
              <HexagonBg className="absolute -top-10 -right-10 w-64 h-64 opacity-30 z-0 text-white" />
           </Reveal>
        </div>
      </div>
    </section>
  );
};