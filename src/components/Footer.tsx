import React from 'react';
import { Building2, Globe, ShieldCheck, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-[#0a0a0a] text-slate-400 border-t border-[#222222] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#222222]">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#C5A059] flex items-center justify-center text-black font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-xl editorial-font-serif font-bold text-white tracking-tight">
                CENTURY <span className="text-[#C5A059] italic">2l</span> Global
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              CENTURY 2l Global is the premier international luxury real estate network, offering exclusive access to high-net-worth estates, waterfront villas, and trophy architectural residences worldwide.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-400 pt-2">
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>Verified Global Portfolio & White-Glove Advisory Services</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => navigate('/properties')} className="hover:text-[#C5A059] transition-colors">
                  All Global Listings
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/properties?type=Villa')} className="hover:text-[#C5A059] transition-colors">
                  Luxury Villas & Mansions
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/properties?type=Penthouse')} className="hover:text-[#C5A059] transition-colors">
                  Penthouse Residences
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/calculator')} className="hover:text-[#C5A059] transition-colors">
                  Mortgage & Finance Tool
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/about')} className="hover:text-[#C5A059] transition-colors text-amber-300 font-medium">
                  About C21® & Franchise
                </button>
              </li>
            </ul>
          </div>

          {/* Key Global Regions */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Global Destinations
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => navigate('/properties?country=United States')} className="hover:text-[#C5A059] transition-colors">
                  United States & Caribbean
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/properties?country=United Arab Emirates')} className="hover:text-[#C5A059] transition-colors">
                  Dubai & Middle East
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/properties?country=United Kingdom')} className="hover:text-[#C5A059] transition-colors">
                  United Kingdom & Europe
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/properties?country=Japan')} className="hover:text-[#C5A059] transition-colors">
                  Japan & Asia-Pacific
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/properties?country=South Africa')} className="hover:text-[#C5A059] transition-colors">
                  Africa Luxury Enclaves
                </button>
              </li>
            </ul>
          </div>

          {/* Global Headquarters Contact */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">
              Headquarters
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>Madison Avenue, New York, NY 10022 USA</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>+1 (800) 210-9000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>concierge@century2l.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CENTURY 2l Global Realty Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Fair Housing Notice</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
