import React, { useState } from 'react';
import { MapPin, Navigation, Compass, Globe, CheckCircle } from 'lucide-react';
import { Property } from '../types';

interface PropertyMapProps {
  properties: Property[];
  selectedPropertyId?: string;
  onSelectProperty?: (id: string) => void;
  height?: string;
}

export const PropertyMap: React.FC<PropertyMapProps> = ({
  properties,
  selectedPropertyId,
  onSelectProperty,
  height = 'h-96'
}) => {
  const [activePin, setActivePin] = useState<string | null>(selectedPropertyId || null);

  const selectedProp = properties.find(p => p.id === activePin) || properties[0];

  return (
    <div className={`relative w-full ${height} bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between p-6`}>
      
      {/* Background World Map Graphic Pattern */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none bg-cover bg-center"
        style={{
          backgroundImage: `radial-gradient(#f59e0b 1px, transparent 1px), radial-gradient(#38bdf8 1px, #020617 1px)`,
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0, 12px 12px'
        }}
      />

      {/* Map Control Overlay */}
      <div className="relative z-10 flex items-center justify-between bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs text-white">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-amber-400" />
          <span className="font-bold">CENTURY 2l Global Map Visualizer</span>
        </div>
        <span className="text-[10px] text-slate-400 font-mono">
          {properties.length} Active Global Destinations
        </span>
      </div>

      {/* Simulated Interactive Pin Cluster Layout */}
      <div className="relative z-10 flex-1 my-4 flex items-center justify-center">
        <div className="w-full max-w-4xl h-full relative border border-slate-800/80 rounded-xl bg-slate-900/40 p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 overflow-y-auto">
          {properties.map(p => {
            const isSelected = p.id === activePin;
            return (
              <button
                key={p.id}
                onClick={() => {
                  setActivePin(p.id);
                  if (onSelectProperty) onSelectProperty(p.id);
                }}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected 
                    ? 'bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/10 scale-105' 
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold mb-1">
                  <span className="truncate">{p.city}, {p.countryCode}</span>
                  <MapPin className="w-3 h-3 shrink-0" />
                </div>
                <div className="text-xs font-semibold text-white truncate">{p.title}</div>
                <div className="text-[11px] font-mono text-slate-300 font-bold mt-1">
                  ${(p.price / 1000000).toFixed(1)}M
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Property Quick Ribbon */}
      {selectedProp && (
        <div className="relative z-10 bg-slate-900 border border-amber-500/30 p-3 rounded-xl flex items-center justify-between text-xs text-white">
          <div className="flex items-center gap-3">
            <img 
              src={selectedProp.images[0]} 
              alt={selectedProp.title} 
              className="w-12 h-12 rounded-lg object-cover ring-1 ring-amber-400/50" 
            />
            <div>
              <div className="font-bold text-white line-clamp-1">{selectedProp.title}</div>
              <div className="text-slate-400 text-[11px]">{selectedProp.neighborhood}, {selectedProp.city}, {selectedProp.country}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="font-serif font-bold text-amber-400 text-sm">
              ${selectedProp.price.toLocaleString()}
            </div>
            <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 justify-end">
              <CheckCircle className="w-3 h-3" />
              <span>Verified Estate</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
