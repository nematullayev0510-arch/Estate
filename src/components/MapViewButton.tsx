import { useState } from 'react';
import { Map, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';

export default function MapViewButton() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#64ffda] hover:bg-[#52e0c4] text-[#0a192f] font-bold py-3 px-6 rounded-full shadow-lg shadow-[#64ffda]/20 flex items-center gap-2 transition-all hover:scale-105 z-40"
      >
        <Map size={20} />
        <span>{t('map_view')}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#0a192f]/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#112240] rounded-2xl shadow-2xl overflow-hidden border border-[#233554] flex flex-col h-[80vh]"
            >
              <div className="flex justify-between items-center p-4 border-b border-[#233554]">
                <h2 className="text-xl font-bold text-[#ccd6f6] flex items-center gap-2">
                  <Map size={20} className="text-[#64ffda]" />
                  {t('map_view')}
                </h2>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-[#8892b0] hover:text-[#ccd6f6] hover:bg-[#233554] rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex-1 w-full h-full bg-[#0a192f]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d191885.50263713606!2d69.13928271161725!3d41.28251254559868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa5cb98!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1709664555123!5m2!1sen!2s" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps - Tashkent"
                ></iframe>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
