"use client";

import { AuthProvider, useAuth } from "@/lib/auth";
import { SidebarProvider, useSidebar } from "@/lib/sidebar-context";
import { Sidebar } from "@/components/admin/sidebar";
import { Header } from "@/components/admin/header";
import { Utensils } from "lucide-react";

function AdminShell({ children }: { children: React.ReactNode }) {
  const { state } = useAuth();
  const { collapsed } = useSidebar();

  if (state === "loading") {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-[#E62050] flex items-center justify-center">
          <Utensils className="w-6 h-6 text-white" />
        </div>
        <div className="animate-spin w-8 h-8 border-4 border-[#E62050] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (state === "unauthenticated") {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Sidebar />
      <div
        className={`transition-all duration-300 ${
          collapsed ? "lg:pl-[72px]" : "lg:pl-[260px]"
        }`}
      >
        <Header />
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <SidebarProvider>
        <AdminShell>{children}</AdminShell>
      </SidebarProvider>
    </AuthProvider>
  );
}
