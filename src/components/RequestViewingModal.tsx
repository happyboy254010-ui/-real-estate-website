import React, { useState } from 'react';
import { X, Calendar, Clock, User, Mail, Phone, CheckCircle, MessageSquare } from 'lucide-react';
import { Property, User as UserType } from '../types';

interface RequestViewingModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: Property;
  currentUser: UserType | null;
  onRequestSubmitted: (data: any) => void;
}

export const RequestViewingModal: React.FC<RequestViewingModalProps> = ({
  isOpen,
  onClose,
  property,
  currentUser,
  onRequestSubmitted,
}) => {
  const [requestedDate, setRequestedDate] = useState('');
  const [requestedTime, setRequestedTime] = useState('14:00');
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      onRequestSubmitted({
        propertyId: property.id,
        propertyTitle: property.title,
        propertyImage: property.images[0],
        propertyLocation: `${property.city}, ${property.country}`,
        customerId: currentUser?.id || 'guest',
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        requestedDate,
        requestedTime,
        notes
      });

      setIsSubmitting(false);
      setSuccess(true);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden text-white">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              Private Advisory
            </span>
            <h2 className="text-xl font-serif font-bold text-white mt-1">
              Schedule a Private Viewing
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {success ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-serif font-bold text-white">Viewing Request Submitted!</h3>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm mx-auto">
              Thank you {name}. Your private viewing request for <strong className="text-amber-400">{property.title}</strong> on {requestedDate} at {requestedTime} has been dispatched to our senior advisory team.
            </p>
            <button
              onClick={() => {
                setSuccess(false);
                onClose();
              }}
              className="mt-4 px-6 py-2.5 bg-amber-500 text-slate-950 text-xs font-extrabold rounded-xl"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            
            {/* Property Summary */}
            <div className="flex items-center gap-3 p-3 bg-slate-950 border border-slate-800 rounded-xl">
              <img src={property.images[0]} alt={property.title} className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <div className="font-bold text-white line-clamp-1">{property.title}</div>
                <div className="text-slate-400 text-[11px]">{property.neighborhood}, {property.city}, {property.country}</div>
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Requested Date</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={requestedDate}
                  onChange={(e) => setRequestedDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Preferred Slot</label>
                <select
                  value={requestedTime}
                  onChange={(e) => setRequestedTime(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="10:00">10:00 AM (Morning)</option>
                  <option value="12:00">12:00 PM (Noon)</option>
                  <option value="14:00">02:00 PM (Afternoon)</option>
                  <option value="16:00">04:00 PM (Late Afternoon)</option>
                  <option value="18:00">06:00 PM (Sunset Viewing)</option>
                </select>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Lord / Lady / Mr / Ms..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Special Request Notes */}
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Special Requirements (Optional)</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Private transfer arrangement, security detail clearance, translator requirements..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl shadow-lg shadow-amber-500/20 transition-all text-xs"
            >
              {isSubmitting ? 'Dispatching Request...' : 'Confirm Private Viewing Request'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
