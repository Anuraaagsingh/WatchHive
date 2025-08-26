import { useState } from "react";
import { Play, Plus, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import type { TVShow } from "@shared/schema";

interface TVCardProps {
  tvShow: TVShow;
}

export default function TVCard({ tvShow }: TVCardProps) {
  const [imageError, setImageError] = useState(false);
  const [, setLocation] = useLocation();

  const fallbackImage = "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?ixlib=rb-4.0.3&auto=format&fit=crop&w=384&h=576";

  const handleWatchClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLocation(`/watch/${tvShow.id}`);
  };

  return (
    <div className="w-40 sm:w-48 lg:w-52 group cursor-pointer" data-testid={`tv-card-${tvShow.id}`}>
      <div className="relative rounded-lg overflow-hidden mb-3 transform group-hover:scale-105 transition-transform duration-300">
        <img 
          src={imageError ? fallbackImage : tvShow.posterUrl || fallbackImage}
          alt={tvShow.title}
          className="w-full h-60 sm:h-72 lg:h-80 object-cover"
          onError={() => setImageError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-1">
                <span className="text-accent-yellow text-xs">⭐</span>
                <span className="text-xs font-medium" data-testid={`tv-rating-${tvShow.id}`}>{tvShow.rating?.toFixed(1) || "N/A"}</span>
              </div>
              <span className="bg-accent-purple px-2 py-1 rounded text-xs font-medium">TV</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button 
                size="sm"
                className="bg-white text-black hover:bg-gray-200 py-1.5 px-3 text-xs font-semibold transition-colors flex-1"
                onClick={handleWatchClick}
                data-testid={`tv-watch-${tvShow.id}`}
              >
                <Play className="mr-1 w-3 h-3 fill-current" />
                Play
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="bg-dark-700/80 hover:bg-dark-600 border border-dark-500 rounded-full p-1.5"
                data-testid={`tv-add-${tvShow.id}`}
              >
                <Plus className="w-3 h-3 text-white" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="bg-dark-700/80 hover:bg-dark-600 border border-dark-500 rounded-full p-1.5"
                data-testid={`tv-like-${tvShow.id}`}
              >
                <ThumbsUp className="w-3 h-3 text-white" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      <h3 className="font-medium text-sm mb-1 line-clamp-2" data-testid={`tv-title-${tvShow.id}`}>{tvShow.title}</h3>
      <p className="text-xs text-dark-300" data-testid={`tv-year-${tvShow.id}`}>{tvShow.year}</p>
      {tvShow.seasons && (
        <p className="text-xs text-dark-400 mt-1">{tvShow.seasons} Season{tvShow.seasons !== 1 ? 's' : ''}</p>
      )}
    </div>
  );
}