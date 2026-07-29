import React, { useState } from 'react';
import { LayoutGrid, List, Map, SlidersHorizontal } from 'lucide-react';
import { Property } from '../types';
import { PropertyCard } from '../components/PropertyCard';
import { SearchFilters } from '../components/SearchFilters';
import { PropertyMap } from '../components/PropertyMap';

interface PropertiesViewProps {
  properties: Property[];
  selectedCurrency: string;
  savedPropertyIds: string[];
  comparedPropertyIds: string[];
  onToggleSave: (id: string) => void;
  onToggleCompare: (p: Property) => void;
  onSelectProperty: (id: string) => void;
  filters: any;
  onUpdateFilters: (key: string, value: any) => void;
  onResetFilters: () => void;
}

export const PropertiesView: React.FC<PropertiesViewProps> = ({
  properties,
  selectedCurrency,
  savedPropertyIds,
  comparedPropertyIds,
  onToggleSave,
  onToggleCompare,
  onSelectProperty,
  filters,
  onUpdateFilters,
  onResetFilters,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs text-amber-400 font-bold uppercase tracking-widest">
            International Directory
          </span>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white mt-1">
            Global Luxury Real Estate Portfolio
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Explore {properties.length} verified listings across prime international capitals and coastal sanctuaries.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              viewMode === 'grid' 
                ? 'bg-amber-500 text-slate-950 font-bold shadow' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Grid View</span>
          </button>

          <button
            onClick={() => setViewMode('map')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              viewMode === 'map' 
                ? 'bg-amber-500 text-slate-950 font-bold shadow' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Map className="w-4 h-4" />
            <span>Map View</span>
          </button>
        </div>
      </div>

      {/* Advanced Search & Filter Control */}
      <SearchFilters
        filters={filters}
        onUpdateFilters={onUpdateFilters}
        onResetFilters={onResetFilters}
        totalResults={properties.length}
      />

      {/* View Content */}
      {viewMode === 'map' ? (
        <div className="space-y-6">
          <PropertyMap
            properties={properties}
            onSelectProperty={onSelectProperty}
            height="h-[600px]"
          />
        </div>
      ) : (
        <div>
          {properties.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
              <SlidersHorizontal className="w-10 h-10 text-amber-400 mx-auto" />
              <h3 className="text-lg font-serif font-bold text-white">No properties match your current filter criteria</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try widening your price limit or clearing specific country/property type filters to discover available luxury listings.
              </p>
              <button
                onClick={onResetFilters}
                className="mt-2 px-5 py-2 bg-amber-500 text-slate-950 text-xs font-bold rounded-xl"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.map((property) => (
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
          )}
        </div>
      )}

    </div>
  );
};
