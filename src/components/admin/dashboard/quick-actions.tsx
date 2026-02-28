"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag, Store, Truck, AlertCircle } from "lucide-react";
import type { DashboardStats } from "@/lib/types";

export function QuickActions({ stats }: { stats: DashboardStats }) {
  const actions = [
    {
      href: "/admin/orders?status=pending",
      icon: ShoppingBag,
      label: "Commandes en attente",
      count: stats.orders.statusCounts.pending || 0,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      href: "/admin/restaurants?filter=pending",
      icon: AlertCircle,
      label: "Restaurants non verifies",
      count: stats.restaurants.pendingVerification,
      color: "text-red-600",
      bg: "bg-red-100",
    },
    {
      href: "/admin/restaurants?filter=open",
      icon: Store,
      label: "Restaurants ouverts",
      count: stats.restaurants.open,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      href: "/admin/drivers?filter=online",
      icon: Truck,
      label: "Livreurs en ligne",
      count: stats.drivers.online,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
  ];

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">
          Actions rapides
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.bg}`}
              >
                <action.icon className={`w-5 h-5 ${action.color}`} />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900">
                  {action.count}
                </p>
                <p className="text-xs text-gray-500">{action.label}</p>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
