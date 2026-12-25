'use client';

// ═══════════════════════════════════════════════════════════
// NOVA EPOKSİ ANTALYA — 2026 ARCHITECTURAL ÖNCE / SONRA SÜRGÜSÜ
// ═══════════════════════════════════════════════════════════

import React, { useState } from 'react';

export default function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState<number>(50);

  return (
    <div id="donusum" className="w-full bg-[#121316] text-white border border-white/10 rounded-3xl p-6 sm:p-9 bg-arch-grid-dark">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#F59E0B]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold text-[#F59E0B] uppercase tracking-[0.16em]">
              Gerçek Saha Dönüşümü
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white tracking-tight">
            Ham Beton ile Aynalı Epoksi Yüzey Farkı
          </h3>
          <p className="text-xs sm:text-sm text-[#A1A3AC]">
            Ortadaki sürgüyü sağa-sola kaydırarak elmas silim ve çok katmanlı epoksi kaplama sonrasındaki farkı görün.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono shrink-0">
          <span className="bg-white/10 text-[#E5E3DC] px-3 py-1.5 rounded-lg border border-white/10">
            Döşemealtı OSB
          </span>
          <span className="bg-[#F59E0B] text-[#121316] font-bold px-3 py-1.5 rounded-lg">
            3.500 m²
          </span>
        </div>
      </div>

      {/* Sürüklenebilir Karşılaştırma Alanı */}
      <div className="relative w-full h-[300px] sm:h-[460px] rounded-2xl overflow-hidden select-none border border-white/15 bg-black">
        {/* SAĞ TARAF: SONRA */}
        <img
          src="/images/real-after.jpg"
          alt="Sonra - Aynalı Parlak Epoksi Zemin"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-[#121316]/90 text-[#F59E0B] font-mono font-bold px-3.5 py-1.5 rounded-lg text-[11px] z-10 border border-[#F59E0B]/40 backdrop-blur-md">
          SONRA · PARLAK EPOKSİ
        </div>

        {/* SOL TARAF: ÖNCE */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#F59E0B]"
          style={{ width: `${sliderPos}%` }}
        >
          <div className="absolute inset-0 w-full h-full bg-[#121316]">
            <img
              src="/images/real-before.jpg"
              alt="Önce - Ham Mat Tozutan Beton Zemin"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-[#121316]/90 text-white font-mono font-bold px-3.5 py-1.5 rounded-lg text-[11px] z-10 border border-white/15 backdrop-blur-md">
              ÖNCE · HAM BETON
            </div>
          </div>
        </div>

        {/* Sürgü Çizgisi ve Butonu */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#F59E0B] z-20 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 bg-[#F59E0B] text-[#121316] font-black rounded-full flex items-center justify-center shadow-lg border-2 border-[#121316]">
            <svg className="w-4 h-4 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" transform="rotate(90 12 12)" />
            </svg>
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          aria-label="Önce Sonra Görsel Sürgüsü"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
        />
      </div>
    </div>
  );
}
