"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-blue-950/95 backdrop-blur-md text-white border-b border-blue-800/60 shadow-lg">
      {/* Top Info Bar */}
      <div className="bg-blue-900/80 border-b border-blue-800/50 text-[11px] text-blue-100 px-6 py-1.5 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Layanan Hari Ini Buka: 07.30 – 20.00 WIB • Akses Repositori Digital 24/7
          </span>
          <div className="flex items-center gap-5">
            <Link href="/ruang" className="hover:text-sky-300 transition">
              Jam Layanan
            </Link>
            <Link href="/layanan?tab=bebas-pustaka" className="hover:text-sky-300 transition">
              Bebas Pustaka
            </Link>
            <Link href="/bantuan" className="hover:text-sky-300 transition">
              Bantuan & FAQ
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (Miller's Law: 5 Main Categories) */}
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-sky-400 text-blue-950 flex items-center justify-center shadow-md group-hover:scale-105 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <div>
            <span className="block font-serif text-lg font-bold tracking-tight text-white">
              PUSTAKA<span className="text-sky-400">DIGITAL</span>
            </span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-blue-200/80">
              Academic Library Portal
            </span>
          </div>
        </Link>

        {/* 5 Kategori Utama Sitemap */}
        <nav aria-label="Navigasi Utama Sitemap" className="hidden lg:flex items-center gap-1">
          {/* 1. Cari Koleksi */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("koleksi")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/carikoleksi"
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-1.5 transition ${
                isActive("/carikoleksi")
                  ? "bg-blue-800 text-sky-300"
                  : "text-blue-100 hover:bg-blue-900/80 hover:text-white"
              }`}
            >
              <span>Cari Koleksi</span>
              <svg className="w-3.5 h-3.5 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>

            {openDropdown === "koleksi" && (
              <div className="absolute left-0 top-full pt-2 w-64 z-50">
                <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-2.5 space-y-1">
                  <Link href="/carikoleksi?tab=Katalog Utama" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Katalog Utama
                  </Link>
                  <Link href="/carikoleksi?tab=Pencarian Lanjut" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Pencarian Lanjut
                  </Link>
                  <Link href="/carikoleksi?tab=E-Book" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    E-Book & Reader
                  </Link>
                  <Link href="/carikoleksi?tab=E-Journal" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    E-Journal
                  </Link>
                  <Link href="/carikoleksi?tab=E-Skripsi & Repositori" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    E-Skripsi & Repositori
                  </Link>
                  <Link href="/carikoleksi?tab=Local Content" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Koleksi Local Content
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 2. Layanan & Akun (Mega Menu 3 Chunks) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("layanan")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/layanan"
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-1.5 transition ${
                isActive("/layanan")
                  ? "bg-blue-800 text-sky-300"
                  : "text-blue-100 hover:bg-blue-900/80 hover:text-white"
              }`}
            >
              <span>Layanan & Akun</span>
              <svg className="w-3.5 h-3.5 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>

            {openDropdown === "layanan" && (
              <div className="absolute -left-24 top-full pt-2 w-[560px] z-50">
                <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-5 grid grid-cols-3 gap-4 divide-x divide-slate-100">
                  {/* Chunk 1: Sirkulasi */}
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 px-2">
                      Sirkulasi
                    </p>
                    <Link href="/layanan?tab=peminjaman" className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-50 hover:text-blue-700">
                      Peminjaman Buku
                    </Link>
                    <Link href="/layanan?tab=perpanjangan" className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-50 hover:text-blue-700">
                      Perpanjangan Pinjaman
                    </Link>
                    <Link href="/layanan?tab=reservasi" className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-50 hover:text-blue-700">
                      Reservasi Buku
                    </Link>
                  </div>

                  {/* Chunk 2: Akun */}
                  <div className="pl-4 space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 px-2">
                      Akun Anggota
                    </p>
                    <Link href="/layanan?tab=riwayat" className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-50 hover:text-blue-700">
                      Riwayat & Denda
                    </Link>
                    <Link href="/layanan?tab=pendaftaran" className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-50 hover:text-blue-700">
                      Pendaftaran Anggota Baru
                    </Link>
                  </div>

                  {/* Chunk 3: Administrasi */}
                  <div className="pl-4 space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 px-2">
                      Administrasi
                    </p>
                    <Link href="/layanan?tab=bebas-pustaka" className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-50 hover:text-blue-700">
                      Layanan Bebas Pustaka
                    </Link>
                    <Link href="/layanan?tab=usulan" className="block px-2 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-50 hover:text-blue-700">
                      Usulan Pengadaan Buku
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. Panduan & Literasi */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("panduan")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/panduan"
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-1.5 transition ${
                isActive("/panduan")
                  ? "bg-blue-800 text-sky-300"
                  : "text-blue-100 hover:bg-blue-900/80 hover:text-white"
              }`}
            >
              <span>Panduan & Literasi</span>
              <svg className="w-3.5 h-3.5 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>

            {openDropdown === "panduan" && (
              <div className="absolute left-0 top-full pt-2 w-64 z-50">
                <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-2.5 space-y-1">
                  <Link href="/panduan#sitasi" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Panduan Sitasi
                  </Link>
                  <Link href="/panduan#penelusuran" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Panduan Penelusuran Informasi
                  </Link>
                  <Link href="/panduan#pelatihan" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Pelatihan Literasi Informasi
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 4. Ruang & Fasilitas */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("ruang")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/ruang"
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-1.5 transition ${
                isActive("/ruang")
                  ? "bg-blue-800 text-sky-300"
                  : "text-blue-100 hover:bg-blue-900/80 hover:text-white"
              }`}
            >
              <span>Ruang & Fasilitas</span>
              <svg className="w-3.5 h-3.5 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>

            {openDropdown === "ruang" && (
              <div className="absolute left-0 top-full pt-2 w-64 z-50">
                <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-2.5 space-y-1">
                  <Link href="/ruang#jam" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Jam Layanan
                  </Link>
                  <Link href="/ruang#reservasi-ruang" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Ruang Baca Komunal
                  </Link>
                  <Link href="/ruang#denah" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Denah & Fasilitas
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 5. Bantuan & Tentang Kami */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("bantuan")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/bantuan"
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-1.5 transition ${
                isActive("/bantuan")
                  ? "bg-blue-800 text-sky-300"
                  : "text-blue-100 hover:bg-blue-900/80 hover:text-white"
              }`}
            >
              <span>Bantuan & Tentang</span>
              <svg className="w-3.5 h-3.5 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>

            {openDropdown === "bantuan" && (
              <div className="absolute right-0 top-full pt-2 w-64 z-50">
                <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-2.5 space-y-1">
                  <Link href="/bantuan#kontak" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Tanya / Kontak Pustakawan
                  </Link>
                  <Link href="/bantuan#faq" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    FAQ / Bantuan
                  </Link>
                  <Link href="/bantuan#pustakawan" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Profil Pustakawan
                  </Link>
                  <Link href="/bantuan#berita" className="block px-3.5 py-2 rounded-xl text-sm hover:bg-blue-50 hover:text-blue-700 font-medium">
                    Berita & Agenda Kegiatan
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Account Status / Login Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsLoggedIn(!isLoggedIn)}
            className="hidden sm:inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition shadow-md shadow-blue-950/50"
          >
            <span className="w-2 h-2 rounded-full bg-sky-300" />
            {isLoggedIn ? "Akun: Puteri Elmira" : "Masuk Anggota"}
          </button>

          {/* Hamburger Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu Navigasi"
            className="lg:hidden p-2.5 rounded-xl bg-blue-900 text-white hover:bg-blue-800"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-blue-950 border-t border-blue-800 px-6 py-4 space-y-2">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-semibold text-sky-300">
            Beranda
          </Link>
          <Link href="/carikoleksi" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-blue-100">
            1. Cari Koleksi
          </Link>
          <Link href="/layanan" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-blue-100">
            2. Layanan & Akun
          </Link>
          <Link href="/panduan&literasi" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-blue-100">
            3. Panduan & Literasi
          </Link>
          <Link href="/ruang&fasilitas" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-blue-100">
            4. Ruang & Fasilitas
          </Link>
          <Link href="/bantuan" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-blue-100">
            5. Bantuan & Tentang Kami
          </Link>
        </div>
      )}
    </header>
  );
}
