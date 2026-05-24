import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "SiPeRu — Sistem Peminjaman Ruangan UPN Veteran Jawa Timur",
  description:
    "Platform digital peminjaman ruangan dan manajemen birokrasi untuk civitas akademika UPN Veteran Jawa Timur. Booking ruangan tanpa ribet dengan alur persetujuan multi-tingkat.",
  keywords: [
    "peminjaman ruangan",
    "UPN Veteran Jawa Timur",
    "booking ruangan kampus",
    "sistem reservasi",
  ],
  authors: [{ name: "UPN Veteran Jawa Timur" }],
  icons: {
    icon: "/logo.webp",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
