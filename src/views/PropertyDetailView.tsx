import React, { useState } from 'react';
import { 
  Bed, 
  Bath, 
  Maximize, 
  MapPin, 
  Heart, 
  Scale, 
  ShieldCheck, 
  Share2, 
  Calendar, 
  MessageSquare, 
  Check, 
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  Building2,
  Sparkles,
  Award,
  Globe
} from 'lucide-react';
import { Property, User } from '../types';
import { formatCurrency } from '../utils/currency';
import { MortgageCalculator } from '../components/MortgageCalculator';

interface PropertyDetailViewProps {
  property: Property;
  selectedCurrency: string;
  currentUser: User | null;
  isSaved: boolean;
  isCompared: boolean;
  onToggleSave: (id: string) => void;
  onToggleCompare: (p: Property) => void;
  onRequestViewing: () => void;
  onOpenInquiryChat: () => void;
  onBack: () => void;
}

export const PropertyDetailView: React.FC<PropertyDetailViewProps> = ({
  property,
  selectedCurrency,
  currentUser,
  isSaved,
  isCompared,
  onToggleSave,
  onToggleCompare,
  onRequestViewing,
  onOpenInquiryChat,
  onBack,
}) => {
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const images = property.images.length > 0 ? property.images : [
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80'
  ];

  const handleFetchAiInsight = async () => {
    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai/property-insight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId: property.id })
      });
      const data = await res.json();
      setAiInsight(data.insight);
    } catch {
      setAiInsight(`**CENTURY 2l Luxury Valuation**: ${property.title} demonstrates top-tier international market positioning. Expected long-term capital stability in ${property.city}.`);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 text-white">
      
      {/* Top Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-amber-400 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Listings</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
          </button>

          <button
            onClick={() => onToggleCompare(property)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors ${
              isCompared
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-amber-400'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{isCompared ? 'In Compare Tray' : '+ Compare'}</span>
          </button>

          <button
            onClick={() => onToggleSave(property.id)}
            className={`p-2 rounded-xl border transition-colors ${
              isSaved
                ? 'bg-red-500 text-white border-red-500'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-red-400'
            }`}
            title="Save Property"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Image Gallery Lightbox Section */}
      <div className="space-y-4">
        <div className="relative aspect-[16/9] max-h-[520px] rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl">
          <img
            src={images[selectedImgIndex]}
            alt={property.title}
            className="w-full h-full object-cover transition-all duration-300"
          />

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={() => setSelectedImgIndex((selectedImgIndex - 1 + images.length) % images.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/80 text-white hover:bg-slate-900 transition-colors border border-slate-800"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setSelectedImgIndex((selectedImgIndex + 1) % images.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/80 text-white hover:bg-slate-900 transition-colors border border-slate-800"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Status & Verified Tags */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
              property.status === 'Available' ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950'
            }`}>
              {property.status}
            </span>

            {property.verified && (
              <span className="bg-blue-900/90 text-blue-200 border border-blue-500/50 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 backdrop-blur-md">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Verified Listing</span>
              </span>
            )}
          </div>
        </div>

        {/* Thumbnails Row */}
        {images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto py-1">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImgIndex(idx)}
                className={`relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                  selectedImgIndex === idx ? 'border-amber-400 ring-2 ring-amber-400/30' : 'border-slate-800 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column (8 cols): Info & Features */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Header Title & Price */}
          <div className="border-b border-slate-800 pb-6 space-y-3">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{property.address}, {property.neighborhood}, {property.city}, {property.state}, {property.country}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              {property.title}
            </h1>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl sm:text-4xl font-serif font-extrabold text-amber-400">
                {formatCurrency(property.price, selectedCurrency)}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                (${property.price.toLocaleString()} USD)
              </span>
            </div>
          </div>

          {/* Key Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl text-center">
            <div className="space-y-1 border-r border-slate-800/80 last:border-0">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Bedrooms</div>
              <div className="text-xl font-serif font-bold text-white flex items-center justify-center gap-1.5">
                <Bed className="w-4 h-4 text-amber-400" />
                <span>{property.bedrooms}</span>
              </div>
            </div>

            <div className="space-y-1 border-r border-slate-800/80 last:border-0">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Bathrooms</div>
              <div className="text-xl font-serif font-bold text-white flex items-center justify-center gap-1.5">
                <Bath className="w-4 h-4 text-amber-400" />
                <span>{property.bathrooms}</span>
              </div>
            </div>

            <div className="space-y-1 border-r border-slate-800/80 last:border-0">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Living Space</div>
              <div className="text-xl font-serif font-bold text-white flex items-center justify-center gap-1.5 font-mono">
                <Maximize className="w-4 h-4 text-amber-400" />
                <span>{property.sqft.toLocaleString()}</span>
                <span className="text-xs text-slate-400">sqft</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] text-slate-400 uppercase font-bold">Year Built</div>
              <div className="text-xl font-serif font-bold text-white font-mono">
                {property.yearBuilt}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h3 className="text-lg font-serif font-bold text-white">About The Residence</h3>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Amenities & Features */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <h3 className="text-lg font-serif font-bold text-white">Features & Amenities</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {property.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Property Analysis Trigger */}
          <div className="bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-blue-500/30 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-300 font-serif font-bold text-sm">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>CENTURY 2l AI Valuation & Investment Assessment</span>
              </div>
              <button
                onClick={handleFetchAiInsight}
                disabled={loadingAi}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl shadow transition-all"
              >
                {loadingAi ? 'Analyzing Metrics...' : 'Generate AI Report'}
              </button>
            </div>

            {aiInsight && (
              <div className="p-4 bg-slate-950/80 border border-blue-500/20 rounded-xl text-xs text-slate-200 leading-relaxed whitespace-pre-line font-sans">
                {aiInsight}
              </div>
            )}
          </div>

          {/* Nearby Landmarks */}
          {property.nearbyLandmarks && property.nearbyLandmarks.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <h3 className="text-lg font-serif font-bold text-white">Nearby Points of Interest</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {property.nearbyLandmarks.map((lm, i) => (
                  <div key={i} className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs">
                    <div className="font-bold text-white">{lm.name}</div>
                    <div className="text-[11px] text-amber-400 font-mono mt-0.5">{lm.distance}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Mortgage Calculator Section */}
          <div className="pt-6 border-t border-slate-800">
            <MortgageCalculator initialPrice={property.price} selectedCurrency={selectedCurrency} />
          </div>

        </div>

        {/* Right Column (4 cols): Action Sidebar & Agent Contact */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Main Action Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4 sticky top-24">
            
            <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              Private Representation
            </span>

            <div className="space-y-2 pt-1">
              <button
                onClick={onRequestViewing}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Request Private Viewing</span>
              </button>

              <button
                onClick={onOpenInquiryChat}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-xs rounded-xl border border-slate-700 flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Inquire ("I'm Interested")</span>
              </button>
            </div>

            {/* Agent Contact Card */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                Exclusive Listing Executive
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={property.agent.photo}
                  alt={property.agent.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-500/50"
                />
                <div>
                  <div className="font-bold text-white text-xs">{property.agent.name}</div>
                  <div className="text-[10px] text-slate-400">{property.agent.title}</div>
                  <div className="text-[10px] text-amber-400 font-mono mt-0.5">Rating: {property.agent.rating} ★</div>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="font-mono">{property.agent.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">{property.agent.email}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
