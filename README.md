<div align="center">

# InFilm - Movie Discovery Platform

<img src="/public/og-image.png" alt="InFilm Preview" width="600" />

A modern, fast, and beautiful movie discovery website built with Next.js 16, featuring trending movies, detailed information, and streaming availability.

</div>

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org)
- **API Framework**: [Elysia.js](https://elysiajs.com) - Fast, type-safe web framework
- **Data Source**: [TMDB API](https://www.themoviedb.org/documentation/api) via [tmdb-ts](https://github.com/blakejoy/tmdb-ts)
- **Animations**: [Framer Motion](https://www.framer.com/motion)
- **Runtime**: [Bun](https://bun.sh) (recommended)

## Features

- Browse trending, popular, now playing, and upcoming movies
- Search movies by title
- Detailed movie information with cast, ratings, and reviews
- Watch provider information with clickable links to streaming platforms
- Hero carousel with auto-advancing slides
- Smooth animations and transitions
- Dark mode by default with theme toggle
- Fully responsive design
- SEO optimized with OpenGraph and Twitter Cards
- Type-safe API routes with Elysia.js

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (recommended) or Node.js 18+
- TMDB API key (get it from [TMDB](https://www.themoviedb.org/settings/api))

### Installation

1. Clone the repository:

```bash
git clone https://github.com/YoruAkio/in-film-website.git
cd in-film-website
```

2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file in the root directory:

```env
TMDB_ACCESS_TOKEN=your_tmdb_access_token_here
TMDB_API_KEY=your_tmdb_api_key_here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

- `GET /api/movies/trending?page=1` - Get trending movies
- `GET /api/movies/popular?page=1` - Get popular movies
- `GET /api/movies/now-playing?page=1` - Get now playing movies
- `GET /api/movies/upcoming?page=1` - Get upcoming movies
- `GET /api/movies/:id` - Get movie details with credits and watch providers
- `GET /api/search/movies?q=query` - Search movies by title

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `TMDB_ACCESS_TOKEN` | TMDB API access token (v4 auth) | Yes |
| `TMDB_API_KEY` | TMDB API key (v3 auth) | Yes |
| `NEXT_PUBLIC_SITE_URL` | Your site URL for SEO | Yes |

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Movie data provided by [The Movie Database (TMDB)](https://www.themoviedb.org)
- Built with [Next.js](https://nextjs.org)
- UI components inspired by modern design principles
