export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  category: "Teknologi & Desain" | "Sains & Matematika" | "Sastra & Humaniora" | "Ekonomi & Bisnis";
  isbn: string;
  publisher: string;
  pages: number;
  available: boolean;
  location: string;
  coverGradient: string;
  abstract: string;
}

export const BOOKS_DATA: Book[] = [
  {
    id: "bk-001",
    title: "Arsitektur Informasi & Desain Antarmuka Modern",
    author: "Dr. Ardiansyah Pratama, M.Kom.",
    year: 2025,
    category: "Teknologi & Desain",
    isbn: "978-602-441-210-4",
    publisher: "Pustaka Cendekia Nusantara",
    pages: 342,
    available: true,
    location: "Rak A-01 (Lantai 2)",
    coverGradient: "from-[#14362B] to-[#245947]",
    abstract:
      "Membahas prinsip fundamental arsitektur informasi, pemetaan navigasi berbasis kognitif manusia, serta penerapan sistem desain responsif pada aplikasi web modern.",
  },
  {
    id: "bk-002",
    title: "Rekayasa Perangkat Lunak Berbasis Web Skala Institusi",
    author: "Nadia Kusumawardhani, S.T., M.Sc.",
    year: 2024,
    category: "Teknologi & Desain",
    isbn: "978-623-118-094-2",
    publisher: "Informatika Akademika",
    pages: 418,
    available: true,
    location: "Rak A-03 (Lantai 2)",
    coverGradient: "from-[#1B4332] to-[#0F2920]",
    abstract:
      "Panduan komprehensif membangun arsitektur aplikasi web modern menggunakan pendekatan modular, server-side rendering, dan standar aksesibilitas global.",
  },
  {
    id: "bk-003",
    title: "Kalkulus Lanjut & Pemodelan Sistem Dinamis",
    author: "Prof. Hendra Wijaya, Ph.D.",
    year: 2023,
    category: "Sains & Matematika",
    isbn: "978-602-298-771-9",
    publisher: "Penerbit Sains Indonesia",
    pages: 512,
    available: false,
    location: "Rak B-12 (Lantai 2)",
    coverGradient: "from-[#2D3A3A] to-[#14362B]",
    abstract:
      "Kajian mendalam mengenai persamaan diferensial, analisis vektor, dan penerapannya dalam pemodelan fenomena fisika serta komputasi ilmiah.",
  },
  {
    id: "bk-004",
    title: "Sejarah Literasi & Transformasi Perpustakaan Dunia",
    author: "Dr. Ratna Sari Dewi, M.Hum.",
    year: 2024,
    category: "Sastra & Humaniora",
    isbn: "978-602-881-532-1",
    publisher: "Balai Kajian Humaniora",
    pages: 288,
    available: true,
    location: "Rak C-04 (Lantai 1)",
    coverGradient: "from-[#3D2C1E] to-[#1F2E28]",
    abstract:
      "Menelusuri evolusi pusat pengetahuan manusia dari perpustakaan klasik Iskandariah hingga ekosistem repositori digital terbuka di abad ke-21.",
  },
  {
    id: "bk-005",
    title: "Ekonomi Digital & Tata Kelola Inovasi Berkelanjutan",
    author: "Dr. Bima Sakti Nugroho, M.E.",
    year: 2025,
    category: "Ekonomi & Bisnis",
    isbn: "978-623-550-119-8",
    publisher: "Mitra Ekonomi Press",
    pages: 364,
    available: true,
    location: "Rak D-07 (Lantai 1)",
    coverGradient: "from-[#14362B] to-[#3B4D3B]",
    abstract:
      "Analisis transformasi model bisnis berbasis platform digital, ekonomi pengetahuan, dan strategi pengambilan keputusan berbasis data.",
  },
  {
    id: "bk-006",
    title: "Filosofi Tipografi & Estetika Visual Editorial",
    author: "Clarissa Putri Mahardika, M.Ds.",
    year: 2023,
    category: "Sastra & Humaniora",
    isbn: "978-602-712-409-5",
    publisher: "Studio Grafis Nusantara",
    pages: 256,
    available: true,
    location: "Rak C-09 (Lantai 1)",
    coverGradient: "from-[#233D34] to-[#11241E]",
    abstract:
      "Eksplorasi proporsi ruang kosong (whitespace), hierarki visual, dan pemilihan jenis huruf untuk meningkatkan keterbacaan publikasi ilmiah dan digital.",
  },
];