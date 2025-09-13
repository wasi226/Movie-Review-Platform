import supabase from '../config/database.js';

export const getMovieReviews = async (req, res) => {
  try {
    const { movieId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    
    const offset = (page - 1) * limit;

    const { data: reviews, error, count } = await supabase
      .from('reviews')
      .select(`
        *,
        user:users (
          id,
          username,
          profile_picture
        )
      `, { count: 'exact' })
      .eq('movie_id', movieId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      throw error;
    }

    const totalPages = Math.ceil(count / limit);

    res.json({
      reviews: reviews || [],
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
    console.error('Get reviews error:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
};

export const createReview = async (req, res) => {
  try {
    const { movieId } = req.params;
    const { rating, review_text } = req.body;

    // Check if user already reviewed this movie
    const { data: existingReview } = await supabase
      .from('reviews')
      .select('id')
      .eq('user_id', req.user.id)
      .eq('movie_id', movieId)
      .single();

    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this movie' });
    }

    // Create review
    const { data: review, error: reviewError } = await supabase
      .from('reviews')
      .insert([{
        user_id: req.user.id,
        movie_id: movieId,
        rating,
        review_text,
        created_at: new Date().toISOString()
      }])
      .select(`
        *,
        user:users (
          id,
          username,
          profile_picture
        )
      `)
      .single();

    if (reviewError) {
      throw reviewError;
    }

    // Update movie's average rating and review count
    await updateMovieRating(movieId);

    res.status(201).json({
      message: 'Review created successfully',
      review
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
};

export const updateReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { rating, review_text } = req.body;

    // Check if review belongs to user
    const { data: existingReview, error: checkError } = await supabase
      .from('reviews')
      .select('user_id, movie_id')
      .eq('id', reviewId)
      .single();

    if (checkError || !existingReview || existingReview.user_id !== req.user.id) {
      return res.status(404).json({ error: 'Review not found or unauthorized' });
    }

    // Update review
    const { data: review, error } = await supabase
      .from('reviews')
      .update({ rating, review_text })
      .eq('id', reviewId)
      .select(`
        *,
        user:users (
          id,
          username,
          profile_picture
        )
      `)
      .single();

    if (error) {
      throw error;
    }

    // Update movie's average rating
    await updateMovieRating(existingReview.movie_id);

    res.json({
      message: 'Review updated successfully',
      review
    });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({ error: 'Failed to update review' });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;

    // Check if review belongs to user
    const { data: existingReview, error: checkError } = await supabase
      .from('reviews')
      .select('user_id, movie_id')
      .eq('id', reviewId)
      .single();

    if (checkError || !existingReview || existingReview.user_id !== req.user.id) {
      return res.status(404).json({ error: 'Review not found or unauthorized' });
    }

    // Delete review
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', reviewId);

    if (error) {
      throw error;
    }

    // Update movie's average rating
    await updateMovieRating(existingReview.movie_id);

    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ error: 'Failed to delete review' });
  }
};

// Helper function to update movie's average rating and review count
const updateMovieRating = async (movieId) => {
  try {
    const { data: reviews, error } = await supabase
      .from('reviews')
      .select('rating')
      .eq('movie_id', movieId);

    if (error) {
      throw error;
    }

    const totalReviews = reviews.length;
    const averageRating = totalReviews > 0 
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews 
      : 0;

    await supabase
      .from('movies')
      .update({
        average_rating: Math.round(averageRating * 10) / 10,
        total_reviews: totalReviews
      })
      .eq('id', movieId);
  } catch (error) {
    console.error('Update movie rating error:', error);
  }
};