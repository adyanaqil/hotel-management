"use client";

import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BedDouble, Users, TrendingUp, CalendarCheck,
  ArrowUpRight, ArrowDownRight, DoorOpen, Wrench,
  CheckCircle2, Clock, LogIn, LogOut
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from "recharts";
import {
  rooms, reservations, guests, dailyReports,
  formatCurrency, getTodayStats, reservationStatusLabel
} from "@/lib/data";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const revenueData = dailyReports.slice(0, 14).reverse().map(d => ({
  date: format(new Date(d.date), "d MMM", { locale: id }),
  pendapatan: d.totalRevenue,
  occupancy: d.occupancyRate,
}));

const roomTypeData = [
  { name: "Standard", value: rooms.filter(r => r.type === "standard").length, color: "#64748b" },
  { name: "Deluxe", value: rooms.filter(r => r.type === "deluxe").length, color: "#0891b2" },
  { name: "Suite", value: rooms.filter(r => r.type === "suite").length, color: "#7c3aed" },
  { name: "VIP", value: rooms.filter(r => r.type === "vip").length, color: "#059669" },
];

export default function DashboardPage() {
  const stats = getTodayStats();
  const today = format(new Date(), "EEEE, d MMMM yyyy", { locale: id });
  const activeReservations = reservations.filter(r => r.status === "checked-in");
  const pendingReservations = reservations.filter(r => r.status === "pending");
  const todayRevTotal = stats.todayRevenue;

  return (
    <>
      <PageHeader
        title="Dashboard"
        description={`Selamat datang kembali! ${today}`}
      />

      <div className="p-6 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Tamu Aktif"
            value={stats.activeGuests}
            subtitle="sedang menginap"
            icon={<Users className="size-5" />}
            trend={+8}
            color="emerald"
          />
          <StatCard
            title="Kamar Tersedia"
            value={stats.availableRooms}
            subtitle={`dari ${rooms.length} kamar`}
            icon={<BedDouble className="size-5" />}
            color="blue"
          />
          <StatCard
            title="Pendapatan Hari Ini"
            value={formatCurrency(todayRevTotal)}
            subtitle="estimasi harian"
            icon={<TrendingUp className="size-5" />}
            trend={+12}
            color="violet"
            large
          />
          <StatCard
            title="Tingkat Hunian"
            value={`${stats.occupancyRate}%`}
            subtitle="occupancy rate"
            icon={<CalendarCheck className="size-5" />}
            color="amber"
          />
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Check In Hari Ini"
            value={stats.todayCheckIns}
            subtitle="tamu baru"
            icon={<LogIn className="size-5" />}
            color="emerald"
          />
          <StatCard
            title="Check Out Hari Ini"
            value={stats.todayCheckOuts}
            subtitle="tamu keluar"
            icon={<LogOut className="size-5" />}
            color="slate"
          />
          <StatCard
            title="Maintenance"
            value={stats.maintenanceRooms}
            subtitle="kamar tidak aktif"
            icon={<Wrench className="size-5" />}
            color="red"
          />
          <StatCard
            title="Menunggu Konfirmasi"
            value={pendingReservations.length}
            subtitle="reservasi pending"
            icon={<Clock className="size-5" />}
            color="amber"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Revenue Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Pendapatan 14 Hari Terakhir</CardTitle>
              <CardDescription>Tren harian pendapatan hotel</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={v => `${(v / 1000000).toFixed(1)}jt`}
                  />
                  <Tooltip
                    formatter={(v: unknown) => [formatCurrency(v as number), "Pendapatan"]}
                    contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="pendapatan"
                    stroke="#059669"
                    strokeWidth={2}
                    fill="url(#revGrad)"
                    dot={false}
                    activeDot={{ r: 4, fill: "#059669" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Room Type Pie */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Distribusi Tipe Kamar</CardTitle>
              <CardDescription>Total {rooms.length} kamar</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={roomTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {roomTypeData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {roomTypeData.map(d => (
                  <div key={d.name} className="flex items-center gap-1.5">
                    <div className="size-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-xs text-muted-foreground">{d.name} ({d.value})</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Room Status */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Status Kamar</CardTitle>
              <CardDescription>Ringkasan status semua kamar</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Terisi", value: rooms.filter(r => r.status === "occupied").length, color: "bg-emerald-500", total: rooms.length },
                { label: "Tersedia", value: rooms.filter(r => r.status === "available").length, color: "bg-blue-500", total: rooms.length },
                { label: "Sedang Dibersihkan", value: rooms.filter(r => r.status === "cleaning").length, color: "bg-amber-500", total: rooms.length },
                { label: "Maintenance", value: rooms.filter(r => r.status === "maintenance").length, color: "bg-red-500", total: rooms.length },
              ].map(item => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium">{item.value} kamar</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                      style={{ width: `${(item.value / item.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Active Reservations */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Tamu yang Menginap</CardTitle>
              <CardDescription>{activeReservations.length} tamu aktif saat ini</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2.5">
                {activeReservations.slice(0, 5).map(res => (
                  <div key={res.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/60 transition-colors">
                    <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                      {res.guestName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{res.guestName}</p>
                      <p className="text-xs text-muted-foreground">
                        Kamar {res.roomNumber} • C/O: {format(new Date(res.checkOut), "d MMM", { locale: id })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium">{formatCurrency(res.totalAmount)}</p>
                      <Badge
                        variant="outline"
                        className="text-[10px] h-4 px-1 border-emerald-200 text-emerald-700 bg-emerald-50"
                      >
                        Check In
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

function StatCard({
  title, value, subtitle, icon, trend, color, large
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  trend?: number;
  color: "emerald" | "blue" | "violet" | "amber" | "slate" | "red";
  large?: boolean;
}) {
  const colorMap = {
    emerald: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
    slate: "bg-slate-50 text-slate-600",
    red: "bg-red-50 text-red-600",
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-5 pb-4">
        <div className="flex items-start justify-between">
          <div className={`p-2 rounded-lg ${colorMap[color]}`}>
            {icon}
          </div>
          {trend !== undefined && (
            <div className={`flex items-center gap-0.5 text-xs font-medium ${trend >= 0 ? "text-emerald-600" : "text-red-600"}`}>
              {trend >= 0 ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
              {Math.abs(trend)}%
            </div>
          )}
        </div>
        <div className="mt-3">
          <p className={`font-bold leading-none ${large ? "text-lg" : "text-2xl"}`}>{value}</p>
          <p className="text-xs text-muted-foreground mt-1">{title}</p>
          <p className="text-xs text-muted-foreground/70">{subtitle}</p>
        </div>
      </CardContent>
    </Card>
  );
}
