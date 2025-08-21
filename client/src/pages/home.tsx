import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import HorizontalCarousel from "@/components/horizontal-carousel";
import CommunitySection from "@/components/community-section";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Clock } from "lucide-react";
import type { Movie, TVShow, Collection } from "@shared/schema";

export default function Home() {
  const { data: featuredMovie } = useQuery<Movie>({
    queryKey: ["/api/movies/featured"],
  });

  const { data: trendingMovies = [] } = useQuery<Movie[]>({
    queryKey: ["/api/movies/trending"],
  });

  const { data: newMovies = [] } = useQuery<Movie[]>({
    queryKey: ["/api/movies/new"],
  });

  const { data: topRatedMovies = [] } = useQuery<Movie[]>({
    queryKey: ["/api/movies/top-rated"],
  });

  const { data: popularTVShows = [] } = useQuery<TVShow[]>({
    queryKey: ["/api/tv/popular"],
  });

  const { data: collections = [] } = useQuery<Collection[]>({
    queryKey: ["/api/collections"],
  });

  return (
    <div className="bg-dark-800 text-dark-50 min-h-screen">
      <Header />
      
      {featuredMovie && <HeroSection movie={featuredMovie} />}

      <main className="max-w-7xl mx-auto py-6 sm:py-8 space-y-8 sm:space-y-12">
        
        {/* Continue Watching Section */}
        <section className="px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 flex items-center" data-testid="continue-watching-title">
            <Clock className="mr-3 text-accent-blue w-5 h-5 sm:w-6 sm:h-6" />
            Continue Watching
          </h2>
          <Card className="bg-dark-700 border-dark-500">
            <CardContent className="p-4 sm:p-6 text-center">
              <div className="text-3xl sm:text-4xl text-dark-400 mb-4">🎬</div>
              <p className="text-dark-300 text-sm sm:text-base" data-testid="continue-watching-empty">No items to continue watching</p>
              <p className="text-xs sm:text-sm text-dark-400 mt-2">Your recently watched content will appear here</p>
            </CardContent>
          </Card>
        </section>

        {/* Trending Movies */}
        {trendingMovies.length > 0 && (
          <HorizontalCarousel
            title="Trending Now"
            icon="🔥"
            items={trendingMovies}
            type="movie"
          />
        )}

        {/* New Releases */}
        {newMovies.length > 0 && (
          <section className="px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 flex items-center" data-testid="new-releases-title">
              <span className="mr-3 text-accent-green text-xl sm:text-2xl">⭐</span>
              New Releases
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {newMovies.slice(0, 4).map((movie) => (
                <Card key={movie.id} className="bg-dark-700 border-dark-500 overflow-hidden group cursor-pointer hover:bg-dark-600 transition-colors" data-testid={`new-release-card-${movie.id}`}>
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={movie.posterUrl || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-accent-green px-2 py-1 rounded text-xs">New Release</span>
                      <div className="flex items-center space-x-1">
                        <span className="text-accent-yellow text-xs">⭐</span>
                        <span className="text-xs">{movie.rating?.toFixed(1) || "N/A"}</span>
                      </div>
                    </div>
                    <h3 className="font-medium mb-1 text-sm" data-testid={`movie-title-${movie.id}`}>{movie.title}</h3>
                    <p className="text-sm text-dark-300 mb-2">{movie.year} • Movie</p>
                    <p className="text-xs text-dark-400 mb-3">Added recently</p>
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-accent-blue hover:bg-blue-600 py-2 rounded text-xs sm:text-sm transition-colors" data-testid={`watch-now-${movie.id}`}>
                        Watch Now
                      </button>
                      <button className="px-3 py-2 bg-dark-600 hover:bg-dark-500 rounded text-xs sm:text-sm transition-colors" data-testid={`details-${movie.id}`}>
                        Details
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Top Rated Movies */}
        {topRatedMovies.length > 0 && (
          <HorizontalCarousel
            title="Top Rated Movies"
            icon="🏆"
            items={topRatedMovies}
            type="movie"
            showRanking={true}
          />
        )}

        {/* Popular TV Shows */}
        {popularTVShows.length > 0 && (
          <HorizontalCarousel
            title="Popular TV Shows"
            icon="📺"
            items={popularTVShows}
            type="tv"
          />
        )}

        {/* Featured Collections */}
        {collections.length > 0 && (
          <section className="px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 flex items-center" data-testid="collections-title">
              <span className="mr-3 text-accent-blue text-xl sm:text-2xl">📚</span>
              Featured Collections
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {collections.map((collection) => (
                <Card 
                  key={collection.id}
                  className={`bg-gradient-to-br ${collection.gradient || 'from-blue-600 to-blue-800'} text-white cursor-pointer hover:scale-105 transition-transform border-0`}
                  data-testid={`collection-card-${collection.id}`}
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="text-2xl sm:text-3xl mb-4">
                      {collection.icon?.includes('fas') ? (
                        <i className={collection.icon}></i>
                      ) : (
                        <span>🎬</span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2" data-testid={`collection-title-${collection.id}`}>{collection.title}</h3>
                    <p className="mb-4 opacity-90 text-sm sm:text-base">{collection.movieIds?.length || 0} Movies</p>
                    <button className="bg-white/20 hover:bg-white/30 px-3 sm:px-4 py-2 rounded text-sm transition-colors" data-testid={`browse-collection-${collection.id}`}>
                      Browse Collection
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        <CommunitySection />
      </main>

      <Footer />
    </div>
  );
}
