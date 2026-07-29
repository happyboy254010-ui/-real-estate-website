import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_PROPERTIES } from './src/data/mockProperties';
import { Property, User, ViewingRequest, SupportMessage, SystemNotification, AuditLog, CustomerDocument } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// In-Memory Database Store (with sample pre-seeded data)
let propertiesStore: Property[] = [...INITIAL_PROPERTIES];

// Users store
let usersStore: User[] = [
  {
    id: 'user-cust-1',
    name: 'Eleanor Vance',
    email: 'eleanor@example.com',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    phone: '+1 (310) 555-0142',
    country: 'United States',
    createdAt: '2026-06-15T10:30:00.000Z',
    isVerified: true,
    isSuspended: false,
    lastActive: '5 minutes ago',
    documents: [
      {
        id: 'doc-1',
        fileName: 'ProofOfFunds_JPMorgan_2026.pdf',
        fileType: 'Proof of Funds',
        fileUrl: '#',
        fileSize: '2.4 MB',
        uploadedAt: '2026-07-01T14:20:00.000Z',
        status: 'approved'
      }
    ],
    savedPropertyIds: ['prop-101', 'prop-103', 'prop-104']
  }
];

// In-memory passwords map
let userPasswordsMap: Record<string, string> = {
  'eleanor@example.com': 'demo'
};

// Viewings store
let viewingsStore: ViewingRequest[] = [
  {
    id: 'view-1',
    propertyId: 'prop-101',
    propertyTitle: 'The Solstice Cliffside Villa',
    propertyImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80',
    propertyLocation: 'Malibu, California, US',
    customerId: 'user-cust-1',
    customerName: 'Eleanor Vance',
    customerEmail: 'eleanor@example.com',
    customerPhone: '+1 (310) 555-0142',
    requestedDate: '2026-08-05',
    requestedTime: '14:00',
    notes: 'Prefer private helicopter transfer from LAX if available.',
    status: 'confirmed',
    createdAt: '2026-07-20T11:00:00.000Z'
  }
];

// Support chat messages
let chatMessagesStore: SupportMessage[] = [
  {
    id: 'msg-1',
    conversationId: 'user-cust-1',
    senderId: 'user-owner-1',
    senderName: 'CENTURY 2l Global Concierge',
    senderRole: 'owner',
    text: 'Welcome to CENTURY 2l Global Luxury Concierge! How may our global advisory team assist your real estate search today?',
    createdAt: '2026-07-20T10:00:00.000Z',
    read: true
  },
  {
    id: 'msg-2',
    conversationId: 'user-cust-1',
    senderId: 'user-cust-1',
    senderName: 'Eleanor Vance',
    senderRole: 'customer',
    text: 'Hello, I submitted a viewing request for the Malibu villa on August 5th. Could you confirm if parking is included for guests?',
    createdAt: '2026-07-20T10:05:00.000Z',
    read: true
  },
  {
    id: 'msg-3',
    conversationId: 'user-cust-1',
    senderId: 'user-owner-1',
    senderName: 'CENTURY 2l Global Concierge',
    senderRole: 'owner',
    text: 'Yes Eleanor! The Malibu villa features a subterranean 6-car motorcourt plus a private guest parking turnaround. Your viewing is fully confirmed.',
    createdAt: '2026-07-20T10:08:00.000Z',
    read: true
  }
];

// Audit logs
let auditLogsStore: AuditLog[] = [
  {
    id: 'log-1',
    action: 'SYSTEM_INITIALIZATION',
    actorEmail: 'admin@century2l.com',
    actorRole: 'owner',
    target: 'Platform Engine',
    details: 'CENTURY 2l Global portal started with security protocols active.',
    timestamp: new Date().toISOString(),
    ipAddress: '127.0.0.1'
  }
];

// System Notifications
let notificationsStore: SystemNotification[] = [
  {
    id: 'notif-1',
    userId: 'user-cust-1',
    title: 'Viewing Confirmed',
    message: 'Your viewing request for The Solstice Cliffside Villa (Malibu) has been confirmed for Aug 5 at 14:00.',
    type: 'success',
    isRead: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'notif-admin-1',
    userId: 'user-owner-1',
    title: 'New Customer Registered',
    message: 'Eleanor Vance completed registration and submitted proof of funds.',
    type: 'info',
    isRead: false,
    createdAt: new Date().toISOString()
  }
];

function addAuditLog(action: string, actorEmail: string, actorRole: string, target: string, details: string) {
  auditLogsStore.unshift({
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    action,
    actorEmail,
    actorRole,
    target,
    details,
    timestamp: new Date().toISOString(),
    ipAddress: '127.0.0.1'
  });
}

function addNotification(userId: string, title: string, message: string, type: 'info' | 'success' | 'warning' | 'alert' = 'info') {
  notificationsStore.unshift({
    id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    userId,
    title,
    message,
    type,
    isRead: false,
    createdAt: new Date().toISOString()
  });
}

// REST API Endpoints

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', appName: 'CENTURY 2l Global', timestamp: new Date() });
});

// 2. Owner setup check & creation
app.get('/api/auth/owner-status', (req, res) => {
  const hasOwner = usersStore.some(u => u.role === 'owner');
  res.json({ ownerExists: hasOwner });
});

app.post('/api/auth/owner-setup', (req, res) => {
  const hasOwner = usersStore.some(u => u.role === 'owner');
  if (hasOwner) {
    return res.status(403).json({ error: 'Owner setup is permanently disabled. An Owner account already exists on CENTURY 2l Global.' });
  }

  const { name, email, password, confirmPassword } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Gmail address and password are required for Owner setup.' });
  }

  if (confirmPassword && password !== confirmPassword) {
    return res.status(400).json({ error: 'Password and Confirm Password do not match.' });
  }

  if (password.length < 4) {
    return res.status(400).json({ error: 'Password must be at least 4 characters long.' });
  }

  const ownerEmail = email.trim().toLowerCase();
  const ownerName = name?.trim() || 'Owner Administrator';

  const newOwner: User = {
    id: `user-owner-${Date.now()}`,
    name: ownerName,
    email: ownerEmail,
    role: 'owner',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
    createdAt: new Date().toISOString(),
    isVerified: true,
    isSuspended: false,
    lastActive: 'Just now',
    documents: [],
    savedPropertyIds: []
  };

  usersStore.unshift(newOwner);
  userPasswordsMap[ownerEmail] = password;

  addAuditLog('OWNER_ACCOUNT_CREATED', ownerEmail, 'owner', 'Platform Security', `Primary Owner account (${ownerEmail}) created via first-time setup.`);
  res.json({ message: 'Owner account successfully created!', user: newOwner });
});

// 3. Customer Registration (Email)
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, phone, country } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const existing = usersStore.find(u => u.email.toLowerCase() === cleanEmail);
  if (existing) {
    return res.status(400).json({ error: 'An account with this email address already exists.' });
  }

  const registrationDate = new Date();
  const newUser: User = {
    id: `user-cust-${Date.now()}`,
    name,
    email: cleanEmail,
    role: 'customer',
    phone: phone || '',
    country: country || 'United States',
    avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
    createdAt: registrationDate.toISOString(),
    isVerified: true,
    isSuspended: false,
    lastActive: 'Just now',
    signInMethod: 'Email',
    documents: [],
    savedPropertyIds: []
  };

  usersStore.push(newUser);
  userPasswordsMap[cleanEmail] = password;

  // Notify Owner with complete metadata required
  const owner = usersStore.find(u => u.role === 'owner');
  const formattedTime = registrationDate.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
  addAuditLog('CUSTOMER_REGISTERED_EMAIL', cleanEmail, 'customer', 'User Directory', `New customer ${name} registered via Email on ${formattedTime}.`);
  if (owner) {
    addNotification(
      owner.id, 
      'New Customer Registration (Email)', 
      `New User: ${name} | Email: ${cleanEmail} | Date: ${formattedTime} | Method: Email | Verification: Verified`, 
      'info'
    );
  }
  addNotification(newUser.id, 'Welcome to CENTURY 2l Global', 'Your luxury real estate account is active and verified.', 'success');

  res.json({ message: 'Registration successful!', user: newUser });
});

// 3b. Customer Google Sign-In / Registration
app.post('/api/auth/google', (req, res) => {
  const { email, name, avatar } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Google email address is required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  let user = usersStore.find(u => u.email.toLowerCase() === cleanEmail);

  if (user) {
    if (user.isSuspended) {
      return res.status(403).json({ error: 'Your account has been suspended by CENTURY 2l Global Administration.' });
    }
    user.lastActive = 'Just now';
    addAuditLog('USER_LOGIN_GOOGLE', cleanEmail, user.role, 'Session Auth', `User logged in via Google OAuth.`);
    return res.json({ message: 'Google Sign-In successful', user });
  }

  const registrationDate = new Date();
  const displayName = name || cleanEmail.split('@')[0].replace('.', ' ') || 'Google User';
  const newUser: User = {
    id: `user-cust-${Date.now()}`,
    name: displayName,
    email: cleanEmail,
    role: 'customer',
    avatar: avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(displayName)}`,
    createdAt: registrationDate.toISOString(),
    isVerified: true,
    isSuspended: false,
    lastActive: 'Just now',
    signInMethod: 'Google',
    documents: [],
    savedPropertyIds: []
  };

  usersStore.push(newUser);

  // Notify Owner Dashboard with all required metrics
  const owner = usersStore.find(u => u.role === 'owner');
  const formattedTime = registrationDate.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
  addAuditLog('CUSTOMER_REGISTERED_GOOGLE', cleanEmail, 'customer', 'Google OAuth', `New customer ${displayName} registered via Google on ${formattedTime}.`);
  if (owner) {
    addNotification(
      owner.id,
      'New Customer Registration (Google)',
      `New User: ${displayName} | Email: ${cleanEmail} | Date: ${formattedTime} | Method: Google | Verification: Verified`,
      'info'
    );
  }
  addNotification(newUser.id, 'Welcome to CENTURY 2l Global', 'Your Google account has been connected and verified.', 'success');

  res.json({ message: 'Google registration & login successful!', user: newUser });
});

// 4. Login
app.post('/api/auth/login', (req, res) => {
  const { email, password, requestedRole } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const user = usersStore.find(u => u.email.toLowerCase() === cleanEmail);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials. User not found.' });
  }

  // Check password
  const storedPassword = userPasswordsMap[cleanEmail];
  if (storedPassword && storedPassword !== password) {
    return res.status(401).json({ error: 'Invalid credentials. Incorrect password.' });
  }

  if (user.isSuspended) {
    return res.status(403).json({ error: 'Your account has been suspended by CENTURY 2l Global Administration.' });
  }

  if (requestedRole && requestedRole === 'owner' && user.role !== 'owner') {
    return res.status(403).json({ error: 'Access denied. You do not have Owner privileges for the Admin Portal.' });
  }

  user.lastActive = 'Just now';
  addAuditLog('USER_LOGIN', user.email, user.role, 'Session Auth', `User logged in as ${user.role}.`);
  if (user.role === 'customer') {
    const owner = usersStore.find(u => u.role === 'owner');
    if (owner) {
      addNotification(owner.id, 'Customer Activity', `${user.name} logged into their dashboard.`, 'info');
    }
  }

  res.json({ message: 'Login successful', user });
});

// 5. Profile & Document Updates
app.post('/api/auth/update-profile', (req, res) => {
  const { userId, name, phone, country, avatar } = req.body;
  const user = usersStore.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: 'User not found.' });

  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (country) user.country = country;
  if (avatar) user.avatar = avatar;

  addAuditLog('PROFILE_UPDATED', user.email, user.role, 'Account Profile', 'Updated personal profile information.');
  res.json({ message: 'Profile updated successfully', user });
});

app.post('/api/auth/upload-document', (req, res) => {
  const { userId, fileName, fileType, fileUrl, fileSize } = req.body;
  const user = usersStore.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: 'User not found.' });

  const doc: CustomerDocument = {
    id: `doc-${Date.now()}`,
    fileName: fileName || 'Financial_Document.pdf',
    fileType: fileType || 'Proof of Funds',
    fileUrl: fileUrl || '#',
    fileSize: fileSize || '1.8 MB',
    uploadedAt: new Date().toISOString(),
    status: 'pending'
  };

  user.documents.push(doc);
  addNotification('user-owner-1', 'New Document Uploaded', `${user.name} uploaded a ${fileType} for verification.`, 'alert');
  addAuditLog('DOCUMENT_UPLOADED', user.email, user.role, 'Document Vault', `Uploaded ${fileName} (${fileType}).`);

  res.json({ message: 'Document uploaded successfully and queued for Owner review.', document: doc, user });
});

// 6. Properties API (Search, Filter, CRUD)
app.get('/api/properties', (req, res) => {
  const { search, country, city, type, minPrice, maxPrice, bedrooms, bathrooms, minSqft, verifiedOnly, status, sort } = req.query;

  let results = [...propertiesStore];

  if (search) {
    const q = String(search).toLowerCase();
    results = results.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.neighborhood.toLowerCase().includes(q) ||
      p.propertyType.toLowerCase().includes(q)
    );
  }

  if (country) {
    results = results.filter(p => p.country.toLowerCase() === String(country).toLowerCase());
  }

  if (city) {
    results = results.filter(p => p.city.toLowerCase() === String(city).toLowerCase());
  }

  if (type) {
    results = results.filter(p => p.propertyType.toLowerCase() === String(type).toLowerCase());
  }

  if (minPrice) {
    results = results.filter(p => p.price >= Number(minPrice));
  }

  if (maxPrice) {
    results = results.filter(p => p.price <= Number(maxPrice));
  }

  if (bedrooms) {
    results = results.filter(p => p.bedrooms >= Number(bedrooms));
  }

  if (bathrooms) {
    results = results.filter(p => p.bathrooms >= Number(bathrooms));
  }

  if (minSqft) {
    results = results.filter(p => p.sqft >= Number(minSqft));
  }

  if (verifiedOnly === 'true') {
    results = results.filter(p => p.verified);
  }

  if (status) {
    results = results.filter(p => p.status.toLowerCase() === String(status).toLowerCase());
  }

  // Sorting
  if (sort === 'price-low') {
    results.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    results.sort((a, b) => b.price - a.price);
  } else if (sort === 'sqft-high') {
    results.sort((a, b) => b.sqft - a.sqft);
  } else {
    // Default newest
    results.sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime());
  }

  res.json({ properties: results, total: results.length });
});

app.get('/api/properties/:id', (req, res) => {
  const property = propertiesStore.find(p => p.id === req.params.id);
  if (!property) return res.status(404).json({ error: 'Property not found.' });

  // Increment view counter
  property.viewsCount = (property.viewsCount || 0) + 1;
  res.json({ property });
});

// Admin Add Property
app.post('/api/properties', (req, res) => {
  const newProperty: Property = {
    ...req.body,
    id: `prop-${Date.now()}`,
    createdDate: new Date().toISOString().split('T')[0],
    viewsCount: 1,
    verified: req.body.verified ?? true
  };

  propertiesStore.unshift(newProperty);
  addAuditLog('PROPERTY_ADDED', 'admin@century2l.com', 'owner', newProperty.title, `Added new listing in ${newProperty.city}, ${newProperty.country}.`);
  res.json({ message: 'Property listing published successfully', property: newProperty });
});

// Admin Edit Property
app.put('/api/properties/:id', (req, res) => {
  const index = propertiesStore.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Property not found.' });

  propertiesStore[index] = { ...propertiesStore[index], ...req.body };
  addAuditLog('PROPERTY_UPDATED', 'admin@century2l.com', 'owner', propertiesStore[index].title, 'Updated property listing details.');
  res.json({ message: 'Property updated successfully', property: propertiesStore[index] });
});

// Admin Delete Property
app.delete('/api/properties/:id', (req, res) => {
  const prop = propertiesStore.find(p => p.id === req.params.id);
  if (!prop) return res.status(404).json({ error: 'Property not found.' });

  propertiesStore = propertiesStore.filter(p => p.id !== req.params.id);
  addAuditLog('PROPERTY_DELETED', 'admin@century2l.com', 'owner', prop.title, `Deleted property listing ${req.params.id}.`);
  res.json({ message: 'Property removed from global listings.' });
});

// Save / Favorite Property Toggle
app.post('/api/properties/:id/save', (req, res) => {
  const { userId } = req.body;
  const user = usersStore.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: 'User not found.' });

  const propId = req.params.id;
  const exists = user.savedPropertyIds.includes(propId);

  if (exists) {
    user.savedPropertyIds = user.savedPropertyIds.filter(id => id !== propId);
  } else {
    user.savedPropertyIds.push(propId);
  }

  res.json({ saved: !exists, savedPropertyIds: user.savedPropertyIds });
});

// 7. Viewing Requests
app.get('/api/viewings', (req, res) => {
  const { userId, role } = req.query;
  if (role === 'owner') {
    return res.json({ viewings: viewingsStore });
  }

  const userViewings = viewingsStore.filter(v => v.customerId === userId);
  res.json({ viewings: userViewings });
});

app.post('/api/viewings', (req, res) => {
  const { propertyId, propertyTitle, propertyImage, propertyLocation, customerId, customerName, customerEmail, customerPhone, requestedDate, requestedTime, notes } = req.body;

  const newViewing: ViewingRequest = {
    id: `view-${Date.now()}`,
    propertyId,
    propertyTitle,
    propertyImage,
    propertyLocation,
    customerId,
    customerName,
    customerEmail,
    customerPhone,
    requestedDate,
    requestedTime,
    notes,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  viewingsStore.unshift(newViewing);
  addNotification('user-owner-1', 'New Viewing Request', `${customerName} requested a private viewing for ${propertyTitle} on ${requestedDate}.`, 'alert');
  addNotification(customerId, 'Viewing Request Submitted', `Your viewing request for ${propertyTitle} on ${requestedDate} at ${requestedTime} is now pending agent approval.`, 'info');
  addAuditLog('VIEWING_REQUESTED', customerEmail, 'customer', propertyTitle, `Requested viewing on ${requestedDate}.`);

  res.json({ message: 'Viewing request submitted successfully!', viewing: newViewing });
});

app.put('/api/viewings/:id', (req, res) => {
  const viewing = viewingsStore.find(v => v.id === req.params.id);
  if (!viewing) return res.status(404).json({ error: 'Viewing not found.' });

  const { status } = req.body;
  viewing.status = status;

  addNotification(viewing.customerId, 'Viewing Status Updated', `Your viewing for ${viewing.propertyTitle} is now ${status.toUpperCase()}.`, status === 'confirmed' ? 'success' : 'warning');
  addAuditLog('VIEWING_STATUS_CHANGED', 'admin@century2l.com', 'owner', viewing.propertyTitle, `Updated viewing status to ${status}.`);

  res.json({ message: 'Viewing request status updated.', viewing });
});

// 8. Live Support & Inquiries
app.get('/api/chat/messages', (req, res) => {
  const { conversationId } = req.query;
  if (!conversationId) {
    return res.json({ messages: chatMessagesStore });
  }

  const msgs = chatMessagesStore.filter(m => m.conversationId === conversationId);
  res.json({ messages: msgs });
});

app.post('/api/chat/messages', (req, res) => {
  const { conversationId, senderId, senderName, senderRole, text, attachments } = req.body;

  const msg: SupportMessage = {
    id: `msg-${Date.now()}`,
    conversationId: conversationId || senderId,
    senderId,
    senderName,
    senderRole,
    text,
    attachments: attachments || [],
    createdAt: new Date().toISOString(),
    read: false
  };

  chatMessagesStore.push(msg);

  // If customer sent, notify owner
  if (senderRole === 'customer') {
    addNotification('user-owner-1', 'New Customer Inquiry', `New message from ${senderName}: "${text.slice(0, 40)}..."`, 'info');
  }

  res.json({ message: 'Message sent', chatMessage: msg });
});

// 9. Admin Operations
app.get('/api/admin/customers', (req, res) => {
  const customers = usersStore.filter(u => u.role === 'customer');
  res.json({ customers });
});

app.put('/api/admin/customers/:id/status', (req, res) => {
  const user = usersStore.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'Customer not found.' });

  const { suspend } = req.body;
  user.isSuspended = Boolean(suspend);

  addAuditLog('CUSTOMER_STATUS_CHANGED', 'admin@century2l.com', 'owner', user.email, user.isSuspended ? 'Suspended customer account.' : 'Reactivated customer account.');
  res.json({ message: `Customer account ${user.isSuspended ? 'suspended' : 'reactivated'}.`, user });
});

app.delete('/api/admin/customers/:id', (req, res) => {
  const user = usersStore.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'Customer not found.' });

  usersStore = usersStore.filter(u => u.id !== req.params.id);
  addAuditLog('CUSTOMER_DELETED', 'admin@century2l.com', 'owner', user.email, 'Permanently removed customer record.');
  res.json({ message: 'Customer account deleted.' });
});

app.get('/api/admin/stats', (req, res) => {
  const totalProperties = propertiesStore.length;
  const totalCustomers = usersStore.filter(u => u.role === 'customer').length;
  const activeViewings = viewingsStore.filter(v => v.status === 'pending' || v.status === 'confirmed').length;
  
  let pendingDocs = 0;
  usersStore.forEach(u => {
    pendingDocs += u.documents.filter(d => d.status === 'pending').length;
  });

  const totalVolumeUSD = propertiesStore.reduce((acc, p) => acc + p.price, 0);
  const unreadInquiriesCount = chatMessagesStore.filter(m => !m.read && m.senderRole === 'customer').length;

  res.json({
    totalProperties,
    totalCustomers,
    activeViewings,
    pendingDocuments: pendingDocs,
    totalVolumeUSD,
    unreadInquiriesCount
  });
});

app.get('/api/admin/audit-logs', (req, res) => {
  res.json({ logs: auditLogsStore });
});

// 10. System Notifications
app.get('/api/notifications', (req, res) => {
  const { userId } = req.query;
  const userNotifs = notificationsStore.filter(n => n.userId === userId || userId === 'all');
  res.json({ notifications: userNotifs });
});

app.post('/api/notifications/mark-read', (req, res) => {
  const { notificationId, userId } = req.body;
  if (notificationId) {
    const n = notificationsStore.find(x => x.id === notificationId);
    if (n) n.isRead = true;
  } else if (userId) {
    notificationsStore.filter(x => x.userId === userId).forEach(x => x.isRead = true);
  }
  res.json({ success: true });
});

// 11. AI Property Insight Endpoint (Server-Side Gemini API)
app.post('/api/ai/property-insight', async (req, res) => {
  const { propertyId } = req.body;
  const property = propertiesStore.find(p => p.id === propertyId);
  if (!property) return res.status(404).json({ error: 'Property not found' });

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        insight: `**CENTURY 2l Luxury Analysis**: ${property.title} in ${property.city}, ${property.country} represents a high-conviction luxury real estate asset. Positioned in the prestigious ${property.neighborhood} enclave, the estimated capital appreciation index is exceptionally favorable. Key highlights include its ${property.sqft.toLocaleString()} sqft footprint, price of $${property.price.toLocaleString()}, and verified status.`
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are a world-class global luxury real estate advisor for CENTURY 2l Global. Provide a concise, professional 3-bullet luxury investment analysis and buyer advisory summary for this property:
Title: ${property.title}
Type: ${property.propertyType}
Location: ${property.neighborhood}, ${property.city}, ${property.country}
Price: $${property.price.toLocaleString()}
Bedrooms: ${property.bedrooms}, Bathrooms: ${property.bathrooms}, Sqft: ${property.sqft.toLocaleString()}
Features: ${property.features.join(', ')}

Keep it elegant, authoritative, and focused on investment potential, architectural exclusivity, and lifestyle value.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt
    });

    res.json({ insight: response.text });
  } catch (err: any) {
    console.error('Gemini API Error:', err);
    res.json({
      insight: `**CENTURY 2l Luxury Analysis**: ${property.title} in ${property.city}, ${property.country} stands out as a prime luxury asset with strong liquidity potential, architectural distinction, and premium lifestyle amenities.`
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CENTURY 2l Global Server active on http://localhost:${PORT}`);
  });
}

startServer();
