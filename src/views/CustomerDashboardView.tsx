import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Heart, 
  Scale, 
  Calendar, 
  FileText, 
  Bell, 
  Upload, 
  ShieldCheck, 
  CheckCircle, 
  Clock, 
  XCircle,
  KeyRound,
  Building2,
  Trash2
} from 'lucide-react';
import { User, Property, ViewingRequest, CustomerDocument, SystemNotification } from '../types';
import { PropertyCard } from '../components/PropertyCard';
import { formatCurrency } from '../utils/currency';

interface CustomerDashboardViewProps {
  currentUser: User;
  savedProperties: Property[];
  viewings: ViewingRequest[];
  notifications: SystemNotification[];
  selectedCurrency: string;
  onToggleSave: (id: string) => void;
  onToggleCompare: (p: Property) => void;
  onSelectProperty: (id: string) => void;
  onUploadDocument: (fileType: string, fileName: string) => void;
  onUpdateProfile: (name: string, phone: string, country: string) => void;
  comparedProperties: Property[];
}

export const CustomerDashboardView: React.FC<CustomerDashboardViewProps> = ({
  currentUser,
  savedProperties,
  viewings,
  notifications,
  selectedCurrency,
  onToggleSave,
  onToggleCompare,
  onSelectProperty,
  onUploadDocument,
  onUpdateProfile,
  comparedProperties,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'saved' | 'viewings' | 'documents' | 'profile'>('overview');
  
  // Profile Form state
  const [name, setName] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [country, setCountry] = useState(currentUser.country || 'United States');
  const [profileMsg, setProfileMsg] = useState('');

  // Document Upload state
  const [docType, setDocType] = useState<'Proof of Funds' | 'Passport/ID' | 'Pre-Approval Letter'>('Proof of Funds');
  const [docName, setDocName] = useState('');
  const [uploadMsg, setUploadMsg] = useState('');

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(name, phone, country);
    setProfileMsg('Profile updated successfully!');
    setTimeout(() => setProfileMsg(''), 3000);
  };

  const handleDocSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;
    onUploadDocument(docType, docName);
    setDocName('');
    setUploadMsg('Document uploaded and queued for Owner review.');
    setTimeout(() => setUploadMsg(''), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-white">
      
      {/* Account Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="flex items-center gap-4">
          <img
            src={currentUser.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80'}
            alt={currentUser.name}
            className="w-16 h-16 rounded-full object-cover ring-4 ring-amber-500/30"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-serif font-bold text-white">{currentUser.name}</h1>
              {currentUser.isVerified && (
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Verified Client</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5">{currentUser.email}</p>
            <p className="text-[11px] text-amber-400 font-semibold mt-1">
              Member since {new Date(currentUser.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Quick Tabs */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 overflow-x-auto max-w-full">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'overview' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'saved' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Saved ({savedProperties.length})
          </button>
          <button
            onClick={() => setActiveTab('viewings')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'viewings' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Viewings ({viewings.length})
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'documents' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Document Vault
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'profile' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Settings
          </button>
        </div>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>Saved Luxury Residences</span>
                <Heart className="w-5 h-5 text-red-400" />
              </div>
              <div className="text-3xl font-serif font-bold text-white">{savedProperties.length}</div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>Scheduled Private Viewings</span>
                <Calendar className="w-5 h-5 text-amber-400" />
              </div>
              <div className="text-3xl font-serif font-bold text-white">{viewings.length}</div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>Financial Documents</span>
                <FileText className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-3xl font-serif font-bold text-white">{currentUser.documents?.length || 0}</div>
            </div>
          </div>

          {/* Recent Viewings Preview */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-serif font-bold text-white">Your Viewing Schedule</h3>
            {viewings.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-4">No private viewing requests submitted yet.</p>
            ) : (
              <div className="space-y-3">
                {viewings.map(v => (
                  <div key={v.id} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between gap-4 text-xs">
                    <div className="flex items-center gap-3">
                      <img src={v.propertyImage} alt={v.propertyTitle} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <div className="font-bold text-white">{v.propertyTitle}</div>
                        <div className="text-slate-400 text-[11px]">{v.propertyLocation}</div>
                        <div className="text-amber-400 font-mono text-[10px] mt-0.5">Date: {v.requestedDate} at {v.requestedTime}</div>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      v.status === 'confirmed' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}>
                      {v.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* Tab 2: Saved Properties */}
      {activeTab === 'saved' && (
        <div className="space-y-6">
          <h2 className="text-xl font-serif font-bold text-white">Your Saved Favorites</h2>
          {savedProperties.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 p-12 text-center rounded-3xl text-slate-400 text-xs">
              You haven't saved any property listings yet. Browse global listings and click the heart icon to curate your favorites.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {savedProperties.map(property => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  selectedCurrency={selectedCurrency}
                  isSaved={true}
                  isCompared={comparedProperties.some(cp => cp.id === property.id)}
                  onToggleSave={onToggleSave}
                  onToggleCompare={onToggleCompare}
                  onSelectProperty={onSelectProperty}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Scheduled Viewings */}
      {activeTab === 'viewings' && (
        <div className="space-y-6">
          <h2 className="text-xl font-serif font-bold text-white">Private Viewing Schedule</h2>
          {viewings.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 p-12 text-center rounded-3xl text-slate-400 text-xs">
              No viewing requests on file.
            </div>
          ) : (
            <div className="space-y-4">
              {viewings.map(v => (
                <div key={v.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-4">
                    <img src={v.propertyImage} alt={v.propertyTitle} className="w-16 h-16 rounded-xl object-cover" />
                    <div>
                      <div className="text-sm font-bold text-white">{v.propertyTitle}</div>
                      <div className="text-slate-400">{v.propertyLocation}</div>
                      <div className="text-amber-400 font-mono mt-1">Requested: {v.requestedDate} at {v.requestedTime}</div>
                      {v.notes && <div className="text-slate-500 italic text-[11px] mt-0.5">Notes: "{v.notes}"</div>}
                    </div>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                    v.status === 'confirmed' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}>
                    {v.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Document Vault */}
      {activeTab === 'documents' && (
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-serif font-bold text-white">Document Vault & Proof of Funds</h2>
            <p className="text-xs text-slate-400">
              Upload required financial verification, proof of funds, or passport identification to unlock off-market ultra-luxury properties.
            </p>
          </div>

          {/* Upload Form */}
          <form onSubmit={handleDocSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Document Category</label>
                <select
                  value={docType}
                  onChange={(e: any) => setDocType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                >
                  <option value="Proof of Funds">Proof of Funds (Bank Letter)</option>
                  <option value="Passport/ID">Passport / Government ID</option>
                  <option value="Pre-Approval Letter">Mortgage Pre-Approval</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">File Name or Reference</label>
                <input
                  type="text"
                  required
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="e.g. JPMorgan_Proof_Of_Funds_2026.pdf"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              <span>Submit Document for Review</span>
            </button>

            {uploadMsg && <div className="text-xs text-emerald-400 font-semibold pt-1">{uploadMsg}</div>}
          </form>

          {/* Documents Table */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
            <h3 className="text-sm font-bold text-white">Uploaded Documents</h3>
            {(!currentUser.documents || currentUser.documents.length === 0) ? (
              <p className="text-xs text-slate-500 italic py-4">No documents uploaded yet.</p>
            ) : (
              <div className="space-y-3">
                {currentUser.documents.map(doc => (
                  <div key={doc.id} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-amber-400" />
                      <div>
                        <div className="font-bold text-white">{doc.fileName}</div>
                        <div className="text-[10px] text-slate-400">{doc.fileType} • Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      doc.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 5: Profile Settings */}
      {activeTab === 'profile' && (
        <form onSubmit={handleProfileSave} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl max-w-xl space-y-4 text-xs">
          <h2 className="text-lg font-serif font-bold text-white">Account Profile & Security</h2>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">Primary Country of Residence</label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl"
          >
            Save Changes
          </button>

          {profileMsg && <div className="text-emerald-400 font-semibold">{profileMsg}</div>}
        </form>
      )}

    </div>
  );
};
