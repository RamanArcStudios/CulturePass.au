import { z } from 'zod';
import { 
  insertUserSchema, users,
  insertOrganizationSchema, organizations,
  insertEventSchema, events,
  insertTicketTypeSchema, ticketTypes,
  insertTicketSchema, tickets,
  insertBusinessSchema, businesses,
  insertVenueSchema, venues
} from './schema';

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
  unauthorized: z.object({ message: z.string() }),
};

export const api = {
  auth: {
    login: {
      method: 'POST' as const,
      path: '/api/login' as const,
      input: z.object({ username: z.string(), password: z.string() }),
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.unauthorized,
      }
    },
    logout: {
      method: 'POST' as const,
      path: '/api/logout' as const,
      responses: { 200: z.void() }
    },
    register: {
      method: 'POST' as const,
      path: '/api/register' as const,
      input: z.object({ username: z.string(), password: z.string(), role: z.enum(['user', 'organization', 'admin']).optional() }),
      responses: {
        201: z.custom<typeof users.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    me: {
      method: 'GET' as const,
      path: '/api/user' as const,
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.unauthorized,
      }
    }
  },
  events: {
    list: {
      method: 'GET' as const,
      path: '/api/events' as const,
      input: z.object({ status: z.string().optional(), cityId: z.string().optional() }).optional(),
      responses: { 200: z.array(z.custom<typeof events.$inferSelect>()) }
    },
    get: {
      method: 'GET' as const,
      path: '/api/events/:id' as const,
      responses: { 
        200: z.custom<typeof events.$inferSelect>(),
        404: errorSchemas.notFound 
      }
    },
    create: {
      method: 'POST' as const,
      path: '/api/events' as const,
      input: insertEventSchema.extend({
        startDate: z.coerce.date(),
        endDate: z.coerce.date(),
        venueId: z.coerce.number().optional(),
        organizerId: z.coerce.number().optional()
      }),
      responses: {
        201: z.custom<typeof events.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    update: {
      method: 'PATCH' as const,
      path: '/api/events/:id' as const,
      input: insertEventSchema.partial().extend({
        startDate: z.coerce.date().optional(),
        endDate: z.coerce.date().optional(),
        venueId: z.coerce.number().optional(),
        organizerId: z.coerce.number().optional()
      }),
      responses: {
        200: z.custom<typeof events.$inferSelect>(),
        404: errorSchemas.notFound,
      }
    }
  },
  organizations: {
    list: {
      method: 'GET' as const,
      path: '/api/organizations' as const,
      responses: { 200: z.array(z.custom<typeof organizations.$inferSelect>()) }
    },
    create: {
      method: 'POST' as const,
      path: '/api/organizations' as const,
      input: insertOrganizationSchema.extend({ userId: z.coerce.number().optional() }),
      responses: {
        201: z.custom<typeof organizations.$inferSelect>(),
        400: errorSchemas.validation,
      }
    }
  },
  tickets: {
    list: {
      method: 'GET' as const,
      path: '/api/events/:eventId/tickets' as const,
      responses: { 200: z.array(z.custom<typeof tickets.$inferSelect>()) }
    },
    myTickets: {
      method: 'GET' as const,
      path: '/api/tickets/me' as const,
      responses: { 200: z.array(z.custom<typeof tickets.$inferSelect>()) }
    },
    create: {
      method: 'POST' as const,
      path: '/api/tickets' as const,
      input: insertTicketSchema.extend({ 
        eventId: z.coerce.number(), 
        userId: z.coerce.number(),
        ticketTypeId: z.coerce.number() 
      }),
      responses: {
        201: z.custom<typeof tickets.$inferSelect>(),
        400: errorSchemas.validation,
      }
    }
  },
  ticketTypes: {
    list: {
      method: 'GET' as const,
      path: '/api/events/:eventId/ticket-types' as const,
      responses: { 200: z.array(z.custom<typeof ticketTypes.$inferSelect>()) }
    },
    create: {
      method: 'POST' as const,
      path: '/api/events/:eventId/ticket-types' as const,
      input: insertTicketTypeSchema.extend({ 
        eventId: z.coerce.number(),
        price: z.coerce.number(),
        quantity: z.coerce.number()
      }),
      responses: {
        201: z.custom<typeof ticketTypes.$inferSelect>(),
        400: errorSchemas.validation,
      }
    }
  },
  businesses: {
    list: {
      method: 'GET' as const,
      path: '/api/businesses' as const,
      responses: { 200: z.array(z.custom<typeof businesses.$inferSelect>()) }
    }
  },
  venues: {
    list: {
      method: 'GET' as const,
      path: '/api/venues' as const,
      responses: { 200: z.array(z.custom<typeof venues.$inferSelect>()) }
    }
  },
  admin: {
    stats: {
      method: 'GET' as const,
      path: '/api/admin/stats' as const,
      responses: { 
        200: z.object({
          totalEvents: z.number(),
          totalTickets: z.number(),
          totalRevenue: z.number(),
          activeOrganizations: z.number(),
        })
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
