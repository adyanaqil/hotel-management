import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset } from "@/components/ui/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <div className="flex flex-col min-h-svh overflow-y-auto">
          {children}
        </div>
      </SidebarInset>
    </>
  );
}
