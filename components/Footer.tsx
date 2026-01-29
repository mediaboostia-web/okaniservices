import React from 'react';
import { Facebook, Instagram, Linkedin, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-okani-dark text-white pt-20 pb-10 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
             <div className="font-display font-bold text-3xl tracking-tight mb-6">
              Okani<span className="font-light text-okani-cyan">Services</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Agence de communication et production visuelle 360° basée à Libreville. Nous donnons vie à vos ambitions institutionnelles et commerciales.
            </p>
            <div className="flex gap-4">
                <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-50 cursor-not-allowed text-gray-400">
                    <Facebook size={18} />
                </span>
                <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-50 cursor-not-allowed text-gray-400">
                    <Instagram size={18} />
                </span>
                <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-50 cursor-not-allowed text-gray-400">
                    <Linkedin size={18} />
                </span>
                 <a href="https://wa.me/24166385544" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-500 hover:text-white transition-all text-gray-400">
                    <MessageCircle size={18} />
                </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-okani-yellow">Services</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
                <li><span className="cursor-not-allowed opacity-60">Identité & Branding</span></li>
                <li><span className="cursor-not-allowed opacity-60">Impression</span></li>
                <li><span className="cursor-not-allowed opacity-60">Digital & Apps</span></li>
                <li><span className="cursor-not-allowed opacity-60">Événementiel</span></li>
            </ul>
          </div>

          <div>
             <h4 className="font-bold text-lg mb-6 text-okani-magenta">L'Agence</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
                <li><span className="cursor-not-allowed opacity-60">Notre Processus</span></li>
                <li><span className="cursor-not-allowed opacity-60">Nos Réalisations</span></li>
                <li><span className="cursor-not-allowed opacity-60">Questions Fréquentes</span></li>
                <li><span className="cursor-not-allowed opacity-60">Contact</span></li>
            </ul>
          </div>

           <div>
             <h4 className="font-bold text-lg mb-6 text-okani-cyan">Info Contact</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex gap-2"><span className="text-gray-500">Tel:</span> <a href="https://wa.me/24166385544" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline decoration-okani-cyan/50 hover:decoration-okani-cyan">+241 66 38 55 44</a></li>
                <li className="flex gap-2"><span className="text-gray-500">Loc:</span> Kalikak - Ambassade du Brésil</li>
                <li><span className="text-gray-600 cursor-not-allowed">Mentions Légales</span></li>
                <li><span className="text-gray-600 cursor-not-allowed">Politique de Confidentialité</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-xs">
                &copy; {new Date().getFullYear()} Okani Services. Tous droits réservés.
            </p>
            <p className="text-gray-600 text-xs">
                Conçu avec excellence à Libreville.
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;