import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface Movie {
  id: string;
  title: string;
  poster_url: string;
  average_rating: number;
  release_year: number;
  runtime?: number;
  genre: string[];
}

interface MovieCardProps {
  movie: Movie;
  index?: number;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/movies/${movie.id}`}>
        <div className="group relative bg-gray-900/50 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          {/* Poster Image */}
          <div className="aspect-[2/3] overflow-hidden bg-gray-800">
            <img
              src={movie.poster_url || 'https://images.unsplash.com/photo-1489599693425-e95bf01b6c34?auto=format&fit=crop&w=400&q=80'}
              alt={movie.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          </div>

          {/* Overlay with movie info */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="font-semibold text-white text-lg mb-2 line-clamp-2">{movie.title}</h3>
              
              <div className="flex items-center justify-between text-sm text-gray-300 mb-2">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{movie.release_year}</span>
                </div>
                {movie.runtime && (
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{movie.runtime}m</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-accent">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-medium">{movie.average_rating.toFixed(1)}</span>
                </div>
                
                <div className="text-xs text-gray-400">
                  {movie.genre.slice(0, 2).join(', ')}
                </div>
              </div>
            </div>
          </div>

          {/* Rating badge */}
          <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-lg">
            <div className="flex items-center space-x-1 text-accent text-sm font-medium">
              <Star className="w-3 h-3 fill-current" />
              <span>{movie.average_rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default MovieCard;