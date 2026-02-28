"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { ROLE_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import type { AdminUser } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Mail, Phone, Shield, Calendar, Loader2, Ban, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [suspendDialog, setSuspendDialog] = useState(false);
  const [suspendReason, setSuspendReason] = useState("");
  const [acting, setActing] = useState(false);

  const loadUser = useCallback(async () => {
    try {
      const data = await apiClient.getUserDetail(id);
      setUser(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { loadUser(); }, [loadUser]);

  const handleSuspend = async () => {
    if (!suspendReason.trim()) return;
    setActing(true);
    try {
      await apiClient.suspendUser(id, suspendReason);
      toast.success("Utilisateur suspendu");
      setSuspendDialog(false);
      setSuspendReason("");
      loadUser();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setActing(false);
    }
  };

  const handleReactivate = async () => {
    setActing(true);
    try {
      await apiClient.reactivateUser(id);
      toast.success("Utilisateur reactive");
      loadUser();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setActing(false);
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

  if (!user) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Utilisateur introuvable</p>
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
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <Badge variant="secondary" className="text-xs">{ROLE_LABELS[user.role] || user.role}</Badge>
            {user.isActive ? (
              <Badge className="bg-green-100 text-green-700 border-0 text-xs">Actif</Badge>
            ) : (
              <Badge className="bg-red-100 text-red-700 border-0 text-xs">Suspendu</Badge>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        {user.isActive ? (
          <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50" onClick={() => setSuspendDialog(true)}>
            <Ban className="w-4 h-4 mr-2" /> Suspendre
          </Button>
        ) : (
          <Button className="bg-[#27AE60] hover:bg-[#219150]" onClick={handleReactivate} disabled={acting}>
            {acting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CheckCircle className="w-4 h-4 mr-2" />}
            Reactiver
          </Button>
        )}
      </div>

      {/* Info */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Informations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="text-sm">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Telephone</p>
              <p className="text-sm">{user.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Shield className="w-4 h-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Role</p>
              <p className="text-sm">{ROLE_LABELS[user.role] || user.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="w-4 h-4 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Inscription</p>
              <p className="text-sm">{formatDate(user._creationTime)}</p>
            </div>
          </div>
          {user.suspendedAt && (
            <div className="rounded-lg bg-red-50 p-3 mt-2">
              <p className="text-sm text-red-700 font-medium">Suspendu le {formatDate(user.suspendedAt)}</p>
              {user.suspendedReason && <p className="text-sm text-red-600 mt-1">Raison: {user.suspendedReason}</p>}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Suspend Dialog */}
      <Dialog open={suspendDialog} onOpenChange={setSuspendDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Suspendre l&apos;utilisateur</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-gray-500 mb-3">Indiquez la raison de la suspension de <strong>{user.name}</strong></p>
            <Textarea placeholder="Raison de la suspension..." value={suspendReason} onChange={(e) => setSuspendReason(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSuspendDialog(false)}>Annuler</Button>
            <Button className="bg-red-600 hover:bg-red-700" onClick={handleSuspend} disabled={acting || !suspendReason.trim()}>
              {acting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Suspendre
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
