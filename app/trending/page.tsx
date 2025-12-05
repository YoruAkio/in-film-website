'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Play } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Loading } from '@/components/ui/Loading';
import { MovieCard } from '@/components/ui/MovieCard';
import { getImageUrl, type Movie } from '@/lib/api';

export default function TrendingPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const res = await fetch('/api/movies/trending');
        const data = await res.json();

        if (data.success) {
          setMovies(data.data.results);
        }
      } catch (error) {
        console.error('Failed to fetch trending movies:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  const topMovie = movies[0];

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {topMovie && (
          <section className="relative h-[40vh] md:h-[45vh] overflow-hidden">
            <div className="absolute inset-0">
              <Image
                src={getImageUrl(topMovie.backdrop_path, 'original')}
                alt={topMovie.title}
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            </div>

            <div className="relative container mx-auto max-w-7xl px-4 h-full flex items-end pb-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl"
              >
                <p className="text-sm md:text-base text-primary font-semibold mb-2">
                  #1 Trending This Week
                </p>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                  {topMovie.title}
                </h1>
                <p className="text-sm md:text-base text-muted-foreground mb-4 line-clamp-2">
                  {topMovie.overview}
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-primary">
                    <Star className="h-4 w-4 fill-primary" />
                    <span className="text-base font-semibold">
                      {topMovie.vote_average.toFixed(1)}
                    </span>
                  </div>
                  <span className="text-muted-foreground text-sm">
                    {new Date(topMovie.release_date).getFullYear()}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Play className="h-4 w-4 fill-primary-foreground" />
                  Watch Now
                </motion.button>
              </motion.div>
            </div>
          </section>
        )}

        <div className="container mx-auto max-w-7xl px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              All Trending Movies
            </h2>
            <p className="text-base text-muted-foreground mb-8">
              Discover the most popular movies trending this week
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie, index) => (
              <MovieCard key={movie.id} movie={movie} index={index} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
