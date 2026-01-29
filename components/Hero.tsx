import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-okani-black">
      {/* Background with Overlay */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-okani-black/95 via-okani-black/80 to-okani-black/50 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop" 
          alt="Okani Studio" 
          className="w-full h-full object-cover opacity-60"
        />
      </motion.div>

      {/* Abstract Animated Shapes (Logo Colors) */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-okani-cyan rounded-full blur-[120px] opacity-30 z-0 pointer-events-none"
      />
       <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 left-0 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-okani-magenta rounded-full blur-[100px] opacity-20 z-0 pointer-events-none"
      />

      <div className="container mx-auto px-6 z-20 relative pt-24 md:pt-20">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 border border-white/20 text-okani-yellow text-[10px] md:text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
              Libreville • Gabon • International
            </span>
            
            {/* Optimized Typography for Mobile */}
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-white leading-[1.15] mb-6">
              Révélez votre Potentiel avec une <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-okani-cyan via-white to-okani-magenta">
                Communication 360° d'Impact
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-light leading-relaxed">
              Nous propulsons les institutions et entreprises grâce à des stratégies digitales percutantes, des applications mobiles sur-mesure et une production visuelle haut de gamme.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="https://wa.me/24166385544?text=Bonjour,%20je%20souhaite%20obtenir%20un%20devis%20pour%20un%20projet."
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-white text-okani-dark rounded-full font-bold overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] transition-all text-center"
            >
              <div className="absolute inset-0 w-full h-full bg-okani-cyan/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out" />
              <span className="relative flex items-center justify-center gap-2">
                Demandez un devis <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            
            <a 
              href="#contact"
              className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold hover:bg-white/10 hover:border-white transition-all flex items-center justify-center gap-2 text-center"
            >
              <Calendar size={20} className="text-okani-yellow" />
              Planifier une rencontre
            </a>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-[10px] text-white/50 tracking-widest uppercase">Découvrir</span>
        <div className="w-[1px] h-10 md:h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;