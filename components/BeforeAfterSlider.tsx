'use client';

import React, { useState } from 'react';

export default function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState<number>(50);

  return (
    <div id="donusum" className="w-full space-y-8">
      <div className="max-w-xl space-y-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">
          Uygulama öncesi ve sonrası
        </h2>
        <p className="text-base text-zinc-600">
          Ortadaki tutamacı sağa sola kaydırarak ham beton ile epoksi kaplama sonrasındaki yüzey farkını görebilirsiniz.
        </p>
      </div>

      <div className="relative w-full h-[300px] sm:h-[460px] rounded-2xl overflow-hidden select-none border border-zinc-200 bg-zinc-900">
        <img
          src="/images/real-after.jpg"
          alt="Epoksi kaplama sonrası parlak zemin"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute bottom-4 right-4 bg-white/95 text-zinc-950 font-semibold px-3 py-1.5 rounded-lg text-xs z-10">
          Sonra
        </span>

        <div
          className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src="/images/real-before.jpg"
            alt="Uygulama öncesi ham beton zemin"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute bottom-4 left-4 bg-white/95 text-zinc-950 font-semibold px-3 py-1.5 rounded-lg text-xs z-10">
            Önce
          </span>
        </div>

        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white z-20 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white text-zinc-950 rounded-full flex items-center justify-center shadow-lg">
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
          aria-label="Önce ve sonrası karşılaştırma sürgüsü"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
        />
      </div>
    </div>
  );
}
