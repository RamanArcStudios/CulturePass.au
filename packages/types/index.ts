export type CityId = "sydney";

export type UserRole = "user" | "organization" | "admin";

export interface Event {
  id: string;
  title: string;
  description: string;
  cityId: CityId;
  organizerId: string;
  category: "malayalee" | "onam" | "vishu" | "kerala-festival" | "community";
  startDate: string;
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
  status: "pending" | "approved" | "live" | "past";
  imageUrl: string;
  isFeatured: boolean;
  createdAt: string;
}

export interface Organization {
  id: string;
  name: string;
  role: "organization";
  cityId: CityId;
  contactEmail: string;
  approved: boolean;
}

export interface UserProfile {
  uid: string;
  role: UserRole;
  email: string;
  displayName?: string;
}
