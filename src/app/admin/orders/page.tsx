"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { ORDER_STATUS_CONFIG } from "@/lib/constants";
import { formatCFA, formatRelative, truncateId } from "@/lib/format";
import type { EnrichedOrder, OrderStatus } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RefreshCw, Search, Eye } from "lucide-react";
import { toast } from "sonner";

const STATUS_TABS: { value: string; label: string }[] = [
  { value: "all", label: "Toutes" },
  { value: "pending", label: "En attente" },
  { value: "confirmed", label: "Confirmees" },
  { value: "preparing", label: "En preparation" },
  { value: "ready", label: "Pretes" },
  { value: "delivering", label: "En livraison" },
  { value: "delivered", label: "Livrees" },
  { value: "cancelled", label: "Annulees" },
];

export default function OrdersPage() {
  const searchParams = useSearchParams();
  const initialStatus = searchParams.get("status") || "all";
  const [orders, setOrders] = useState<EnrichedOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(initialStatus);
  const [search, setSearch] = useState("");

  const loadOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = activeTab !== "all" ? { status: activeTab } : {};
      const data = await apiClient.getAllOrders(params);
      setOrders(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const filtered = orders.filter((o) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      o.clientName?.toLowerCase().includes(q) ||
      o.restaurantName?.toLowerCase().includes(q) ||
      o._id.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.value
                ? "bg-[#E62050] text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search + Refresh */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Rechercher par client, restaurant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" size="icon" onClick={loadOrders}>
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      {/* Table */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-14 rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">ID</TableHead>
                <TableHead className="text-xs">Client</TableHead>
                <TableHead className="text-xs">Restaurant</TableHead>
                <TableHead className="text-xs">Statut</TableHead>
                <TableHead className="text-xs">Paiement</TableHead>
                <TableHead className="text-xs text-right">Total</TableHead>
                <TableHead className="text-xs text-right">Date</TableHead>
                <TableHead className="text-xs text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="text-center text-gray-400 py-12"
                  >
                    Aucune commande trouvee
                  </TableCell>
                </TableRow>
              )}
              {filtered.map((order) => {
                const sc = ORDER_STATUS_CONFIG[order.status as OrderStatus];
                return (
                  <TableRow key={order._id}>
                    <TableCell className="font-mono text-xs text-gray-500">
                      {truncateId(order._id)}
                    </TableCell>
                    <TableCell className="text-sm">
                      {order.clientName || "—"}
                    </TableCell>
                    <TableCell className="text-sm">
                      {order.restaurantName || "—"}
                    </TableCell>
                    <TableCell>
                      {sc && (
                        <Badge
                          variant="secondary"
                          className={`${sc.bg} ${sc.text} text-xs border-0`}
                        >
                          {sc.label}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-gray-500 capitalize">
                      {order.paymentMethod?.replace("_", " ")}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-right">
                      {formatCFA(order.total)}
                    </TableCell>
                    <TableCell className="text-xs text-gray-400 text-right">
                      {formatRelative(order._creationTime)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/admin/orders/${order._id}`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
