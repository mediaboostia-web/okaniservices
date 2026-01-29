import React, { useState } from 'react';
import { Send, Phone, Mail, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', org: '', email: '', phone: '', message: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    // Simulate submission
    setTimeout(() => {
      setFormState('success');
      
      // Redirect to WhatsApp after delay
      setTimeout(() => {
        const text = `Bonjour Okani Services, je suis ${formData.name} (${formData.org}). ${formData.message}`;
        const url = `https://wa.me/24166385544?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
        setFormState('idle'); // Reset after redirect
      }, 3500);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white relative scroll-mt-32">
      <div className="container mx-auto px-6">
        
        <div className="max-w-6xl mx-auto bg-white rounded-[2rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-gray-100">
          
          {/* Contact Info Side - Captivating Design */}
          <div className="bg-okani-dark text-white p-12 lg:w-2/5 flex flex-col justify-between relative overflow-hidden group">
            {/* Animated Gradient BG */}
            <div className="absolute inset-0 bg-gradient-to-br from-okani-dark via-gray-900 to-okani-black z-0"></div>
            
            {/* Moving shapes */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-20 -right-20 w-64 h-64 bg-okani-cyan rounded-[2rem] opacity-20 blur-3xl"
            />
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-0 left-0 w-48 h-48 bg-okani-magenta rounded-full opacity-20 blur-3xl"
            />
            
            <div className="relative z-10">
                {/* Titre cible pour "Contact" (Badge Contact Direct) */}
                <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-okani-yellow text-xs font-bold uppercase mb-6">
                    Contact Direct
                </span>
                <h3 className="font-display font-bold text-4xl mb-6 leading-tight">
                    Donnons vie à <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-okani-cyan to-white">vos projets</span>
                </h3>
                <p className="text-gray-300 mb-10 font-light text-lg">
                    Une question ? Un devis urgent ? Notre équipe est prête à intervenir.
                </p>
                
                <div className="space-y-8">
                    <a href="tel:+24166385544" className="flex items-start gap-4 group/item hover:bg-white/5 p-4 rounded-xl transition-colors">
                        <div className="w-10 h-10 rounded-full bg-okani-cyan/20 flex items-center justify-center text-okani-cyan group-hover/item:bg-okani-cyan group-hover/item:text-white transition-colors">
                            <Phone size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400 font-semibold uppercase">Appelez-nous</p>
                            <p className="font-medium text-lg">+241 66 38 55 44</p>
                        </div>
                    </a>
                    <a href="mailto:contact@okani-services.com" className="flex items-start gap-4 group/item hover:bg-white/5 p-4 rounded-xl transition-colors">
                         <div className="w-10 h-10 rounded-full bg-okani-magenta/20 flex items-center justify-center text-okani-magenta group-hover/item:bg-okani-magenta group-hover/item:text-white transition-colors">
                            <Mail size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400 font-semibold uppercase">Email</p>
                            <p className="font-medium text-lg">contact@okani-services.com</p>
                        </div>
                    </a>
                    <div className="flex items-start gap-4 p-4 rounded-xl">
                         <div className="w-10 h-10 rounded-full bg-okani-yellow/20 flex items-center justify-center text-okani-yellow">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400 font-semibold uppercase">Localisation</p>
                            <p className="font-medium text-lg">Kalikak - Ambassade du Brésil</p>
                            <p className="text-gray-400">Libreville, Gabon</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-12 relative z-10">
                 <a 
                    href="https://wa.me/24166385544"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-okani-cyan hover:text-white transition-colors font-bold"
                 >
                    Chatter sur WhatsApp <ArrowRight size={16} />
                 </a>
            </div>
          </div>

          {/* Dynamic Form Side */}
          <div className="p-12 lg:w-3/5 bg-gray-50 relative">
            <h3 className="text-2xl font-bold text-okani-dark mb-8">Formulaire de demande</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-okani-cyan transition-colors">Nom Complet</label>
                        <input 
                            required
                            name="name"
                            onChange={handleInputChange}
                            type="text" 
                            className="w-full px-4 py-4 rounded-xl bg-white border-2 border-gray-100 focus:border-okani-cyan focus:ring-4 focus:ring-okani-cyan/10 outline-none transition-all shadow-sm" 
                            placeholder="Votre nom" 
                        />
                    </div>
                    <div className="group">
                        <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-okani-cyan transition-colors">Organisation</label>
                        <input 
                            name="org"
                            onChange={handleInputChange}
                            type="text" 
                            className="w-full px-4 py-4 rounded-xl bg-white border-2 border-gray-100 focus:border-okani-cyan focus:ring-4 focus:ring-okani-cyan/10 outline-none transition-all shadow-sm" 
                            placeholder="Entreprise / Institution" 
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                        <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-okani-cyan transition-colors">Email</label>
                        <input 
                            required
                            name="email"
                            onChange={handleInputChange}
                            type="email" 
                            className="w-full px-4 py-4 rounded-xl bg-white border-2 border-gray-100 focus:border-okani-cyan focus:ring-4 focus:ring-okani-cyan/10 outline-none transition-all shadow-sm" 
                            placeholder="exemple@email.com" 
                        />
                    </div>
                    <div className="group">
                        <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-okani-cyan transition-colors">Téléphone</label>
                        <input 
                            required
                            name="phone"
                            onChange={handleInputChange}
                            type="tel" 
                            className="w-full px-4 py-4 rounded-xl bg-white border-2 border-gray-100 focus:border-okani-cyan focus:ring-4 focus:ring-okani-cyan/10 outline-none transition-all shadow-sm" 
                            placeholder="+241 ..." 
                        />
                    </div>
                </div>

                <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-focus-within:text-okani-cyan transition-colors">Message</label>
                    <textarea 
                        required
                        name="message"
                        onChange={handleInputChange}
                        rows={4} 
                        className="w-full px-4 py-4 rounded-xl bg-white border-2 border-gray-100 focus:border-okani-cyan focus:ring-4 focus:ring-okani-cyan/10 outline-none transition-all shadow-sm resize-none" 
                        placeholder="Décrivez votre projet (Branding, Impression, Digital...)"
                    ></textarea>
                </div>

                <motion.button 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    disabled={formState === 'submitting'}
                    type="submit" 
                    className={`w-full font-bold py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg transition-all text-white
                        ${formState === 'submitting' ? 'bg-gray-400 cursor-not-allowed' : 'bg-okani-dark hover:bg-okani-cyan hover:shadow-okani-cyan/30'}
                    `}
                >
                    {formState === 'submitting' ? (
                        <>Envoi en cours...</>
                    ) : (
                        <>Envoyer ma demande <Send size={18} /></>
                    )}
                </motion.button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Popup Modal */}
      <AnimatePresence>
        {formState === 'success' && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            >
                <motion.div 
                    initial={{ scale: 0.8, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.8, y: 20 }}
                    className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-okani-cyan via-okani-magenta to-okani-yellow"></div>
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={40} className="text-green-600" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-okani-dark mb-2">Message Reçu !</h3>
                    <p className="text-gray-600 mb-6">
                        Merci {formData.name}. Pour un traitement plus rapide, vous allez être redirigé vers notre <span className="font-bold text-okani-cyan">WhatsApp Business</span>.
                        <br/><br/>
                        Cliquez sur "Envoyer" une fois l'application ouverte.
                    </p>
                    <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }} 
                            animate={{ width: "100%" }} 
                            transition={{ duration: 3.5 }} 
                            className="h-full bg-okani-cyan"
                        />
                    </div>
                    <p className="text-xs text-gray-400 mt-4">Redirection automatique...</p>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Contact;