'use client';

import { motion } from 'framer-motion';
import { MovieCard } from './MovieCard';
import type { Movie } from '@/lib/api';

interface MovieSectionProps {
  title: string;
  movies: Movie[];
}

// @note section component with stagger animations
export function MovieSection({ title, movies }: MovieSectionProps) {
  return (
    <section className="mb-16">
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-foreground mb-8"
      >
        {title}
      </motion.h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.slice(0, 10).map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </section>
  );
}
