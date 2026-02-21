import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { InsertEvent, InsertOrganization, InsertTicket } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

// === Events ===
export function useEvents(filters?: { status?: string; cityId?: string }) {
  return useQuery({
    queryKey: [api.events.list.path, filters],
    queryFn: async () => {
      const url = filters 
        ? buildUrl(api.events.list.path) + `?${new URLSearchParams(filters as any)}`
        : api.events.list.path;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch events");
      return api.events.list.responses[200].parse(await res.json());
    },
  });
}

export function useEvent(id: number) {
  return useQuery({
    queryKey: [api.events.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.events.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch event");
      return api.events.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: any) => { // Use any here because of Date handling complexity with JSON
      const res = await fetch(api.events.create.path, {
        method: api.events.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create event");
      }
      return api.events.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.events.list.path] });
      toast({ title: "Success", description: "Event created successfully" });
    },
    onError: (err: Error) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    },
  });
}

// === Organizations ===
export function useOrganizations() {
  return useQuery({
    queryKey: [api.organizations.list.path],
    queryFn: async () => {
      const res = await fetch(api.organizations.list.path);
      if (!res.ok) throw new Error("Failed to fetch organizations");
      return api.organizations.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateOrganization() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertOrganization) => {
      const res = await fetch(api.organizations.create.path, {
        method: api.organizations.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create organization");
      }
      return api.organizations.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.organizations.list.path] });
      toast({ title: "Success", description: "Organization registered successfully" });
    },
    onError: (err: Error) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    },
  });
}

// === Tickets ===
export function useMyTickets() {
  return useQuery({
    queryKey: [api.tickets.myTickets.path],
    queryFn: async () => {
      const res = await fetch(api.tickets.myTickets.path);
      if (!res.ok) throw new Error("Failed to fetch tickets");
      return api.tickets.myTickets.responses[200].parse(await res.json());
    },
  });
}

export function usePurchaseTicket() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertTicket) => {
      const res = await fetch(api.tickets.create.path, {
        method: api.tickets.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to purchase ticket");
      }
      return api.tickets.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.tickets.myTickets.path] });
      toast({ title: "Success", description: "Ticket purchased successfully!" });
    },
    onError: (err: Error) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    },
  });
}

// === Ticket Types ===
export function useTicketTypes(eventId: number) {
  return useQuery({
    queryKey: [api.ticketTypes.list.path, eventId],
    queryFn: async () => {
      const url = buildUrl(api.ticketTypes.list.path, { eventId });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch ticket types");
      return api.ticketTypes.list.responses[200].parse(await res.json());
    },
    enabled: !!eventId,
  });
}

// === Admin Stats ===
export function useAdminStats() {
  return useQuery({
    queryKey: [api.admin.stats.path],
    queryFn: async () => {
      const res = await fetch(api.admin.stats.path);
      if (!res.ok) throw new Error("Failed to fetch stats");
      return api.admin.stats.responses[200].parse(await res.json());
    },
  });
}
