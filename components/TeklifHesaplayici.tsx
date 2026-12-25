'use client';

// ═══════════════════════════════════════════════════════════
// NOVA EPOKSİ ANTALYA — 2026 ARCHITECTURAL MALİYET & REÇETE ROBOTU
// ═══════════════════════════════════════════════════════════

import React, { useState } from 'react';

const FACILITY_TYPES = [
  { id: 'fabrika', name: 'Fabrika / OSB Tesis', basePrice: 240 },
  { id: 'depo', name: 'Lojistik Depo', basePrice: 200 },
  { id: 'otopark', name: 'Otopark / Garaj', basePrice: 210 },
  { id: 'otel', name: 'Otel, Mağaza & Mutfak', basePrice: 350 },
  { id: 'esd', name: 'Antistatik ESD', basePrice: 480 },
];

const TONNAGE_LOADS = [
  {
    id: 'hafif',
    name: 'Yaya & Hafif Araç (< 1 Ton)',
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
    <div className="w-full bg-white border border-[#DDDAD0] rounded-3xl p-6 sm:p-10 text-[#121316]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10 pb-6 border-b border-[#ECEAE3]">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#D97706]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold text-[#D97706] uppercase tracking-[0.16em]">
              Anlık Bütçe &amp; Kalınlık Hesaplayıcı
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-[#121316] tracking-tight">
            m² ve Yük Tipine Göre Epoksi Fiyatı Hesaplayın
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#575A65] max-w-md">
          Alan türünü, araç yükünü ve metrajı seçin — önerilen kalınlık ve anahtar teslim bütçe aralığı anında hesaplanır.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sol Kolon */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#575A65] mb-2.5">
              01 / Uygulama Alanı
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {FACILITY_TYPES.map((fac) => (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => setSelectedFacility(fac)}
                  className={`p-3.5 rounded-xl text-left transition-all border text-xs cursor-pointer ${
                    selectedFacility.id === fac.id
                      ? 'bg-[#121316] text-white border-[#121316] font-bold'
                      : 'bg-[#F5F4F0] text-[#3C3F47] border-[#DDDAD0] hover:border-[#121316] font-medium'
                  }`}
                >
                  <div className="truncate">{fac.name}</div>
                  <div
                    className={`text-[10px] font-mono mt-1 ${
                      selectedFacility.id === fac.id ? 'text-[#F59E0B] font-semibold' : 'text-[#7D7F87]'
                    }`}
                  >
                    baz ~{fac.basePrice} TL/m²
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#575A65] mb-2.5">
              02 / Araç &amp; Forklift Yükü
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {TONNAGE_LOADS.map((ton) => (
                <button
                  key={ton.id}
                  type="button"
                  onClick={() => setSelectedTonnage(ton)}
                  className={`p-3.5 rounded-xl text-left transition-all border text-xs cursor-pointer ${
                    selectedTonnage.id === ton.id
                      ? 'bg-[#121316] text-white border-[#121316] font-bold'
                      : 'bg-[#F5F4F0] text-[#3C3F47] border-[#DDDAD0] hover:border-[#121316] font-medium'
                  }`}
                >
                  <div>{ton.name}</div>
                  <div
                    className={`text-[10px] font-mono mt-1 ${
                      selectedTonnage.id === ton.id ? 'text-[#F59E0B] font-bold' : 'text-[#7D7F87]'
                    }`}
                  >
                    {ton.thickness}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#575A65] mb-2.5">
              03 / Mevcut Beton Durumu
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {FLOOR_CONDITIONS.map((cond) => (
                <button
                  key={cond.id}
                  type="button"
                  onClick={() => setSelectedCondition(cond)}
                  className={`p-3.5 rounded-xl text-left transition-all border text-xs cursor-pointer ${
                    selectedCondition.id === cond.id
                      ? 'bg-[#121316] text-[#F59E0B] border-[#121316] font-bold'
                      : 'bg-[#F5F4F0] text-[#3C3F47] border-[#DDDAD0] hover:border-[#121316] font-medium'
                  }`}
                >
                  <div>{cond.name.split('(')[0]}</div>
                  <div className="text-[10px] text-[#7D7F87] font-normal mt-0.5 truncate">
                    ({cond.name.split('(')[1]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#575A65]">
                04 / Uygulama Alanı (m²)
              </label>
              <span className="font-mono text-sm font-bold text-[#121316] bg-[#ECEAE3] px-3 py-1 rounded-lg">
                {squareMeters} m² {squareMeters >= 1000 ? '· Metraj İndirimli' : ''}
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
              className="w-full accent-[#D97706] cursor-pointer h-2 bg-[#ECEAE3] rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#7D7F87] mt-1.5">
              <span>50 m²</span>
              <span>1.000 m² (%7 İnd.)</span>
              <span>2.000+ m² (%12 İnd.)</span>
              <span>5.000 m²</span>
            </div>
          </div>
        </div>

        {/* Sağ Kolon: Obsidian Teknik Fiş */}
        <div className="lg:col-span-5 bg-[#121316] text-white p-6 sm:p-7 rounded-2xl space-y-5 border border-white/10">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#F59E0B] uppercase tracking-[0.16em] block mb-1.5">
              TAHMİNİ ANAHTAR TESLİM BÜTÇE
            </span>
            <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {formatTL(minBudget)} – {formatTL(maxBudget)} ₺
            </div>
            <p className="text-[11px] font-mono text-[#A1A3AC] mt-1.5">
              ~{unitEst} TL/m² · {selectedTonnage.thickness} sistem kalınlığı
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs space-y-1.5">
            <div className="font-mono text-[10px] text-[#F59E0B] uppercase font-bold tracking-wider">
              Önerilen Katman Reçetesi
            </div>
            <p className="text-[#E5E3DC] leading-relaxed text-[11px]">{selectedTonnage.recipe}</p>
          </div>

          <form onSubmit={handleWhatsAppRedirect} className="space-y-3 pt-2 border-t border-white/10">
            <input
              type="text"
              placeholder="Ad Soyad / Firma Adı *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-11 rounded-xl bg-white/5 border border-white/15 px-3.5 text-xs text-white placeholder:text-[#7D7F87] outline-none focus:border-[#F59E0B]"
              required
            />
            <input
              type="tel"
              placeholder="Telefon Numarası *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-11 rounded-xl bg-white/5 border border-white/15 px-3.5 text-xs text-white placeholder:text-[#7D7F87] outline-none focus:border-[#F59E0B]"
              required
            />
            <input
              type="text"
              placeholder="İlçe / Bölge (Örn: Döşemealtı, Kepez, Lara)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full h-11 rounded-xl bg-white/5 border border-white/15 px-3.5 text-xs text-white placeholder:text-[#7D7F87] outline-none focus:border-[#F59E0B]"
            />

            <button
              type="submit"
              className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-[#121316] font-heading font-extrabold h-12 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>WhatsApp’tan Ücretsiz Keşif İste →</span>
            </button>
            <p className="text-[10px] text-center font-mono text-[#7D7F87]">
              Bilgileriniz sadece fiyat teklifi ve keşif planlaması için kullanılır.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
