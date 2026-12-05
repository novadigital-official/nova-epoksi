import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Antalya Epoksi Zemin Teknik Rehber & 2026 m² Fiyat Analizleri | Nova Epoksi',
  description:
    'Antalya epoksi zemin m² fiyatları 2026, fabrika ağır forklift zemin şartnameleri, kapalı otopark epoksi maliyetleri ve epoksi vs lityum silikat beton parlatma karşılaştırma rehberleri.',
  keywords: [
    'antalya epoksi zemin m2 fiyatları 2026',
    'fabrika zemini en dayanıklı kaplama',
    'otopark epoksi kaplama maliyeti',
    'epoksi mi beton parlatma mı',
  ],
  alternates: {
    canonical: 'https://www.antalyaepoksizemin.com.tr/blog',
  },
};

const BLOG_ARTICLES = [
  {
    slug: 'antalya-epoksi-zemin-m2-fiyatlari-2026',
    title: 'Antalya Epoksi Zemin m² Fiyatları 2026: Kalınlık ve Reçete Bazlı Maliyet Tablosu',
    category: 'Maliyet & Şartname',
    excerpt:
      'Portakal kabuğu, multilayer kuvars dolgulu, self-leveling ve ağır hizmet epoksi mortar sistemlerinin 2026 yılı m² birim maliyetleri ve metraj indirim kriterleri.',
    readTime: '5 dk okuma',
    date: '5 Aralık 2026',
  },
  {
    slug: 'fabrika-zemini-en-dayanikli-kaplama',
    title: 'Fabrika Zemini İçin En Dayanıklı Kaplama Hangisi? (Multilayer vs Epoksi Mortar vs Poliüretan Beton)',
    category: 'Endüstriyel Mühendislik',
    excerpt:
      '3–8 tonluk ağır forklift trafiği, kimyasal/asit dökülmeleri ve termal şok yaşayan gıda/üretim tesisleri için doğru zemin reçetesi seçimi.',
    readTime: '6 dk okuma',
    date: '5 Aralık 2026',
  },
  {
    slug: 'otopark-epoksi-kaplama-maliyeti',
    title: 'Kapalı Otopark Epoksi Kaplama Maliyeti, R11 Rampa Kaymazlık ve Ömür Analizi',
    category: 'Otopark & Site Yönetimi',
    excerpt:
      'AVM, rezidans ve site kapalı otoparklarında lastik izi bırakmayan, DIN 51130 R11 kaymaz rampa standartlı epoksi kaplama şartnamesi.',
    readTime: '5 dk okuma',
    date: '5 Aralık 2026',
  },
  {
    slug: 'epoksi-mi-beton-parlatma-mi',
    title: 'Epoksi mi Lityum Silikat Beton Parlatma mı? Tesis Müdürleri İçin Karşılaştırma Tablosu',
    category: 'Sistem Karşılaştırması',
    excerpt:
      'Lojistik antrepo, üretim holü ve otoparklarda elmas silim beton parlatma ile epoksi reçine kaplama arasındaki ömür, hijyen ve m² bütçe farkları.',
    readTime: '6 dk okuma',
    date: '5 Aralık 2026',
  },
];

export default function BlogListingPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-amber-500 selection:text-slate-950">
      <header className="sticky top-0 z-50 bg-slate-900 text-white py-4 px-4 sm:px-8 flex items-center justify-between border-b border-slate-800">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 text-slate-950 font-black rounded-xl flex items-center justify-center text-base shadow-md">
            NZ
          </div>
          <div>
            <span className="font-extrabold text-lg block leading-none">
              Nova<span className="text-amber-400">Epoksi</span>
            </span>
            <span className="text-[10px] text-slate-400 font-bold uppercase">
              MÜHENDİSLİK &amp; MALİYET KÜTÜPHANESİ
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2.5">
          <Link
            href="/#hesaplayici"
            className="hidden sm:inline-flex bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl border border-slate-700"
          >
            m² Maliyet Robotu
          </Link>
          <a
            href="https://wa.me/905070871789?text=Merhaba%20teknik%20rehberden%20ula%C5%9F%C4%B1yorum%2C%20ke%C5%9Fif%20ve%20fiyat%20almak%20istiyorum"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md"
          >
            <span>Ücretsiz Keşif Al</span>
          </a>
        </div>
      </header>

      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black bg-amber-100 text-amber-900 border border-amber-200 mb-3">
            B2B TEKNİK ŞARTNAME &amp; FİYAT ANALİZLERİ
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900">
            Endüstriyel Epoksi &amp; Zemin Mühendisliği Rehberi
          </h1>
          <p className="text-slate-600 text-base mt-3">
            Fabrika sahipleri, şantiye şefleri, otel teknik müdürleri ve site yönetimleri için
            doğrulanmış m² maliyet tabloları ve sistem karşılaştırmaları.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_ARTICLES.map((art) => (
            <article
              key={art.slug}
              className="bg-white border border-slate-200 p-6 sm:p-7 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-black bg-slate-100 text-slate-800 px-3 py-1 rounded-full border border-slate-200">
                    {art.category}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {art.readTime} • {art.date}
                  </span>
                </div>
                <Link href={`/blog/${art.slug}`}>
                  <h2 className="text-xl font-black text-slate-900 mb-2.5 leading-snug hover:text-amber-600 transition-colors">
                    {art.title}
                  </h2>
                </Link>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {art.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <Link
                  href={`/blog/${art.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-amber-700 hover:text-amber-800"
                >
                  <span>Teknik Rehberi ve Tabloyu İncele →</span>
                </Link>
                <a
                  href={`https://wa.me/905070871789?text=Merhaba%20${encodeURIComponent(
                    art.title
                  )}%20hakk%C4%B1nda%20teklif%20almak%20istiyorum`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Hızlı Teklif
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
