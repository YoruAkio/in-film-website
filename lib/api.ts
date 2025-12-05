export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string };

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids?: number[];
}

export type TrendingMoviesResponse = ApiResponse<{ results: Movie[] }>;
export type PopularMoviesResponse = ApiResponse<{ results: Movie[] }>;

// @note fetch trending movies from API
export async function getTrendingMovies(): Promise<TrendingMoviesResponse> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/movies/trending`, {
    cache: 'no-store',
  });
  return res.json();
}

// @note fetch popular movies from API
export async function getPopularMovies(): Promise<PopularMoviesResponse> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/movies/popular`, {
    cache: 'no-store',
  });
  return res.json();
}

// @note fetch now playing movies from API
export async function getNowPlayingMovies(): Promise<PopularMoviesResponse> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/movies/now-playing`, {
    cache: 'no-store',
  });
  return res.json();
}

// @note fetch upcoming movies from API
export async function getUpcomingMovies(): Promise<PopularMoviesResponse> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/movies/upcoming`, {
    cache: 'no-store',
  });
  return res.json();
}

// @note search movies by query
export async function searchMovies(query: string): Promise<PopularMoviesResponse> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/search/movies?q=${encodeURIComponent(query)}`,
    {
      cache: 'no-store',
    }
  );
  return res.json();
}

// @note get TMDB image URL
export function getImageUrl(path: string | null | undefined, size: 'w500' | 'w780' | 'original' = 'w500'): string {
  if (!path) return '/placeholder.jpg';
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
