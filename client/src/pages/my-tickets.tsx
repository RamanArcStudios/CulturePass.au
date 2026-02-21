import { Layout } from "@/components/layout";
import { useMyTickets } from "@/hooks/use-resources";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, QrCode, Calendar, MapPin } from "lucide-react";
import { format } from "date-fns";
import { Separator } from "@/components/ui/separator";

export default function MyTickets() {
  const { data: tickets, isLoading } = useMyTickets();
  const { user } = useAuth();

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-[50vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-12">
        <h1 className="text-3xl font-serif font-bold mb-8">My Tickets</h1>
        
        {tickets?.length === 0 ? (
          <div className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed">
            <h3 className="text-xl font-medium mb-2">No tickets yet</h3>
            <p className="text-muted-foreground">Go explore some events and grab your first ticket!</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tickets?.map((ticket) => (
              <Card key={ticket.id} className="overflow-hidden border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="bg-secondary/20 pb-4">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-bold font-serif">Event #{ticket.eventId}</CardTitle>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold uppercase rounded-full">
                      {ticket.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center mb-6">
                    <div className="bg-white p-4 rounded-xl border shadow-sm mb-4">
                      <QrCode className="w-32 h-32 text-foreground" />
                    </div>
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">{ticket.qrCode}</p>
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>Purchased: {format(new Date(ticket.purchasedAt || new Date()), "MMM d, yyyy")}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>See event details for location</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
