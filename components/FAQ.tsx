import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "Réalisez-vous des impressions grand format ?",
    answer: "Absolument. Nous disposons d'équipements pour l'impression grand format (bâches, vinyles, panneaux) avec une qualité haute définition, idéale pour vos campagnes d'affichage et signalétique."
  },
  {
    question: "Quels sont vos délais de livraison ?",
    answer: "Notre force est la réactivité. Pour les projets standards, nous pouvons livrer sous 24h à 48h. Pour les projets complexes, un planning détaillé vous est fourni au début de la mission."
  },
  {
    question: "Travaillez-vous avec des clients hors de Libreville ?",
    answer: "Oui, nous intervenons sur tout le territoire gabonais et même à l'international pour la partie digitale. Pour la production physique, nous organisons l'expédition sécurisée vers l'intérieur du pays."
  },
  {
    question: "Faites-vous la création de sites web et applications ?",
    answer: "Oui, notre pôle digital conçoit des sites vitrines, institutionnels, e-commerce, ainsi que des applications mobiles iOS et Android performantes et sur-mesure."
  },
  {
    question: "Comment obtenir un devis ?",
    answer: "C'est simple ! Remplissez le formulaire de contact ci-dessous, ou contactez-nous directement sur WhatsApp via le bouton dédié. Nous vous répondons sous 2 heures ouvrées."
  }
];

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white scroll-mt-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-okani-dark/5 rounded-full text-okani-dark font-bold text-sm mb-4">
             <HelpCircle size={16} /> Questions Fréquentes
          </div>
          {/* Titre cible pour "FAQ" */}
          <h2 className="font-display font-bold text-3xl md:text-4xl text-okani-dark">
            Vous avez des questions ? <br/>
            <span className="text-okani-cyan">Nous avons les réponses.</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 ${activeIndex === index ? 'shadow-md ring-1 ring-okani-cyan/20' : 'hover:bg-gray-50'}`}
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`font-bold text-lg ${activeIndex === index ? 'text-okani-cyan' : 'text-okani-dark'}`}>
                  {faq.question}
                </span>
                <span className={`p-2 rounded-full ${activeIndex === index ? 'bg-okani-cyan text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4 bg-gray-50/50">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;