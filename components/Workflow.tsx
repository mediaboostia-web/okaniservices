import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ClipboardList, PenTool, Cog, Truck, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    title: "Brief & Audit",
    subtitle: "Compréhension Stratégique",
    desc: "Analyse approfondie de votre écosystème pour définir une feuille de route claire."
  },
  {
    icon: PenTool,
    title: "Conception",
    subtitle: "Créativité & Design",
    desc: "Élaboration de concepts visuels uniques, alignés avec votre identité institutionnelle."
  },
  {
    icon: Cog,
    title: "Production",
    subtitle: "Exécution Technique",
    desc: "Fabrication et développement avec des standards de qualité internationaux."
  },
  {
    icon: Truck,
    title: "Livraison",
    subtitle: "Déploiement Rapide",
    desc: "Respect strict des délais et accompagnement post-livraison."
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const itemVariants: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 50 }
  }
};

const Workflow: React.FC = () => {
  return (
    <section id="workflow" className="py-28 bg-okani-dark text-white relative overflow-hidden scroll-mt-32">
      {/* Background Tech Pattern */}
      <div className="absolute inset-0 opacity-5" 
           style={{ 
             backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-okani-cyan opacity-10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4 text-okani-yellow font-bold uppercase tracking-widest text-sm"
          >
            <CheckCircle size={16} /> Méthodologie
          </motion.div>
          {/* Titre cible pour "Processus" */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl md:text-5xl mb-6"
          >
            Un Processus <span className="text-okani-cyan">Unifié</span>
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            De l'idée initiale à la concrétisation, nous maîtrisons chaque étape pour garantir l'excellence.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative"
        >
          {/* Animated Connector Line (Desktop) */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
            className="hidden lg:block absolute top-14 left-0 w-full h-0.5 bg-gradient-to-r from-okani-dark via-okani-cyan to-okani-dark origin-left z-0"
          />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative">
                {/* Ping Animation */}
                <div className="absolute inset-0 bg-okani-cyan rounded-full animate-ping opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                
                <div className="w-28 h-28 rounded-full bg-gray-800 border-4 border-gray-700 flex items-center justify-center mb-8 relative z-10 shadow-xl group-hover:border-okani-cyan group-hover:shadow-[0_0_30px_rgba(14,165,233,0.3)] transition-all duration-300">
                  <step.icon size={36} className="text-gray-400 group-hover:text-white transition-colors duration-300" />
                  <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-okani-magenta border-2 border-okani-dark flex items-center justify-center text-sm font-bold text-white shadow-lg">
                      {index + 1}
                  </div>
                </div>
              </div>

              <h3 className="font-display font-bold text-xl text-white mb-1 group-hover:text-okani-cyan transition-colors">{step.title}</h3>
              <p className="text-okani-yellow text-xs font-bold uppercase tracking-wider mb-4">{step.subtitle}</p>
              <p className="text-gray-400 text-sm leading-relaxed px-4 group-hover:text-gray-300 transition-colors">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Workflow;