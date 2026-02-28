"use client";

import { useEffect, useState, useCallback } from "react";
import { apiClient } from "@/lib/api-client";
import type { BusinessRule } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Check, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function BusinessRulesPage() {
  const [rules, setRules] = useState<BusinessRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const data = await apiClient.getBusinessRules();
      setRules(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const startEdit = (rule: BusinessRule) => {
    setEditingKey(rule.key);
    setEditValue(rule.value);
  };

  const cancelEdit = () => {
    setEditingKey(null);
    setEditValue("");
  };

  const handleSave = async (key: string) => {
    setSaving(true);
    try {
      await apiClient.updateBusinessRule(key, editValue);
      toast.success("Regle mise a jour");
      setEditingKey(null);
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (rule: BusinessRule) => {
    try {
      const newValue = rule.value === "true" ? "false" : "true";
      await apiClient.updateBusinessRule(rule.key, newValue);
      toast.success("Regle mise a jour");
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
      </div>
    );
  }

  // Group by category
  const grouped = rules.reduce((acc, rule) => {
    const cat = rule.category || "general";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(rule);
    return acc;
  }, {} as Record<string, BusinessRule[]>);

  const CATEGORY_LABELS: Record<string, string> = {
    commission: "Commission",
    delivery: "Livraison",
    orders: "Commandes",
    drivers: "Livreurs",
    restaurants: "Restaurants",
    payments: "Paiements",
    notifications: "Notifications",
    general: "General",
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <p className="text-sm text-gray-500">{rules.length} regle(s) de configuration</p>

      {Object.entries(grouped).map(([category, categoryRules]) => (
        <Card key={category} className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{CATEGORY_LABELS[category] || category}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryRules.map((rule) => (
                <div key={rule.key} className="flex items-start justify-between py-3 border-b border-gray-50 last:border-0">
                  <div className="flex-1 mr-4">
                    <p className="text-sm font-medium">{rule.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{rule.description}</p>
                    <p className="text-xs text-gray-300 font-mono mt-0.5">{rule.key}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {editingKey === rule.key ? (
                      <div className="flex items-center gap-2">
                        {rule.valueType === "json" ? (
                          <Textarea value={editValue} onChange={(e) => setEditValue(e.target.value)} className="w-48 h-20 text-xs font-mono" />
                        ) : (
                          <Input value={editValue} onChange={(e) => setEditValue(e.target.value)} className="w-32 h-8 text-sm" type={rule.valueType === "number" ? "number" : "text"} />
                        )}
                        <Button size="icon" className="h-8 w-8 bg-[#27AE60] hover:bg-[#219150]" onClick={() => handleSave(rule.key)} disabled={saving}>
                          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={cancelEdit}>
                          <X className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    ) : rule.valueType === "boolean" ? (
                      <Switch checked={rule.value === "true"} onCheckedChange={() => handleToggle(rule)} />
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-700 bg-gray-50 px-3 py-1 rounded-md">
                          {rule.value}
                        </span>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => startEdit(rule)}>
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      {rules.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-400">Aucune regle configuree</p>
        </div>
      )}
    </div>
  );
}
