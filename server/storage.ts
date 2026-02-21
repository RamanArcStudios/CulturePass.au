import { db } from "./db";
import { 
  users, organizations, events, ticketTypes, tickets, businesses, venues,
  type User, type InsertUser,
  type Organization, type InsertOrganization,
  type Event, type InsertEvent,
  type TicketType, type InsertTicketType,
  type Ticket, type InsertTicket,
  type Business, type InsertBusiness,
  type Venue, type InsertVenue
} from "@shared/schema";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getEvents(cityId?: string, status?: string): Promise<Event[]>;
  getEvent(id: number): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: number, updates: Partial<InsertEvent>): Promise<Event>;
  
  getOrganizations(): Promise<Organization[]>;
  createOrganization(org: InsertOrganization): Promise<Organization>;
  
  getTicketsByEvent(eventId: number): Promise<Ticket[]>;
  getTicketsByUser(userId: number): Promise<Ticket[]>;
  createTicket(ticket: InsertTicket): Promise<Ticket>;
  
  getTicketTypes(eventId: number): Promise<TicketType[]>;
  createTicketType(ticketType: InsertTicketType): Promise<TicketType>;
  
  getBusinesses(): Promise<Business[]>;
  getVenues(): Promise<Venue[]>;
  
  getAdminStats(): Promise<{totalEvents: number, totalTickets: number, totalRevenue: number, activeOrganizations: number}>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }
  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }
  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }
  
  async getEvents(cityId?: string, status?: string): Promise<Event[]> {
    let query = db.select().from(events);
    // basic filtering for mock
    return await query;
  }
  async getEvent(id: number): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
  }
  async createEvent(event: InsertEvent): Promise<Event> {
    const [created] = await db.insert(events).values(event).returning();
    return created;
  }
  async updateEvent(id: number, updates: Partial<InsertEvent>): Promise<Event> {
    const [updated] = await db.update(events).set(updates).where(eq(events.id, id)).returning();
    return updated;
  }
  
  async getOrganizations(): Promise<Organization[]> {
    return await db.select().from(organizations);
  }
  async createOrganization(org: InsertOrganization): Promise<Organization> {
    const [created] = await db.insert(organizations).values(org).returning();
    return created;
  }
  
  async getTicketsByEvent(eventId: number): Promise<Ticket[]> {
    return await db.select().from(tickets).where(eq(tickets.eventId, eventId));
  }
  async getTicketsByUser(userId: number): Promise<Ticket[]> {
    return await db.select().from(tickets).where(eq(tickets.userId, userId));
  }
  async createTicket(ticket: InsertTicket): Promise<Ticket> {
    const [created] = await db.insert(tickets).values(ticket).returning();
    return created;
  }
  
  async getTicketTypes(eventId: number): Promise<TicketType[]> {
    return await db.select().from(ticketTypes).where(eq(ticketTypes.eventId, eventId));
  }
  async createTicketType(ticketType: InsertTicketType): Promise<TicketType> {
    const [created] = await db.insert(ticketTypes).values(ticketType).returning();
    return created;
  }
  
  async getBusinesses(): Promise<Business[]> {
    return await db.select().from(businesses);
  }
  async getVenues(): Promise<Venue[]> {
    return await db.select().from(venues);
  }
  
  async getAdminStats() {
    const allEvents = await db.select().from(events);
    const allTickets = await db.select().from(tickets);
    const allOrgs = await db.select().from(organizations);
    
    // Mock revenue calc
    const totalRevenue = allTickets.length * 5000; // $50 mock per ticket
    
    return {
      totalEvents: allEvents.length,
      totalTickets: allTickets.length,
      totalRevenue,
      activeOrganizations: allOrgs.filter(o => o.approved).length
    };
  }
}

export const storage = new DatabaseStorage();
