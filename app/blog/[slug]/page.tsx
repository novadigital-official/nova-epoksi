import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import TeklifHesaplayici from '../../../components/TeklifHesaplayici';

interface GuideData {
  slug: string;
  title: string;
  metaTitle: string;
  metaDesc: string;
  category: string;
  updatedAt: string;
  summary: string;
  tableTitle: string;
  tableHeaders: string[];
  tableRows: string[][];
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
}

const GUIDES: Record<string, GuideData> = {
  'antalya-epoksi-zemin-m2-fiyatlari-2026': {
    slug: 'antalya-epoksi-zemin-m2-fiyatlari-2026',
    title: 'Antalya Epoksi Zemin m² Fiyatları 2026: Kalınlık ve Reçete Bazlı Maliyet Tablosu',
    metaTitle: 'Antalya Epoksi Zemin m² Fiyatları 2026 (Fabrika, Otopark, Depo) | Nova Epoksi',
    metaDesc:
      '2026 yılı Antalya epoksi zemin kaplama m² fiyatları: Portakal kabuğu, multilayer, self-leveling, poliüretan beton ve lityum silikat silim birim maliyet tablosu.',
    category: 'Maliyet & Şartname',
    updatedAt: '2026-12-05',
    summary:
      'Antalya ve Akdeniz bölgesinde endüstriyel epoksi zemin m² fiyatları; mevcut betonun nem oranına (%4 altı kriteri), elmas silim hazırlık ihtiyacına, toplam metrekareye ve forklift aks yüküne göre seçilen katman kalınlığına (1.5 mm – 6 mm) göre belirlenir.',
    tableTitle: '2026 Antalya Endüstriyel Zemin Sistemleri m² Fiyat Karşılaştırması (500 m²+ Baz)',
    tableHeaders: ['Zemin Sistemi', 'Toplam Kalınlık', 'İdeal Kullanım Alanı', '2026 Tahmini Birim Fiyat'],
    tableRows: [
      ['Tozumaz Epoksi Emprenye / İnce Kaplama', '0.8 – 1.2 mm', 'Hafif Depo, Arşiv, Teknik Oda', '190 – 250 TL / m²'],
      ['Portakal Kabuğu Tekstürlü Otopark Epoksisi', '1.5 – 2.5 mm', 'Kapalı Otopark, Rampa, Atölye', '220 – 310 TL / m²'],
      ['Kuvars Dolgulu Multilayer Ağır Hizmet Epoksi', '2.5 – 4.0 mm', 'OSB Fabrikaları, Forklift Yolu', '290 – 420 TL / m²'],
      ['Self-Leveling Pürüzsüz Hijyenik Epoksi', '2.0 – 3.0 mm', 'Hastane, İlaç, Showroom, Otel', '340 – 490 TL / m²'],
      ['HACCP Poliüretan Beton (Termal Şok Dayanımlı)', '4.0 – 6.0 mm', 'Otel Mutfağı, Soğuk Hava, Gıda', '520 – 780 TL / m²'],
    ],
    sections: [
      {
        heading: 'Antalya İkliminde Neden "Ucuz Tek Kat Astar" 6 Ayda Kabarır?',
        body: 'Antalya sahil bandında (Konyaaltı, Lara, Kundu, Manavgat, Alanya) yüksek yeraltı su seviyesi ve bağıl nem nedeniyle zeminden negatif buhar basıncı yükselir. Lazerli nem ölçer ile test yapılmadan doğrudan standart astar sürülürse zemin ilk yaz sezonunda balon yaparak kalkar. %4 üzeri nem ölçülen zeminlerde mutlaka negatif su basıncı bariyerli epoksi astar uygulanmalıdır.',
      },
      {
        heading: 'Metraj Artışı Birim Maliyeti Nasıl Düşürür?',
        body: '1.000 m² ve üzeri fabrika veya site otoparkı projelerinde elmas silim makinelerinin mobilizasyon maliyeti ve varil bazlı endüstriyel reçine sarfiyatı optimize edildiği için birim m² fiyatlarında %8 ile %15 arasında doğrudan iskonto uygulanır.',
      },
    ],
    faqs: [
      {
        q: 'Fiyatlara zemin silimi ve çatlak tamiri dahil mi?',
        a: 'Evet. Anahtar teslim sözleşmelerimizde vakumlu elmas silim makinesi ile şerbet tabakasının alınması, dilatasyon/çatlak epoksi macun tamiri, astar ve son kat reçine işçilik dahil tek kalemde sunulur.',
      },
      {
        q: 'Keşif için ücret talep ediyor musunuz?',
        a: 'Hayır. Antalya merkez, Döşemealtı OSB ve çevre ilçelerdeki fabrika, otel ve site otoparkları için lazerli zemin/nem keşfimiz tamamen ücretsizdir.',
      },
    ],
  },
  'fabrika-zemini-en-dayanikli-kaplama': {
    slug: 'fabrika-zemini-en-dayanikli-kaplama',
    title: 'Fabrika Zemini İçin En Dayanıklı Kaplama Hangisi? (Multilayer vs Epoksi Mortar vs Poliüretan Beton)',
    metaTitle: 'Fabrika Zemini İçin En Dayanıklı Kaplama Hangisi? | Mühendislik Rehberi',
    metaDesc:
      'Ağır forklift trafiği, palet darbesi, kimyasal/yağ dökülmesi ve sıcak su yıkaması olan fabrikalar için Multilayer Epoksi, Epoksi Mortar ve Poliüretan Beton kıyaslaması.',
    category: 'Endüstriyel Mühendislik',
    updatedAt: '2026-12-05',
    summary:
      'Her fabrika aynı zemini kullanamaz: Kuru metal/makine montaj holü ile 85°C basınçlı suyla yıkanan bir gıda/süt fabrikasının zemin genleşme katsayısı tamamen farklıdır. Yanlış sistem seçimi iş güvenliği riski ve üretim duruşu yaratır.',
    tableTitle: 'Yük ve Kimyasal Dirence Göre Fabrika Zemin Seçim Matrisi',
    tableHeaders: ['Sistem Tipi', 'Basınç Mukavemeti', 'Forklift / Darbe', 'Sıcaklık & Kimyasal Direnç'],
    tableRows: [
      ['Self-Leveling Epoksi (2–3 mm)', '~65 N/mm²', 'Hafif-Orta (Lastik Teker)', 'Standart temizlik kimyasalları'],
      ['Kuvars Multilayer Epoksi (3–4 mm)', '~80 N/mm²', 'Ağır Forklift (3–5 Ton)', 'Motor yağı, hidrolik, seyreltik asit'],
      ['Epoksi Mortar Harç (5–8 mm)', '> 90 N/mm²', 'Çok Ağır Sanayi & Çelik Palet', 'Yüksek mekanik aşınma direnci'],
      ['Poliüretan Beton / Ucrete (4–6 mm)', '~55 N/mm² (Esnek)', 'Ağır Yük + Termal Şok', '-40°C şok depo ile +110°C buharlı yıkama'],
    ],
    sections: [
      {
        heading: 'Döşemealtı OSB & Üretim Hollerinde Altın Standart: Kuvars Dolgulu Multilayer',
        body: 'Kuru üretim yapan makine, plastik enjeksiyon, mobilya, mermer ve ambalaj fabrikalarında fiyat/performans ve ömür açısından en verimli sistem 3 mm silis/kuvars kum dolgulu Multilayer Epoksidir. Hem mekanik darbe sönümlemesi yüksektir hem de hafif tekstürlü yapısı sayesinde ıslak tekerlekte kaymayı önler.',
      },
      {
        heading: 'Gıda, Kesimhane, Soğuk Hava ve Otel Mutfaklarında Neden Poliüretan Beton?',
        body: 'Standart epoksi rijit (sert) bir reçinedir; üzerine sürekli kaynar su dökülür veya -25°C soğuk hava deposunda çalıştırılırsa betonla farklı genleştiği için çatlar. Bu alanlarda betonla aynı termal genleşme katsayısına sahip gıda hijyen standartlarına uygun üretici teknik föylü Poliüretan Beton (Ucrete tipi) sistemler 10+ yıl sorunsuz hizmet verir.',
      },
    ],
    faqs: [
      {
        q: 'Üretimi durdurmadan hafta sonu fabrika zemini yapılabilir mi?',
        a: 'Evet. Hızlı kürlenen (fast-cure) endüstriyel astar ve reçine sistemlerimizle Cuma akşamı teslim alınan 1.000–2.000 m² holler Pazartesi sabahı yaya ve hafif trafiğe açılacak şekilde etaplı uygulanabilir.',
      },
    ],
  },
  'otopark-epoksi-kaplama-maliyeti': {
    slug: 'otopark-epoksi-kaplama-maliyeti',
    title: 'Kapalı Otopark Epoksi Kaplama Maliyeti, R11 Rampa Kaymazlık ve Ömür Analizi',
    metaTitle: 'Kapalı Otopark Epoksi Kaplama Maliyeti & R11 Rampa Şartnamesi | Antalya',
    metaDesc:
      'Site, rezidans ve AVM kapalı otoparklarında tozuyan betona son veren portakal kabuğu epoksi kaplama m² maliyetleri, yönlendirme çizgileri ve kaymaz rampa çözümleri.',
    category: 'Otopark & Site Yönetimi',
    updatedAt: '2026-12-05',
    summary:
      'Kapalı otoparklarda çıplak helikopterli beton zamanla tozuyarak hem araçların üzerini kaplar hem de asansör hollerinden daire içlerine taşınır. Doğru kurgulanmış R10/R11 tekstürlü otopark epoksisi, lastik sesi (cayırtı) yapmaz ve su birikintisinde araçların kaymasını engeller.',
    tableTitle: 'Otopark Bölgelerine Göre Doğru Zemin Kurgusu',
    tableHeaders: ['Otopark Bölgesi', 'Önerilen Yüzey Dokusu', 'Kaymazlık Sınıfı', 'Kritik Mühendislik Detayı'],
    tableRows: [
      ['Park Cepleri (Statik Alan)', 'Hafif Portakal Kabuğu Epoksi', 'DIN 51130 R10', 'Sıcak lastik izi (hot-tire pickup) direnci'],
      ['Araç Sürüş Koridorları', 'Kuvars Kumlu Multilayer', 'DIN 51130 R10/R11', 'Dönüş manevralarında lastik ötmesini azaltır'],
      ['İniş-Çıkış Rampaları', 'İri Kuvars Serpmeli Ağır Rampa Sistemi', 'DIN 51130 R12', 'Yağmurlu günde fren mesafesini korur, UV dayanımlı'],
      ['Yaya Yolu & Kolon/Numara', 'Akrilik / Poliüretan Trafik Çizgisi', 'Yüksek Görünürlük', 'Fosforlu yön okları, engelli ve daire numaralandırma'],
    ],
    sections: [
      {
        heading: 'Site Yönetimlerine Özel Etaplı (Otoparkı Tam Kapatmadan) Uygulama',
        body: 'Yaşamın devam ettiği rezidans ve sitelerde tüm otoparkı aynı anda kapatmak sakinler için sorun yaratır. Otoparkınızı 2 veya 3 etaba bölerek araç akışını kesmeden uygulama yapıyor; yönlendirme okları, kolon koruma şeritleri ve park çizgileri dahil anahtar teslim teslim ediyoruz.',
      },
    ],
    faqs: [
      {
        q: 'Açık otopark veya güneşe maruz kalan rampada epoksi sararır mı?',
        a: 'Standart aromatik epoksi güneşin UV ışınları altında sararır ve tebeşirlenir. Bu nedenle gün ışığı alan rampa ve yarı açık otoparklarda son kat olarak %100 alifatik UV dayanımlı Poliüretan Son Kat uyguluyoruz.',
      },
    ],
  },
  'epoksi-mi-beton-parlatma-mi': {
    slug: 'epoksi-mi-beton-parlatma-mi',
    title: 'Epoksi mi Lityum Silikat Beton Parlatma mı? Tesis Müdürleri İçin Karşılaştırma Tablosu',
    metaTitle: 'Epoksi mi Beton Parlatma mı? Maliyet, Ömür ve Kullanım Karşılaştırması',
    metaDesc:
      'Fabrika ve depolarda epoksi zemin kaplama ile lityum silikat elmas beton silim/parlatma arasındaki teknik farklar, m² maliyetleri ve doğru karar rehberi.',
    category: 'Sistem Karşılaştırması',
    updatedAt: '2026-12-05',
    summary:
      'Yatırımcıların en sık sorduğu soru: "Mevcut betonu elmaslarla silip lityum silikat ile parlatalım mı, yoksa üzerine epoksi kaplama mı yaptıralım?" İki sistem birbirinin rakibi değil, farklı senaryoların çözümüdür.',
    tableTitle: 'Epoksi Kaplama vs. Lityum Silikat Beton Silim/Parlatma Karşılaştırması',
    tableHeaders: ['Kriter', 'Epoksi / Poliüretan Kaplama', 'Lityum Silikat Beton Parlatma'],
    tableRows: [
      ['İlk Yatırım Maliyeti (m²)', '220 – 480 TL / m²', '130 – 240 TL / m² (Daha Ekonomik)'],
      ['Soyulma / Kalkma Riski', 'Astar hatasında risk vardır; doğru reçeteyle 10 yıl', 'Soyulma riski %0 (Betonun kendisi sertleşir)'],
      ['Asit, Yağ & Kimyasal Bariyeri', 'Mükemmel (%100 geçirimsiz film tabakası)', 'Orta (Asit ve bekleyen yağ betona işleyebilir)'],
      ['Hijyen & Renk Kodlaması', 'RAL renkleriyle bölüm/hat ayrımı, eksiz hijyen', 'Doğal gri/agrega beton görünümü'],
      ['Mevcut Beton Kalite Şartı', 'Bozuk betonu tamir harcıyla tamamen örter', 'İyi dökülmüş C25/C30 helikopterli beton gerektirir'],
    ],
    sections: [
      {
        heading: 'Hangi Durumda Beton Silim, Hangi Durumda Epoksi Seçmelisiniz?',
        body: 'Kuru palet depolayan büyük ölçekli lojistik antrepolar, yapı marketler ve sağlam C30 betona sahip kuru üretim holleri için Lityum Silikat Beton Parlatma en düşük ömür boyu maliyeti sunar. Ancak gıda, ilaç, otomotiv servisi, kimyasal/yağ teması olan fabrikalar veya eski/yamalı betonu tek renkte kusursuz kapatmak isteyen tesisler için Epoksi/Poliüretan vazgeçilmezdir.',
      },
    ],
    faqs: [
      {
        q: 'Eski, bozulmuş epoksi zemini söküp beton parlatmaya çevirebilir misiniz?',
        a: 'Evet. Elmas kazıyıcı (PCD) kafa takılmış endüstriyel silim makinelerimizle eski boyalı veya kabarmış epoksiyi vakumlu-tozsuz şekilde kazıyor, alttaki betonu lityum silikat ile sertleştirip parlatabiliyoruz.',
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(GUIDES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = GUIDES[slug];
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDesc,
    alternates: {
      canonical: `https://www.antalyaepoksizemin.com.tr/blog/${data.slug}`,
    },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDesc,
      url: `https://www.antalyaepoksizemin.com.tr/blog/${data.slug}`,
      type: 'article',
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = GUIDES[slug];
  if (!data) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: data.title,
        description: data.metaDesc,
        dateModified: data.updatedAt,
        author: {
          '@type': 'Organization',
          name: 'Nova Epoksi Antalya Zemin Mühendisliği',
          url: 'https://www.antalyaepoksizemin.com.tr',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: data.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="sticky top-0 z-50 bg-slate-900 text-white py-4 px-4 sm:px-8 flex items-center justify-between border-b border-slate-800">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-amber-500 text-slate-950 font-black rounded-xl flex items-center justify-center text-sm">
            NZ
          </div>
          <span className="font-extrabold text-base sm:text-lg">
            Nova<span className="text-amber-400">Epoksi</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/blog"
            className="text-xs font-semibold text-slate-300 hover:text-white"
          >
            ← Tüm Rehberler
          </Link>
          <a
            href="tel:+905070871789"
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs px-3.5 py-2 rounded-xl"
          >
            0507 087 17 89
          </a>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <Link href="/" className="hover:text-slate-900">
              Ana Sayfa
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-slate-900">
              Teknik Rehber
            </Link>
            <span>/</span>
            <span className="text-amber-700 font-semibold">{data.category}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
            {data.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed bg-white border border-slate-200 p-5 rounded-2xl">
            {data.summary}
          </p>
        </div>

        {/* Structured Comparison Table */}
        <div className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {data.tableTitle}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  {data.tableHeaders.map((h) => (
                    <th key={h} className="p-3.5 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {data.tableRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`p-3.5 ${
                          cIdx === 0
                            ? 'font-bold text-slate-900'
                            : cIdx === row.length - 1
                            ? 'font-mono font-bold text-amber-700'
                            : 'text-slate-600'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Deep Technical Sections */}
        <div className="space-y-8">
          {data.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* FAQ */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900">Sık Sorulan Teknik Sorular</h2>
          <div className="space-y-4">
            {data.faqs.map((f) => (
              <div key={f.q} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                <h3 className="font-bold text-sm sm:text-base text-slate-900">{f.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* Embedded Engineering Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <TeklifHesaplayici />
      </section>
    </main>
  );
}
