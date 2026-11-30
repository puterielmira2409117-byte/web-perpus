"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Berapa lama durasi peminjaman buku cetak untuk anggota aktif?",
    a: "Anggota dapat meminjam maksimal 3 eksemplar buku selama 14 hari kalender dan dapat diperpanjang 1 kali selama tidak sedang direservasi anggota lain.",
  },
  {
    q: "Bagaimana cara mengakses E-Journal dan Repositori dari luar kampus?",
    a: "Gunakan akun SSO institusi Anda pada menu login portal perpustakaan untuk terhubung otomatis ke basis data jurnal terlanggan.",
  },
  {
    q: "Apakah ruang baca komunal dan ruang diskusi kelompok perlu dipesan terlebih dahulu?",
    a: "Ruang baca komunal terbuka untuk seluruh pengunjung selama jam operasional, sedangkan ruang diskusi kedap suara (kapasitas 6–8 orang) dapat dipesan maksimal H-1.",
  },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">
      {/* Header Halaman (Wajib H1 sesuai Tugas 9) */}
      <section className="border-b border-[#14362B]/15 pb-8">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
          Profil & Infrastruktur
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#14362B] mt-2">
          Tentang Perpustakaan Digital
        </h1>
        <p className="text-[#1C2522]/75 mt-3 max-w-3xl leading-relaxed">
          Perpustakaan Digital hadir sebagai pusat ekosistem literasi akademik yang
          memadukan kenyamanan ruang fisik modern dengan kemudahan akses koleksi
          digital lintas disiplin ilmu.
        </p>
      </section>

      {/* Fasilitas & Jam Layanan */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-[#14362B]/10 shadow-sm space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#14362B]">
            Ruang & Fasilitas Utama
          </h2>
          <ul className="space-y-3 text-sm text-[#1C2522]/80">
            <li className="p-3.5 rounded-xl bg-[#FAF8F5]">
              <strong className="text-[#14362B] block">Lantai 1 — Area Sirkulasi & Ruang Baca Komunal</strong>
              Meja baca individu dengan pencahayaan hangat, stopkontak di tiap kursi,
              serta loker penitipan pintar.
            </li>
            <li className="p-3.5 rounded-xl bg-[#FAF8F5]">
              <strong className="text-[#14362B] block">Lantai 2 — Koleksi Referensi & Ruang Diskusi</strong>
              Koleksi buku teks utama, 6 bilik diskusi kolaboratif, serta terminal
              penelusuran katalog mandiri.
            </li>
            <li className="p-3.5 rounded-xl bg-[#FAF8F5]">
              <strong className="text-[#14362B] block">Lantai 3 — Zona Riset & Repositori Digital</strong>
              Area tenang khusus penulisan karya ilmiah, akses database jurnal
              internasional, dan klinik sitasi.
            </li>
          </ul>
        </div>

        <div className="bg-[#14362B] text-[#FAF8F5] p-8 rounded-2xl shadow-sm flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
              Jadwal Operasional
            </span>
            <h2 className="font-serif text-2xl font-bold mt-2">
              Jam Layanan Perpustakaan
            </h2>
            <p className="text-sm text-[#FAF8F5]/75 mt-2">
              Layanan katalog daring dan repositori digital dapat diakses 24 jam penuh
              setiap hari.
            </p>
          </div>

          <div className="space-y-3 text-sm border-t border-[#FAF8F5]/15 pt-5">
            <div className="flex justify-between">
              <span className="text-[#FAF8F5]/80">Senin – Kamis</span>
              <span className="font-semibold text-[#C5A059]">07.30 – 20.00 WIB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#FAF8F5]/80">Jumat</span>
              <span className="font-semibold text-[#C5A059]">07.30 – 19.00 WIB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#FAF8F5]/80">Sabtu</span>
              <span className="font-semibold text-[#C5A059]">08.00 – 15.00 WIB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#FAF8F5]/80">Minggu & Hari Libur</span>
              <span className="font-semibold text-[#FAF8F5]/60">Tutup (Akses Daring Aktif)</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-3xl">
        <h2 className="font-serif text-2xl font-bold text-[#14362B] mb-6">
          Pertanyaan yang Sering Diajukan (FAQ)
        </h2>
        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-xl border border-[#14362B]/15 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-[#14362B] hover:bg-[#FAF8F5]"
                >
                  <span>{item.q}</span>
                  <span className="text-[#C5A059] text-lg font-bold">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-4 text-sm text-[#1C2522]/80 leading-relaxed border-t border-slate-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}