import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Building2, 
  Users, 
  Calendar, 
  FileText, 
  MessageSquare, 
  Plus, 
  Edit3, 
  Trash2, 
  Download, 
  UserX, 
  UserCheck, 
  Lock, 
  CheckCircle, 
  AlertTriangle, 
  DollarSign, 
  BarChart3,
  Search,
  X,
  Eye,
  Activity
} from 'lucide-react';
import { Property, User, ViewingRequest, SupportMessage, AuditLog, AdminStats } from '../types';
import { formatCurrency } from '../utils/currency';

interface AdminPortalViewProps {
  currentUser: User | null;
  onLogin: (user: User) => void;
  onLogout: () => void;
  navigate: (path: string) => void;
  properties: Property[];
  onAddProperty: (p: any) => void;
  onUpdateProperty: (id: string, updates: any) => void;
  onDeleteProperty: (id: string) => void;
}

export const AdminPortalView: React.FC<AdminPortalViewProps> = ({
  currentUser,
  onLogin,
  onLogout,
  navigate,
  properties,
  onAddProperty,
  onUpdateProperty,
  onDeleteProperty,
}) => {
  const [ownerExists, setOwnerExists] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'properties' | 'customers' | 'viewings' | 'documents' | 'chat' | 'logs'>('overview');
  
  // Auth Form states
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [setupName, setSetupName] = useState('Owner Administrator');
  const [setupEmail, setSetupEmail] = useState('');
  const [setupPassword, setSetupPassword] = useState('');
  const [setupConfirmPassword, setSetupConfirmPassword] = useState('');

  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Data states
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [customers, setCustomers] = useState<User[]>([]);
  const [viewings, setViewings] = useState<ViewingRequest[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [chatMessages, setChatMessages] = useState<SupportMessage[]>([]);
  const [replyText, setReplyText] = useState('');
  const [selectedCustomerChat, setSelectedCustomerChat] = useState<string>('user-cust-1');

  // Property Modal State
  const [showPropertyModal, setShowPropertyModal] = useState(false);
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(null);
  const [propForm, setPropForm] = useState({
    title: '',
    description: '',
    price: 10000000,
    country: 'United States',
    state: 'California',
    city: 'Los Angeles',
    neighborhood: 'Bel Air',
    address: '1000 Bel Air Road',
    propertyType: 'Villa' as any,
    status: 'Available' as any,
    bedrooms: 5,
    bathrooms: 6,
    sqft: 8500,
    yearBuilt: 2024,
    featuresStr: 'Private Pool, Ocean View, Smart Home, Wine Cellar, 24/7 Security',
    imagesStr: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80',
    verified: true,
    isFeatured: true,
    isLuxury: true
  });

  // Check Owner setup status on mount
  useEffect(() => {
    fetch('/api/auth/owner-status')
      .then(res => res.json())
      .then(data => setOwnerExists(data.ownerExists))
      .catch(() => setOwnerExists(true));
  }, []);

  // Fetch admin dashboard data when logged in as owner
  useEffect(() => {
    if (currentUser && currentUser.role === 'owner') {
      fetchAdminData();
    }
  }, [currentUser]);

  const fetchAdminData = () => {
    fetch('/api/admin/stats').then(r => r.json()).then(setStats).catch(() => {});
    fetch('/api/admin/customers').then(r => r.json()).then(d => setCustomers(d.customers || [])).catch(() => {});
    fetch('/api/viewings?role=owner').then(r => r.json()).then(d => setViewings(d.viewings || [])).catch(() => {});
    fetch('/api/admin/audit-logs').then(r => r.json()).then(d => setAuditLogs(d.logs || [])).catch(() => {});
    fetch('/api/chat/messages').then(r => r.json()).then(d => setChatMessages(d.messages || [])).catch(() => {});
  };

  // First-launch Owner Setup Handler
  const handleOwnerSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (setupPassword !== setupConfirmPassword) {
      setAuthError('Passwords do not match. Please ensure Password and Confirm Password are identical.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/owner-setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: setupName, 
          email: setupEmail, 
          password: setupPassword,
          confirmPassword: setupConfirmPassword
        })
      });
      const data = await res.json();

      if (!res.ok) {
        setAuthError(data.error || 'Setup failed');
      } else {
        setAuthSuccess('Owner account successfully established! Permanent owner setup is now locked.');
        setOwnerExists(true);
        setTimeout(() => {
          onLogin(data.user);
        }, 1200);
      }
    } catch {
      setAuthError('Server error creating Owner account.');
    } finally {
      setLoading(false);
    }
  };

  // Owner Login Handler
  const handleOwnerLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: adminEmail, password: adminPassword, requestedRole: 'owner' })
      });
      const data = await res.json();

      if (!res.ok) {
        setAuthError(data.error || 'Invalid credentials');
      } else {
        onLogin(data.user);
      }
    } catch {
      setAuthError('Server error during Owner login.');
    } finally {
      setLoading(false);
    }
  };

  // Admin Actions
  const handleToggleSuspendUser = async (userId: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/admin/customers/${userId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ suspend: !currentStatus })
      });
      if (res.ok) fetchAdminData();
    } catch {}
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this customer account permanently?')) return;
    try {
      const res = await fetch(`/api/admin/customers/${userId}`, { method: 'DELETE' });
      if (res.ok) fetchAdminData();
    } catch {}
  };

  const handleUpdateViewingStatus = async (viewingId: string, status: string) => {
    try {
      const res = await fetch(`/api/viewings/${viewingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) fetchAdminData();
    } catch {}
  };

  const handleSendAdminReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    const msg = {
      conversationId: selectedCustomerChat,
      senderId: currentUser?.id || 'owner',
      senderName: 'CENTURY 2l Owner Concierge',
      senderRole: 'owner' as const,
      text: replyText
    };

    try {
      const res = await fetch('/api/chat/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(msg)
      });
      if (res.ok) {
        setReplyText('');
        fetchAdminData();
      }
    } catch {}
  };

  const handleExportCustomers = () => {
    const jsonStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(customers, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", jsonStr);
    dlAnchor.setAttribute("download", `CENTURY2l_Customer_Export_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
  };

  // Save or Update Property Handler
  const handleSavePropertyForm = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: propForm.title,
      description: propForm.description,
      price: Number(propForm.price),
      country: propForm.country,
      state: propForm.state,
      city: propForm.city,
      neighborhood: propForm.neighborhood,
      address: propForm.address,
      propertyType: propForm.propertyType,
      status: propForm.status,
      bedrooms: Number(propForm.bedrooms),
      bathrooms: Number(propForm.bathrooms),
      sqft: Number(propForm.sqft),
      yearBuilt: Number(propForm.yearBuilt),
      features: propForm.featuresStr.split(',').map(s => s.trim()).filter(Boolean),
      images: propForm.imagesStr.split(',').map(s => s.trim()).filter(Boolean),
      verified: propForm.verified,
      isFeatured: propForm.isFeatured,
      isLuxury: propForm.isLuxury,
      coordinates: { lat: 34.0522, lng: -118.2437 },
      agent: {
        name: currentUser?.name || 'Arthur Sterling',
        title: 'Managing Director - Global Luxury',
        photo: currentUser?.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
        phone: '+1 (800) 210-9000',
        email: currentUser?.email || 'admin@century2l.com',
        rating: 5.0
      },
      nearbyLandmarks: [
        { name: 'International Airport', distance: '12 miles', type: 'airport' as const }
      ]
    };

    if (editingPropertyId) {
      onUpdateProperty(editingPropertyId, payload);
    } else {
      onAddProperty(payload);
    }

    setShowPropertyModal(false);
    setEditingPropertyId(null);
    fetchAdminData();
  };

  // IF NOT LOGGED IN AS OWNER
  if (!currentUser || currentUser.role !== 'owner') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-8 shadow-2xl text-white space-y-6">
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-white">
              Owner Administration Portal
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              RESTRICTED ACCESS • /admin
            </p>
          </div>

          {authError && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-xs">
              {authError}
            </div>
          )}

          {authSuccess && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs">
              {authSuccess}
            </div>
          )}

          {/* FIRST LAUNCH OWNER SETUP */}
          {ownerExists === false ? (
            <form onSubmit={handleOwnerSetupSubmit} className="space-y-4 text-xs">
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-300 rounded-xl text-[11px] leading-relaxed">
                <strong>First-Time Owner Setup:</strong> No Owner account exists for CENTURY 2l Global. Create your Owner credentials below. This setup page will be permanently disabled after submission.
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Gmail (Email Address)</label>
                <input
                  type="email"
                  required
                  value={setupEmail}
                  onChange={(e) => setSetupEmail(e.target.value)}
                  placeholder="owner@gmail.com"
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={setupPassword}
                  onChange={(e) => setSetupPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Confirm Password</label>
                <input
                  type="password"
                  required
                  value={setupConfirmPassword}
                  onChange={(e) => setSetupConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-amber-500 text-slate-950 font-extrabold rounded-xl shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-colors"
              >
                {loading ? 'Creating Owner Account...' : 'Create Owner Account & Lock Setup'}
              </button>
            </form>
          ) : (
            /* OWNER LOGIN */
            <form onSubmit={handleOwnerLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Owner Email Address</label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="Enter owner email address..."
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-amber-500 text-slate-950 font-extrabold rounded-xl shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-colors"
              >
                {loading ? 'Verifying Credentials...' : 'Sign In to Owner Portal'}
              </button>
            </form>
          )}

        </div>
      </div>
    );
  }

  // LOGGED IN OWNER PORTAL VIEW
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-white">
      
      {/* Top Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 font-bold flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-white">CENTURY 2l Owner Portal</h1>
            <p className="text-xs text-slate-400 font-mono">Master Administrator: {currentUser.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPropertyModal(true)}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow"
          >
            <Plus className="w-4 h-4" />
            <span>Add Property Listing</span>
          </button>
          <button
            onClick={onLogout}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto bg-slate-900 border border-slate-800 p-1.5 rounded-2xl text-xs font-bold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'overview' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
          }`}
        >
          KPI Overview
        </button>
        <button
          onClick={() => setActiveTab('properties')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'properties' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
          }`}
        >
          Properties ({properties.length})
        </button>
        <button
          onClick={() => setActiveTab('customers')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'customers' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
          }`}
        >
          Customers ({customers.length})
        </button>
        <button
          onClick={() => setActiveTab('viewings')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'viewings' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
          }`}
        >
          Viewing Requests ({viewings.length})
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'chat' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
          }`}
        >
          Live Message Center
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'logs' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
          }`}
        >
          Audit Logs ({auditLogs.length})
        </button>
      </div>

      {/* Tab 1: KPI Overview */}
      {activeTab === 'overview' && stats && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Total Portfolio Volume</span>
              <div className="text-2xl font-serif font-bold text-amber-400">${(stats.totalVolumeUSD / 1000000).toFixed(1)}M</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Active Listings</span>
              <div className="text-2xl font-serif font-bold text-white">{stats.totalProperties}</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Registered Clients</span>
              <div className="text-2xl font-serif font-bold text-white">{stats.totalCustomers}</div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Active Viewing Requests</span>
              <div className="text-2xl font-serif font-bold text-emerald-400">{stats.activeViewings}</div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4">
            <h3 className="text-sm font-bold text-white">Recent Security & Activity Logs</h3>
            <div className="space-y-2 text-xs">
              {auditLogs.slice(0, 5).map(log => (
                <div key={log.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-amber-400 font-mono">{log.action}</span>
                    <span className="text-slate-300 ml-2">{log.details}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Property Management */}
      {activeTab === 'properties' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 overflow-x-auto text-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Global Listings Directory</h3>
            <button
              onClick={() => {
                setEditingPropertyId(null);
                setShowPropertyModal(true);
              }}
              className="px-3 py-1.5 bg-amber-500 text-slate-950 font-bold rounded-lg"
            >
              + Add Property
            </button>
          </div>

          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold">
                <th className="py-3 px-2">Property</th>
                <th className="py-3 px-2">Location</th>
                <th className="py-3 px-2">Price (USD)</th>
                <th className="py-3 px-2">Type</th>
                <th className="py-3 px-2">Status</th>
                <th className="py-3 px-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map(p => (
                <tr key={p.id} className="border-b border-slate-800/60 hover:bg-slate-850">
                  <td className="py-3 px-2 font-bold text-white flex items-center gap-2">
                    <img src={p.images[0]} alt="" className="w-9 h-9 rounded-lg object-cover" />
                    <span className="truncate max-w-[200px]">{p.title}</span>
                  </td>
                  <td className="py-3 px-2 text-slate-300">{p.city}, {p.country}</td>
                  <td className="py-3 px-2 font-mono text-amber-400 font-bold">${p.price.toLocaleString()}</td>
                  <td className="py-3 px-2 text-slate-300">{p.propertyType}</td>
                  <td className="py-3 px-2 font-bold text-emerald-400">{p.status}</td>
                  <td className="py-3 px-2 text-right space-x-2">
                    <button
                      onClick={() => {
                        onUpdateProperty(p.id, { status: p.status === 'Available' ? 'Under Offer' : 'Available' });
                      }}
                      className="px-2 py-1 bg-slate-800 text-slate-300 rounded hover:text-white text-[10px]"
                    >
                      Status
                    </button>
                    <button
                      onClick={() => onDeleteProperty(p.id)}
                      className="px-2 py-1 bg-red-900/40 text-red-400 rounded hover:bg-red-900 text-[10px]"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Customer Management */}
      {activeTab === 'customers' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 text-xs overflow-x-auto">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Registered Customer Accounts</h3>
            <button
              onClick={handleExportCustomers}
              className="px-3 py-1.5 bg-slate-800 text-amber-400 font-bold rounded-lg flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Customer Data (JSON)</span>
            </button>
          </div>

          <table className="w-full text-left border-collapse min-w-[850px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold">
                <th className="py-3 px-2">Customer</th>
                <th className="py-3 px-2">Email</th>
                <th className="py-3 px-2">Registered Date/Time</th>
                <th className="py-3 px-2">Method</th>
                <th className="py-3 px-2">Verification</th>
                <th className="py-3 px-2">Status</th>
                <th className="py-3 px-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map(c => (
                <tr key={c.id} className="border-b border-slate-800/60 hover:bg-slate-850">
                  <td className="py-3 px-2 font-bold text-white flex items-center gap-2">
                    <img src={c.avatar} alt="" className="w-7 h-7 rounded-full" />
                    <span>{c.name}</span>
                  </td>
                  <td className="py-3 px-2 font-mono text-slate-300">{c.email}</td>
                  <td className="py-3 px-2 text-slate-400 font-mono text-[11px]">
                    {c.createdAt ? new Date(c.createdAt).toLocaleString('en-US', { dateStyle: 'short', timeStyle: 'short' }) : '2026-01-01'}
                  </td>
                  <td className="py-3 px-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      c.signInMethod === 'Google' 
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' 
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                      {c.signInMethod || 'Email'}
                    </span>
                  </td>
                  <td className="py-3 px-2 font-bold">
                    {c.isVerified ? (
                      <span className="text-emerald-400 text-[11px]">✓ Verified</span>
                    ) : (
                      <span className="text-amber-400 text-[11px]">Pending</span>
                    )}
                  </td>
                  <td className="py-3 px-2 font-bold">
                    {c.isSuspended ? (
                      <span className="text-red-400">Suspended</span>
                    ) : (
                      <span className="text-emerald-400">Active</span>
                    )}
                  </td>
                  <td className="py-3 px-2 text-right space-x-2">
                    <button
                      onClick={() => handleToggleSuspendUser(c.id, c.isSuspended)}
                      className="px-2.5 py-1 bg-slate-800 text-amber-300 rounded text-[10px] hover:bg-slate-700"
                    >
                      {c.isSuspended ? 'Reactivate' : 'Suspend'}
                    </button>
                    <button
                      onClick={() => handleDeleteUser(c.id)}
                      className="px-2.5 py-1 bg-red-900/40 text-red-400 rounded text-[10px] hover:bg-red-900"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 4: Viewing Requests */}
      {activeTab === 'viewings' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-white">Pending & Confirmed Viewing Requests</h3>
          <div className="space-y-3">
            {viewings.map(v => (
              <div key={v.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-white text-sm">{v.propertyTitle}</div>
                  <div className="text-slate-400 text-[11px]">Client: {v.customerName} ({v.customerEmail})</div>
                  <div className="text-amber-400 font-mono text-[11px] mt-0.5">Date: {v.requestedDate} at {v.requestedTime}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleUpdateViewingStatus(v.id, 'confirmed')}
                    className="px-3 py-1.5 bg-emerald-500 text-slate-950 font-bold rounded-lg text-[10px]"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => handleUpdateViewingStatus(v.id, 'cancelled')}
                    className="px-3 py-1.5 bg-slate-800 text-red-400 font-bold rounded-lg text-[10px]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Live Message Center */}
      {activeTab === 'chat' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-white">Owner Customer Inquiries Inbox</h3>
          <div className="max-h-60 overflow-y-auto space-y-2 border border-slate-800 p-3 rounded-2xl bg-slate-950">
            {chatMessages.map(m => (
              <div key={m.id} className="p-2 rounded bg-slate-900 border border-slate-800">
                <span className="font-bold text-amber-400">{m.senderName}: </span>
                <span className="text-slate-200">{m.text}</span>
              </div>
            ))}
          </div>
          <form onSubmit={handleSendAdminReply} className="flex gap-2">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Send concierge reply to customer..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
            />
            <button type="submit" className="px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl">
              Send Reply
            </button>
          </form>
        </div>
      )}

      {/* Tab 6: Audit Logs */}
      {activeTab === 'logs' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3 text-xs">
          <h3 className="text-sm font-bold text-white">Platform System Security Audit Trail</h3>
          <div className="space-y-2 font-mono">
            {auditLogs.map(log => (
              <div key={log.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-300">
                <span className="text-amber-400 font-bold">[{log.timestamp}]</span> {log.action} by {log.actorEmail} ({log.actorRole}) - {log.details}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add / Edit Property Modal */}
      {showPropertyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl text-white space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-serif font-bold">Add / Edit Property Listing</h3>
              <button onClick={() => setShowPropertyModal(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePropertyForm} className="space-y-3">
              <div>
                <label className="block font-semibold mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={propForm.title}
                  onChange={(e) => setPropForm({ ...propForm, title: e.target.value })}
                  placeholder="The Sky Palace Villa"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea
                  rows={3}
                  value={propForm.description}
                  onChange={(e) => setPropForm({ ...propForm, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Price (USD)</label>
                  <input
                    type="number"
                    value={propForm.price}
                    onChange={(e) => setPropForm({ ...propForm, price: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Property Type</label>
                  <select
                    value={propForm.propertyType}
                    onChange={(e: any) => setPropForm({ ...propForm, propertyType: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  >
                    <option value="Villa">Villa</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Mansion">Mansion</option>
                    <option value="Estate">Estate</option>
                    <option value="Waterfront">Waterfront</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Country</label>
                  <input
                    type="text"
                    value={propForm.country}
                    onChange={(e) => setPropForm({ ...propForm, country: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">City</label>
                  <input
                    type="text"
                    value={propForm.city}
                    onChange={(e) => setPropForm({ ...propForm, city: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Neighborhood</label>
                  <input
                    type="text"
                    value={propForm.neighborhood}
                    onChange={(e) => setPropForm({ ...propForm, neighborhood: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Bedrooms</label>
                  <input
                    type="number"
                    value={propForm.bedrooms}
                    onChange={(e) => setPropForm({ ...propForm, bedrooms: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Bathrooms</label>
                  <input
                    type="number"
                    value={propForm.bathrooms}
                    onChange={(e) => setPropForm({ ...propForm, bathrooms: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Sqft</label>
                  <input
                    type="number"
                    value={propForm.sqft}
                    onChange={(e) => setPropForm({ ...propForm, sqft: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Image URLs (comma separated)</label>
                <input
                  type="text"
                  value={propForm.imagesStr}
                  onChange={(e) => setPropForm({ ...propForm, imagesStr: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Features (comma separated)</label>
                <input
                  type="text"
                  value={propForm.featuresStr}
                  onChange={(e) => setPropForm({ ...propForm, featuresStr: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-500 text-slate-950 font-extrabold rounded-xl shadow-lg shadow-amber-500/20"
              >
                Publish Listing to Global Network
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
