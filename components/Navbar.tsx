import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Über uns', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Galerie', href: '#gallery' },
    { name: 'Style Check', href: '#ai-style' },
    { name: 'Kontakt', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className={`mx-auto max-w-7xl px-6 rounded-2xl transition-all duration-300 ${
        isScrolled 
          ? 'bg-palas-dark/70 backdrop-blur-xl border border-white/5 shadow-2xl py-3' 
          : 'bg-transparent'
      }`}>
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="text-2xl font-bold tracking-wider uppercase flex flex-col leading-none">
            <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">Palas</span>
            <span className="text-[0.6rem] text-zinc-400 tracking-[0.3em]">Barbershop</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-zinc-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] transition-all uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-5 py-2 text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
            >
              Termin Buchen
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-palas-black/95 backdrop-blur-xl border-b border-white/10 p-6 md:hidden flex flex-col space-y-6 animate-in slide-in-from-top-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-medium text-white text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col items-center space-y-4 pt-4 border-t border-white/10">
            <a href="tel:015734845546" className="flex items-center space-x-2 text-zinc-400">
               <Phone size={16} /> <span>01573 4845546</span>
            </a>
             <a href="#contact" className="flex items-center space-x-2 text-zinc-400" onClick={() => setMobileMenuOpen(false)}>
               <MapPin size={16} /> <span>Rauenberg</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};