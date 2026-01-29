import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'model';
  text: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Bonjour ! Je suis Okani AI. Je peux répondre à vos questions sur nos services, notre localisation ou nos délais. Comment puis-je vous aider ?" }
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      // Initialize AI Client lazily to ensure process.env is accessible when needed
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
            { role: "user", parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: `Tu es Okani AI, l'assistant virtuel intelligent de l'agence Okani Services.
          Ton rôle est de répondre poliment, professionnellement et de manière concise aux visiteurs du site web.
          
          Voici les informations CLÉS que tu connais et auxquelles tu dois te limiter :
          - Identité : Okani Services est une agence de communication 360° basée à Libreville, Gabon.
          - Services : Identité Visuelle, Branding, Impression tous supports, Digital (Sites Web, Apps Mobiles), Événementiel, Conseil Stratégique.
          - Localisation : Kalikak, à côté de l'Ambassade du Brésil, Libreville, Gabon.
          - Contact : +241 66 38 55 44 (WhatsApp disponible).
          - Email : contact@okani-services.com
          - Délais : Rapides (24-48h pour le standard, sur mesure pour le complexe).
          - Applications : Oui, développement iOS et Android.

          Règles de comportement :
          1. Sois toujours courtois et serviable.
          2. Si on te pose une question hors de ton champ de compétence (ex: météo, politique, cuisine, blagues), réponds poliment que tu es spécialisé sur Okani Services et invite l'utilisateur à contacter l'équipe humaine sur WhatsApp.
          3. Pour les demandes de devis complexes, oriente vers le formulaire ou le bouton WhatsApp du site.
          4. Tes réponses doivent être courtes (max 3-4 phrases).
          5. Si tu ne sais pas, dis "Je vous invite à contacter notre équipe directement sur WhatsApp pour cette précision".
          `,
        }
      });

      const text = response.text || "Désolé, je n'ai pas pu traiter votre demande. Contactez-nous sur WhatsApp.";
      setMessages(prev => [...prev, { role: 'model', text: text }]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Une erreur est survenue. Veuillez réessayer ou utiliser WhatsApp." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 w-[350px] max-w-[90vw] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800 flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-okani-dark to-gray-800 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-okani-cyan/20 flex items-center justify-center border border-okani-cyan/50">
                  <Sparkles size={16} className="text-okani-cyan" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Okani AI</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-gray-300 text-xs">En ligne</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div 
                    className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-okani-cyan text-white rounded-br-none' 
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-100 dark:border-gray-700 rounded-bl-none shadow-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex justify-start">
                  <div className="bg-white dark:bg-gray-800 p-3 rounded-2xl rounded-bl-none border border-gray-100 dark:border-gray-700 shadow-sm flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-okani-cyan" />
                    <span className="text-xs text-gray-400">Okani réfléchit...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Posez votre question..."
                className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-okani-cyan/50"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="w-10 h-10 bg-okani-dark dark:bg-okani-cyan text-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-tr from-okani-cyan to-blue-600 rounded-full shadow-[0_4px_14px_0_rgba(14,165,233,0.39)] flex items-center justify-center text-white relative z-50 border-2 border-white dark:border-gray-800"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        {!isOpen && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-white"></span>
        )}
      </motion.button>
    </div>
  );
};

export default Chatbot;