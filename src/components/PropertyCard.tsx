import React, { useState } from 'react';
import { MapPin, TrendingUp, DollarSign, CheckCircle2, ChevronLeft, ChevronRight, X, FileText, Phone, User, Maximize } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';

interface PropertyProps {
  id: string;
  title: string;
  location: string;
  images: string[];
  totalValue: number;
  sharePrice: number;
  availableShares: number;
  roi: number;
  type: string;
  area?: number;
  owner?: { name: string; phone: string; photo: string };
  documents?: { cadastre: boolean; ownership: boolean };
}

export default function PropertyCard({
  title,
  location,
  images,
  totalValue,
  sharePrice,
  availableShares,
  roi,
  type,
  area,
  owner,
  documents,
}: PropertyProps) {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleBook = () => {
    setIsBooked(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsBooked(false);
    }, 2000);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-[#112240] rounded-2xl overflow-hidden border border-[#233554] hover:border-[#64ffda]/50 transition-colors group cursor-pointer"
      >
        <div className="relative h-48 w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              src={images[currentImageIndex]}
              alt={`${title} - ${currentImageIndex + 1}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-[#0a192f]/60 backdrop-blur-sm text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#64ffda] hover:text-[#0a192f]"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-[#0a192f]/60 backdrop-blur-sm text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#64ffda] hover:text-[#0a192f]"
              >
                <ChevronRight size={20} />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      idx === currentImageIndex ? 'bg-[#64ffda] w-3' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          <div className="absolute top-3 left-3 bg-[#0a192f]/80 backdrop-blur-sm text-[#64ffda] text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider">
            {t(type.toLowerCase())}
          </div>
          <div className="absolute bottom-3 right-3 bg-[#64ffda] text-[#0a192f] text-sm font-bold px-4 py-2 rounded-full shadow-lg">
            ${sharePrice.toLocaleString()} / {t('share_price')}
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-xl font-semibold text-[#ccd6f6] mb-2 line-clamp-1">{title}</h3>
          <div className="flex items-center text-[#8892b0] text-sm mb-4">
            <MapPin size={16} className="mr-1.5 text-[#64ffda]" />
            <span className="truncate">{location}</span>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-[#0a192f] p-3 rounded-xl border border-[#233554]">
              <div className="flex items-center text-[#8892b0] text-[10px] mb-1 uppercase tracking-wider">
                <TrendingUp size={12} className="mr-1" />
                {t('roi')}
              </div>
              <div className="text-[#64ffda] font-bold text-sm">{roi}%</div>
            </div>
            <div className="bg-[#0a192f] p-3 rounded-xl border border-[#233554]">
              <div className="flex items-center text-[#8892b0] text-[10px] mb-1 uppercase tracking-wider">
                <DollarSign size={12} className="mr-1" />
                {t('total_value')}
              </div>
              <div className="text-[#ccd6f6] font-bold text-sm">${(totalValue / 1000).toFixed(0)}k</div>
            </div>
            {area && (
              <div className="bg-[#0a192f] p-3 rounded-xl border border-[#233554]">
                <div className="flex items-center text-[#8892b0] text-[10px] mb-1 uppercase tracking-wider">
                  <Maximize size={12} className="mr-1" />
                  {t('area')}
                </div>
                <div className="text-[#ccd6f6] font-bold text-sm">{area} m²</div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-[#8892b0]">
              <span className="text-[#ccd6f6] font-medium">{availableShares}</span> {t('available_shares')}
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[#64ffda] hover:bg-[#52e0c4] text-[#0a192f] font-semibold py-2 px-5 rounded-full transition-colors text-sm"
            >
              {t('invest_now')}
            </button>
          </div>

          {/* Owner & Documents Section */}
          {(owner || documents) && (
            <div className="pt-4 border-t border-[#233554]">
              {owner && (
                <div className="flex items-center gap-3 mb-3">
                  <img src={owner.photo} alt={owner.name} className="w-10 h-10 rounded-full object-cover border border-[#64ffda]" referrerPolicy="no-referrer" />
                  <div>
                    <div className="flex items-center gap-1">
                      <User size={12} className="text-[#8892b0]" />
                      <p className="text-[#ccd6f6] text-sm font-medium">{owner.name}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone size={12} className="text-[#8892b0]" />
                      <p className="text-[#8892b0] text-xs">{owner.phone}</p>
                    </div>
                  </div>
                </div>
              )}
              {documents && (
                <div className="flex flex-wrap gap-2">
                  {documents.cadastre && (
                    <span className="flex items-center gap-1 text-[10px] bg-[#64ffda]/10 text-[#64ffda] px-2 py-1 rounded-full border border-[#64ffda]/20">
                      <FileText size={12} /> {t('cadastre_doc')} <CheckCircle2 size={12} />
                    </span>
                  )}
                  {documents.ownership && (
                    <span className="flex items-center gap-1 text-[10px] bg-[#64ffda]/10 text-[#64ffda] px-2 py-1 rounded-full border border-[#64ffda]/20">
                      <FileText size={12} /> {t('ownership_doc')} <CheckCircle2 size={12} />
                    </span>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>

      {/* Booking Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a192f]/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#112240] border border-[#233554] rounded-2xl p-6 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {!isBooked ? (
                <>
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold text-[#ccd6f6]">{title}</h2>
                    <button 
                      onClick={() => setIsModalOpen(false)}
                      className="p-1 text-[#8892b0] hover:text-[#64ffda] transition-colors"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  {/* Modal Image Gallery */}
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    <div className="col-span-2 h-48 rounded-xl overflow-hidden">
                      <img 
                        src={images[0]} 
                        alt={title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {images.slice(1).map((img, idx) => (
                      <div key={idx} className="h-24 rounded-xl overflow-hidden">
                        <img 
                          src={img} 
                          alt={`${title} view ${idx + 2}`} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="bg-[#0a192f] p-4 rounded-xl border border-[#233554] mb-6 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[#8892b0]">{t('location')}</span>
                      <span className="text-[#ccd6f6] text-sm text-right">{location}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8892b0]">{t('share_price')}</span>
                      <span className="text-[#64ffda] font-bold text-lg">${sharePrice}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8892b0]">{t('roi')}</span>
                      <span className="text-[#ccd6f6] font-bold">{roi}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8892b0]">{t('available_shares')}</span>
                      <span className="text-[#ccd6f6] font-bold">{availableShares}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 py-3 rounded-full font-medium text-[#ccd6f6] bg-[#233554] hover:bg-[#233554]/80 transition-colors"
                    >
                      {t('cancel')}
                    </button>
                    <button 
                      onClick={handleBook}
                      className="flex-1 py-3 rounded-full font-medium text-[#0a192f] bg-[#64ffda] hover:bg-[#52e0c4] transition-colors"
                    >
                      {t('book_today')}
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-[#64ffda]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} className="text-[#64ffda]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#ccd6f6] mb-2">{t('success_booked')}</h3>
                  <p className="text-[#8892b0] mb-8">{t('booking_confirmed_desc')}</p>
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="w-full py-3 rounded-full font-medium text-[#0a192f] bg-[#64ffda] hover:bg-[#52e0c4] transition-colors"
                  >
                    {t('close')}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
