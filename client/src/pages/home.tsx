import { Layout } from "@/components/layout";
import { useEvents } from "@/hooks/use-resources";
import { EventCard } from "@/components/event-card";
import { HorizontalScroll } from "@/components/horizontal-scroll";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, ChevronRight, Sparkles, Music, Palette, UtensilsCrossed, BookOpen, PartyPopper, Users, Star } from "lucide-react";
import { Link } from "wouter";
import type { Event } from "@shared/schema";

const categories = [
  { name: "Festivals", icon: PartyPopper },
  { name: "Music", icon: Music },
  { name: "Arts", icon: Palette },
  { name: "Food", icon: UtensilsCrossed },
  { name: "Workshops", icon: BookOpen },
  { name: "Community", icon: Users },
];

export default function Home() {
  const { data: events, isLoading } = useEvents();

  const featured = events?.filter((e) => e.isFeatured) || [];
  const festivals = events?.filter((e) => e.category === "festival") || [];
  const music = events?.filter((e) => e.category === "music") || [];
  const arts = events?.filter((e) => e.category === "arts") || [];
  const food = events?.filter((e) => e.category === "food") || [];
  const workshops = events?.filter((e) => e.category === "workshop") || [];
  const community = events?.filter((e) => e.category === "community") || [];
  const approved = events?.filter((e) => e.status === "approved" || e.status === "live") || [];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative bg-foreground text-background overflow-hidden" data-testid="section-hero">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1600&q=80"
            alt="Cultural gathering"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 via-foreground/60 to-foreground" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28 text-center space-y-6">
          <p className="text-sm tracking-[0.2em] uppercase text-background/60 font-medium">Sydney, Australia</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Find Your People.<br />Celebrate Your Culture.
          </h1>
          <p className="text-lg md:text-xl text-background/70 max-w-2xl mx-auto">
            Discover concerts, festivals, workshops, and cultural gatherings happening near you.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mt-8" data-testid="search-bar">
            <div className="flex items-center bg-background/10 backdrop-blur-md border border-background/20 rounded-xl p-1.5">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-background/50" />
                <Input
                  placeholder="Search events, artists, venues..."
                  className="pl-10 bg-transparent border-none text-background placeholder:text-background/50 focus-visible:ring-0 h-12"
                  data-testid="input-search"
                />
              </div>
              <Button className="bg-background text-foreground h-10 px-6 font-semibold" data-testid="button-search">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="border-b bg-background sticky top-16 z-[9999]" data-testid="section-categories">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-1 overflow-x-auto py-3 px-4 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.name}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground whitespace-nowrap transition-colors hover:bg-secondary hover:text-foreground"
                data-testid={`button-category-${cat.name.toLowerCase()}`}
              >
                <cat.icon className="h-4 w-4" />
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      {featured.length > 0 && (
        <HorizontalScroll
          title="Featured Events"
          subtitle="Hand-picked cultural experiences"
          icon={<Star className="h-5 w-5 text-amber-500" />}
          data-testid="section-featured"
        >
          {featured.map((event) => (
            <EventCard key={event.id} event={event} variant="featured" />
          ))}
        </HorizontalScroll>
      )}

      {/* Happening This Week */}
      <HorizontalScroll
        title="Happening Soon"
        subtitle="Don't miss these upcoming events"
        icon={<Sparkles className="h-5 w-5 text-primary" />}
        data-testid="section-happening-soon"
      >
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="min-w-[260px] h-[340px] bg-muted animate-pulse rounded-xl shrink-0" />
            ))
          : approved.slice(0, 10).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
      </HorizontalScroll>

      {/* Festivals */}
      {festivals.length > 0 && (
        <HorizontalScroll title="Festivals & Celebrations" subtitle="Cultural traditions brought to life" data-testid="section-festivals">
          {festivals.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </HorizontalScroll>
      )}

      {/* Music */}
      {music.length > 0 && (
        <HorizontalScroll title="Live Music & Concerts" subtitle="Feel the rhythm" data-testid="section-music">
          {music.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </HorizontalScroll>
      )}

      {/* Arts */}
      {arts.length > 0 && (
        <HorizontalScroll title="Arts & Exhibitions" subtitle="Creative expressions" data-testid="section-arts">
          {arts.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </HorizontalScroll>
      )}

      {/* Food */}
      {food.length > 0 && (
        <HorizontalScroll title="Food & Heritage" subtitle="Taste the culture" data-testid="section-food">
          {food.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </HorizontalScroll>
      )}

      {/* Workshops */}
      {workshops.length > 0 && (
        <HorizontalScroll title="Workshops & Learning" subtitle="Expand your horizons" data-testid="section-workshops">
          {workshops.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </HorizontalScroll>
      )}

      {/* Community */}
      {community.length > 0 && (
        <HorizontalScroll title="Community Gatherings" subtitle="Come together" data-testid="section-community">
          {community.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </HorizontalScroll>
      )}

      {/* Browse by Category Grid */}
      <section className="py-16 px-4 bg-secondary/30" data-testid="section-browse-categories">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <div
                key={cat.name}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
                data-testid={`card-browse-${cat.name.toLowerCase()}`}
              >
                <img
                  src={`https://images.unsplash.com/photo-${
                    i === 0 ? "1533174072545-7a4b6ad7a6c3" :
                    i === 1 ? "1514525253440-b393452e8770" :
                    i === 2 ? "1460661418742-19ad0d9007ef" :
                    i === 3 ? "1504674900247-0877df9cc836" :
                    i === 4 ? "1523580494863-6f3031224c94" :
                    "1529156069898-49953bc4ddc5"
                  }?w=400&q=80`}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-2 transition-colors group-hover:bg-black/50">
                  <cat.icon className="h-6 w-6 text-white" />
                  <span className="text-white text-sm font-bold tracking-wide">{cat.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 text-center" data-testid="section-cta">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            Organize an Event?
          </h2>
          <p className="text-muted-foreground text-lg">
            CulturePass gives community leaders the tools to run events professionally. Create, promote, and manage your cultural gatherings.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/auth?tab=register">
              <Button size="lg" className="font-semibold" data-testid="button-get-started">
                Get Started Free
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="font-semibold" data-testid="button-learn-more">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
