import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface HorizontalScrollProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  "data-testid"?: string;
}

export function HorizontalScroll({ title, subtitle, icon, children, "data-testid": testId }: HorizontalScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) el.addEventListener("scroll", checkScroll);
    return () => el?.removeEventListener("scroll", checkScroll);
  }, [children]);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.7;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-8 md:py-12" data-testid={testId}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            {icon}
            <div>
              <h2 className="text-xl md:text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                {title}
              </h2>
              {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
            </div>
          </div>
          <div className="hidden md:flex gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="rounded-full"
              data-testid={`button-scroll-left-${testId}`}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="rounded-full"
              data-testid={`button-scroll-right-${testId}`}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 px-4 max-w-7xl mx-auto no-scrollbar scroll-smooth snap-x snap-mandatory"
      >
        {children}
      </div>
    </section>
  );
}
