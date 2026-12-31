import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nova Epoksi Antalya — Endüstriyel Zemin Kaplama',
    short_name: 'Nova Epoksi',
    description: 'Antalya OSB, fabrika, depo, garaj ve otopark epoksi zemin kaplama, beton silim ve poliüretan uygulama.',
    start_url: '/',
    display: 'standalone',
    background_color: '#09090b',
    theme_color: '#09090b',
    lang: 'tr',
    icons: [{ src: '/favicon.png', sizes: '192x192', type: 'image/png' }],
  };
}
