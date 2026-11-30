"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import { COLLECTIONS_DATA, NEWS_DATA } from "../data/libraryData";

export default function HomePage() {
  const router = useRouter();
  const [heroQuery, setHeroQuery] = useState("");

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    router.push(`/carikoleksi?q=${encodeURIComponent(heroQuery)}`);
  };

  return (
    <main>
      {/* Hero Section Modern Blue */}
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white py-24 px-6 overflow-hidden">
        {/* Decorative Radial Glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-800/70 border border-sky-400/30 text-sky-300 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              Portal Perpustakaan Digital Terintegrasi
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-bold leading-tight tracking-tight">
              Temukan Referensi Akademik & Koleksi Digital Tanpa Batas
            </h1>

            <p className="text-base sm:text-lg text-blue-100/85 leading-relaxed max-w-2xl">
              Eksplorasi katalog buku cetak, E-Book interaktif, E-Journal,
              E-Skripsi, hingga layanan peminjaman dan reservasi ruang baca dalam
              satu pintu yang dirancang ramah pengguna.
            </p>

            {/* Search Bar Terpadu */}
            <form
              onSubmit={handleHeroSearch}
              className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col sm:flex-row gap-2 max-w-2xl"
            >
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Cari judul buku, penulis, jurnal, atau ISBN..."
                className="flex-1 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none rounded-xl"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3.5 rounded-xl font-semibold text-sm transition shadow-md cursor-pointer"
              >
                Cari Koleksi
              </button>
            </form>

            {/* Quick Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-blue-200">
              <span>Akses Cepat:</span>
              {["E-Book", "E-Journal", "E-Skripsi & Repositori", "Local Content"].map((tag) => (
                <Link
                  key={tag}
                  href={`/carikoleksi?tab=${encodeURIComponent(tag)}`}
                  className="px-3 py-1.5 rounded-lg bg-blue-900/80 hover:bg-blue-800 border border-blue-700/70 text-sky-200 transition"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Highlight Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-sky-300 font-bold">
                    Statistik Repositori
                  </p>
                  <h2 className="font-serif text-xl font-bold mt-1">
                    Sumber Daya Terkurasi
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-400/30">
                  Online 24/7
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-950/60 p-4 rounded-2xl border border-white/10">
                  <p className="text-2xl font-bold text-sky-300">28.400+</p>
                  <p className="text-xs text-blue-100/75 mt-1">Koleksi Buku & E-Book</p>
                </div>
                <div className="bg-blue-950/60 p-4 rounded-2xl border border-white/10">
                  <p className="text-2xl font-bold text-sky-300">12.900+</p>
                  <p className="text-xs text-blue-100/75 mt-1">E-Journal & E-Skripsi</p>
                </div>
                <div className="bg-blue-950/60 p-4 rounded-2xl border border-white/10">
                  <p className="text-2xl font-bold text-sky-300">320 Kursi</p>
                  <p className="text-xs text-blue-100/75 mt-1">Ruang Baca & Diskusi</p>
                </div>
                <div className="bg-blue-950/60 p-4 rounded-2xl border border-white/10">
                  <p className="text-2xl font-bold text-sky-300">100%</p>
                  <p className="text-xs text-blue-100/75 mt-1">Layanan Mandiri Daring</p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-blue-200">
                <span>Butuh Surat Bebas Pustaka?</span>
                <Link href="/layanan?tab=bebas-pustaka" className="text-sky-300 font-semibold hover:underline">
                  Ajukan Sekarang →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Pilar Sitemap (Miller's Law Visual Architecture) */}
      <section className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            {
              num: "01",
              title: "Cari Koleksi",
              desc: "Katalog utama, E-Book Reader, E-Journal & Repositori.",
              href: "/carikoleksi",
            },
            {
              num: "02",
              title: "Layanan & Akun",
              desc: "Sirkulasi pinjaman, riwayat denda & bebas pustaka.",
              href: "/layanan",
            },
            {
              num: "03",
              title: "Panduan & Literasi",
              desc: "Generator sitasi, teknik penelusuran & pelatihan.",
              href: "/panduan",
            },
            {
              num: "04",
              title: "Ruang & Fasilitas",
              desc: "Jam layanan, denah gedung & reservasi ruang baca.",
              href: "/ruang",
            },
            {
              num: "05",
              title: "Bantuan & Tentang",
              desc: "Tanya pustakawan, FAQ, profil tim & agenda.",
              href: "/bantuan",
            },
          ].map((pillar) => (
            <Link
              key={pillar.num}
              href={pillar.href}
              className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-md hover:shadow-xl hover:-translate-y-1 hover:border-blue-500 transition-all duration-300 group"
            >
              <span className="inline-block text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                Menu {pillar.num}
              </span>
              <h2 className="font-bold text-base text-slate-900 mt-3 group-hover:text-blue-600 transition">
                {pillar.title}
              </h2>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {pillar.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Koleksi Unggulan */}
      <section className="max-w-7xl mx-auto px-6 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Rekomendasi Akademik
            </span>
            <h2 className="font-serif text-3xl font-bold text-slate-900 mt-1">
              Koleksi Unggulan Terbaru
            </h2>
          </div>
          <Link
            href="/carikoleksi"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            Jelajahi Semua Koleksi →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS_DATA.slice(0, 4).map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className={`h-44 bg-gradient-to-br ${item.coverTheme} p-5 flex flex-col justify-between text-white relative`}>
                <span className="self-start px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-xs text-[10px] font-bold uppercase tracking-wider text-sky-200">
                  {item.type}
                </span>
                <h3 className="font-serif text-base font-bold leading-snug line-clamp-2">
                  {item.title}
                </h3>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-semibold text-slate-800">{item.author}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {item.subject} • {item.year}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                      item.available
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {item.available ? "Tersedia" : "Dipinjam"}
                  </span>
                  <Link
                    href={`/carikoleksi?q=${encodeURIComponent(item.title)}`}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800"
                  >
                    Buka Detail →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Berita & Agenda Terbaru */}
      <section className="max-w-7xl mx-auto px-6 pt-20">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Warta Perpustakaan
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Berita & Agenda Kegiatan
              </h2>
            </div>
            <Link href="/bantuan#berita" className="text-sm font-semibold text-blue-600 hover:underline">
              Lihat Semua Agenda →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS_DATA.map((news) => (
              <div key={news.id} className="p-6 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-blue-600">{news.category}</span>
                  <span className="text-slate-400">{news.date}</span>
                </div>
                <h3 className="font-bold text-base text-slate-900 leading-snug">
                  {news.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {news.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
