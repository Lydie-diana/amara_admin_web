import type {
  AdminUser,
  DashboardStats,
  EnrichedOrder,
  OrderHistoryEntry,
  Restaurant,
  MenuItem,
  DriverProfile,
  Promotion,
  FoodCategory,
  BusinessRule,
  AuditLog,
} from "./types";

const API_BASE = process.env.NEXT_PUBLIC_CONVEX_URL ?? "https://confident-dachshund-484.eu-west-1.convex.site";

class ApiClient {
  private getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("amara_admin_token");
  }

  private headers(withAuth = true): HeadersInit {
    const h: HeadersInit = { "Content-Type": "application/json" };
    if (withAuth) {
      const token = this.getToken();
      if (token) h["Authorization"] = `Bearer ${token}`;
    }
    return h;
  }

  private async request<T>(
    method: string,
    path: string,
    body?: unknown,
    params?: Record<string, string>
  ): Promise<T> {
    let url = `${API_BASE}${path}`;
    if (params) {
      const qs = new URLSearchParams(params).toString();
      if (qs) url += `?${qs}`;
    }

    const res = await fetch(url, {
      method,
      headers: this.headers(),
      body: body ? JSON.stringify(body) : undefined,
    });

    if (res.status === 401) {
      // Token expired or invalid
      if (typeof window !== "undefined") {
        localStorage.removeItem("amara_admin_token");
        localStorage.removeItem("amara_admin_user");
        window.location.href = "/login";
      }
      throw new Error("Session expiree");
    }

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || `Erreur ${res.status}`);
    }

    return res.json();
  }

  private get<T>(path: string, params?: Record<string, string>) {
    return this.request<T>("GET", path, undefined, params);
  }

  private post<T>(path: string, body?: unknown) {
    return this.request<T>("POST", path, body);
  }

  // ─── Auth ──────────────────────────────────────────────
  async login(email: string, password: string) {
    return this.request<{ token: string; userId: string }>(
      "POST",
      "/api/auth/login",
      { email, password }
    );
  }

  async logout() {
    const token = this.getToken();
    if (token) await this.post("/api/auth/logout", { token });
    if (typeof window !== "undefined") {
      localStorage.removeItem("amara_admin_token");
      localStorage.removeItem("amara_admin_user");
    }
  }

  async me(): Promise<AdminUser> {
    return this.get<AdminUser>("/api/auth/me");
  }

  // ─── Dashboard ─────────────────────────────────────────
  async getDashboardStats(): Promise<DashboardStats> {
    return this.get("/api/admin/stats");
  }

  async getRecentOrders(limit = 10): Promise<EnrichedOrder[]> {
    return this.get("/api/admin/orders/recent", { limit: String(limit) });
  }

  // ─── Orders ────────────────────────────────────────────
  async getAllOrders(params?: { status?: string; limit?: number }): Promise<EnrichedOrder[]> {
    const p: Record<string, string> = {};
    if (params?.status) p.status = params.status;
    if (params?.limit) p.limit = String(params.limit);
    return this.get("/api/admin/orders/all", p);
  }

  async getOrderDetail(id: string): Promise<EnrichedOrder> {
    return this.get("/api/admin/order", { id });
  }

  async updateOrderStatus(orderId: string, status: string, reason?: string) {
    return this.post("/api/order/status", { orderId, status, reason });
  }

  async assignDriver(orderId: string, livreurId: string) {
    return this.post("/api/admin/order/assign", { orderId, livreurId });
  }

  async retriggerDispatch(orderId: string) {
    return this.post("/api/admin/order/retrigger-dispatch", { orderId });
  }

  async getOrderHistory(orderId: string): Promise<OrderHistoryEntry[]> {
    return this.get("/api/admin/order/history", { orderId });
  }

  // ─── Restaurants ───────────────────────────────────────
  async getAllRestaurants(): Promise<Restaurant[]> {
    return this.get("/api/admin/restaurants");
  }

  async getPendingRestaurants(): Promise<Restaurant[]> {
    return this.get("/api/admin/restaurants/pending");
  }

  async verifyRestaurant(restaurantId: string) {
    return this.post("/api/admin/restaurant/verify", { restaurantId });
  }

  async toggleRestaurantOpen(restaurantId: string, isOpen: boolean) {
    return this.post("/api/admin/restaurant/toggle-open", { restaurantId, isOpen });
  }

  async getRestaurantDetail(id: string): Promise<Restaurant> {
    return this.get("/api/restaurant", { id });
  }

  async getRestaurantMenu(restaurantId: string): Promise<MenuItem[]> {
    return this.get("/api/menu", { restaurantId });
  }

  // ─── Users ─────────────────────────────────────────────
  async getUsersByRole(role: string): Promise<AdminUser[]> {
    return this.get("/api/admin/users", { role });
  }

  async getUserDetail(id: string): Promise<AdminUser> {
    return this.get("/api/admin/user", { id });
  }

  async suspendUser(userId: string, reason: string) {
    return this.post("/api/admin/user/suspend", { userId, reason });
  }

  async reactivateUser(userId: string) {
    return this.post("/api/admin/user/reactivate", { userId });
  }

  // ─── Drivers ───────────────────────────────────────────
  async getAllDrivers(): Promise<DriverProfile[]> {
    return this.get("/api/admin/drivers");
  }

  async getOnlineDrivers(): Promise<DriverProfile[]> {
    return this.get("/api/admin/drivers/online");
  }

  async getDriverDetail(id: string): Promise<DriverProfile> {
    return this.get("/api/admin/driver", { id });
  }

  async verifyDriver(userId: string) {
    return this.post("/api/admin/driver/verify", { userId });
  }

  // ─── Promotions ────────────────────────────────────────
  async getAllPromotions(): Promise<Promotion[]> {
    return this.get("/api/admin/promotions");
  }

  async createPromotion(data: Omit<Promotion, "_id" | "_creationTime" | "isActive">) {
    return this.post<{ id: string }>("/api/admin/promotions/create", data);
  }

  async updatePromotion(id: string, data: Partial<Promotion>) {
    return this.post("/api/admin/promotions/update", { id, ...data });
  }

  async deletePromotion(id: string) {
    return this.post("/api/admin/promotions/delete", { id });
  }

  // ─── Categories ────────────────────────────────────────
  async getAllCategories(): Promise<FoodCategory[]> {
    return this.get("/api/admin/categories");
  }

  async createCategory(data: { emoji: string; label: string; sortOrder?: number }) {
    return this.post<{ id: string }>("/api/admin/categories/create", data);
  }

  async updateCategory(id: string, data: Partial<FoodCategory>) {
    return this.post("/api/admin/categories/update", { id, ...data });
  }

  async deleteCategory(id: string) {
    return this.post("/api/admin/categories/delete", { id });
  }

  // ─── Business Rules ────────────────────────────────────
  async getBusinessRules(): Promise<BusinessRule[]> {
    return this.get("/api/admin/business-rules");
  }

  async updateBusinessRule(key: string, value: string) {
    return this.post("/api/admin/business-rules/update", { key, value });
  }

  // ─── Audit Logs ────────────────────────────────────────
  async getAuditLogs(limit = 50): Promise<AuditLog[]> {
    return this.get("/api/admin/audit-logs", { limit: String(limit) });
  }

  async getAuditLogsByUser(userId: string): Promise<AuditLog[]> {
    return this.get("/api/admin/audit-logs/by-user", { userId });
  }

  async getAuditLogsByResource(resource: string): Promise<AuditLog[]> {
    return this.get("/api/admin/audit-logs/by-resource", { resource });
  }
}

export const apiClient = new ApiClient();
