"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Katalog Koleksi", href: "/carikoleksi" },
  { label: "Tentang & Fasilitas", href: "/bantuan&tentang" },
  { label: "Kontak Pustakawan", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#14362B] text-[#FAF8F5] border-b border-[#C5A059]/30 shadow-md">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo Institusi */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-[#C5A059] text-[#14362B] flex items-center justify-center font-serif font-bold text-xl shadow-sm group-hover:bg-[#d8b46c] transition">
            P
          </div>
          <div>
            <span className="block font-serif text-lg font-bold tracking-wide text-[#FAF8F5]">
              PUSTAKA DIGITAL
            </span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-[#C5A059]">
              Academic Repository
            </span>
          </div>
        </Link>

        {/* Navigasi Desktop */}
        <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wide transition py-1 border-b-2 ${
                  isActive
                    ? "text-[#C5A059] border-[#C5A059]"
                    : "text-[#FAF8F5]/85 border-transparent hover:text-[#C5A059]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Tombol Aksi Kanan & Hamburger Mobile */}
        <div className="flex items-center gap-3">
          <Link
            href="/catalog"
            className="hidden sm:inline-flex items-center gap-2 bg-[#C5A059] text-[#14362B] hover:bg-[#d6b36a] px-4 py-2 rounded-lg text-sm font-semibold transition shadow-sm"
          >
            <span>Telusuri Katalog</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Buka menu navigasi"
            className="md:hidden p-2 rounded-lg border border-[#C5A059]/40 text-[#FAF8F5] hover:bg-[#1E4D3E]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <nav className="md:hidden bg-[#0F2920] border-t border-[#C5A059]/20 px-6 py-4 space-y-3">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-2 text-sm font-medium ${
                  isActive ? "text-[#C5A059]" : "text-[#FAF8F5]/90 hover:text-[#C5A059]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}