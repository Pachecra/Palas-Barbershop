import React from 'react';
import { Reveal } from './ui/Reveal';
import { ServiceCategory } from '../types';

const services: ServiceCategory[] = [
  {
    title: "Hair",
    items: [
      { name: "Haarschnitt Klassisch", price: "25€", description: "Waschen, Schneiden, Styling" },
      { name: "Fade Cut", price: "28€", description: "Präziser Übergang, Konturen, Finish" },
      { name: "Maschinenschnitt", price: "18€", description: "Einheitliche Länge" },
      { name: "Kinderhaarschnitt", price: "20€", description: "Bis 12 Jahre" },
    ]
  },
  {
    title: "Beard",
    items: [
      { name: "Bartformung", price: "18€", description: "Konturenrasur, Trimmen, Öl" },
      { name: "Hot Towel Shave", price: "25€", description: "Nassrasur, warme Kompresse, Pflege" },
      { name: "Bart & Haare Kombo", price: "40€", description: "Das komplette Paket" },
    ]
  },
  {
    title: "Extras",
    items: [
      { name: "Augenbrauen zupfen", price: "8€", description: "Mit Faden oder Wachs" },
      { name: "Haarwäsche & Styling", price: "12€", description: "Ohne Schnitt" },
      { name: "Gesichtsmaske", price: "15€", description: "Black Mask, Reinigung" },
    ]
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-palas-black relative">
       <div className="max-w-7xl mx-auto px-6">
         <Reveal width="100%">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Preise & Services</h2>
              <div className="w-24 h-1 bg-white mx-auto shadow-neon"></div>
            </div>
         </Reveal>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {services.map((category, idx) => (
             <Reveal key={idx} delay={idx * 200}>
               <div className="bg-white/5 backdrop-blur-md border border-white/5 p-8 rounded-2xl hover:border-white/20 transition-all duration-300 h-full group">
                 <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4 flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-3 shadow-neon group-hover:scale-150 transition-transform"></span>
                    {category.title}
                 </h3>
                 <ul className="space-y-6">
                   {category.items.map((item, i) => (
                     <li key={i} className="flex justify-between items-start group/item">
                       <div>
                         <span className="block text-zinc-200 font-medium group-hover/item:text-white transition-colors">{item.name}</span>
                         {item.description && <span className="text-xs text-zinc-500">{item.description}</span>}
                       </div>
                       <span className="text-white font-bold text-lg drop-shadow-md">{item.price}</span>
                     </li>
                   ))}
                 </ul>
               </div>
             </Reveal>
           ))}
         </div>
         
         <div className="mt-16 text-center">
            <p className="text-zinc-500 text-sm">Alle Preise inkl. MwSt. • Termine nach Vereinbarung</p>
         </div>
       </div>
    </section>
  );
};
