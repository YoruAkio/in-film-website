import type { Metadata, Viewport } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://infilm.com';

export const siteConfig = {
  name: 'InFilm',
  title: 'InFilm - Discover Movies, TV Shows & Entertainment',
  description:
    'Discover and explore trending movies, popular films, and upcoming releases with detailed information, ratings, and reviews. Powered by TMDB.',
  url: siteUrl,
  ogImage: `${siteUrl}/og-image.png`,
  logo: `${siteUrl}/logo.png`,
  keywords: [
    'movies',
    'films',
    'cinema',
    'entertainment',
    'movie reviews',
    'movie ratings',
    'trending movies',
    'popular movies',
    'upcoming movies',
    'TMDB',
    'movie database',
    'watch movies',
    'movie information',
  ],
  author: 'InFilm Team',
  creator: 'InFilm',
  publisher: 'InFilm',
  category: 'Entertainment',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.creator,
  publisher: siteConfig.publisher,
  category: siteConfig.category,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/logo.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: '@infilm',
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};
