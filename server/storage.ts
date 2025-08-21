import { type Movie, type InsertMovie, type TVShow, type InsertTVShow, type Collection, type InsertCollection, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Movie methods
  getMovies(): Promise<Movie[]>;
  getMovie(id: string): Promise<Movie | undefined>;
  createMovie(movie: InsertMovie): Promise<Movie>;
  getTrendingMovies(): Promise<Movie[]>;
  getNewMovies(): Promise<Movie[]>;
  getTopRatedMovies(): Promise<Movie[]>;
  searchMovies(query: string): Promise<Movie[]>;

  // TV Show methods
  getTVShows(): Promise<TVShow[]>;
  getTVShow(id: string): Promise<TVShow | undefined>;
  createTVShow(tvShow: InsertTVShow): Promise<TVShow>;
  getTrendingTVShows(): Promise<TVShow[]>;
  getNewTVShows(): Promise<TVShow[]>;
  getTopRatedTVShows(): Promise<TVShow[]>;
  searchTVShows(query: string): Promise<TVShow[]>;

  // Collection methods
  getCollections(): Promise<Collection[]>;
  getCollection(id: string): Promise<Collection | undefined>;
  createCollection(collection: InsertCollection): Promise<Collection>;

  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

export class MemStorage implements IStorage {
  private movies: Map<string, Movie>;
  private tvShows: Map<string, TVShow>;
  private collections: Map<string, Collection>;
  private users: Map<string, User>;

  constructor() {
    this.movies = new Map();
    this.tvShows = new Map();
    this.collections = new Map();
    this.users = new Map();
    
    // Initialize with some collections
    this.initializeCollections();
  }

  private initializeCollections() {
    const defaultCollections: Collection[] = [
      {
        id: "avengers",
        title: "The Avengers Collection",
        description: "Earth's Mightiest Heroes",
        movieIds: [],
        posterUrl: "",
        gradient: "from-red-600 to-red-800",
        icon: "fas fa-shield-alt"
      },
      {
        id: "star-wars",
        title: "Star Wars Collection",
        description: "A long time ago in a galaxy far, far away...",
        movieIds: [],
        posterUrl: "",
        gradient: "from-yellow-600 to-yellow-800",
        icon: "fas fa-rocket"
      },
      {
        id: "terminator",
        title: "The Terminator Collection",
        description: "I'll be back",
        movieIds: [],
        posterUrl: "",
        gradient: "from-blue-600 to-blue-800",
        icon: "fas fa-robot"
      }
    ];

    defaultCollections.forEach(collection => {
      this.collections.set(collection.id, collection);
    });
  }

  // Movie methods
  async getMovies(): Promise<Movie[]> {
    return Array.from(this.movies.values());
  }

  async getMovie(id: string): Promise<Movie | undefined> {
    return this.movies.get(id);
  }

  async createMovie(insertMovie: InsertMovie): Promise<Movie> {
    const movie: Movie = {
      ...insertMovie,
      size: insertMovie.size || null,
      summary: insertMovie.summary || null,
      language: insertMovie.language || null,
      runtime: insertMovie.runtime || null,
      posterUrl: insertMovie.posterUrl || null,
      backgroundUrl: insertMovie.backgroundUrl || null,
      trailerUrl: insertMovie.trailerUrl || null,
      imdbCode: insertMovie.imdbCode || null,
      downloadUrl: insertMovie.downloadUrl || null,
      seeds: insertMovie.seeds || null,
      peers: insertMovie.peers || null,
      dateUploaded: insertMovie.dateUploaded || null,
      rating: insertMovie.rating || null,
      genres: insertMovie.genres || null,
      isNew: false,
      isTrending: false,
      isTopRated: false,
    };
    this.movies.set(movie.id, movie);
    return movie;
  }

  async getTrendingMovies(): Promise<Movie[]> {
    return Array.from(this.movies.values()).filter(movie => movie.isTrending);
  }

  async getNewMovies(): Promise<Movie[]> {
    return Array.from(this.movies.values()).filter(movie => movie.isNew);
  }

  async getTopRatedMovies(): Promise<Movie[]> {
    return Array.from(this.movies.values())
      .filter(movie => movie.isTopRated)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  async searchMovies(query: string): Promise<Movie[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.movies.values()).filter(movie =>
      movie.title.toLowerCase().includes(searchTerm) ||
      movie.genres?.some(genre => genre.toLowerCase().includes(searchTerm)) ||
      movie.summary?.toLowerCase().includes(searchTerm)
    );
  }

  // TV Show methods
  async getTVShows(): Promise<TVShow[]> {
    return Array.from(this.tvShows.values());
  }

  async getTVShow(id: string): Promise<TVShow | undefined> {
    return this.tvShows.get(id);
  }

  async createTVShow(insertTVShow: InsertTVShow): Promise<TVShow> {
    const tvShow: TVShow = {
      ...insertTVShow,
      summary: insertTVShow.summary || null,
      seasons: insertTVShow.seasons || null,
      episodes: insertTVShow.episodes || null,
      posterUrl: insertTVShow.posterUrl || null,
      backgroundUrl: insertTVShow.backgroundUrl || null,
      trailerUrl: insertTVShow.trailerUrl || null,
      imdbCode: insertTVShow.imdbCode || null,
      status: insertTVShow.status || null,
      network: insertTVShow.network || null,
      rating: insertTVShow.rating || null,
      genres: insertTVShow.genres || null,
      isNew: false,
      isTrending: false,
      isTopRated: false,
    };
    this.tvShows.set(tvShow.id, tvShow);
    return tvShow;
  }

  async getTrendingTVShows(): Promise<TVShow[]> {
    return Array.from(this.tvShows.values()).filter(tvShow => tvShow.isTrending);
  }

  async getNewTVShows(): Promise<TVShow[]> {
    return Array.from(this.tvShows.values()).filter(tvShow => tvShow.isNew);
  }

  async getTopRatedTVShows(): Promise<TVShow[]> {
    return Array.from(this.tvShows.values())
      .filter(tvShow => tvShow.isTopRated)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  async searchTVShows(query: string): Promise<TVShow[]> {
    const searchTerm = query.toLowerCase();
    return Array.from(this.tvShows.values()).filter(tvShow =>
      tvShow.title.toLowerCase().includes(searchTerm) ||
      tvShow.genres?.some(genre => genre.toLowerCase().includes(searchTerm)) ||
      tvShow.summary?.toLowerCase().includes(searchTerm)
    );
  }

  // Collection methods
  async getCollections(): Promise<Collection[]> {
    return Array.from(this.collections.values());
  }

  async getCollection(id: string): Promise<Collection | undefined> {
    return this.collections.get(id);
  }

  async createCollection(insertCollection: InsertCollection): Promise<Collection> {
    const id = randomUUID();
    const collection: Collection = { 
      ...insertCollection, 
      id,
      description: insertCollection.description || null,
      movieIds: insertCollection.movieIds || null,
      posterUrl: insertCollection.posterUrl || null,
      gradient: insertCollection.gradient || null,
      icon: insertCollection.icon || null,
    };
    this.collections.set(id, collection);
    return collection;
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
}

export const storage = new MemStorage();
