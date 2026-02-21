import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingEvents = await storage.getEvents();
  if (existingEvents.length === 0) {
    // create org
    const org = await storage.createOrganization({
      name: "Sydney Malayalee Association",
      contactEmail: "contact@sydneymaliyalees.com",
      cityId: "sydney",
      approved: true
    });
    
    const d = new Date();
    const event = await storage.createEvent({
      title: "Onam Festival 2025",
      description: "Annual Onam celebration with traditional sadhya, games and cultural programs.",
      cityId: "sydney",
      organizerId: org.id,
      category: "festival",
      startDate: new Date(d.getTime() + 86400000 * 30),
      endDate: new Date(d.getTime() + 86400000 * 30 + 36000000),
      status: "approved",
      isFeatured: true,
      imageUrl: "https://images.unsplash.com/photo-1604928141064-207cea6f571f"
    });
    
    await storage.createTicketType({
      eventId: event.id,
      name: "General Admission",
      price: 5000,
      quantity: 500
    });
  }
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Call seed func
  seedDatabase().catch(console.error);

  // Mock Auth
  app.post(api.auth.login.path, async (req, res) => {
    try {
      const input = api.auth.login.input.parse(req.body);
      let user = await storage.getUserByUsername(input.username);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      // Set session (mocked)
      res.json(user);
    } catch (e) {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  app.post(api.auth.register.path, async (req, res) => {
    try {
      const input = api.auth.register.input.parse(req.body);
      const user = await storage.createUser({
        username: input.username,
        password: input.password,
        role: input.role || "user"
      });
      res.status(201).json(user);
    } catch (e) {
      if (e instanceof z.ZodError) {
        return res.status(400).json({ message: e.errors[0].message });
      }
      res.status(400).json({ message: "Registration failed" });
    }
  });

  app.get(api.events.list.path, async (req, res) => {
    const events = await storage.getEvents(req.query.cityId as string, req.query.status as string);
    res.json(events);
  });

  app.get(api.events.get.path, async (req, res) => {
    const event = await storage.getEvent(Number(req.params.id));
    if (!event) return res.status(404).json({ message: "Not found" });
    res.json(event);
  });

  app.post(api.events.create.path, async (req, res) => {
    try {
      const input = api.events.create.input.parse(req.body);
      const event = await storage.createEvent(input);
      res.status(201).json(event);
    } catch (e) {
      if (e instanceof z.ZodError) return res.status(400).json({ message: e.errors[0].message });
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.patch(api.events.update.path, async (req, res) => {
    try {
      const input = api.events.update.input.parse(req.body);
      const event = await storage.updateEvent(Number(req.params.id), input);
      res.json(event);
    } catch (e) {
      res.status(400).json({ message: "Update failed" });
    }
  });

  app.get(api.organizations.list.path, async (req, res) => {
    const orgs = await storage.getOrganizations();
    res.json(orgs);
  });

  app.post(api.organizations.create.path, async (req, res) => {
    try {
      const input = api.organizations.create.input.parse(req.body);
      const org = await storage.createOrganization(input);
      res.status(201).json(org);
    } catch (e) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.get(api.tickets.list.path, async (req, res) => {
    const tickets = await storage.getTicketsByEvent(Number(req.params.eventId));
    res.json(tickets);
  });

  app.get(api.tickets.myTickets.path, async (req, res) => {
    // mock user id 1
    const tickets = await storage.getTicketsByUser(1);
    res.json(tickets);
  });

  app.post(api.tickets.create.path, async (req, res) => {
    try {
      const input = api.tickets.create.input.parse(req.body);
      const ticket = await storage.createTicket({
        ...input,
        qrCode: Math.random().toString(36).substring(7)
      });
      res.status(201).json(ticket);
    } catch (e) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.get(api.ticketTypes.list.path, async (req, res) => {
    const types = await storage.getTicketTypes(Number(req.params.eventId));
    res.json(types);
  });

  app.post(api.ticketTypes.create.path, async (req, res) => {
    try {
      const input = api.ticketTypes.create.input.parse(req.body);
      const tt = await storage.createTicketType(input);
      res.status(201).json(tt);
    } catch (e) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.get(api.businesses.list.path, async (req, res) => {
    res.json(await storage.getBusinesses());
  });

  app.get(api.venues.list.path, async (req, res) => {
    res.json(await storage.getVenues());
  });

  app.get(api.admin.stats.path, async (req, res) => {
    res.json(await storage.getAdminStats());
  });

  return httpServer;
}
