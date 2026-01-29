import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Layers, Monitor, Megaphone, Lightbulb, Printer } from 'lucide-react';

const services = [
  {
    icon: Palette,
    title: "Identité Visuelle & Branding",
    desc: "Création de logos, chartes graphiques et univers de marque forts qui marquent les esprits.",
    gradient: "from-okani-magenta to-purple-600"
  },
  {
    icon: Layers,
    title: "Design Graphique & Infographie",
    desc: "Supports visuels percutants : rapports annuels, plaquettes, flyers et mise en page institutionnelle.",
    gradient: "from-okani-cyan to-blue-600"
  },
  {
    icon: Printer,
    title: "Impression & Production",
    desc: "Impression tous formats, signalétique, et production de supports promotionnels de haute qualité.",
    gradient: "from-okani-yellow to-orange-500"
  },
  {
    icon: Monitor,
    title: "Digital & Multimédia",
    desc: "Conception de sites web, développement d'applications mobiles, et gestion de réseaux sociaux.",
    gradient: "from-indigo-500 to-indigo-700"
  },
  {
    icon: Megaphone,
    title: "Événementiel & Immersif",
    desc: "Organisation d'événements, stands, et dispositifs visuels immersifs pour vos lancements.",
    gradient: "from-rose-500 to-red-600"
  },
  {
    icon: Lightbulb,
    title: "Conseil Stratégique",
    desc: "Accompagnement 360° pour définir votre positionnement et atteindre vos objectifs de communication.",
    gradient: "from-teal-500 to-emerald-600"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden scroll-mt-32">
      {/* Background Tech Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-okani-cyan/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-okani-magenta/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="inline-block px-4 py-1 rounded-full bg-white border border-gray-200 text-xs font-bold text-okani-dark uppercase tracking-widest mb-4 shadow-sm"
          >
            Nos Compétences
          </motion.div>
          {/* Titre cible pour "Expertise" */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-4xl md:text-5xl text-okani-dark mb-6"
          >
            Une Expertise <span className="bg-clip-text text-transparent bg-gradient-to-r from-okani-cyan to-okani-magenta">360° Futuriste</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg"
          >
            Nous allions créativité artistique et innovation technologique pour propulser votre image.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ 
                y: -10, 
                rotateX: 5,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
              }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 group relative overflow-hidden z-10"
            >
              {/* Card Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Animated Bottom Border */}
              <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${item.gradient} w-0 group-hover:w-full transition-all duration-700 ease-in-out`} />

              <div className="relative z-20">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-8 shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="font-display font-bold text-2xl text-okani-dark mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-okani-dark group-hover:to-gray-600 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-gray-500 leading-relaxed group-hover:text-gray-700 transition-colors">
                  {item.desc}
                </p>
              </div>
              
              {/* Decorative Corner Icon */}
              <div className="absolute -bottom-8 -right-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                <item.icon size={120} className="text-okani-dark" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;