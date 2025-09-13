export interface Movie {
  id: string;
  title: string;
  genre: string[];
  release_year: number;
  director: string;
  cast: string[];
  synopsis: string;
  poster_url: string;
  backdrop_url: string;
  average_rating: number;
  total_reviews: number;
  tmdb_id?: number;
  trailer_url?: string;
  runtime?: number;
  created_at: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  profile_picture?: string;
  join_date: string;
  bio?: string;
}

export interface Review {
  id: string;
  user_id: string;
  movie_id: string;
  rating: number;
  review_text: string;
  created_at: string;
  user?: User;
  movie?: Movie;
}

export interface WatchlistItem {
  id: string;
  user_id: string;
  movie_id: string;
  date_added: string;
  movie?: Movie;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, username: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

export interface MovieContextType {
  movies: Movie[];
  featuredMovies: Movie[];
  trendingMovies: Movie[];
  loading: boolean;
  error: string | null;
  searchMovies: (query: string, filters?: MovieFilters) => Promise<Movie[]>;
  getMovieById: (id: string) => Promise<Movie | null>;
  getFeaturedMovies: () => Promise<void>;
  getTrendingMovies: () => Promise<void>;
}

export interface MovieFilters {
  genre?: string;
  year?: number;
  rating?: number;
  sortBy?: 'title' | 'release_year' | 'average_rating';
  sortOrder?: 'asc' | 'desc';
}