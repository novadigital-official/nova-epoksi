import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import FloatingActionWidget from '../components/FloatingActionWidget';
import '../style.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.antalyaepoksizemin.com.tr'),
  title: 'Antalya Epoksi Zemin Kaplama | Garantili Uygulama — Nova',
  description: 'Antalya OSB ve tüm ilçelerde fabrika, depo ve otoparklar için garantili epoksi zemin kaplama, beton silim ve poliüretan. Ücretsiz lazerli keşif.',
  alternates: {
    canonical: 'https://www.antalyaepoksizemin.com.tr',
  },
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
  openGraph: {
    title: 'Antalya Epoksi Zemin Kaplama | Nova Epoksi',
    description: 'Fabrika, depo ve otoparklar için yüksek mukavemetli endüstriyel epoksi zemin çözümleri.',
    url: 'https://www.antalyaepoksizemin.com.tr',
    siteName: 'Nova Epoksi Antalya',
    locale: 'tr_TR',
    type: 'website',
    images: [
      {
        url: '/images/og-epoksi.jpg',
        width: 1200,
        height: 630,
        alt: 'Antalya Epoksi Zemin Kaplama',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Antalya Epoksi Zemin Kaplama | Nova Epoksi',
    description: 'Antalya fabrika ve otopark epoksi zemin çözümleri.',
    images: ['/images/og-epoksi.jpg'],
  },
  verification: {
    google: 'google683b96f9e18d1ed7',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png' },
    ],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'HomeAndConstructionBusiness',
      '@id': 'https://www.antalyaepoksizemin.com.tr/#business',
      'name': 'Nova Epoksi Antalya Zemin Çözümleri',
      'url': 'https://www.antalyaepoksizemin.com.tr/',
      'telephone': '+905070871789',
      'priceRange': '₺₺',
      'image': 'https://www.antalyaepoksizemin.com.tr/images/og-epoksi.jpg',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Antalya',
        'addressRegion': 'Antalya',
        'postalCode': '07000',
        'addressCountry': 'TR'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': 36.9854,
        'longitude': 30.6331
      },
      'openingHoursSpecification': {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        'opens': '08:00',
        'closes': '19:00'
      },
      'areaServed': [
        'Antalya Organize Sanayi Bölgesi (AOSB)',
        'Döşemealtı',
        'Kepez',
        'Muratpaşa',
        'Konyaaltı',
        'Aksu',
        'Serik',
        'Manavgat',
        'Alanya',
        'Isparta OSB',
        'Burdur OSB'
      ],
      'sameAs': [
        'https://novadigital.com.tr/markalarimiz'
      ],
      'parentOrganization': {
        '@type': 'Organization',
        '@id': 'https://novadigital.com.tr/#organization',
        'name': 'NOVA GLOBAL',
        'legalName': 'NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON DANIŞMANLIK VE LİMİTED ŞİRKETİ',
        'url': 'https://novadigital.com.tr'
      }
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.antalyaepoksizemin.com.tr/#website',
      'url': 'https://www.antalyaepoksizemin.com.tr/',
      'name': 'Nova Epoksi Antalya',
      'inLanguage': 'tr-TR',
      'dateModified': '2027-01-02',
      'publisher': { '@id': 'https://novadigital.com.tr/#organization' }
    },
    {
      '@type': 'Service',
      'name': 'Fabrika Epoksi Zemin Kaplama Antalya',
      'description': 'Antalya OSB ve organize sanayi bölgelerindeki fabrikalar için yüksek dayanıklılıklı endüstriyel epoksi zemin kaplama. Lazerli keşif ve sabit fiyat garantisi.',
      'provider': { '@id': 'https://www.antalyaepoksizemin.com.tr/#business' },
      'areaServed': 'Antalya Organize Sanayi Bölgesi ve tüm ilçeler',
      'serviceType': 'Endüstriyel Zemin Kaplama'
    },
    {
      '@type': 'Service',
      'name': 'Otopark Epoksi Zemin Kaplama',
      'description': 'Kapalı otopark, AVM ve site otoparkları için dayanıklı, şerit çizgili epoksi zemin sistemleri.',
      'provider': { '@id': 'https://www.antalyaepoksizemin.com.tr/#business' },
      'areaServed': 'Antalya',
      'serviceType': 'Otopark Zemin Kaplama'
    },
    {
      '@type': 'Service',
      'name': 'Otel ve Depo Epoksi Zemin',
      'description': 'Antalya bölgesindeki oteller ve lojistik depolar için özelleştirilmiş epoksi zemin çözümleri.',
      'provider': { '@id': 'https://www.antalyaepoksizemin.com.tr/#business' },
      'areaServed': 'Antalya',
      'serviceType': 'Otel ve Depo Zemin Kaplama'
    },
    {
      '@type': 'Service',
      'name': 'Antalya Beton Silim ve Parlatma',
      'description': 'Fabrika, depo ve antrepolar için elmas diskli beton silim, tozumaz lityum silikat sıvı yüzey sertleştirici uygulaması.',
      'provider': { '@id': 'https://www.antalyaepoksizemin.com.tr/#business' },
      'areaServed': 'Antalya',
      'serviceType': 'Beton Silim ve Parlatma'
    },
    {
      '@type': 'Service',
      'name': 'Antalya Poliüretan Zemin Kaplama',
      'description': 'Otel mutfakları, restoranlar ve açık alanlar için HACCP uyumlu, çatlamayan, UV dayanımlı esnek poliüretan zemin kaplama.',
      'provider': { '@id': 'https://www.antalyaepoksizemin.com.tr/#business' },
      'areaServed': 'Antalya',
      'serviceType': 'Poliüretan Zemin Kaplama'
    },
    {
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Antalya epoksi zemin kaplama fiyatları ne kadar?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Antalya genelinde epoksi zemin kaplama uygulamaları zemin durumuna, kaplama kalınlığına ve metrekareye göre ortalama 200 TL/m²’den başlamaktadır. Net fiyat ücretsiz yerinde lazerli keşif sonrası yazılı sözleşmeyle sabitlenir.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Epoksi kaplama sadece fabrikalar için mi, garaj ve dükkanlarda da yapılır mı?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Fabrika, OSB ve soğuk hava depolarının yanı sıra site otoparkları, villa garajları, mağazalar, showroomlar, ofisler ve otel mutfakları için de epoksi, beton silim ve poliüretan zemin kaplama yapıyoruz.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Epoksi zemin uygulaması kaç günde kurur ve kullanıma açılır?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Alan büyüklüğüne ve seçilen sisteme bağlı olarak uygulama genellikle 2 ila 4 gün içinde tamamlanır; 24 saat sonra yaya trafiğine, 72 saat sonra araç ve forklift trafiğine açılır.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Keşif ve nem ölçümü ücretli mi?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Hayır. Antalya merkez, OSB ve ilçelerde yerinde zemin incelemesi, lazerli nem ölçümü ve yazılı teklif tamamen ücretsizdir.'
          }
        }
      ]
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="tr"
      className={`${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* GEO META — Yerel arama sıralaması için kritik */}
        <meta name="geo.region" content="TR-07" />
        <meta name="geo.placename" content="Antalya" />
        <meta name="geo.position" content="36.9081;30.6558" />
        <meta name="ICBM" content="36.9081, 30.6558" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-8SCEK4XXGF"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-8SCEK4XXGF');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-zinc-950 selection:bg-amber-500 selection:text-slate-950 min-h-screen relative overflow-x-hidden" suppressHydrationWarning>
        {children}
        {/* FloatingActionWidget layout'ta — tüm sayfalar otomatik alır */}
        <FloatingActionWidget />
      </body>
    </html>
  );
}
