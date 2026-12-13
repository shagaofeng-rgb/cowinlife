import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'],
    },
    sitemap: ['https://cowinlife.com/sitemap.xml', "https://cowinlife.com/industry-news-map.xml"],
    host: 'https://cowinlife.com',
  };
}
