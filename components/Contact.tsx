import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-palas-black border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Contact Info */}
        <div className="space-y-8">
          <h2 className="text-4xl font-bold text-white mb-8">Kontakt &<br/>Standort</h2>
          
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-white/5 rounded-full">
                <MapPin className="text-white" size={24} />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Adresse</h4>
                <p className="text-zinc-400">Pfarrgartenstraße 7<br/>69231 Rauenberg</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
               <div className="p-3 bg-white/5 rounded-full">
                <Phone className="text-white" size={24} />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Telefon</h4>
                <a href="tel:015734845546" className="text-zinc-400 hover:text-white transition-colors">01573 4845546</a>
              </div>
            </div>

             <div className="flex items-start space-x-4">
               <div className="p-3 bg-white/5 rounded-full">
                <Clock className="text-white" size={24} />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Öffnungszeiten</h4>
                <p className="text-zinc-400 text-sm">
                  Di - Fr: 10:00 - 19:00<br/>
                  Sa: 09:00 - 16:00<br/>
                  So - Mo: Geschlossen
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="h-80 md:h-full min-h-[400px] w-full bg-zinc-900 rounded-2xl overflow-hidden border border-white/10 shadow-neon">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2606.3533465133644!2d8.7001!3d49.2701!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4797967b0b6c7e2b%3A0x1234567890abcdef!2sPfarrgartenstra%C3%9Fe%207%2C%2069231%20Rauenberg!5e0!3m2!1sde!2sde!4v1620000000000!5m2!1sde!2sde" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }} 
            allowFullScreen={true} 
            loading="lazy"
            title="Standort Palas Barbershop"
          ></iframe>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600">
        <p>&copy; {new Date().getFullYear()} Coiffeur Palas & Barbershop. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-zinc-400">Impressum</a>
          <a href="#" className="hover:text-zinc-400">Datenschutz</a>
        </div>
      </div>
    </section>
  );
};
