'use client';

import React, { useState } from 'react';

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  location: string;
  squareMeters: string;
  image: string;
  description: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: '1',
    title: 'Fabrika Üretim Alanı',
    category: 'Fabrika',
    location: 'Döşemealtı OSB',
    squareMeters: '2.500 m²',
    image: '/images/real-factory.jpg',
    description: 'Tozumaz, kolay temizlenen ve ağır yüke dayanıklı self-leveling zemin uygulaması.'
  },
  {
    id: '2',
    title: 'Otomotiv Bakım Atölyesi',
    category: 'Otomotiv',
    location: 'Kepez Sanayi',
    squareMeters: '800 m²',
    image: '/images/saha-otomotiv.png',
    description: 'Motor yağı ve hidrolik dökülmelerine dayanıklı, kaymaz servis zemini.'
  },
  {
    id: '3',
    title: 'Otel Lobi ve Showroom',
    category: 'Ticari',
    location: 'Lara',
    squareMeters: '450 m²',
    image: '/images/real-hotel.jpg',
    description: 'Derzsiz, parlak yüzeyli ve silmesi kolay dekoratif zemin kaplaması.'
  },
  {
    id: '4',
    title: 'Kozmetik ve Gıda Deposu',
    category: 'Depo',
    location: 'Aksu',
    squareMeters: '1.200 m²',
    image: '/images/saha-kozmetik.png',
    description: 'Sık yıkamaya dayanıklı, hijyenik ve derzsiz depolama alanı.'
  },
  {
    id: '5',
    title: 'Tekstil İmalathanesi',
    category: 'Fabrika',
    location: 'Muratpaşa',
    squareMeters: '1.800 m²',
    image: '/images/saha-tekstil.png',
    description: 'İplik tozunu tutmayan, çalışma alanını aydınlatan pürüzsüz zemin.'
  },
  {
    id: '6',
    title: 'Site ve Lojistik Otoparkı',
    category: 'Otopark',
    location: 'Döşemealtı OSB',
    squareMeters: '3.500 m²',
    image: '/images/real-garage.jpg',
    description: 'Lastik sesi yapmayan, kaymaz portakal kabuğu dokulu otopark zemini.'
  }
];

export default function BitirdigimizIsler() {
  const [selectedFilter, setSelectedFilter] = useState<string>('Tümü');
  const categories = ['Tümü', 'Fabrika ve Depo', 'Otopark ve Otomotiv', 'Ticari ve Otel'];

  const filtered =
    selectedFilter === 'Tümü'
      ? PROJECTS
      : selectedFilter === 'Fabrika ve Depo'
        ? PROJECTS.filter((p) => p.category === 'Fabrika' || p.category === 'Depo')
        : selectedFilter === 'Otopark ve Otomotiv'
          ? PROJECTS.filter((p) => p.category === 'Otopark' || p.category === 'Otomotiv')
          : PROJECTS.filter((p) => p.category === 'Ticari' || p.category === 'Depo');

  return (
    <div className="w-full space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-xl space-y-2">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">
            Antalya'da tamamladığımız işler
          </h2>
          <p className="text-base text-zinc-600">
            Fabrika, otopark, mağaza ve depolarda teslim ettiğimiz gerçek saha uygulamaları.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-zinc-950 text-white border-zinc-950'
                  : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((project) => (
          <article key={project.id} className="group flex flex-col">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-200 mb-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="text-xs font-medium text-zinc-500 mb-1">
              {project.location}, {project.squareMeters}
            </div>
            <h3 className="text-lg font-semibold text-zinc-950 mb-1.5">{project.title}</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">{project.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
