'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Loading } from '@/components/ui/Loading';
import { MovieSection } from '@/components/ui/MovieSection';
import { getImageUrl, type Movie } from '@/lib/api';

export default function Home() {
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const [trendingRes, popularRes] = await Promise.all([
          fetch('/api/movies/trending').then(res => res.json()),
          fetch('/api/movies/popular').then(res => res.json()),
        ]);

        if (trendingRes.success) {
          setTrendingMovies(trendingRes.data.results.slice(0, 7));
        }
        if (popularRes.success) {
          setPopularMovies(popularRes.data.results);
        }
      } catch (error) {
        console.error('Failed to fetch movies:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  useEffect(() => {
    if (trendingMovies.length === 0) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % trendingMovies.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [trendingMovies.length]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + trendingMovies.length) % trendingMovies.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % trendingMovies.length);
  };

  const currentMovie = trendingMovies[currentSlide];

  if (loading) {
    return <Loading interval={700} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        {currentMovie && (
          <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image
                  src={getImageUrl(currentMovie.backdrop_path, 'original')}
                  alt={currentMovie.title}
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="relative container mx-auto max-w-7xl px-4 h-full flex items-end pb-16">
              <motion.div
                key={`content-${currentSlide}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-2xl"
              >
                <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3">
                  {currentMovie.title}
                </h1>
                <p className="text-base md:text-lg text-muted-foreground mb-4 line-clamp-2">
                  {currentMovie.overview}
                </p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 text-primary">
                    <Star className="h-4 w-4 md:h-5 md:w-5 fill-primary" />
                    <span className="text-base md:text-lg font-semibold">
                      {currentMovie.vote_average.toFixed(1)}
                    </span>
                  </div>
                  <span className="text-muted-foreground">
                    {new Date(currentMovie.release_date).getFullYear()}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 md:px-8 md:py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Play className="h-4 w-4 md:h-5 md:w-5 fill-primary-foreground" />
                  Watch Now
                </motion.button>
              </motion.div>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePrevSlide}
                className="pointer-events-auto rounded-full bg-black/50 p-2 md:p-3 text-white hover:bg-black/70 transition-colors backdrop-blur-sm"
              >
                <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNextSlide}
                className="pointer-events-auto rounded-full bg-black/50 p-2 md:p-3 text-white hover:bg-black/70 transition-colors backdrop-blur-sm"
              >
                <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
              </motion.button>
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {trendingMovies.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1.5 rounded-full transition-all ${
                    currentSlide === index ? 'w-8 bg-primary' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </section>
        )}

        <div className="container mx-auto max-w-7xl px-4 py-12">
          {trendingMovies.length > 0 && (
            <MovieSection title="Trending This Week" movies={trendingMovies} />
          )}
          {popularMovies.length > 0 && (
            <MovieSection title="Popular Movies" movies={popularMovies} />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
