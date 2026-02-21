import { pgTable, text, serial, integer, boolean, timestamp, numeric } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Collections: users, organizations, events, tickets, venues, businesses, serviceRequests, serviceQuotes, payments, cities, categories

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"), // "user", "organization", "admin"
  email: text("email"),
});

export const organizations = pgTable("organizations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  contactEmail: text("contact_email").notNull(),
  cityId: text("city_id").notNull().default("sydney"),
  approved: boolean("approved").notNull().default(false),
  userId: integer("user_id").references(() => users.id),
});

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  cityId: text("city_id").notNull().default("sydney"),
  venueId: integer("venue_id"),
  organizerId: integer("organizer_id").references(() => organizations.id),
  category: text("category").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  lat: numeric("lat"),
  lng: numeric("lng"),
  imageUrl: text("image_url"),
  isFeatured: boolean("is_featured").default(false),
  status: text("status").notNull().default("pending"), // pending, approved, live
});

export const ticketTypes = pgTable("ticket_types", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").references(() => events.id).notNull(),
  name: text("name").notNull(),
  price: integer("price").notNull(), // in cents
  quantity: integer("quantity").notNull(),
});

export const tickets = pgTable("tickets", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").references(() => events.id).notNull(),
  userId: integer("user_id").references(() => users.id).notNull(),
  ticketTypeId: integer("ticket_type_id").references(() => ticketTypes.id).notNull(),
  qrCode: text("qr_code").notNull(),
  status: text("status").notNull().default("valid"), // valid, used, cancelled
  purchasedAt: timestamp("purchased_at").defaultNow(),
});

export const businesses = pgTable("businesses", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  cityId: text("city_id").notNull().default("sydney"),
  lat: numeric("lat"),
  lng: numeric("lng"),
  serviceRadius: integer("service_radius"),
  isFeatured: boolean("is_featured").default(false),
  approved: boolean("approved").notNull().default(false),
  userId: integer("user_id").references(() => users.id),
});

export const venues = pgTable("venues", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  cityId: text("city_id").notNull().default("sydney"),
  capacity: integer("capacity"),
  lat: numeric("lat"),
  lng: numeric("lng"),
});

// Zod schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertOrganizationSchema = createInsertSchema(organizations).omit({ id: true });
export const insertEventSchema = createInsertSchema(events).omit({ id: true });
export const insertTicketTypeSchema = createInsertSchema(ticketTypes).omit({ id: true });
export const insertTicketSchema = createInsertSchema(tickets).omit({ id: true, purchasedAt: true });
export const insertBusinessSchema = createInsertSchema(businesses).omit({ id: true });
export const insertVenueSchema = createInsertSchema(venues).omit({ id: true });

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Organization = typeof organizations.$inferSelect;
export type InsertOrganization = z.infer<typeof insertOrganizationSchema>;
export type Event = typeof events.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type TicketType = typeof ticketTypes.$inferSelect;
export type InsertTicketType = z.infer<typeof insertTicketTypeSchema>;
export type Ticket = typeof tickets.$inferSelect;
export type InsertTicket = z.infer<typeof insertTicketSchema>;
export type Business = typeof businesses.$inferSelect;
export type InsertBusiness = z.infer<typeof insertBusinessSchema>;
export type Venue = typeof venues.$inferSelect;
export type InsertVenue = z.infer<typeof insertVenueSchema>;
