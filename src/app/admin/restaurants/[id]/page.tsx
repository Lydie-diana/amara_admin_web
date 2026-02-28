"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { formatCFA } from "@/lib/format";
import type { Restaurant, MenuItem } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, MapPin, Phone, Star, Clock, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function RestaurantDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const [r, m] = await Promise.all([
        apiClient.getRestaurantDetail(id),
        apiClient.getRestaurantMenu(id),
      ]);
      setRestaurant(r);
      setMenuItems(m);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { loadData(); }, [loadData]);

  const handleVerify = async () => {
    try {
      await apiClient.verifyRestaurant(id);
      toast.success("Restaurant verifie");
      loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erreur");
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-48 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Restaurant introuvable</p>
        <Button variant="outline" className="mt-4" onClick={() => router.back()}>Retour</Button>
      </div>
    );
  }

  // Group menu by category
  const menuByCategory = menuItems.reduce((acc, item) => {
    const cat = item.category || "Autres";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900">{restaurant.name}</h2>
            {restaurant.isVerified ? (
              <Badge className="bg-green-100 text-green-700 border-0">Verifie</Badge>
            ) : (
              <Badge className="bg-orange-100 text-orange-700 border-0">Non verifie</Badge>
            )}
            {restaurant.isOpen ? (
              <Badge className="bg-emerald-100 text-emerald-700 border-0">Ouvert</Badge>
            ) : (
              <Badge className="bg-gray-100 text-gray-500 border-0">Ferme</Badge>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-1">{restaurant.cuisineType?.join(", ")}</p>
        </div>
        {!restaurant.isVerified && (
          <Button className="bg-[#E62050] hover:bg-[#E5445E]" onClick={handleVerify}>
            <CheckCircle className="w-4 h-4 mr-2" />
            Verifier
          </Button>
        )}
      </div>

      {/* Info */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5 space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Adresse</p>
                <p className="text-sm text-gray-500">{restaurant.address}, {restaurant.city}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Telephone</p>
                <p className="text-sm text-gray-500">{restaurant.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Star className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Note</p>
                <p className="text-sm text-gray-500">{restaurant.rating?.toFixed(1) || "—"} ({restaurant.totalRatings} avis)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-5 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Frais de livraison</span>
              <span className="font-medium">{formatCFA(restaurant.deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Commande minimum</span>
              <span className="font-medium">{formatCFA(restaurant.minOrderAmount)}</span>
            </div>
            {restaurant.estimatedDeliveryTime && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Temps de livraison estime</span>
                <span className="font-medium">{restaurant.estimatedDeliveryTime} min</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Opening Hours */}
      {restaurant.openingHours && Object.keys(restaurant.openingHours).length > 0 && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-4 h-4" /> Horaires d&apos;ouverture
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {Object.entries(restaurant.openingHours).map(([day, hours]) => (
                <div key={day} className="text-sm">
                  <p className="font-medium capitalize">{day}</p>
                  <p className="text-gray-500">{hours.open} - {hours.close}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Menu */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Menu ({menuItems.length} articles)</CardTitle>
        </CardHeader>
        <CardContent>
          {Object.keys(menuByCategory).length === 0 ? (
            <p className="text-sm text-gray-400 py-4 text-center">Aucun article</p>
          ) : (
            Object.entries(menuByCategory).map(([category, items]) => (
              <div key={category} className="mb-6 last:mb-0">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">{category}</h4>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item._id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium">{item.name}</p>
                          {!item.isAvailable && (
                            <Badge className="bg-red-100 text-red-600 border-0 text-xs">Indisponible</Badge>
                          )}
                        </div>
                        {item.description && (
                          <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{item.description}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{formatCFA(item.price)}</p>
                        <p className="text-xs text-gray-400">{item.orderCount} cmd · {item.rating?.toFixed(1) || "—"}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Separator className="mt-4" />
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
