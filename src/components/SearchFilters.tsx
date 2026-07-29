import React from 'react';
import { Search, SlidersHorizontal, RotateCcw, ShieldCheck, Check } from 'lucide-react';

interface SearchFiltersProps {
  filters: {
    search: string;
    country: string;
    city: string;
    propertyType: string;
    minPrice: number;
    maxPrice: number;
    bedrooms: number;
    bathrooms: number;
    minSqft: number;
    verifiedOnly: boolean;
    status: string;
    sort: string;
  };
  onUpdateFilters: (key: string, value: any) => void;
  onResetFilters: () => void;
  totalResults: number;
}

const COUNTRIES = [
  'All Countries',
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'France',
  'Italy',
  'Japan',
  'Australia',
  'South Africa',
  'Nigeria',
  'Switzerland',
  'Canada',
  'Mexico'
];

const PROPERTY_TYPES = [
  'All Types',
  'Villa',
  'Penthouse',
  'Apartment',
  'Mansion',
  'Estate',
  'Waterfront',
  'Townhouse'
];

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  onUpdateFilters,
  onResetFilters,
  totalResults,
}) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl text-white space-y-5">
      
      {/* Search Input & Sort Bar */}
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        
        {/* Search Input */}
        <div className="relative w-full lg:flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onUpdateFilters('search', e.target.value)}
            placeholder="Search by city, neighborhood, keyword (e.g., Malibu, Pool, Penthouse)..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        {/* Quick Filter Selectors */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Country Dropdown */}
          <select
            value={filters.country}
            onChange={(e) => onUpdateFilters('country', e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-500"
          >
            {COUNTRIES.map((c) => (
              <option key={c} value={c === 'All Countries' ? '' : c}>
                {c}
              </option>
            ))}
          </select>

          {/* Type Dropdown */}
          <select
            value={filters.propertyType}
            onChange={(e) => onUpdateFilters('propertyType', e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-500"
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t === 'All Types' ? '' : t}>
                {t}
              </option>
            ))}
          </select>

          {/* Sort Dropdown */}
          <select
            value={filters.sort}
            onChange={(e) => onUpdateFilters('sort', e.target.value)}
            className="bg-slate-950 border border-slate-800 text-amber-400 font-semibold text-xs rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-500"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="sqft-high">Size: Largest Sqft</option>
          </select>

          {/* Reset Filters */}
          <button
            onClick={onResetFilters}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors flex items-center gap-1 text-xs"
            title="Reset Filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>

      </div>

      {/* Advanced Filter Sliders & Options */}
      <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
        
        {/* Price Range */}
        <div className="space-y-2">
          <div className="flex justify-between font-semibold text-slate-300">
            <span>Price Limit (USD)</span>
            <span className="font-mono text-amber-400">Up to ${(filters.maxPrice / 1000000).toFixed(1)}M</span>
          </div>
          <input
            type="range"
            min="1000000"
            max="50000000"
            step="1000000"
            value={filters.maxPrice}
            onChange={(e) => onUpdateFilters('maxPrice', Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Bedrooms Min */}
        <div className="space-y-2">
          <div className="font-semibold text-slate-300 mb-1">Minimum Bedrooms</div>
          <div className="flex gap-1.5">
            {[0, 2, 4, 6, 8].map((num) => (
              <button
                key={num}
                onClick={() => onUpdateFilters('bedrooms', num)}
                className={`flex-1 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
                  filters.bedrooms === num 
                    ? 'bg-amber-500 text-slate-950 border-amber-400' 
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {num === 0 ? 'Any' : `${num}+`}
              </button>
            ))}
          </div>
        </div>

        {/* Sqft Min */}
        <div className="space-y-2">
          <div className="flex justify-between font-semibold text-slate-300">
            <span>Minimum Living Area</span>
            <span className="font-mono text-amber-400">{filters.minSqft.toLocaleString()} sqft</span>
          </div>
          <input
            type="range"
            min="0"
            max="15000"
            step="500"
            value={filters.minSqft}
            onChange={(e) => onUpdateFilters('minSqft', Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Toggles */}
        <div className="flex items-center justify-between pt-2 sm:pt-0">
          <button
            onClick={() => onUpdateFilters('verifiedOnly', !filters.verifiedOnly)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-colors w-full justify-center ${
              filters.verifiedOnly
                ? 'bg-blue-900/40 text-blue-300 border-blue-500'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>Verified Portfolio Only</span>
          </button>
        </div>

      </div>

      {/* Results Header */}
      <div className="pt-2 text-right text-[11px] text-slate-400 font-mono">
        Showing <span className="text-amber-400 font-bold">{totalResults}</span> international luxury properties matching criteria
      </div>

    </div>
  );
};
