import supabase from '../config/database.js';
import axios from 'axios';

const TMDB_BASE_URL = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const TMDB_API_KEY = process.env.TMDB_API_KEY;

export const getMovies = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      search, 
      genre, 
      year, 
      rating, 
      sortBy = 'created_at', 
      sortOrder = 'desc' 
    } = req.query;

    const offset = (page - 1) * limit;
    
    let query = supabase
      .from('movies')
      .select('*', { count: 'exact' });

    // Apply filters
    if (search) {
      query = query.or(`title.ilike.%${search}%,director.ilike.%${search}%`);
    }
    
    if (genre) {
      query = query.contains('genre', [genre]);
    }
    
    if (year) {
      query = query.eq('release_year', parseInt(year));
    }
    
    if (rating) {
      query = query.gte('average_rating', parseFloat(rating));
    }

    // Apply sorting and pagination
    query = query
      .order(sortBy, { ascending: sortOrder === 'asc' })
      .range(offset, offset + limit - 1);

    const { data: movies, error, count } = await query;

    if (error) {
      throw error;
    }

    const totalPages = Math.ceil(count / limit);

    res.json({
      movies: movies || [],
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get movies error:', error);
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
};

export const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: movie, error } = await supabase
      .from('movies')
      .select(`
        *,
        reviews (
          id,
          rating,
          review_text,
          created_at,
          user:users (
            id,
            username,
            profile_picture
          )
        )
      `)
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Movie not found' });
      }
      throw error;
    }

    // Get additional data from TMDB if available
    if (movie.tmdb_id && TMDB_API_KEY) {
      try {
        const tmdbResponse = await axios.get(
          `${TMDB_BASE_URL}/movie/${movie.tmdb_id}?api_key=${TMDB_API_KEY}&append_to_response=videos,credits`
        );
        
        movie.tmdb_data = tmdbResponse.data;
      } catch (tmdbError) {
        console.log('TMDB data not available for this movie');
      }
    }

    res.json({ movie });
  } catch (error) {
    console.error('Get movie error:', error);
    res.status(500).json({ error: 'Failed to fetch movie' });
  }
};

export const createMovie = async (req, res) => {
  try {
    const {
      title,
      genre,
      release_year,
      director,
      cast,
      synopsis,
      poster_url,
      backdrop_url,
      tmdb_id,
      trailer_url,
      runtime
    } = req.body;

    const { data: movie, error } = await supabase
      .from('movies')
      .insert([{
        title,
        genre,
        release_year,
        director,
        cast: cast || [],
        synopsis,
        poster_url,
        backdrop_url,
        tmdb_id,
        trailer_url,
        runtime,
        average_rating: 0,
        total_reviews: 0,
        created_at: new Date().toISOString()
      }])
      .select()
      .single();

    if (error) {
      throw error;
    }

    res.status(201).json({
      message: 'Movie created successfully',
      movie
    });
  } catch (error) {
    console.error('Create movie error:', error);
    res.status(500).json({ error: 'Failed to create movie' });
  }
};

export const getFeaturedMovies = async (req, res) => {
  try {
    const { data: movies, error } = await supabase
      .from('movies')
      .select('*')
      .order('average_rating', { ascending: false })
      .order('total_reviews', { ascending: false })
      .limit(6);

    if (error) {
      throw error;
    }

    res.json({ movies: movies || [] });
  } catch (error) {
    console.error('Get featured movies error:', error);
    res.status(500).json({ error: 'Failed to fetch featured movies' });
  }
};

export const getTrendingMovies = async (req, res) => {
  try {
    const { data: movies, error } = await supabase
      .from('movies')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) {
      throw error;
    }

    res.json({ movies: movies || [] });
  } catch (error) {
    console.error('Get trending movies error:', error);
    res.status(500).json({ error: 'Failed to fetch trending movies' });
  }
};