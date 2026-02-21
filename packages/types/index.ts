export type CityId = 'sydney';

export type UserRole = 'user' | 'organization' | 'admin';

export interface Event {
  id: string;
  title: string;
  description: string;
  cityId: CityId;
  organizerId: string;
  category: 'malayalee' | 'kerala-festival' | 'onam' | 'vishu' | 'cultural' | 'community';
  startDate: string; // ISO 8601
  endDate: string;
  venue: string;
  lat: number;
  lng: number;
  ticketTypes: Array<{
    name: string;
    price: number;
    quantity: number;
    sold: number;
  }>;
  status: 'pending' | 'approved' | 'live' | 'past';
  imageUrl: string;
  isFeatured: boolean;
  createdAt: string;
}

export interface Organization {
  id: string;
  name: string;
  role: 'organization';
  cityId: CityId;
  contactEmail: string;
  contactPhone: string;
  approved: boolean;
  logoUrl?: string;
}

export interface Ticket {
  id: string;
  eventId: string;
  userId: string;
  type: string;
  price: number;
  qrToken: string;
  used: boolean;
  purchasedAt: string;
}

export interface User {
  uid: string;
  role: UserRole;
  email: string;
  displayName?: string;
  cityId?: CityId;
}