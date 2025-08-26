import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import VideoPlayer from "@/components/video-player";
import Header from "@/components/header";
import { Button } from "@/components/ui/button";
import { Play, Plus, ThumbsUp, Download, Share2 } from "lucide-react";
import type { Movie } from "@shared/schema";

export default function Watch() {
  const [match, params] = useRoute("/watch/:id");
  const [showPlayer, setShowPlayer] = useState(false);

  const { data: movie, isLoading } = useQuery<Movie>({
    queryKey: ["/api/movies", params?.id],
    enabled: !!params?.id,
  });

  if (isLoading) {
    return (
      <div className="bg-dark-800 text-dark-50 min-h-screen">
        <Header />
        <div className="flex items-center justify-center h-screen">
          <div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="bg-dark-800 text-dark-50 min-h-screen">
        <Header />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Movie Not Found</h1>
            <p className="text-dark-300">The movie you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-800 text-dark-50 min-h-screen">
      <Header />
      
      {/* Movie Details */}
      <div className="relative">
        <div 
          className="h-96 sm:h-[500px] bg-cover bg-center relative"
          style={{
            backgroundImage: `url('${movie.backgroundUrl || movie.posterUrl || "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"}')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-dark-800 via-dark-800/70 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-800 via-transparent to-transparent"></div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">{movie.title}</h1>
              
              <div className="flex items-center space-x-4 mb-6">
                <span className="bg-red-600 px-2 py-1 text-xs font-bold rounded">TV-MA</span>
                <span className="text-dark-200">{movie.year}</span>
                <span className="text-dark-200">{movie.runtime ? `${movie.runtime}min` : 'Movie'}</span>
                <div className="flex items-center space-x-1">
                  <span className="text-accent-yellow">⭐</span>
                  <span>{movie.rating?.toFixed(1) || "N/A"}</span>
                </div>
              </div>

              {movie.genres && movie.genres.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {movie.genres.map((genre) => (
                    <span key={genre} className="bg-dark-600/80 px-3 py-1 rounded-full text-sm text-dark-200">
                      {genre}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-lg text-dark-200 mb-8 leading-relaxed max-w-xl">
                {movie.summary || "No description available."}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="bg-white text-black hover:bg-gray-200 px-8 py-4 text-lg font-semibold"
                  onClick={() => setShowPlayer(true)}
                  data-testid="watch-button"
                >
                  <Play className="mr-2 w-5 h-5 fill-current" />
                  Watch Now
                </Button>
                
                <Button 
                  variant="outline" 
                  className="bg-dark-600/80 hover:bg-dark-500/80 border-dark-400 text-white px-8 py-4 text-lg font-semibold"
                  data-testid="add-list-button"
                >
                  <Plus className="mr-2 w-5 h-5" />
                  Add to List
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">About This Movie</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Synopsis</h3>
                <p className="text-dark-300 leading-relaxed">
                  {movie.summary || "No detailed synopsis available for this movie."}
                </p>
              </div>

              {movie.genres && movie.genres.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {movie.genres.map((genre) => (
                      <span key={genre} className="bg-dark-600 px-3 py-1 rounded-full text-sm">
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Quick Actions */}
            <div className="bg-dark-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start" data-testid="like-button">
                  <ThumbsUp className="mr-3 w-4 h-4" />
                  Rate & Review
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="download-button">
                  <Download className="mr-3 w-4 h-4" />
                  Download
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="share-button">
                  <Share2 className="mr-3 w-4 h-4" />
                  Share
                </Button>
              </div>
            </div>

            {/* Movie Details */}
            <div className="bg-dark-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-dark-300">Release Year</span>
                  <span>{movie.year}</span>
                </div>
                {movie.runtime && (
                  <div className="flex justify-between">
                    <span className="text-dark-300">Duration</span>
                    <span>{movie.runtime} minutes</span>
                  </div>
                )}
                {movie.language && (
                  <div className="flex justify-between">
                    <span className="text-dark-300">Language</span>
                    <span>{movie.language}</span>
                  </div>
                )}
                {movie.rating && (
                  <div className="flex justify-between">
                    <span className="text-dark-300">IMDb Rating</span>
                    <span>{movie.rating.toFixed(1)}/10</span>
                  </div>
                )}
                {movie.size && (
                  <div className="flex justify-between">
                    <span className="text-dark-300">File Size</span>
                    <span>{movie.size}</span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Video Player */}
      <VideoPlayer 
        movie={movie} 
        isOpen={showPlayer} 
        onClose={() => setShowPlayer(false)} 
      />
    </div>
  );
}