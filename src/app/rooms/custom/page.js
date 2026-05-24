"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  MapPin,
  Camera,
  Upload,
  X,
  FileText,
  ImageIcon,
  Send,
  CheckCircle2,
  ArrowLeft,
  Info,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input, { Textarea } from "@/components/ui/Input";

function LocationPhotoUploader({ onPhotosChange }) {
  const [dragActive, setDragActive] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState("");

  const handleFiles = (files) => {
    setError("");
    const newPhotos = [];

    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        setError("Hanya file gambar yang diperbolehkan (JPG, PNG, WEBP)");
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError(`File "${file.name}" melebihi batas 10MB`);
        continue;
      }
      newPhotos.push({
        file,
        preview: URL.createObjectURL(file),
      });
    }

    const updated = [...photos, ...newPhotos];
    setPhotos(updated);
    onPhotosChange?.(updated);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFiles(Array.from(e.dataTransfer.files));
  };

  const handleInputChange = (e) => {
    handleFiles(Array.from(e.target.files));
  };

  const removePhoto = (index) => {
    const updated = photos.filter((_, i) => i !== index);
    setPhotos(updated);
    onPhotosChange?.(updated);
  };

  return (
    <div className="space-y-3">
      {/* Photo grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {photos.map((photo, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] rounded-xl overflow-hidden group animate-scale-in"
            >
              <img
                src={photo.preview}
                alt={`Foto lokasi ${i + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200" />
              <button
                type="button"
                onClick={() => removePhoto(i)}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-danger-500 text-white
                  flex items-center justify-center opacity-0 group-hover:opacity-100
                  transition-opacity duration-200 hover:bg-danger-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
              <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/50 text-white text-[10px] font-medium">
                Foto {i + 1}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`
          relative flex flex-col items-center justify-center
          rounded-xl border-2 border-dashed p-8
          transition-all duration-200 cursor-pointer
          ${
            dragActive
              ? "border-yellow-400 bg-yellow-50"
              : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-white"
          }
        `}
      >
        <input
          type="file"
          accept="image/*"
          multiple
          capture="environment"
          onChange={handleInputChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="flex items-center gap-3 mb-3">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center
              ${dragActive ? "bg-yellow-100" : "bg-gray-100"}`}
          >
            <Camera
              className={`w-5 h-5 ${
                dragActive ? "text-yellow-600" : "text-gray-400"
              }`}
            />
          </div>
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center
              ${dragActive ? "bg-yellow-100" : "bg-gray-100"}`}
          >
            <Upload
              className={`w-5 h-5 ${
                dragActive ? "text-yellow-600" : "text-gray-400"
              }`}
            />
          </div>
        </div>

        <p className="text-sm font-medium text-gray-700 mb-1 text-center">
          {dragActive
            ? "Lepaskan foto di sini"
            : "Ambil foto atau upload gambar lokasi"}
        </p>
        <p className="text-xs text-gray-400 text-center">
          Seret & lepas, klik untuk memilih, atau{" "}
          <span className="text-navy-600 font-medium">gunakan kamera</span>
        </p>
        <p className="text-xs text-gray-400 mt-1">
          JPG, PNG, WEBP • Maks. 10MB per foto
        </p>
      </div>

      {/* Error */}
      {error && <p className="text-xs text-danger-500">{error}</p>}
    </div>
  );
}

export default function CustomAreaPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    locationName: "",
    locationDetail: "",
    locationAddress: "",
    description: "",
    photos: [],
    activityName: "",
    participants: "",
    date: "",
    timeStart: "",
    timeEnd: "",
  });

  const updateForm = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const isValid =
    form.locationName &&
    form.locationDetail &&
    form.photos.length > 0 &&
    form.activityName &&
    form.participants &&
    form.date;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-24 pb-16">
          <div className="max-w-lg mx-auto text-center py-16 px-4 animate-scale-in">
            <div className="w-20 h-20 rounded-full bg-success-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success-500" />
            </div>
            <h1 className="text-2xl font-bold text-navy-950 mb-3">
              Pengajuan Custom Area Terkirim! 🎉
            </h1>
            <p className="text-sm text-gray-500 mb-2 leading-relaxed">
              Pengajuan untuk lokasi{" "}
              <strong>{form.locationName}</strong> telah dikirim
              untuk ditinjau Admin Sarpras.
            </p>
            <p className="text-sm text-gray-500 mb-8">
              Status saat ini:{" "}
              <span className="font-semibold text-warning-600">
                Menunggu Review Lokasi
              </span>
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
              <Link href="/dashboard/mahasiswa">
                <Button variant="primary" icon={ArrowLeft}>
                  Ke Dashboard
                </Button>
              </Link>
              <Link href="/rooms">
                <Button variant="outline">Lihat Katalog</Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <div className="mb-6 animate-fade-in">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-navy-700 mb-3 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Katalog Ruangan
            </Link>

            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">📍</span>
              <div>
                <h1 className="text-2xl font-bold text-navy-950">
                  Custom Area
                </h1>
                <p className="text-sm text-gray-500">
                  Ajukan penggunaan area di luar plot kampus standar
                </p>
              </div>
            </div>
          </div>

          {/* Important notice */}
          <div className="mb-6 p-4 rounded-xl bg-yellow-50 border border-yellow-200 animate-slide-up">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-yellow-800 mb-1">
                  Perhatian — Wajib Upload Foto Lokasi
                </p>
                <p className="text-xs text-yellow-700 leading-relaxed">
                  Untuk pengajuan Custom Area, Anda{" "}
                  <strong>wajib melampirkan foto lokasi</strong> yang akan
                  digunakan. Foto ini akan ditinjau oleh Admin Sarpras sebelum
                  proses persetujuan dapat dilanjutkan.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Location Details */}
            <Card padding="p-5 sm:p-6">
              <h2 className="text-base font-semibold text-navy-950 mb-4 flex items-center gap-2">
                <MapPin className="w-4.5 h-4.5 text-yellow-600" />
                Detail Lokasi
              </h2>

              <div className="space-y-4">
                <Input
                  label="Nama Lokasi *"
                  placeholder="Contoh: Taman Belakang Gedung FIK, Parkiran Timur"
                  value={form.locationName}
                  onChange={(e) =>
                    updateForm("locationName", e.target.value)
                  }
                  required
                />

                <Textarea
                  label="Deskripsi Lokasi *"
                  placeholder="Jelaskan secara detail lokasi yang dimaksud (landmark terdekat, posisi relatif terhadap gedung, dsb.)"
                  value={form.locationDetail}
                  onChange={(e) =>
                    updateForm("locationDetail", e.target.value)
                  }
                  rows={3}
                  required
                />

                <Input
                  label="Alamat / Titik Koordinat"
                  placeholder="Contoh: Sebelah selatan Gedung Rektorat, dekat gerbang belakang"
                  value={form.locationAddress}
                  onChange={(e) =>
                    updateForm("locationAddress", e.target.value)
                  }
                />
              </div>
            </Card>

            {/* Photo Upload */}
            <Card padding="p-5 sm:p-6">
              <h2 className="text-base font-semibold text-navy-950 mb-1 flex items-center gap-2">
                <Camera className="w-4.5 h-4.5 text-yellow-600" />
                Foto Lokasi *
              </h2>
              <p className="text-xs text-gray-400 mb-4">
                Lampirkan minimal 1 foto yang menunjukkan kondisi lokasi saat ini
              </p>

              <LocationPhotoUploader
                onPhotosChange={(photos) => updateForm("photos", photos)}
              />
            </Card>

            {/* Activity Info */}
            <Card padding="p-5 sm:p-6">
              <h2 className="text-base font-semibold text-navy-950 mb-4 flex items-center gap-2">
                <FileText className="w-4.5 h-4.5 text-navy-600" />
                Informasi Kegiatan
              </h2>

              <div className="space-y-4">
                <Input
                  label="Nama Kegiatan *"
                  placeholder="Contoh: Bazaar Kewirausahaan HMAK 2026"
                  value={form.activityName}
                  onChange={(e) =>
                    updateForm("activityName", e.target.value)
                  }
                  required
                />

                <Textarea
                  label="Deskripsi Kegiatan"
                  placeholder="Jelaskan tujuan dan detail kegiatan"
                  value={form.description}
                  onChange={(e) =>
                    updateForm("description", e.target.value)
                  }
                  rows={3}
                />

                <div className="grid grid-cols-3 gap-3">
                  <Input
                    label="Peserta *"
                    type="number"
                    placeholder="50"
                    value={form.participants}
                    onChange={(e) =>
                      updateForm("participants", e.target.value)
                    }
                    required
                  />
                  <Input
                    label="Tanggal *"
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      updateForm("date", e.target.value)
                    }
                    required
                  />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-gray-700">
                      Waktu
                    </label>
                    <div className="flex items-center gap-1">
                      <input
                        type="time"
                        value={form.timeStart}
                        onChange={(e) =>
                          updateForm("timeStart", e.target.value)
                        }
                        className="w-full rounded-lg border border-gray-200 bg-white text-sm px-2 py-2.5
                          focus:border-navy-400 transition-all"
                      />
                      <span className="text-gray-400 text-xs">—</span>
                      <input
                        type="time"
                        value={form.timeEnd}
                        onChange={(e) =>
                          updateForm("timeEnd", e.target.value)
                        }
                        className="w-full rounded-lg border border-gray-200 bg-white text-sm px-2 py-2.5
                          focus:border-navy-400 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Submit */}
            <div className="flex items-center justify-between gap-3">
              <Link href="/rooms">
                <Button variant="outline" icon={ChevronLeft}>
                  Kembali
                </Button>
              </Link>
              <Button
                type="submit"
                variant="accent"
                size="lg"
                icon={Send}
                loading={submitting}
                disabled={!isValid}
              >
                Ajukan Custom Area
              </Button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
