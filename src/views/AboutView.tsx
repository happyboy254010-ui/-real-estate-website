import React, { useState } from 'react';
import { 
  Building2, Globe2, ShieldCheck, History, Laptop, DollarSign, 
  Award, Users, ChevronRight, CheckCircle2, Sparkles, Send, MapPin, 
  ExternalLink, TrendingUp, Cpu
} from 'lucide-react';

interface AboutViewProps {
  navigate: (path: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ navigate }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'timeline' | 'network' | 'divisions' | 'tech' | 'franchise'>('profile');
  const [franchiseInquiry, setFranchiseInquiry] = useState({
    name: '',
    email: '',
    phone: '',
    targetCountry: 'United States',
    liquidCapital: '$100k-$250k',
    message: ''
  });
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const timelineEvents = [
    { year: '1971', title: 'Founded in California', description: 'Real estate pioneers Art Bartlett and Marsh Fisher founded CENTURY 21 in Orange County, CA, introducing a revolutionary national franchise model.' },
    { year: '1977', title: 'Public Stock Listing', description: 'CENTURY 21 went public on national financial markets, solidifying its status as America’s premier real estate franchise.' },
    { year: '1984', title: 'MetLife Acquisition', description: 'Acquired by Metropolitan Life Insurance Company to expand institutional real estate backing.' },
    { year: '2006', title: 'Realogy Transition', description: 'Folded into Realogy Holdings Corp. (now Anywhere Real Estate Inc.), joining Sotheby’s International Realty and Coldwell Banker.' },
    { year: '2013', title: 'Global Search Portal', description: 'Launched century21global.com, creating the global benchmark for cross-border international property discovery.' },
    { year: '2018', title: 'Iconic Brand Redesign', description: 'Unveiled the sleek, modern black-and-gold "C21" identity, replacing the traditional vintage aesthetic with timeless luxury branding.' },
    { year: '2024–2026', title: 'Emerging Market Tech Expansion', description: 'Aggressively secured Master Franchise Agreements across high-growth luxury markets including Greece, India, UAE, and China.' }
  ];

  const networkRegions = [
    { region: 'North & Central America', countries: ['United States', 'Canada', 'Mexico', 'Costa Rica', 'Panama'] },
    { region: 'Europe', countries: ['France', 'Germany', 'United Kingdom', 'Spain', 'Czech Republic', 'Greece'] },
    { region: 'Asia-Pacific', countries: ['China', 'Japan', 'India', 'Singapore', 'Australia', 'New Zealand'] },
    { region: 'Middle East', countries: ['Saudi Arabia', 'United Arab Emirates', 'Bahrain', 'Qatar', 'Israel'] },
    { region: 'Africa & South America', countries: ['South Africa', 'Nigeria', 'Brazil', 'Colombia', 'Peru'] }
  ];

  const divisions = [
    { id: 'residential', title: 'Residential Real Estate', icon: Building2, desc: 'Single-family homes, luxury townhouses, urban condominiums, and multi-family developments.' },
    { id: 'finehomes', title: 'Century 21 Fine Homes & Luxury®', icon: Award, desc: 'Bespoke marketing of ultra-high-net-worth trophy estates, waterfront sanctuaries, and private islands.' },
    { id: 'commercial', title: 'Century 21 Commercial®', icon: TrendingUp, desc: 'Corporate headquarters leasing, industrial warehousing, retail plazas, and developmental land packages.' },
    { id: 'farmranch', title: 'C21 Farm & Ranch®', icon: MapPin, desc: 'Agricultural infrastructure, equestrian estates, vineyards, and sprawling rural acreage.' }
  ];

  const techStack = [
    { title: 'Global Localization Engine', icon: Globe2, desc: 'Automatically translates listings across 16 languages with real-time multi-currency and metric conversions.' },
    { title: 'MoxiWorks® & Lone Wolf Boost', icon: Laptop, desc: 'Cloud CRM, automated hyper-targeted social marketing, and digital transaction management.' },
    { title: 'AI Transformation Software', icon: Cpu, desc: 'Converts 2D static listing photos into 3D immersive video tours and automated multi-channel SMS lead management.' },
    { title: 'C21 University®', icon: Sparkles, desc: 'Mobile-first learning management system featuring AI-driven real estate sales coaching.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="relative rounded-sm overflow-hidden bg-[#121212] border border-[#222222] p-8 sm:p-12">
        <div className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80')` }} />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] text-xs font-semibold tracking-widest uppercase">
            <Building2 className="w-3.5 h-3.5" />
            <span>Corporate Profile & Ecosystem</span>
          </div>
          <h1 className="text-3xl sm:text-5xl editorial-font-serif font-bold text-white tracking-tight">
            CENTURY 21 Real Estate LLC
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Founded in 1971, CENTURY 21® is the franchisor of the world's most recognized residential real estate sales organization, operating under Anywhere Real Estate Inc. across 86+ countries.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#222222]">
        {[
          { id: 'profile', label: 'Corporate Profile', icon: Building2 },
          { id: 'timeline', label: 'History Timeline', icon: History },
          { id: 'network', label: 'Global Network', icon: Globe2 },
          { id: 'divisions', label: 'Specialty Divisions', icon: Award },
          { id: 'tech', label: 'Proprietary Tech & AI', icon: Cpu },
          { id: 'franchise', label: 'Franchise Portal', icon: DollarSign }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                isActive 
                  ? 'bg-[#C5A059] text-black shadow-lg shadow-[#C5A059]/20' 
                  : 'bg-[#121212] text-slate-300 hover:text-white hover:bg-[#181818] border border-[#222]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT */}

      {/* 1. Corporate Profile */}
      {activeTab === 'profile' && (
        <div className="space-y-8 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#121212] border border-[#222] p-6 rounded-sm space-y-3">
              <span className="text-[10px] text-[#C5A059] uppercase font-bold tracking-widest">Parent Organization</span>
              <h3 className="text-xl editorial-font-serif font-bold text-white">Anywhere Real Estate Inc.</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Operates as a flagship subsidiary alongside sister luxury brands including Sotheby's International Realty, Coldwell Banker, and Corcoran.
              </p>
            </div>
            <div className="bg-[#121212] border border-[#222] p-6 rounded-sm space-y-3">
              <span className="text-[10px] text-[#C5A059] uppercase font-bold tracking-widest">World Headquarters</span>
              <h3 className="text-xl editorial-font-serif font-bold text-white">Madison, New Jersey, USA</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Centralized global command directing franchise operations, compliance, international expansion, and technological innovation.
              </p>
            </div>
            <div className="bg-[#121212] border border-[#222] p-6 rounded-sm space-y-3">
              <span className="text-[10px] text-[#C5A059] uppercase font-bold tracking-widest">Global Reach</span>
              <h3 className="text-xl editorial-font-serif font-bold text-white">140,000+ Sales Professionals</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                An unmatched network of independent sales associates spanning 86 countries and territories globally.
              </p>
            </div>
          </div>

          {/* Key Executive Leadership */}
          <div className="bg-[#121212] border border-[#222] p-8 rounded-sm space-y-6">
            <h3 className="text-2xl editorial-font-serif font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-[#C5A059]" />
              <span>Executive Leadership Team</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#0a0a0a] border border-[#222] p-5 rounded-sm space-y-2">
                <div className="text-base font-bold text-white">Michael Miedler</div>
                <div className="text-xs text-[#C5A059] font-mono">President & Chief Executive Officer</div>
                <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                  Spearheads global strategy, brand evolution, and technology transformation across all international markets.
                </p>
              </div>

              <div className="bg-[#0a0a0a] border border-[#222] p-5 rounded-sm space-y-2">
                <div className="text-base font-bold text-white">Greg Sexton</div>
                <div className="text-xs text-[#C5A059] font-mono">Chief Operating Officer</div>
                <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                  Drives operational excellence, broker support systems, and international franchise compliance.
                </p>
              </div>

              <div className="bg-[#0a0a0a] border border-[#222] p-5 rounded-sm space-y-2">
                <div className="text-base font-bold text-white">Mark Westphale</div>
                <div className="text-xs text-[#C5A059] font-mono">SVP of Franchise Sales</div>
                <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                  Oversees global expansion, Master Franchise Agreements, and strategic growth in emerging wealth hubs.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Timeline */}
      {activeTab === 'timeline' && (
        <div className="space-y-6 animate-fade-in">
          <div className="border-l-2 border-[#C5A059]/40 ml-4 pl-6 space-y-8">
            {timelineEvents.map((evt, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#C5A059] ring-4 ring-[#0a0a0a]" />
                <div className="bg-[#121212] border border-[#222] hover:border-[#C5A059]/50 p-5 rounded-sm space-y-2 transition-colors">
                  <span className="text-xs font-extrabold text-[#C5A059] bg-[#C5A059]/10 px-2.5 py-0.5 rounded-sm font-mono">
                    {evt.year}
                  </span>
                  <h4 className="text-lg editorial-font-serif font-bold text-white pt-1">
                    {evt.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {evt.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Global Network */}
      {activeTab === 'network' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-[#121212] border border-[#222] p-6 rounded-sm text-center space-y-2">
            <span className="text-xs text-[#C5A059] font-mono uppercase tracking-widest">Global Footprint</span>
            <h3 className="text-2xl editorial-font-serif font-bold text-white">86 Active International Markets</h3>
            <p className="text-xs text-slate-400 max-w-xl mx-auto">
              Facilitating seamless cross-border real estate investments across major economic and high-net-worth centers worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {networkRegions.map((reg, idx) => (
              <div key={idx} className="bg-[#121212] border border-[#222] p-5 rounded-sm space-y-3">
                <div className="text-sm font-bold text-white uppercase tracking-wider flex items-center justify-between border-b border-[#222] pb-2">
                  <span>{reg.region}</span>
                  <Globe2 className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {reg.countries.map((c, cIdx) => (
                    <span key={cIdx} className="bg-[#0a0a0a] text-slate-300 border border-[#2a2a2a] px-2.5 py-1 rounded-sm text-xs">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Specialty Divisions */}
      {activeTab === 'divisions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {divisions.map(div => {
            const Icon = div.icon;
            return (
              <div key={div.id} className="bg-[#121212] border border-[#222] hover:border-[#C5A059]/50 p-6 rounded-sm space-y-3 transition-colors">
                <div className="w-10 h-10 rounded-sm bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg editorial-font-serif font-bold text-white">{div.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{div.desc}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* 5. Proprietary Tech & AI */}
      {activeTab === 'tech' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {techStack.map((tech, idx) => {
              const Icon = tech.icon;
              return (
                <div key={idx} className="bg-[#121212] border border-[#222] p-6 rounded-sm space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">{tech.title}</h3>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{tech.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 6. Franchise Opportunities */}
      {activeTab === 'franchise' && (
        <div className="space-y-8 animate-fade-in">
          {/* Investment Metrics */}
          <div className="bg-[#121212] border border-[#222] p-6 rounded-sm space-y-6">
            <h3 className="text-xl editorial-font-serif font-bold text-white">
              Standard Individual Franchise Financial Requirements
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="bg-[#0a0a0a] border border-[#222] p-4 rounded-sm space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Initial Contract</span>
                <div className="text-base font-bold text-white">10-Year Term</div>
                <p className="text-[10px] text-slate-500">With 10-year renewal rights</p>
              </div>

              <div className="bg-[#0a0a0a] border border-[#222] p-4 rounded-sm space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Franchise Fee</span>
                <div className="text-base font-bold text-[#C5A059]">$0 - $25,000 USD</div>
                <p className="text-[10px] text-slate-500">Based on market size & scale</p>
              </div>

              <div className="bg-[#0a0a0a] border border-[#222] p-4 rounded-sm space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Royalty Fee</span>
                <div className="text-base font-bold text-[#C5A059]">6% Gross Revenue</div>
                <p className="text-[10px] text-slate-500">Min $500/month commitment</p>
              </div>

              <div className="bg-[#0a0a0a] border border-[#222] p-4 rounded-sm space-y-1">
                <span className="text-[10px] text-slate-400 uppercase">Capital Mandate</span>
                <div className="text-base font-bold text-white">$150,000 USD Net Worth</div>
                <p className="text-[10px] text-slate-500">Min $75,000 USD in liquid assets</p>
              </div>
            </div>
          </div>

          {/* Franchise Inquiry Form */}
          <div className="bg-[#121212] border border-[#222] p-8 rounded-sm space-y-6 max-w-2xl mx-auto">
            <div className="text-center space-y-2">
              <h3 className="text-2xl editorial-font-serif font-bold text-white">
                Franchise Sales & Ownership Inquiry
              </h3>
              <p className="text-xs text-slate-400">
                Connect directly with Mark Westphale (SVP Franchise Sales) or regional market developers.
              </p>
            </div>

            {inquirySubmitted ? (
              <div className="bg-[#0a0a0a] border border-emerald-500/40 p-6 rounded-sm text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-base font-bold text-white">Inquiry Submitted Successfully</h4>
                <p className="text-xs text-slate-300">
                  Thank you! Our Franchise Sales Director will reach out within 24 business hours.
                </p>
                <button
                  onClick={() => setInquirySubmitted(false)}
                  className="text-xs text-[#C5A059] underline hover:text-white pt-2"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  setInquirySubmitted(true);
                }}
                className="space-y-4 text-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 uppercase tracking-wider text-[10px] mb-1">Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={franchiseInquiry.name} 
                      onChange={e => setFranchiseInquiry({ ...franchiseInquiry, name: e.target.value })}
                      className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#C5A059]"
                      placeholder="e.g. Eleanor Vance"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 uppercase tracking-wider text-[10px] mb-1">Email Address *</label>
                    <input 
                      type="email" 
                      required 
                      value={franchiseInquiry.email} 
                      onChange={e => setFranchiseInquiry({ ...franchiseInquiry, email: e.target.value })}
                      className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#C5A059]"
                      placeholder="eleanor@luxuryrealty.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 uppercase tracking-wider text-[10px] mb-1">Target Market Country</label>
                    <input 
                      type="text" 
                      value={franchiseInquiry.targetCountry} 
                      onChange={e => setFranchiseInquiry({ ...franchiseInquiry, targetCountry: e.target.value })}
                      className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#C5A059]"
                      placeholder="e.g. Greece, United Arab Emirates, USA"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 uppercase tracking-wider text-[10px] mb-1">Available Liquid Capital</label>
                    <select 
                      value={franchiseInquiry.liquidCapital}
                      onChange={e => setFranchiseInquiry({ ...franchiseInquiry, liquidCapital: e.target.value })}
                      className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white px-3 py-2 rounded-sm focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="$75k-$150k">$75,000 - $150,000 USD</option>
                      <option value="$150k-$300k">$150,000 - $300,000 USD</option>
                      <option value="$300k+">$300,000+ USD (Master Franchise)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 uppercase tracking-wider text-[10px] mb-1">Additional Information / Market Strategy</label>
                  <textarea 
                    rows={3} 
                    value={franchiseInquiry.message} 
                    onChange={e => setFranchiseInquiry({ ...franchiseInquiry, message: e.target.value })}
                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white p-3 rounded-sm focus:outline-none focus:border-[#C5A059]"
                    placeholder="Provide context regarding your broker experience or intended market expansion..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 bg-[#C5A059] hover:bg-[#b08d48] text-black font-extrabold uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#C5A059]/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Franchise Application</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
