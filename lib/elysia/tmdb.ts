import { TMDB } from 'tmdb-ts';

// @note initialize TMDB client singleton
export const tmdb = new TMDB(process.env.TMDB_ACCESS_TOKEN!);
