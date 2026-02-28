"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";
import { VEHICLE_LABELS } from "@/lib/constants";
import type { DriverProfile } from "@/lib/types";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw, Search, Eye, CheckCircle, Star } from "lucide-react";
import { toast } from "sonner";

const FILTER_TABS = [
  { value: "all", label: "Tous" },
  { value: "verified", label: "Verifies" },
  { value: "unverified", label: "Non verifies" },
  { value: "online", label: "En ligne" },
];

export default function DriversPage() {
  const [drivers, setDrivers] = useState<DriverProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = filter === "online"
        ? await apiClient.getOnlineDrivers()
        : await apiClient.getAllDrivers();
      setDrivers(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { loadData(); }, [loadData]);

  const filtered = drivers.filter((d) => {
    if (filter === "verified" && !d.isVerified) return false;
    if (filter === "unverified" && d.isVerified) return false;
    if (search) {
      const q = search.toLowerCase();
      return d.name?.toLowerCase().includes(q) || d.email?.toLowerCase().includes(q) || d.phone?.includes(q);
    }
    return true;
  });

  const handleVerify = async (userId: string) => {
    try {
      await apiClient.verifyDriver(userId);
      toast.success("Livreur verifie");
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === tab.value
                ? "bg-[#E62050] text-white"
                : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Rechercher un livreur..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Button variant="outline" size="icon" onClick={loadData}>
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-14 rounded-lg" />)}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">Nom</TableHead>
                <TableHead className="text-xs">Email</TableHead>
                <TableHead className="text-xs">Vehicule</TableHead>
                <TableHead className="text-xs">Verifie</TableHead>
                <TableHead className="text-xs">En ligne</TableHead>
                <TableHead className="text-xs text-right">Livraisons</TableHead>
                <TableHead className="text-xs text-right">Note</TableHead>
                <TableHead className="text-xs text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-gray-400 py-12">Aucun livreur</TableCell>
                </TableRow>
              )}
              {filtered.map((d) => (
                <TableRow key={d._id}>
                  <TableCell className="font-medium text-sm">{d.name || "—"}</TableCell>
                  <TableCell className="text-sm text-gray-500">{d.email || "—"}</TableCell>
                  <TableCell className="text-sm text-gray-500">{VEHICLE_LABELS[d.vehicleType] || d.vehicleType}</TableCell>
                  <TableCell>
                    {d.isVerified ? (
                      <Badge className="bg-green-100 text-green-700 border-0 text-xs">Oui</Badge>
                    ) : (
                      <Badge className="bg-orange-100 text-orange-700 border-0 text-xs">Non</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    {d.isOnline ? (
                      <Badge className="bg-emerald-100 text-emerald-700 border-0 text-xs">En ligne</Badge>
                    ) : (
                      <Badge className="bg-gray-100 text-gray-500 border-0 text-xs">Hors ligne</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-right">{d.totalDeliveries}</TableCell>
                  <TableCell className="text-sm text-right">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      {d.rating?.toFixed(1) || "—"}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      {!d.isVerified && (
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600" onClick={() => handleVerify(d.userId)} title="Verifier">
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      )}
                      <Link href={`/admin/drivers/${d.userId}`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
