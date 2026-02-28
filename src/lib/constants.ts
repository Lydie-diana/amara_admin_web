import type { OrderStatus } from "./types";

export const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; bg: string; text: string }
> = {
  pending: { label: "En attente", bg: "bg-orange-100", text: "text-orange-700" },
  confirmed: { label: "Confirmee", bg: "bg-blue-100", text: "text-blue-700" },
  preparing: { label: "En preparation", bg: "bg-emerald-100", text: "text-emerald-700" },
  ready: { label: "Prete", bg: "bg-cyan-100", text: "text-cyan-700" },
  picked_up: { label: "Recuperee", bg: "bg-purple-100", text: "text-purple-700" },
  delivering: { label: "En livraison", bg: "bg-indigo-100", text: "text-indigo-700" },
  delivered: { label: "Livree", bg: "bg-green-100", text: "text-green-700" },
  cancelled: { label: "Annulee", bg: "bg-red-100", text: "text-red-700" },
};

export const ORDER_STATUS_CHART_COLORS: Record<OrderStatus, string> = {
  pending: "#F39C12",
  confirmed: "#3498DB",
  preparing: "#27AE60",
  ready: "#00BCD4",
  picked_up: "#9B59B6",
  delivering: "#3F51B5",
  delivered: "#2ECC71",
  cancelled: "#E74C3C",
};

export const ROLE_LABELS: Record<string, string> = {
  client: "Client",
  restaurant: "Restaurant",
  livreur: "Livreur",
  admin: "Admin",
  support: "Support",
  finance: "Finance",
  ops: "Operations",
};

export const VEHICLE_LABELS: Record<string, string> = {
  moto: "Moto",
  velo: "Velo",
  voiture: "Voiture",
};
