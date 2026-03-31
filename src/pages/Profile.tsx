import { useState, FormEvent, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, LogOut, Settings, Globe, ShieldAlert, FileText, Camera, CheckCircle, Edit3, Briefcase, X, RefreshCw, Scan } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

export default function Profile() {
  const { t, i18n } = useTranslation();
  const { user, logout, updateProfile } = useAuth();
  
  const [kycStatus, setKycStatus] = useState<'unverified' | 'pending' | 'verified'>('unverified');
  const [showKycModal, setShowKycModal] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState<'id_front' | 'id_back' | 'selfie'>('id_front');
  const [capturedImages, setCapturedImages] = useState<Record<string, string>>({});
  const [kycForm, setKycForm] = useState({
    fullName: '',
    idNumber: ''
  });
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [showPortfolioModal, setShowPortfolioModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  const [settingsForm, setSettingsForm] = useState({
    notifications: true,
    security: true,
    theme: 'dark'
  });

  const startCamera = async (step: 'id_front' | 'id_back' | 'selfie' = 'id_front') => {
    setScanStep(step);
    try {
      const facingMode = step === 'selfie' ? 'user' : 'environment';
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsScanning(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      toast.error(t('camera_permission'));
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsScanning(false);
  };

  const captureImage = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImages(prev => ({ ...prev, [scanStep]: dataUrl }));
        
        if (scanStep === 'id_front') setScanStep('id_back');
        else if (scanStep === 'id_back') setScanStep('selfie');
        else {
          stopCamera();
          toast.success(t('scan_success'));
        }
      }
    }
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const handleKycSubmit = () => {
    setKycStatus('pending');
    setShowKycModal(false);
    setKycForm({ fullName: '', idNumber: '' });
    setCapturedImages({});
    toast.success(t('kyc_pending'));
    setTimeout(() => {
      setKycStatus('verified');
      toast.success(t('kyc_verified'));
    }, 5000);
  };

  const handleEditSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateProfile(editForm);
    setShowEditModal(false);
  };

  const handleSettingsSubmit = (e: FormEvent) => {
    e.preventDefault();
    setShowSettingsModal(false);
  };

  return (
    <div className="min-h-screen bg-[#0a192f] pb-32 relative">
      <div className="bg-[#112240] pt-12 pb-8 px-6 border-b border-[#233554] text-center relative">
        <button 
          onClick={() => setShowEditModal(true)}
          className="absolute top-6 right-6 text-[#8892b0] hover:text-[#64ffda] transition-colors"
        >
          <Edit3 size={20} />
        </button>

        <div className="w-24 h-24 bg-[#233554] rounded-full mx-auto mb-4 border-2 border-[#64ffda] flex items-center justify-center text-3xl font-bold text-[#ccd6f6]">
          {user?.name?.charAt(0) || 'U'}
        </div>
        <h1 className="text-2xl font-bold text-[#ccd6f6]">{user?.name}</h1>
        <p className="text-[#8892b0] text-sm mt-1">{user?.email}</p>
        
        <button 
          onClick={() => kycStatus === 'unverified' && setShowKycModal(true)}
          className={`flex items-center justify-center gap-1 mt-4 mx-auto px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            kycStatus === 'verified' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 
            kycStatus === 'pending' ? 'bg-yellow-500/10 text-yellow-500' : 
            'bg-red-500/10 text-red-500 hover:bg-red-500/20'
          }`}
        >
          {kycStatus === 'verified' && <ShieldCheck size={16} />}
          {kycStatus === 'pending' && <ShieldAlert size={16} />}
          {kycStatus === 'unverified' && <ShieldAlert size={16} />}
          
          {kycStatus === 'verified' ? t('kyc_verified') : 
           kycStatus === 'pending' ? t('kyc_pending') : 
           t('kyc_unverified')}
        </button>
      </div>

      <div className="max-w-md mx-auto px-4 py-8 space-y-6">
        {/* Portfolio Section */}
        <button 
          onClick={() => setShowPortfolioModal(true)}
          className="w-full bg-[#112240] rounded-2xl border border-[#233554] p-5 flex items-center justify-between hover:bg-[#233554] transition-colors text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#64ffda]/10 rounded-xl flex items-center justify-center text-[#64ffda]">
              <Briefcase size={24} />
            </div>
            <div>
              <h2 className="text-[#ccd6f6] font-semibold">{t('my_portfolio')}</h2>
              <p className="text-[#8892b0] text-sm">{user?.sharesCount} {t('shares_in_properties')}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[#64ffda] font-bold text-xl">$1,500</div>
            <div className="text-[#8892b0] text-xs">+12.5% ROI</div>
          </div>
        </button>

        <div className="bg-[#112240] rounded-2xl border border-[#233554] overflow-hidden">
          <div className="p-4 border-b border-[#233554] flex items-center justify-between">
            <div className="flex items-center gap-3 text-[#ccd6f6]">
              <Globe size={20} className="text-[#8892b0]" />
              <span className="font-medium">{t('language')}</span>
            </div>
            <div className="flex bg-[#0a192f] rounded-lg p-1 border border-[#233554]">
              {['uz', 'ru', 'en'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => changeLanguage(lang)}
                  className={`px-3 py-1 text-sm font-medium rounded-md uppercase transition-colors ${
                    i18n.language === lang
                      ? 'bg-[#64ffda] text-[#0a192f]'
                      : 'text-[#8892b0] hover:text-[#ccd6f6]'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
          
          <button 
            onClick={() => setShowSettingsModal(true)}
            className="w-full p-4 border-b border-[#233554] flex items-center gap-3 text-[#ccd6f6] hover:bg-[#233554] transition-colors text-left"
          >
            <Settings size={20} className="text-[#8892b0]" />
            <span className="font-medium">{t('settings')}</span>
          </button>
          
          <button onClick={logout} className="w-full p-4 flex items-center gap-3 text-[#ff6464] hover:bg-[#233554] transition-colors text-left">
            <LogOut size={20} />
            <span className="font-medium">{t('logout')}</span>
          </button>
        </div>
      </div>

      {/* Portfolio Modal */}
      {showPortfolioModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a192f]/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#112240] border border-[#233554] rounded-2xl p-6 max-w-md w-full shadow-2xl max-h-[80vh] overflow-y-auto custom-scrollbar"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-[#ccd6f6]">{t('my_portfolio')}</h2>
              <button onClick={() => setShowPortfolioModal(false)} className="text-[#8892b0] hover:text-[#ccd6f6]">✕</button>
            </div>
            
            <div className="space-y-4">
              {user?.portfolio.map((item) => (
                <div key={item.id} className="bg-[#0a192f] border border-[#233554] rounded-xl p-4 space-y-2">
                  <h3 className="text-[#ccd6f6] font-semibold">{item.title}</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-[#8892b0] text-xs">{t('region')}</p>
                      <p className="text-[#ccd6f6]">{t(item.region)}</p>
                    </div>
                    <div>
                      <p className="text-[#8892b0] text-xs">{t('exact_location')}</p>
                      <p className="text-[#ccd6f6]">{item.location}</p>
                    </div>
                    <div>
                      <p className="text-[#8892b0] text-xs">{t('area_owned')}</p>
                      <p className="text-[#64ffda] font-medium">{item.areaOwned} m²</p>
                    </div>
                    <div>
                      <p className="text-[#8892b0] text-xs">{t('total_value')}</p>
                      <p className="text-[#64ffda] font-medium">${item.totalValue.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#233554] flex justify-between items-center">
                    <span className="text-[#8892b0] text-xs">ROI</span>
                    <span className="text-[#64ffda] text-xs font-bold">+{item.roi}%</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a192f]/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#112240] border border-[#233554] rounded-2xl p-6 max-w-sm w-full shadow-2xl"
          >
            <h2 className="text-xl font-bold text-[#ccd6f6] mb-6">{t('settings')}</h2>
            
            <form onSubmit={handleSettingsSubmit} className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-[#8892b0]" size={20} />
                  <span className="text-[#ccd6f6]">{t('notifications')}</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setSettingsForm({...settingsForm, notifications: !settingsForm.notifications})}
                  className={`w-12 h-6 rounded-full transition-colors relative ${settingsForm.notifications ? 'bg-[#64ffda]' : 'bg-[#233554]'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settingsForm.notifications ? 'left-7' : 'left-1'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="text-[#8892b0]" size={20} />
                  <span className="text-[#ccd6f6]">{t('security')}</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setSettingsForm({...settingsForm, security: !settingsForm.security})}
                  className={`w-12 h-6 rounded-full transition-colors relative ${settingsForm.security ? 'bg-[#64ffda]' : 'bg-[#233554]'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settingsForm.security ? 'left-7' : 'left-1'}`} />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Edit3 className="text-[#8892b0]" size={20} />
                  <span className="text-[#ccd6f6]">{t('theme')}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    type="button"
                    onClick={() => setSettingsForm({...settingsForm, theme: 'light'})}
                    className={`py-2 rounded-xl border transition-colors ${settingsForm.theme === 'light' ? 'bg-[#64ffda] text-[#0a192f] border-[#64ffda]' : 'bg-[#0a192f] text-[#8892b0] border-[#233554]'}`}
                  >
                    {t('light')}
                  </button>
                  <button 
                    type="button"
                    onClick={() => setSettingsForm({...settingsForm, theme: 'dark'})}
                    className={`py-2 rounded-xl border transition-colors ${settingsForm.theme === 'dark' ? 'bg-[#64ffda] text-[#0a192f] border-[#64ffda]' : 'bg-[#0a192f] text-[#8892b0] border-[#233554]'}`}
                  >
                    {t('dark')}
                  </button>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button 
                  type="button"
                  onClick={() => setShowSettingsModal(false)}
                  className="flex-1 py-2.5 rounded-full font-medium text-[#ccd6f6] bg-[#233554] hover:bg-[#233554]/80 transition-colors"
                >
                  {t('cancel')}
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2.5 rounded-full font-medium text-[#0a192f] bg-[#64ffda] hover:bg-[#52e0c4] transition-colors"
                >
                  {t('save')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a192f]/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#112240] border border-[#233554] rounded-2xl p-6 max-w-sm w-full shadow-2xl"
          >
            <h2 className="text-xl font-bold text-[#ccd6f6] mb-6">{t('edit_profile')}</h2>
            
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-[#8892b0] text-sm mb-1">{t('name')}</label>
                <input 
                  type="text" 
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full bg-[#0a192f] border border-[#233554] rounded-xl px-4 py-2.5 text-[#ccd6f6] focus:outline-none focus:border-[#64ffda]"
                />
              </div>
              <div>
                <label className="block text-[#8892b0] text-sm mb-1">{t('email')}</label>
                <input 
                  type="email" 
                  value={editForm.email}
                  onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  className="w-full bg-[#0a192f] border border-[#233554] rounded-xl px-4 py-2.5 text-[#ccd6f6] focus:outline-none focus:border-[#64ffda]"
                />
              </div>
              <div>
                <label className="block text-[#8892b0] text-sm mb-1">{t('phone')}</label>
                <input 
                  type="text" 
                  value={editForm.phone}
                  onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                  className="w-full bg-[#0a192f] border border-[#233554] rounded-xl px-4 py-2.5 text-[#ccd6f6] focus:outline-none focus:border-[#64ffda]"
                />
              </div>

              <div className="flex gap-3 mt-6">
                <button 
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 py-2.5 rounded-full font-medium text-[#ccd6f6] bg-[#233554] hover:bg-[#233554]/80 transition-colors"
                >
                  {t('cancel')}
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2.5 rounded-full font-medium text-[#0a192f] bg-[#64ffda] hover:bg-[#52e0c4] transition-colors"
                >
                  {t('save')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* KYC Modal */}
      <AnimatePresence>
        {showKycModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a192f]/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#112240] border border-[#233554] rounded-3xl p-6 max-w-md w-full shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar"
            >
              <button 
                onClick={() => { setShowKycModal(false); stopCamera(); }}
                className="absolute top-4 right-4 p-2 text-[#8892b0] hover:text-[#ccd6f6] hover:bg-[#233554] rounded-full transition-colors z-10"
              >
                <X size={20} />
              </button>

              <h2 className="text-xl font-bold text-[#ccd6f6] mb-2">{t('kyc_title')}</h2>
              <p className="text-[#8892b0] text-sm mb-6">
                {t('kyc_desc')}
              </p>
              
              {!isScanning ? (
                <div className="space-y-4 mb-6">
                  {/* Manual Input Fields */}
                  <div className="space-y-3 p-4 bg-[#0a192f] rounded-2xl border border-[#233554]">
                    <div>
                      <label className="block text-[#8892b0] text-xs mb-1 uppercase tracking-wider font-semibold">{t('full_name')}</label>
                      <input 
                        type="text" 
                        placeholder={t('enter_full_name')}
                        value={kycForm.fullName}
                        onChange={(e) => setKycForm({...kycForm, fullName: e.target.value})}
                        className="w-full bg-[#112240] border border-[#233554] rounded-xl px-4 py-2.5 text-[#ccd6f6] text-sm focus:outline-none focus:border-[#64ffda] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[#8892b0] text-xs mb-1 uppercase tracking-wider font-semibold">{t('id_number')}</label>
                      <input 
                        type="text" 
                        placeholder={t('enter_id_number')}
                        value={kycForm.idNumber}
                        onChange={(e) => setKycForm({...kycForm, idNumber: e.target.value})}
                        className="w-full bg-[#112240] border border-[#233554] rounded-xl px-4 py-2.5 text-[#ccd6f6] text-sm focus:outline-none focus:border-[#64ffda] transition-colors"
                      />
                    </div>
                  </div>

                  <button 
                    onClick={() => startCamera('id_front')}
                    className={`w-full flex items-center gap-3 p-4 bg-[#0a192f] rounded-2xl border transition-colors text-left ${capturedImages.id_front ? 'border-[#64ffda]/50' : 'border-[#233554] hover:border-[#64ffda]/30'}`}
                  >
                    <FileText className={capturedImages.id_front ? 'text-[#64ffda]' : 'text-[#8892b0]'} size={24} />
                    <div className="flex-1">
                      <div className="text-[#ccd6f6] font-medium text-sm">{t('passport_id')}</div>
                      <div className="text-[#8892b0] text-xs">{capturedImages.id_front ? t('verified') : t('upload_id')}</div>
                    </div>
                    {capturedImages.id_front && <CheckCircle size={18} className="text-[#64ffda]" />}
                  </button>
                  
                  <button 
                    onClick={() => startCamera('selfie')}
                    className={`w-full flex items-center gap-3 p-4 bg-[#0a192f] rounded-2xl border transition-colors text-left ${capturedImages.selfie ? 'border-[#64ffda]/50' : 'border-[#233554] hover:border-[#64ffda]/30'}`}
                  >
                    <Camera className={capturedImages.selfie ? 'text-[#64ffda]' : 'text-[#8892b0]'} size={24} />
                    <div className="flex-1">
                      <div className="text-[#ccd6f6] font-medium text-sm">{t('selfie_verification')}</div>
                      <div className="text-[#8892b0] text-xs">{capturedImages.selfie ? t('verified') : t('take_selfie')}</div>
                    </div>
                    {capturedImages.selfie && <CheckCircle size={18} className="text-[#64ffda]" />}
                  </button>

                  <button 
                    onClick={() => startCamera('id_front')}
                    className="w-full py-4 rounded-2xl bg-[#64ffda]/10 text-[#64ffda] border border-[#64ffda]/30 flex items-center justify-center gap-3 font-bold hover:bg-[#64ffda]/20 transition-all"
                  >
                    <Scan size={20} />
                    {t('scan_id')}
                  </button>
                </div>
              ) : (
                <div className="space-y-4 mb-6">
                  <div className="relative aspect-[4/3] bg-black rounded-2xl overflow-hidden border-2 border-[#64ffda]">
                    <video 
                      ref={videoRef} 
                      autoPlay 
                      playsInline 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 border-2 border-[#64ffda]/30 pointer-events-none flex items-center justify-center">
                      <div className="w-4/5 h-3/5 border-2 border-dashed border-[#64ffda] rounded-lg" />
                    </div>
                    <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded-full text-[10px] font-bold text-[#64ffda] uppercase tracking-wider">
                      {scanStep.replace('_', ' ')}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button 
                      onClick={stopCamera}
                      className="flex-1 py-3 rounded-xl bg-[#233554] text-[#ccd6f6] font-medium"
                    >
                      {t('cancel')}
                    </button>
                    <button 
                      onClick={captureImage}
                      className="flex-1 py-3 rounded-xl bg-[#64ffda] text-[#0a192f] font-bold flex items-center justify-center gap-2"
                    >
                      <Camera size={18} />
                      {t('capture')}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button 
                  onClick={() => { setShowKycModal(false); stopCamera(); }}
                  className="flex-1 py-3 rounded-full font-medium text-[#ccd6f6] bg-[#233554] hover:bg-[#233554]/80 transition-colors"
                >
                  {t('cancel')}
                </button>
                <button 
                  onClick={handleKycSubmit}
                  disabled={!(capturedImages.selfie || (kycForm.fullName && kycForm.idNumber))}
                  className={`flex-1 py-3 rounded-full font-bold transition-all flex items-center justify-center gap-2 ${
                    (capturedImages.selfie || (kycForm.fullName && kycForm.idNumber)) ? 'bg-[#64ffda] text-[#0a192f]' : 'bg-[#233554] text-[#8892b0] cursor-not-allowed'
                  }`}
                >
                  <CheckCircle size={18} />
                  {t('save')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
