import type { Movie } from './api';

// @note generate JSON-LD structured data for better SEO
export function generateMovieStructuredData(movie: Movie, siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    name: movie.title,
    description: movie.overview,
    image: `https://image.tmdb.org/t/p/original${movie.poster_path}`,
    datePublished: movie.release_date,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: movie.vote_average,
      ratingCount: movie.vote_count,
      bestRating: 10,
      worstRating: 0,
    },
  };
}

// @note generate website structured data
export function generateWebsiteStructuredData(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'InFilm',
    url: siteUrl,
    description: 'Discover and explore trending movies, popular films, and upcoming releases',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

// @note generate organization structured data
export function generateOrganizationStructuredData(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'InFilm',
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description: 'Movie discovery platform powered by TMDB',
    sameAs: [
      'https://twitter.com/infilm',
      'https://github.com/infilm',
    ],
  };
}
