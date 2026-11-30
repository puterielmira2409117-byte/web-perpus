"use client";

import { useState, Suspense, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { INITIAL_LOANS, COLLECTIONS_DATA } from "../../data/books.json";

function LayananContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "peminjaman";

  const [activeTab, setActiveTab] = useState(initialTab);
  const [loans, setLoans] = useState(INITIAL_LOANS);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [bebasPustakaReady, setBebasPustakaReady] = useState(false);

  const showAlert = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 6000);
  };

  const handleExtendLoan = (id: string) => {
    setLoans((prev) =>
      prev.map((loan) =>
        loan.id === id
          ? { ...loan, dueDate: "09 Des 2026", status: "Diperpanjang" }
          : loan
      )
    );
    showAlert(`[Simulasi Berhasil] Masa peminjaman kode ${id} berhasil diperpanjang 7 hari hingga 09 Des 2026.`);
  };

  const handleFormSubmit = (e: FormEvent, message: string) => {
    e.preventDefault();
    showAlert(`[Simulasi Berhasil] ${message}`);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Kategori 02 • Manajemen Sirkulasi & Anggota
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
          Layanan & Akun Perpustakaan
        </h1>
        <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
          Dikelompokkan menjadi tiga kluster utama (Sirkulasi, Akun, dan Administrasi)
          untuk memudahkan pengelolaan transaksi peminjaman dan kebutuhan akademik Anda.
        </p>
      </div>

      {feedback && (
        <div className="mb-8 p-4 rounded-2xl bg-blue-950 text-white border border-sky-400/50 flex items-center justify-between gap-4 shadow-lg">
          <p className="text-sm">{feedback}</p>
          <button type="button" onClick={() => setFeedback(null)} className="text-xs text-sky-300 font-bold">
            Tutup
          </button>
        </div>
      )}

      {/* 3 Chunks Visual Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {/* Chunk 1: Sirkulasi */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-3">
            Kluster 1 • Sirkulasi
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "peminjaman", label: "Peminjaman Buku" },
              { id: "perpanjangan", label: "Perpanjangan" },
              { id: "reservasi", label: "Reservasi Buku" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chunk 2: Akun */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-3">
            Kluster 2 • Akun Anggota
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "riwayat", label: "Riwayat & Denda" },
              { id: "pendaftaran", label: "Pendaftaran Anggota Baru" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chunk 3: Administrasi */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-3">
            Kluster 3 • Administrasi
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "bebas-pustaka", label: "Layanan Bebas Pustaka" },
              { id: "usulan", label: "Usulan Pengadaan Buku" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Konten Dinamis Berdasarkan Sub-Menu */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        {(activeTab === "peminjaman" || activeTab === "reservasi") && (
          <form
            onSubmit={(e) =>
              handleFormSubmit(
                e,
                activeTab === "peminjaman"
                  ? "Pengajuan peminjaman buku cetak berhasil diproses. Silakan ambil di Meja Sirkulasi Lt. 1."
                  : "Reservasi buku berhasil dicatat. Anda akan mendapat notifikasi saat buku dikembalikan."
              )
            }
            className="max-w-2xl space-y-5"
          >
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              {activeTab === "peminjaman"
                ? "Formulir Peminjaman Mandiri"
                : "Formulir Reservasi Antrean Buku"}
            </h2>
            <p className="text-sm text-slate-600">
              Pilih koleksi buku yang ingin {activeTab === "peminjaman" ? "dipinjam" : "direservasi"} menggunakan nomor anggota aktif Anda.
            </p>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Nomor Induk Anggota / NIM</label>
              <input type="text" defaultValue="240911708781" required className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Pilih Judul Koleksi</label>
              <select className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white">
                {(COLLECTIONS_DATA || []).map((b) => (
                  <option key={b.id} value={b.title}>
                    {b.title} ({b.available ? "Tersedia" : "Sedang Dipinjam"})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Tanggal Pengambilan</label>
              <input type="date" defaultValue="2026-12-01" required className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold">
              {activeTab === "peminjaman" ? "Konfirmasi Peminjaman" : "Simpan Reservasi"}
            </button>
          </form>
        )}

        {(activeTab === "perpanjangan" || activeTab === "riwayat") && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  {activeTab === "perpanjangan"
                    ? "Perpanjangan Masa Peminjaman"
                    : "Riwayat Peminjaman & Status Denda"}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Anggota: <strong>Puteri Elmira Nafizhah K. (240911708781)</strong>
                </p>
              </div>
              <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-800 text-xs font-bold">
                Total Denda Berjalan: Rp 6.000
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-3 px-4">Kode</th>
                    <th className="py-3 px-4">Judul Buku</th>
                    <th className="py-3 px-4">Tgl Pinjam</th>
                    <th className="py-3 px-4">Jatuh Tempo</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Denda</th>
                    <th className="py-3 px-4">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loans.map((loan) => (
                    <tr key={loan.id}>
                      <td className="py-3.5 px-4 font-mono text-xs">{loan.id}</td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900">{loan.bookTitle}</td>
                      <td className="py-3.5 px-4 text-slate-600">{loan.borrowDate}</td>
                      <td className="py-3.5 px-4 text-slate-600">{loan.dueDate}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            loan.status === "Terlambat"
                              ? "bg-rose-50 text-rose-700"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {loan.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold">
                        Rp {loan.fine.toLocaleString("id-ID")}
                      </td>
                      <td className="py-3.5 px-4">
                        {loan.status === "Aktif" ? (
                          <button
                            type="button"
                            onClick={() => handleExtendLoan(loan.id)}
                            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
                          >
                            Perpanjang (+7 Hari)
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">Tidak tersedia</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "pendaftaran" && (
          <form
            onSubmit={(e) =>
              handleFormSubmit(e, "Pendaftaran anggota baru berhasil dikirim. Kartu anggota digital aktif dalam 1x24 jam.")
            }
            className="max-w-2xl space-y-5"
          >
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Pendaftaran Anggota Perpustakaan Baru
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Lengkap</label>
                <input type="text" required placeholder="Nama sesuai identitas" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">NIM / NIP / NIK</label>
                <input type="text" required placeholder="Nomor identitas" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Program Studi / Instansi</label>
              <input type="text" required placeholder="Contoh: S1 Desain Komunikasi Visual / Sistem Informasi" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Aktif</label>
              <input type="email" required placeholder="nama@students.kampus.ac.id" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold">
              Daftar Anggota Sekarang
            </button>
          </form>
        )}

        {activeTab === "bebas-pustaka" && (
          <div className="max-w-2xl space-y-6">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Layanan Surat Keterangan Bebas Pustaka
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Layanan administrasi bagi mahasiswa tingkat akhir untuk memverifikasi
              bahwa seluruh tanggungan peminjaman buku telah selesai.
            </p>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
              <p><strong>Nama Mahasiswa:</strong> Puteri Elmira Nafizhah Kusumasari</p>
              <p><strong>NIM:</strong> 240911708781</p>
              <p><strong>Status Unggah E-Skripsi:</strong> <span className="text-emerald-600 font-semibold">Terverifikasi</span></p>
            </div>
            <button
              type="button"
              onClick={() => {
                setBebasPustakaReady(true);
                showAlert("[Simulasi Berhasil] Surat Keterangan Bebas Pustaka digital berhasil diterbitkan.");
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold"
            >
              Terbitkan Surat Bebas Pustaka
            </button>

            {bebasPustakaReady && (
              <div className="p-6 rounded-2xl border-2 border-blue-600 bg-blue-50/50 space-y-2">
                <span className="text-xs font-bold uppercase text-blue-700">Dokumen Digital Tervalidasi</span>
                <h3 className="font-serif text-lg font-bold text-slate-900">
                  SURAT KETERANGAN BEBAS PUSTAKA NO. 0871/BP/2026
                </h3>
                <p className="text-xs text-slate-700">
                  Diterangkan bahwa <strong>Puteri Elmira Nafizhah Kusumasari (240911708781)</strong> telah menyelesaikan seluruh kewajiban administrasi perpustakaan.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "usulan" && (
          <form
            onSubmit={(e) =>
              handleFormSubmit(e, "Usulan pengadaan buku baru telah diterima oleh tim akuisisi koleksi.")
            }
            className="max-w-2xl space-y-5"
          >
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Usulan Pengadaan Buku Baru
            </h2>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Judul Buku / Referensi yang Diusulkan</label>
              <input type="text" required placeholder="Masukkan judul lengkap buku" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Pengarang</label>
                <input type="text" required placeholder="Nama penulis" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Penerbit & Tahun</label>
                <input type="text" required placeholder="Contoh: O'Reilly, 2025" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
              </div>
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold">
              Kirim Usulan Pengadaan
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default function LayananPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Memuat layanan...</div>}>
      <LayananContent />
    </Suspense>
  );
}