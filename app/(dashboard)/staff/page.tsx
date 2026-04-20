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
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  UserCog, Search, Plus, MoreHorizontal, Eye, Edit,
  Phone, Mail, ShieldCheck, AlertCircle, Clock
} from "lucide-react";
import { staff, Staff, StaffRole, StaffStatus, staffRoleLabel, staffStatusLabel, formatCurrency } from "@/lib/data";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const statusColors: Record<StaffStatus, string> = {
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  inactive: "bg-red-100 text-red-700 border-red-200",
  "on-leave": "bg-amber-100 text-amber-700 border-amber-200",
};

const statusIcons: Record<StaffStatus, React.ReactNode> = {
  active: <ShieldCheck className="size-3" />,
  inactive: <AlertCircle className="size-3" />,
  "on-leave": <Clock className="size-3" />,
};

const roleColors: Record<StaffRole, string> = {
  admin: "bg-violet-100 text-violet-700",
  manager: "bg-blue-100 text-blue-700",
  receptionist: "bg-cyan-100 text-cyan-700",
  housekeeping: "bg-amber-100 text-amber-700",
  security: "bg-slate-100 text-slate-700",
};

export default function StaffPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = staff.filter(s => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.department.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || s.role === roleFilter;
    const matchStatus = statusFilter === "all" || s.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  const stats = {
    total: staff.length,
    active: staff.filter(s => s.status === "active").length,
    onLeave: staff.filter(s => s.status === "on-leave").length,
    inactive: staff.filter(s => s.status === "inactive").length,
    totalSalary: staff.filter(s => s.status === "active").reduce((a, s) => a + s.salary, 0),
  };

  return (
    <>
      <PageHeader title="Data Karyawan" description="Kelola informasi semua karyawan hotel">
        <Button className="gap-2">
          <Plus className="size-4" /> Tambah Karyawan
        </Button>
      </PageHeader>

      <div className="p-6 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: "Total Karyawan", value: stats.total, color: "text-foreground" },
            { label: "Aktif", value: stats.active, color: "text-emerald-600" },
            { label: "Cuti", value: stats.onLeave, color: "text-amber-600" },
            { label: "Nonaktif", value: stats.inactive, color: "text-red-600" },
            { label: "Total Gaji/Bulan", value: formatCurrency(stats.totalSalary), color: "text-violet-600" },
          ].map(s => (
            <Card key={s.label} className="py-3">
              <CardContent className="p-0 px-4 text-center">
                <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <Input
              placeholder="Cari nama, email, atau departemen..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={roleFilter} onValueChange={(v) => v && setRoleFilter(v)}>
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Semua Jabatan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Jabatan</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="manager">Manager</SelectItem>
              <SelectItem value="receptionist">Resepsionis</SelectItem>
              <SelectItem value="housekeeping">Housekeeping</SelectItem>
              <SelectItem value="security">Security</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={(v) => v && setStatusFilter(v)}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Semua Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="active">Aktif</SelectItem>
              <SelectItem value="on-leave">Cuti</SelectItem>
              <SelectItem value="inactive">Nonaktif</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/50">
                  <TableHead className="font-semibold">Karyawan</TableHead>
                  <TableHead className="font-semibold">Kontak</TableHead>
                  <TableHead className="font-semibold">Jabatan</TableHead>
                  <TableHead className="font-semibold">Departemen</TableHead>
                  <TableHead className="font-semibold">Tanggal Bergabung</TableHead>
                  <TableHead className="font-semibold">Gaji</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="text-right font-semibold">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map(member => (
                  <TableRow key={member.id} className="hover:bg-secondary/30 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="size-9 rounded-full bg-gradient-to-br from-violet-400 to-blue-500 text-white flex items-center justify-center font-bold text-sm">
                          {member.name.charAt(0)}
                        </div>
                        <p className="font-medium text-sm">{member.name}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-0.5">
                        <p className="text-sm flex items-center gap-1">
                          <Phone className="size-3 text-muted-foreground" /> {member.phone}
                        </p>
                        <p className="text-xs text-muted-foreground truncate max-w-44 flex items-center gap-1">
                          <Mail className="size-3 shrink-0" /> {member.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${roleColors[member.role]} border-0 text-xs`}>
                        {staffRoleLabel[member.role]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{member.department}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {format(new Date(member.joinDate), "d MMM yyyy", { locale: id })}
                    </TableCell>
                    <TableCell className="font-semibold text-sm">
                      {formatCurrency(member.salary)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`${statusColors[member.status]} text-xs gap-1`}>
                        {statusIcons[member.status]}
                        {staffStatusLabel[member.status]}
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
                <UserCog className="size-12 mx-auto mb-3 opacity-30" />
                <p>Tidak ada karyawan ditemukan</p>
              </div>
            )}
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground text-right">
          Menampilkan {filtered.length} dari {staff.length} karyawan
        </p>
      </div>
    </>
  );
}
