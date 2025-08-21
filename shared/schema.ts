import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const movies = pgTable("movies", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  year: integer("year").notNull(),
  rating: real("rating"),
  genres: text("genres").array(),
  summary: text("summary"),
  language: text("language"),
  runtime: integer("runtime"),
  posterUrl: text("poster_url"),
  backgroundUrl: text("background_url"),
  trailerUrl: text("trailer_url"),
  imdbCode: text("imdb_code"),
  downloadUrl: text("download_url"),
  seeds: integer("seeds"),
  peers: integer("peers"),
  size: text("size"),
  dateUploaded: text("date_uploaded"),
  isNew: boolean("is_new").default(false),
  isTrending: boolean("is_trending").default(false),
  isTopRated: boolean("is_top_rated").default(false),
});

export const tvShows = pgTable("tv_shows", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  year: integer("year").notNull(),
  rating: real("rating"),
  genres: text("genres").array(),
  summary: text("summary"),
  seasons: integer("seasons"),
  episodes: integer("episodes"),
  posterUrl: text("poster_url"),
  backgroundUrl: text("background_url"),
  trailerUrl: text("trailer_url"),
  imdbCode: text("imdb_code"),
  status: text("status"),
  network: text("network"),
  isNew: boolean("is_new").default(false),
  isTrending: boolean("is_trending").default(false),
  isTopRated: boolean("is_top_rated").default(false),
});

export const collections = pgTable("collections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  movieIds: text("movie_ids").array(),
  posterUrl: text("poster_url"),
  gradient: text("gradient"),
  icon: text("icon"),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertMovieSchema = createInsertSchema(movies).omit({
  isNew: true,
  isTrending: true,
  isTopRated: true,
});

export const insertTVShowSchema = createInsertSchema(tvShows).omit({
  isNew: true,
  isTrending: true,
  isTopRated: true,
});

export const insertCollectionSchema = createInsertSchema(collections).omit({
  id: true,
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertMovie = z.infer<typeof insertMovieSchema>;
export type Movie = typeof movies.$inferSelect;
export type InsertTVShow = z.infer<typeof insertTVShowSchema>;
export type TVShow = typeof tvShows.$inferSelect;
export type InsertCollection = z.infer<typeof insertCollectionSchema>;
export type Collection = typeof collections.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
