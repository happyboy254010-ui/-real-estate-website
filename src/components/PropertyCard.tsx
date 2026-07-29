import React from 'react';
import { Bed, Bath, Maximize, MapPin, Heart, Scale, ShieldCheck, Eye, Sparkles } from 'lucide-react';
import { Property } from '../types';
import { formatCurrency } from '../utils/currency';

interface PropertyCardProps {
  property: Property;
  selectedCurrency: string;
  isSaved: boolean;
  isCompared: boolean;
  onToggleSave: (propertyId: string) => void;
  onToggleCompare: (property: Property) => void;
  onSelectProperty: (propertyId: string) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  selectedCurrency,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onSelectProperty,
}) => {
  const primaryImage = property.images[0] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="group bg-[#121212] border border-[#222222] hover:border-[#C5A059]/60 rounded-sm overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
      
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0a0a0a]">
        <img
          src={primaryImage}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/40 opacity-85" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Status Badge */}
            <span className={`px-2.5 py-1 rounded-sm text-[10px] font-extrabold uppercase tracking-wider shadow border pointer-events-auto ${
              property.status === 'Available' 
                ? 'bg-emerald-500/90 text-slate-950 border-emerald-400' 
                : property.status === 'Under Offer'
                ? 'bg-[#C5A059] text-black border-[#C5A059]'
                : 'bg-slate-700/90 text-slate-200 border-slate-600'
            }`}>
              {property.status}
            </span>

            {/* Property Type Badge */}
            <span className="bg-[#0a0a0a]/85 backdrop-blur-md text-[#C5A059] border border-[#C5A059]/40 px-2.5 py-1 rounded-sm text-[10px] font-bold tracking-widest uppercase pointer-events-auto">
              {property.propertyType}
            </span>

            {/* Verified Badge */}
            {property.verified && (
              <span className="bg-[#121212]/90 backdrop-blur-md text-amber-200 border border-[#C5A059]/30 px-2 py-1 rounded-sm text-[10px] font-bold flex items-center gap-1 pointer-events-auto" title="Verified Listing">
                <ShieldCheck className="w-3 h-3 text-[#C5A059]" />
                <span>Verified</span>
              </span>
            )}
          </div>

          {/* Save / Favorite Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(property.id);
            }}
            className={`w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all pointer-events-auto shadow-md ${
              isSaved 
                ? 'bg-red-600 text-white shadow-red-500/40' 
                : 'bg-[#0a0a0a]/80 text-slate-300 hover:text-red-400 hover:bg-[#0a0a0a]'
            }`}
            title={isSaved ? 'Remove from Saved' : 'Save Property'}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Image Price Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <div className="text-xl sm:text-2xl editorial-font-serif font-extrabold text-white tracking-tight drop-shadow-md">
              {formatCurrency(property.price, selectedCurrency)}
            </div>
            {selectedCurrency !== 'USD' && (
              <div className="text-[10px] font-mono text-slate-300">
                (${property.price.toLocaleString()} USD)
              </div>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(property);
            }}
            className={`px-2.5 py-1 rounded-sm backdrop-blur-md text-[11px] font-bold flex items-center gap-1 transition-colors uppercase tracking-wider ${
              isCompared 
                ? 'bg-[#C5A059] text-black' 
                : 'bg-[#0a0a0a]/80 text-slate-300 hover:bg-[#181818]'
            }`}
            title="Compare Property Specs"
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{isCompared ? 'Comparing' : '+ Compare'}</span>
          </button>
        </div>

      </div>

      {/* Card Body */}
      <div 
        onClick={() => onSelectProperty(property.id)} 
        className="p-5 flex-1 flex flex-col justify-between cursor-pointer space-y-4"
      >
        <div>
          {/* Location */}
          <div className="flex items-center gap-1 text-slate-400 text-xs mb-1.5 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
            <span className="truncate">{property.neighborhood}, {property.city}, {property.country}</span>
          </div>

          {/* Title */}
          <h3 className="text-base editorial-font-serif font-semibold text-white group-hover:text-[#C5A059] transition-colors line-clamp-1">
            {property.title}
          </h3>

          <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
            {property.description}
          </p>
        </div>

        {/* Key Features Pill Bar */}
        <div className="flex items-center gap-1.5 flex-wrap text-[10px]">
          {property.features.slice(0, 3).map((feat, idx) => (
            <span key={idx} className="bg-[#181818] text-slate-300 px-2 py-0.5 rounded-sm border border-[#2a2a2a]">
              {feat}
            </span>
          ))}
          {property.features.length > 3 && (
            <span className="text-slate-500 font-mono text-[10px]">
              +{property.features.length - 3} more
            </span>
          )}
        </div>

        {/* Specs Grid Footer */}
        <div className="pt-3 border-t border-[#222222] grid grid-cols-3 gap-2 text-center text-xs text-slate-300">
          <div className="flex items-center justify-center gap-1 bg-[#0a0a0a]/60 py-1.5 rounded-sm border border-[#222]">
            <Bed className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="font-bold">{property.bedrooms}</span>
            <span className="text-[10px] text-slate-400">Beds</span>
          </div>
          <div className="flex items-center justify-center gap-1 bg-[#0a0a0a]/60 py-1.5 rounded-sm border border-[#222]">
            <Bath className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="font-bold">{property.bathrooms}</span>
            <span className="text-[10px] text-slate-400">Baths</span>
          </div>
          <div className="flex items-center justify-center gap-1 bg-[#0a0a0a]/60 py-1.5 rounded-sm border border-[#222]">
            <Maximize className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="font-bold font-mono text-[11px]">{property.sqft.toLocaleString()}</span>
            <span className="text-[10px] text-slate-400">sqft</span>
          </div>
        </div>

      </div>

    </div>
  );
};
