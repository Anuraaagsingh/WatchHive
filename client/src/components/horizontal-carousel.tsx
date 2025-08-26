import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import MovieCard from "./movie-card";
import TVCard from "./tv-card";
import type { Movie, TVShow } from "@shared/schema";

interface HorizontalCarouselProps {
  title: string;
  icon: string;
  items: Movie[] | TVShow[];
  type: "movie" | "tv";
  showRanking?: boolean;
}

export default function HorizontalCarousel({ title, icon, items, type, showRanking = false }: HorizontalCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320; // Adjusted for smaller cards
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="mb-8 sm:mb-12">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 flex items-center px-4 sm:px-0" data-testid={`carousel-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        <span className="mr-3 text-xl sm:text-2xl">{icon}</span>
        {title}
      </h2>
      <div className="relative group">
        <div 
          ref={scrollRef}
          className="flex space-x-3 sm:space-x-4 overflow-x-auto scrollbar-hide pb-4 px-4 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item, index) => (
            <div key={item.id} className="flex-shrink-0 relative">
              {showRanking && (
                <div className="absolute top-2 left-2 bg-accent-yellow text-dark-800 px-2 py-1 rounded text-xs font-bold z-10">
                  #{index + 1}
                </div>
              )}
              {type === "movie" ? (
                <MovieCard movie={item as Movie} />
              ) : (
                <TVCard tvShow={item as TVShow} />
              )}
            </div>
          ))}
        </div>
        
        {/* Navigation Arrows - hidden on mobile */}
        <Button
          variant="ghost"
          size="icon"
          className="hidden sm:flex absolute left-0 top-1/2 transform -translate-y-1/2 bg-dark-700/80 hover:bg-dark-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scroll("left")}
          data-testid={`carousel-left-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <ChevronLeft className="w-5 h-5 text-dark-200" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          className="hidden sm:flex absolute right-0 top-1/2 transform -translate-y-1/2 bg-dark-700/80 hover:bg-dark-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scroll("right")}
          data-testid={`carousel-right-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <ChevronRight className="w-5 h-5 text-dark-200" />
        </Button>
      </div>
    </section>
  );
}