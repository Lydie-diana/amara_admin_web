"use client";

import { useEffect, useState, useCallback } from "react";
import { apiClient } from "@/lib/api-client";
import type { FoodCategory } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<FoodCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<FoodCategory | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ emoji: "", label: "", sortOrder: 0 });

  const loadData = useCallback(async () => {
    try {
      const data = await apiClient.getAllCategories();
      setCategories(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const openCreate = () => {
    setEditing(null);
    setForm({ emoji: "", label: "", sortOrder: 0 });
    setFormOpen(true);
  };

  const openEdit = (c: FoodCategory) => {
    setEditing(c);
    setForm({ emoji: c.emoji, label: c.label, sortOrder: c.sortOrder });
    setFormOpen(true);
  };

  const handleSave = async () => {
    if (!form.emoji || !form.label) return;
    setSaving(true);
    try {
      if (editing) {
        await apiClient.updateCategory(editing._id, form);
        toast.success("Categorie mise a jour");
      } else {
        await apiClient.createCategory(form);
        toast.success("Categorie creee");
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
      await apiClient.deleteCategory(id);
      toast.success("Categorie supprimee");
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">{categories.length} categorie(s)</p>
        <Button className="bg-[#E62050] hover:bg-[#E5445E]" onClick={openCreate}>
          <Plus className="w-4 h-4 mr-2" /> Nouvelle categorie
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {categories.map((c) => (
          <Card key={c._id} className={`border-0 shadow-sm ${!c.isActive ? "opacity-50" : ""}`}>
            <CardContent className="p-4 text-center relative group">
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                <button className="p-1 rounded bg-white shadow-sm hover:bg-gray-50" onClick={() => openEdit(c)}>
                  <Pencil className="w-3 h-3 text-gray-500" />
                </button>
                <button className="p-1 rounded bg-white shadow-sm hover:bg-red-50" onClick={() => handleDelete(c._id)}>
                  <Trash2 className="w-3 h-3 text-red-500" />
                </button>
              </div>
              <span className="text-3xl">{c.emoji}</span>
              <p className="text-sm font-medium mt-2">{c.label}</p>
              <p className="text-xs text-gray-400">#{c.sortOrder}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {categories.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-400">Aucune categorie</p>
        </div>
      )}

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{editing ? "Modifier" : "Nouvelle categorie"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label className="text-xs">Emoji</Label>
              <Input value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} placeholder="🍕" className="text-center text-2xl" />
            </div>
            <div>
              <Label className="text-xs">Nom</Label>
              <Input value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder="Pizza" />
            </div>
            <div>
              <Label className="text-xs">Ordre</Label>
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
