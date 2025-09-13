import { body, param, query, validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  next();
};

// Auth validation rules
export const validateRegister = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('username').isLength({ min: 3 }).trim().withMessage('Username must be at least 3 characters'),
  handleValidationErrors
];

export const validateLogin = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors
];

// Movie validation rules
export const validateMovie = [
  body('title').notEmpty().trim().withMessage('Title is required'),
  body('genre').isArray().withMessage('Genre must be an array'),
  body('release_year').isInt({ min: 1900, max: new Date().getFullYear() + 5 }),
  body('director').notEmpty().trim().withMessage('Director is required'),
  body('synopsis').notEmpty().trim().withMessage('Synopsis is required'),
  handleValidationErrors
];

// Review validation rules
export const validateReview = [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('review_text').isLength({ min: 10 }).trim().withMessage('Review must be at least 10 characters'),
  param('movieId').isUUID().withMessage('Invalid movie ID'),
  handleValidationErrors
];

// Query validation rules
export const validateMovieQuery = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
  query('sortBy').optional().isIn(['title', 'release_year', 'average_rating', 'created_at']),
  query('sortOrder').optional().isIn(['asc', 'desc']),
  handleValidationErrors
];