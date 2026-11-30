import Link from "next/link";
import { BOOKS_DATA } from "../data/books";

export default function HomePage() {
  const featuredBooks = BOOKS_DATA.slice(0, 3);

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-[#14362B] text-[#FAF8F5] py-20 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#C5A059] text-xs font-semibold tracking-wider uppercase">
              Portal Pengetahuan & Literasi Modern
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight text-[#FAF8F5]">
              Menjelajahi Khazanah Ilmu dalam Satu Ruang Digital Terpadu
            </h1>
            <p className="text-base sm:text-lg text-[#FAF8F5]/80 leading-relaxed max-w-2xl">
              Akses katalog koleksi buku teks, referensi akademik, repositori karya
              ilmiah, serta layanan reservasi ruang baca secara cepat dan terstruktur.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/carikoleksi"
                className="bg-[#C5A059] text-[#14362B] hover:bg-[#d8b46c] px-7 py-3.5 rounded-xl font-semibold text-sm transition shadow-lg"
              >
                Eksplorasi Katalog Koleksi
              </Link>
              <Link
                href="/bantuan&tentang"
                className="bg-transparent border border-[#FAF8F5]/30 hover:border-[#C5A059] text-[#FAF8F5] px-7 py-3.5 rounded-xl font-medium text-sm transition"
              >
                Fasilitas & Jam Layanan
              </Link>
            </div>
          </div>

          {/* Kartu Statistik Institusi */}
          <div className="lg:col-span-5">
            <div className="bg-[#1B4332] border border-[#C5A059]/30 rounded-2xl p-8 shadow-xl space-y-6">
              <div className="border-b border-[#FAF8F5]/10 pb-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-semibold">
                  Ikhtisar Koleksi
                </p>
                <h2 className="font-serif text-2xl font-bold mt-1">
                  Sumber Daya Terkurasi
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="font-serif text-3xl font-bold text-[#C5A059]">24.500+</p>
                  <p className="text-xs text-[#FAF8F5]/75 mt-1">Judul Buku & Monograf</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-[#C5A059]">8.200+</p>
                  <p className="text-xs text-[#FAF8F5]/75 mt-1">E-Journal & Repositori</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-[#C5A059]">350</p>
                  <p className="text-xs text-[#FAF8F5]/75 mt-1">Kapasitas Ruang Baca</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-[#C5A059]">07.30</p>
                  <p className="text-xs text-[#FAF8F5]/75 mt-1">Buka Setiap Hari Kerja</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Akses Cepat Layanan (Chunking - 3 Pilar Utama) */}
      <section className="max-w-6xl mx-auto px-6 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/catalog"
            className="bg-white p-7 rounded-2xl border border-[#14362B]/10 shadow-sm hover:shadow-md hover:border-[#C5A059] transition group"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              01 • Sirkulasi
            </span>
            <h2 className="font-serif text-xl font-bold text-[#14362B] mt-2 group-hover:text-[#245947]">
              Peminjaman & Katalog
            </h2>
            <p className="text-sm text-[#1C2522]/75 mt-2 leading-relaxed">
              Cek ketersediaan rak secara langsung, filter berdasarkan bidang ilmu,
              dan ajukan simulasi peminjaman buku.
            </p>
          </Link>

          <Link
            href="/about"
            className="bg-white p-7 rounded-2xl border border-[#14362B]/10 shadow-sm hover:shadow-md hover:border-[#C5A059] transition group"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              02 • Ruang & Literasi
            </span>
            <h2 className="font-serif text-xl font-bold text-[#14362B] mt-2 group-hover:text-[#245947]">
              Ruang Baca & Panduan
            </h2>
            <p className="text-sm text-[#1C2522]/75 mt-2 leading-relaxed">
              Pelajari panduan sitasi ilmiah, jadwal pelatihan literasi informasi,
              serta tata tertib ruang baca komunal.
            </p>
          </Link>

          <Link
            href="/contact"
            className="bg-white p-7 rounded-2xl border border-[#14362B]/10 shadow-sm hover:shadow-md hover:border-[#C5A059] transition group"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              03 • Bantuan Akademik
            </span>
            <h2 className="font-serif text-xl font-bold text-[#14362B] mt-2 group-hover:text-[#245947]">
              Konsultasi Pustakawan
            </h2>
            <p className="text-sm text-[#1C2522]/75 mt-2 leading-relaxed">
              Butuh bantuan penelusuran referensi atau ingin mengusulkan pengadaan
              buku baru? Hubungi tim kami.
            </p>
          </Link>
        </div>
      </section>

      {/* Koleksi Buku Unggulan */}
      <section className="max-w-6xl mx-auto px-6 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C5A059]">
              Pilihan Kurator
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#14362B] mt-1">
              Koleksi Unggulan Terbaru
            </h2>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-semibold text-[#14362B] hover:text-[#C5A059] transition"
          >
            Lihat Semua Koleksi →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredBooks.map((book) => (
            <article
              key={book.id}
              className="bg-white rounded-2xl border border-[#14362B]/10 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              {/* Sampul Buku Tipografis Elegan */}
              <div
                className={`h-48 bg-gradient-to-br ${book.coverGradient} p-6 flex flex-col justify-between text-[#FAF8F5]`}
              >
                <span className="text-[11px] uppercase tracking-widest text-[#C5A059] font-semibold">
                  {book.category}
                </span>
                <h3 className="font-serif text-lg font-bold leading-snug line-clamp-2">
                  {book.title}
                </h3>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-sm font-medium text-[#14362B]">{book.author}</p>
                  <p className="text-xs text-[#1C2522]/60 mt-1">
                    {book.publisher} • {book.year}
                  </p>
                  <p className="text-sm text-[#1C2522]/75 mt-3 line-clamp-3 leading-relaxed">
                    {book.abstract}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      book.available
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {book.available ? "Tersedia di Rak" : "Sedang Dipinjam"}
                  </span>
                  <Link
                    href="/catalog"
                    className="text-xs font-bold text-[#14362B] hover:text-[#C5A059] transition"
                  >
                    Detail →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}