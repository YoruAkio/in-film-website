'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Calendar, Clock, Play, ExternalLink } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Loading } from '@/components/ui/Loading';
import { getImageUrl } from '@/lib/api';

interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  runtime: number;
  genres: { id: number; name: string }[];
  tagline: string;
  budget: number;
  revenue: number;
  status: string;
  original_language: string;
}

interface Cast {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

interface WatchProvider {
  logo_path: string;
  provider_name: string;
  provider_id: number;
}

export default function MovieInfoPage() {
  const params = useParams();
  const movieId = params.slugs?.[0];

  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [cast, setCast] = useState<Cast[]>([]);
  const [watchProviders, setWatchProviders] = useState<{
    flatrate?: WatchProvider[];
    rent?: WatchProvider[];
    buy?: WatchProvider[];
  }>({});
  const [watchLink, setWatchLink] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovieData() {
      if (!movieId) return;

      try {
        const res = await fetch(`/api/movies/${movieId}`);
        const data = await res.json();

        if (data.success) {
          setMovie(data.data.details);
          setCast(data.data.credits.cast?.slice(0, 10) || []);
          setWatchProviders(data.data.watchProviders.results?.US || {});
          setWatchLink(data.data.watchLink || '');
        }
      } catch (error) {
        console.error('Failed to fetch movie data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchMovieData();
  }, [movieId]);

  if (loading) {
    return <Loading />;
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <p className="text-foreground">Movie not found</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={getImageUrl(movie.backdrop_path, 'original')}
              alt={movie.title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
          </div>

          <div className="relative container mx-auto max-w-7xl px-4 h-full flex items-end pb-8">
            <div className="flex flex-col md:flex-row gap-6 w-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex-shrink-0"
              >
                <Image
                  src={getImageUrl(movie.poster_path)}
                  alt={movie.title}
                  width={300}
                  height={450}
                  className="rounded-xl shadow-2xl"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex-1"
              >
                <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-2">
                  {movie.title}
                </h1>
                {movie.tagline && (
                  <p className="text-lg text-muted-foreground italic mb-4">"{movie.tagline}"</p>
                )}

                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center gap-2 bg-primary/20 px-4 py-2 rounded-full">
                    <Star className="h-5 w-5 fill-primary text-primary" />
                    <span className="text-lg font-semibold text-foreground">
                      {movie.vote_average.toFixed(1)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      ({movie.vote_count.toLocaleString()} votes)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(movie.release_date).getFullYear()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{movie.runtime} min</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Play className="h-5 w-5 fill-primary-foreground" />
                  Watch Trailer
                </motion.button>
              </motion.div>
            </div>
          </div>
        </section>

        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
                <p className="text-muted-foreground leading-relaxed">{movie.overview}</p>
              </motion.div>

              {cast.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <h2 className="text-2xl font-bold text-foreground mb-4">Cast</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                    {cast.map((actor) => (
                      <div key={actor.id} className="text-center">
                        <div className="relative aspect-[2/3] mb-2 rounded-lg overflow-hidden bg-muted">
                          {actor.profile_path ? (
                            <Image
                              src={getImageUrl(actor.profile_path)}
                              alt={actor.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                              No Image
                            </div>
                          )}
                        </div>
                        <p className="font-semibold text-sm text-foreground">{actor.name}</p>
                        <p className="text-xs text-muted-foreground">{actor.character}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <h3 className="text-xl font-bold text-foreground mb-4">Movie Info</h3>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm text-muted-foreground">Status</dt>
                    <dd className="text-foreground font-medium">{movie.status}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Language</dt>
                    <dd className="text-foreground font-medium uppercase">
                      {movie.original_language}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Budget</dt>
                    <dd className="text-foreground font-medium">
                      {movie.budget ? `$${movie.budget.toLocaleString()}` : 'N/A'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Revenue</dt>
                    <dd className="text-foreground font-medium">
                      {movie.revenue ? `$${movie.revenue.toLocaleString()}` : 'N/A'}
                    </dd>
                  </div>
                </dl>
              </motion.div>

              {(watchProviders.flatrate || watchProviders.rent || watchProviders.buy) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-card border border-border rounded-xl p-6"
                >
                  <h3 className="text-xl font-bold text-foreground mb-4">Where to Watch</h3>
                  
                  {watchProviders.flatrate && (
                    <div className="mb-4">
                      <p className="text-sm text-muted-foreground mb-2">Stream</p>
                      <div className="flex flex-wrap gap-2">
                        {watchProviders.flatrate.map((provider) => (
                          <a
                            key={provider.provider_id}
                            href={watchLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative w-12 h-12 rounded-lg overflow-hidden hover:ring-2 hover:ring-primary transition-all"
                            title={provider.provider_name}
                          >
                            <Image
                              src={getImageUrl(provider.logo_path)}
                              alt={provider.provider_name}
                              fill
                              className="object-cover"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {watchProviders.rent && (
                    <div className="mb-4">
                      <p className="text-sm text-muted-foreground mb-2">Rent</p>
                      <div className="flex flex-wrap gap-2">
                        {watchProviders.rent.map((provider) => (
                          <a
                            key={provider.provider_id}
                            href={watchLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative w-12 h-12 rounded-lg overflow-hidden hover:ring-2 hover:ring-primary transition-all"
                            title={provider.provider_name}
                          >
                            <Image
                              src={getImageUrl(provider.logo_path)}
                              alt={provider.provider_name}
                              fill
                              className="object-cover"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {watchProviders.buy && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Buy</p>
                      <div className="flex flex-wrap gap-2">
                        {watchProviders.buy.map((provider) => (
                          <a
                            key={provider.provider_id}
                            href={watchLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative w-12 h-12 rounded-lg overflow-hidden hover:ring-2 hover:ring-primary transition-all"
                            title={provider.provider_name}
                          >
                            <Image
                              src={getImageUrl(provider.logo_path)}
                              alt={provider.provider_name}
                              fill
                              className="object-cover"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {watchLink && (
                    <a
                      href={watchLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex items-center justify-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      View all watch options on TMDB
                    </a>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
