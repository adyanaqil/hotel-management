"use client";

import { Bell, Search } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import { id } from "date-fns/locale";

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-white/80 backdrop-blur-sm px-4 sticky top-0 z-10">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />

      <div className="flex-1">
        <div className="flex flex-col">
          <h1 className="text-base font-semibold text-foreground leading-tight">{title}</h1>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Cari..."
            className="w-48 pl-8 h-9 bg-secondary border-0 focus-visible:ring-1"
          />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="relative inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-accent transition-colors">
            <Bell className="h-4 w-4" />
            <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-destructive">
              3
            </Badge>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">Notifikasi</p>
                <p className="text-xs text-muted-foreground">
                  {format(new Date(), "EEEE, d MMMM yyyy", { locale: id })}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem className="flex-col items-start gap-1">
                <p className="text-sm font-medium">Check-out Hari Ini</p>
                <p className="text-xs text-muted-foreground">Kamar 202 - Muhammad Ridwan perlu check-out</p>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex-col items-start gap-1">
                <p className="text-sm font-medium">Reservasi Pending</p>
                <p className="text-xs text-muted-foreground">Lisa Chen - Kamar 302 menunggu konfirmasi</p>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex-col items-start gap-1">
                <p className="text-sm font-medium">Maintenance Kamar 204</p>
                <p className="text-xs text-muted-foreground">Kamar 204 masih dalam proses perbaikan</p>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {children}
      </div>
    </header>
  );
}
