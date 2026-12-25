'use client';

// ═══════════════════════════════════════════════════════════
// NOVA EPOKSİ ANTALYA — 2026 ARCHITECTURAL UYGULAMA SÜRECİ
// ═══════════════════════════════════════════════════════════

import React from 'react';

const SUREC_ADIMLARI = [
  {
    step: '01',
    title: 'Yerinde Keşif & Nem Analizi',
    desc: 'Lazerli cihazlarla beton nem oranı, zemin sertliği ve çatlak derinlikleri ölçülür. Alana en doğru reçete çıkarılır.'
  },
  {
    step: '02',
    title: 'Elmas Silim ile Zemin Hazırlığı',
    desc: 'Kabarma riskini sıfırlamak için zemin endüstriyel elmas makinelerle silinir, beton gözenekleri açılıp vakumlanır.'
  },
  {
    step: '03',
    title: 'Epoksi Astar & Tamir Katı',
    desc: 'Yüksek tutunmalı astar uygulanır; çatlaklar, derzler ve yüzey bozuklukları epoksi tamir harcıyla kilitlenir.'
  },
  {
    step: '04',
    title: 'Son Kat Epoksi & Yazılı Teslim',
    desc: 'Seçilen kalınlık ve renkte son kat uygulanır. 24 saatte yaya, 48 saatte araç ve forklift trafiğine garantili teslim edilir.'
  }
];

export default function EpoksiTeknikSurec() {
  return (
    <div id="hizmetler" className="w-full space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#D97706]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold text-[#D97706] uppercase tracking-[0.16em]">
              Standart Mühendislik Akışı
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-[#121316] tracking-tight">
            4 Adımda Kabarmayan, Garantili Uygulama
          </h2>
          <p className="text-xs sm:text-sm text-[#575A65] leading-relaxed">
            Kalıcı bir zemin için sadece boya sürmek yetmez. Doğru elmas silim ve nem kontrolüyle 10+ yıl dayanan yüzeyler teslim ediyoruz.
          </p>
          <div className="rounded-2xl overflow-hidden border border-[#DDDAD0] bg-[#121316] aspect-[16/10] relative">
            <img
              src="/images/real-process.jpg"
              alt="Elmas Silim ve Epoksi Uygulama Süreci"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/75 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 font-mono text-[11px] text-white bg-[#121316]/80 px-2.5 py-1 rounded-lg border border-white/10">
              Endüstriyel Elmas Silim &amp; Solventsiz Reçine
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SUREC_ADIMLARI.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-[#DDDAD0] hover:border-[#121316] p-6 rounded-2xl transition-all flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-[#121316] text-[#F59E0B] font-mono font-bold text-xs flex items-center justify-center">
                  {item.step}
                </span>
                <span className="font-mono text-[10px] text-[#7D7F87] uppercase tracking-widest">
                  AŞAMA {item.step}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-heading font-extrabold text-[#121316] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#575A65] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
