import React, { createContext, useContext, useState } from 'react';
import api from '../lib/axios';
import toast from 'react-hot-toast';

interface Movie {
  id: string;
  title: string;
  genre: string[];
  release_year: number;
  director: string;
  cast: string[];
  synopsis: string;
  poster_url: string;
  backdrop_url?: string;
  average_rating: number;
  total_reviews: number;
  tmdb_id?: number;
  trailer_url?: string;
  runtime?: number;
  created_at: string;
  tmdb_data?: any;
}

interface Review {
  id: string;
  user_id: string;
  movie_id: string;
  rating: number;
  review_text: string;
  created_at: string;
  user: {
    id: string;
    username: string;
    profile_picture?: string;
  };
}

interface MovieFilters {
  search?: string;
  genre?: string;
  year?: number;
  rating?: number;
  sortBy?: string;
  sortOrder?: string;
}

interface MovieContextType {
  movies: Movie[];
  featuredMovies: Movie[];
  trendingMovies: Movie[];
  loading: boolean;
  error: string | null;
  searchMovies: (filters: MovieFilters, page?: number) => Promise<any>;
  getMovieById: (id: string) => Promise<Movie | null>;
  getFeaturedMovies: () => Promise<void>;
  getTrendingMovies: () => Promise<void>;
  getMovieReviews: (movieId: string, page?: number) => Promise<any>;
  createReview: (movieId: string, rating: number, reviewText: string) => Promise<void>;
}

const MovieContext = createContext<MovieContextType | undefined>(undefined);

export const useMovies = () => {
  const context = useContext(MovieContext);
  if (context === undefined) {
    throw new Error('useMovies must be used within a MovieProvider');
  }
  return context;
};

export const MovieProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [featuredMovies, setFeaturedMovies] = useState<Movie[]>([]);
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchMovies = async (filters: MovieFilters, page = 1) => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      
      if (filters.search) params.append('search', filters.search);
      if (filters.genre) params.append('genre', filters.genre);
      if (filters.year) params.append('year', filters.year.toString());
      if (filters.rating) params.append('rating', filters.rating.toString());
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
      
      params.append('page', page.toString());
      params.append('limit', '20');

      const { data } = await api.get(`/movies?${params.toString()}`);
      
      setMovies(data.movies);
      return data;
    } catch (error: any) {
      const message = error.response?.data?.error || 'Failed to fetch movies';
      setError(message);
      toast.error(message);
      return { movies: [], pagination: { total: 0 } };
    } finally {
      setLoading(false);
    }
  };

  const getMovieById = async (id: string): Promise<Movie | null> => {
    try {
      const { data } = await api.get(`/movies/${id}`);
      return data.movie;
    } catch (error: any) {
      const message = error.response?.data?.error || 'Failed to fetch movie';
      toast.error(message);
      return null;
    }
  };

  const getFeaturedMovies = async () => {
    try {
      const { data } = await api.get('/movies/featured');
      setFeaturedMovies(data.movies);
    } catch (error: any) {
      console.error('Failed to fetch featured movies:', error);
    }
  };

  const getTrendingMovies = async () => {
    try {
      const { data } = await api.get('/movies/trending');
      setTrendingMovies(data.movies);
    } catch (error: any) {
      console.error('Failed to fetch trending movies:', error);
    }
  };

  const getMovieReviews = async (movieId: string, page = 1) => {
    try {
      const { data } = await api.get(`/reviews/movie/${movieId}?page=${page}&limit=10`);
      return data;
    } catch (error: any) {
      const message = error.response?.data?.error || 'Failed to fetch reviews';
      toast.error(message);
      return { reviews: [], pagination: { total: 0 } };
    }
  };

  const createReview = async (movieId: string, rating: number, reviewText: string) => {
    try {
      await api.post(`/reviews/movie/${movieId}`, {
        rating,
        review_text: reviewText
      });
      
      toast.success('Review submitted successfully!');
    } catch (error: any) {
      const message = error.response?.data?.error || 'Failed to submit review';
      toast.error(message);
      throw new Error(message);
    }
  };

  const value: MovieContextType = {
    movies,
    featuredMovies,
    trendingMovies,
    loading,
    error,
    searchMovies,
    getMovieById,
    getFeaturedMovies,
    getTrendingMovies,
    getMovieReviews,
    createReview
  };

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  );
};