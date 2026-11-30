import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0F2920] text-[#FAF8F5]/85 border-t border-[#C5A059]/30 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h2 className="font-serif text-xl font-bold text-[#FAF8F5] mb-3">
            Perpustakaan Digital
          </h2>
          <p className="text-sm text-[#FAF8F5]/75 leading-relaxed">
            Pusat sumber daya informasi, literasi akademik, dan repositori ilmiah
            yang dirancang untuk mendukung kegiatan belajar, riset, dan inovasi.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059] mb-4">
            Peta Situs
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-[#C5A059] transition">
                Beranda Utama
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="hover:text-[#C5A059] transition">
                Katalog Koleksi & Sirkulasi
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#C5A059] transition">
                Profil, Jam Layanan & FAQ
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#C5A059] transition">
                Tanya Pustakawan & Usulan Buku
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059] mb-4">
            Jam Layanan & Kontak
          </h3>
          <ul className="space-y-2 text-sm text-[#FAF8F5]/75">
            <li>Senin – Jumat: 07.30 – 20.00 WIB</li>
            <li>Sabtu: 08.00 – 15.00 WIB</li>
            <li>Email: layanan@pustakadigital.ac.id</li>
            <li>Gedung Perpustakaan Pusat, Lantai 1–3</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#FAF8F5]/10 py-5 px-6 text-center text-xs text-[#FAF8F5]/60">
        © {new Date().getFullYear()} Sistem Informasi Perpustakaan Digital. Seluruh Hak Cipta Dilindungi.
      </div>
    </footer>
  );
}