"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { ORDER_STATUS_CONFIG } from "@/lib/constants";
import { formatCFA, formatDate, truncateId } from "@/lib/format";
import type { EnrichedOrder, OrderHistoryEntry, OrderStatus, DriverProfile } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  User,
  Store,
  Truck,
  Clock,
  MapPin,
  CreditCard,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

const NEXT_STATUS: Record<string, { label: string; value: string }[]> = {
  pending: [
    { label: "Confirmer", value: "confirmed" },
    { label: "Annuler", value: "cancelled" },
  ],
  confirmed: [
    { label: "En preparation", value: "preparing" },
    { label: "Annuler", value: "cancelled" },
  ],
  preparing: [
    { label: "Prete", value: "ready" },
    { label: "Annuler", value: "cancelled" },
  ],
  ready: [
    { label: "Recuperee", value: "picked_up" },
    { label: "Annuler", value: "cancelled" },
  ],
  picked_up: [
    { label: "En livraison", value: "delivering" },
    { label: "Annuler", value: "cancelled" },
  ],
  delivering: [
    { label: "Livree", value: "delivered" },
    { label: "Annuler", value: "cancelled" },
  ],
};

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const [order, setOrder] = useState<EnrichedOrder | null>(null);
  const [history, setHistory] = useState<OrderHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusDialog, setStatusDialog] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [reason, setReason] = useState("");
  const [updating, setUpdating] = useState(false);
  const [assignDialog, setAssignDialog] = useState(false);
  const [onlineDrivers, setOnlineDrivers] = useState<DriverProfile[]>([]);
  const [selectedDriver, setSelectedDriver] = useState("");
  const [assigning, setAssigning] = useState(false);

  const loadOrder = useCallback(async () => {
    try {
      const [o, h] = await Promise.all([
        apiClient.getOrderDetail(orderId),
        apiClient.getOrderHistory(orderId),
      ]);
      setOrder(o);
      setHistory(h);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    loadOrder();
  }, [loadOrder]);

  const handleStatusUpdate = async () => {
    if (!selectedStatus) return;
    setUpdating(true);
    try {
      await apiClient.updateOrderStatus(
        orderId,
        selectedStatus,
        selectedStatus === "cancelled" ? reason : undefined
      );
      toast.success("Statut mis a jour");
      setStatusDialog(false);
      setSelectedStatus("");
      setReason("");
      loadOrder();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setUpdating(false);
    }
  };

  const openAssignDialog = async () => {
    try {
      const drivers = await apiClient.getOnlineDrivers();
      setOnlineDrivers(drivers);
      setAssignDialog(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    }
  };

  const handleAssignDriver = async () => {
    if (!selectedDriver) return;
    setAssigning(true);
    try {
      await apiClient.assignDriver(orderId, selectedDriver);
      toast.success("Livreur assigne");
      setAssignDialog(false);
      setSelectedDriver("");
      loadOrder();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setAssigning(false);
    }
  };

  const handleRetriggerDispatch = async () => {
    try {
      await apiClient.retriggerDispatch(orderId);
      toast.success("Dispatch relance");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Commande introuvable</p>
        <Button variant="outline" className="mt-4" onClick={() => router.back()}>
          Retour
        </Button>
      </div>
    );
  }

  const sc = ORDER_STATUS_CONFIG[order.status as OrderStatus];
  const nextStatuses = NEXT_STATUS[order.status] || [];

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Back + Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900">
              Commande {truncateId(order._id)}
            </h2>
            {sc && (
              <Badge className={`${sc.bg} ${sc.text} border-0`}>
                {sc.label}
              </Badge>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-1">
            {formatDate(order._creationTime)}
          </p>
        </div>
      </div>

      {/* Actions */}
      {nextStatuses.length > 0 && (
        <div className="flex gap-3 flex-wrap">
          {nextStatuses.map((ns) => (
            <Button
              key={ns.value}
              variant={ns.value === "cancelled" ? "outline" : "default"}
              className={
                ns.value === "cancelled"
                  ? "border-red-200 text-red-600 hover:bg-red-50"
                  : "bg-[#E62050] hover:bg-[#E5445E]"
              }
              onClick={() => {
                setSelectedStatus(ns.value);
                setStatusDialog(true);
              }}
            >
              {ns.label}
            </Button>
          ))}
          {!order.livreurId && (
            <Button variant="outline" onClick={openAssignDialog}>
              <Truck className="w-4 h-4 mr-2" />
              Assigner livreur
            </Button>
          )}
          {order.status === "ready" && (
            <Button variant="outline" onClick={handleRetriggerDispatch}>
              Relancer dispatch
            </Button>
          )}
        </div>
      )}

      {/* Info cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
                <User className="w-4 h-4 text-blue-600" />
              </div>
              <p className="font-medium text-sm">Client</p>
            </div>
            <p className="text-sm font-semibold">{order.clientName || "—"}</p>
            <p className="text-xs text-gray-500 mt-1">{order.clientPhone}</p>
            <p className="text-xs text-gray-500">{order.clientEmail}</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center">
                <Store className="w-4 h-4 text-orange-600" />
              </div>
              <p className="font-medium text-sm">Restaurant</p>
            </div>
            <p className="text-sm font-semibold">
              {order.restaurantName || "—"}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {order.restaurantAddress}
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-purple-100 flex items-center justify-center">
                <Truck className="w-4 h-4 text-purple-600" />
              </div>
              <p className="font-medium text-sm">Livreur</p>
            </div>
            <p className="text-sm font-semibold">
              {order.livreurName || "Non assigne"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Order items */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Articles commandes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">
                    {item.quantity}x {item.name}
                  </p>
                  {item.options &&
                    Object.entries(item.options).map(([k, v]) => (
                      <p key={k} className="text-xs text-gray-400">
                        {k}: {v}
                      </p>
                    ))}
                </div>
                <p className="text-sm font-medium">
                  {formatCFA(item.unitPrice * item.quantity)}
                </p>
              </div>
            ))}
          </div>
          <Separator className="my-4" />
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Sous-total</span>
              <span>{formatCFA(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Frais de livraison</span>
              <span>{formatCFA(order.deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Frais de service</span>
              <span>{formatCFA(order.serviceFee)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-base font-bold">
              <span>Total</span>
              <span className="text-[#E62050]">{formatCFA(order.total)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delivery + Payment info */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Adresse de livraison</p>
              <p className="text-sm text-gray-500 mt-1">
                {order.deliveryAddress}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4 flex items-start gap-3">
            <CreditCard className="w-5 h-5 text-gray-400 mt-0.5" />
            <div>
              <p className="text-sm font-medium">Paiement</p>
              <p className="text-sm text-gray-500 mt-1 capitalize">
                {order.paymentMethod?.replace("_", " ")} —{" "}
                <span
                  className={
                    order.paymentStatus === "paid"
                      ? "text-emerald-600"
                      : "text-orange-500"
                  }
                >
                  {order.paymentStatus}
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Timeline */}
      {history.length > 0 && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Historique</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {history.map((h, i) => {
                const fromConfig =
                  ORDER_STATUS_CONFIG[h.fromStatus as OrderStatus];
                const toConfig =
                  ORDER_STATUS_CONFIG[h.toStatus as OrderStatus];
                return (
                  <div key={h._id || i} className="flex items-start gap-3">
                    <div className="mt-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-500">
                          {fromConfig?.label || h.fromStatus}
                        </span>
                        <ChevronRight className="w-3 h-3 text-gray-300" />
                        <span className="font-medium">
                          {toConfig?.label || h.toStatus}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {formatDate(h._creationTime)}
                        {h.triggeredByRole && ` — ${h.triggeredByRole}`}
                      </p>
                      {h.reason && (
                        <p className="text-xs text-red-500 mt-0.5">
                          Raison: {h.reason}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Status update dialog */}
      <Dialog open={statusDialog} onOpenChange={setStatusDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Changer le statut</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-gray-500">
              Passer a :{" "}
              <span className="font-medium text-gray-900">
                {ORDER_STATUS_CONFIG[selectedStatus as OrderStatus]?.label ||
                  selectedStatus}
              </span>
            </p>
            {selectedStatus === "cancelled" && (
              <Textarea
                placeholder="Raison de l'annulation..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setStatusDialog(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleStatusUpdate}
              disabled={updating}
              className={
                selectedStatus === "cancelled"
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-[#E62050] hover:bg-[#E5445E]"
              }
            >
              {updating && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Confirmer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign driver dialog */}
      <Dialog open={assignDialog} onOpenChange={setAssignDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assigner un livreur</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            {onlineDrivers.length === 0 ? (
              <p className="text-sm text-gray-500">
                Aucun livreur en ligne disponible
              </p>
            ) : (
              <Select value={selectedDriver} onValueChange={setSelectedDriver}>
                <SelectTrigger>
                  <SelectValue placeholder="Choisir un livreur" />
                </SelectTrigger>
                <SelectContent>
                  {onlineDrivers.map((d) => (
                    <SelectItem key={d.userId} value={d.userId}>
                      {d.name || d.userId} — {d.vehicleType}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssignDialog(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleAssignDriver}
              disabled={assigning || !selectedDriver}
              className="bg-[#E62050] hover:bg-[#E5445E]"
            >
              {assigning && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Assigner
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
