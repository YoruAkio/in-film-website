import { Elysia } from 'elysia';
import { moviesRoute } from './routes/movies';
import { searchRoute } from './routes/search';

// @note compose all routes into main elysia app
const app = new Elysia({ prefix: '/api' })
  .use(moviesRoute)
  .use(searchRoute);

export const GET = app.handle;
export const POST = app.handle;
