"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Utensils, Eye, EyeOff, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const API_BASE = "https://confident-dachshund-484.eu-west-1.convex.site";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Step 1: Login
      const loginRes = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!loginRes.ok) {
        const data = await loginRes.json();
        throw new Error(data.error || "Identifiants incorrects");
      }

      const { token } = await loginRes.json();

      // Step 2: Get user info and validate role
      const meRes = await fetch(`${API_BASE}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!meRes.ok) {
        throw new Error("Impossible de recuperer les informations utilisateur");
      }

      const user = await meRes.json();
      const allowedRoles = ["admin", "support", "finance", "ops"];

      if (!allowedRoles.includes(user.role)) {
        // Logout if not admin
        await fetch(`${API_BASE}/api/auth/logout`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        throw new Error("Acces refuse. Seuls les administrateurs peuvent se connecter.");
      }

      // Step 3: Store token and user info
      localStorage.setItem("amara_admin_token", token);
      localStorage.setItem("amara_admin_user", JSON.stringify(user));

      toast.success(`Bienvenue, ${user.name} !`);
      router.push("/admin/dashboard");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Une erreur est survenue";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1F172B] flex items-center justify-center relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E62050]/15 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[80px]" />

      <div className="relative w-full max-w-md mx-6">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#B6AEB9] hover:text-white mb-8 transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour a l&apos;accueil
        </Link>

        {/* Login Card */}
        <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#E62050] flex items-center justify-center mx-auto mb-4">
              <Utensils className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Amara</h1>
            <p className="text-sm text-[#B6AEB9] mt-1">
              Panneau d&apos;administration
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white/80 text-sm">
                Adresse email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@amara.africa"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/5 border-white/10 text-white placeholder:text-[#B6AEB9]/50 focus:border-[#E62050] focus:ring-[#E62050]/20 h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white/80 text-sm">
                Mot de passe
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Votre mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-[#B6AEB9]/50 focus:border-[#E62050] focus:ring-[#E62050]/20 h-12 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B6AEB9] hover:text-white transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-[#E74C3C]/10 border border-[#E74C3C]/20 p-3">
                <p className="text-sm text-[#E74C3C]">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#E62050] hover:bg-[#E5445E] text-white h-12 text-base rounded-xl"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Connexion en cours...
                </>
              ) : (
                "Se connecter"
              )}
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center text-xs text-[#B6AEB9]/60 mt-6">
            Acces reserve aux administrateurs Amara
          </p>
        </div>
      </div>
    </div>
  );
}
