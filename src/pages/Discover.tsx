import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import MapViewButton from '../components/MapViewButton';

// Mock data representing scraped listings from OLX/Uybor
const mockProperties = [
  {
    id: '1',
    title: 'Tashkent City Premium Apartment',
    location: 'Tashkent City, Shaykhontohur',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556912172-45b7ee98142a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 150000,
    sharePrice: 100,
    availableShares: 500,
    roi: 12.5,
    area: 85,
    type: 'Apartment',
    region: 'tashkent',
    district: 'Shayxontohur',
    owner: { name: 'Ali Valiyev', phone: '+998 90 123 45 67', photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '2',
    title: 'Samarkand Historic Center Villa',
    location: 'Registan Square, Samarkand',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687931-ceeb66d11314?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 250000,
    sharePrice: 200,
    availableShares: 800,
    roi: 15.0,
    area: 250,
    type: 'House',
    region: 'samarkand',
    district: 'Samarqand shahar',
    owner: { name: 'Zarina Rustamova', phone: '+998 93 987 65 43', photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '3',
    title: 'Bukhara Boutique Hotel Share',
    location: 'Old City, Bukhara',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 500000,
    sharePrice: 500,
    availableShares: 200,
    roi: 18.2,
    area: 450,
    type: 'Commercial',
    region: 'bukhara',
    district: 'Buxoro shahar',
    owner: { name: 'Buxoro Invest MChJ', phone: '+998 71 200 00 00', photo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '4',
    title: 'Yunusabad Modern Flat',
    location: 'Yunusabad District, Tashkent',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1565183997392-2f6b4cf72877?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 80000,
    sharePrice: 50,
    availableShares: 1000,
    roi: 10.5,
    area: 65,
    type: 'Apartment',
    region: 'tashkent',
    district: 'Yunusobod',
    owner: { name: 'Dilshod Karimov', phone: '+998 97 111 22 33', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '5',
    title: 'Andijon Markazidagi Kvartira',
    location: 'Andijon shahar',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556912173-3814108f3cd4?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 45000,
    sharePrice: 100,
    availableShares: 450,
    roi: 14.0,
    area: 55,
    type: 'Apartment',
    region: 'andijan',
    district: 'Andijon shahar',
    owner: { name: 'Sardorbek Aliyev', phone: '+998 99 444 55 66', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '6',
    title: 'Farg\'ona Eko-Kvartira',
    location: 'Farg\'ona shahar markazi',
    images: [
      'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556912172-45b7ee98142a?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 55000,
    sharePrice: 150,
    availableShares: 366,
    roi: 11.5,
    area: 70,
    type: 'Apartment',
    region: 'fergana',
    district: 'Farg‘ona shahar',
    owner: { name: 'Nodira Umarova', phone: '+998 90 777 88 99', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '7',
    title: 'Namangan Smart Flat',
    location: 'Namangan shahar',
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1565183997392-2f6b4cf72877?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 48000,
    sharePrice: 120,
    availableShares: 400,
    roi: 13.2,
    area: 60,
    type: 'Apartment',
    region: 'namangan',
    district: 'Namangan shahar',
    owner: { name: 'Aziz Mahmudov', phone: '+998 94 123 98 76', photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '8',
    title: 'Navoiy Oasis Apartment',
    location: 'Navoiy shahar',
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556912173-3814108f3cd4?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 60000,
    sharePrice: 200,
    availableShares: 300,
    roi: 10.0,
    area: 80,
    type: 'Apartment',
    region: 'navoi',
    district: 'Navoiy shahar',
    owner: { name: 'Malika Qosimova', phone: '+998 93 555 44 33', photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '9',
    title: 'Xorazm Heritage Apartment',
    location: 'Urganch shahar',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556912172-45b7ee98142a?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 40000,
    sharePrice: 100,
    availableShares: 400,
    roi: 15.5,
    area: 50,
    type: 'Apartment',
    region: 'khorezm',
    district: 'Urganch shahar',
    owner: { name: 'Sanjar Xolmatov', phone: '+998 97 222 11 00', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '10',
    title: 'Jizzax Zamonaviy Kvartira',
    location: 'Jizzax shahar',
    images: [
      'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1565183997392-2f6b4cf72877?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 42000,
    sharePrice: 100,
    availableShares: 420,
    roi: 12.8,
    area: 58,
    type: 'Apartment',
    region: 'jizzakh',
    district: 'Jizzax shahar',
    owner: { name: 'Gulnora Ismoilova', phone: '+998 90 888 77 66', photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '11',
    title: 'Qashqadaryo Comfort Flat',
    location: 'Qarshi shahar',
    images: [
      'https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 50000,
    sharePrice: 250,
    availableShares: 200,
    roi: 11.2,
    area: 68,
    type: 'Apartment',
    region: 'kashkadarya',
    district: 'Qarshi shahar',
    owner: { name: 'Botir Tursunov', phone: '+998 99 333 22 11', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '12',
    title: 'Surxondaryo Sun Apartment',
    location: 'Termiz shahar',
    images: [
      'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 38000,
    sharePrice: 100,
    availableShares: 380,
    roi: 16.0,
    area: 48,
    type: 'Apartment',
    region: 'surkhandarya',
    district: 'Termiz shahar',
    owner: { name: 'Shohida Rahimova', phone: '+998 94 666 55 44', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  },
  {
    id: '13',
    title: 'Nukus Central Apartment',
    location: 'Nukus shahar',
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    totalValue: 35000,
    sharePrice: 100,
    availableShares: 350,
    roi: 14.5,
    area: 45,
    type: 'Apartment',
    region: 'karakalpakstan',
    district: 'Nukus shahar',
    owner: { name: 'Jaloliddin Qurbonov', phone: '+998 90 111 99 88', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
    documents: { cadastre: true, ownership: true }
  }
];

export default function Discover() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState('any_price');
  const [typeFilter, setTypeFilter] = useState('all_types');
  const [regionFilter, setRegionFilter] = useState('all_regions');
  const [areaFilter, setAreaFilter] = useState('any_area');
  const [districtFilter, setDistrictFilter] = useState<string | null>(null);

  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // 1. Search Query Filter
      const matchesSearch = 
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        property.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 2. Type Filter
      let matchesType = true;
      if (typeFilter !== 'all_types' && typeFilter !== 'property_type') {
        const typeMap: Record<string, string> = {
          'apartment': 'Apartment',
          'house': 'House',
          'commercial': 'Commercial'
        };
        matchesType = property.type === typeMap[typeFilter];
      }

      // 3. Price Filter (Share Price)
      let matchesPrice = true;
      if (priceFilter !== 'any_price' && priceFilter !== 'price') {
        const price = property.sharePrice;
        if (priceFilter === 'price_100_500') matchesPrice = price >= 100 && price <= 500;
        else if (priceFilter === 'price_500_1000') matchesPrice = price > 500 && price <= 1000;
        else if (priceFilter === 'price_1000_5000') matchesPrice = price > 1000 && price <= 5000;
        else if (priceFilter === 'price_over_5000') matchesPrice = price > 5000;
      }

      // 4. Region Filter
      let matchesRegion = true;
      if (regionFilter !== 'all_regions' && regionFilter !== 'region') {
        matchesRegion = property.region === regionFilter;
      }

      // 5. District Filter
      let matchesDistrict = true;
      if (districtFilter && districtFilter !== 'all') {
        matchesDistrict = property.district === districtFilter;
      }

      // 6. Area Filter
      let matchesArea = true;
      if (areaFilter !== 'any_area' && areaFilter !== 'area') {
        const area = property.area;
        if (areaFilter === '5_to_10') matchesArea = area >= 5 && area <= 10;
        else if (areaFilter === '10_to_20') matchesArea = area > 10 && area <= 20;
        else if (areaFilter === '20_to_50') matchesArea = area > 20 && area <= 50;
        else if (areaFilter === '50_to_100') matchesArea = area > 50 && area <= 100;
        else if (areaFilter === '100_to_200') matchesArea = area > 100 && area <= 200;
        else if (areaFilter === 'over_200') matchesArea = area > 200;
      }

      return matchesSearch && matchesType && matchesPrice && matchesRegion && matchesDistrict && matchesArea;
    });
  }, [searchQuery, priceFilter, typeFilter, regionFilter, districtFilter, areaFilter]);

  return (
    <div className="min-h-screen bg-[#0a192f] pb-32 relative">
      <SearchBar 
        onSearchChange={setSearchQuery}
        onPriceChange={setPriceFilter}
        onTypeChange={setTypeFilter}
        onRegionChange={setRegionFilter}
        onDistrictChange={setDistrictFilter}
        onAreaChange={setAreaFilter}
      />

      <div className="max-w-md mx-auto px-4 pt-6 space-y-6">
        <div className="flex justify-between items-end mb-2">
          <h1 className="text-2xl font-bold text-[#ccd6f6]">{t('premium_investing')}</h1>
        </div>
        
        <div className="space-y-6">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-[#8892b0]">{t('no_properties_found')}</p>
            </div>
          )}
        </div>
      </div>

      <MapViewButton />
    </div>
  );
}
