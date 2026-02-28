"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  Store,
  Users,
  Truck,
  Megaphone,
  Grid3X3,
  Settings,
  FileText,
  ChevronLeft,
  ChevronRight,
  Utensils,
  LogOut,
  X,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useSidebar } from "@/lib/sidebar-context";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const navItems = [
  { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/orders", icon: ShoppingBag, label: "Commandes" },
  { href: "/admin/restaurants", icon: Store, label: "Restaurants" },
  { href: "/admin/users", icon: Users, label: "Utilisateurs" },
  { href: "/admin/drivers", icon: Truck, label: "Livreurs" },
  { href: "/admin/promotions", icon: Megaphone, label: "Promotions" },
  { href: "/admin/categories", icon: Grid3X3, label: "Categories" },
  { href: "/admin/business-rules", icon: Settings, label: "Regles metier" },
  { href: "/admin/audit-logs", icon: FileText, label: "Audit" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar();

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "A";

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5">
        <div className="w-10 h-10 rounded-xl bg-[#E62050] flex items-center justify-center shrink-0">
          <Utensils className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden flex-1">
            <p className="text-white font-bold text-lg leading-tight">Amara</p>
            <p className="text-[#B6AEB9] text-xs">Super Admin</p>
          </div>
        )}
        {/* Mobile close */}
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden text-[#B6AEB9] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                isActive
                  ? "bg-[#E62050]/15 text-[#E62050]"
                  : "text-[#B6AEB9] hover:bg-white/5 hover:text-white"
              }`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon
                className={`w-5 h-5 shrink-0 ${
                  isActive ? "text-[#E62050]" : "group-hover:text-white"
                }`}
              />
              {!collapsed && (
                <span className="text-sm font-medium truncate">
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle - desktop only */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex mx-3 mb-2 items-center justify-center py-2 rounded-lg text-[#B6AEB9] hover:bg-white/5 hover:text-white transition-colors"
      >
        {collapsed ? (
          <ChevronRight className="w-5 h-5" />
        ) : (
          <>
            <ChevronLeft className="w-5 h-5 mr-2" />
            <span className="text-xs">Reduire</span>
          </>
        )}
      </button>

      {/* User section */}
      <div className="border-t border-white/5 px-3 py-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-9 h-9 shrink-0">
            <AvatarFallback className="bg-[#E62050]/20 text-[#E62050] text-xs font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user?.name}
              </p>
              <p className="text-xs text-[#B6AEB9] truncate">{user?.role}</p>
            </div>
          )}
          <button
            onClick={logout}
            className="text-[#B6AEB9] hover:text-[#E74C3C] transition-colors shrink-0"
            title="Se deconnecter"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex fixed left-0 top-0 h-screen bg-[#1F172B] flex-col z-50 transition-all duration-300 ${
          collapsed ? "w-[72px]" : "w-[260px]"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`lg:hidden fixed left-0 top-0 h-screen w-[260px] bg-[#1F172B] flex flex-col z-50 transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
