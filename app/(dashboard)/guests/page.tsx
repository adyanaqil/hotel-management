"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
  Users, Search, Plus, MoreHorizontal, Eye, Edit, Phone, Mail,
  MapPin, CreditCard, Calendar, TrendingUp, Star
} from "lucide-react";
import { guests, reservations, Guest, formatCurrency } from "@/lib/data";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export default function GuestsPage() {
  const [search, setSearch] = useState("");
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);

  const filtered = guests.filter(g =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.email.toLowerCase().includes(search.toLowerCase()) ||
    g.phone.includes(search) ||
    g.idNumber.includes(search)
  );

  const guestReservations = selectedGuest
    ? reservations.filter(r => r.guestId === selectedGuest.id)
    : [];

  return (
    <>
      <PageHeader title="Data Tamu" description="Kelola informasi semua tamu hotel">
        <Button className="gap-2">
          <Plus className="size-4" /> Tambah Tamu
        </Button>
      </PageHeader>

      <div className="p-6 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total Tamu", value: guests.length, icon: <Users className="size-4" />, color: "text-foreground" },
            { label: "Tamu Aktif", value: guests.filter(g => reservations.some(r => r.guestId === g.id && r.status === "checked-in")).length, icon: <Star className="size-4" />, color: "text-emerald-600" },
            { label: "Total Kunjungan", value: guests.reduce((a, g) => a + g.totalStays, 0), icon: <Calendar className="size-4" />, color: "text-blue-600" },
            { label: "Total Pendapatan", value: formatCurrency(guests.reduce((a, g) => a + g.totalSpent, 0)), icon: <TrendingUp className="size-4" />, color: "text-violet-600" },
          ].map(s => (
            <Card key={s.label} className="py-4">
              <CardContent className="p-0 px-4">
                <div className={`${s.color} mb-1`}>{s.icon}</div>
                <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Cari nama, email, telepon, atau NIK..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/50">
                  <TableHead className="font-semibold">Tamu</TableHead>
                  <TableHead className="font-semibold">Kontak</TableHead>
                  <TableHead className="font-semibold">Identitas</TableHead>
                  <TableHead className="font-semibold">Kunjungan</TableHead>
                  <TableHead className="font-semibold">Total Belanja</TableHead>
                  <TableHead className="font-semibold">Terakhir Menginap</TableHead>
                  <TableHead className="text-right font-semibold">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map(guest => (
                  <TableRow key={guest.id} className="hover:bg-secondary/30 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="size-9 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 text-primary flex items-center justify-center font-bold text-sm">
                          {guest.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{guest.name}</p>
                          <p className="text-xs text-muted-foreground">{guest.nationality}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-0.5">
                        <p className="text-sm flex items-center gap-1">
                          <Phone className="size-3 text-muted-foreground" /> {guest.phone}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 truncate max-w-44">
                          <Mail className="size-3 shrink-0" /> {guest.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase">{guest.idType}</p>
                        <p className="text-sm font-mono">{guest.idNumber}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="font-bold text-primary">{guest.totalStays}</span>
                      <span className="text-xs text-muted-foreground"> kali</span>
                    </TableCell>
                    <TableCell className="font-semibold text-sm">
                      {formatCurrency(guest.totalSpent)}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {guest.lastStay
                        ? format(new Date(guest.lastStay), "d MMM yyyy", { locale: id })
                        : "—"
                      }
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-accent transition-colors">
                          <MoreHorizontal className="size-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2" onClick={() => setSelectedGuest(guest)}>
                            <Eye className="size-4" /> Lihat Detail
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2">
                            <Edit className="size-4" /> Edit Data
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {filtered.length === 0 && (
              <div className="text-center py-16 text-muted-foreground">
                <Users className="size-12 mx-auto mb-3 opacity-30" />
                <p>Tidak ada tamu ditemukan</p>
              </div>
            )}
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground text-right">
          Menampilkan {filtered.length} dari {guests.length} tamu
        </p>
      </div>

      {/* Guest Detail Dialog */}
      <Dialog open={!!selectedGuest} onOpenChange={() => setSelectedGuest(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Detail Tamu</DialogTitle>
          </DialogHeader>
          {selectedGuest && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="size-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/50 text-primary flex items-center justify-center font-bold text-2xl">
                  {selectedGuest.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{selectedGuest.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedGuest.nationality}</p>
                  <div className="flex gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">{selectedGuest.idType.toUpperCase()}</Badge>
                    <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/20">
                      {selectedGuest.totalStays} kunjungan
                    </Badge>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs text-muted-foreground">No. Telepon</p>
                  <p className="text-sm font-medium flex items-center gap-1.5">
                    <Phone className="size-3.5" /> {selectedGuest.phone}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium truncate flex items-center gap-1.5">
                    <Mail className="size-3.5 shrink-0" /> {selectedGuest.email}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs text-muted-foreground">No. Identitas</p>
                  <p className="text-sm font-mono">{selectedGuest.idNumber}</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs text-muted-foreground">Total Pengeluaran</p>
                  <p className="text-sm font-bold text-primary">{formatCurrency(selectedGuest.totalSpent)}</p>
                </div>
              </div>

              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground">Alamat</p>
                <p className="text-sm flex items-start gap-1.5">
                  <MapPin className="size-3.5 mt-0.5 shrink-0" /> {selectedGuest.address}
                </p>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-semibold mb-2">Riwayat Reservasi</p>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {guestReservations.length > 0 ? guestReservations.map(r => (
                    <div key={r.id} className="flex items-center justify-between p-2.5 bg-secondary rounded-lg text-sm">
                      <div>
                        <p className="font-medium">Kamar {r.roomNumber}</p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(r.checkIn), "d MMM", { locale: id })} - {format(new Date(r.checkOut), "d MMM yyyy", { locale: id })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(r.totalAmount)}</p>
                        <Badge variant="outline" className="text-xs mt-0.5">
                          {r.status === "checked-in" ? "Aktif" : r.status === "checked-out" ? "Selesai" : r.status}
                        </Badge>
                      </div>
                    </div>
                  )) : (
                    <p className="text-sm text-muted-foreground text-center py-4">Belum ada riwayat</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
