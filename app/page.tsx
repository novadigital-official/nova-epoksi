import Navbar from '../components/Navbar';
import LeadWizard from '../components/LeadWizard';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import TrustBadges from '../components/TrustBadges';
import TeklifHesaplayici from '../components/TeklifHesaplayici';
import EpoksiTeknikSurec from '../components/EpoksiTeknikSurec';
import BitirdigimizIsler from '../components/BitirdigimizIsler';
import FiyatStratejisi2026 from '../components/FiyatStratejisi2026';
import FAQSection from '../components/FAQSection';
import LegalFooterLinks from '../components/LegalFooterLinks';

export default function AntalyaEpoksiMasterSalesPage() {
  return (
    <main className="min-h-screen bg-[#F5F4F0] text-[#121316] font-sans selection:bg-[#F59E0B] selection:text-[#121316] relative overflow-x-hidden w-full max-w-full">

      {/* 1. OBSIDIAN ARCHITECTURAL TOP BAR */}
      <div className="bg-[#121316] text-[#C8C6BE] py-2.5 px-4 text-[11px] border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            <span className="font-mono text-[#F59E0B] font-bold tracking-[0.14em] uppercase">ANTALYA GENELİ</span>
            <span className="text-[#E5E3DC]">Fabrika, Otopark, Mağaza, Klinik, Garaj &amp; Otel Zemin Uygulamaları</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[#9B9990] font-mono text-[11px]">
            <span>Lazerli Nem Ölçümü</span>
            <span className="text-white/20">/</span>
            <span>Yazılı Sabit Fiyat</span>
            <span className="text-white/20">/</span>
            <a href="tel:05070871789" className="text-white font-semibold hover:text-[#F59E0B] transition-colors">
              0507 087 17 89
            </a>
          </div>
        </div>
      </div>

      {/* 2. STICKY ARCHITECTURAL CONCRETE NAVBAR */}
      <Navbar />

      {/* 3. HERO SECTION — 2026 ARCHITECTURAL CONCRETE & OBSIDIAN EDITORIAL SPLIT */}
      <section
        id="kesif"
        className="relative pt-10 sm:pt-14 pb-14 sm:pb-20 bg-[#F5F4F0] bg-arch-grid-light border-b border-[#DDDAD0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            {/* LEFT: BOLD EDITORIAL HEADLINE + REAL FIELDWORK STRIP */}
            <div className="lg:col-span-7 space-y-7 pt-1">
              <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white border border-[#DDDAD0] shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#D97706]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#121316] uppercase">
                  Antalya OSB · Otopark · Mağaza &amp; Garaj Zemini
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.55rem] font-heading font-extrabold text-[#121316] leading-[1.06] tracking-[-0.035em] [text-wrap:balance]">
                Fabrika, Otopark ve İş Yerleri İçin{' '}
                <span className="text-[#D97706]">Uzun Ömürlü</span> Epoksi Zemin Kaplama
              </h1>

              <p className="text-[#454852] text-sm sm:text-base md:text-[17px] font-normal leading-relaxed max-w-2xl">
                İster Döşemealtı OSB’de fabrika ve depo, ister site otoparkı, dükkan, klinik veya villa garajı —
                uygulama öncesi beton nemini lazerle ölçüyor, elmas silimle zemini hazırlıyor ve soyulmayan,
                tozumayan, silmesi kolay zeminler teslim ediyoruz.{' '}
                <strong className="text-[#121316] font-semibold">200 TL/m²’den başlayan yazılı sabit fiyatlar.</strong>
              </p>

              {/* HIGH-CONTRAST DUAL CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/905070871789?text=Merhaba,%20Antalya%20epoksi%20zemin%20fiyat%20teklifi%20ve%20ücretsiz%20keşif%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#121316] hover:bg-[#23262D] text-white font-heading font-bold px-7 py-4 rounded-2xl text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2.5 shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5"
                >
                  <span>WhatsApp’tan Ücretsiz Keşif İste</span>
                  <span className="text-[#F59E0B]">↗</span>
                </a>
                <a
                  href="tel:05070871789"
                  className="bg-white hover:bg-[#ECEAE3] text-[#121316] border border-[#CFCBC0] font-mono font-bold px-6 py-4 rounded-2xl text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
                >
                  <span className="w-2 h-2 rounded-full bg-[#D97706]" aria-hidden="true" />
                  <span>0507 087 17 89</span>
                </a>
              </div>

              {/* REAL ANTALYA FIELDWORK BENTO PREVIEW */}
              <div className="grid grid-cols-12 gap-3 pt-2">
                <div className="col-span-7 relative rounded-2xl overflow-hidden border border-[#DDDAD0] bg-[#121316] aspect-[16/10] group">
                  <img
                    src="/images/real-factory.jpg"
                    alt="Antalya OSB Fabrika Epoksi Zemin Uygulaması"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/85 via-[#121316]/15 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] text-[#F59E0B] uppercase tracking-wider block">
                        AOSB · 2.500 m²
                      </span>
                      <span className="text-white font-heading font-bold text-xs sm:text-sm">
                        Self-Leveling Fabrika Zemini
                      </span>
                    </div>
                    <span className="hidden sm:inline-block font-mono text-[10px] bg-white/15 backdrop-blur-md text-white px-2 py-1 rounded-lg border border-white/15">
                      3.0 mm
                    </span>
                  </div>
                </div>

                <div className="col-span-5 grid grid-rows-2 gap-3">
                  <div className="relative rounded-2xl overflow-hidden border border-[#DDDAD0] bg-[#121316] group">
                    <img
                      src="/images/real-after.jpg"
                      alt="Parlak Ayna Epoksi Yüzey"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2.5 font-mono text-[10px] text-white font-semibold">
                      Tozumaz Ayna Yüzey
                    </span>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden border border-[#DDDAD0] bg-[#121316] group">
                    <img
                      src="/images/real-garage.jpg"
                      alt="Site Otopark ve Garaj Epoksi Kaplama"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2.5 font-mono text-[10px] text-white font-semibold">
                      Otopark &amp; Garaj R11
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: MODERN ARCHITECTURAL LEAD WIZARD */}
            <div className="lg:col-span-5">
              <LeadWizard defaultSource="GOOGLE_ADS" />
            </div>

          </div>
        </div>
      </section>

      {/* 4. OBSIDIAN ENGINEERING STANDARDS BAND */}
      <section className="bg-[#121316] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="py-4 sm:py-0 sm:pr-6">
              <div className="font-mono text-[10px] text-[#F59E0B] uppercase tracking-[0.16em] mb-1.5">
                01 / TESLİM SÜRESİ
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white">2–4 Gün</div>
              <p className="text-xs text-[#A1A3AC] mt-1.5 leading-relaxed">
                Üretimi ve iş akışını durdurmadan planlı teslimat (EN 1504-2 solventsiz reçine).
              </p>
            </div>

            <div className="py-4 sm:py-0 sm:px-6">
              <div className="font-mono text-[10px] text-[#F59E0B] uppercase tracking-[0.16em] mb-1.5">
                02 / NEM BARİYERİ
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white">&lt; %4 Nem</div>
              <p className="text-xs text-[#A1A3AC] mt-1.5 leading-relaxed">
                Kabarmaya Karşı Lazer Ölçüm — nemli betonda özel bariyer astar uygularız.
              </p>
            </div>

            <div className="py-4 sm:py-0 sm:px-6">
              <div className="font-mono text-[10px] text-[#F59E0B] uppercase tracking-[0.16em] mb-1.5">
                03 / YÜZEY GÜVENLİĞİ
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white">R10 – R12</div>
              <p className="text-xs text-[#A1A3AC] mt-1.5 leading-relaxed">
                Otopark rampası, garaj ve ıslak alanlarda DIN 51130 kaymazlık standardı.
              </p>
            </div>

            <div className="py-4 sm:py-0 sm:pl-6">
              <div className="font-mono text-[10px] text-[#F59E0B] uppercase tracking-[0.16em] mb-1.5">
                04 / SÖZLEŞME GARANTİSİ
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white">5 Yıl</div>
              <p className="text-xs text-[#A1A3AC] mt-1.5 leading-relaxed">
                Keşif sonrası yazılı sabit fiyat ve soyulmaya karşı resmi işçilik garantisi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TAMAMLANAN SAHA PROJELERİ */}
      <section id="isler" className="py-16 sm:py-20 bg-[#F5F4F0] border-b border-[#DDDAD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BitirdigimizIsler />
        </div>
      </section>

      {/* 6. ÖNCE / SONRA CANLI DÖNÜŞÜM SÜRGÜSÜ */}
      <section className="py-16 sm:py-20 bg-[#ECEAE3] border-b border-[#DDDAD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BeforeAfterSlider />
        </div>
      </section>

      {/* 7. 2026 BİRİM FİYAT & SİSTEM MATRİSİ */}
      <section id="sistemler" className="py-16 sm:py-20 bg-[#F5F4F0] border-b border-[#DDDAD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FiyatStratejisi2026 />
        </div>
      </section>

      {/* 8. BİZ VS KAYIT DIŞI UYGULAMA (HIGH-CONTRAST COMPARISON) */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#DDDAD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#D97706]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-bold text-[#D97706] uppercase tracking-[0.16em]">
                  Mühendislik Farkı
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-[#121316] tracking-tight">
                Neden Nova Epoksi?
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#575A65] max-w-md">
              Ucuz boya sürülüp 6 ayda kabaran zeminlerle, elmas silimli ve nem ölçümlü mühendislik uygulaması arasındaki net fark.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#121316] text-white border border-[#121316] p-7 sm:p-9 rounded-3xl space-y-5 bg-arch-grid-dark">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-heading font-extrabold text-sm sm:text-base text-white">
                  Nova Epoksi Standardı
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider bg-[#F59E0B] text-[#121316] px-2.5 py-1 rounded-lg">
                  Yazılı Garanti
                </span>
              </div>
              <ul className="space-y-4 text-xs sm:text-sm text-[#E5E3DC]">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-md bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span>Lazerli nem ölçümü ve elmas silimle beton gözenekleri açılır — zemin yıllarca kabarmaz.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-md bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span>Keşif sonrası yazılı sabit fiyat sözleşmesi yapılır — iş ortasında ekstra maliyet çıkmaz.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-md bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span>Teknik belgeli, solventsiz saf epoksi ve poliüretan reçineler kullanılır.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-md bg-[#F59E0B]/15 border border-[#F59E0B]/40 text-[#F59E0B] flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">✓</span>
                  <span>Fabrika, otopark, mağaza veya garaj fark etmeksizin resmi fatura ve yazılı garanti verilir.</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#F5F4F0] border border-[#DDDAD0] p-7 sm:p-9 rounded-3xl text-[#454852] space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#DDDAD0]">
                <span className="font-heading font-bold text-sm sm:text-base text-[#575A65]">
                  Ölçümsüz &amp; Kayıt Dışı Uygulamalar
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider bg-[#E5E3DC] text-[#575A65] px-2.5 py-1 rounded-lg">
                  Riskli
                </span>
              </div>
              <ul className="space-y-4 text-xs sm:text-sm text-[#575A65]">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-md bg-[#E5E3DC] text-[#71747D] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs">—</span>
                  <span>Nem ölçümü ve silim yapılmadan sürülen boya 6–12 ay içinde kabarır ve tabaka halinde kalkar.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-md bg-[#E5E3DC] text-[#71747D] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs">—</span>
                  <span>İş ortasında “astar yetmedi, zemin fazla emdi” gerekçesiyle fiyat katlanır.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-md bg-[#E5E3DC] text-[#71747D] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs">—</span>
                  <span>Tinerle inceltilmiş ince kaplama ilk araç veya forklift dönüşünde iz bırakır, çizilir.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-md bg-[#E5E3DC] text-[#71747D] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs">—</span>
                  <span>Yazılı sözleşme olmadığı için sorun çıktığında ulaşılacak muhatap bulunmaz.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. TEKNİK UYGULAMA SÜRECİ */}
      <section id="surec" className="py-16 sm:py-20 bg-[#F5F4F0] border-b border-[#DDDAD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EpoksiTeknikSurec />
        </div>
      </section>

      {/* 10. İNTERAKTİF HESAPLAMA MOTORU */}
      <section id="hesaplayici" className="py-16 sm:py-20 bg-[#ECEAE3] border-b border-[#DDDAD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TeklifHesaplayici />
        </div>
      </section>

      {/* 11. 4 SEKTÖREL REÇETE BENTO */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#DDDAD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#D97706]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-bold text-[#D97706] uppercase tracking-[0.16em]">
                Alana Özel Reçeteler
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-[#121316] tracking-tight">
              Antalya’da En Sık Uygulanan 4 Zemin Sistemi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                tag: '3.0 – 4.0 MM MULTILAYER',
                title: 'Fabrika & Döşemealtı OSB Holleri',
                desc: 'Elmas silim hazırlığı, nem bariyerli astar ve kuvars dolgulu ara kat. Ağır forklift ve palet trafiğine uzun yıllar dayanır.',
              },
              {
                tag: 'KAYMAZ R10 – R12',
                title: 'Site, AVM & Villa Otoparkları',
                desc: 'Tozumayan portakal kabuğu epoksi, kaymaz rampa uygulaması, UV korumalı son kat ve net park çizgileri.',
              },
              {
                tag: 'HACCP POLİÜRETAN',
                title: 'Otel Mutfakları & Soğuk Hava',
                desc: 'Sıcak su yıkamasına ve soğuk oda şoklarına dayanıklı, derzsiz, bakteri barındırmayan hijyenik zemin sistemleri.',
              },
              {
                tag: 'SELF-LEVELING PARLAK / MAT',
                title: 'Mağaza, Ofis, Klinik & Garaj',
                desc: 'Derzsiz, modern görünümlü, leke tutmayan ve silmesi çok kolay dekoratif epoksi — hem iş yerleri hem ev garajları için.',
              },
            ].map((card, i) => (
              <div
                key={card.title}
                className="bg-[#F5F4F0] border border-[#DDDAD0] hover:border-[#121316] transition-all p-6 rounded-2xl flex flex-col justify-between gap-5 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-[10px] text-[#D97706] tracking-wider uppercase">
                      {card.tag}
                    </span>
                    <span className="font-mono text-[11px] text-[#9A988F]">0{i + 1}</span>
                  </div>
                  <h3 className="font-heading font-extrabold text-base text-[#121316] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#575A65] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <a
                  href="#hesaplayici"
                  className="font-mono text-[11px] font-bold text-[#121316] group-hover:text-[#D97706] transition-colors inline-flex items-center gap-1"
                >
                  <span>Maliyet Hesapla</span>
                  <span>→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. SIKÇA SORULAN SORULAR */}
      <section id="faq" className="py-16 sm:py-20 bg-[#F5F4F0] border-b border-[#DDDAD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQSection />
        </div>
      </section>

      {/* 13. SERTİFİKA VE GÜVEN ROZETLERİ */}
      <section className="py-12 bg-white border-b border-[#DDDAD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TrustBadges />
        </div>
      </section>

      {/* 14. MATTE OBSIDIAN FOOTER */}
      <footer className="bg-[#121316] text-[#9B9990] py-12 sm:py-14 text-xs border-t border-white/10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-7">
            <div>
              <div className="font-heading font-extrabold text-lg text-white mb-1 tracking-tight">
                NOVA <span className="text-[#F59E0B]">EPOKSİ</span> ANTALYA
              </div>
              <p className="text-[#A1A3AC] text-xs">
                Antalya OSB, Fabrika, Otopark, Mağaza ve Garaj Zemin Sistemleri — Tel: 0507 087 17 89
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:05070871789"
                className="bg-white/5 hover:bg-white/10 text-white border border-white/15 font-mono font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors"
              >
                0507 087 17 89
              </a>
              <a
                href="https://wa.me/905070871789"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F59E0B] hover:bg-[#D97706] text-[#121316] font-heading font-bold px-5 py-2.5 rounded-xl text-xs transition-colors"
              >
                WhatsApp Keşif Hattı ↗
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2.5 font-medium text-[#C8C6BE] text-xs">
            <a href="/antalya-epoksi-zemin-kaplama" className="hover:text-[#F59E0B] transition-colors">Antalya Epoksi Zemin</a>
            <a href="/fabrika-epoksi-kaplama" className="hover:text-[#F59E0B] transition-colors">Fabrika Epoksi Kaplama</a>
            <a href="/dosemealti-epoksi" className="hover:text-[#F59E0B] transition-colors">Döşemealtı OSB Epoksi</a>
            <a href="/kepez-epoksi-zemin" className="hover:text-[#F59E0B] transition-colors">Kepez Sanayi Epoksi</a>
            <a href="/konyaalti-epoksi-zemin" className="hover:text-[#F59E0B] transition-colors">Konyaaltı Otopark &amp; Villa Epoksi</a>
            <a href="/muratpasa-epoksi-zemin" className="hover:text-[#F59E0B] transition-colors">Muratpaşa &amp; Lara Hijyenik Epoksi</a>
            <a href="/antalya-fabrika-epoksi-teklif" className="hover:text-[#F59E0B] transition-colors">Fabrika Zemin Şartnamesi</a>
            <a href="/antalya-beton-silim" className="hover:text-[#F59E0B] transition-colors">Antalya Beton Silim</a>
            <a href="/antalya-poliuretan-zemin" className="hover:text-[#F59E0B] transition-colors">Poliüretan Zemin</a>
            <a href="/antalya-otopark-zemini" className="hover:text-[#F59E0B] transition-colors">Otopark Zemin Kaplama</a>
            <a href="/otel-epoksi-zemin" className="hover:text-[#F59E0B] transition-colors">Otel &amp; Mutfak Epoksi</a>
            <a href="/garaj-epoksi-kaplama" className="hover:text-[#F59E0B] transition-colors">Villa Garaj Epoksi</a>
            <a href="/self-leveling-epoksi" className="hover:text-[#F59E0B] transition-colors">Self Leveling Epoksi</a>
            <a href="/blog" className="hover:text-[#F59E0B] transition-colors">Teknik Rehber &amp; m² Fiyatları</a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#7D7F87] font-mono gap-3 pt-4 border-t border-white/10">
            <span>© 2026 Nova Epoksi — Antalya Zemin Mühendisliği &amp; Uygulama</span>
            <LegalFooterLinks />
          </div>
        </div>
      </footer>
    </main>
  );
}
