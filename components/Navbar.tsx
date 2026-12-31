'use client';

import React, { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 left-0 right-0 h-[70px] bg-white/95 backdrop-blur-md border-b border-zinc-200/80 z-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 w-full h-full flex items-center justify-between gap-6">
        <a href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/images/logo.png"
            alt="Nova Epoksi Antalya"
            className="w-8 h-8 rounded-lg object-cover"
          />
          <span className="font-bold text-[15px] text-zinc-950 tracking-tight">
            Nova Epoksi
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-600" aria-label="Ana menü">
          <a href="/#isler" className="hover:text-zinc-950 transition-colors">Projeler</a>
          <a href="/#sistemler" className="hover:text-zinc-950 transition-colors">Fiyatlar</a>
          <a href="/#hesaplayici" className="hover:text-zinc-950 transition-colors">Hesapla</a>
          <a href="/#surec" className="hover:text-zinc-950 transition-colors">Süreç</a>
          <a href="/#faq" className="hover:text-zinc-950 transition-colors">Sorular</a>
        </nav>

        <div className="hidden sm:flex items-center gap-4 shrink-0">
          <a
            href="tel:+905070871789"
            className="text-sm font-semibold text-zinc-700 hover:text-zinc-950 transition-colors"
          >
            0507 087 17 89
          </a>
          <a
            href="https://wa.me/905070871789?text=Merhaba,%20Antalya%20epoksi%20zemin%20için%20ücretsiz%20keşif%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors"
          >
            Keşif İste
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Menüyü aç"
          className="lg:hidden p-2 rounded-lg border border-zinc-200 text-zinc-900"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-zinc-200 px-5 pt-2 pb-6 space-y-1 text-sm font-medium text-zinc-900 shadow-lg">
          <a href="/#isler" onClick={() => setMobileMenuOpen(false)} className="block py-3 border-b border-zinc-100">Projeler</a>
          <a href="/#sistemler" onClick={() => setMobileMenuOpen(false)} className="block py-3 border-b border-zinc-100">Fiyatlar</a>
          <a href="/#hesaplayici" onClick={() => setMobileMenuOpen(false)} className="block py-3 border-b border-zinc-100">Hesapla</a>
          <a href="/#surec" onClick={() => setMobileMenuOpen(false)} className="block py-3 border-b border-zinc-100">Süreç</a>
          <a href="/#faq" onClick={() => setMobileMenuOpen(false)} className="block py-3 border-b border-zinc-100">Sorular</a>
          <div className="pt-3 grid grid-cols-2 gap-2.5">
            <a href="tel:+905070871789" className="text-center py-2.5 rounded-lg border border-zinc-300 font-semibold">Hemen Ara</a>
            <a href="https://wa.me/905070871789" target="_blank" rel="noopener noreferrer" className="text-center py-2.5 rounded-lg bg-zinc-950 text-white font-semibold">WhatsApp</a>
          </div>
        </div>
      )}
    </header>
  );
}
