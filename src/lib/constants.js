export const BOOKING_STATUS = {
  DRAFT: "draft",
  PENDING_PEMBINA: "pending_pembina",
  PENDING_KAJUR: "pending_kajur",
  PENDING_SARPRAS: "pending_sarpras",
  APPROVED: "approved",
  REJECTED: "rejected",
};

export const USER_ROLES = {
  MAHASISWA: "mahasiswa",
  PEMBINA: "pembina",
  KAJUR: "kajur",
  ADMIN_SARPRAS: "admin_sarpras",
};

export const ROOM_AMENITIES = [
  { id: "projector", label: "Proyektor", icon: "Monitor" },
  { id: "ac", label: "AC", icon: "Thermometer" },
  { id: "whiteboard", label: "Whiteboard", icon: "PenTool" },
  { id: "sound_system", label: "Sound System", icon: "Volume2" },
  { id: "wifi", label: "WiFi", icon: "Wifi" },
  { id: "power_outlet", label: "Stop Kontak", icon: "Plug" },
];

export const STATUS_CONFIG = {
  [BOOKING_STATUS.DRAFT]: {
    label: "Draf",
    color: "gray",
    bgClass: "bg-gray-100 text-gray-700",
    dotClass: "bg-gray-400",
  },
  [BOOKING_STATUS.PENDING_PEMBINA]: {
    label: "Menunggu Pembina",
    color: "warning",
    bgClass: "bg-warning-100 text-warning-600",
    dotClass: "bg-warning-500",
  },
  [BOOKING_STATUS.PENDING_KAJUR]: {
    label: "Menunggu Kajur",
    color: "info",
    bgClass: "bg-info-100 text-info-600",
    dotClass: "bg-info-500",
  },
  [BOOKING_STATUS.PENDING_SARPRAS]: {
    label: "Menunggu Sarpras",
    color: "navy",
    bgClass: "bg-navy-100 text-navy-700",
    dotClass: "bg-navy-500",
  },
  [BOOKING_STATUS.APPROVED]: {
    label: "Disetujui",
    color: "success",
    bgClass: "bg-success-100 text-success-600",
    dotClass: "bg-success-500",
  },
  [BOOKING_STATUS.REJECTED]: {
    label: "Ditolak",
    color: "danger",
    bgClass: "bg-danger-100 text-danger-600",
    dotClass: "bg-danger-500",
  },
};

export const APPROVAL_STEPS = [
  { key: BOOKING_STATUS.DRAFT, label: "Diajukan", role: "Mahasiswa" },
  {
    key: BOOKING_STATUS.PENDING_PEMBINA,
    label: "Dosen Pembina",
    role: "Pembina",
  },
  { key: BOOKING_STATUS.PENDING_KAJUR, label: "Kajur/Wadek", role: "Kajur" },
  {
    key: BOOKING_STATUS.PENDING_SARPRAS,
    label: "Admin Sarpras",
    role: "Sarpras",
  },
  { key: BOOKING_STATUS.APPROVED, label: "Disetujui", role: "Sistem" },
];
