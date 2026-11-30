import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-100/80 border-t border-blue-900 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Kolom Brand */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-sky-400 text-blue-950 flex items-center justify-center font-bold text-lg">
              P
            </div>
            <span className="font-serif text-xl font-bold text-white">
              PUSTAKA<span className="text-sky-400">DIGITAL</span>
            </span>
          </div>
          <p className="text-sm text-blue-200/75 leading-relaxed max-w-sm">
            Ekosistem perpustakaan akademik modern dengan arsitektur informasi
            terstruktur untuk mendukung riset, pembelajaran, dan literasi digital
            sivitas akademika.
          </p>
          <div className="text-xs text-blue-300/70 space-y-1 pt-2">
            <p>Gedung Perpustakaan Pusat • Jl. Akademika Raya No. 1</p>
            <p>Email: layanan@pustakadigital.ac.id • Telp: (0341) 551-312</p>
          </div>
        </div>

        {/* Kolom Koleksi & Layanan */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
            Koleksi & Sirkulasi
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/carikoleksi" className="hover:text-white transition">Katalog Utama</Link></li>
            <li><Link href="/carikoleksi?tab=E-Book" className="hover:text-white transition">E-Book & Reader</Link></li>
            <li><Link href="/carikoleksi?tab=E-Journal" className="hover:text-white transition">E-Journal</Link></li>
            <li><Link href="/carikoleksi?tab=E-Skripsi & Repositori" className="hover:text-white transition">E-Skripsi & Repositori</Link></li>
            <li><Link href="/layanan" className="hover:text-white transition">Peminjaman & Perpanjangan</Link></li>
          </ul>
        </div>

        {/* Kolom Panduan & Ruang */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
            Literasi & Fasilitas
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/panduan#sitasi" className="hover:text-white transition">Panduan Sitasi</Link></li>
            <li><Link href="/panduan#penelusuran" className="hover:text-white transition">Penelusuran Informasi</Link></li>
            <li><Link href="/ruang#jam" className="hover:text-white transition">Jam Layanan</Link></li>
            <li><Link href="/ruang#reservasi-ruang" className="hover:text-white transition">Reservasi Ruang Baca</Link></li>
            <li><Link href="/ruang#denah" className="hover:text-white transition">Denah & Fasilitas</Link></li>
          </ul>
        </div>

        {/* Kolom Bantuan */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
            Bantuan & Informasi
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/layanan?tab=bebas-pustaka" className="hover:text-white transition">Layanan Bebas Pustaka</Link></li>
            <li><Link href="/layanan?tab=pendaftaran" className="hover:text-white transition">Pendaftaran Anggota</Link></li>
            <li><Link href="/bantuan#kontak" className="hover:text-white transition">Tanya Pustakawan</Link></li>
            <li><Link href="/bantuan#pustakawan" className="hover:text-white transition">Profil Pustakawan</Link></li>
            <li><Link href="/bantuan#faq" className="hover:text-white transition">FAQ / Bantuan</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-blue-900/80 py-6 px-6 text-center text-xs text-blue-300/60">
        © Perpustakaan Digital — Desain User Interface & Arsitektur Informasi.
      </div>
    </footer>
  );
}
