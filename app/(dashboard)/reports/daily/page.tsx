"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  CalendarDays, TrendingUp, TrendingDown, Users, BedDouble,
  LogIn, LogOut, FileText, Download, ChevronLeft, ChevronRight,
  CalendarCheck, XCircle, Wrench, RefreshCw
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from "recharts";
import {
  dailyReports, reservations, rooms, formatCurrency
} from "@/lib/data";
import { format, subDays, addDays, isToday, isSameDay } from "date-fns";
import { id } from "date-fns/locale";

export default function DailyReportPage() {
  const [selectedDate, setSelectedDate] = useState(new Date("2026-04-20"));

  const dateStr = format(selectedDate, "yyyy-MM-dd");
  const report = dailyReports.find(r => r.date === dateStr) ?? dailyReports[0];
  const prevReport = dailyReports.find(r => r.date === format(subDays(selectedDate, 1), "yyyy-MM-dd"));
  const isCurrentToday = isToday(selectedDate);

  const todayCheckIns = reservations.filter(r =>
    r.checkIn === dateStr && (r.status === "checked-in" || r.status === "checked-out")
  );
  const todayCheckOuts = reservations.filter(r =>
    r.checkOut === dateStr && r.status === "checked-out"
  );
  const activeRes = reservations.filter(r => r.status === "checked-in");

  const weekData = dailyReports.slice(0, 7).reverse().map(d => ({
    date: format(new Date(d.date), "EEE", { locale: id }),
    pendapatan: d.totalRevenue,
    hunian: d.occupancyRate,
    isSelected: d.date === dateStr,
  }));

  const trend = (current: number, previous?: number) => {
    if (!previous) return null;
    const diff = ((current - previous) / previous) * 100;
    return diff.toFixed(1);
  };

  return (
    <>
      <PageHeader
        title="Laporan Harian"
        description={`Data per tanggal ${format(selectedDate, "d MMMM yyyy", { locale: id })}`}
      >
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" className="h-9 w-9"
            onClick={() => setSelectedDate(d => subDays(d, 1))}>
            <ChevronLeft className="size-4" />
          </Button>
          <Button variant="outline" size="sm" className="h-9 gap-1.5"
            onClick={() => setSelectedDate(new Date("2026-04-20"))}>
            <RefreshCw className="size-3.5" />
            Hari Ini
          </Button>
          <Button variant="outline" size="icon" className="h-9 w-9"
            onClick={() => setSelectedDate(d => addDays(d, 1))}>
            <ChevronRight className="size-4" />
          </Button>
        </div>
        <Button className="gap-2">
          <Download className="size-4" /> Export PDF
        </Button>
      </PageHeader>

      <div className="p-6 space-y-5">
        {/* Date Banner */}
        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20">
          <div className="p-3 bg-primary/15 rounded-lg">
            <CalendarDays className="size-6 text-primary" />
          </div>
          <div>
            <p className="font-bold text-lg">
              {format(selectedDate, "EEEE, d MMMM yyyy", { locale: id })}
            </p>
            <p className="text-sm text-muted-foreground">
              {isCurrentToday ? "Laporan Hari Ini (Real-time)" : "Laporan Historis"}
            </p>
          </div>
          {isCurrentToday && (
            <Badge className="ml-auto bg-emerald-100 text-emerald-700 border-emerald-200 border">
              Live
            </Badge>
          )}
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Pendapatan"
            value={formatCurrency(report.totalRevenue)}
            icon={<TrendingUp className="size-5" />}
            trend={trend(report.totalRevenue, prevReport?.totalRevenue)}
            color="emerald"
            large
          />
          <MetricCard
            title="Tingkat Hunian"
            value={`${report.occupancyRate}%`}
            icon={<BedDouble className="size-5" />}
            trend={trend(report.occupancyRate, prevReport?.occupancyRate)}
            color="blue"
          />
          <MetricCard
            title="Check In"
            value={report.checkIns}
            icon={<LogIn className="size-5" />}
            subtitle="tamu masuk"
            color="violet"
          />
          <MetricCard
            title="Check Out"
            value={report.checkOuts}
            icon={<LogOut className="size-5" />}
            subtitle="tamu keluar"
            color="slate"
          />
        </div>

        {/* Operational Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Kamar Terisi"
            value={report.occupiedRooms}
            icon={<BedDouble className="size-5" />}
            subtitle={`dari ${report.occupiedRooms + report.availableRooms} aktif`}
            color="emerald"
          />
          <MetricCard
            title="Kamar Tersedia"
            value={report.availableRooms}
            icon={<CalendarCheck className="size-5" />}
            subtitle="siap pakai"
            color="blue"
          />
          <MetricCard
            title="Reservasi Baru"
            value={report.newReservations}
            icon={<FileText className="size-5" />}
            subtitle="masuk hari ini"
            color="violet"
          />
          <MetricCard
            title="Pembatalan"
            value={report.cancelledReservations}
            icon={<XCircle className="size-5" />}
            subtitle="reservasi batal"
            color={report.cancelledReservations > 0 ? "red" : "slate"}
          />
        </div>

        {/* Charts + Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* 7 Day Revenue Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Pendapatan 7 Hari Terakhir</CardTitle>
              <CardDescription>Perbandingan pendapatan harian</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={weekData} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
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
                  <Bar dataKey="pendapatan" radius={[6, 6, 0, 0]}>
                    {weekData.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={entry.isSelected ? "#059669" : "#d1fae5"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Room Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Status Kamar Hari Ini</CardTitle>
              <CardDescription>Ringkasan {rooms.length} kamar</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
              {[
                { label: "Terisi", value: report.occupiedRooms, color: "bg-emerald-500", total: 15 },
                { label: "Tersedia", value: report.availableRooms, color: "bg-blue-500", total: 15 },
                { label: "Maintenance", value: report.maintenanceRooms, color: "bg-red-500", total: 15 },
                { label: "Dibersihkan", value: 15 - report.occupiedRooms - report.availableRooms - report.maintenanceRooms, color: "bg-amber-500", total: 15 },
              ].map(item => (
                item.value > 0 && (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium">{item.value}</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full`}
                        style={{ width: `${(item.value / item.total) * 100}%` }}
                      />
                    </div>
                  </div>
                )
              ))}

              <Separator />
              <div className="p-3 bg-secondary rounded-lg">
                <p className="text-xs text-muted-foreground">Rata-rata Pendapatan/Kamar</p>
                <p className="font-bold text-primary mt-0.5">
                  {formatCurrency(report.occupiedRooms > 0 ? report.totalRevenue / report.occupiedRooms : 0)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Check In List */}
        {todayCheckIns.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <LogIn className="size-4 text-emerald-600" />
                Tamu Check In — {format(selectedDate, "d MMMM", { locale: id })}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-secondary/50">
                    <TableHead>Tamu</TableHead>
                    <TableHead>Kamar</TableHead>
                    <TableHead>Check Out</TableHead>
                    <TableHead>Malam</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Pembayaran</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {todayCheckIns.map(res => (
                    <TableRow key={res.id}>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <div className="size-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                            {res.guestName.charAt(0)}
                          </div>
                          <p className="font-medium text-sm">{res.guestName}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        Kamar {res.roomNumber} ({res.roomType})
                      </TableCell>
                      <TableCell className="text-sm">
                        {format(new Date(res.checkOut), "d MMM yyyy", { locale: id })}
                      </TableCell>
                      <TableCell className="text-center">{res.nights}</TableCell>
                      <TableCell className="font-semibold text-sm">{formatCurrency(res.totalAmount)}</TableCell>
                      <TableCell>
                        {res.paidAmount >= res.totalAmount ? (
                          <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 border text-xs">Lunas</Badge>
                        ) : (
                          <Badge className="bg-amber-100 text-amber-700 border-amber-200 border text-xs">
                            Sisa {formatCurrency(res.totalAmount - res.paidAmount)}
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* Summary Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-secondary/50 rounded-xl">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Total Pendapatan Hari Ini</p>
            <p className="text-xl font-bold text-primary">{formatCurrency(report.totalRevenue)}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Jumlah Tamu Aktif</p>
            <p className="text-xl font-bold">{activeRes.length} orang</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Occupancy Rate</p>
            <p className="text-xl font-bold text-blue-600">{report.occupancyRate}%</p>
          </div>
        </div>
      </div>
    </>
  );
}

function MetricCard({
  title, value, icon, trend: trendVal, subtitle, color, large
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string | null;
  subtitle?: string;
  color: "emerald" | "blue" | "violet" | "slate" | "red" | "amber";
  large?: boolean;
}) {
  const colorMap = {
    emerald: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    slate: "bg-slate-50 text-slate-600",
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-amber-600",
  };

  const trendNum = trendVal ? parseFloat(trendVal) : null;

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="pt-5 pb-4">
        <div className="flex items-start justify-between">
          <div className={`p-2 rounded-lg ${colorMap[color]}`}>{icon}</div>
          {trendNum !== null && (
            <div className={`flex items-center gap-0.5 text-xs font-medium ${trendNum >= 0 ? "text-emerald-600" : "text-red-600"}`}>
              {trendNum >= 0 ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
              {Math.abs(trendNum)}%
            </div>
          )}
        </div>
        <div className="mt-3">
          <p className={`font-bold leading-none ${large ? "text-xl" : "text-2xl"}`}>{value}</p>
          <p className="text-xs text-muted-foreground mt-1 font-medium">{title}</p>
          {subtitle && <p className="text-xs text-muted-foreground/70">{subtitle}</p>}
          {trendNum !== null && (
            <p className="text-xs text-muted-foreground/70">vs kemarin</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
