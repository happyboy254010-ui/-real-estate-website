import React from 'react';
import { 
  Search, 
  MapPin, 
  Building2, 
  Globe2, 
  ShieldCheck, 
  Award, 
  ArrowRight, 
  Sparkles,
  TrendingUp,
  Star,
  Compass
} from 'lucide-react';
import { Property } from '../types';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyMap } from '../components/PropertyMap';

interface HomeViewProps {
  properties: Property[];
  selectedCurrency: string;
  savedPropertyIds: string[];
  comparedPropertyIds: string[];
  onToggleSave: (id: string) => void;
  onToggleCompare: (p: Property) => void;
  onSelectProperty: (id: string) => void;
  navigate: (path: string) => void;
  onSearch: (country: string, type: string) => void;
}

const POPULAR_COUNTRIES = [
  { name: 'United States', code: 'US', count: '1,420+ Listings', image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&q=80' },
  { name: 'United Kingdom', code: 'GB', count: '890+ Listings', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80' },
  { name: 'United Arab Emirates', code: 'AE', count: '650+ Listings', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80' },
  { name: 'France', code: 'FR', count: '740+ Listings', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80' },
  { name: 'Italy', code: 'IT', count: '520+ Listings', image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=600&q=80' },
  { name: 'Japan', code: 'JP', count: '380+ Listings', image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80' }
];

export const HomeView: React.FC<HomeViewProps> = ({
  properties,
  selectedCurrency,
  savedPropertyIds,
  comparedPropertyIds,
  onToggleSave,
  onToggleCompare,
  onSelectProperty,
  navigate,
  onSearch,
}) => {
  const featuredProperties = properties.filter(p => p.isFeatured).slice(0, 3);
  const luxuryEstates = properties.filter(p => p.isLuxury).slice(0, 3);

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative min-h-[600px] sm:min-h-[680px] flex items-center justify-center bg-[#0a0a0a] overflow-hidden pt-8 pb-16 px-4">
        
        {/* Background Image Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity scale-105 transform transition-transform duration-[10000ms]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/90 to-[#0a0a0a]" />

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span>The World's Premier Luxury Real Estate Network</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl editorial-font-serif font-bold text-white tracking-tight leading-tight">
            Discover Exceptional Real Estate Across the <span className="editorial-gold-text">Global Horizon</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            CENTURY 2l Global connects high-net-worth buyers with verified prime estates, waterfront villas, penthouses, and private islands in over 85 countries.
          </p>

          {/* Quick Search Widget */}
          <div className="bg-[#121212]/95 border border-[#222222] p-4 sm:p-5 rounded-sm shadow-2xl backdrop-blur-md max-w-4xl mx-auto text-left grid grid-cols-1 sm:grid-cols-3 gap-3">
            
            <div>
              <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">
                Destination
              </label>
              <select
                id="hero-country-select"
                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-xs rounded-sm px-3 py-2.5 focus:outline-none focus:border-[#C5A059]"
              >
                <option value="">All Destinations Worldwide</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="United Arab Emirates">United Arab Emirates (Dubai)</option>
                <option value="France">France (Paris & Riviera)</option>
                <option value="Italy">Italy (Lake Como & Rome)</option>
                <option value="Japan">Japan (Tokyo)</option>
                <option value="Australia">Australia (Sydney)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-1">
                Property Category
              </label>
              <select
                id="hero-type-select"
                className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white text-xs rounded-sm px-3 py-2.5 focus:outline-none focus:border-[#C5A059]"
              >
                <option value="">All Luxury Types</option>
                <option value="Villa">Cliffside & Coastal Villas</option>
                <option value="Penthouse">Sky Penthouses</option>
                <option value="Mansion">Grand Mansions</option>
                <option value="Estate">Private Country Estates</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  const countrySelect = document.getElementById('hero-country-select') as HTMLSelectElement;
                  const typeSelect = document.getElementById('hero-type-select') as HTMLSelectElement;
                  onSearch(countrySelect?.value || '', typeSelect?.value || '');
                  navigate('/properties');
                }}
                className="w-full py-2.5 bg-[#C5A059] hover:bg-[#b08d48] text-black font-extrabold text-xs uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 shadow-lg shadow-[#C5A059]/20 transition-all"
              >
                <Search className="w-4 h-4" />
                <span>Search Global Portfolio</span>
              </button>
            </div>

          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 max-w-3xl mx-auto text-center border-t border-[#222222]">
            <div>
              <div className="text-xl sm:text-2xl editorial-font-serif font-bold text-[#C5A059]">$14.2B+</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Global Transactions</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl editorial-font-serif font-bold text-[#C5A059]">85+</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Countries Covered</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl editorial-font-serif font-bold text-[#C5A059]">12,000+</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Verified Listings</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl editorial-font-serif font-bold text-[#C5A059]">99.8%</div>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Client Satisfaction</div>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Global Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs text-[#C5A059] font-bold uppercase tracking-widest">
              Curated Masterpieces
            </span>
            <h2 className="text-2xl sm:text-3xl editorial-font-serif font-bold text-white mt-1">
              Featured Global Residences
            </h2>
          </div>

          <button
            onClick={() => navigate('/properties')}
            className="text-xs text-[#C5A059] font-bold flex items-center gap-1.5 hover:underline uppercase tracking-wider"
          >
            <span>Explore All Properties</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              selectedCurrency={selectedCurrency}
              isSaved={savedPropertyIds.includes(property.id)}
              isCompared={comparedPropertyIds.includes(property.id)}
              onToggleSave={onToggleSave}
              onToggleCompare={onToggleCompare}
              onSelectProperty={onSelectProperty}
            />
          ))}
        </div>
      </section>

      {/* Popular Global Destinations */}
      <section className="bg-[#121212] border-y border-[#222222] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs text-[#C5A059] font-bold uppercase tracking-widest">
              International Real Estate Enclaves
            </span>
            <h2 className="text-2xl sm:text-3xl editorial-font-serif font-bold text-white mt-1">
              Popular Global Destinations
            </h2>
            <p className="text-xs text-slate-400 mt-2">
              Explore primary real estate hubs offering high capital appreciation, favorable investor tax structures, and unparalleled lifestyle value.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {POPULAR_COUNTRIES.map((dest) => (
              <div
                key={dest.code}
                onClick={() => {
                  onSearch(dest.name, '');
                  navigate('/properties');
                }}
                className="group relative h-48 rounded-sm overflow-hidden cursor-pointer border border-[#222222] hover:border-[#C5A059]/60 shadow-lg"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="font-bold text-xs group-hover:text-[#C5A059] transition-colors">
                    {dest.name}
                  </div>
                  <div className="text-[10px] text-slate-300 font-mono">
                    {dest.count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Global Property Map Visualizer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-[#C5A059] font-bold uppercase tracking-widest">
              Geo-Spatial Mapping
            </span>
            <h2 className="text-2xl editorial-font-serif font-bold text-white mt-0.5">
              Global Portfolio Map
            </h2>
          </div>
        </div>

        <PropertyMap
          properties={properties}
          onSelectProperty={onSelectProperty}
          height="h-[420px]"
        />
      </section>

      {/* Why CENTURY 2l Global */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#121212] border border-[#222222] rounded-sm p-8 sm:p-12 shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-sm bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg editorial-font-serif font-bold text-white">
              Strictly Verified Estates
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every property on CENTURY 2l Global undergoes thorough legal title audits, physical site inspections, and valuation verification by certified partners.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded-sm bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
              <Globe2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg editorial-font-serif font-bold text-white">
              Cross-Border Concierge
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our multi-lingual advisors assist international clients with currency hedging, golden visa citizenship applications, and cross-border conveyancing.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 rounded-sm bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg editorial-font-serif font-bold text-white">
              Private Off-Market Access
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Registered ultra-high-net-worth clients gain access to exclusive non-public pocket listings in London, New York, Tokyo, Paris, and Dubai.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};
