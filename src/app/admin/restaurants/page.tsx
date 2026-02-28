"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { apiClient } from "@/lib/api-client";
import type { Restaurant } from "@/lib/types";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw, Search, Eye, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";

const FILTER_TABS = [
  { value: "all", label: "Tous" },
  { value: "verified", label: "Verifies" },
  { value: "pending", label: "Non verifies" },
  { value: "open", label: "Ouverts" },
  { value: "closed", label: "Fermes" },
];

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiClient.getAllRestaurants();
      setRestaurants(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const filtered = restaurants.filter((r) => {
    if (filter === "verified" && !r.isVerified) return false;
    if (filter === "pending" && r.isVerified) return false;
    if (filter === "open" && !r.isOpen) return false;
    if (filter === "closed" && r.isOpen) return false;
    if (search) {
      const q = search.toLowerCase();
      return r.name.toLowerCase().includes(q) || r.city.toLowerCase().includes(q);
    }
    return true;
  });

  const handleVerify = async (id: string) => {
    try {
      await apiClient.verifyRestaurant(id);
      toast.success("Restaurant verifie");
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    }
  };

  const handleToggleOpen = async (id: string, isOpen: boolean) => {
    try {
      await apiClient.toggleRestaurantOpen(id, !isOpen);
      toast.success(isOpen ? "Restaurant ferme" : "Restaurant ouvert");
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
          <Input placeholder="Rechercher un restaurant..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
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
                <TableHead className="text-xs">Ville</TableHead>
                <TableHead className="text-xs">Cuisine</TableHead>
                <TableHead className="text-xs">Verifie</TableHead>
                <TableHead className="text-xs">Ouvert</TableHead>
                <TableHead className="text-xs text-right">Note</TableHead>
                <TableHead className="text-xs text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-400 py-12">Aucun restaurant trouve</TableCell>
                </TableRow>
              )}
              {filtered.map((r) => (
                <TableRow key={r._id}>
                  <TableCell className="font-medium text-sm">{r.name}</TableCell>
                  <TableCell className="text-sm text-gray-500">{r.city}</TableCell>
                  <TableCell className="text-xs text-gray-500">{r.cuisineType?.join(", ")}</TableCell>
                  <TableCell>
                    {r.isVerified ? (
                      <Badge className="bg-green-100 text-green-700 border-0 text-xs">Verifie</Badge>
                    ) : (
                      <Badge className="bg-orange-100 text-orange-700 border-0 text-xs">En attente</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    {r.isOpen ? (
                      <Badge className="bg-emerald-100 text-emerald-700 border-0 text-xs">Ouvert</Badge>
                    ) : (
                      <Badge className="bg-gray-100 text-gray-500 border-0 text-xs">Ferme</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-right">{r.rating?.toFixed(1) || "—"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      {!r.isVerified && (
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600" onClick={() => handleVerify(r._id)} title="Verifier">
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleToggleOpen(r._id, r.isOpen)} title={r.isOpen ? "Fermer" : "Ouvrir"}>
                        <XCircle className="w-4 h-4" />
                      </Button>
                      <Link href={`/admin/restaurants/${r._id}`}>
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
