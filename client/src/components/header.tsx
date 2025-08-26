import { useState } from "react";
import { Search, Menu, Play } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { Movie } from "@shared/schema";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { data: searchResults = [] } = useQuery<Movie[]>({
    queryKey: ["/api/movies/search", { q: searchQuery }],
    enabled: searchQuery.length > 2,
  });

  return (
    <header className="bg-dark-700/95 backdrop-blur-md border-b border-dark-500 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-8">
            <div className="text-2xl font-bold text-accent-blue flex items-center" data-testid="logo">
              <Play className="mr-2 w-6 h-6" />
              hexa
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-dark-50 hover:text-accent-blue transition-colors" data-testid="nav-home">Home</a>
              <a href="#" className="text-dark-200 hover:text-accent-blue transition-colors" data-testid="nav-movies">Movies</a>
              <a href="#" className="text-dark-200 hover:text-accent-blue transition-colors" data-testid="nav-tv">TV Shows</a>
              <a href="#" className="text-dark-200 hover:text-accent-blue transition-colors" data-testid="nav-collections">Collections</a>
              <a href="#" className="text-dark-200 hover:text-accent-blue transition-colors" data-testid="nav-parties">Parties</a>
            </nav>
          </div>
          
          {/* Search and User Actions */}
          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <Input 
                type="text" 
                placeholder="Search movies, TV shows..." 
                className="bg-dark-600 border-dark-500 rounded-lg px-4 py-2 pl-10 w-64 focus:border-accent-blue transition-colors text-dark-50 placeholder:text-dark-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="search-input"
              />
              <Search className="absolute left-3 top-3 w-4 h-4 text-dark-300" />
              
              {/* Search Results Dropdown */}
              {searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-dark-700 border border-dark-500 rounded-lg mt-1 max-h-96 overflow-y-auto z-50">
                  {searchResults.map((movie) => (
                    <div 
                      key={movie.id} 
                      className="flex items-center space-x-3 p-3 hover:bg-dark-600 cursor-pointer"
                      data-testid={`search-result-${movie.id}`}
                    >
                      <img 
                        src={movie.posterUrl || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=150"}
                        alt={movie.title}
                        className="w-12 h-18 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{movie.title}</h4>
                        <p className="text-xs text-dark-300">{movie.year} • Movie</p>
                        <div className="flex items-center space-x-1 mt-1">
                          <span className="text-accent-yellow text-xs">⭐</span>
                          <span className="text-xs">{movie.rating?.toFixed(1) || "N/A"}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <Button className="hidden sm:inline-flex bg-accent-blue hover:bg-blue-600 transition-colors" data-testid="sign-in-button">
              Sign In
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden text-dark-200 hover:text-dark-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="mobile-menu-button"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-dark-700 border-t border-dark-500">
          <div className="px-4 py-4">
            <div className="relative mb-4">
              <Input 
                type="text" 
                placeholder="Search movies, TV shows..." 
                className="bg-dark-600 border-dark-500 rounded-lg px-4 py-2 pl-10 w-full focus:border-accent-blue transition-colors text-dark-50 placeholder:text-dark-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="mobile-search-input"
              />
              <Search className="absolute left-3 top-3 w-4 h-4 text-dark-300" />
            </div>
          </div>
          <nav className="px-4 pb-4 space-y-3">
            <a href="#" className="block text-dark-50 hover:text-accent-blue transition-colors" data-testid="mobile-nav-home">Home</a>
            <a href="#" className="block text-dark-200 hover:text-accent-blue transition-colors" data-testid="mobile-nav-movies">Movies</a>
            <a href="#" className="block text-dark-200 hover:text-accent-blue transition-colors" data-testid="mobile-nav-tv">TV Shows</a>
            <a href="#" className="block text-dark-200 hover:text-accent-blue transition-colors" data-testid="mobile-nav-collections">Collections</a>
            <a href="#" className="block text-dark-200 hover:text-accent-blue transition-colors" data-testid="mobile-nav-parties">Parties</a>
            <Button className="w-full mt-4 bg-accent-blue hover:bg-blue-600 transition-colors" data-testid="mobile-sign-in-button">
              Sign In
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}