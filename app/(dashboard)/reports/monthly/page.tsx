"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  BarChart3, TrendingUp, TrendingDown, Download,
  Users, BedDouble, Target
} from "lucide-react";
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, AreaChart, Area
} from "recharts";
import { monthlyRevenue, dailyReports, formatCurrency } from "@/lib/data";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export default function MonthlyReportPage() {
  const [year, setYear] = useState("2026");

  const totalRevenue = monthlyRevenue.reduce((a, m) => a + m.revenue, 0);
  const totalGuests = monthlyRevenue.reduce((a, m) => a + m.guests, 0);
  const avgRevenue = totalRevenue / monthlyRevenue.length;
  const bestMonth = monthlyRevenue.reduce((a, b) => a.revenue > b.revenue ? a : b);
  const avgOccupancy = Math.round(dailyReports.slice(0, 30).reduce((a, d) => a + d.occupancyRate, 0) / 30);

  return (
    <>
      <PageHeader title="Laporan Bulanan" description="Ringkasan kinerja hotel per bulan">
        <Select value={year} onValueChange={(v) => v && setYear(v)}>
          <SelectTrigger className="w-28 h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2026">2026</SelectItem>
            <SelectItem value="2025">2025</SelectItem>
          </SelectContent>
        </Select>
        <Button className="gap-2">
          <Download className="size-4" /> Export
        </Button>
      </PageHeader>

      <div className="p-6 space-y-5">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "Total Pendapatan",
              value: formatCurrency(totalRevenue),
              subtitle: "tahun " + year,
              icon: <TrendingUp className="size-5" />,
              color: "text-emerald-600",
              bg: "bg-emerald-50",
              trend: "+14%",
            },
            {
              title: "Total Tamu",
              value: totalGuests.toLocaleString(),
              subtitle: "tamu sepanjang tahun",
              icon: <Users className="size-5" />,
              color: "text-blue-600",
              bg: "bg-blue-50",
              trend: "+8%",
            },
            {
              title: "Rata-rata Pendapatan",
              value: formatCurrency(avgRevenue),
              subtitle: "per bulan",
              icon: <BarChart3 className="size-5" />,
              color: "text-violet-600",
              bg: "bg-violet-50",
            },
            {
              title: "Bulan Terbaik",
              value: bestMonth.month,
              subtitle: formatCurrency(bestMonth.revenue),
              icon: <Target className="size-5" />,
              color: "text-amber-600",
              bg: "bg-amber-50",
            },
          ].map(s => (
            <Card key={s.title} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-5 pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 rounded-lg ${s.bg} ${s.color}`}>{s.icon}</div>
                  {s.trend && (
                    <span className="text-xs font-medium text-emerald-600 flex items-center gap-0.5">
                      <TrendingUp className="size-3" />{s.trend}
                    </span>
                  )}
                </div>
                <p className="text-xl font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground font-medium">{s.title}</p>
                <p className="text-xs text-muted-foreground/70">{s.subtitle}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Revenue & Guest Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Pendapatan vs Target — {year}</CardTitle>
            <CardDescription>Perbandingan pendapatan aktual dengan target per bulan</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={monthlyRevenue}>
                <defs>
                  <linearGradient id="revGradM" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={v => `${(v / 1000000).toFixed(0)}jt`}
                />
                <Tooltip
                  formatter={(v: unknown, name: unknown) => [
                    name === "revenue" || name === "target" ? formatCurrency(v as number) : `${v} tamu`,
                    name === "revenue" ? "Pendapatan" : name === "target" ? "Target" : "Tamu"
                  ]}
                  contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }}
                />
                <Legend
                  formatter={n => n === "revenue" ? "Pendapatan" : n === "target" ? "Target" : "Tamu"}
                  wrapperStyle={{ fontSize: 12 }}
                />
                <Bar yAxisId="left" dataKey="revenue" fill="#059669" radius={[4, 4, 0, 0]} fillOpacity={0.85} barSize={22} />
                <Line yAxisId="left" type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={2} dot={false} strokeDasharray="4 4" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Guests Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Jumlah Tamu per Bulan — {year}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={monthlyRevenue}>
                <defs>
                  <linearGradient id="guestGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip
                  formatter={(v: unknown) => [`${v} tamu`, "Jumlah Tamu"]}
                  contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }}
                />
                <Area
                  type="monotone"
                  dataKey="guests"
                  stroke="#7c3aed"
                  strokeWidth={2}
                  fill="url(#guestGrad)"
                  dot={{ fill: "#7c3aed", r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">Rekap Bulanan {year}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/50">
                  <TableHead className="font-semibold">Bulan</TableHead>
                  <TableHead className="font-semibold text-right">Pendapatan</TableHead>
                  <TableHead className="font-semibold text-right">Target</TableHead>
                  <TableHead className="font-semibold text-right">Selisih</TableHead>
                  <TableHead className="font-semibold text-center">Jumlah Tamu</TableHead>
                  <TableHead className="font-semibold text-center">Pencapaian</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monthlyRevenue.map((m, i) => {
                  const diff = m.revenue - m.target;
                  const pct = Math.round((m.revenue / m.target) * 100);
                  const isBest = m.month === bestMonth.month;
                  return (
                    <TableRow key={i} className={`hover:bg-secondary/30 ${isBest ? "bg-emerald-50/60" : ""}`}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          {m.month}
                          {isBest && <Badge className="bg-emerald-100 text-emerald-700 border-0 text-[10px]">Terbaik</Badge>}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-semibold text-sm">
                        {formatCurrency(m.revenue)}
                      </TableCell>
                      <TableCell className="text-right text-sm text-muted-foreground">
                        {formatCurrency(m.target)}
                      </TableCell>
                      <TableCell className="text-right text-sm">
                        <span className={diff >= 0 ? "text-emerald-600 font-medium" : "text-red-600 font-medium"}>
                          {diff >= 0 ? "+" : ""}{formatCurrency(diff)}
                        </span>
                      </TableCell>
                      <TableCell className="text-center text-sm">{m.guests} tamu</TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center gap-2 justify-center">
                          <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${pct >= 100 ? "bg-emerald-500" : "bg-amber-500"}`}
                              style={{ width: `${Math.min(pct, 100)}%` }}
                            />
                          </div>
                          <span className={`text-xs font-medium ${pct >= 100 ? "text-emerald-600" : "text-amber-600"}`}>
                            {pct}%
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
