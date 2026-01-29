import React from 'react';
import { ShieldCheck, Clock, Award, Leaf, Zap, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-24 bg-slate-50 relative overflow-hidden scroll-mt-32">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white skew-x-12 translate-x-32 -z-0" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          
          {/* Visual Content - Modernized with Parallax feeling */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
             <div className="absolute -top-6 -left-6 w-32 h-32 bg-okani-yellow rounded-full blur-3xl opacity-50 z-0"></div>
             <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-okani-cyan rounded-full blur-3xl opacity-50 z-0"></div>

            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                {/* Updated Image: African Tech Context */}
                <img 
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069&auto=format&fit=crop" 
                alt="Équipe africaine tech et projets" 
                className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                {/* Floating Badge */}
                <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl max-w-sm"
                >
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <p className="text-white font-bold text-sm uppercase tracking-wider">Innovation Locale</p>
                    </div>
                    <p className="text-white text-lg font-display font-bold leading-tight">
                        "Des solutions digitales et print adaptées aux réalités du marché gabonais."
                    </p>
                </motion.div>
            </div>
            
            {/* Tech Decoration */}
            <div className="absolute -right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4">
                {[1,2,3].map(i => (
                    <div key={i} className="w-3 h-3 bg-okani-dark rounded-full"></div>
                ))}
            </div>
          </motion.div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
            >
                {/* Titre cible pour "Pourquoi Nous ?" */}
                <h2 className="font-display font-bold text-4xl md:text-5xl text-okani-dark mb-8 leading-tight">
                Pourquoi choisir <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-okani-magenta to-purple-600">Okani Services ?</span>
                </h2>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                    { icon: Clock, color: "text-okani-cyan", bg: "bg-okani-cyan/10", title: "Rapidité d'Exécution", text: "Délais courts respectés pour vos urgences." },
                    { icon: ShieldCheck, color: "text-okani-magenta", bg: "bg-okani-magenta/10", title: "Fiabilité Absolue", text: "Confidentialité garantie pour les institutions." },
                    { icon: Award, color: "text-okani-yellow", bg: "bg-okani-yellow/10", title: "Qualité Premium", text: "Finitions impeccables sur tous supports." },
                    { icon: Leaf, color: "text-green-600", bg: "bg-green-100", title: "Éco-Responsable", text: "Production soucieuse de l'environnement." },
                    { icon: Zap, color: "text-purple-600", bg: "bg-purple-100", title: "Innovation Tech", text: "Dernières technologies web et print." },
                    { icon: Globe, color: "text-blue-600", bg: "bg-blue-100", title: "Vision Globale", text: "Standards internationaux à Libreville." },
                ].map((item, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex gap-4 group hover:bg-white p-4 rounded-xl hover:shadow-lg transition-all duration-300"
                    >
                        <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                            <item.icon size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg text-okani-dark mb-1 group-hover:text-okani-cyan transition-colors">{item.title}</h4>
                            <p className="text-gray-600 text-sm leading-snug">{item.text}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;