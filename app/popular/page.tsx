'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Loading } from '@/components/ui/Loading';
import { MovieCard } from '@/components/ui/MovieCard';
import { Pagination } from '@/components/ui/Pagination';
import type { Movie } from '@/lib/api';

export default function PopularPage() {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;

  const [movies, setMovies] = useState<Movie[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);
      try {
        const res = await fetch(`/api/movies/popular?page=${page}`);
        const data = await res.json();

        if (data.success) {
          setMovies(data.data.results);
          setTotalPages(Math.min(data.data.total_pages, 500));
        }
      } catch (error) {
        console.error('Failed to fetch popular movies:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [page]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto max-w-7xl px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Popular Movies
          </h1>
          <p className="text-lg text-muted-foreground mb-12">
            Browse the most popular movies of all time
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies.map((movie, index) => (
            <MovieCard key={movie.id} movie={movie} index={index} />
          ))}
        </div>

        <Pagination currentPage={page} totalPages={totalPages} />
      </main>

      <Footer />
    </div>
  );
}
