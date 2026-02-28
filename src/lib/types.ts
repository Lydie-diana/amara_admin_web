// User roles matching Convex schema
export type UserRole = "client" | "restaurant" | "livreur" | "admin" | "support" | "finance" | "ops";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready"
  | "picked_up"
  | "delivering"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "mobile_money" | "card" | "cash";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type VehicleType = "moto" | "velo" | "voiture";

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  imageUrl?: string;
  isActive: boolean;
  _creationTime: number;
  lastLoginAt?: number;
  suspendedAt?: number;
  suspendedReason?: string;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  options?: Record<string, string>;
}

export interface EnrichedOrder {
  _id: string;
  clientId: string;
  restaurantId: string;
  livreurId?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  total: number;
  deliveryAddress: string;
  deliveryCoords?: { lat: number; lng: number };
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  _creationTime: number;
  confirmedAt?: number;
  deliveredAt?: number;
  cancelledAt?: number;
  cancelReason?: string;
  restaurantName?: string;
  clientName?: string;
  clientPhone?: string;
  clientEmail?: string;
  livreurName?: string;
  restaurantAddress?: string;
}

export interface OrderHistoryEntry {
  _id: string;
  orderId: string;
  fromStatus: string;
  toStatus: string;
  triggeredBy?: string;
  triggeredByRole?: string;
  reason?: string;
  _creationTime: number;
}

export interface Restaurant {
  _id: string;
  ownerId: string;
  name: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  coords?: { lat: number; lng: number };
  cuisineType: string[];
  openingHours?: Record<string, { open: string; close: string }>;
  coverImageUrl?: string;
  logoUrl?: string;
  rating: number;
  totalRatings: number;
  deliveryFee: number;
  minOrderAmount: number;
  estimatedDeliveryTime?: number;
  isOpen: boolean;
  isVerified: boolean;
  _creationTime: number;
}

export interface MenuItem {
  _id: string;
  restaurantId: string;
  name: string;
  description?: string;
  price: number;
  category: string;
  imageUrl?: string;
  isAvailable: boolean;
  optionGroups?: OptionGroup[];
  orderCount: number;
  rating: number;
  totalRatings: number;
}

export interface OptionGroup {
  name: string;
  required: boolean;
  maxSelections: number;
  options: { name: string; price: number }[];
}

export interface DriverProfile {
  _id: string;
  userId: string;
  vehicleType: VehicleType;
  vehiclePlate?: string;
  licenseNumber?: string;
  idCardUrl?: string;
  licenseUrl?: string;
  vehiclePhotoUrl?: string;
  isVerified: boolean;
  isOnline: boolean;
  totalDeliveries: number;
  rating: number;
  currentZoneId?: string;
  _creationTime: number;
  // Enriched fields
  name?: string;
  email?: string;
  phone?: string;
  isActive?: boolean;
}

export interface Promotion {
  _id: string;
  title: string;
  subtitle: string;
  tag?: string;
  emoji: string;
  bgColor: string;
  city?: string;
  sortOrder: number;
  startsAt?: number;
  endsAt?: number;
  isActive: boolean;
  _creationTime: number;
}

export interface FoodCategory {
  _id: string;
  emoji: string;
  label: string;
  sortOrder: number;
  isActive: boolean;
  _creationTime: number;
}

export interface BusinessRule {
  _id: string;
  key: string;
  value: string;
  valueType: "string" | "number" | "boolean" | "json";
  category: string;
  label: string;
  description: string;
  updatedAt?: number;
  updatedBy?: string;
}

export interface AuditLog {
  _id: string;
  userId?: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: string;
  ipAddress?: string;
  _creationTime: number;
  userName?: string;
}

export interface DashboardStats {
  orders: {
    today: number;
    week: number;
    month: number;
    total: number;
    statusCounts: Record<string, number>;
  };
  revenue: {
    today: number;
    week: number;
    month: number;
  };
  users: {
    clients: number;
    restaurants: number;
    drivers: number;
    staff: number;
    total: number;
  };
  drivers: {
    online: number;
    total: number;
  };
  restaurants: {
    total: number;
    pendingVerification: number;
    open: number;
  };
}
