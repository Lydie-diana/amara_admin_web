"use client";

import {
  ShoppingBag,
  DollarSign,
  Users,
  Truck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { formatCFA } from "@/lib/format";
import type { DashboardStats } from "@/lib/types";

interface KPICardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  trend?: string;
}

function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBg,
  iconColor,
  trend,
}: KPICardProps) {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
            <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
          </div>
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBg}`}
          >
            <Icon className={`w-5 h-5 ${iconColor}`} />
          </div>
        </div>
        {trend && (
          <div className="flex items-center gap-1 mt-3">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-xs font-medium text-emerald-600">
              {trend}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function KPICards({ stats }: { stats: DashboardStats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <KPICard
        title="Commandes du jour"
        value={String(stats.orders.today)}
        subtitle={`${stats.orders.total} au total`}
        icon={ShoppingBag}
        iconBg="bg-[#E62050]/10"
        iconColor="text-[#E62050]"
        trend={stats.orders.week > 0 ? `${stats.orders.week} cette semaine` : undefined}
      />
      <KPICard
        title="Revenu du jour"
        value={formatCFA(stats.revenue.today)}
        subtitle={`${formatCFA(stats.revenue.month)} ce mois`}
        icon={DollarSign}
        iconBg="bg-emerald-100"
        iconColor="text-emerald-600"
        trend={stats.revenue.week > 0 ? `${formatCFA(stats.revenue.week)} cette semaine` : undefined}
      />
      <KPICard
        title="Utilisateurs"
        value={String(stats.users.total)}
        subtitle={`${stats.users.clients} clients, ${stats.users.restaurants} restos`}
        icon={Users}
        iconBg="bg-blue-100"
        iconColor="text-blue-600"
      />
      <KPICard
        title="Livreurs en ligne"
        value={`${stats.drivers.online} / ${stats.drivers.total}`}
        subtitle={`${stats.restaurants.open} restaurants ouverts`}
        icon={Truck}
        iconBg="bg-purple-100"
        iconColor="text-purple-600"
      />
    </div>
  );
}
