import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-10 h-10">
                <Image
                  src="/logo.webp"
                  alt="Logo UPN Veteran Jawa Timur"
                  fill
                  className="object-contain"
                  sizes="40px"
                />
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-tight">
                  SiPeRu
                </p>
                <p className="text-xs text-navy-400 leading-tight">
                  Sistem Peminjaman Ruangan
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-navy-400">
              Platform digital peminjaman ruangan untuk civitas akademika
              UPN &ldquo;Veteran&rdquo; Jawa Timur.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              Tautan Cepat
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/rooms", label: "Katalog Ruangan" },
                { href: "/booking/form", label: "Ajukan Peminjaman" },
                { href: "/dashboard/mahasiswa", label: "Dashboard" },
                { href: "/login", label: "Masuk" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-400 hover:text-yellow-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Bantuan</h4>
            <ul className="space-y-2.5">
              {[
                "Panduan Peminjaman",
                "FAQ",
                "Syarat & Ketentuan",
                "Kebijakan Privasi",
              ].map((text) => (
                <li key={text}>
                  <span className="text-sm text-navy-400 hover:text-yellow-400 transition-colors cursor-pointer">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-yellow-500" />
                <span>
                  Jl. Rungkut Madya, Gunung Anyar, Surabaya 60294
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Phone className="w-4 h-4 shrink-0 text-yellow-500" />
                <span>(031) 8706369</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Mail className="w-4 h-4 shrink-0 text-yellow-500" />
                <span>siperu@upnjatim.ac.id</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-navy-800">
          <p className="text-xs text-navy-500 text-center">
            © {new Date().getFullYear()} UPN &ldquo;Veteran&rdquo; Jawa Timur.
            Hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
