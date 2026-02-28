"use client";

import { useEffect, useState, useCallback } from "react";
import { apiClient } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import type { AuditLog } from "@/lib/types";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { RefreshCw, Search } from "lucide-react";
import { toast } from "sonner";

const RESOURCE_OPTIONS = [
  { value: "all", label: "Toutes les ressources" },
  { value: "orders", label: "Commandes" },
  { value: "users", label: "Utilisateurs" },
  { value: "restaurants", label: "Restaurants" },
  { value: "driverProfiles", label: "Livreurs" },
  { value: "promotions", label: "Promotions" },
  { value: "foodCategories", label: "Categories" },
  { value: "businessRules", label: "Regles metier" },
];

const ACTION_COLORS: Record<string, string> = {
  create: "bg-green-100 text-green-700",
  update: "bg-blue-100 text-blue-700",
  delete: "bg-red-100 text-red-700",
  suspend: "bg-orange-100 text-orange-700",
  verify: "bg-emerald-100 text-emerald-700",
  login: "bg-gray-100 text-gray-600",
};

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [resource, setResource] = useState("all");
  const [search, setSearch] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = resource === "all"
        ? await apiClient.getAuditLogs(100)
        : await apiClient.getAuditLogsByResource(resource);
      setLogs(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }, [resource]);

  useEffect(() => { loadData(); }, [loadData]);

  const filtered = logs.filter((l) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return l.action.toLowerCase().includes(q) || l.resource.toLowerCase().includes(q) || l.userName?.toLowerCase().includes(q) || l.details?.toLowerCase().includes(q);
  });

  const getActionColor = (action: string): string => {
    for (const [key, color] of Object.entries(ACTION_COLORS)) {
      if (action.toLowerCase().includes(key)) return color;
    }
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Select value={resource} onValueChange={setResource}>
          <SelectTrigger className="w-52">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {RESOURCE_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon" onClick={loadData}>
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-12 rounded-lg" />)}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">Date</TableHead>
                <TableHead className="text-xs">Utilisateur</TableHead>
                <TableHead className="text-xs">Action</TableHead>
                <TableHead className="text-xs">Ressource</TableHead>
                <TableHead className="text-xs">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-gray-400 py-12">Aucun log</TableCell>
                </TableRow>
              )}
              {filtered.map((log) => (
                <TableRow key={log._id}>
                  <TableCell className="text-xs text-gray-500 whitespace-nowrap">{formatDate(log._creationTime)}</TableCell>
                  <TableCell className="text-sm">{log.userName || "Systeme"}</TableCell>
                  <TableCell>
                    <Badge className={`${getActionColor(log.action)} border-0 text-xs`}>{log.action}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">{log.resource}</TableCell>
                  <TableCell className="text-xs text-gray-400 max-w-xs truncate">{log.details || "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
