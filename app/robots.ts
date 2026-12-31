import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const disallowed = ['/admin/', '/api/', '/actions/'];
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: disallowed },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: disallowed },
      { userAgent: 'GPTBot', allow: '/', disallow: disallowed },
      { userAgent: 'PerplexityBot', allow: '/', disallow: disallowed },
      { userAgent: 'ClaudeBot', allow: '/', disallow: disallowed },
      { userAgent: 'anthropic-ai', allow: '/', disallow: disallowed },
    ],
    sitemap: 'https://www.antalyaepoksizemin.com.tr/sitemap.xml',
  };
}
