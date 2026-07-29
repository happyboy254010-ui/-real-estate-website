import React, { useState } from 'react';
import { 
  Building2, 
  Globe, 
  Heart, 
  Scale, 
  User, 
  Menu, 
  X, 
  Bell, 
  LogOut, 
  ShieldCheck, 
  ChevronDown, 
  SlidersHorizontal,
  Home,
  Briefcase
} from 'lucide-react';
import { User as UserType, Currency, SystemNotification } from '../types';
import { CURRENCIES, formatCurrency } from '../utils/currency';

interface HeaderProps {
  currentPath: string;
  navigate: (path: string) => void;
  currentUser: UserType | null;
  onLogout: () => void;
  selectedCurrency: string;
  onSelectCurrency: (code: string) => void;
  savedCount: number;
  compareCount: number;
  notifications: SystemNotification[];
  onOpenSavedDrawer: () => void;
  onOpenCompareModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  navigate,
  currentUser,
  onLogout,
  selectedCurrency,
  onSelectCurrency,
  savedCount,
  compareCount,
  notifications,
  onOpenSavedDrawer,
  onOpenCompareModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.isRead);

  return (
    <header className="sticky top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#222222] text-white shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => navigate('/')} 
          className="flex items-center gap-3 cursor-pointer group py-2"
        >
          <div className="w-10 h-10 rounded-sm bg-[#C5A059] flex items-center justify-center shadow-lg shadow-[#C5A059]/20 group-hover:scale-105 transition-transform duration-200">
            <Building2 className="w-6 h-6 text-[#0a0a0a] font-bold" />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl editorial-font-serif font-bold tracking-tight text-white group-hover:text-[#C5A059] transition-colors">
                CENTURY <span className="text-[#C5A059] font-extrabold italic">2l</span>
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-[#C5A059] uppercase ml-1 bg-[#C5A059]/10 px-2 py-0.5 rounded-sm border border-[#C5A059]/30">
                Global
              </span>
            </div>
            <p className="text-[9px] text-slate-400 uppercase tracking-widest font-mono">
              International Realty & Estates
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          <button 
            onClick={() => navigate('/')}
            className={`text-sm font-medium tracking-wide transition-colors hover:text-[#C5A059] ${
              currentPath === '/' ? 'text-[#C5A059] border-b-2 border-[#C5A059] py-1 font-semibold' : 'text-slate-300'
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => navigate('/properties')}
            className={`text-sm font-medium tracking-wide transition-colors hover:text-[#C5A059] ${
              currentPath === '/properties' ? 'text-[#C5A059] border-b-2 border-[#C5A059] py-1 font-semibold' : 'text-slate-300'
            }`}
          >
            Global Listings
          </button>
          <button 
            onClick={() => navigate('/calculator')}
            className={`text-sm font-medium tracking-wide transition-colors hover:text-[#C5A059] ${
              currentPath === '/calculator' ? 'text-[#C5A059] border-b-2 border-[#C5A059] py-1 font-semibold' : 'text-slate-300'
            }`}
          >
            Mortgage Tool
          </button>
          <button 
            onClick={() => navigate('/about')}
            className={`text-sm font-medium tracking-wide transition-colors hover:text-[#C5A059] ${
              currentPath === '/about' ? 'text-[#C5A059] border-b-2 border-[#C5A059] py-1 font-semibold' : 'text-slate-300'
            }`}
          >
            About C21®
          </button>
        </nav>

        {/* Right Controls */}
        <div className="hidden sm:flex items-center gap-4">
          
          {/* Currency Selector */}
          <div className="relative">
            <button
              onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
              className="flex items-center gap-1.5 bg-[#121212] hover:bg-[#181818] text-slate-200 px-3 py-1.5 rounded-sm text-xs font-semibold border border-[#2a2a2a] transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{selectedCurrency}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {currencyDropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-[#121212] border border-[#2a2a2a] rounded-sm shadow-2xl py-2 z-50 text-xs">
                <div className="px-3 py-1 text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Select Currency
                </div>
                {CURRENCIES.map(curr => (
                  <button
                    key={curr.code}
                    onClick={() => {
                      onSelectCurrency(curr.code);
                      setCurrencyDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-[#181818] transition-colors ${
                      selectedCurrency === curr.code ? 'text-[#C5A059] font-bold bg-[#C5A059]/10' : 'text-slate-300'
                    }`}
                  >
                    <span>{curr.name}</span>
                    <span className="font-mono text-slate-400">{curr.symbol}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Compare Button */}
          <button
            onClick={onOpenCompareModal}
            className="relative p-2 text-slate-300 hover:text-[#C5A059] hover:bg-[#181818] rounded-sm transition-colors"
            title="Property Comparison"
          >
            <Scale className="w-5 h-5" />
            {compareCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C5A059] text-black text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                {compareCount}
              </span>
            )}
          </button>

          {/* Favorites Button */}
          <button
            onClick={onOpenSavedDrawer}
            className="relative p-2 text-slate-300 hover:text-[#C5A059] hover:bg-[#181818] rounded-sm transition-colors"
            title="Saved Favorites"
          >
            <Heart className="w-5 h-5" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
              className="relative p-2 text-slate-300 hover:text-[#C5A059] hover:bg-[#181818] rounded-sm transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifs.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#C5A059] rounded-full ring-2 ring-[#0a0a0a] animate-pulse" />
              )}
            </button>

            {notifDropdownOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-[#121212] border border-[#2a2a2a] rounded-sm shadow-2xl p-4 z-50 text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#222222]">
                  <span className="font-bold text-white text-sm">Notifications</span>
                  <span className="text-[10px] text-[#C5A059] font-semibold bg-[#C5A059]/10 px-2 py-0.5 rounded-full">
                    {unreadNotifs.length} new
                  </span>
                </div>
                <div className="max-h-60 overflow-y-auto mt-2 space-y-2">
                  {notifications.length === 0 ? (
                    <p className="text-slate-500 text-center py-4 italic">No notifications right now.</p>
                  ) : (
                    notifications.slice(0, 5).map(n => (
                      <div key={n.id} className="p-2.5 rounded-sm bg-[#181818] border border-[#2a2a2a] hover:bg-[#222] transition-colors">
                        <div className="font-semibold text-white mb-0.5">{n.title}</div>
                        <div className="text-slate-400 text-[11px] leading-relaxed">{n.message}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Auth Section */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 bg-[#121212] hover:bg-[#181818] text-white pl-2 pr-3 py-1.5 rounded-full border border-[#2a2a2a] transition-colors"
              >
                <img 
                  src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'} 
                  alt={currentUser.name} 
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-[#C5A059]/50"
                />
                <span className="text-xs font-semibold max-w-[100px] truncate">{currentUser.name}</span>
                {currentUser.role === 'owner' && (
                  <span className="text-[9px] bg-[#C5A059] text-black px-1.5 py-0.2 rounded-sm font-extrabold uppercase">
                    Owner
                  </span>
                )}
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#121212] border border-[#2a2a2a] rounded-sm shadow-2xl py-2 z-50 text-xs">
                  <div className="px-4 py-2 border-b border-[#222222]">
                    <p className="font-bold text-white truncate">{currentUser.name}</p>
                    <p className="text-slate-400 text-[11px] truncate">{currentUser.email}</p>
                  </div>
                  
                  {currentUser.role === 'customer' && (
                    <button
                      onClick={() => {
                        navigate('/dashboard');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 flex items-center gap-2 hover:bg-[#181818] text-slate-200 transition-colors"
                    >
                      <User className="w-4 h-4 text-[#C5A059]" />
                      <span>Customer Dashboard</span>
                    </button>
                  )}

                  {currentUser.role === 'owner' && (
                    <button
                      onClick={() => {
                        navigate('/admin');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 flex items-center gap-2 hover:bg-[#181818] text-[#C5A059] font-semibold transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                      <span>Owner Admin Portal</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      onLogout();
                      setUserDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2.5 flex items-center gap-2 hover:bg-[#181818] text-red-400 transition-colors border-t border-[#222222] mt-1"
                  >
                    <LogOut className="w-4 h-4 text-red-400" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/login')}
                className="bg-[#C5A059] hover:bg-[#b08d48] text-black px-4 py-2 rounded-sm text-xs font-extrabold uppercase tracking-wider transition-all shadow-lg shadow-[#C5A059]/20 hover:scale-[1.02] active:scale-95"
              >
                Client Login / Register
              </button>
            </div>
          )}

        </div>

        {/* Mobile Toggle Button */}
        <div className="sm:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 text-sm">
          <button 
            onClick={() => { navigate('/'); setMobileMenuOpen(false); }}
            className="w-full text-left py-2 px-3 rounded-lg bg-slate-800/50 text-white font-medium flex items-center gap-2"
          >
            <Home className="w-4 h-4 text-amber-400" />
            <span>Home</span>
          </button>
          <button 
            onClick={() => { navigate('/properties'); setMobileMenuOpen(false); }}
            className="w-full text-left py-2 px-3 rounded-lg bg-slate-800/50 text-white font-medium flex items-center gap-2"
          >
            <Building2 className="w-4 h-4 text-amber-400" />
            <span>Global Listings</span>
          </button>
          <button 
            onClick={() => { navigate('/calculator'); setMobileMenuOpen(false); }}
            className="w-full text-left py-2 px-3 rounded-lg bg-slate-800/50 text-white font-medium flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" />
            <span>Mortgage Tool</span>
          </button>
          <button 
            onClick={() => { navigate('/about'); setMobileMenuOpen(false); }}
            className="w-full text-left py-2 px-3 rounded-lg bg-slate-800/50 text-white font-medium flex items-center gap-2"
          >
            <Building2 className="w-4 h-4 text-[#C5A059]" />
            <span>About C21® Corporate & Franchise</span>
          </button>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">Selected Currency:</span>
            <div className="flex gap-1 overflow-x-auto py-1">
              {CURRENCIES.map(curr => (
                <button
                  key={curr.code}
                  onClick={() => onSelectCurrency(curr.code)}
                  className={`px-2 py-1 rounded text-xs font-mono ${
                    selectedCurrency === curr.code ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {curr.code}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            {currentUser ? (
              <div className="space-y-2">
                <button
                  onClick={() => {
                    navigate(currentUser.role === 'owner' ? '/admin' : '/dashboard');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl text-center"
                >
                  {currentUser.role === 'owner' ? 'Owner Portal' : 'My Account Dashboard'}
                </button>
                <button
                  onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                  className="w-full py-2 bg-slate-800 text-red-400 font-semibold rounded-xl text-center"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => { navigate('/login'); setMobileMenuOpen(false); }}
                className="w-full py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl text-center shadow-lg shadow-amber-500/20"
              >
                Client Login / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
