import supabase from '../config/database.js';

export const getUserWatchlist = async (req, res) => {
  try {
    const { data: watchlist, error } = await supabase
      .from('watchlist')
      .select(`
        *,
        movie:movies (*)
      `)
      .eq('user_id', req.user.id)
      .order('date_added', { ascending: false });

    if (error) {
      throw error;
    }

    res.json({ watchlist: watchlist || [] });
  } catch (error) {
    console.error('Get watchlist error:', error);
    res.status(500).json({ error: 'Failed to fetch watchlist' });
  }
};

export const addToWatchlist = async (req, res) => {
  try {
    const { movieId } = req.params;

    // Check if movie exists
    const { data: movie, error: movieError } = await supabase
      .from('movies')
      .select('id')
      .eq('id', movieId)
      .single();

    if (movieError || !movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    // Check if already in watchlist
    const { data: existing } = await supabase
      .from('watchlist')
      .select('id')
      .eq('user_id', req.user.id)
      .eq('movie_id', movieId)
      .single();

    if (existing) {
      return res.status(400).json({ error: 'Movie already in watchlist' });
    }

    // Add to watchlist
    const { data: watchlistItem, error } = await supabase
      .from('watchlist')
      .insert([{
        user_id: req.user.id,
        movie_id: movieId,
        date_added: new Date().toISOString()
      }])
      .select(`
        *,
        movie:movies (*)
      `)
      .single();

    if (error) {
      throw error;
    }

    res.status(201).json({
      message: 'Movie added to watchlist',
      watchlistItem
    });
  } catch (error) {
    console.error('Add to watchlist error:', error);
    res.status(500).json({ error: 'Failed to add movie to watchlist' });
  }
};

export const removeFromWatchlist = async (req, res) => {
  try {
    const { movieId } = req.params;

    const { error } = await supabase
      .from('watchlist')
      .delete()
      .eq('user_id', req.user.id)
      .eq('movie_id', movieId);

    if (error) {
      throw error;
    }

    res.json({ message: 'Movie removed from watchlist' });
  } catch (error) {
    console.error('Remove from watchlist error:', error);
    res.status(500).json({ error: 'Failed to remove movie from watchlist' });
  }
};