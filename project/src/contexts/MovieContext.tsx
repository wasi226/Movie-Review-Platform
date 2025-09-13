import React, { createContext, useContext, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Movie, MovieContextType, MovieFilters } from '../types';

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

  const searchMovies = async (query: string, filters?: MovieFilters): Promise<Movie[]> => {
    setLoading(true);
    setError(null);

    try {
      let queryBuilder = supabase
        .from('movies')
        .select('*');

      if (query) {
        queryBuilder = queryBuilder.or(`title.ilike.%${query}%,director.ilike.%${query}%`);
      }

      if (filters?.genre) {
        queryBuilder = queryBuilder.contains('genre', [filters.genre]);
      }

      if (filters?.year) {
        queryBuilder = queryBuilder.eq('release_year', filters.year);
      }

      if (filters?.rating) {
        queryBuilder = queryBuilder.gte('average_rating', filters.rating);
      }

      if (filters?.sortBy) {
        const order = filters.sortOrder || 'desc';
        queryBuilder = queryBuilder.order(filters.sortBy, { ascending: order === 'asc' });
      }

      const { data, error } = await queryBuilder.limit(20);

      if (error) throw error;
      
      setMovies(data || []);
      return data || [];
    } catch (error: any) {
      setError(error.message);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const getMovieById = async (id: string): Promise<Movie | null> => {
    try {
      const { data, error } = await supabase
        .from('movies')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error fetching movie:', error);
      return null;
    }
  };

  const getFeaturedMovies = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('movies')
        .select('*')
        .order('average_rating', { ascending: false })
        .limit(6);

      if (error) throw error;
      setFeaturedMovies(data || []);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getTrendingMovies = async () => {
    try {
      const { data, error } = await supabase
        .from('movies')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      setTrendingMovies(data || []);
    } catch (error: any) {
      console.error('Error fetching trending movies:', error);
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
  };

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  );
};