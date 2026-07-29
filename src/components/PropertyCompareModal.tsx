import React from 'react';
import { X, Bed, Bath, Maximize, MapPin, Check, ShieldCheck, Trash2 } from 'lucide-react';
import { Property } from '../types';
import { formatCurrency } from '../utils/currency';

interface PropertyCompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProperties: Property[];
  onRemoveCompare: (propertyId: string) => void;
  onClearAll: () => void;
  selectedCurrency: string;
  onSelectProperty: (propertyId: string) => void;
}

export const PropertyCompareModal: React.FC<PropertyCompareModalProps> = ({
  isOpen,
  onClose,
  comparedProperties,
  onRemoveCompare,
  onClearAll,
  selectedCurrency,
  onSelectProperty,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-6xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-white">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-serif font-bold text-white">
              Luxury Property Side-by-Side Comparison
            </h2>
            <p className="text-xs text-slate-400">
              Comparing specs, valuations, amenities, and location metrics for up to 4 selected estates.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {comparedProperties.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs text-slate-400 hover:text-red-400 flex items-center gap-1 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Body Grid */}
        <div className="p-6 overflow-x-auto overflow-y-auto flex-1">
          {comparedProperties.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <p className="text-slate-400 text-sm italic">
                No properties selected for comparison yet. Click "+ Compare" on any listing to benchmark features.
              </p>
            </div>
          ) : (
            <div className="min-w-[700px]">
              
              {/* Cards Row */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                {comparedProperties.map((p) => (
                  <div key={p.id} className="relative bg-slate-950 border border-slate-800 rounded-2xl p-3 flex flex-col justify-between">
                    <button
                      onClick={() => onRemoveCompare(p.id)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-900/80 text-slate-400 hover:text-red-400"
                      title="Remove from compare"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      className="w-full h-32 object-cover rounded-xl mb-3"
                    />
                    <div className="font-semibold text-xs text-white line-clamp-1">{p.title}</div>
                    <div className="text-[11px] text-slate-400">{p.city}, {p.country}</div>
                    <div className="text-sm font-bold font-serif text-amber-400 mt-2">
                      {formatCurrency(p.price, selectedCurrency)}
                    </div>
                    <button
                      onClick={() => {
                        onSelectProperty(p.id);
                        onClose();
                      }}
                      className="mt-3 w-full py-1.5 bg-amber-500 text-slate-950 text-xs font-bold rounded-lg text-center"
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>

              {/* Spec Rows */}
              <div className="space-y-4 text-xs">
                
                {/* Specs Row */}
                <div className="border-t border-slate-800 pt-3">
                  <div className="font-bold text-amber-400 mb-2 uppercase tracking-wider text-[10px]">Bedrooms / Bathrooms</div>
                  <div className="grid grid-cols-4 gap-4">
                    {comparedProperties.map((p) => (
                      <div key={p.id} className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 font-mono text-slate-200">
                        {p.bedrooms} Beds / {p.bathrooms} Baths
                      </div>
                    ))}
                  </div>
                </div>

                {/* Living Area */}
                <div className="border-t border-slate-800 pt-3">
                  <div className="font-bold text-amber-400 mb-2 uppercase tracking-wider text-[10px]">Living Area & Valuation</div>
                  <div className="grid grid-cols-4 gap-4">
                    {comparedProperties.map((p) => (
                      <div key={p.id} className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 font-mono text-slate-200">
                        <div>{p.sqft.toLocaleString()} sqft</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">${p.pricePerSqft || Math.round(p.price / p.sqft)} / sqft</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Property Type & Status */}
                <div className="border-t border-slate-800 pt-3">
                  <div className="font-bold text-amber-400 mb-2 uppercase tracking-wider text-[10px]">Category & Status</div>
                  <div className="grid grid-cols-4 gap-4">
                    {comparedProperties.map((p) => (
                      <div key={p.id} className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 text-slate-200">
                        <div className="font-semibold">{p.propertyType}</div>
                        <div className="text-[10px] text-emerald-400 font-bold mt-0.5">{p.status}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="border-t border-slate-800 pt-3">
                  <div className="font-bold text-amber-400 mb-2 uppercase tracking-wider text-[10px]">Key Features & Amenities</div>
                  <div className="grid grid-cols-4 gap-4">
                    {comparedProperties.map((p) => (
                      <div key={p.id} className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 space-y-1">
                        {p.features.slice(0, 5).map((f, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-slate-300 text-[11px]">
                            <Check className="w-3 h-3 text-amber-400" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
