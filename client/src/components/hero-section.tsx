import { Button } from "@/components/ui/button";
import { Play, Info, Plus, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import type { Movie } from "@shared/schema";

interface HeroSectionProps {
  movie: Movie;
}

export default function HeroSection({ movie }: HeroSectionProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [, setLocation] = useLocation();

  return (
    <section className="relative h-[60vh] sm:h-[70vh] lg:h-[80vh] overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-dark-800 via-dark-800/70 to-transparent z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-dark-800 via-transparent to-transparent z-10"></div>
      
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center scale-105 transform" 
        style={{
          backgroundImage: `url('${movie.backgroundUrl || movie.posterUrl || "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"}')`
        }}
      ></div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl">
          {/* Netflix-style maturity rating and year */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-red-600 px-2 py-1 text-xs font-bold rounded">
              TV-MA
            </div>
            <span className="text-dark-200 text-sm sm:text-base">{movie.year}</span>
            <div className="flex items-center space-x-1">
              <span className="text-accent-yellow">⭐</span>
              <span className="text-sm sm:text-base" data-testid="hero-rating">{movie.rating?.toFixed(1) || "N/A"}</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight" data-testid="hero-title">
            {movie.title}
          </h1>
          
          {movie.summary && (
            <p className="text-sm sm:text-lg text-dark-200 mb-6 sm:mb-8 leading-relaxed line-clamp-3 max-w-xl" data-testid="hero-description">
              {movie.summary}
            </p>
          )}

          {/* Genre tags */}
          {movie.genres && movie.genres.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres.slice(0, 3).map((genre) => (
                <span key={genre} className="bg-dark-600/80 px-3 py-1 rounded-full text-xs text-dark-200">
                  {genre}
                </span>
              ))}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button 
              className="bg-white text-black hover:bg-gray-200 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold transition-colors flex items-center justify-center" 
              onClick={() => setLocation(`/watch/${movie.id}`)}
              data-testid="hero-watch-button"
            >
              <Play className="mr-2 w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              Play
            </Button>
            <Button 
              variant="outline" 
              className="bg-dark-600/80 hover:bg-dark-500/80 border-dark-400 text-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold transition-colors flex items-center justify-center" 
              data-testid="hero-details-button"
            >
              <Info className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
              More Info
            </Button>
          </div>
        </div>
      </div>

      {/* Control buttons (top right) */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 flex space-x-2">
        <Button
          variant="ghost"
          size="icon"
          className="bg-dark-700/60 hover:bg-dark-600/80 border border-dark-500 rounded-full"
          onClick={() => setIsMuted(!isMuted)}
          data-testid="hero-mute-button"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          ) : (
            <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="bg-dark-700/60 hover:bg-dark-600/80 border border-dark-500 rounded-full"
          data-testid="hero-add-button"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </Button>
      </div>

      {/* Age rating overlay (bottom right) */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-30">
        <div className="bg-dark-700/80 border border-dark-500 px-3 py-2 rounded">
          <span className="text-xs sm:text-sm font-bold text-white">18+</span>
        </div>
      </div>
    </section>
  );
}