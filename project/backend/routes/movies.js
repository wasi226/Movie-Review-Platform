import express from 'express';
import {
  getMovies,
  getMovieById,
  createMovie,
  getFeaturedMovies,
  getTrendingMovies
} from '../controllers/movieController.js';
import { authenticateToken, requireAdmin, optionalAuth } from '../middleware/auth.js';
import { validateMovie, validateMovieQuery } from '../middleware/validation.js';

const router = express.Router();

router.get('/', validateMovieQuery, optionalAuth, getMovies);
router.get('/featured', getFeaturedMovies);
router.get('/trending', getTrendingMovies);
router.get('/:id', optionalAuth, getMovieById);
router.post('/', authenticateToken, requireAdmin, validateMovie, createMovie);

export default router;