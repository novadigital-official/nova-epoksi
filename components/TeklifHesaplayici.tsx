'use client';

// ═══════════════════════════════════════════════════════════
// NOVA EPOKSI ANTALYA — MÜHENDİSLİK MALİYET, TONAJ & REÇETE ROBOTU
// ═══════════════════════════════════════════════════════════

import React, { useState } from 'react';

const FACILITY_TYPES = [
  { id: 'fabrika', name: 'Fabrika / OSB Tesis', basePrice: 240 },
  { id: 'depo', name: 'Lojistik Depo', basePrice: 200 },
  { id: 'otopark', name: 'Otopark / Garaj', basePrice: 210 },
  { id: 'otel', name: 'Otel & Gıda Mutfağı', basePrice: 350 },
  { id: 'esd', name: 'Antistatik ESD', basePrice: 480 },
];

const TONNAGE_LOADS = [
  {
    id: 'hafif',
    name: 'Yaya & Hafif Transpalet (< 1 Ton)',
    thickness: '1.5 – 2.0 mm',
    recipe: 'Elmas Silim + Epoksi Emprenye Astar + Portakal Kabuğu / Self-Leveling Son Kat',
    multiplier: 1.0,
  },
  {
    id: 'orta',
    name: 'Orta Yük Forklift (1 – 3.5 Ton)',
    thickness: '2.5 – 3.0 mm',
    recipe: 'Elmas Silim + Nem Bariyer Astar + Kuvars Kumlu Multilayer Ara Kat + Ağır Hizmet Son Kat',
    multiplier: 1.18,
  },
  {
    id: 'agir',
    name: 'Ağır Sanayi & Tır Yükü (4 – 10+ Ton)',
    thickness: '4.0 – 6.0 mm',
    recipe: 'Freze Hazırlık + Çift Kat Epoksi Astar + Yüksek Mukavemetli Epoksi Mortar / Poliüretan Beton',
    multiplier: 1.42,
  },
];

const FLOOR_CONDITIONS = [
  { id: 'iyi', name: 'İyi (Hafif Silim & Astar)', multiplier: 1.0 },
  { id: 'orta', name: 'Orta (Çatlak Tamiri & Çift Kat Astar)', multiplier: 1.15 },
  { id: 'bozuk', name: 'Yıpranmış (Freze Silim & Dolgu Harcı)', multiplier: 1.35 },
];

export default function TeklifHesaplayici() {
  const [selectedFacility, setSelectedFacility] = useState(FACILITY_TYPES[0]);
  const [selectedTonnage, setSelectedTonnage] = useState(TONNAGE_LOADS[1]);
  const [selectedCondition, setSelectedCondition] = useState(FLOOR_CONDITIONS[1]);
  const [squareMeters, setSquareMeters] = useState<number>(600);

  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [location, setLocation] = useState<string>('Antalya OSB / Döşemealtı');

  const volumeDiscount = squareMeters >= 2000 ? 0.88 : squareMeters >= 1000 ? 0.93 : 1.0;
  const baseBudget =
    squareMeters *
    selectedFacility.basePrice *
    selectedTonnage.multiplier *
    selectedCondition.multiplier *
    volumeDiscount;
  const minBudget = Math.floor(baseBudget * 0.95);
  const maxBudget = Math.floor(baseBudget * 1.08);
  const unitEst = Math.round(minBudget / squareMeters);

  const formatTL = (val: number) => new Intl.NumberFormat('tr-TR').format(val);

  const handleWhatsAppRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.('event', 'generate_lead', {
      conversion_type: 'whatsapp_calculator',
      lead_category: 'Epoksi Mühendislik Robotu',
      facility_type: selectedFacility.name,
      value: minBudget,
      currency: 'TRY',
    });
    const waText = encodeURIComponent(
      `*ANTALYA EPOKSİ TEKNİK REÇETE & KEŞİF TALEBİ*\n` +
        `• Yetkili: ${name || 'Belirtilmedi'}\n` +
        `• Telefon: ${phone || 'Belirtilmedi'}\n` +
        `• Konum: ${location}\n` +
        `• Tesis Tipi: ${selectedFacility.name}\n` +
        `• Aks / Forklift Yükü: ${selectedTonnage.name} (${selectedTonnage.thickness})\n` +
        `• Metrekare: ${squareMeters} m²\n` +
        `• Zemin Durumu: ${selectedCondition.name}\n` +
        `• Önerilen Reçete: ${selectedTonnage.recipe}\n` +
        `• Tahmini Bütçe: ${formatTL(minBudget)} TL - ${formatTL(maxBudget)} TL\n\n` +
        `Ücretsiz lazerli nem ölçümü ve yerinde keşif talep ediyorum.`
    );
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        phone,
        location,
        facility: `${selectedFacility.name} | ${selectedTonnage.name}`,
        squareMeters,
        condition: `${selectedCondition.name} (${selectedTonnage.thickness})`,
        budgetRange: `${formatTL(minBudget)} TL - ${formatTL(maxBudget)} TL`,
      }),
    }).catch(() => {});
    window.location.href = `https://wa.me/905070871789?text=${waText}`;
  };

  return (
    <div className="w-full bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-2xs text-slate-900">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2 mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-heading font-semibold bg-amber-100 text-amber-900 uppercase tracking-wider">
          <span>2026 Mühendislik Maliyet &amp; Kalınlık Robotu</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
          Forklift Tonajına &amp; m²’ye Göre Epoksi Maliyet Hesaplayıcı
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto font-normal">
          Tesis tipini, araç/forklift yükünü ve zemin durumunu seçerek önerilen katman
          kalınlığını (mm), teknik reçeteyi ve anahtar teslim keşif bütçenizi görün.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sol Kolon: Seçenekler */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Tesis Tipi */}
          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              1. Tesis Faaliyet Alanı
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {FACILITY_TYPES.map((fac) => (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => setSelectedFacility(fac)}
                  className={`p-3 rounded-2xl text-left transition-all border text-xs cursor-pointer ${
                    selectedFacility.id === fac.id
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm font-bold'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400 font-medium'
                  }`}
                >
                  <div className="truncate">{fac.name}</div>
                  <div
                    className={`text-[10px] font-mono mt-1 ${
                      selectedFacility.id === fac.id ? 'text-amber-400 font-semibold' : 'text-slate-400'
                    }`}
                  >
                    baz ~{fac.basePrice} TL/m²
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Forklift / Tonaj Yükü */}
          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              2. Forklift / Araç Tonaj Yükü (Sistem Kalınlığı)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {TONNAGE_LOADS.map((ton) => (
                <button
                  key={ton.id}
                  type="button"
                  onClick={() => setSelectedTonnage(ton)}
                  className={`p-3 rounded-2xl text-left transition-all border text-xs cursor-pointer ${
                    selectedTonnage.id === ton.id
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm font-bold'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400 font-medium'
                  }`}
                >
                  <div>{ton.name}</div>
                  <div
                    className={`text-[10px] font-mono mt-1 ${
                      selectedTonnage.id === ton.id ? 'text-amber-400 font-bold' : 'text-slate-500'
                    }`}
                  >
                    Kalınlık: {ton.thickness}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Zemin Durumu */}
          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-slate-700 mb-2.5">
              3. Mevcut Beton Durumu
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {FLOOR_CONDITIONS.map((cond) => (
                <button
                  key={cond.id}
                  type="button"
                  onClick={() => setSelectedCondition(cond)}
                  className={`p-3 rounded-2xl text-left transition-all border text-xs cursor-pointer ${
                    selectedCondition.id === cond.id
                      ? 'bg-slate-900 text-amber-400 border-slate-900 shadow-sm font-bold'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400 font-medium'
                  }`}
                >
                  <div>{cond.name.split('(')[0]}</div>
                  <div className="text-[10px] text-slate-400 font-normal mt-0.5 truncate">
                    ({cond.name.split('(')[1]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Metrekare Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-heading font-bold uppercase tracking-wider text-slate-700">
                4. Uygulama Alanı (m²)
              </label>
              <span className="font-mono text-sm font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-xl">
                {squareMeters} m² {squareMeters >= 1000 ? '(Metraj İndirimli)' : ''}
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="5000"
              step="50"
              value={squareMeters}
              onChange={(e) => setSquareMeters(Number(e.target.value))}
              aria-label="Metrekare Seçici"
              className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
              <span>50 m²</span>
              <span>1.000 m² (%7 İnd.)</span>
              <span>2.000+ m² (%12 İnd.)</span>
              <span>5.000 m²</span>
            </div>
          </div>
        </div>

        {/* Sağ Kolon: Teknik Reçete, Bütçe ve Hızlı Form */}
        <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-7 rounded-3xl space-y-5 border border-slate-800 shadow-md">
          <div>
            <span className="text-[11px] font-mono font-medium text-amber-400 uppercase tracking-widest block mb-1">
              TAHMİNİ ANAHTAR TESLİM BÜTÇE
            </span>
            <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white">
              {formatTL(minBudget)} – {formatTL(maxBudget)} ₺
            </div>
            <p className="text-[11px] text-slate-400 mt-1 font-normal">
              Birim maliyet: ~{unitEst} TL/m² ({selectedTonnage.thickness} sistem kalınlığı dahil)
            </p>
          </div>

          <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-3.5 text-xs space-y-1.5">
            <div className="font-mono text-[10px] text-amber-400 uppercase font-bold">
              Önerilen Mühendislik Katman Reçetesi
            </div>
            <p className="text-slate-200 leading-relaxed text-[11px]">{selectedTonnage.recipe}</p>
          </div>

          <form onSubmit={handleWhatsAppRedirect} className="space-y-3 pt-2 border-t border-slate-800">
            <div>
              <input
                type="text"
                placeholder="Firma / Tesis Yetkilisi Adı *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 rounded-xl bg-slate-800 border border-slate-700 px-3.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-amber-400"
                required
              />
            </div>
            <div>
              <input
                type="tel"
                placeholder="Telefon Numarası *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-11 rounded-xl bg-slate-800 border border-slate-700 px-3.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-amber-400"
                required
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Bölge / OSB (Örn: Antalya OSB, Manavgat, Alanya)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full h-11 rounded-xl bg-slate-800 border border-slate-700 px-3.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-amber-400"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-heading font-black h-12 rounded-2xl text-xs uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span>Lazerli Ücretsiz Keşif &amp; Şartname İste →</span>
            </button>
            <p className="text-[10px] text-slate-400 leading-relaxed pt-1">
              * Hesaplanan tutar piyasa ortalama malzeme/işçilik simülasyonudur; kesin fiyat yerinde
              nem/beton keşfi sonrası yetkili uygulama çözüm ortağı tarafından yazılı teklifle
              belirlenir. Formu göndererek KVKK kapsamında iletişim kurulmasını kabul edersiniz.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
