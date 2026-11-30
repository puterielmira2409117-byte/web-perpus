import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* Navbar Sederhana */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-blue-600">
            PerpusDigital
          </Link>
          <nav className="flex gap-6 text-sm font-medium text-slate-600">
            <Link href="/" className="text-blue-600">
              Beranda
            </Link>
            <Link href="/catalog" className="hover:text-blue-600 transition">
              Katalog
            </Link>
            <Link href="/about" className="hover:text-blue-600 transition">
              Tentang
            </Link>
            <Link href="/contact" className="hover:text-blue-600 transition">
              Kontak
            </Link>
          </nav>
        </div>
      </header>

      {/* Bagian Utama (Hero Section) */}
      <main className="flex-1 max-w-5xl mx-auto px-6 py-16 flex flex-col justify-center">
        <div className="max-w-2xl">
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            Portal Perpustakaan Digital
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Jelajahi Koleksi Buku Digital dalam Satu Genggaman
          </h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Selamat datang di sistem informasi perpustakaan digital. Temukan
            referensi buku pelajaran, jurnal ilmiah, dan koleksi bacaan pilihan
            dengan mudah.
          </p>

          {/* Tombol Aksi */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/catalog"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Lihat Katalog Buku
            </Link>
            <Link
              href="/about"
              className="bg-white text-slate-700 border border-slate-300 px-6 py-3 rounded-lg font-medium hover:bg-slate-100 transition"
            >
              Tentang Perpustakaan
            </Link>
          </div>
        </div>

        {/* Ringkasan Fitur (3 Kartu) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="font-bold text-lg mb-2 text-slate-900">
              Koleksi Terstruktur
            </h2>
            <p className="text-sm text-slate-600">
              Pencarian koleksi buku teks, modul kuliah, hingga literatur umum
              yang tertata rapi.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="font-bold text-lg mb-2 text-slate-900">
              Akses Fleksibel
            </h2>
            <p className="text-sm text-slate-600">
              Telusuri ketersediaan katalog kapan saja langsung melalui peramban
              perangkatmu.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="font-bold text-lg mb-2 text-slate-900">
              Layanan Pustakawan
            </h2>
            <p className="text-sm text-slate-600">
              Butuh bantuan mencari referensi? Hubungi tim kami melalui halaman
              kontak.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Perpustakaan Digital. Dibangun dengan Next.js.
      </footer>
    </div>
  );
}