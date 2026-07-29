import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { PropertiesView } from './views/PropertiesView';
import { PropertyDetailView } from './views/PropertyDetailView';
import { CustomerDashboardView } from './views/CustomerDashboardView';
import { AuthView } from './views/AuthView';
import { AdminPortalView } from './views/AdminPortalView';
import { AboutView } from './views/AboutView';
import { PropertyCompareModal } from './components/PropertyCompareModal';
import { RequestViewingModal } from './components/RequestViewingModal';
import { LiveSupportChat } from './components/LiveSupportChat';
import { MortgageCalculator } from './components/MortgageCalculator';
import { GatedPropertyAuthModal } from './components/GatedPropertyAuthModal';
import { Property, User, ViewingRequest, SystemNotification } from './types';
import { INITIAL_PROPERTIES } from './data/mockProperties';
import { formatCurrency } from './utils/currency';
import { X, Heart, Trash2, ArrowRight } from 'lucide-react';

export default function App() {
  // Navigation State
  const [currentPath, setCurrentPath] = useState<string>(window.location.pathname || '/');
  
  // Data States
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('c21_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');
  const [savedPropertyIds, setSavedPropertyIds] = useState<string[]>(() => {
    return currentUser?.savedPropertyIds || ['prop-101', 'prop-103'];
  });
  const [comparedProperties, setComparedProperties] = useState<Property[]>([]);
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);
  const [viewings, setViewings] = useState<ViewingRequest[]>([]);

  // Selected Property for detail view
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  // UI Modal/Drawer states
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [requestViewingProp, setRequestViewingProp] = useState<Property | null>(null);
  const [isSupportChatOpen, setIsSupportChatOpen] = useState(false);
  const [inquiryContextProperty, setInquiryContextProperty] = useState<Property | null>(null);

  // Search Filter state
  const [filters, setFilters] = useState({
    search: '',
    country: '',
    city: '',
    propertyType: '',
    minPrice: 0,
    maxPrice: 50000000,
    bedrooms: 0,
    bathrooms: 0,
    minSqft: 0,
    verifiedOnly: false,
    status: '',
    sort: 'newest'
  });

  // URL Sync Navigation Helper
  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync user persistence
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('c21_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('c21_user');
    }
  }, [currentUser]);

  // Fetch properties from backend API
  const loadProperties = () => {
    const query = new URLSearchParams();
    if (filters.search) query.set('search', filters.search);
    if (filters.country) query.set('country', filters.country);
    if (filters.propertyType) query.set('type', filters.propertyType);
    if (filters.maxPrice) query.set('maxPrice', String(filters.maxPrice));
    if (filters.bedrooms) query.set('bedrooms', String(filters.bedrooms));
    if (filters.minSqft) query.set('minSqft', String(filters.minSqft));
    if (filters.verifiedOnly) query.set('verifiedOnly', 'true');
    if (filters.sort) query.set('sort', filters.sort);

    fetch(`/api/properties?${query.toString()}`)
      .then(res => res.json())
      .then(data => {
        if (data.properties) {
          setProperties(data.properties);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadProperties();
  }, [filters]);

  // Load user viewings & notifications
  useEffect(() => {
    if (currentUser) {
      fetch(`/api/viewings?userId=${currentUser.id}&role=${currentUser.role}`)
        .then(r => r.json())
        .then(d => setViewings(d.viewings || []))
        .catch(() => {});

      fetch(`/api/notifications?userId=${currentUser.id}`)
        .then(r => r.json())
        .then(d => setNotifications(d.notifications || []))
        .catch(() => {});
    }
  }, [currentUser]);

  // Toggle Save Favorite Property
  const handleToggleSave = (propertyId: string) => {
    if (savedPropertyIds.includes(propertyId)) {
      setSavedPropertyIds(prev => prev.filter(id => id !== propertyId));
    } else {
      setSavedPropertyIds(prev => [...prev, propertyId]);
    }

    if (currentUser) {
      fetch(`/api/properties/${propertyId}/save`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id })
      }).catch(() => {});
    }
  };

  // Toggle Compare Property
  const handleToggleCompare = (property: Property) => {
    if (comparedProperties.some(p => p.id === property.id)) {
      setComparedProperties(prev => prev.filter(p => p.id !== property.id));
    } else {
      if (comparedProperties.length >= 4) {
        alert('You can compare up to 4 properties simultaneously.');
        return;
      }
      setComparedProperties(prev => [...prev, property]);
    }
  };

  // Open Property Details
  const handleSelectProperty = (id: string) => {
    setSelectedPropertyId(id);
    navigate(`/property/${id}`);
  };

  // Filter Updates
  const handleUpdateFilters = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      country: '',
      city: '',
      propertyType: '',
      minPrice: 0,
      maxPrice: 50000000,
      bedrooms: 0,
      bathrooms: 0,
      minSqft: 0,
      verifiedOnly: false,
      status: '',
      sort: 'newest'
    });
  };

  // Add property (Admin)
  const handleAddProperty = async (newPropData: any) => {
    try {
      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPropData)
      });
      const data = await res.json();
      if (res.ok) {
        loadProperties();
      }
    } catch {}
  };

  // Update property (Admin)
  const handleUpdateProperty = async (id: string, updates: any) => {
    try {
      const res = await fetch(`/api/properties/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) loadProperties();
    } catch {}
  };

  // Delete property (Admin)
  const handleDeleteProperty = async (id: string) => {
    try {
      const res = await fetch(`/api/properties/${id}`, { method: 'DELETE' });
      if (res.ok) loadProperties();
    } catch {}
  };

  // User Document Upload handler
  const handleUploadDocument = async (fileType: string, fileName: string) => {
    if (!currentUser) return;
    try {
      const res = await fetch('/api/auth/upload-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          fileName,
          fileType,
          fileSize: '2.1 MB'
        })
      });
      const data = await res.json();
      if (data.user) {
        setCurrentUser(data.user);
      }
    } catch {}
  };

  // Update User Profile
  const handleUpdateProfile = async (name: string, phone: string, country: string) => {
    if (!currentUser) return;
    try {
      const res = await fetch('/api/auth/update-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUser.id, name, phone, country })
      });
      const data = await res.json();
      if (data.user) {
        setCurrentUser(data.user);
      }
    } catch {}
  };

  // Requested Viewing Submit
  const handleViewingSubmitted = (viewingData: any) => {
    fetch('/api/viewings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(viewingData)
    })
      .then(r => r.json())
      .then(data => {
        if (data.viewing) {
          setViewings(prev => [data.viewing, ...prev]);
        }
      })
      .catch(() => {});
  };

  const savedPropertiesList = properties.filter(p => savedPropertyIds.includes(p.id));
  const activePropertyDetail = properties.find(p => p.id === selectedPropertyId) || properties[0];

  // Router Renderer
  const renderCurrentView = () => {
    if (currentPath.startsWith('/property/')) {
      const propId = currentPath.split('/property/')[1] || selectedPropertyId;
      const prop = properties.find(p => p.id === propId) || activePropertyDetail;

      return (
        <>
          <PropertyDetailView
            property={prop}
            selectedCurrency={selectedCurrency}
            currentUser={currentUser}
            isSaved={savedPropertyIds.includes(prop.id)}
            isCompared={comparedProperties.some(cp => cp.id === prop.id)}
            onToggleSave={handleToggleSave}
            onToggleCompare={handleToggleCompare}
            onRequestViewing={() => setRequestViewingProp(prop)}
            onOpenInquiryChat={() => {
              setInquiryContextProperty(prop);
              setIsSupportChatOpen(true);
            }}
            onBack={() => navigate('/properties')}
          />

          {!currentUser && (
            <GatedPropertyAuthModal
              property={prop}
              isOpen={true}
              onClose={() => navigate('/properties')}
              onLogin={(user) => {
                setCurrentUser(user);
              }}
            />
          )}
        </>
      );
    }

    switch (currentPath) {
      case '/properties':
        return (
          <PropertiesView
            properties={properties}
            selectedCurrency={selectedCurrency}
            savedPropertyIds={savedPropertyIds}
            comparedPropertyIds={comparedProperties.map(p => p.id)}
            onToggleSave={handleToggleSave}
            onToggleCompare={handleToggleCompare}
            onSelectProperty={handleSelectProperty}
            filters={filters}
            onUpdateFilters={handleUpdateFilters}
            onResetFilters={handleResetFilters}
          />
        );

      case '/calculator':
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
            <h1 className="text-3xl font-serif font-bold text-white">Mortgage & Investment Calculator</h1>
            <MortgageCalculator selectedCurrency={selectedCurrency} />
          </div>
        );

      case '/about':
        return <AboutView navigate={navigate} />;

      case '/dashboard':
        if (!currentUser) {
          return <AuthView onLogin={setCurrentUser} navigate={navigate} initialMode="login" />;
        }
        return (
          <CustomerDashboardView
            currentUser={currentUser}
            savedProperties={savedPropertiesList}
            viewings={viewings}
            notifications={notifications}
            selectedCurrency={selectedCurrency}
            onToggleSave={handleToggleSave}
            onToggleCompare={handleToggleCompare}
            onSelectProperty={handleSelectProperty}
            onUploadDocument={handleUploadDocument}
            onUpdateProfile={handleUpdateProfile}
            comparedProperties={comparedProperties}
          />
        );

      case '/login':
        return <AuthView onLogin={setCurrentUser} navigate={navigate} initialMode="login" />;

      case '/admin':
        return (
          <AdminPortalView
            currentUser={currentUser}
            onLogin={setCurrentUser}
            onLogout={() => setCurrentUser(null)}
            navigate={navigate}
            properties={properties}
            onAddProperty={handleAddProperty}
            onUpdateProperty={handleUpdateProperty}
            onDeleteProperty={handleDeleteProperty}
          />
        );

      case '/':
      default:
        return (
          <HomeView
            properties={properties}
            selectedCurrency={selectedCurrency}
            savedPropertyIds={savedPropertyIds}
            comparedPropertyIds={comparedProperties.map(p => p.id)}
            onToggleSave={handleToggleSave}
            onToggleCompare={handleToggleCompare}
            onSelectProperty={handleSelectProperty}
            navigate={navigate}
            onSearch={(country, type) => {
              setFilters(prev => ({ ...prev, country, propertyType: type }));
            }}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Header */}
      <Header
        currentPath={currentPath}
        navigate={navigate}
        currentUser={currentUser}
        onLogout={() => {
          setCurrentUser(null);
          navigate('/');
        }}
        selectedCurrency={selectedCurrency}
        onSelectCurrency={setSelectedCurrency}
        savedCount={savedPropertyIds.length}
        compareCount={comparedProperties.length}
        notifications={notifications}
        onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)}
        onOpenCompareModal={() => setIsCompareModalOpen(true)}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {renderCurrentView()}
      </main>

      {/* Footer */}
      <Footer navigate={navigate} />

      {/* Floating Support Chat Widget */}
      <LiveSupportChat
        currentUser={currentUser}
        isOpen={isSupportChatOpen}
        onToggleOpen={() => setIsSupportChatOpen(!isSupportChatOpen)}
        inquiryContextProperty={inquiryContextProperty}
      />

      {/* Property Compare Modal */}
      <PropertyCompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        comparedProperties={comparedProperties}
        onRemoveCompare={(id) => setComparedProperties(prev => prev.filter(p => p.id !== id))}
        onClearAll={() => setComparedProperties([])}
        selectedCurrency={selectedCurrency}
        onSelectProperty={handleSelectProperty}
      />

      {/* Private Viewing Request Modal */}
      {requestViewingProp && (
        <RequestViewingModal
          isOpen={Boolean(requestViewingProp)}
          onClose={() => setRequestViewingProp(null)}
          property={requestViewingProp}
          currentUser={currentUser}
          onRequestSubmitted={handleViewingSubmitted}
        />
      )}

      {/* Saved Favorites Drawer */}
      {isSavedDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full flex flex-col p-6 shadow-2xl text-white">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 font-serif font-bold text-lg">
                <Heart className="w-5 h-5 text-red-500 fill-current" />
                <span>Saved Favorites ({savedPropertiesList.length})</span>
              </div>
              <button
                onClick={() => setIsSavedDrawerOpen(false)}
                className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {savedPropertiesList.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-12 italic">
                  No saved properties yet. Click the heart icon on any listing to save.
                </p>
              ) : (
                savedPropertiesList.map(p => (
                  <div key={p.id} className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between gap-3 text-xs">
                    <img src={p.images[0]} alt={p.title} className="w-14 h-14 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-white truncate">{p.title}</div>
                      <div className="text-slate-400 text-[11px] truncate">{p.city}, {p.country}</div>
                      <div className="text-amber-400 font-mono font-bold mt-0.5">
                        {formatCurrency(p.price, selectedCurrency)}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          handleSelectProperty(p.id);
                          setIsSavedDrawerOpen(false);
                        }}
                        className="p-2 text-slate-300 hover:text-amber-400"
                        title="View Property"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleToggleSave(p.id)}
                        className="p-2 text-slate-400 hover:text-red-400"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
