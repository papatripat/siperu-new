"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Building2,
  ArrowRight,
  MapPin,
  ChevronRight,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Card from "@/components/ui/Card";
import { roomCategories, mockRooms } from "@/lib/mockData";

function CategoryCard({ category }) {
  const roomCount =
    category.roomCount ??
    mockRooms.filter((r) => r.category === category.slug).length;
  const availableCount = mockRooms.filter(
    (r) => r.category === category.slug && r.available
  ).length;

  const isFakultas = ["fasilkom", "teknik", "fad", "feb", "hukum", "fp", "fisip", "fk"].includes(category.slug);
  const href = category.isCustom
    ? "/rooms/custom"
    : isFakultas
    ? `/rooms/fakultas/${category.slug}`
    : `/rooms/${category.slug}`;

  return (
    <Link href={href}>
      <Card
        padding="p-0"
        hover
        className="overflow-hidden group cursor-pointer h-full flex flex-col"
      >
        {/* Image */}
        <div className="relative h-36 sm:h-40 bg-gray-100 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-navy-950/20 to-transparent z-10" />
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Emoji icon badge */}
          <div className="absolute top-3 left-3 z-20">
            <span className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center text-lg shadow-sm">
              {category.icon}
            </span>
          </div>
          {/* Room count */}
          {category.roomCount !== null && (
            <div className="absolute bottom-3 right-3 z-20">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/90 text-navy-950 backdrop-blur-sm">
                <Building2 className="w-3 h-3" />
                {roomCount} ruangan
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="text-sm font-semibold text-navy-950 leading-snug">
              {category.name}
            </h3>
            <ChevronRight className="w-4 h-4 text-gray-300 shrink-0 mt-0.5 group-hover:text-navy-600 group-hover:translate-x-0.5 transition-all" />
          </div>
          <p className="text-xs text-gray-400 leading-relaxed mb-3 flex-1">
            {category.description}
          </p>

          {/* Bottom bar */}
          {!category.isCustom ? (
            <div className="flex items-center gap-3 pt-2 border-t border-gray-50">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-success-500" />
                <span className="text-[11px] text-gray-500">
                  {availableCount} tersedia
                </span>
              </div>
              {roomCount - availableCount > 0 && (
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-danger-400" />
                  <span className="text-[11px] text-gray-500">
                    {roomCount - availableCount} terpakai
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 pt-2 border-t border-gray-50">
              <MapPin className="w-3 h-3 text-yellow-500" />
              <span className="text-[11px] text-yellow-600 font-medium">
                Perlu upload foto lokasi
              </span>
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}

export default function RoomCatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = roomCategories.filter(
    (cat) =>
      !searchQuery ||
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fakultasCategories = filteredCategories.filter(
    (c) =>
      !["rektorat", "giri_loka", "custom"].includes(c.slug)
  );
  const specialCategories = filteredCategories.filter((c) =>
    ["rektorat", "giri_loka", "custom"].includes(c.slug)
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-2xl sm:text-3xl font-bold text-navy-950 mb-2">
              Katalog Ruangan
            </h1>
            <p className="text-gray-500">
              Pilih kategori untuk melihat ruangan yang tersedia
            </p>
          </div>

          {/* Search */}
          <div className="relative max-w-md mb-8 animate-slide-up">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari fakultas atau area..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 bg-white
                text-sm text-navy-950 placeholder:text-gray-400
                focus:border-navy-400 transition-all duration-200"
            />
          </div>

          {/* Fakultas Grid */}
          {fakultasCategories.length > 0 && (
            <section className="mb-10">
              <h2 className="text-base font-semibold text-navy-950 mb-4 flex items-center gap-2">
                <Building2 className="w-4.5 h-4.5 text-navy-600" />
                Fakultas
                <span className="text-xs text-gray-400 font-normal">
                  ({fakultasCategories.length})
                </span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {fakultasCategories.map((cat) => (
                  <CategoryCard key={cat.slug} category={cat} />
                ))}
              </div>
            </section>
          )}

          {/* Special Areas */}
          {specialCategories.length > 0 && (
            <section>
              <h2 className="text-base font-semibold text-navy-950 mb-4 flex items-center gap-2">
                <MapPin className="w-4.5 h-4.5 text-yellow-600" />
                Fasilitas Lainnya
                <span className="text-xs text-gray-400 font-normal">
                  ({specialCategories.length})
                </span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {specialCategories.map((cat) => (
                  <CategoryCard key={cat.slug} category={cat} />
                ))}
              </div>
            </section>
          )}

          {/* Empty state */}
          {filteredCategories.length === 0 && (
            <Card className="text-center py-12">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                <Search className="w-6 h-6 text-gray-400" />
              </div>
              <p className="text-sm text-gray-500">
                Tidak ada kategori yang cocok
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Coba kata kunci lain
              </p>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
