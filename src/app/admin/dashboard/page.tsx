"use client";

import { useEffect, useState, useCallback } from "react";
import { apiClient } from "@/lib/api-client";
import { KPICards } from "@/components/admin/dashboard/kpi-cards";
import { OrderStatusChart } from "@/components/admin/dashboard/order-status-chart";
import { RevenueChart } from "@/components/admin/dashboard/revenue-chart";
import { RecentOrdersTable } from "@/components/admin/dashboard/recent-orders-table";
import { QuickActions } from "@/components/admin/dashboard/quick-actions";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import type { DashboardStats, EnrichedOrder } from "@/lib/types";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<EnrichedOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const [s, o] = await Promise.all([
        apiClient.getDashboardStats(),
        apiClient.getRecentOrders(10),
      ]);
      setStats(s);
      setRecentOrders(o);
      if (isRefresh) toast.success("Donnees actualisees");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erreur de chargement";
      toast.error(msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Auto-refresh every 30s
  useEffect(() => {
    const interval = setInterval(() => loadData(), 30000);
    return () => clearInterval(interval);
  }, [loadData]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-4">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
        <Skeleton className="h-80 rounded-xl" />
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-gray-500">Impossible de charger les donnees</p>
        <Button onClick={() => loadData(true)} variant="outline">
          Reessayer
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Refresh button */}
      <div className="flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={() => loadData(true)}
          disabled={refreshing}
          className="gap-2"
        >
          <RefreshCw
            className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
          />
          Actualiser
        </Button>
      </div>

      {/* KPI Cards */}
      <KPICards stats={stats} />

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-4">
        <OrderStatusChart statusCounts={stats.orders.statusCounts} />
        <RevenueChart revenue={stats.revenue} />
      </div>

      {/* Quick actions + Recent orders */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1">
          <QuickActions stats={stats} />
        </div>
        <div className="lg:col-span-2">
          <RecentOrdersTable orders={recentOrders} />
        </div>
      </div>
    </div>
  );
}
