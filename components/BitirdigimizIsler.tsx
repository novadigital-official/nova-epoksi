'use client';

// ═══════════════════════════════════════════════════════════
// NOVA EPOKSİ ANTALYA — 2026 ARCHITECTURAL BENTO PROJE GALERİSİ
// ═══════════════════════════════════════════════════════════

import React, { useState } from 'react';

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  location: string;
  squareMeters: string;
  system: string;
  image: string;
  description: string;
}

const COMPLETED_SIX_PROJECTS: ProjectItem[] = [
  {
    id: '1',
    title: 'Fabrika Üretim Alanı Epoksi Kaplama',
    category: 'Fabrika',
    location: 'Döşemealtı OSB',
    squareMeters: '2.500 m²',
    system: 'Self-Leveling · 3.0 mm',
    image: '/images/real-factory.jpg',
    description: 'Ağır sanayi üretim alanı için tozumaz, pürüzsüz ve gıda hijyenine uygun epoksi zemin uygulaması.'
  },
  {
    id: '2',
    title: 'Otomotiv Bakım Atölyesi Zemini',
    category: 'Otomotiv',
    location: 'Kepez Sanayi',
    squareMeters: '800 m²',
    system: 'Multilayer · R11',
    image: '/images/saha-otomotiv.png',
    description: 'Motor yağı ve hidrolik sızıntılarına dayanıklı, lift yolları belirgin kaymaz servis zemini.'
  },
  {
    id: '3',
    title: 'Otel Lobi & Showroom Uygulaması',
    category: 'Otel & Ticari',
    location: 'Lara / Muratpaşa',
    squareMeters: '450 m²',
    system: 'Dekoratif Metalik',
    image: '/images/real-hotel.jpg',
    description: 'Derzsiz, yüksek yansıtıcılı, kolay temizlenen prestijli lobi ve showroom zemin kaplaması.'
  },
  {
    id: '4',
    title: 'Kozmetik & Gıda Depo Zemini',
    category: 'Depo / Üretim',
    location: 'Aksu / Antalya',
    squareMeters: '1.200 m²',
    system: 'Kimyasal Dayanımlı',
    image: '/images/saha-kozmetik.png',
    description: 'Dökülmelere ve ağır yıkamaya dayanıklı, hijyenik ve bakteri barındırmayan depolama zemini.'
  },
  {
    id: '5',
    title: 'Tekstil İmalathanesi Zemin Kaplaması',
    category: 'Fabrika',
    location: 'Muratpaşa',
    squareMeters: '1.800 m²',
    system: 'Pürüzsüz Epoksi',
    image: '/images/saha-tekstil.png',
    description: 'İplik tozunu tutmayan, çalışma alanını aydınlatan ve transpalet yüküne dirençli zemin.'
  },
  {
    id: '6',
    title: 'Lojistik Depo & Site Otoparkı',
    category: 'Otopark & Depo',
    location: 'Döşemealtı OSB',
    squareMeters: '3.500 m²',
    system: 'Portakal Kabuğu R12',
    image: '/images/real-garage.jpg',
    description: 'Forklift ve araç trafiğinde lastik sesi yapmayan, beton tozumasını tamamen kesen otopark zemini.'
  }
];

export default function BitirdigimizIsler() {
  const [selectedFilter, setSelectedFilter] = useState<string>('HEPSİ');
  const categories = ['HEPSİ', 'Fabrika', 'Otopark & Depo', 'Depo / Üretim', 'Otel & Ticari', 'Otomotiv'];

  const filteredProjects =
    selectedFilter === 'HEPSİ'
      ? COMPLETED_SIX_PROJECTS
      : COMPLETED_SIX_PROJECTS.filter(
          (p) => p.category === selectedFilter || p.category.includes(selectedFilter)
        );

  return (
    <div className="w-full space-y-9">
      {/* Editorial Left-Aligned Header + Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#D97706]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold text-[#D97706] uppercase tracking-[0.16em]">
              Antalya Saha Arşivi
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-[#121316] tracking-tight">
            Tamamlanan Zemin Projelerimiz
          </h2>
          <p className="text-xs sm:text-sm text-[#575A65] font-normal">
            Döşemealtı OSB, Kepez, Lara, Aksu ve site otoparklarında teslim edilen güncel uygulamalar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedFilter(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold font-heading transition-all border cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-[#121316] text-[#F59E0B] border-[#121316]'
                  : 'bg-white text-[#454852] border-[#DDDAD0] hover:border-[#121316] hover:text-[#121316]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Architectural 6-Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, idx) => (
          <article
            key={project.id}
            className="bg-white border border-[#DDDAD0] hover:border-[#121316] rounded-2xl overflow-hidden transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden relative bg-[#121316]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/85 via-[#121316]/15 to-transparent pointer-events-none" />

                <span className="absolute top-3 left-3 bg-[#121316]/85 backdrop-blur-md text-[#F59E0B] font-mono font-semibold text-[10px] px-2.5 py-1 rounded-lg uppercase tracking-wider border border-white/10">
                  {project.category}
                </span>

                <span className="absolute bottom-3 right-3 bg-white text-[#121316] font-mono font-bold text-[11px] px-2.5 py-1 rounded-lg">
                  {project.squareMeters}
                </span>

                <span className="absolute bottom-3 left-3 text-[#E5E3DC] font-mono text-[11px] truncate max-w-[60%]">
                  {project.location}
                </span>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#7D7F87] uppercase tracking-wider">
                  <span>{project.system}</span>
                  <span>0{idx + 1}</span>
                </div>
                <h3 className="text-base font-heading font-extrabold text-[#121316] leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-[#575A65] leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="px-5 pb-4 pt-3 border-t border-[#ECEAE3] flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#7D7F87]">Anahtar Teslim</span>
              <a
                href="#hesaplayici"
                className="font-bold text-[#121316] group-hover:text-[#D97706] transition-colors"
              >
                Benzer Teklif Al →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
