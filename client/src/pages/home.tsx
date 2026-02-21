import { Layout } from "@/components/layout";
import { useEvents } from "@/hooks/use-resources";
import { EventCard } from "@/components/event-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Calendar as CalendarIcon, Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export default function Home() {
  const [cityFilter, setCityFilter] = useState<string>("");
  const { data: events, isLoading } = useEvents(cityFilter ? { cityId: cityFilter } : undefined);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-center px-4 overflow-hidden bg-primary text-primary-foreground">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&q=80" 
            alt="Concert Crowd" 
            className="w-full h-full object-cover opacity-40"
          />
          {/* Crowd at a concert event */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-block px-3 py-1 text-sm font-medium tracking-wider uppercase border border-primary-foreground/30 rounded-full backdrop-blur-sm">
            Discover Culture
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight">
            Find your next experience.
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-2xl mx-auto font-light">
            Discover concerts, workshops, exhibitions, and cultural gatherings in your city.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto mt-8 p-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-primary-foreground/60" />
              <Input 
                placeholder="Search events..." 
                className="pl-9 bg-transparent border-none text-primary-foreground placeholder:text-primary-foreground/60 focus-visible:ring-0 focus-visible:ring-offset-0" 
              />
            </div>
            <div className="w-px bg-white/20 hidden md:block" />
            <div className="md:w-[200px]">
              <Select onValueChange={setCityFilter}>
                <SelectTrigger className="bg-transparent border-none text-primary-foreground focus:ring-0">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <SelectValue placeholder="City" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sydney">Sydney</SelectItem>
                  <SelectItem value="melbourne">Melbourne</SelectItem>
                  <SelectItem value="brisbane">Brisbane</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
              Explore
            </Button>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="container py-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-2">Upcoming Events</h2>
            <p className="text-muted-foreground">Curated experiences for you</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <CalendarIcon className="mr-2 h-4 w-4" />
              This Weekend
            </Button>
            <Button variant="outline" size="sm">
              All Categories
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-[400px] bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        ) : events?.length === 0 ? (
          <div className="text-center py-20 bg-muted/30 rounded-2xl">
            <h3 className="text-xl font-bold">No events found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your filters or check back later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events?.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Featured Categories - Visual only */}
      <section className="bg-secondary/30 py-24">
        <div className="container">
          <h2 className="text-3xl font-serif font-bold mb-12 text-center">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Music', 'Arts', 'Food', 'Workshops'].map((cat, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer">
                 <img 
                   src={`https://images.unsplash.com/photo-${
                     i === 0 ? '1514525253440-b393452e8770' : 
                     i === 1 ? '1460661418742-19ad0d9007ef' : 
                     i === 2 ? '1504674900247-0877df9cc836' : 
                     '1523580494863-6f3031224c94'
                   }?w=600&q=80`}
                   alt={cat}
                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                 />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-colors group-hover:bg-black/50">
                   <h3 className="text-white text-xl font-bold tracking-wide">{cat}</h3>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
