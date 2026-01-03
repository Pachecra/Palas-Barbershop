import React from 'react';
import { ArrowDown } from 'lucide-react';
import { HexagonBg } from './HexagonBg';
import { Reveal } from './ui/Reveal';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
          alt="Barbershop Atmosphere" 
          className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-[2s] ease-in-out scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-palas-black via-palas-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0a0a0a_100%)]"></div>
      </div>

      {/* Decorative Hexagons */}
      <HexagonBg className="top-1/4 left-10 w-32 h-32 animate-pulse" />
      <HexagonBg className="bottom-1/3 right-10 w-48 h-48 opacity-10" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <Reveal delay={200}>
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 uppercase tracking-tighter leading-tight drop-shadow-neon">
            Palas<br/><span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">Barbershop</span>
          </h1>
        </Reveal>

        <Reveal delay={400}>
          <p className="text-zinc-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Erlebe traditionelles Handwerk in moderner Atmosphäre. 
            Präzision, Stil und ein Moment für dich.
          </p>
        </Reveal>

        <Reveal delay={600}>
          <a 
            href="https://calendly.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-white/30 bg-white/5 backdrop-blur-sm text-white px-10 py-4 uppercase tracking-widest text-sm hover:bg-white hover:text-black hover:shadow-neon-hover transition-all duration-300"
          >
            Termin buchen
          </a>
        </Reveal>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <ArrowDown className="text-white/50" size={32} />
      </div>
    </section>
  );
};