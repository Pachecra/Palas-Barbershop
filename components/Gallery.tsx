import React from 'react';
import { Reveal } from './ui/Reveal';
import { Instagram } from 'lucide-react';

const images = [
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?q=80&w=2068&auto=format&fit=crop",
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-palas-anthracite border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="flex justify-between items-end mb-12">
            <div>
               <h2 className="text-4xl font-bold text-white mb-2">Galerie</h2>
               <p className="text-zinc-400">Folge uns auf Instagram @palas.barber.shop</p>
            </div>
            <a 
              href="https://instagram.com/palas.barber.shop" 
              target="_blank" 
              rel="noreferrer"
              className="hidden md:flex items-center space-x-2 text-white hover:text-zinc-300 transition-colors"
            >
              <Instagram size={20} />
              <span>Profil ansehen</span>
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((src, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="relative group overflow-hidden rounded-lg aspect-square cursor-pointer bg-zinc-900">
                <img 
                  src={src} 
                  alt={`Gallery item ${idx}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <Instagram className="text-white drop-shadow-neon" size={32} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};