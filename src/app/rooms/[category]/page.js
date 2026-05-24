"use client";

import { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Users, Monitor, Wind, Wifi, Coffee, ChevronDown, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { roomCategories, mockRooms } from "@/lib/mockData";

export default function GenericCategoryRoomPage({ params }) {
  const router = useRouter();
  const { category: categorySlug } = use(params);

  // Redirect custom to its own page
  if (categorySlug === "custom") {
    router.push("/rooms/custom");
    return null;
  }

  const category = roomCategories.find((c) => c.slug === categorySlug);
  const rooms = mockRooms.filter((r) => r.category === categorySlug);

  const [capacityFilter, setCapacityFilter] = useState("all");
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [isCapacityOpen, setIsCapacityOpen] = useState(false);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-900">Kategori tidak ditemukan</h1>
          <Link href="/rooms" className="text-blue-600 hover:underline mt-4 inline-block">
            Kembali ke Katalog
          </Link>
        </div>
      </div>
    );
  }

  const toggleAmenity = (amenity) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities(selectedAmenities.filter((a) => a !== amenity));
    } else {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const filteredRooms = rooms.filter((room) => {
    // Capacity filter
    if (capacityFilter === "small" && room.capacity > 30) return false;
    if (capacityFilter === "medium" && (room.capacity <= 30 || room.capacity > 100)) return false;
    if (capacityFilter === "large" && room.capacity <= 100) return false;

    // Amenities filter
    if (selectedAmenities.length > 0) {
      const hasAllAmenities = selectedAmenities.every((amenity) => room.amenities.includes(amenity));
      if (!hasAllAmenities) return false;
    }

    return true;
  });

  const amenitiesList = [
    { id: "projector", label: "Proyektor", icon: Monitor },
    { id: "ac", label: "AC", icon: Wind },
    { id: "wifi", label: "WiFi", icon: Wifi },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Back Button */}
          <div className="mb-6">
            <Link
              href="/rooms"
              className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-navy-700 transition-colors mb-4"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Kembali ke Katalog
            </Link>
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-3xl border border-gray-100 overflow-hidden">
                {category.image ? (
                  <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
                ) : (
                  category.icon
                )}
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-navy-950">
                  {category.name}
                </h1>
                <p className="text-gray-500">{category.description}</p>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              {/* Capacity Dropdown */}
              <div className="relative">
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  Kapasitas Ruangan
                </label>
                <button
                  onClick={() => setIsCapacityOpen(!isCapacityOpen)}
                  className="w-full sm:w-48 flex items-center justify-between px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                >
                  <span className="font-medium text-gray-700">
                    {capacityFilter === "all" && "Semua Kapasitas"}
                    {capacityFilter === "small" && "Kecil (≤ 30)"}
                    {capacityFilter === "medium" && "Sedang (31 - 100)"}
                    {capacityFilter === "large" && "Besar (> 100)"}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isCapacityOpen ? "rotate-180" : ""}`} />
                </button>

                {isCapacityOpen && (
                  <div className="absolute z-10 w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-lg py-1">
                    {[
                      { id: "all", label: "Semua Kapasitas" },
                      { id: "small", label: "Kecil (≤ 30)" },
                      { id: "medium", label: "Sedang (31 - 100)" },
                      { id: "large", label: "Besar (> 100)" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          setCapacityFilter(opt.id);
                          setIsCapacityOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-gray-50 transition-colors ${
                          capacityFilter === opt.id ? "text-blue-600 font-medium bg-blue-50/50" : "text-gray-700"
                        }`}
                      >
                        {opt.label}
                        {capacityFilter === opt.id && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Amenity Pills */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 sm:mb-2">
                  Fasilitas
                </label>
                <div className="flex flex-wrap gap-2">
                  {amenitiesList.map((amenity) => {
                    const isSelected = selectedAmenities.includes(amenity.id);
                    const Icon = amenity.icon;
                    return (
                      <button
                        key={amenity.id}
                        onClick={() => toggleAmenity(amenity.id)}
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                          isSelected
                            ? "bg-blue-50 border-blue-200 text-blue-700 shadow-sm"
                            : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300"
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 mr-1.5 ${isSelected ? "text-blue-600" : "text-gray-400"}`} />
                        {amenity.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Rooms Grid (Strict 2-Column Mobile) */}
          {filteredRooms.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {filteredRooms.map((room) => (
                <Link href={`/booking/form?roomId=${room.id}`} key={room.id} className="group flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 overflow-hidden">
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                    {room.image ? (
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <Monitor className="w-8 h-8 opacity-50" />
                      </div>
                    )}
                    
                    {/* Availability Badge */}
                    <div className="absolute top-3 right-3">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium backdrop-blur-md ${
                        room.available 
                          ? "bg-green-100/90 text-green-700 border border-green-200/50" 
                          : "bg-red-100/90 text-red-700 border border-red-200/50"
                      }`}>
                        {room.available ? "Tersedia" : "Terpakai"}
                      </span>
                    </div>

                    {/* Type Badge */}
                    <div className="absolute bottom-3 left-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-lg text-[10px] sm:text-xs font-medium bg-black/60 text-white backdrop-blur-md">
                        {room.type}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-3 sm:p-4 flex-1 flex flex-col">
                    <h3 className="text-sm sm:text-base font-bold text-navy-950 mb-1 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {room.name}
                    </h3>
                    <p className="text-xs text-gray-500 mb-3 flex items-center">
                      <span className="truncate">{room.building}</span>
                      <span className="mx-1.5 w-1 h-1 rounded-full bg-gray-300 flex-shrink-0"></span>
                      <span className="flex-shrink-0">{room.floor}</span>
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center text-gray-600">
                        <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 text-gray-400" />
                        <span className="text-xs sm:text-sm font-medium">{room.capacity}</span>
                      </div>
                      
                      {/* Amenities Mini Icons */}
                      <div className="flex -space-x-1">
                        {room.amenities.slice(0, 3).map((amenity, idx) => {
                          let Icon = Monitor;
                          if (amenity === "ac") Icon = Wind;
                          if (amenity === "wifi") Icon = Wifi;
                          if (amenity === "power_outlet") Icon = Coffee;

                          return (
                            <div key={idx} className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-50 border-2 border-white flex items-center justify-center text-gray-500">
                              <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            </div>
                          );
                        })}
                        {room.amenities.length > 3 && (
                          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] font-medium text-gray-600">
                            +{room.amenities.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Monitor className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-1">Tidak ada ruangan</h3>
              <p className="text-gray-500">
                Tidak ada ruangan yang sesuai dengan filter Anda.
              </p>
              <button
                onClick={() => {
                  setCapacityFilter("all");
                  setSelectedAmenities([]);
                }}
                className="mt-6 px-4 py-2 bg-blue-50 text-blue-600 font-medium rounded-xl hover:bg-blue-100 transition-colors"
              >
                Hapus Filter
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
