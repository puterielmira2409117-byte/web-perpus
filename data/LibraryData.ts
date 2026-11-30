export type CollectionType =
  | "Buku Cetak"
  | "E-Book"
  | "E-Journal"
  | "E-Skripsi & Repositori"
  | "Local Content";

export interface CollectionItem {
  id: string;
  title: string;
  author: string;
  year: number;
  type: CollectionType;
  subject: string;
  isbnOrIssn: string;
  publisher: string;
  language: "Indonesia" | "Inggris";
  pages: number;
  available: boolean;
  location: string;
  coverTheme: string;
  abstract: string;
  sampleContent?: string[];
}

export interface ActiveLoan {
  id: string;
  bookTitle: string;
  borrowDate: string;
  dueDate: string;
  status: "Aktif" | "Diperpanjang" | "Terlambat";
  fine: number;
}

export const COLLECTIONS_DATA: CollectionItem[] = [
  {
    id: "col-01",
    title: "Arsitektur Informasi & Desain Pengalaman Pengguna Modern",
    author: "Dr. Ardiansyah Pratama, M.Kom.",
    year: 2025,
    type: "Buku Cetak",
    subject: "Teknologi & Desain",
    isbnOrIssn: "978-602-441-210-4",
    publisher: "Pustaka Cendekia Nusantara",
    language: "Indonesia",
    pages: 342,
    available: true,
    location: "Rak A-01 • Lantai 2",
    coverTheme: "from-blue-900 via-blue-800 to-indigo-900",
    abstract:
      "Kajian komprehensif mengenai penerapan hukum psikologi kognitif (Miller's Law, Hick's Law), teknik chunking, serta metode card sorting dalam merancang arsitektur informasi web.",
  },
  {
    id: "col-02",
    title: "Handbook of Digital Library Systems & Semantic Web",
    author: "Prof. Eleanor Vance & Dr. Marcus Chen",
    year: 2025,
    type: "E-Book",
    subject: "Sistem Informasi",
    isbnOrIssn: "978-3-031-44210-8",
    publisher: "Springer Academic Press",
    language: "Inggris",
    pages: 486,
    available: true,
    location: "Akses Daring 24 Jam (PDF/EPUB)",
    coverTheme: "from-sky-800 via-blue-900 to-slate-900",
    abstract:
      "Panduan mendalam pembangunan infrastruktur repositori digital modern, standar metadata Dublin Core, serta integrasi pencarian semantik.",
    sampleContent: [
      "BAB 1: Evolusi Arsitektur Perpustakaan Digital\n\nPerpustakaan digital modern berfungsi sebagai ekosistem pengetahuan interaktif yang menghubungkan peneliti dengan sumber primer secara instan.",
      "BAB 2: Prinsip Desain Berpusat pada Pengguna (UCD)\n\nStruktur navigasi yang efektif mengurangi beban kognitif pengguna melalui pengelompokan menu yang logis dan konsisten.",
    ],
  },
  {
    id: "col-03",
    title: "Evaluasi Kegunaan Antarmuka Portal Akademik Menggunakan Card Sorting",
    author: "Nadia Kusumawardhani, S.T., M.Sc.",
    year: 2024,
    type: "E-Journal",
    subject: "Interaksi Manusia & Komputer",
    isbnOrIssn: "ISSN 2549-8821",
    publisher: "Jurnal Sistem & Teknologi Informasi Indonesia",
    language: "Indonesia",
    pages: 18,
    available: true,
    location: "Open Access Journal • Vol. 12 No. 3",
    coverTheme: "from-indigo-900 via-blue-950 to-slate-900",
    abstract:
      "Penelitian empiris mengenai kesenjangan model mental antara pengelola perpustakaan dan mahasiswa dalam mengelompokkan layanan utama portal perpustakaan digital.",
  },
  {
    id: "col-04",
    title: "Rancang Bangun Sistem Informasi Sirkulasi Berbasis Next.js App Router",
    author: "Rizky Maulana Ramadhan",
    year: 2025,
    type: "E-Skripsi & Repositori",
    subject: "Rekayasa Perangkat Lunak",
    isbnOrIssn: "REP-UM-2025-0871",
    publisher: "Repositori Institusi",
    language: "Indonesia",
    pages: 124,
    available: true,
    location: "Repositori Tugas Akhir • Koleksi Digital",
    coverTheme: "from-blue-950 via-sky-900 to-blue-900",
    abstract:
      "Tugas akhir yang merancang arsitektur aplikasi web perpustakaan responsif dengan pemetaan routing terstruktur dan pengujian performa aksesibilitas.",
  },
  {
    id: "col-05",
    title: "Naskah Kuno & Sejarah Aksara Nusantara Pesisir Utara Jawa",
    author: "Dr. Ratna Sari Dewi, M.Hum.",
    year: 2024,
    type: "Local Content",
    subject: "Budaya & Sejarah Lokal",
    isbnOrIssn: "LC-2024-0092",
    publisher: "Pusat Dokumentasi Budaya Lokal",
    language: "Indonesia",
    pages: 276,
    available: true,
    location: "Ruang Koleksi Khusus • Lantai 3",
    coverTheme: "from-cyan-900 via-blue-950 to-slate-900",
    abstract:
      "Digitalisasi manuskrip bersejarah, arsip foto kolonial, serta kajian filologi mengenai perkembangan literasi masyarakat pesisir utara Jawa.",
  },
  {
    id: "col-06",
    title: "Pemodelan Matematika & Analisis Data untuk Sains Modern",
    author: "Prof. Hendra Wijaya, Ph.D.",
    year: 2023,
    type: "Buku Cetak",
    subject: "Sains & Matematika",
    isbnOrIssn: "978-602-298-771-9",
    publisher: "Penerbit Sains Akademika",
    language: "Indonesia",
    pages: 512,
    available: false,
    location: "Rak B-12 • Lantai 2",
    coverTheme: "from-slate-800 via-blue-950 to-indigo-950",
    abstract:
      "Buku ajar utama untuk pemodelan sistem dinamis, aljabar linear terapan, serta metode numerik menggunakan studi kasus komputasi ilmiah.",
  },
];

export const INITIAL_LOANS: ActiveLoan[] = [
  {
    id: "LN-2026-101",
    bookTitle: "Arsitektur Informasi & Desain Pengalaman Pengguna Modern",
    borrowDate: "18 Nov 2026",
    dueDate: "02 Des 2026",
    status: "Aktif",
    fine: 0,
  },
  {
    id: "LN-2026-089",
    bookTitle: "Pemodelan Matematika & Analisis Data untuk Sains Modern",
    borrowDate: "10 Nov 2026",
    dueDate: "24 Nov 2026",
    status: "Terlambat",
    fine: 6000,
  },
];

export const LIBRARIANS_DATA = [
  {
    name: "Dra. Ratih Kusumaningtyas, M.IP.",
    role: "Kepala Perpustakaan & Koordinator Koleksi",
    specialty: "Manajemen Pengetahuan & Kurasi Repositori",
    email: "ratih.pustaka@kampus.ac.id",
    initials: "RK",
  },
  {
    name: "Ahmad Fauzan Hidayat, S.IP., M.A.",
    role: "Pustakawan Layanan Referensi & Literasi",
    specialty: "Klinik Sitasi, E-Journal & Penelusuran Ilmiah",
    email: "fauzan.ref@kampus.ac.id",
    initials: "AF",
  },
  {
    name: "Siti Nurhaliza Putri, S.Kom.",
    role: "Pustakawan Sistem Informasi & Digitalisasi",
    specialty: "E-Skripsi, Local Content & Infrastruktur Digital",
    email: "nurhaliza.it@kampus.ac.id",
    initials: "SN",
  },
];

export const NEWS_DATA = [
  {
    id: "news-1",
    date: "28 Nov 2026",
    category: "Pelatihan Literasi",
    title: "Workshop Manajemen Referensi Zotero & Mendeley untuk Skripsi",
    summary:
      "Pelatihan intensif gratis bagi mahasiswa semester akhir dalam menyusun sitasi otomatis gaya APA 7th dan IEEE.",
    content:
      "Perpustakaan Digital mengundang seluruh mahasiswa untuk mengikuti pelatihan praktis penggunaan Zotero dan Mendeley mulai dari instalasi plugin pengolah kata hingga penyusunan daftar pustaka otomatis.",
  },
  {
    id: "news-2",
    date: "22 Nov 2026",
    category: "Koleksi Baru",
    title: "Penambahan 450 Judul E-Book Bidang Desain UI/UX & Sains Data",
    summary:
      "Koleksi buku elektronik terbitan tahun 2025–2026 kini sudah dapat dibaca langsung melalui fitur E-Book Reader.",
    content:
      "Seluruh judul terbaru dari penerbit akademik internasional dapat diakses penuh dari dalam maupun luar kampus menggunakan akun anggota aktif.",
  },
  {
    id: "news-3",
    date: "15 Nov 2026",
    category: "Layanan & Fasilitas",
    title: "Perpanjangan Jam Operasional Ruang Baca Selama Pekan Ujian",
    summary:
      "Ruang Baca Komunal Lantai 1 dan Zona Riset Lantai 3 dibuka hingga pukul 21.30 WIB pada hari kerja.",
    content:
      "Menyambut pekan evaluasi akhir semester, Perpustakaan Digital memperpanjang jam operasional layanan ruang baca serta menambah kuota reservasi bilik diskusi.",
  },
];

export const FAQ_DATA = [
  {
    question: "Berapa jumlah maksimal buku yang dapat dipinjam dan berapa lama durasinya?",
    answer:
      "Anggota aktif dapat meminjam maksimal 3 eksemplar buku cetak secara bersamaan dengan masa pinjam 14 hari kalender, serta dapat diperpanjang 1 kali (7 hari) secara daring.",
  },
  {
    question: "Bagaimana prosedur pengurusan Surat Bebas Pustaka untuk kelulusan?",
    answer:
      "Pastikan Anda tidak memiliki tanggungan peminjaman buku maupun denda keterlambatan, lalu ajukan penerbitan surat pada menu Layanan & Akun → Administrasi.",
  },
  {
    question: "Apakah E-Book dan E-Journal dapat diakses dari rumah?",
    answer:
      "Ya, seluruh koleksi digital (E-Book, E-Journal, E-Skripsi) dapat diakses 24 jam dari mana saja menggunakan Nomor Induk Anggota aktif Anda.",
  },
];