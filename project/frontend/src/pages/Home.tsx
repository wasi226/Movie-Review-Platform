import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, TrendingUp, Award, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useMovies } from '../contexts/MovieContext';
import MovieCard from '../components/movies/MovieCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Home: React.FC = () => {
  const { featuredMovies, trendingMovies, getFeaturedMovies, getTrendingMovies } = useMovies();

  useEffect(() => {
    getFeaturedMovies();
    getTrendingMovies();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop")'
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 text-shadow">
              Discover Amazing
              <span className="text-primary block">Movies</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join millions of movie lovers. Rate, review, and discover your next favorite film.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/movies" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Explore Movies</span>
              </Link>
              <Link to="/register" className="btn-outline text-lg px-8 py-4">
                Join Community
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, label: 'Active Users', value: '10K+' },
              { icon: Award, label: 'Movies Rated', value: '50K+' },
              { icon: TrendingUp, label: 'Reviews Written', value: '25K+' },
              { icon: Play, label: 'Hours Watched', value: '1M+' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Movies */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Featured Movies
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Discover the highest-rated films loved by our community
            </p>
          </motion.div>

          {featuredMovies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {featuredMovies.map((movie, index) => (
                <MovieCard key={movie.id} movie={movie} index={index} />
              ))}
            </div>
          ) : (
            <div className="flex justify-center">
              <LoadingSpinner size="lg" />
            </div>
          )}
        </div>
      </section>

      {/* Trending Movies */}
      <section className="py-16 bg-gray-900/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Trending Now
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              What everyone's watching and talking about
            </p>
          </motion.div>

          {trendingMovies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
              {trendingMovies.slice(0, 5).map((movie, index) => (
                <MovieCard key={movie.id} movie={movie} index={index} />
              ))}
            </div>
          ) : (
            <div className="flex justify-center">
              <LoadingSpinner size="lg" />
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/movies" className="btn-outline">
              View All Movies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;