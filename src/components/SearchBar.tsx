import { useState, useEffect, ChangeEvent } from 'react';
import { Search, SlidersHorizontal, ChevronDown, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface SearchBarProps {
  onSearchChange?: (query: string) => void;
  onPriceChange?: (price: string) => void;
  onTypeChange?: (type: string) => void;
  onRegionChange?: (region: string) => void;
  onDistrictChange?: (district: string) => void;
  onAreaChange?: (area: string) => void;
}

export default function SearchBar({ onSearchChange, onPriceChange, onTypeChange, onRegionChange, onDistrictChange, onAreaChange }: SearchBarProps) {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [selectedPrice, setSelectedPrice] = useState<string>('price');
  const [selectedType, setSelectedType] = useState<string>('property_type');
  const [selectedRegion, setSelectedRegion] = useState<string>('region');
  const [selectedArea, setSelectedArea] = useState<string>('area');
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [expandedRegion, setExpandedRegion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFilter = (filter: string) => {
    setActiveFilter(activeFilter === filter ? null : filter);
  };

  const handlePriceSelect = (priceKey: string) => {
    setSelectedPrice(priceKey);
    setActiveFilter(null);
    if (onPriceChange) onPriceChange(priceKey);
  };

  const handleTypeSelect = (typeKey: string) => {
    setSelectedType(typeKey);
    setActiveFilter(null);
    if (onTypeChange) onTypeChange(typeKey);
  };

  const handleAreaSelect = (areaKey: string) => {
    setSelectedArea(areaKey);
    setActiveFilter(null);
    if (onAreaChange) onAreaChange(areaKey);
  };

  const handleRegionSelect = (regionKey: string) => {
    setSelectedRegion(regionKey);
    setSelectedDistrict(null);
    setActiveFilter(null);
    if (onRegionChange) onRegionChange(regionKey);
    if (onDistrictChange) onDistrictChange('all');
  };

  const handleDistrictSelect = (regionKey: string, district: string) => {
    setSelectedRegion(regionKey);
    setSelectedDistrict(district);
    setActiveFilter(null);
    if (onRegionChange) onRegionChange(regionKey);
    if (onDistrictChange) onDistrictChange(district);
  };

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (onSearchChange) onSearchChange(query);
  };

  const regionsData: Record<string, string[]> = {
    tashkent: ['Yunusobod', 'Chilonzor', 'Mirzo Ulugbek', 'Shayxontohur', 'Yashnobod', 'Mirobod', 'Yakkasaroy', 'Sergeli', 'Olmazor', 'Uchtepa', 'Bektemir', 'Yangihayot'],
    samarkand: ['Samarqand shahar', 'Urgut', 'Kattaqo‘rg‘on', 'Toyloq', 'Jomboy'],
    bukhara: ['Buxoro shahar', 'G‘ijduvon', 'Kogon', 'Romitan', 'Vobkent'],
    andijan: ['Andijon shahar', 'Asaka', 'Shahrixon', 'Xo‘jaobod', 'Baliqchi'],
    fergana: ['Farg‘ona shahar', 'Marg‘ilon', 'Qo‘qon', 'Rishton', 'Oltiariq'],
    namangan: ['Namangan shahar', 'Chust', 'Kosonsoy', 'To‘raqo‘rg‘on', 'Uychi'],
    kashkadarya: ['Qarshi shahar', 'Shahrisabz', 'Kitob', 'Koson', 'Qamashi'],
    surkhandarya: ['Termiz shahar', 'Denov', 'Sherobod', 'Boysun', 'Sariosiyo'],
    navoi: ['Navoiy shahar', 'Zarafshon', 'Karmana', 'Xatirchi', 'Nurota'],
    jizzakh: ['Jizzax shahar', 'Zomin', 'G‘allaorol', 'Paxtakor', 'Forish'],
    syrdarya: ['Guliston shahar', 'Yangiyer', 'Sirdaryo', 'Boyovut', 'Xovos'],
    khorezm: ['Urganch shahar', 'Xiva', 'Xonqa', 'Qo‘shko‘pir', 'Shovot'],
    karakalpakstan: ['Nukus shahar', 'Qo‘ng‘irot', 'Beruniy', 'To‘rtko‘l', 'Amudaryo']
  };

  return (
    <div className="sticky top-0 z-40 bg-[#0a192f]/90 backdrop-blur-md pt-6 pb-4 px-4 border-b border-[#233554]">
      <div className="max-w-md mx-auto space-y-4">
        {/* Main Search Input */}
        <div className="relative flex items-center">
          <div className="absolute left-4 text-[#8892b0]">
            <Search size={20} />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder={t('search_placeholder')}
            className="w-full bg-[#112240] text-[#ccd6f6] placeholder-[#8892b0] rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#64ffda] transition-all border border-[#233554]"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <button 
            onClick={() => toggleFilter('price')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors whitespace-nowrap ${
              activeFilter === 'price' || selectedPrice !== 'price'
                ? 'bg-[#64ffda] text-[#0a192f] border-[#64ffda]' 
                : 'bg-[#112240] hover:bg-[#233554] text-[#ccd6f6] border-[#233554]'
            }`}
          >
            <SlidersHorizontal size={16} />
            <span>{t(selectedPrice)}</span>
            <ChevronDown size={14} className={activeFilter === 'price' ? 'rotate-180 transition-transform' : 'transition-transform'} />
          </button>
          
          <button 
            onClick={() => toggleFilter('type')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors whitespace-nowrap ${
              activeFilter === 'type' || selectedType !== 'property_type'
                ? 'bg-[#64ffda] text-[#0a192f] border-[#64ffda]' 
                : 'bg-[#112240] hover:bg-[#233554] text-[#ccd6f6] border-[#233554]'
            }`}
          >
            <span>{t(selectedType)}</span>
            <ChevronDown size={14} className={activeFilter === 'type' ? 'rotate-180 transition-transform' : 'transition-transform'} />
          </button>

          <button 
            onClick={() => toggleFilter('area')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors whitespace-nowrap ${
              activeFilter === 'area' || selectedArea !== 'area'
                ? 'bg-[#64ffda] text-[#0a192f] border-[#64ffda]' 
                : 'bg-[#112240] hover:bg-[#233554] text-[#ccd6f6] border-[#233554]'
            }`}
          >
            <span>{t(selectedArea)}</span>
            <ChevronDown size={14} className={activeFilter === 'area' ? 'rotate-180 transition-transform' : 'transition-transform'} />
          </button>

          <button 
            onClick={() => toggleFilter('region')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors whitespace-nowrap ${
              activeFilter === 'region' || selectedRegion !== 'region'
                ? 'bg-[#64ffda] text-[#0a192f] border-[#64ffda]' 
                : 'bg-[#112240] hover:bg-[#233554] text-[#ccd6f6] border-[#233554]'
            }`}
          >
            <MapPin size={16} />
            <span>{selectedDistrict && selectedDistrict !== 'all' ? selectedDistrict : t(selectedRegion)}</span>
            <ChevronDown size={14} className={activeFilter === 'region' ? 'rotate-180 transition-transform' : 'transition-transform'} />
          </button>
        </div>

        {/* Filter Dropdowns */}
        {activeFilter === 'price' && (
          <div className="absolute top-full left-4 right-4 mt-2 bg-[#112240] border border-[#233554] rounded-2xl p-4 shadow-xl z-50">
            <div className="space-y-2">
              <button onClick={() => handlePriceSelect('any_price')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedPrice === 'any_price' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('any_price')}</button>
              <button onClick={() => handlePriceSelect('price_100_500')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedPrice === 'price_100_500' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('price_100_500')}</button>
              <button onClick={() => handlePriceSelect('price_500_1000')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedPrice === 'price_500_1000' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('price_500_1000')}</button>
              <button onClick={() => handlePriceSelect('price_1000_5000')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedPrice === 'price_1000_5000' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('price_1000_5000')}</button>
              <button onClick={() => handlePriceSelect('price_over_5000')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedPrice === 'price_over_5000' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('price_over_5000')}</button>
            </div>
          </div>
        )}

        {activeFilter === 'type' && (
          <div className="absolute top-full left-4 right-4 mt-2 bg-[#112240] border border-[#233554] rounded-2xl p-4 shadow-xl z-50">
            <div className="space-y-2">
              <button onClick={() => handleTypeSelect('all_types')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedType === 'all_types' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('all_types')}</button>
              <button onClick={() => handleTypeSelect('apartment')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedType === 'apartment' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('apartment')}</button>
              <button onClick={() => handleTypeSelect('house')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedType === 'house' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('house')}</button>
              <button onClick={() => handleTypeSelect('commercial')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedType === 'commercial' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('commercial')}</button>
            </div>
          </div>
        )}

        {activeFilter === 'area' && (
          <div className="absolute top-full left-4 right-4 mt-2 bg-[#112240] border border-[#233554] rounded-2xl p-4 shadow-xl z-50">
            <div className="space-y-2">
              <button onClick={() => handleAreaSelect('any_area')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedArea === 'any_area' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('any_area')}</button>
              <button onClick={() => handleAreaSelect('5_to_10')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedArea === '5_to_10' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('5_to_10')}</button>
              <button onClick={() => handleAreaSelect('10_to_20')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedArea === '10_to_20' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('10_to_20')}</button>
              <button onClick={() => handleAreaSelect('20_to_50')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedArea === '20_to_50' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('20_to_50')}</button>
              <button onClick={() => handleAreaSelect('50_to_100')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedArea === '50_to_100' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('50_to_100')}</button>
              <button onClick={() => handleAreaSelect('100_to_200')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedArea === '100_to_200' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('100_to_200')}</button>
              <button onClick={() => handleAreaSelect('over_200')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedArea === 'over_200' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}>{t('over_200')}</button>
            </div>
          </div>
        )}

        {activeFilter === 'region' && (
          <div className="absolute top-full left-4 right-4 mt-2 bg-[#112240] border border-[#233554] rounded-2xl p-4 shadow-xl z-50 max-h-80 overflow-y-auto custom-scrollbar">
            <div className="space-y-1">
              <button 
                onClick={() => handleRegionSelect('all_regions')} 
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedRegion === 'all_regions' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}
              >
                {t('all_regions')}
              </button>
              
              {Object.entries(regionsData).map(([regionKey, districts]) => (
                <div key={regionKey} className="flex flex-col">
                  <button 
                    onClick={() => setExpandedRegion(expandedRegion === regionKey ? null : regionKey)} 
                    className={`w-full flex justify-between items-center px-4 py-2 rounded-lg transition-colors ${selectedRegion === regionKey && !selectedDistrict ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#ccd6f6] hover:bg-[#233554]'}`}
                  >
                    <span>{t(regionKey)}</span>
                    <ChevronDown size={14} className={`transition-transform ${expandedRegion === regionKey ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {expandedRegion === regionKey && (
                    <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-[#233554] ml-6 mt-1 mb-2">
                      <button 
                        onClick={() => handleDistrictSelect(regionKey, 'all')}
                        className={`w-full text-left px-4 py-2 text-sm rounded-lg transition-colors ${selectedRegion === regionKey && selectedDistrict === 'all' ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#8892b0] hover:text-[#ccd6f6] hover:bg-[#233554]'}`}
                      >
                        {t('all_districts')}
                      </button>
                      {districts.map(district => (
                        <button 
                          key={district}
                          onClick={() => handleDistrictSelect(regionKey, district)}
                          className={`w-full text-left px-4 py-2 text-sm rounded-lg transition-colors ${selectedDistrict === district ? 'bg-[#64ffda]/10 text-[#64ffda]' : 'text-[#8892b0] hover:text-[#ccd6f6] hover:bg-[#233554]'}`}
                        >
                          {district}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
