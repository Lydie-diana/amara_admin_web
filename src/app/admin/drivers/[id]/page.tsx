"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { VEHICLE_LABELS } from "@/lib/constants";
import type { DriverProfile, AdminUser } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Bike, Star, Package, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function DriverDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [driver, setDriver] = useState<(DriverProfile & Partial<AdminUser>) | null>(null);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);

  const loadData = useCallback(async () => {
    try {
      // Get all drivers and find the one matching
      const drivers = await apiClient.getAllDrivers();
      const found = drivers.find((d) => d.userId === id);
      if (found) setDriver(found);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { loadData(); }, [loadData]);

  const handleVerify = async () => {
    setVerifying(true);
    try {
      await apiClient.verifyDriver(id);
      toast.success("Livreur verifie");
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setVerifying(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  if (!driver) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Livreur introuvable</p>
        <Button variant="outline" className="mt-4" onClick={() => router.back()}>Retour</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900">{driver.name || "Livreur"}</h2>
            {driver.isVerified ? (
              <Badge className="bg-green-100 text-green-700 border-0">Verifie</Badge>
            ) : (
              <Badge className="bg-orange-100 text-orange-700 border-0">Non verifie</Badge>
            )}
            {driver.isOnline ? (
              <Badge className="bg-emerald-100 text-emerald-700 border-0">En ligne</Badge>
            ) : (
              <Badge className="bg-gray-100 text-gray-500 border-0">Hors ligne</Badge>
            )}
          </div>
        </div>
        {!driver.isVerified && (
          <Button className="bg-[#E62050] hover:bg-[#E5445E]" onClick={handleVerify} disabled={verifying}>
            {verifying ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-2" />}
            Verifier
          </Button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5 text-center">
            <Package className="w-6 h-6 text-[#E62050] mx-auto mb-2" />
            <p className="text-2xl font-bold">{driver.totalDeliveries}</p>
            <p className="text-xs text-gray-500">Livraisons</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5 text-center">
            <Star className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
            <p className="text-2xl font-bold">{driver.rating?.toFixed(1) || "—"}</p>
            <p className="text-xs text-gray-500">Note</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5 text-center">
            <Bike className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-bold">{VEHICLE_LABELS[driver.vehicleType] || driver.vehicleType}</p>
            <p className="text-xs text-gray-500">Vehicule</p>
          </CardContent>
        </Card>
      </div>

      {/* Info */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Informations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Email</span>
            <span>{driver.email || "—"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Telephone</span>
            <span>{driver.phone || "—"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Plaque</span>
            <span>{driver.vehiclePlate || "—"}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">N° permis</span>
            <span>{driver.licenseNumber || "—"}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
