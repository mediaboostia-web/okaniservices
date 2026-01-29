import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const navLinks = [
    { name: 'Expertise', href: '#services' },
    { name: 'Processus', href: '#workflow' },
    { name: 'Références', href: '#references' },
    { name: 'Pourquoi Nous ?', href: '#why-us' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Scroll Spy Logic
      // Add offset to make active state change feel natural
      const scrollPosition = window.scrollY + 150; 

      let current = '';
      for (const link of navLinks) {
        const sectionId = link.href.substring(1);
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            current = link.href;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    setIsMobileMenuOpen(false);

    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    
    if (element) {
      // Small delay to ensure menu close animation doesn't conflict with scroll on mobile
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      
      window.history.pushState(null, '', href);
      setActiveSection(href);
    }
  };

  return (
    <nav
      role="navigation"
      aria-label="Navigation principale"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#" 
          aria-label="Retour à l'accueil"
          className="flex items-center gap-2 group"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setActiveSection('');
            setIsMobileMenuOpen(false);
          }}
        >
          <div className="relative w-10 h-10 flex items-center justify-center">
             <div className="absolute top-0 left-0 w-5 h-5 bg-okani-magenta rounded-full opacity-90 mix-blend-multiply group-hover:scale-110 transition-transform"></div>
             <div className="absolute top-0 right-0 w-5 h-5 bg-okani-yellow rounded-full opacity-90 mix-blend-multiply group-hover:scale-110 transition-transform"></div>
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-5 bg-okani-cyan rounded-full opacity-90 mix-blend-multiply group-hover:scale-110 transition-transform"></div>
          </div>
          <div className={`font-display font-bold text-2xl tracking-tight transition-colors ${isScrolled ? 'text-okani-dark' : 'text-okani-dark md:text-white'}`}>
            Okani<span className="font-light">Services</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-xs font-bold uppercase tracking-widest transition-all duration-300 relative group py-2 ${
                  isActive 
                    ? 'text-okani-cyan' 
                    : isScrolled ? 'text-gray-600 hover:text-okani-cyan' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-okani-cyan transform origin-left transition-transform duration-300 ${
                  isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </a>
            );
          })}
          <a
            href="https://wa.me/24166385544"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contacter sur WhatsApp"
            className="px-6 py-2 rounded-full font-bold text-sm transition-all shadow-md transform hover:scale-105 text-white bg-gradient-to-r from-okani-cyan to-okani-magenta hover:shadow-lg hover:shadow-okani-magenta/20"
          >
            WhatsApp Direct
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`transition-colors lg:hidden p-2 -mr-2 ${isScrolled ? 'text-okani-dark' : 'text-okani-dark md:text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl absolute top-full left-0 right-0 z-40"
          >
            <div className="flex flex-col p-6 gap-2 max-h-[80vh] overflow-y-auto">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`text-lg px-4 py-3 rounded-xl transition-all duration-300 flex items-center justify-between group ${
                      isActive 
                        ? 'bg-okani-cyan/10 text-okani-cyan font-bold pl-6' 
                        : 'text-gray-700 hover:bg-gray-50 hover:text-okani-cyan hover:pl-6'
                    }`}
                  >
                    {link.name}
                    {isActive && <span className="w-2 h-2 rounded-full bg-okani-cyan"></span>}
                  </a>
                );
              })}
              <div className="h-px bg-gray-100 my-2"></div>
              <a
                href="https://wa.me/24166385544"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-4 rounded-xl font-bold shadow-lg text-white bg-gradient-to-r from-okani-cyan to-okani-magenta hover:shadow-okani-magenta/20 transition-all"
              >
                Discuter sur WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;