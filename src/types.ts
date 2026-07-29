export type PropertyStatus = 'Available' | 'Under Offer' | 'Sold';

export type PropertyType = 
  | 'Villa' 
  | 'Penthouse' 
  | 'Apartment' 
  | 'Mansion' 
  | 'Estate' 
  | 'Waterfront' 
  | 'Townhouse' 
  | 'Commercial';

export interface NearbyLandmark {
  name: string;
  distance: string;
  type: 'airport' | 'beach' | 'school' | 'shopping' | 'hospital' | 'park' | 'metro';
}

export interface Agent {
  name: string;
  title: string;
  photo: string;
  phone: string;
  email: string;
  rating: number;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number; // in USD
  formattedPrice?: string;
  country: string;
  countryCode: string;
  state: string;
  city: string;
  neighborhood: string;
  address: string;
  propertyType: PropertyType;
  status: PropertyStatus;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  pricePerSqft?: number;
  yearBuilt: number;
  features: string[];
  images: string[];
  verified: boolean;
  isFeatured: boolean;
  isLuxury: boolean;
  createdDate: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  agent: Agent;
  nearbyLandmarks: NearbyLandmark[];
  viewsCount?: number;
}

export type UserRole = 'customer' | 'owner';

export interface CustomerDocument {
  id: string;
  fileName: string;
  fileType: 'Proof of Funds' | 'Passport/ID' | 'Pre-Approval Letter' | 'Other';
  fileUrl: string;
  fileSize: string;
  uploadedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  country?: string;
  createdAt: string;
  isVerified: boolean;
  isSuspended: boolean;
  lastActive: string;
  signInMethod?: 'Google' | 'Email';
  documents: CustomerDocument[];
  savedPropertyIds: string[];
}

export interface ViewingRequest {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  propertyLocation: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  requestedDate: string;
  requestedTime: string;
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface ChatAttachment {
  name: string;
  url: string;
  type: 'image' | 'pdf' | 'document';
}

export interface SupportMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: 'customer' | 'owner' | 'ai';
  text: string;
  attachments?: ChatAttachment[];
  createdAt: string;
  read: boolean;
}

export interface SystemNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  actorEmail: string;
  actorRole: string;
  target: string;
  details: string;
  timestamp: string;
  ipAddress: string;
}

export interface AdminStats {
  totalProperties: number;
  totalCustomers: number;
  activeViewings: number;
  pendingDocuments: number;
  totalVolumeUSD: number;
  unreadInquiriesCount: number;
}

export interface Currency {
  code: string;
  symbol: string;
  rate: number; // multiplier from USD
  name: string;
}
