import { format, subDays, addDays } from "date-fns";

export type RoomStatus = "available" | "occupied" | "maintenance" | "cleaning";
export type RoomType = "standard" | "deluxe" | "suite" | "vip";
export type ReservationStatus = "pending" | "confirmed" | "checked-in" | "checked-out" | "cancelled";
export type StaffRole = "admin" | "receptionist" | "housekeeping" | "manager" | "security";
export type StaffStatus = "active" | "inactive" | "on-leave";

export interface Room {
  id: string;
  number: string;
  floor: number;
  type: RoomType;
  status: RoomStatus;
  pricePerNight: number;
  capacity: number;
  amenities: string[];
  lastCleaned?: string;
  currentGuestId?: string;
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  idNumber: string;
  idType: "ktp" | "passport" | "sim";
  nationality: string;
  address: string;
  totalStays: number;
  totalSpent: number;
  createdAt: string;
  lastStay?: string;
}

export interface Reservation {
  id: string;
  guestId: string;
  guestName: string;
  roomId: string;
  roomNumber: string;
  roomType: RoomType;
  status: ReservationStatus;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalAmount: number;
  paidAmount: number;
  notes?: string;
  createdAt: string;
  createdBy: string;
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: StaffRole;
  status: StaffStatus;
  department: string;
  joinDate: string;
  salary: number;
  avatar?: string;
}

export interface DailyReport {
  date: string;
  checkIns: number;
  checkOuts: number;
  totalRevenue: number;
  occupancyRate: number;
  availableRooms: number;
  occupiedRooms: number;
  newReservations: number;
  cancelledReservations: number;
  maintenanceRooms: number;
}

// ─── ROOMS DATA ───────────────────────────────────────────────────────────────
export const rooms: Room[] = [
  { id: "r1", number: "101", floor: 1, type: "standard", status: "occupied", pricePerNight: 350000, capacity: 2, amenities: ["AC", "TV", "WiFi", "Kamar Mandi"], currentGuestId: "g1" },
  { id: "r2", number: "102", floor: 1, type: "standard", status: "available", pricePerNight: 350000, capacity: 2, amenities: ["AC", "TV", "WiFi", "Kamar Mandi"], lastCleaned: "2026-04-20" },
  { id: "r3", number: "103", floor: 1, type: "deluxe", status: "occupied", pricePerNight: 550000, capacity: 2, amenities: ["AC", "TV", "WiFi", "Kamar Mandi", "Balkon"], currentGuestId: "g2" },
  { id: "r4", number: "104", floor: 1, type: "standard", status: "cleaning", pricePerNight: 350000, capacity: 2, amenities: ["AC", "TV", "WiFi", "Kamar Mandi"] },
  { id: "r5", number: "105", floor: 1, type: "deluxe", status: "available", pricePerNight: 550000, capacity: 2, amenities: ["AC", "TV", "WiFi", "Kamar Mandi", "Balkon"], lastCleaned: "2026-04-19" },
  { id: "r6", number: "201", floor: 2, type: "deluxe", status: "occupied", pricePerNight: 550000, capacity: 3, amenities: ["AC", "TV", "WiFi", "Kamar Mandi", "Balkon", "Sofa"], currentGuestId: "g3" },
  { id: "r7", number: "202", floor: 2, type: "suite", status: "available", pricePerNight: 850000, capacity: 2, amenities: ["AC", "TV Premium", "WiFi", "Kamar Mandi Mewah", "Bathtub", "Ruang Tamu"], lastCleaned: "2026-04-20" },
  { id: "r8", number: "203", floor: 2, type: "suite", status: "occupied", pricePerNight: 850000, capacity: 4, amenities: ["AC", "TV Premium", "WiFi", "Kamar Mandi Mewah", "Bathtub", "Ruang Tamu", "Dapur Kecil"], currentGuestId: "g4" },
  { id: "r9", number: "204", floor: 2, type: "deluxe", status: "maintenance", pricePerNight: 550000, capacity: 2, amenities: ["AC", "TV", "WiFi", "Kamar Mandi", "Balkon"] },
  { id: "r10", number: "205", floor: 2, type: "deluxe", status: "available", pricePerNight: 550000, capacity: 2, amenities: ["AC", "TV", "WiFi", "Kamar Mandi", "Balkon"], lastCleaned: "2026-04-20" },
  { id: "r11", number: "301", floor: 3, type: "suite", status: "occupied", pricePerNight: 850000, capacity: 2, amenities: ["AC", "TV Premium", "WiFi", "Kamar Mandi Mewah", "Bathtub"], currentGuestId: "g5" },
  { id: "r12", number: "302", floor: 3, type: "vip", status: "available", pricePerNight: 1500000, capacity: 2, amenities: ["AC Premium", "TV 55\"", "WiFi 100Mbps", "Kamar Mandi Mewah", "Bathtub Jacuzzi", "Ruang Tamu", "Dapur", "Pemandangan Laut"], lastCleaned: "2026-04-20" },
  { id: "r13", number: "303", floor: 3, type: "vip", status: "occupied", pricePerNight: 1500000, capacity: 4, amenities: ["AC Premium", "TV 55\"", "WiFi 100Mbps", "Kamar Mandi Mewah", "Bathtub Jacuzzi", "Ruang Tamu", "Dapur", "2 Kamar Tidur"], currentGuestId: "g6" },
  { id: "r14", number: "304", floor: 3, type: "suite", status: "available", pricePerNight: 850000, capacity: 2, amenities: ["AC", "TV Premium", "WiFi", "Kamar Mandi Mewah", "Bathtub"], lastCleaned: "2026-04-19" },
  { id: "r15", number: "305", floor: 3, type: "standard", status: "available", pricePerNight: 350000, capacity: 2, amenities: ["AC", "TV", "WiFi", "Kamar Mandi"], lastCleaned: "2026-04-20" },
];

// ─── GUESTS DATA ──────────────────────────────────────────────────────────────
export const guests: Guest[] = [
  { id: "g1", name: "Budi Santoso", email: "budi.santoso@gmail.com", phone: "081234567890", idNumber: "3271012345670001", idType: "ktp", nationality: "Indonesia", address: "Jl. Sudirman No. 12, Jakarta", totalStays: 5, totalSpent: 4200000, createdAt: "2025-01-15", lastStay: "2026-04-18" },
  { id: "g2", name: "Siti Rahayu", email: "siti.rahayu@yahoo.com", phone: "082345678901", idNumber: "3271022345670002", idType: "ktp", nationality: "Indonesia", address: "Jl. Thamrin No. 45, Jakarta", totalStays: 3, totalSpent: 2750000, createdAt: "2025-03-20", lastStay: "2026-04-17" },
  { id: "g3", name: "Ahmad Fauzi", email: "ahmad.fauzi@hotmail.com", phone: "083456789012", idNumber: "A12345678", idType: "passport", nationality: "Malaysia", address: "Kuala Lumpur, Malaysia", totalStays: 2, totalSpent: 1650000, createdAt: "2025-06-10", lastStay: "2026-04-19" },
  { id: "g4", name: "Dewi Putri", email: "dewi.putri@gmail.com", phone: "084567890123", idNumber: "3271032345670003", idType: "ktp", nationality: "Indonesia", address: "Jl. Gatot Subroto No. 78, Bandung", totalStays: 7, totalSpent: 8400000, createdAt: "2024-11-05", lastStay: "2026-04-20" },
  { id: "g5", name: "Rizky Pratama", email: "rizky.pratama@gmail.com", phone: "085678901234", idNumber: "3271042345670004", idType: "ktp", nationality: "Indonesia", address: "Jl. Pemuda No. 23, Surabaya", totalStays: 1, totalSpent: 850000, createdAt: "2026-04-10", lastStay: "2026-04-20" },
  { id: "g6", name: "Kevin Hartono", email: "kevin.h@business.com", phone: "086789012345", idNumber: "B98765432", idType: "passport", nationality: "Singapore", address: "Orchard Road 12, Singapore", totalStays: 4, totalSpent: 9600000, createdAt: "2025-08-01", lastStay: "2026-04-20" },
  { id: "g7", name: "Rina Wijaya", email: "rina.wijaya@email.com", phone: "087890123456", idNumber: "3271062345670005", idType: "ktp", nationality: "Indonesia", address: "Jl. Malioboro No. 15, Yogyakarta", totalStays: 2, totalSpent: 1200000, createdAt: "2026-01-20", lastStay: "2026-04-01" },
  { id: "g8", name: "Hendra Gunawan", email: "hendra.g@company.co.id", phone: "088901234567", idNumber: "3271072345670006", idType: "ktp", nationality: "Indonesia", address: "Jl. Asia Afrika No. 67, Bandung", totalStays: 6, totalSpent: 5100000, createdAt: "2024-09-15", lastStay: "2026-03-28" },
  { id: "g9", name: "Lisa Chen", email: "lisa.chen@gmail.com", phone: "+85212345678", idNumber: "HK12345678", idType: "passport", nationality: "Hong Kong", address: "Kowloon, Hong Kong", totalStays: 1, totalSpent: 1500000, createdAt: "2026-04-05" },
  { id: "g10", name: "Muhammad Ridwan", email: "m.ridwan@univ.ac.id", phone: "089012345678", idNumber: "3271082345670007", idType: "ktp", nationality: "Indonesia", address: "Jl. Pahlawan No. 34, Malang", totalStays: 3, totalSpent: 3200000, createdAt: "2025-05-30", lastStay: "2026-04-15" },
];

// ─── RESERVATIONS DATA ────────────────────────────────────────────────────────
export const reservations: Reservation[] = [
  { id: "res1", guestId: "g1", guestName: "Budi Santoso", roomId: "r1", roomNumber: "101", roomType: "standard", status: "checked-in", checkIn: "2026-04-18", checkOut: "2026-04-22", nights: 4, totalAmount: 1400000, paidAmount: 1400000, createdAt: "2026-04-10", createdBy: "Admin" },
  { id: "res2", guestId: "g2", guestName: "Siti Rahayu", roomId: "r3", roomNumber: "103", roomType: "deluxe", status: "checked-in", checkIn: "2026-04-17", checkOut: "2026-04-21", nights: 4, totalAmount: 2200000, paidAmount: 1100000, notes: "Request kamar bersih ekstra", createdAt: "2026-04-12", createdBy: "Admin" },
  { id: "res3", guestId: "g3", guestName: "Ahmad Fauzi", roomId: "r6", roomNumber: "201", roomType: "deluxe", status: "checked-in", checkIn: "2026-04-19", checkOut: "2026-04-23", nights: 4, totalAmount: 2200000, paidAmount: 2200000, createdAt: "2026-04-15", createdBy: "Receptionist 1" },
  { id: "res4", guestId: "g4", guestName: "Dewi Putri", roomId: "r8", roomNumber: "203", roomType: "suite", status: "checked-in", checkIn: "2026-04-20", checkOut: "2026-04-25", nights: 5, totalAmount: 4250000, paidAmount: 4250000, notes: "Honeymoon package", createdAt: "2026-04-01", createdBy: "Admin" },
  { id: "res5", guestId: "g5", guestName: "Rizky Pratama", roomId: "r11", roomNumber: "301", roomType: "suite", status: "checked-in", checkIn: "2026-04-20", checkOut: "2026-04-22", nights: 2, totalAmount: 1700000, paidAmount: 850000, createdAt: "2026-04-18", createdBy: "Admin" },
  { id: "res6", guestId: "g6", guestName: "Kevin Hartono", roomId: "r13", roomNumber: "303", roomType: "vip", status: "checked-in", checkIn: "2026-04-20", checkOut: "2026-04-27", nights: 7, totalAmount: 10500000, paidAmount: 10500000, notes: "Business trip - perlu invoice", createdAt: "2026-04-05", createdBy: "Manager" },
  { id: "res7", guestId: "g7", guestName: "Rina Wijaya", roomId: "r2", roomNumber: "102", roomType: "standard", status: "confirmed", checkIn: "2026-04-22", checkOut: "2026-04-24", nights: 2, totalAmount: 700000, paidAmount: 350000, createdAt: "2026-04-18", createdBy: "Admin" },
  { id: "res8", guestId: "g8", guestName: "Hendra Gunawan", roomId: "r5", roomNumber: "105", roomType: "deluxe", status: "confirmed", checkIn: "2026-04-23", checkOut: "2026-04-26", nights: 3, totalAmount: 1650000, paidAmount: 0, createdAt: "2026-04-19", createdBy: "Receptionist 1" },
  { id: "res9", guestId: "g9", guestName: "Lisa Chen", roomId: "r12", roomNumber: "302", roomType: "vip", status: "pending", checkIn: "2026-04-25", checkOut: "2026-04-28", nights: 3, totalAmount: 4500000, paidAmount: 0, createdAt: "2026-04-20", createdBy: "Admin" },
  { id: "res10", guestId: "g10", guestName: "Muhammad Ridwan", roomId: "r7", roomNumber: "202", roomType: "suite", status: "checked-out", checkIn: "2026-04-15", checkOut: "2026-04-20", nights: 5, totalAmount: 4250000, paidAmount: 4250000, createdAt: "2026-04-10", createdBy: "Admin" },
  { id: "res11", guestId: "g1", guestName: "Budi Santoso", roomId: "r14", roomNumber: "304", roomType: "suite", status: "cancelled", checkIn: "2026-04-10", checkOut: "2026-04-12", nights: 2, totalAmount: 1700000, paidAmount: 0, notes: "Dibatalkan karena alasan keluarga", createdAt: "2026-04-05", createdBy: "Admin" },
  { id: "res12", guestId: "g2", guestName: "Siti Rahayu", roomId: "r10", roomNumber: "205", roomType: "deluxe", status: "confirmed", checkIn: "2026-04-21", checkOut: "2026-04-23", nights: 2, totalAmount: 1100000, paidAmount: 550000, createdAt: "2026-04-19", createdBy: "Admin" },
];

// ─── STAFF DATA ───────────────────────────────────────────────────────────────
export const staff: Staff[] = [
  { id: "s1", name: "Haji Admin", email: "admin@hotelsyariah.com", phone: "081111111111", role: "admin", status: "active", department: "Manajemen", joinDate: "2020-01-01", salary: 8000000 },
  { id: "s2", name: "Sari Dewi", email: "sari.d@hotelsyariah.com", phone: "082222222222", role: "manager", status: "active", department: "Operasional", joinDate: "2021-03-15", salary: 6500000 },
  { id: "s3", name: "Rudi Hartono", email: "rudi.h@hotelsyariah.com", phone: "083333333333", role: "receptionist", status: "active", department: "Front Office", joinDate: "2022-06-01", salary: 4000000 },
  { id: "s4", name: "Yuni Astuti", email: "yuni.a@hotelsyariah.com", phone: "084444444444", role: "receptionist", status: "active", department: "Front Office", joinDate: "2023-01-10", salary: 3800000 },
  { id: "s5", name: "Andi Kusuma", email: "andi.k@hotelsyariah.com", phone: "085555555555", role: "housekeeping", status: "active", department: "Housekeeping", joinDate: "2022-09-20", salary: 3200000 },
  { id: "s6", name: "Sri Wahyuni", email: "sri.w@hotelsyariah.com", phone: "086666666666", role: "housekeeping", status: "active", department: "Housekeeping", joinDate: "2023-03-01", salary: 3200000 },
  { id: "s7", name: "Bambang Setiawan", email: "bambang.s@hotelsyariah.com", phone: "087777777777", role: "security", status: "active", department: "Security", joinDate: "2021-07-15", salary: 3500000 },
  { id: "s8", name: "Fitriani", email: "fitriani@hotelsyariah.com", phone: "088888888888", role: "housekeeping", status: "on-leave", department: "Housekeeping", joinDate: "2022-12-01", salary: 3200000 },
  { id: "s9", name: "Dodi Prasetyo", email: "dodi.p@hotelsyariah.com", phone: "089999999999", role: "security", status: "active", department: "Security", joinDate: "2023-06-01", salary: 3500000 },
  { id: "s10", name: "Mega Sari", email: "mega.s@hotelsyariah.com", phone: "081000000001", role: "receptionist", status: "inactive", department: "Front Office", joinDate: "2022-04-01", salary: 3800000 },
];

// ─── DAILY REPORTS ────────────────────────────────────────────────────────────
export const dailyReports: DailyReport[] = Array.from({ length: 30 }, (_, i) => {
  const date = format(subDays(new Date("2026-04-20"), i), "yyyy-MM-dd");
  const occupiedRooms = Math.floor(Math.random() * 5) + 7;
  const totalRooms = 15;
  const checkIns = Math.floor(Math.random() * 4) + 1;
  const checkOuts = Math.floor(Math.random() * 4) + 1;
  const revenue = occupiedRooms * (Math.random() * 400000 + 500000);
  return {
    date,
    checkIns,
    checkOuts,
    totalRevenue: Math.round(revenue / 50000) * 50000,
    occupancyRate: Math.round((occupiedRooms / totalRooms) * 100),
    availableRooms: totalRooms - occupiedRooms,
    occupiedRooms,
    newReservations: Math.floor(Math.random() * 3) + 1,
    cancelledReservations: Math.random() > 0.7 ? 1 : 0,
    maintenanceRooms: Math.random() > 0.8 ? 1 : 0,
  };
});

// ─── MONTHLY REVENUE ──────────────────────────────────────────────────────────
export const monthlyRevenue = [
  { month: "Jan", revenue: 38500000, target: 40000000, guests: 87 },
  { month: "Feb", revenue: 42000000, target: 40000000, guests: 95 },
  { month: "Mar", revenue: 39000000, target: 42000000, guests: 88 },
  { month: "Apr", revenue: 45500000, target: 42000000, guests: 102 },
  { month: "Mei", revenue: 48000000, target: 44000000, guests: 110 },
  { month: "Jun", revenue: 52000000, target: 46000000, guests: 118 },
  { month: "Jul", revenue: 55000000, target: 50000000, guests: 125 },
  { month: "Agu", revenue: 51000000, target: 50000000, guests: 115 },
  { month: "Sep", revenue: 47500000, target: 48000000, guests: 108 },
  { month: "Okt", revenue: 43000000, target: 45000000, guests: 97 },
  { month: "Nov", revenue: 41000000, target: 43000000, guests: 93 },
  { month: "Des", revenue: 58000000, target: 55000000, guests: 132 },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
export const roomTypeLabel: Record<RoomType, string> = {
  standard: "Standard",
  deluxe: "Deluxe",
  suite: "Suite",
  vip: "VIP",
};

export const roomStatusLabel: Record<RoomStatus, string> = {
  available: "Tersedia",
  occupied: "Terisi",
  maintenance: "Maintenance",
  cleaning: "Sedang Dibersihkan",
};

export const reservationStatusLabel: Record<ReservationStatus, string> = {
  pending: "Menunggu",
  confirmed: "Dikonfirmasi",
  "checked-in": "Check In",
  "checked-out": "Check Out",
  cancelled: "Dibatalkan",
};

export const staffRoleLabel: Record<StaffRole, string> = {
  admin: "Admin",
  receptionist: "Resepsionis",
  housekeeping: "Housekeeping",
  manager: "Manager",
  security: "Security",
};

export const staffStatusLabel: Record<StaffStatus, string> = {
  active: "Aktif",
  inactive: "Nonaktif",
  "on-leave": "Cuti",
};

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);

export const getTodayStats = () => {
  const today = format(new Date(), "yyyy-MM-dd");
  const todayCheckIns = reservations.filter(r => r.checkIn === today && (r.status === "checked-in" || r.status === "confirmed"));
  const todayCheckOuts = reservations.filter(r => r.checkOut === today && r.status === "checked-out");
  const activeGuests = reservations.filter(r => r.status === "checked-in").length;
  const availableRooms = rooms.filter(r => r.status === "available").length;
  const occupiedRooms = rooms.filter(r => r.status === "occupied").length;
  const maintenanceRooms = rooms.filter(r => r.status === "maintenance").length;
  const todayRevenue = reservations.filter(r => r.status === "checked-in").reduce((acc, r) => acc + (r.totalAmount / r.nights), 0);
  return { todayCheckIns: todayCheckIns.length, todayCheckOuts: todayCheckOuts.length, activeGuests, availableRooms, occupiedRooms, maintenanceRooms, todayRevenue, occupancyRate: Math.round((occupiedRooms / rooms.length) * 100) };
};
