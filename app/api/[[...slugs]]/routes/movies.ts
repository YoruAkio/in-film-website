import { Elysia, t } from 'elysia';
import { tmdb } from '@/lib/elysia/tmdb';

// @note movies route handler with trending, popular, now-playing, upcoming, and details endpoints
export const moviesRoute = new Elysia({ prefix: '/movies' })
  .get(
    '/trending',
    async ({ query }) => {
      try {
        const page = query.page ? Number(query.page) : 1;
        const data = await tmdb.trending.trending('movie', 'week', { page });
        return { success: true, data };
      } catch (error) {
        return { success: false, error: 'Failed to fetch trending movies' };
      }
    },
    {
      query: t.Object({
        page: t.Optional(t.String()),
      }),
    }
  )
  .get(
    '/popular',
    async ({ query }) => {
      try {
        const page = query.page ? Number(query.page) : 1;
        const data = await tmdb.movies.popular({ page });
        return { success: true, data };
      } catch (error) {
        return { success: false, error: 'Failed to fetch popular movies' };
      }
    },
    {
      query: t.Object({
        page: t.Optional(t.String()),
      }),
    }
  )
  .get(
    '/now-playing',
    async ({ query }) => {
      try {
        const page = query.page ? Number(query.page) : 1;
        const data = await tmdb.movies.nowPlaying({ page });
        return { success: true, data };
      } catch (error) {
        return { success: false, error: 'Failed to fetch now playing movies' };
      }
    },
    {
      query: t.Object({
        page: t.Optional(t.String()),
      }),
    }
  )
  .get(
    '/upcoming',
    async ({ query }) => {
      try {
        const page = query.page ? Number(query.page) : 1;
        const data = await tmdb.movies.upcoming({ page });
        return { success: true, data };
      } catch (error) {
        return { success: false, error: 'Failed to fetch upcoming movies' };
      }
    },
    {
      query: t.Object({
        page: t.Optional(t.String()),
      }),
    }
  )
  .get(
    '/:id',
    async ({ params }) => {
      try {
        const [details, credits, watchProviders] = await Promise.all([
          tmdb.movies.details(Number(params.id)),
          tmdb.movies.credits(Number(params.id)),
          tmdb.movies.watchProviders(Number(params.id)),
        ]);
        
        // @note add TMDB watch link to response
        const watchLink = watchProviders.results?.US?.link || `https://www.themoviedb.org/movie/${params.id}/watch`;
        
        return { success: true, data: { details, credits, watchProviders, watchLink } };
      } catch (error) {
        return { success: false, error: 'Failed to fetch movie details' };
      }
    },
    {
      params: t.Object({
        id: t.String(),
      }),
    }
  );
