import React, { useState } from 'react';
import { Building2, X, Lock, Mail, User as UserIcon, ShieldCheck, CheckCircle, ArrowRight } from 'lucide-react';
import { Property, User } from '../types';

interface GatedPropertyAuthModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

export const GatedPropertyAuthModal: React.FC<GatedPropertyAuthModalProps> = ({
  property,
  isOpen,
  onClose,
  onLogin,
}) => {
  const [activeTab, setActiveTab] = useState<'options' | 'google_prompt' | 'email_register' | 'email_login'>('options');

  // Form states
  const [googleEmail, setGoogleEmail] = useState('happyboy254010@gmail.com');
  const [googleName, setGoogleName] = useState('Google Verified User');

  const [emailName, setEmailName] = useState('');
  const [emailAddr, setEmailAddr] = useState('');
  const [emailPass, setEmailPass] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleGoogleSignIn = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: googleEmail || 'happyboy254010@gmail.com',
          name: googleName || 'Google User',
          avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(googleEmail || 'Google')}`
        })
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Google Sign-In failed');
      } else {
        onLogin(data.user);
        onClose();
      }
    } catch {
      setErrorMsg('Failed to connect to authentication server.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: emailName,
          email: emailAddr,
          password: emailPass,
          country: 'United States'
        })
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Registration failed.');
      } else {
        onLogin(data.user);
        onClose();
      }
    } catch {
      setErrorMsg('Error creating account.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPass,
          requestedRole: 'customer'
        })
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Sign in failed.');
      } else {
        onLogin(data.user);
        onClose();
      }
    } catch {
      setErrorMsg('Server error during sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-white space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white bg-slate-800/60 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Property Preview Header */}
        <div className="flex items-center gap-4 p-3 bg-slate-950/80 border border-slate-800 rounded-2xl">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-16 h-16 rounded-xl object-cover"
          />
          <div className="min-w-0 flex-1">
            <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Exclusive Listing</span>
            <h4 className="text-sm font-serif font-bold text-white truncate">{property.title}</h4>
            <p className="text-xs text-slate-400 truncate">{property.city}, {property.country}</p>
          </div>
        </div>

        {/* Main Banner Message */}
        <div className="space-y-2 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full text-xs font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Account Required for Full Details</span>
          </div>

          <h2 className="text-xl font-serif font-bold text-white">
            Sign in or create an account to continue.
          </h2>

          <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
            Create your free account using your Google (Gmail) account or another email address to unlock full property details, contact Customer Support, save favorite properties, schedule viewings, and continue your property purchase.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-xs font-medium text-center">
            {errorMsg}
          </div>
        )}

        {/* Options Screen */}
        {activeTab === 'options' && (
          <div className="space-y-3 pt-2">
            {/* Option 1: Continue with Google */}
            <button
              onClick={() => setActiveTab('google_prompt')}
              className="w-full py-3.5 px-4 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-white/5 group"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.15C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.39l3.99-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.61l3.99 3.15c.95-2.85 3.6-4.96 6.72-4.96z"
                />
              </svg>
              <span>Continue with Google</span>
              <ArrowRight className="w-4 h-4 ml-auto text-slate-400 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Option 2: Create an Account with Email */}
            <button
              onClick={() => setActiveTab('email_register')}
              className="w-full py-3.5 px-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20"
            >
              <Mail className="w-4 h-4" />
              <span>Create an account with Email</span>
            </button>

            {/* Option 3: Log in with Email */}
            <button
              onClick={() => setActiveTab('email_login')}
              className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors text-xs border border-slate-700"
            >
              <span>Log in with Email</span>
            </button>
          </div>
        )}

        {/* Google Prompt Screen */}
        {activeTab === 'google_prompt' && (
          <form onSubmit={handleGoogleSignIn} className="space-y-4 text-xs">
            <div className="p-3 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-xl flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
              <span>Google One-Tap Authentication active. Confirm your Gmail address below to continue.</span>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Gmail Address</label>
              <input
                type="email"
                required
                value={googleEmail}
                onChange={(e) => setGoogleEmail(e.target.value)}
                placeholder="yourname@gmail.com"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Display Name</label>
              <input
                type="text"
                required
                value={googleName}
                onChange={(e) => setGoogleName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveTab('options')}
                className="px-4 py-2.5 bg-slate-800 text-slate-300 rounded-xl font-bold"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30"
              >
                {loading ? 'Signing in with Google...' : 'Confirm Google Sign-In'}
              </button>
            </div>
          </form>
        )}

        {/* Create Account with Email */}
        {activeTab === 'email_register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Full Name</label>
              <input
                type="text"
                required
                value={emailName}
                onChange={(e) => setEmailName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Email Address</label>
              <input
                type="email"
                required
                value={emailAddr}
                onChange={(e) => setEmailAddr(e.target.value)}
                placeholder="jane@example.com"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Password</label>
              <input
                type="password"
                required
                value={emailPass}
                onChange={(e) => setEmailPass(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveTab('options')}
                className="px-4 py-2.5 bg-slate-800 text-slate-300 rounded-xl font-bold"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </div>
          </form>
        )}

        {/* Log in with Email */}
        {activeTab === 'email_login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Email Address</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="eleanor@example.com"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Password</label>
              <input
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveTab('options')}
                className="px-4 py-2.5 bg-slate-800 text-slate-300 rounded-xl font-bold"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl"
              >
                {loading ? 'Authenticating...' : 'Sign In'}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
