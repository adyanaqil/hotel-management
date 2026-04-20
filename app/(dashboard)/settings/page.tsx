"use client";

import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Settings, Hotel, Bell, Shield, CreditCard, Globe, Save
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Pengaturan" description="Konfigurasi sistem manajemen hotel" />

      <div className="p-6">
        <Tabs defaultValue="hotel" className="space-y-4">
          <TabsList className="bg-secondary">
            <TabsTrigger value="hotel" className="gap-2">
              <Hotel className="size-4" /> Profil Hotel
            </TabsTrigger>
            <TabsTrigger value="pricing" className="gap-2">
              <CreditCard className="size-4" /> Harga
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="size-4" /> Notifikasi
            </TabsTrigger>
            <TabsTrigger value="system" className="gap-2">
              <Settings className="size-4" /> Sistem
            </TabsTrigger>
          </TabsList>

          {/* Hotel Profile */}
          <TabsContent value="hotel">
            <Card>
              <CardHeader>
                <CardTitle>Informasi Hotel</CardTitle>
                <CardDescription>Data utama hotel yang ditampilkan pada laporan dan dokumen resmi</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Nama Hotel</Label>
                    <Input defaultValue="Hotel Syariah" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>No. Telepon</Label>
                    <Input defaultValue="+62 21 1234 5678" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Email</Label>
                    <Input defaultValue="info@hotelsyariah.com" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Website</Label>
                    <Input defaultValue="www.hotelsyariah.com" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Alamat Lengkap</Label>
                  <Textarea
                    defaultValue="Jl. Merdeka No. 123, Jakarta Pusat, DKI Jakarta 10110"
                    rows={2}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Jumlah Lantai</Label>
                    <Input type="number" defaultValue="3" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Total Kamar</Label>
                    <Input type="number" defaultValue="15" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Deskripsi Hotel</Label>
                  <Textarea
                    defaultValue="Hotel syariah yang memberikan kenyamanan dengan nuansa islami di pusat kota Jakarta."
                    rows={3}
                  />
                </div>
                <Button className="gap-2">
                  <Save className="size-4" /> Simpan Perubahan
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pricing */}
          <TabsContent value="pricing">
            <Card>
              <CardHeader>
                <CardTitle>Pengaturan Harga Kamar</CardTitle>
                <CardDescription>Atur harga dasar per tipe kamar per malam</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { type: "Standard", price: "350000", color: "bg-slate-100" },
                  { type: "Deluxe", price: "550000", color: "bg-cyan-100" },
                  { type: "Suite", price: "850000", color: "bg-violet-100" },
                  { type: "VIP", price: "1500000", color: "bg-emerald-100" },
                ].map(r => (
                  <div key={r.type} className="flex items-center gap-4 p-4 bg-secondary/40 rounded-lg">
                    <div className={`w-20 text-center py-1.5 rounded-md text-sm font-medium ${r.color}`}>
                      {r.type}
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label className="text-xs">Harga per Malam (Rp)</Label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Rp</span>
                        <Input defaultValue={r.price} type="number" className="max-w-36" />
                      </div>
                    </div>
                  </div>
                ))}

                <Separator />
                <div className="space-y-1.5">
                  <Label>Kebijakan Check-in / Check-out</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs text-muted-foreground">Waktu Check-in</Label>
                      <Input type="time" defaultValue="14:00" />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Waktu Check-out</Label>
                      <Input type="time" defaultValue="12:00" />
                    </div>
                  </div>
                </div>
                <Button className="gap-2">
                  <Save className="size-4" /> Simpan Harga
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Pengaturan Notifikasi</CardTitle>
                <CardDescription>Pilih notifikasi yang ingin Anda terima</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {[
                  { label: "Check-in Tamu Baru", desc: "Notifikasi saat tamu baru check-in", default: true },
                  { label: "Pengingat Check-out", desc: "Notifikasi 1 jam sebelum waktu check-out", default: true },
                  { label: "Reservasi Baru", desc: "Notifikasi saat ada reservasi masuk", default: true },
                  { label: "Pembatalan Reservasi", desc: "Notifikasi saat reservasi dibatalkan", default: true },
                  { label: "Laporan Harian", desc: "Kirim ringkasan laporan harian setiap pukul 23:00", default: false },
                  { label: "Kamar Perlu Dibersihkan", desc: "Notifikasi housekeeping setelah check-out", default: true },
                  { label: "Pembayaran Belum Lunas", desc: "Ingatkan tamu yang belum menyelesaikan pembayaran", default: false },
                ].map(n => (
                  <div key={n.label} className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium">{n.label}</p>
                      <p className="text-xs text-muted-foreground">{n.desc}</p>
                    </div>
                    <Switch defaultChecked={n.default} />
                  </div>
                ))}
                <Button className="gap-2 mt-2">
                  <Save className="size-4" /> Simpan Preferensi
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System */}
          <TabsContent value="system">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Bahasa & Regional</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Bahasa</Label>
                      <Select defaultValue="id">
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="id">Bahasa Indonesia</SelectItem>
                          <SelectItem value="en">English</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label>Zona Waktu</Label>
                      <Select defaultValue="wib">
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wib">WIB (UTC+7)</SelectItem>
                          <SelectItem value="wita">WITA (UTC+8)</SelectItem>
                          <SelectItem value="wit">WIT (UTC+9)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label>Format Tanggal</Label>
                      <Select defaultValue="dmy">
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                          <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                          <SelectItem value="ymd">YYYY-MM-DD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label>Mata Uang</Label>
                      <Select defaultValue="idr">
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="idr">IDR — Rupiah</SelectItem>
                          <SelectItem value="usd">USD — Dollar</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button className="gap-2">
                    <Save className="size-4" /> Simpan
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Keamanan Sistem</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <Label>Password Lama</Label>
                    <Input type="password" placeholder="Masukkan password lama" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label>Password Baru</Label>
                      <Input type="password" placeholder="Password baru" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Konfirmasi Password</Label>
                      <Input type="password" placeholder="Ulangi password" />
                    </div>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Shield className="size-4" /> Ubah Password
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
