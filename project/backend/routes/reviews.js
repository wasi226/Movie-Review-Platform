import express from 'express';
import {
  getMovieReviews,
  createReview,
  updateReview,
  deleteReview
} from '../controllers/reviewController.js';
import { authenticateToken, optionalAuth } from '../middleware/auth.js';
import { validateReview } from '../middleware/validation.js';

const router = express.Router();

router.get('/movie/:movieId', optionalAuth, getMovieReviews);
router.post('/movie/:movieId', authenticateToken, validateReview, createReview);
router.put('/:reviewId', authenticateToken, updateReview);
router.delete('/:reviewId', authenticateToken, deleteReview);

export default router;