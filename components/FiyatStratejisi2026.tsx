'use client';

// ═══════════════════════════════════════════════════════════
// NOVA EPOKSİ ANTALYA — 2026 ARCHITECTURAL FİYAT & ŞARTNAME MATRİSİ
// ═══════════════════════════════════════════════════════════

import React from 'react';

const SPEC_PRICE_MATRIX = [
  {
    code: 'EPX-01',
    title: 'Epoksi Boya Kaplama (Tozuma Önleyici)',
    category: 'Depo, Lojistik, Garaj, Hafif Trafik',
    thickness: '0.3 – 0.5 mm',
    startingPrice: '200 TL',
    unit: '/ m²',
  },
  {
    code: 'EPX-02',
    title: 'Self-Leveling Epoksi Zemin',
    category: 'Fabrika, Mağaza, Klinik, Gıda & İlaç',
    thickness: '2.0 – 3.0 mm',
    startingPrice: '350 TL',
    unit: '/ m²',
  },
  {
    code: 'EPX-03',
    title: 'Otopark Portakal Kabuğu / Kaymaz Kaplama',
    category: 'Site, AVM & Villa Otoparkları',
    thickness: '1.5 – 2.5 mm',
    startingPrice: '400 TL',
    unit: '/ m²',
  },
  {
    code: 'EPX-04',
    title: 'Ağır Hizmet Multilayer Epoksi',
    category: 'Ağır Sanayi, Forklift Yolları, Atölye',
    thickness: '3.0 – 5.0 mm',
    startingPrice: '500 TL',
    unit: '/ m²',
  },
  {
    code: 'EPX-05',
    title: 'Poliüretan / Antistatik ESD Epoksi',
    category: 'Otel Mutfağı, Soğuk Hava, Laboratuvar',
    thickness: '2.0 – 4.0 mm',
    startingPrice: '700 TL',
    unit: '/ m²',
  }
];

export default function FiyatStratejisi2026() {
  const handleScrollToForm = () => {
    const el = document.getElementById('hesaplayici') || document.getElementById('kesif');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="fiyatlar" className="w-full space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#D97706]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold text-[#D97706] uppercase tracking-[0.16em]">
              2026 Şeffaf Birim Fiyatlar
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-[#121316] tracking-tight">
            Epoksi Zemin Sistemleri &amp; m² Fiyat Tablosu
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#575A65] max-w-md">
          Anahtar teslim malzeme + işçilik başlangıç fiyatlarıdır. Ücretsiz keşif sonrası yazılı sabit fiyat sözleşmesi yapılır.
        </p>
      </div>

      {/* Crisp Architectural Table */}
      <div className="bg-white border border-[#DDDAD0] rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#121316] text-white text-[11px] font-mono uppercase tracking-[0.12em]">
                <th className="py-4 px-5">Sistem / Kaplama Türü</th>
                <th className="py-4 px-5 hidden md:table-cell">Kullanım Alanı</th>
                <th className="py-4 px-5 hidden lg:table-cell">Kalınlık</th>
                <th className="py-4 px-5 text-right sm:text-left">m² Başlangıç</th>
                <th className="py-4 px-5 text-right hidden sm:table-cell">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEAE3] text-xs">
              {SPEC_PRICE_MATRIX.map((item) => (
                <tr key={item.code} className="hover:bg-[#F5F4F0]/80 transition-colors">
                  <td className="py-4 px-5 align-middle">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] bg-[#ECEAE3] text-[#121316] px-2 py-1 rounded-md font-bold shrink-0">
                        {item.code}
                      </span>
                      <div>
                        <div className="font-heading font-extrabold text-[#121316] text-xs sm:text-sm">
                          {item.title}
                        </div>
                        <div className="text-[#666973] text-[11px] mt-0.5 md:hidden">
                          {item.category} · {item.thickness}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-[#454852] font-medium hidden md:table-cell align-middle">
                    {item.category}
                  </td>
                  <td className="py-4 px-5 text-[#575A65] font-mono text-[11px] hidden lg:table-cell align-middle">
                    {item.thickness}
                  </td>
                  <td className="py-4 px-5 align-middle text-right sm:text-left">
                    <span className="font-mono text-sm sm:text-base font-extrabold text-[#121316] block">
                      {item.startingPrice}
                    </span>
                    <span className="text-[10px] text-[#7D7F87] font-mono block">
                      {item.unit} + KDV
                    </span>
                  </td>
                  <td className="py-4 px-5 text-right align-middle hidden sm:table-cell">
                    <button
                      type="button"
                      onClick={handleScrollToForm}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#121316] hover:bg-[#D97706] hover:text-white text-white font-heading font-bold text-xs transition-all cursor-pointer whitespace-nowrap"
                    >
                      Hesapla →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Obsidian Callout */}
      <div className="bg-[#121316] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/10">
        <div className="space-y-1">
          <span className="font-mono text-[10px] text-[#F59E0B] uppercase tracking-[0.16em]">
            ÜCRETSİZ YERİNDE ANALİZ
          </span>
          <h3 className="text-base sm:text-lg font-heading font-extrabold text-white">
            500 m² Üzeri Projeler İçin Yerinde Lazer Nem Ölçümü &amp; Numune
          </h3>
          <p className="text-xs sm:text-sm text-[#A1A3AC]">
            Antalya OSB, sanayi tesisleri ve site otoparklarında keşif ve metraj çıkarımı ücretsizdir.
          </p>
        </div>
        <a
          href="https://wa.me/905070871789?text=Merhaba,%20Antalya%20epoksi%20zemin%20keşfi%20talep%20ediyorum."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#F59E0B] hover:bg-[#D97706] text-[#121316] font-heading font-extrabold px-6 py-3.5 rounded-xl text-xs sm:text-sm whitespace-nowrap transition-all shrink-0"
        >
          Keşif Randevusu Al ↗
        </a>
      </div>
    </div>
  );
}
