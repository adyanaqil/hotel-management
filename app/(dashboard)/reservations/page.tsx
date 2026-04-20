"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CalendarCheck, Search, Plus, MoreHorizontal,
  Eye, Edit, Trash2, LogIn, LogOut, XCircle
} from "lucide-react";
import {
  reservations, Reservation, ReservationStatus, rooms,
  reservationStatusLabel, roomTypeLabel, formatCurrency
} from "@/lib/data";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const statusColors: Record<ReservationStatus, string> = {
  pending: "bg-amber-100 text-amber-700 border-amber-200",
  confirmed: "bg-blue-100 text-blue-700 border-blue-200",
  "checked-in": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "checked-out": "bg-slate-100 text-slate-600 border-slate-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

export default function ReservationsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showAdd, setShowAdd] = useState(false);

  const filtered = reservations.filter(r => {
    const matchSearch =
      r.guestName.toLowerCase().includes(search.toLowerCase()) ||
      r.roomNumber.includes(search) ||
      r.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = {
    all: reservations.length,
    pending: reservations.filter(r => r.status === "pending").length,
    confirmed: reservations.filter(r => r.status === "confirmed").length,
    checkedIn: reservations.filter(r => r.status === "checked-in").length,
    checkedOut: reservations.filter(r => r.status === "checked-out").length,
    cancelled: reservations.filter(r => r.status === "cancelled").length,
  };

  return (
    <>
      <PageHeader title="Reservasi" description="Kelola semua reservasi dan pemesanan kamar">
        <Button onClick={() => setShowAdd(true)} className="gap-2">
          <Plus className="size-4" /> Reservasi Baru
        </Button>
      </PageHeader>

      <div className="p-6 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {[
            { label: "Total", value: stats.all, color: "text-foreground" },
            { label: "Pending", value: stats.pending, color: "text-amber-600" },
            { label: "Konfirmasi", value: stats.confirmed, color: "text-blue-600" },
            { label: "Check In", value: stats.checkedIn, color: "text-emerald-600" },
            { label: "Check Out", value: stats.checkedOut, color: "text-slate-500" },
            { label: "Batal", value: stats.cancelled, color: "text-red-600" },
          ].map(s => (
            <Card
              key={s.label}
              className="text-center py-3 cursor-pointer hover:shadow-sm transition-shadow"
              onClick={() => setStatusFilter(
                s.label === "Total" ? "all" :
                s.label === "Pending" ? "pending" :
                s.label === "Konfirmasi" ? "confirmed" :
                s.label === "Check In" ? "checked-in" :
                s.label === "Check Out" ? "checked-out" : "cancelled"
              )}
            >
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <Input
              placeholder="Cari nama tamu, nomor kamar, atau ID..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Semua Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="pending">Menunggu</SelectItem>
              <SelectItem value="confirmed">Dikonfirmasi</SelectItem>
              <SelectItem value="checked-in">Check In</SelectItem>
              <SelectItem value="checked-out">Check Out</SelectItem>
              <SelectItem value="cancelled">Dibatalkan</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/50">
                  <TableHead className="font-semibold">ID</TableHead>
                  <TableHead className="font-semibold">Tamu</TableHead>
                  <TableHead className="font-semibold">Kamar</TableHead>
                  <TableHead className="font-semibold">Check In</TableHead>
                  <TableHead className="font-semibold">Check Out</TableHead>
                  <TableHead className="font-semibold">Malam</TableHead>
                  <TableHead className="font-semibold">Total</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="text-right font-semibold">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map(res => (
                  <TableRow key={res.id} className="hover:bg-secondary/30 transition-colors">
                    <TableCell className="font-mono text-xs text-muted-foreground">{res.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                          {res.guestName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{res.guestName}</p>
                          <p className="text-xs text-muted-foreground">Oleh: {res.createdBy}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">Kamar {res.roomNumber}</p>
                        <p className="text-xs text-muted-foreground">{roomTypeLabel[res.roomType]}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">
                      {format(new Date(res.checkIn), "d MMM yyyy", { locale: id })}
                    </TableCell>
                    <TableCell className="text-sm">
                      {format(new Date(res.checkOut), "d MMM yyyy", { locale: id })}
                    </TableCell>
                    <TableCell className="text-sm text-center">{res.nights}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-semibold text-sm">{formatCurrency(res.totalAmount)}</p>
                        {res.paidAmount < res.totalAmount && (
                          <p className="text-xs text-amber-600">
                            Sisa: {formatCurrency(res.totalAmount - res.paidAmount)}
                          </p>
                        )}
                        {res.paidAmount >= res.totalAmount && res.paidAmount > 0 && (
                          <p className="text-xs text-emerald-600">Lunas</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`${statusColors[res.status]} text-xs`}>
                        {reservationStatusLabel[res.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-accent transition-colors">
                          <MoreHorizontal className="size-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <Eye className="size-4" /> Lihat Detail
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Edit className="size-4" /> Edit
                          </DropdownMenuItem>
                          {res.status === "confirmed" && (
                            <DropdownMenuItem className="gap-2 text-emerald-600">
                              <LogIn className="size-4" /> Proses Check In
                            </DropdownMenuItem>
                          )}
                          {res.status === "checked-in" && (
                            <DropdownMenuItem className="gap-2 text-blue-600">
                              <LogOut className="size-4" /> Proses Check Out
                            </DropdownMenuItem>
                          )}
                          {(res.status === "pending" || res.status === "confirmed") && (
                            <DropdownMenuItem className="gap-2 text-red-600">
                              <XCircle className="size-4" /> Batalkan
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {filtered.length === 0 && (
              <div className="text-center py-16 text-muted-foreground">
                <CalendarCheck className="size-12 mx-auto mb-3 opacity-30" />
                <p>Tidak ada reservasi ditemukan</p>
              </div>
            )}
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground text-right">
          Menampilkan {filtered.length} dari {reservations.length} reservasi
        </p>
      </div>

      {/* Add Reservation Dialog */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Reservasi Baru</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Nama Tamu</Label>
                <Input placeholder="Nama lengkap" />
              </div>
              <div className="space-y-1.5">
                <Label>No. Telepon</Label>
                <Input placeholder="08xxxxxxxxxx" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Tipe Kamar</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Pilih tipe" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard - Rp 350.000</SelectItem>
                    <SelectItem value="deluxe">Deluxe - Rp 550.000</SelectItem>
                    <SelectItem value="suite">Suite - Rp 850.000</SelectItem>
                    <SelectItem value="vip">VIP - Rp 1.500.000</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Nomor Kamar</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Pilih kamar" /></SelectTrigger>
                  <SelectContent>
                    {rooms.filter(r => r.status === "available").map(r => (
                      <SelectItem key={r.id} value={r.id}>
                        Kamar {r.number} ({roomTypeLabel[r.type]})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Check In</Label>
                <Input type="date" defaultValue={format(new Date(), "yyyy-MM-dd")} />
              </div>
              <div className="space-y-1.5">
                <Label>Check Out</Label>
                <Input type="date" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Catatan (Opsional)</Label>
              <Textarea placeholder="Permintaan khusus..." rows={2} />
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <Button className="flex-1">Simpan Reservasi</Button>
            <Button variant="outline" onClick={() => setShowAdd(false)} className="flex-1">Batal</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
