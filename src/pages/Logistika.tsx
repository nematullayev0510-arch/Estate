import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Truck, CheckCircle2, Clock, FileText, Play, X, Info } from 'lucide-react';
import { toast } from 'sonner';

export default function Logistika() {
  const { t } = useTranslation();
  const [selectedStep, setSelectedStep] = useState<number | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<any | null>(null);
  const [signedDocs, setSignedDocs] = useState<string[]>([]);

  const steps = [
    { 
      id: 1, 
      title: t('logistics_step_1'), 
      desc: t('logistics_desc_1'), 
      icon: Package, 
      status: 'completed',
      details: {
        type: 'document',
        items: [
          { id: 'doc1', name: 'Notarial tasdiq', date: '2024-03-15', status: t('verified') },
          { id: 'doc2', name: 'Kadastr hujjati', date: '2024-03-18', status: t('verified') },
          { id: 'doc3', name: 'Sarmoya shartnomasi', date: '2024-03-20', status: t('waiting') }
        ]
      }
    },
    { 
      id: 2, 
      title: t('logistics_step_2'), 
      desc: t('logistics_desc_2'), 
      icon: Truck, 
      status: 'active',
      details: {
        type: 'materials',
        items: [
          { name: 'Sement (M-500)', quantity: '50 qop', status: t('delivered') },
          { name: 'Gisht (pishgan)', quantity: '5000 dona', status: t('on_the_way') },
          { name: 'Armatura (12mm)', quantity: '2 tonna', status: t('waiting') }
        ]
      }
    },
    { 
      id: 3, 
      title: t('logistics_step_3'), 
      desc: t('logistics_desc_3'), 
      icon: Clock, 
      status: 'pending',
      details: {
        type: 'video',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', // Placeholder video
        message: t('renovation_started_msg')
      }
    },
  ];

  useEffect(() => {
    // Simulate a notification when the page loads
    const timer = setTimeout(() => {
      toast.info(t('logistics_step_3'), {
        description: t('renovation_started_msg'),
        action: {
          label: t('view'),
          onClick: () => setSelectedStep(3)
        },
      });
    }, 2000);
    return () => clearTimeout(timer);
  }, [t]);

  const currentStepData = steps.find(s => s.id === selectedStep);

  return (
    <div className="min-h-screen bg-[#0a192f] p-6 pb-32">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 pt-4 max-w-md mx-auto"
      >
        <h1 className="text-2xl font-bold text-[#ccd6f6] mb-2">{t('logistics')}</h1>
        <p className="text-[#8892b0] text-sm">{t('logistics_subtitle')}</p>
      </motion.div>

      <div className="relative border-l-2 border-[#233554] ml-4 space-y-8 max-w-md mx-auto">
        {steps.map((step, index) => (
          <motion.div 
            key={step.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className="relative pl-8"
            onClick={() => setSelectedStep(step.id)}
          >
            <div className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full flex items-center justify-center border-4 border-[#0a192f] cursor-pointer z-10 ${
              step.status === 'completed' ? 'bg-[#64ffda] text-[#0a192f]' :
              step.status === 'active' ? 'bg-blue-500 text-white' :
              'bg-[#233554] text-[#8892b0]'
            }`}>
              {step.status === 'completed' ? <CheckCircle2 size={16} /> : <step.icon size={16} />}
            </div>
            
            <div className={`bg-[#112240] p-5 rounded-2xl border transition-all duration-300 cursor-pointer hover:border-[#64ffda]/30 ${
              step.status === 'active' ? 'border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)] scale-[1.02]' : 'border-[#233554]'
            }`}>
              <div className="flex justify-between items-start mb-1">
                <h3 className={`font-semibold ${step.status === 'active' ? 'text-blue-400' : 'text-[#ccd6f6]'}`}>
                  {step.title}
                </h3>
                <Info size={16} className="text-[#8892b0]" />
              </div>
              <p className="text-[#8892b0] text-sm">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedStep && currentStepData && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0a192f]/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#112240] border border-[#233554] rounded-3xl p-6 max-w-md w-full shadow-2xl overflow-hidden relative"
            >
              <button 
                onClick={() => setSelectedStep(null)}
                className="absolute top-4 right-4 p-2 text-[#8892b0] hover:text-[#ccd6f6] hover:bg-[#233554] rounded-full transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-2xl ${
                  currentStepData.status === 'completed' ? 'bg-[#64ffda]/10 text-[#64ffda]' :
                  currentStepData.status === 'active' ? 'bg-blue-500/10 text-blue-500' :
                  'bg-[#233554] text-[#8892b0]'
                }`}>
                  <currentStepData.icon size={24} />
                </div>
                <h2 className="text-xl font-bold text-[#ccd6f6]">{currentStepData.title}</h2>
              </div>

              {currentStepData.details.type === 'document' && (
                <div className="space-y-3">
                  {currentStepData.details.items?.map((doc, i) => {
                    const isSigned = signedDocs.includes(doc.id) || doc.status === t('verified');
                    return (
                      <div 
                        key={i} 
                        onClick={() => !isSigned && setSelectedDoc(doc)}
                        className={`flex items-center justify-between p-4 bg-[#0a192f] rounded-2xl border transition-all ${
                          isSigned ? 'border-[#64ffda]/30 opacity-80 cursor-default' : 'border-[#233554] hover:border-[#64ffda]/50 cursor-pointer group'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <FileText size={20} className={`transition-transform ${isSigned ? 'text-[#64ffda]' : 'text-[#8892b0] group-hover:text-[#64ffda] group-hover:scale-110'}`} />
                          <div>
                            <p className="text-[#ccd6f6] text-sm font-medium">{doc.name}</p>
                            <p className="text-[#8892b0] text-xs">{doc.date}</p>
                          </div>
                        </div>
                        <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wider ${
                          isSigned ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'bg-[#233554] text-[#8892b0]'
                        }`}>
                          {signedDocs.includes(doc.id) ? t('document_signed') : doc.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {currentStepData.details.type === 'materials' && (
                <div className="space-y-3">
                  {currentStepData.details.items?.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-[#0a192f] rounded-2xl border border-[#233554]">
                      <div>
                        <p className="text-[#ccd6f6] text-sm font-medium">{item.name}</p>
                        <p className="text-[#8892b0] text-xs">{item.quantity}</p>
                      </div>
                      <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wider ${
                        item.status === t('delivered') ? 'bg-[#64ffda]/10 text-[#64ffda]' :
                        item.status === t('on_the_way') ? 'bg-blue-500/10 text-blue-500' :
                        'bg-[#233554] text-[#8892b0]'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                  <button 
                    onClick={() => toast.info(t('tracking_active_msg'))}
                    className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/30 hover:bg-blue-500/20 transition-all font-medium"
                  >
                    <Truck size={18} />
                    {t('track_delivery')}
                  </button>
                </div>
              )}

              {currentStepData.details.type === 'video' && (
                <div className="space-y-4">
                  <div className="relative aspect-video bg-[#0a192f] rounded-2xl overflow-hidden border border-[#233554] group">
                    <video 
                      src={currentStepData.details.videoUrl} 
                      className="w-full h-full object-cover"
                      controls
                      preload="metadata"
                    />
                  </div>
                  <div className="bg-blue-500/10 border border-blue-500/30 p-4 rounded-2xl">
                    <p className="text-blue-400 text-sm leading-relaxed">
                      {currentStepData.details.message}
                    </p>
                  </div>
                </div>
              )}

              <button 
                onClick={() => setSelectedStep(null)}
                className="w-full mt-8 bg-[#64ffda] hover:bg-[#52e0c4] text-[#0a192f] font-bold py-3.5 rounded-full transition-all"
              >
                {t('close')}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Document Signing Modal */}
      <AnimatePresence>
        {selectedDoc && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0a192f]/95 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="bg-[#112240] border border-[#233554] rounded-3xl p-8 max-w-md w-full shadow-2xl relative"
            >
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-[#64ffda]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText size={40} className="text-[#64ffda]" />
                </div>
                <h2 className="text-2xl font-bold text-[#ccd6f6] mb-2">{selectedDoc.name}</h2>
                <p className="text-[#8892b0]">{t('sign_document_desc')}</p>
              </div>

              <div className="bg-[#0a192f] p-6 rounded-2xl border border-[#233554] mb-8 italic text-[#8892b0] text-sm leading-relaxed">
                "Men, ushbu hujjatni o'qib chiqdim va undagi barcha shartlarga roziman. Ushbu elektron imzo qonuniy kuchga ega ekanligini tasdiqlayman."
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedDoc(null)}
                  className="flex-1 py-4 rounded-full font-bold text-[#ccd6f6] bg-[#233554] hover:bg-[#233554]/80 transition-all"
                >
                  {t('cancel')}
                </button>
                <button 
                  onClick={() => {
                    setSignedDocs([...signedDocs, selectedDoc.id]);
                    setSelectedDoc(null);
                    toast.success(t('document_signed_success'));
                  }}
                  className="flex-1 py-4 rounded-full font-bold text-[#0a192f] bg-[#64ffda] hover:bg-[#52e0c4] transition-all shadow-[0_0_20px_rgba(100,255,218,0.2)]"
                >
                  {t('sign_now')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
