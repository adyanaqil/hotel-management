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
  Dialog, DialogContent, DialogDescription,
  DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  BedDouble, Search, Plus, Wrench, Sparkles, CheckCircle2
} from "lucide-react";
import {
  rooms, Room, RoomType, RoomStatus,
  roomTypeLabel, roomStatusLabel, formatCurrency
} from "@/lib/data";

const statusColors: Record<RoomStatus, string> = {
  available: "bg-emerald-100 text-emerald-700 border-emerald-200",
  occupied: "bg-blue-100 text-blue-700 border-blue-200",
  maintenance: "bg-red-100 text-red-700 border-red-200",
  cleaning: "bg-amber-100 text-amber-700 border-amber-200",
};

const statusIcons: Record<RoomStatus, React.ReactNode> = {
  available: <CheckCircle2 className="size-3" />,
  occupied: <BedDouble className="size-3" />,
  maintenance: <Wrench className="size-3" />,
  cleaning: <Sparkles className="size-3" />,
};

const typeColors: Record<RoomType, string> = {
  standard: "bg-slate-100 text-slate-700",
  deluxe: "bg-cyan-100 text-cyan-700",
  suite: "bg-violet-100 text-violet-700",
  vip: "bg-emerald-100 text-emerald-700",
};

export default function RoomsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const filtered = rooms.filter(r => {
    const matchSearch = r.number.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || r.type === typeFilter;
    const matchStatus = statusFilter === "all" || r.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  const statCounts = {
    total: rooms.length,
    available: rooms.filter(r => r.status === "available").length,
    occupied: rooms.filter(r => r.status === "occupied").length,
    maintenance: rooms.filter(r => r.status === "maintenance").length,
    cleaning: rooms.filter(r => r.status === "cleaning").length,
  };

  return (
    <>
      <PageHeader title="Manajemen Kamar" description="Kelola semua kamar hotel" />

      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: "Total", value: statCounts.total, color: "text-foreground" },
            { label: "Tersedia", value: statCounts.available, color: "text-emerald-600" },
            { label: "Terisi", value: statCounts.occupied, color: "text-blue-600" },
            { label: "Dibersihkan", value: statCounts.cleaning, color: "text-amber-600" },
            { label: "Maintenance", value: statCounts.maintenance, color: "text-red-600" },
          ].map(s => (
            <Card key={s.label} className="text-center py-3">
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
              placeholder="Cari nomor kamar..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={typeFilter} onValueChange={(v) => v && setTypeFilter(v)}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Tipe Kamar" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Tipe</SelectItem>
              <SelectItem value="standard">Standard</SelectItem>
              <SelectItem value="deluxe">Deluxe</SelectItem>
              <SelectItem value="suite">Suite</SelectItem>
              <SelectItem value="vip">VIP</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="available">Tersedia</SelectItem>
              <SelectItem value="occupied">Terisi</SelectItem>
              <SelectItem value="cleaning">Sedang Dibersihkan</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
            </SelectContent>
          </Select>
          <Button className="gap-2">
            <Plus className="size-4" /> Tambah Kamar
          </Button>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(room => (
            <Card
              key={room.id}
              className="cursor-pointer hover:shadow-md transition-all hover:-translate-y-0.5 group"
              onClick={() => setSelectedRoom(room)}
            >
              <CardContent className="pt-4 pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-lg font-bold">Kamar {room.number}</p>
                    <p className="text-xs text-muted-foreground">Lantai {room.floor}</p>
                  </div>
                  <Badge className={`${typeColors[room.type]} border-0 text-xs`}>
                    {roomTypeLabel[room.type]}
                  </Badge>
                </div>

                <div className="flex items-center gap-1.5 mb-3">
                  <Badge variant="outline" className={`${statusColors[room.status]} text-xs gap-1`}>
                    {statusIcons[room.status]}
                    {roomStatusLabel[room.status]}
                  </Badge>
                </div>

                <div className="border-t pt-3 mt-3">
                  <p className="text-base font-semibold text-primary">
                    {formatCurrency(room.pricePerNight)}
                    <span className="text-xs text-muted-foreground font-normal">/malam</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Kapasitas {room.capacity} orang
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 mt-3">
                  {room.amenities.slice(0, 3).map(a => (
                    <span key={a} className="text-[10px] bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded">
                      {a}
                    </span>
                  ))}
                  {room.amenities.length > 3 && (
                    <span className="text-[10px] text-muted-foreground">+{room.amenities.length - 3}</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <BedDouble className="size-12 mx-auto mb-3 opacity-30" />
            <p>Tidak ada kamar yang ditemukan</p>
          </div>
        )}
      </div>

      {/* Room Detail Dialog */}
      <Dialog open={!!selectedRoom} onOpenChange={() => setSelectedRoom(null)}>
        {selectedRoom && (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Detail Kamar {selectedRoom.number}</DialogTitle>
              <DialogDescription>Lantai {selectedRoom.floor} • {roomTypeLabel[selectedRoom.type]}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Badge className={`${statusColors[selectedRoom.status]} border-0`}>
                  {statusIcons[selectedRoom.status]}
                  <span className="ml-1">{roomStatusLabel[selectedRoom.status]}</span>
                </Badge>
                <Badge className={`${typeColors[selectedRoom.type]} border-0`}>
                  {roomTypeLabel[selectedRoom.type]}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-secondary rounded-lg">
                  <p className="text-xs text-muted-foreground">Harga/Malam</p>
                  <p className="font-semibold text-primary mt-0.5">{formatCurrency(selectedRoom.pricePerNight)}</p>
                </div>
                <div className="p-3 bg-secondary rounded-lg">
                  <p className="text-xs text-muted-foreground">Kapasitas</p>
                  <p className="font-semibold mt-0.5">{selectedRoom.capacity} orang</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-2">Fasilitas</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRoom.amenities.map(a => (
                    <span key={a} className="text-xs bg-secondary px-2 py-1 rounded-md">{a}</span>
                  ))}
                </div>
              </div>

              {selectedRoom.lastCleaned && (
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
                  <p className="text-xs text-emerald-700">Terakhir dibersihkan: <span className="font-medium">{selectedRoom.lastCleaned}</span></p>
                </div>
              )}

              <div className="flex gap-2 pt-1">
                <Button className="flex-1">Edit Kamar</Button>
                <Button variant="outline" className="flex-1">Lihat Riwayat</Button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
