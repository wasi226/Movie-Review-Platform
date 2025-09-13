import express from 'express';
import {
  getUserWatchlist,
  addToWatchlist,
  removeFromWatchlist
} from '../controllers/watchlistController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticateToken, getUserWatchlist);
router.post('/:movieId', authenticateToken, addToWatchlist);
router.delete('/:movieId', authenticateToken, removeFromWatchlist);

export default router;