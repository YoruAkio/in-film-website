'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Play } from 'lucide-react';
import { getImageUrl, type Movie } from '@/lib/api';

interface MovieCardProps {
  movie: Movie;
  index: number;
}

// @note movie card component with hover animations and link to info page
export function MovieCard({ movie, index }: MovieCardProps) {
  return (
    <Link href={`/info/${movie.id}`} className="block">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ scale: 1.05, y: -10 }}
        className="group relative overflow-hidden rounded-xl bg-card border border-border shadow-lg cursor-pointer"
      >
        <div className="aspect-[2/3] relative overflow-hidden">
          <Image
            src={getImageUrl(movie.poster_path)}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm line-clamp-3">{movie.overview}</p>
            </div>
          </div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="rounded-full bg-primary/90 p-4 backdrop-blur-sm">
              <Play className="h-8 w-8 text-primary-foreground fill-primary-foreground" />
            </div>
          </motion.div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-foreground line-clamp-1 mb-2">
            {movie.title}
          </h3>
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-primary">
              <Star className="h-4 w-4 fill-primary" />
              <span className="font-medium">{movie.vote_average.toFixed(1)}</span>
            </div>
            <span className="text-muted-foreground">
              {new Date(movie.release_date).getFullYear()}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
