import { Layout } from "@/components/layout";
import { useEvent, useTicketTypes, usePurchaseTicket } from "@/hooks/use-resources";
import { useAuth } from "@/hooks/use-auth";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Share2, Clock, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

export default function EventDetails() {
  const { id } = useParams();
  const eventId = Number(id);
  const { data: event, isLoading } = useEvent(eventId);
  const { data: ticketTypes } = useTicketTypes(eventId);
  const { user } = useAuth();
  const purchaseMutation = usePurchaseTicket();
  const { toast } = useToast();

  if (isLoading) {
    return (
      <Layout>
        <div className="h-[80vh] flex items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!event) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-3xl font-bold">Event not found</h1>
          <Link href="/"><Button className="mt-4">Back to Home</Button></Link>
        </div>
      </Layout>
    );
  }

  const handlePurchase = (ticketTypeId: number) => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to purchase tickets.",
        variant: "destructive",
      });
      return;
    }

    purchaseMutation.mutate({
      eventId,
      userId: user.id,
      ticketTypeId,
      qrCode: `ticket-${eventId}-${user.id}-${Date.now()}`,
      status: 'valid'
    });
  };

  return (
    <Layout>
      <div className="relative h-[400px] w-full bg-muted">
        <img 
          src={event.imageUrl || `https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80`} 
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <Link href="/" className="absolute top-6 left-6">
          <Button variant="secondary" size="sm" className="gap-2 backdrop-blur-md bg-white/80">
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
        </Link>
      </div>

      <div className="container relative z-10 -mt-24 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary" className="px-3 py-1 text-sm">{event.category}</Badge>
                {event.status === 'live' && <Badge className="bg-green-500 hover:bg-green-600">Live Now</Badge>}
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">{event.title}</h1>
              <div className="flex flex-wrap gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>{format(new Date(event.startDate), "EEEE, MMMM d, yyyy")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{format(new Date(event.startDate), "h:mm a")} - {format(new Date(event.endDate), "h:mm a")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Sydney Olympic Park</span>
                </div>
              </div>
            </div>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 font-serif">About This Event</h2>
                <div className="prose prose-stone max-w-none text-muted-foreground">
                  <p>{event.description}</p>
                  <p className="mt-4">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="bg-muted/30 rounded-xl p-8 border">
              <h3 className="text-xl font-bold mb-4">Location</h3>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center text-muted-foreground">
                Map Placeholder (Google Maps Integration)
              </div>
              <p className="mt-4 font-medium">123 Event Avenue, Sydney NSW 2000</p>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <Card className="border-t-4 border-t-primary shadow-lg">
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold">Tickets</h3>
                    <Share2 className="w-5 h-5 text-muted-foreground cursor-pointer hover:text-foreground" />
                  </div>
                  
                  <div className="space-y-4">
                    {ticketTypes?.map((ticket) => (
                      <div key={ticket.id} className="p-4 border rounded-lg hover:border-primary/50 transition-colors">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold">{ticket.name}</span>
                          <span className="text-lg font-bold">${(ticket.price / 100).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm text-muted-foreground mb-3">
                          <span>{ticket.quantity > 0 ? `${ticket.quantity} remaining` : 'Sold Out'}</span>
                        </div>
                        <Button 
                          className="w-full" 
                          onClick={() => handlePurchase(ticket.id)}
                          disabled={ticket.quantity === 0 || purchaseMutation.isPending}
                        >
                          {purchaseMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Get Ticket'}
                        </Button>
                      </div>
                    ))}
                    
                    {!ticketTypes?.length && (
                      <p className="text-center text-muted-foreground py-4">No tickets available yet.</p>
                    )}
                  </div>

                  <Separator />
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>Secure checkout powered by Stripe</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-2">Organized by</h3>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                      CP
                    </div>
                    <div>
                      <p className="font-medium">CulturePass Official</p>
                      <Link href="/organizations" className="text-xs text-primary hover:underline">View Profile</Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
