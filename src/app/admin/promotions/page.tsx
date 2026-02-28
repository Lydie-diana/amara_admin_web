"use client";

import { useEffect, useState, useCallback } from "react";
import { apiClient } from "@/lib/api-client";
import type { Promotion } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function PromotionsPage() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Promotion | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "", subtitle: "", tag: "", emoji: "", bgColor: "#E62050", city: "", sortOrder: 0,
  });

  const loadData = useCallback(async () => {
    try {
      const data = await apiClient.getAllPromotions();
      setPromotions(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const openCreate = () => {
    setEditing(null);
    setForm({ title: "", subtitle: "", tag: "", emoji: "", bgColor: "#E62050", city: "", sortOrder: 0 });
    setFormOpen(true);
  };

  const openEdit = (p: Promotion) => {
    setEditing(p);
    setForm({ title: p.title, subtitle: p.subtitle, tag: p.tag || "", emoji: p.emoji, bgColor: p.bgColor, city: p.city || "", sortOrder: p.sortOrder });
    setFormOpen(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.emoji) return;
    setSaving(true);
    try {
      if (editing) {
        await apiClient.updatePromotion(editing._id, form);
        toast.success("Promotion mise a jour");
      } else {
        await apiClient.createPromotion(form as never);
        toast.success("Promotion creee");
      }
      setFormOpen(false);
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiClient.deletePromotion(id);
      toast.success("Promotion supprimee");
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    }
  };

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">{promotions.length} promotion(s)</p>
        <Button className="bg-[#E62050] hover:bg-[#E5445E]" onClick={openCreate}>
          <Plus className="w-4 h-4 mr-2" /> Nouvelle promotion
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {promotions.map((p) => (
          <Card key={p._id} className="border-0 shadow-sm overflow-hidden">
            <div className="h-3" style={{ backgroundColor: p.bgColor }} />
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-2xl">{p.emoji}</span>
                  <h3 className="font-semibold mt-1">{p.title}</h3>
                  <p className="text-sm text-gray-500">{p.subtitle}</p>
                  {p.tag && <Badge variant="secondary" className="mt-2 text-xs">{p.tag}</Badge>}
                  {p.city && <p className="text-xs text-gray-400 mt-1">{p.city}</p>}
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(p)}>
                    <Pencil className="w-3.5 h-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500" onClick={() => handleDelete(p._id)}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
              {!p.isActive && <Badge className="bg-red-100 text-red-600 border-0 text-xs mt-2">Inactive</Badge>}
            </CardContent>
          </Card>
        ))}
      </div>

      {promotions.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-400">Aucune promotion</p>
        </div>
      )}

      {/* Form Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Modifier la promotion" : "Nouvelle promotion"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs">Emoji</Label>
                <Input value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} placeholder="🔥" />
              </div>
              <div>
                <Label className="text-xs">Couleur</Label>
                <div className="flex gap-2">
                  <Input type="color" value={form.bgColor} onChange={(e) => setForm({ ...form, bgColor: e.target.value })} className="w-12 h-10 p-1" />
                  <Input value={form.bgColor} onChange={(e) => setForm({ ...form, bgColor: e.target.value })} className="flex-1" />
                </div>
              </div>
            </div>
            <div>
              <Label className="text-xs">Titre</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Super promo" />
            </div>
            <div>
              <Label className="text-xs">Sous-titre</Label>
              <Input value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} placeholder="Jusqu'a -50%" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs">Tag</Label>
                <Input value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })} placeholder="Nouveau" />
              </div>
              <div>
                <Label className="text-xs">Ville (optionnel)</Label>
                <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Abidjan" />
              </div>
            </div>
            <div>
              <Label className="text-xs">Ordre d&apos;affichage</Label>
              <Input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFormOpen(false)}>Annuler</Button>
            <Button className="bg-[#E62050] hover:bg-[#E5445E]" onClick={handleSave} disabled={saving}>
              {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {editing ? "Modifier" : "Creer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
