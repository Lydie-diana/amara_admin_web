"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "./api-client";
import type { AdminUser } from "./types";

type AuthState = "loading" | "authenticated" | "unauthenticated";

interface AuthContextValue {
  state: AuthState;
  user: AdminUser | null;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  state: "loading",
  user: null,
  logout: async () => {},
  refreshUser: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<AuthState>("loading");
  const [user, setUser] = useState<AdminUser | null>(null);

  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem("amara_admin_token");
    if (!token) {
      setState("unauthenticated");
      return;
    }

    try {
      const me = await apiClient.me();
      const allowedRoles = ["admin", "support", "finance", "ops"];
      if (!allowedRoles.includes(me.role)) {
        await apiClient.logout();
        setState("unauthenticated");
        return;
      }
      setUser(me);
      localStorage.setItem("amara_admin_user", JSON.stringify(me));
      setState("authenticated");
    } catch {
      localStorage.removeItem("amara_admin_token");
      localStorage.removeItem("amara_admin_user");
      setState("unauthenticated");
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (state === "unauthenticated") {
      router.replace("/login");
    }
  }, [state, router]);

  const logout = useCallback(async () => {
    await apiClient.logout();
    setUser(null);
    setState("unauthenticated");
    router.replace("/login");
  }, [router]);

  const refreshUser = useCallback(async () => {
    try {
      const me = await apiClient.me();
      setUser(me);
      localStorage.setItem("amara_admin_user", JSON.stringify(me));
    } catch {
      // ignore
    }
  }, []);

  return (
    <AuthContext.Provider value={{ state, user, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
