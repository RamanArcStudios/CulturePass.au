import { Event } from "@shared/schema";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";
import { format } from "date-fns";
import { Link } from "wouter";

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <Link href={`/events/${event.id}`}>
      <Card className="group overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 border-border/50 h-full flex flex-col">
        <div className="aspect-[16/9] overflow-hidden relative bg-muted">
          <img 
            src={event.imageUrl || `https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80`} 
            alt={event.title}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
          {/* Default event crowd image */}
          
          <div className="absolute top-2 right-2">
            <Badge variant={event.status === 'live' ? 'default' : 'secondary'} className="uppercase text-xs font-bold tracking-wider">
              {event.status}
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-5 flex-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
            <Badge variant="outline" className="text-xs font-normal border-primary/20 text-primary/80">
              {event.category}
            </Badge>
          </div>
          
          <h3 className="font-serif text-xl font-bold mb-2 group-hover:text-primary/80 transition-colors line-clamp-2">
            {event.title}
          </h3>
          
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {event.description}
          </p>
        </CardContent>
        
        <CardFooter className="p-5 pt-0 flex flex-col gap-2 items-start text-sm text-muted-foreground mt-auto">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{format(new Date(event.startDate), "MMM d, yyyy • h:mm a")}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Sydney, NSW</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
