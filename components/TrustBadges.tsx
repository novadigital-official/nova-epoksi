'use client';

// ═══════════════════════════════════════════════════════════
// ANTALYA NOVA EPOKSİ — ARCHITECTURAL HAIRLINE ENGINEERING STRIP
// ═══════════════════════════════════════════════════════════

import React from 'react';

const ENGINEERING_STANDARDS = [
  {
    code: 'STD-01',
    metric: '5 YIL',
    title: 'Yazılı Sabit Fiyat & Garanti',
    desc: 'Katman kalınlığı (mm), astar sınıfı ve birim fiyat keşif sonrası sözleşmeyle sabitlenir; iş ortasında ek masraf çıkmaz.',
  },
  {
    code: 'STD-02',
    metric: 'EN 1504-2',
    title: 'Solventsiz Saf Reçine & HACCP',
    desc: 'Teknik föyü (TDS) belgeli, gıda ve ilaç tesislerine uygun, koku ve sararma yapmayan endüstriyel sistemler.',
  },
  {
    code: 'STD-03',
    metric: '< %4 NEM',
    title: 'Lazerli Nem & Elmas Silim',
    desc: 'Beton nemi ölçülmeden ve elmas frezeyle gözenekler açılmadan uygulama yapılmaz; kabarma ve soyulma engellenir.',
  },
  {
    code: 'STD-04',
    metric: '2.5–6 mm',
    title: 'Ağır Forklift & Kimyasal Direnç',
    desc: 'Noktasal tonaj yüküne, motor yağına ve termal şoka göre projelendirilen çok katmanlı zemin mimarisi.',
  },
];

export default function TrustBadges() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DDDAD0] rounded-2xl overflow-hidden bg-[#DDDAD0] gap-px">
        {ENGINEERING_STANDARDS.map((item) => (
          <div
            key={item.code}
            className="bg-white hover:bg-[#FAF9F5] transition-colors p-6 flex flex-col justify-between gap-4 group"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#71747D] uppercase">
                {item.code}
              </span>
              <span className="font-mono text-xs font-bold text-[#121316] bg-[#F5F4F0] border border-[#DDDAD0] group-hover:border-[#D97706] group-hover:text-[#B45309] transition-colors px-2.5 py-0.5 rounded-md">
                {item.metric}
              </span>
            </div>

            <div className="space-y-1.5">
              <h4 className="text-sm font-heading font-extrabold text-[#121316] tracking-tight">
                {item.title}
              </h4>
              <p className="text-xs text-[#555861] leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
