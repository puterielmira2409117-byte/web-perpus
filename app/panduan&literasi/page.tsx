"use client";

import { useState } from "react";

const CITATION_STYLES = {
  "APA 7th":
    "Norman, D. A. (2013). The design of everyday things (Revised and expanded ed.). Basic Books.",
  IEEE:
    '[1] D. A. Norman, The Design of Everyday Things, Rev. ed. New York, NY, USA: Basic Books, 2013.',
  Chicago:
    "Norman, Donald A. The Design of Everyday Things. Revised and expanded ed. New York: Basic Books, 2013.",
};

export default function PanduanPage() {
  const [selectedStyle, setSelectedStyle] = useState<keyof typeof CITATION_STYLES>("APA 7th");
  const [copied, setCopied] = useState(false);
  const [registeredWorkshop, setRegisteredWorkshop] = useState<string | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(CITATION_STYLES[selectedStyle]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Kategori 03 • Edukasi & Klinik Ilmiah
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
          Panduan & Literasi Informasi
        </h1>
        <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
          Tingkatkan kualitas penulisan karya ilmiah Anda melalui panduan format
          sitasi standar, strategi penelusuran database jurnal, dan kelas literasi.
        </p>
      </div>

      {/* 3.1 Panduan Sitasi */}
      <section id="sitasi" className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase">3.1 • Standar Penulisan</span>
          <h2 className="font-serif text-2xl font-bold text-slate-900 mt-1">
            Panduan Format Sitasi Ilmiah
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {(Object.keys(CITATION_STYLES) as Array<keyof typeof CITATION_STYLES>).map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => setSelectedStyle(style)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                selectedStyle === style
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-blue-50"
              }`}
            >
              Gaya {style}
            </button>
          ))}
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 text-sky-100 font-mono text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p>{CITATION_STYLES[selectedStyle]}</p>
          <button
            type="button"
            onClick={handleCopy}
            className="self-start sm:self-center shrink-0 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-sans text-xs font-bold"
          >
            {copied ? "Tersalin!" : "Salin Contoh Sitasi"}
          </button>
        </div>
      </section>

      {/* 3.2 Panduan Penelusuran Informasi */}
      <section id="penelusuran" className="space-y-6">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase">3.2 • Strategi Pencarian</span>
          <h2 className="font-serif text-2xl font-bold text-slate-900 mt-1">
            Panduan Penelusuran Informasi (Boolean Logic)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
            <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 font-mono text-xs font-bold">
              OPERATOR AND
            </span>
            <h3 className="font-bold text-base text-slate-900 pt-1">Mempersempit Hasil</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Gunakan <strong>AND</strong> untuk mencari dokumen yang memuat kedua kata kunci sekaligus. Contoh: <code className="text-blue-700">&quot;User Interface&quot; AND &quot;Digital Library&quot;</code>.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
            <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 font-mono text-xs font-bold">
              OPERATOR OR
            </span>
            <h3 className="font-bold text-base text-slate-900 pt-1">Memperluas Sinonim</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Gunakan <strong>OR</strong> untuk mencari salah satu dari beberapa istilah serupa. Contoh: <code className="text-blue-700">&quot;Card Sorting&quot; OR &quot;Information Architecture&quot;</code>.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
            <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 font-mono text-xs font-bold">
              TANDA KUTIP &quot;...&quot;
            </span>
            <h3 className="font-bold text-base text-slate-900 pt-1">Pencarian Frasa Eksak</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Apit frasa dengan tanda kutip ganda agar mesin pencari hanya menampilkan urutan kata yang persis sama.
            </p>
          </div>
        </div>
      </section>

      {/* 3.3 Pelatihan Literasi Informasi */}
      <section id="pelatihan" className="bg-gradient-to-br from-blue-950 to-blue-900 text-white p-8 sm:p-10 rounded-3xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-sky-300 uppercase">3.3 • Jadwal Kelas</span>
            <h2 className="font-serif text-2xl font-bold mt-1">
              Pelatihan Literasi Informasi Bulanan
            </h2>
          </div>
          {registeredWorkshop && (
            <span className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-semibold">
              Terdaftar: {registeredWorkshop}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: "Kelas Manajemen Sitasi Zotero & Mendeley",
              schedule: "Setiap Rabu • 13.00 – 15.00 WIB • Lab Literasi Lt. 3",
            },
            {
              title: "Strategi Menembus Jurnal Nasional Terakreditasi SINTA",
              schedule: "Setiap Jumat • 09.00 – 11.00 WIB • Ruang Seminar Lt. 2",
            },
          ].map((cls) => (
            <div key={cls.title} className="bg-white/10 border border-white/15 p-6 rounded-2xl flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-bold text-base">{cls.title}</h3>
                <p className="text-xs text-blue-200 mt-1">{cls.schedule}</p>
              </div>
              <button
                type="button"
                onClick={() => setRegisteredWorkshop(cls.title)}
                className="self-start px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-blue-950 text-xs font-bold transition"
              >
                Daftar Peserta (Simulasi)
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}