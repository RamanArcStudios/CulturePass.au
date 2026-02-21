import { Event } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";
import { format } from "date-fns";
import { Link } from "wouter";

interface EventCardProps {
  event: Event;
  variant?: "default" | "featured";
}

const categoryImages: Record<string, string> = {
  festival: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
  music: "https://images.unsplash.com/photo-1514525253440-b393452e8770?w=800&q=80",
  arts: "https://images.unsplash.com/photo-1460661418742-19ad0d9007ef?w=800&q=80",
  food: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  workshop: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80",
  community: "https://images.unsplash.com/photo-1529156069898-49953bc4ddc5?w=800&q=80",
};

export function EventCard({ event, variant = "default" }: EventCardProps) {
  const isFeatured = variant === "featured";
  const imgSrc = event.imageUrl || categoryImages[event.category] || categoryImages.festival;

  return (
    <Link href={`/events/${event.id}`}>
      <Card
        className={`group cursor-pointer shrink-0 snap-start overflow-hidden border-border/50 transition-shadow duration-300 hover:shadow-lg ${
          isFeatured ? "min-w-[320px] md:min-w-[360px]" : "min-w-[240px] md:min-w-[280px]"
        }`}
        data-testid={`card-event-${event.id}`}
      >
        <div className={`relative overflow-hidden ${isFeatured ? "h-52" : "h-40"}`}>
          <img
            src={imgSrc}
            alt={event.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <div className="absolute top-3 left-3 flex gap-2">
            {event.isFeatured && (
              <Badge className="bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider border-none">
                Featured
              </Badge>
            )}
            <Badge variant="secondary" className="text-[10px] font-medium uppercase tracking-wider backdrop-blur-sm bg-white/80 text-foreground border-none">
              {event.category}
            </Badge>
          </div>

          {event.status === "live" && (
            <div className="absolute top-3 right-3">
              <span className="flex items-center gap-1.5 px-2 py-1 bg-green-500 text-white text-[10px] font-bold uppercase rounded-full">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                Live
              </span>
            </div>
          )}
        </div>

        <CardContent className="p-4 space-y-2">
          <h3 className="font-semibold text-sm md:text-base line-clamp-2 group-hover:text-primary/80 transition-colors">
            {event.title}
          </h3>

          {isFeatured && (
            <p className="text-xs text-muted-foreground line-clamp-2">{event.description}</p>
          )}

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span>{format(new Date(event.startDate), "MMM d, yyyy")}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="capitalize">{event.cityId}, NSW</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
