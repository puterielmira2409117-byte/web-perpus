import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Perpustakaan Digital | Portal Literasi & Repositori Akademik",
  description:
    "Sistem informasi katalog perpustakaan digital, layanan sirkulasi, panduan literasi, dan konsultasi pustakawan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C2522] antialiased selection:bg-[#C5A059]/30">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}