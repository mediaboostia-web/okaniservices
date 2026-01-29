import React from 'react';
import { motion } from 'framer-motion';

const References: React.FC = () => {
  const clients = [
    "Direction Générale du Budget",
    "Primature",
    "Ministère de l'Éducation",
    "Gabon Telecom",
    "ANPI Gabon",
    "Banque Mondiale",
    "Ambassade de France",
    "Sobraga"
  ];

  return (
    <section id="references" className="py-24 bg-white overflow-hidden relative scroll-mt-32">
      <div className="container mx-auto px-6 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-okani-cyan font-bold tracking-widest text-sm uppercase">Confiance & Partenariat</span>
          {/* Titre cible pour "Références" */}
          <h3 className="font-display font-bold text-3xl md:text-4xl text-okani-dark mt-2">
            Ils nous font confiance
          </h3>
          <div className="w-20 h-1 bg-gradient-to-r from-okani-cyan to-okani-magenta mx-auto mt-6 rounded-full"></div>
        </motion.div>
      </div>

      <div className="relative w-full py-10">
        {/* Gradients for smooth fade effect on edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        
        <div className="flex overflow-hidden">
          <motion.div 
            className="flex gap-8 min-w-full items-center pl-8"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, ease: "linear", repeat: Infinity }}
          >
            {[...clients, ...clients].map((client, idx) => (
              <motion.div 
                key={idx} 
                className="flex-shrink-0 group relative"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-okani-cyan/20 to-okani-magenta/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative h-32 w-72 bg-white rounded-xl flex items-center justify-center border-2 border-gray-100 px-8 text-center shadow-sm group-hover:border-transparent group-hover:shadow-2xl transition-all duration-300 z-10 bg-clip-padding">
                  {/* Gradient Border Trick */}
                  <div className="absolute inset-0 rounded-xl border-2 border-transparent bg-gradient-to-r from-okani-cyan to-okani-magenta opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 mask-linear" />
                  
                  <span className="font-display font-bold text-lg text-gray-400 group-hover:text-okani-dark group-hover:font-extrabold transition-all">
                    {client}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Interactive Stats */}
      <div className="container mx-auto px-6 mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 pt-16">
           {[
             { val: "5+", label: "Années d'expérience", color: "text-okani-magenta" },
             { val: "200+", label: "Projets Livrés", color: "text-okani-cyan" },
             { val: "50+", label: "Partenaires", color: "text-okani-yellow" },
             { val: "100%", label: "Satisfaction", color: "text-okani-dark" }
           ].map((stat, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, scale: 0.5 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1, type: "spring" }}
               className="text-center group cursor-default"
             >
                <div className={`text-4xl md:text-5xl font-extrabold ${stat.color} mb-2 transform group-hover:scale-110 transition-transform duration-300`}>{stat.val}</div>
                <div className="text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest group-hover:text-gray-800 transition-colors">{stat.label}</div>
            </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default References;