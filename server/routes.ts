import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMovieSchema, insertTVShowSchema } from "@shared/schema";

// YTS API types
interface YTSMovie {
  id: number;
  title: string;
  year: number;
  rating: number;
  genres: string[];
  summary: string;
  language: string;
  runtime: number;
  medium_cover_image: string;
  background_image: string;
  imdb_code: string;
  torrents: Array<{
    url: string;
    seeds: number;
    peers: number;
    size: string;
    date_uploaded: string;
  }>;
}

interface YTSResponse {
  data: {
    movies: YTSMovie[];
    movie_count: number;
  };
}

async function fetchYTSMovies(params: {
  limit?: number;
  page?: number;
  quality?: string;
  minimum_rating?: number;
  query_term?: string;
  genre?: string;
  sort_by?: string;
  order_by?: string;
} = {}): Promise<YTSMovie[]> {
  try {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value) queryParams.append(key, value.toString());
    });
    
    const response = await fetch(`https://yts.mx/api/v2/list_movies.json?${queryParams}`);
    if (!response.ok) {
      throw new Error(`YTS API error: ${response.status}`);
    }
    
    const data: YTSResponse = await response.json();
    return data.data?.movies || [];
  } catch (error) {
    console.error("Error fetching from YTS API:", error);
    return [];
  }
}

function convertYTSToMovie(ytsMovie: YTSMovie, flags: { isNew?: boolean; isTrending?: boolean; isTopRated?: boolean } = {}) {
  const bestTorrent = ytsMovie.torrents?.[0];
  return {
    id: ytsMovie.id.toString(),
    title: ytsMovie.title,
    year: ytsMovie.year,
    rating: ytsMovie.rating,
    genres: ytsMovie.genres,
    summary: ytsMovie.summary,
    language: ytsMovie.language,
    runtime: ytsMovie.runtime,
    posterUrl: ytsMovie.medium_cover_image,
    backgroundUrl: ytsMovie.background_image,
    trailerUrl: null,
    imdbCode: ytsMovie.imdb_code,
    downloadUrl: bestTorrent?.url || null,
    seeds: bestTorrent?.seeds || 0,
    peers: bestTorrent?.peers || 0,
    size: bestTorrent?.size || null,
    dateUploaded: bestTorrent?.date_uploaded || null,
    isNew: flags.isNew || false,
    isTrending: flags.isTrending || false,
    isTopRated: flags.isTopRated || false,
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get trending movies
  app.get("/api/movies/trending", async (req, res) => {
    try {
      const ytsMovies = await fetchYTSMovies({
        limit: 20,
        sort_by: "download_count",
        order_by: "desc"
      });
      
      const movies = ytsMovies.map(movie => convertYTSToMovie(movie, { isTrending: true }));
      
      // Store in memory for future requests
      for (const movie of movies) {
        await storage.createMovie(movie);
      }
      
      res.json(movies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch trending movies" });
    }
  });

  // Get new releases
  app.get("/api/movies/new", async (req, res) => {
    try {
      const ytsMovies = await fetchYTSMovies({
        limit: 20,
        sort_by: "date_added",
        order_by: "desc"
      });
      
      const movies = ytsMovies.map(movie => convertYTSToMovie(movie, { isNew: true }));
      
      for (const movie of movies) {
        await storage.createMovie(movie);
      }
      
      res.json(movies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch new movies" });
    }
  });

  // Get top rated movies
  app.get("/api/movies/top-rated", async (req, res) => {
    try {
      const ytsMovies = await fetchYTSMovies({
        limit: 20,
        sort_by: "rating",
        order_by: "desc",
        minimum_rating: 8
      });
      
      const movies = ytsMovies.map(movie => convertYTSToMovie(movie, { isTopRated: true }));
      
      for (const movie of movies) {
        await storage.createMovie(movie);
      }
      
      res.json(movies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch top rated movies" });
    }
  });

  // Search movies
  app.get("/api/movies/search", async (req, res) => {
    try {
      const { q } = req.query;
      if (!q || typeof q !== "string") {
        return res.status(400).json({ error: "Query parameter 'q' is required" });
      }

      const ytsMovies = await fetchYTSMovies({
        query_term: q,
        limit: 50
      });
      
      const movies = ytsMovies.map(movie => convertYTSToMovie(movie));
      res.json(movies);
    } catch (error) {
      res.status(500).json({ error: "Failed to search movies" });
    }
  });

  // Get featured movie (for hero section)
  app.get("/api/movies/featured", async (req, res) => {
    try {
      const ytsMovies = await fetchYTSMovies({
        limit: 1,
        sort_by: "rating",
        order_by: "desc",
        minimum_rating: 7
      });
      
      if (ytsMovies.length > 0) {
        const movie = convertYTSToMovie(ytsMovies[0]);
        res.json(movie);
      } else {
        res.status(404).json({ error: "No featured movie found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured movie" });
    }
  });

  // Get all movies
  app.get("/api/movies", async (req, res) => {
    try {
      const movies = await storage.getMovies();
      res.json(movies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch movies" });
    }
  });

  // Get single movie
  app.get("/api/movies/:id", async (req, res) => {
    try {
      const movie = await storage.getMovie(req.params.id);
      if (!movie) {
        return res.status(404).json({ error: "Movie not found" });
      }
      res.json(movie);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch movie" });
    }
  });

  // Mock TV shows endpoints (since we don't have a real TV API)
  app.get("/api/tv/popular", async (req, res) => {
    try {
      const mockTVShows = [
        {
          id: "wednesday-2022",
          title: "Wednesday",
          year: 2022,
          rating: 8.4,
          genres: ["Comedy", "Horror", "Mystery"],
          summary: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends at Nevermore Academy.",
          seasons: 1,
          episodes: 8,
          posterUrl: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?ixlib=rb-4.0.3&auto=format&fit=crop&w=384&h=576",
          backgroundUrl: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
          trailerUrl: null,
          imdbCode: "tt13443470",
          status: "Returning Series",
          network: "Netflix",
          isNew: false,
          isTrending: true,
          isTopRated: true,
        },
        {
          id: "breaking-bad-2008",
          title: "Breaking Bad",
          year: 2008,
          rating: 9.5,
          genres: ["Crime", "Drama", "Thriller"],
          summary: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine.",
          seasons: 5,
          episodes: 62,
          posterUrl: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=384&h=576",
          backgroundUrl: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
          trailerUrl: null,
          imdbCode: "tt0903747",
          status: "Ended",
          network: "AMC",
          isNew: false,
          isTrending: false,
          isTopRated: true,
        },
        {
          id: "squid-game-2021",
          title: "Squid Game",
          year: 2021,
          rating: 8.0,
          genres: ["Action", "Drama", "Mystery"],
          summary: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a prize.",
          seasons: 1,
          episodes: 9,
          posterUrl: "https://pixabay.com/get/gff0536d90f2d2ebd6fcdbcb6f4f5aa0de29ee8b17dadf41fe3cd21159873473bd129ca08be002a6ed099f52a8ffd6cd7f00ade609f341d9bbf2a80f220793979_1280.jpg",
          backgroundUrl: "https://pixabay.com/get/gff0536d90f2d2ebd6fcdbcb6f4f5aa0de29ee8b17dadf41fe3cd21159873473bd129ca08be002a6ed099f52a8ffd6cd7f00ade609f341d9bbf2a80f220793979_1280.jpg",
          trailerUrl: null,
          imdbCode: "tt10919420",
          status: "Returning Series",
          network: "Netflix",
          isNew: false,
          isTrending: true,
          isTopRated: false,
        }
      ];

      for (const tvShow of mockTVShows) {
        await storage.createTVShow(tvShow);
      }
      
      res.json(mockTVShows);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch TV shows" });
    }
  });

  // Get collections
  app.get("/api/collections", async (req, res) => {
    try {
      const collections = await storage.getCollections();
      res.json(collections);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch collections" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
