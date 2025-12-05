import { Elysia, t } from 'elysia';
import { tmdb } from '@/lib/elysia/tmdb';

// @note search route handler for movie searches
export const searchRoute = new Elysia({ prefix: '/search' }).get(
  '/movies',
  async ({ query }) => {
    try {
      const data = await tmdb.search.movies({ query: query.q });
      return { success: true, data };
    } catch (error) {
      return { success: false, error: 'Failed to search movies' };
    }
  },
  {
    query: t.Object({
      q: t.String(),
    }),
  }
);
