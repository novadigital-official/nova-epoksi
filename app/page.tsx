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
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-amber-500 selection:text-slate-950 relative overflow-x-hidden w-full max-w-full">
      
      {/* 1. KURUMSAL ÜST BİLGİLENDİRME BARI */}
      <div className="bg-[#070B14] text-slate-300 py-2 px-4 text-xs border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="text-amber-400 font-bold tracking-wide">ANTALYA GENELİ</span>
            <span className="text-slate-300">Fabrika, Otopark, Mağaza, Garaj &amp; Otel Zemin Uygulamaları</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-slate-400 font-mono text-[11px]">
            <span>Ücretsiz Yerinde Nem Ölçümü</span>
            <span>•</span>
            <span>Yazılı Sabit Fiyat Sözleşmesi</span>
            <span>•</span>
            <a href="tel:05070871789" className="text-white font-semibold hover:text-amber-400 transition-colors">0507 087 17 89</a>
          </div>
        </div>
      </div>

      {/* 2. STICKY ARCHITECTURAL NAVBAR (NO OVERLAP) */}
      <Navbar />

      {/* 3. HERO SECTION — HEM SANAYİ HEM GENEL KİTLE İÇİN NET GİRİŞ */}
      <section id="kesif" className="relative pt-12 sm:pt-16 pb-14 sm:pb-20 bg-[radial-gradient(ellipse_75%_55%_at_85%_10%,rgba(245,158,11,0.10)_0%,transparent_65%),linear-gradient(180deg,#FAF9F6_0%,#F1F5F9_100%)] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            <div className="lg:col-span-7 space-y-6">

              {/* EDITORIAL EYEBROW */}
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-7 bg-amber-600" aria-hidden="true" />
                <span className="text-[11px] font-bold tracking-[0.16em] text-amber-700 uppercase">
                  Antalya Epoksi, Beton Silim &amp; Poliüretan
                </span>
              </div>

              {/* CLEAR, HIGH-TRUST H1 */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-heading font-extrabold text-slate-900 leading-[1.1] tracking-tight [text-wrap:balance]">
                Fabrika, Otopark ve İş Yerleri İçin <span className="text-amber-600">Uzun Ömürlü</span> Epoksi Zemin Kaplama
              </h1>

              {/* PLAIN-LANGUAGE SUBTITLE FOR BOTH HOMEOWNERS & B2B */}
              <p className="text-slate-600 text-sm sm:text-base md:text-[17px] font-normal leading-relaxed max-w-2xl">
                İster Antalya OSB'de fabrika ve depo, ister site otoparkı, dükkan veya villa garajı — uygulama öncesi beton nemini ölçüyor, elmas silimle zemini hazırlıyor ve soyulmayan, tozumayan, kolay temizlenen zeminler teslim ediyoruz. <strong className="text-slate-900 font-semibold">200 TL/m²'den başlayan yazılı sabit fiyatlar.</strong>
              </p>

              {/* 4 BENEFIT CARDS */}
              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-slate-800 max-w-2xl">
                <div className="flex items-center gap-2.5 bg-white/90 border border-slate-200/90 p-3.5 rounded-2xl shadow-xs">
                  <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="truncate">Ücretsiz Keşif &amp; Nem Ölçümü</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/90 border border-slate-200/90 p-3.5 rounded-2xl shadow-xs">
                  <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="truncate">Kabarmayan, Tozumayan Zemin</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/90 border border-slate-200/90 p-3.5 rounded-2xl shadow-xs">
                  <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="truncate">Araç, Forklift &amp; Kimyasal Direnci</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/90 border border-slate-200/90 p-3.5 rounded-2xl shadow-xs">
                  <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="truncate">Yazılı Sabit Fiyat &amp; Garanti</span>
                </div>
              </div>

              {/* HERO CTA BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href="https://wa.me/905070871789?text=Merhaba,%20Antalya%20epoksi%20zemin%20fiyat%20teklifi%20ve%20ücretsiz%20keşif%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-heading font-bold px-7 py-3.5 min-h-[50px] rounded-2xl text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  <span>WhatsApp'tan Ücretsiz Keşif İste</span>
                </a>
                <a
                  href="tel:05070871789"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-heading font-semibold px-6 py-3.5 min-h-[50px] rounded-2xl text-xs sm:text-sm font-mono tracking-wide flex items-center justify-center gap-2 transition-all shadow-sm hover:-translate-y-0.5"
                >
                  <span>0507 087 17 89</span>
                </a>
              </div>

            </div>

            {/* RIGHT: MODERN 3-STEP LEAD WIZARD */}
            <div className="lg:col-span-5">
              <LeadWizard defaultSource="GOOGLE_ADS" />
            </div>

          </div>
        </div>
      </section>

      {/* 4. 3-KOLONLU NET STANDARTLAR (TEKNİK + ANLAŞILIR DİL) */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          <div className="metric-dash-card">
            <div className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
              2–4 Gün
            </div>
            <div className="text-xs font-heading font-bold text-slate-900 uppercase tracking-wider">
              Hızlı Uygulama &amp; Teslim
            </div>
            <div className="text-xs text-slate-500 font-normal mt-1.5 leading-relaxed">
              İşletmenizi durdurmadan planlı uygulama (EN 1504-2 standartlı solventsiz reçine).
            </div>
          </div>

          <div className="metric-dash-card">
            <div className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
              &lt; %4 <span className="text-base font-medium text-slate-400">Nem Testi</span>
            </div>
            <div className="text-xs font-heading font-bold text-slate-900 uppercase tracking-wider">
              Kabarmaya Karşı Lazer Ölçüm
            </div>
            <div className="text-xs text-slate-500 font-normal mt-1.5 leading-relaxed">
              Betonun nemini ölçmeden boya sürmüyoruz; nemli zeminde özel bariyer astar uygularız.
            </div>
          </div>

          <div className="metric-dash-card">
            <div className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
              R10 – R12
            </div>
            <div className="text-xs font-heading font-bold text-slate-900 uppercase tracking-wider">
              Kaymaz &amp; Hijyenik Yüzey
            </div>
            <div className="text-xs text-slate-500 font-normal mt-1.5 leading-relaxed">
              Otopark rampası, garaj ve ıslak alanlarda kaydırmaz güvenlik (DIN 51130 uyumlu).
            </div>
          </div>
        </div>
      </section>

      {/* 5. TAMAMLANAN SAHA PROJELERİ & REFERANSLAR */}
      <section id="isler" className="py-12 sm:py-16 bg-white border-y border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BitirdigimizIsler />
        </div>
      </section>

      {/* 6. ÖNCE / SONRA CANLI DÖNÜŞÜM SÜRGÜSÜ */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BeforeAfterSlider />
      </section>

      {/* 7. 2026 ANTALYA ENDÜSTRİYEL SPEC VE FİYAT MATRİSİ */}
      <section id="fiyatlar" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/90">
        <FiyatStratejisi2026 />
      </section>

      {/* 8. BİZ VS STANDART USTALAR (GÜVEN VE KARŞILAŞTIRMA MATRİSİ) */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/90">
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-heading font-semibold bg-slate-100 text-slate-700 uppercase tracking-wider">
            <span>Mühendislik Standartları</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
            Neden Nova Epoksi? (Kalite & Güvence)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto font-normal">
            Geleneksel taşeronların aksine yazılı sözleşme garantisi, lazerli nem ölçümü ve standart şartname sunuyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="bg-[#0B1120] text-white border border-slate-800 p-7 sm:p-8 rounded-3xl shadow-xl space-y-5">
            <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider pb-3 border-b border-white/10">
              <svg className="w-5 h-5 stroke-current text-amber-400 fill-none stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              <span>Nova Epoksi Standardı</span>
            </div>
            <ul className="space-y-3.5 text-xs sm:text-sm font-medium text-slate-200">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-amber-400 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Lazerli nem ölçümü ve elmas silim ile doğru zemin hazırlığı (kabarmayan güçlü yapışma)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-amber-400 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Keşif sonrası yazılı sabit fiyat sözleşmesi — iş ortasında ek masraf çıkmaz</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-amber-400 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Teknik belgeli, solventsiz saf epoksi ve poliüretan reçineler</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-amber-400 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Uygulama sonrası yazılı işçilik ve malzeme garantisi</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 p-7 sm:p-8 rounded-3xl text-slate-600 space-y-5">
            <div className="flex items-center gap-2.5 text-slate-500 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider pb-3 border-b border-slate-200">
              <svg className="w-5 h-5 stroke-current text-slate-400 fill-none stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <span>Ölçümsüz &amp; Kayıt Dışı Uygulamalar</span>
            </div>
            <ul className="space-y-3.5 text-xs sm:text-sm font-normal text-slate-600">
              <li className="flex items-start gap-2.5">
                <span className="text-slate-400 font-bold">—</span>
                <span>Nem ölçümü yapılmadan sürülen kaplama 1 yıl içinde kabarır ve soyulur</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-slate-400 font-bold">—</span>
                <span>İş ortasında "astar yetmedi, zemin emdi" diyerek büyüyen beklenmedik faturalar</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-slate-400 font-bold">—</span>
                <span>Tinerle inceltilmiş ucuz boya yüzünden araç lastiğiyle anında çizilen yüzey</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-slate-400 font-bold">—</span>
                <span>Yazılı garanti olmadığı için sorun çıktığında muhatap bulamama</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 9. TEKNİK UYGULAMA SÜRECİ */}
      <section id="hizmetler" className="py-12 sm:py-16 bg-white border-t border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EpoksiTeknikSurec />
        </div>
      </section>

      {/* 10. İNTERAKTİF HESAPLAMA MOTORU */}
      <section id="hesaplayici" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/90">
        <TeklifHesaplayici />
      </section>

      {/* 11. SEKTÖREL TEKNİK UYGULAMA ŞARTNAMELERİ */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-heading font-semibold bg-slate-100 text-slate-700 uppercase tracking-wider">
              <span>Tesis Bazlı Teknik Şartnameler</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
              Antalya Sahasında En Sık Uygulanan 3 Mühendislik Reçetesi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
            <div className="bg-slate-50 border border-slate-200/90 hover:border-amber-400/70 transition-colors p-6 rounded-3xl space-y-3">
              <div className="text-amber-700 font-mono font-bold text-[11px] uppercase tracking-wider">3.0 – 4.0 mm Multilayer</div>
              <h3 className="font-heading font-extrabold text-sm text-slate-900">
                Fabrika &amp; Döşemealtı OSB Holleri
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                Elmas silim hazırlığı + nem bariyerli astar + kuvars dolgulu ara kat. Ağır forklift ve palet trafiğine uzun yıllar dayanır.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/90 hover:border-amber-400/70 transition-colors p-6 rounded-3xl space-y-3">
              <div className="text-amber-700 font-mono font-bold text-[11px] uppercase tracking-wider">Kaymaz R10 – R12</div>
              <h3 className="font-heading font-extrabold text-sm text-slate-900">
                Site, AVM &amp; Villa Otoparkları
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                Tozumayan portakal kabuğu epoksi, kaymaz rampa uygulaması, UV korumalı son kat ve net park/yön çizgileri.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/90 hover:border-amber-400/70 transition-colors p-6 rounded-3xl space-y-3">
              <div className="text-amber-700 font-mono font-bold text-[11px] uppercase tracking-wider">HACCP Hijyenik Poliüretan</div>
              <h3 className="font-heading font-extrabold text-sm text-slate-900">
                Otel Mutfakları &amp; Soğuk Hava
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                Sıcak su yıkamasına ve soğuk oda şoklarına dayanıklı, derzsiz, bakteri barındırmayan poliüretan zemin sistemleri.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200/90 hover:border-amber-400/70 transition-colors p-6 rounded-3xl space-y-3">
              <div className="text-amber-700 font-mono font-bold text-[11px] uppercase tracking-wider">Self-Leveling Parlak / Mat</div>
              <h3 className="font-heading font-extrabold text-sm text-slate-900">
                Mağaza, Ofis, Klinik &amp; Garaj
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                Derzsiz, modern görünümlü, leke tutmayan ve silmesi çok kolay dekoratif epoksi zemin — hem iş yerleri hem ev garajları için.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. SIKÇA SORULAN SORULAR (FAQ) */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/90">
        <FAQSection />
      </section>

      {/* 13. SERTİFİKA VE GÜVEN ROZETLERİ */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/90">
        <TrustBadges />
      </section>


      {/* 15. FOOTER */}
      <footer className="bg-[#0B1120] text-slate-400 py-10 sm:py-12 text-xs border-t border-slate-800 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <div className="font-heading font-extrabold text-base sm:text-lg text-white mb-1">
                ANTALYA NOVA EPOKSİ ZEMİN SİSTEMLERİ
              </div>
              <p className="text-slate-400 text-xs font-normal">
                Antalya OSB, Fabrika, Depo ve Otopark Zemin Mühendisliği — Tel: 0507 087 17 89
              </p>
            </div>
            <div className="flex gap-3">
              <a
                href="https://wa.me/905070871789"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-heading font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-sm"
              >
                Mühendis Danışma Hattı
              </a>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2.5 font-semibold text-slate-300 text-xs">
            <a href="/antalya-epoksi-zemin-kaplama" className="hover:text-amber-400 transition-colors">Antalya Epoksi Zemin</a>
            <a href="/fabrika-epoksi-kaplama" className="hover:text-amber-400 transition-colors">Fabrika Epoksi Kaplama</a>
            <a href="/dosemealti-epoksi" className="hover:text-amber-400 transition-colors">Döşemealtı OSB Epoksi</a>
            <a href="/kepez-epoksi-zemin" className="hover:text-amber-400 transition-colors">Kepez Sanayi Epoksi</a>
            <a href="/konyaalti-epoksi-zemin" className="hover:text-amber-400 transition-colors">Konyaaltı Otopark & Villa Epoksi</a>
            <a href="/muratpasa-epoksi-zemin" className="hover:text-amber-400 transition-colors">Muratpaşa & Lara Hijyenik Epoksi</a>
            <a href="/antalya-fabrika-epoksi-teklif" className="hover:text-amber-400 transition-colors">Fabrika Zemin Şartnamesi</a>
            <a href="/antalya-beton-silim" className="hover:text-amber-400 transition-colors">Antalya Beton Silim</a>
            <a href="/antalya-poliuretan-zemin" className="hover:text-amber-400 transition-colors">Poliüretan Zemin</a>
            <a href="/antalya-otopark-zemini" className="hover:text-amber-400 transition-colors">Otopark Zemin Kaplama</a>
            <a href="/otel-epoksi-zemin" className="hover:text-amber-400 transition-colors">Otel & Mutfak Epoksi</a>
            <a href="/garaj-epoksi-kaplama" className="hover:text-amber-400 transition-colors">Villa Garaj Epoksi</a>
            <a href="/self-leveling-epoksi" className="hover:text-amber-400 transition-colors">Self Leveling Epoksi</a>
            <a href="/blog" className="hover:text-amber-400 transition-colors">Teknik Rehber & m² Fiyatları</a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono gap-3 pt-4 border-t border-slate-900">
            <span>© 2026 Nova Epoksi — Endüstriyel Zemin Keşif &amp; Şartname Koordinasyon Platformu</span>
            <LegalFooterLinks />
          </div>
        </div>
      </footer>
    </main>
  );
}
