import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingEvents = await storage.getEvents();
  if (existingEvents.length > 1) return;

  const org1 = await storage.createOrganization({
    name: "Sydney Malayalee Association",
    contactEmail: "contact@sydneymalayalees.com",
    cityId: "sydney",
    approved: true,
  });

  const org2 = await storage.createOrganization({
    name: "Kerala Cultural Forum",
    contactEmail: "info@keralaculture.au",
    cityId: "sydney",
    approved: true,
  });

  const org3 = await storage.createOrganization({
    name: "Multicultural Arts Sydney",
    contactEmail: "arts@multiculturalsydney.com",
    cityId: "sydney",
    approved: false,
  });

  const d = new Date();

  const eventsData = [
    {
      title: "Onam Festival 2025",
      description: "Annual Onam celebration with traditional sadhya, pookalam, Thiruvathira dance, and cultural programs featuring 500+ community members.",
      category: "festival",
      organizerId: org1.id,
      startDate: new Date(d.getTime() + 86400000 * 30),
      endDate: new Date(d.getTime() + 86400000 * 30 + 36000000),
      status: "approved",
      isFeatured: true,
      imageUrl: "https://images.unsplash.com/photo-1604928141064-207cea6f571f?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Vishu Kani Morning Celebration",
      description: "Welcome the Malayalam New Year with traditional Vishu Kani display, sadhya, and fireworks at dawn.",
      category: "festival",
      organizerId: org1.id,
      startDate: new Date(d.getTime() + 86400000 * 60),
      endDate: new Date(d.getTime() + 86400000 * 60 + 28800000),
      status: "approved",
      isFeatured: true,
      imageUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Classical Carnatic Night",
      description: "An enchanting evening of South Indian classical Carnatic music featuring renowned artists from Kerala and Tamil Nadu.",
      category: "music",
      organizerId: org2.id,
      startDate: new Date(d.getTime() + 86400000 * 14),
      endDate: new Date(d.getTime() + 86400000 * 14 + 14400000),
      status: "approved",
      isFeatured: true,
      imageUrl: "https://images.unsplash.com/photo-1514525253440-b393452e8770?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Bollywood Beats: Live DJ Night",
      description: "Dance the night away to the hottest Bollywood and Malayalam hits with DJ Arun. All ages welcome.",
      category: "music",
      organizerId: org2.id,
      startDate: new Date(d.getTime() + 86400000 * 7),
      endDate: new Date(d.getTime() + 86400000 * 7 + 18000000),
      status: "approved",
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1571266028243-d220c6a3deb2?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Kerala Mural Painting Workshop",
      description: "Learn the ancient art of Kerala mural painting from master artist Rajesh Nair. All materials provided.",
      category: "arts",
      organizerId: org2.id,
      startDate: new Date(d.getTime() + 86400000 * 21),
      endDate: new Date(d.getTime() + 86400000 * 21 + 10800000),
      status: "approved",
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1460661418742-19ad0d9007ef?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Kathakali Dance Performance",
      description: "Witness the grandeur of traditional Kathakali dance-drama with full costume and live percussion ensemble.",
      category: "arts",
      organizerId: org1.id,
      startDate: new Date(d.getTime() + 86400000 * 45),
      endDate: new Date(d.getTime() + 86400000 * 45 + 10800000),
      status: "approved",
      isFeatured: true,
      imageUrl: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Kerala Cuisine Masterclass",
      description: "Hands-on cooking class featuring authentic Kerala dishes: appam, stew, fish curry, and payasam. Take home recipes included.",
      category: "food",
      organizerId: org1.id,
      startDate: new Date(d.getTime() + 86400000 * 10),
      endDate: new Date(d.getTime() + 86400000 * 10 + 14400000),
      status: "approved",
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Sadhya: The Grand Feast",
      description: "Experience a traditional 26-dish Kerala Sadhya served on banana leaves. Vegetarian feast celebrating harvest season.",
      category: "food",
      organizerId: org2.id,
      startDate: new Date(d.getTime() + 86400000 * 35),
      endDate: new Date(d.getTime() + 86400000 * 35 + 14400000),
      status: "approved",
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Malayalam Language Class for Kids",
      description: "Fun and interactive Malayalam language classes for children ages 5-12. Games, songs, and storytelling included.",
      category: "workshop",
      organizerId: org1.id,
      startDate: new Date(d.getTime() + 86400000 * 3),
      endDate: new Date(d.getTime() + 86400000 * 3 + 7200000),
      status: "approved",
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Ayurveda & Wellness Retreat",
      description: "Half-day retreat exploring traditional Ayurvedic practices, yoga, and meditation for modern wellbeing.",
      category: "workshop",
      organizerId: org2.id,
      startDate: new Date(d.getTime() + 86400000 * 18),
      endDate: new Date(d.getTime() + 86400000 * 18 + 18000000),
      status: "approved",
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Sydney Malayalee Meetup",
      description: "Monthly community meetup for Malayalees in Sydney. Networking, chai, and good conversations.",
      category: "community",
      organizerId: org1.id,
      startDate: new Date(d.getTime() + 86400000 * 5),
      endDate: new Date(d.getTime() + 86400000 * 5 + 10800000),
      status: "approved",
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1529156069898-49953bc4ddc5?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Cricket Tournament: Kerala Premier League",
      description: "Annual cricket tournament for the Malayalee community in Sydney. 16 teams compete for the KPL trophy.",
      category: "community",
      organizerId: org2.id,
      startDate: new Date(d.getTime() + 86400000 * 40),
      endDate: new Date(d.getTime() + 86400000 * 42),
      status: "approved",
      isFeatured: true,
      imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Holi Festival of Colors",
      description: "Celebrate the festival of colors with music, dance, and organic colors. Family-friendly event with food stalls.",
      category: "festival",
      organizerId: org2.id,
      startDate: new Date(d.getTime() + 86400000 * 50),
      endDate: new Date(d.getTime() + 86400000 * 50 + 28800000),
      status: "live",
      isFeatured: true,
      imageUrl: "https://images.unsplash.com/photo-1496024840928-4c417adf211d?w=800&q=80",
      cityId: "sydney",
    },
    {
      title: "Diwali Night Market",
      description: "A vibrant night market celebrating Diwali with traditional sweets, handicrafts, rangoli, and spectacular fireworks.",
      category: "festival",
      organizerId: org1.id,
      startDate: new Date(d.getTime() + 86400000 * 70),
      endDate: new Date(d.getTime() + 86400000 * 70 + 21600000),
      status: "approved",
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=800&q=80",
      cityId: "sydney",
    },
  ];

  for (const eventData of eventsData) {
    const event = await storage.createEvent(eventData);
    await storage.createTicketType({
      eventId: event.id,
      name: "General Admission",
      price: 2500 + Math.floor(Math.random() * 5000),
      quantity: 200 + Math.floor(Math.random() * 300),
    });
    if (Math.random() > 0.5) {
      await storage.createTicketType({
        eventId: event.id,
        name: "VIP",
        price: 8000 + Math.floor(Math.random() * 7000),
        quantity: 50 + Math.floor(Math.random() * 50),
      });
    }
  }

  // Create admin user
  await storage.createUser({ username: "admin", password: "admin123", role: "admin" });
  await storage.createUser({ username: "organizer", password: "org123", role: "organization" });
  await storage.createUser({ username: "user1", password: "user123", role: "user" });
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  seedDatabase().catch(console.error);

  // Auth: Login
  app.post(api.auth.login.path, async (req, res) => {
    try {
      const input = api.auth.login.input.parse(req.body);
      const user = await storage.getUserByUsername(input.username);
      if (!user || user.password !== input.password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      (req.session as any).userId = user.id;
      res.json(user);
    } catch (e) {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  // Auth: Register
  app.post(api.auth.register.path, async (req, res) => {
    try {
      const input = api.auth.register.input.parse(req.body);
      const existing = await storage.getUserByUsername(input.username);
      if (existing) return res.status(400).json({ message: "Username already taken" });
      const user = await storage.createUser({
        username: input.username,
        password: input.password,
        role: input.role || "user",
      });
      (req.session as any).userId = user.id;
      res.status(201).json(user);
    } catch (e) {
      if (e instanceof z.ZodError) return res.status(400).json({ message: e.errors[0].message });
      res.status(400).json({ message: "Registration failed" });
    }
  });

  // Auth: Current user
  app.get(api.auth.me.path, async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId) return res.status(401).json({ message: "Not authenticated" });
    const user = await storage.getUser(userId);
    if (!user) return res.status(401).json({ message: "User not found" });
    res.json(user);
  });

  // Auth: Logout
  app.post(api.auth.logout.path, (req, res) => {
    req.session.destroy(() => {
      res.json({});
    });
  });

  // Events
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

  // Organizations
  app.get(api.organizations.list.path, async (req, res) => {
    res.json(await storage.getOrganizations());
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

  // Tickets
  app.get(api.tickets.list.path, async (req, res) => {
    res.json(await storage.getTicketsByEvent(Number(req.params.eventId)));
  });

  app.get(api.tickets.myTickets.path, async (req, res) => {
    const userId = (req.session as any)?.userId;
    if (!userId) return res.json([]);
    res.json(await storage.getTicketsByUser(userId));
  });

  app.post(api.tickets.create.path, async (req, res) => {
    try {
      const input = api.tickets.create.input.parse(req.body);
      const ticket = await storage.createTicket({
        ...input,
        qrCode: `CP-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      });
      res.status(201).json(ticket);
    } catch (e) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  // Ticket Types
  app.get(api.ticketTypes.list.path, async (req, res) => {
    res.json(await storage.getTicketTypes(Number(req.params.eventId)));
  });

  app.post(api.ticketTypes.create.path, async (req, res) => {
    try {
      const input = api.ticketTypes.create.input.parse(req.body);
      res.status(201).json(await storage.createTicketType(input));
    } catch (e) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  // Businesses & Venues
  app.get(api.businesses.list.path, async (req, res) => {
    res.json(await storage.getBusinesses());
  });

  app.get(api.venues.list.path, async (req, res) => {
    res.json(await storage.getVenues());
  });

  // Admin Stats
  app.get(api.admin.stats.path, async (req, res) => {
    res.json(await storage.getAdminStats());
  });

  return httpServer;
}
