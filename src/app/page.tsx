"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MapPin,
  Clock,
  ChevronDown,
  ArrowRight,
  Search,
  Smartphone,
  Store,
  Truck,
  ShieldCheck,
  Star,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const cuisineCategories = [
  { emoji: "🍕", label: "Pizza" },
  { emoji: "🍔", label: "Burgers" },
  { emoji: "🍗", label: "Poulet" },
  { emoji: "🍣", label: "Sushi" },
  { emoji: "🥗", label: "Salades" },
  { emoji: "🌮", label: "Tacos" },
  { emoji: "🍜", label: "Soupes" },
  { emoji: "🥘", label: "Africain" },
  { emoji: "🧁", label: "Desserts" },
  { emoji: "☕", label: "Cafe" },
  { emoji: "🥤", label: "Boissons" },
  { emoji: "🍲", label: "Plats locaux" },
];

const popularRestaurants = [
  {
    name: "Chez Tantine",
    image: "🍛",
    cuisine: "Cuisine africaine",
    rating: 4.8,
    time: "25-35 min",
    fee: "500 FCFA",
    promo: "20% de reduction",
  },
  {
    name: "Le Maquis d'Or",
    image: "🥘",
    cuisine: "Grillades & Braises",
    rating: 4.6,
    time: "20-30 min",
    fee: "Livraison offerte",
    promo: null,
  },
  {
    name: "Pizza Mama",
    image: "🍕",
    cuisine: "Pizza & Pasta",
    rating: 4.7,
    time: "30-40 min",
    fee: "750 FCFA",
    promo: "1 achetee = 1 offerte",
  },
  {
    name: "Burger District",
    image: "🍔",
    cuisine: "Burgers & Frites",
    rating: 4.5,
    time: "15-25 min",
    fee: "500 FCFA",
    promo: null,
  },
  {
    name: "Saveurs du Sahel",
    image: "🍲",
    cuisine: "Specialites regionales",
    rating: 4.9,
    time: "30-45 min",
    fee: "1 000 FCFA",
    promo: "Nouveau",
  },
  {
    name: "Fresh & Green",
    image: "🥗",
    cuisine: "Healthy & Bowls",
    rating: 4.4,
    time: "20-30 min",
    fee: "Livraison offerte",
    promo: null,
  },
];

const howItWorks = [
  {
    icon: MapPin,
    title: "Entrez votre adresse",
    description:
      "Indiquez votre position pour decouvrir les restaurants qui livrent chez vous.",
  },
  {
    icon: Utensils,
    title: "Choisissez votre repas",
    description:
      "Parcourez les menus, selectionnez vos plats preferes et personnalisez votre commande.",
  },
  {
    icon: Truck,
    title: "Faites-vous livrer",
    description:
      "Suivez votre livreur en temps reel et recevez votre repas a votre porte.",
  },
];

export default function LandingPage() {
  const [address, setAddress] = useState("");

  return (
    <div className="min-h-screen bg-white">
      {/* ─── NAVBAR ─── */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-black flex items-center justify-center">
              <Utensils className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="text-[22px] font-extrabold tracking-tight text-black">
              Amara<span className="text-[#E62050]"> Eats</span>
            </span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            <Link
              href="#"
              className="text-gray-600 hover:text-black transition-colors"
            >
              Ajouter votre restaurant
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-black transition-colors"
            >
              Devenir livreur
            </Link>
            <div className="h-5 w-px bg-gray-200" />
            <Link href="/login">
              <Button
                size="sm"
                className="bg-black hover:bg-gray-800 text-white rounded-full px-5"
              >
                Connexion
              </Button>
            </Link>
          </div>

          {/* Mobile */}
          <Link href="/login" className="md:hidden">
            <Button
              size="sm"
              className="bg-black hover:bg-gray-800 text-white rounded-full px-5"
            >
              Connexion
            </Button>
          </Link>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative bg-[#FFFAF0] overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#E62050]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-32 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — Text */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.08] tracking-tight text-black">
                Vos plats preferes,
                <br />
                livres chez vous
              </h1>
              <p className="mt-5 text-lg text-gray-600 max-w-md leading-relaxed">
                Decouvrez les meilleurs restaurants pres de chez vous et
                faites-vous livrer en quelques minutes.
              </p>

              {/* Address bar */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-3 bg-white rounded-xl border border-gray-200 px-4 h-14 shadow-sm hover:border-gray-300 transition-colors">
                  <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="Saisissez votre adresse de livraison"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-sm text-black placeholder:text-gray-400"
                  />
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 px-4 h-14 text-sm text-gray-700 hover:border-gray-300 transition-colors shadow-sm whitespace-nowrap">
                    <Clock className="w-4 h-4" />
                    Livrer maintenant
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>
                  <Button className="bg-black hover:bg-gray-800 text-white rounded-xl h-14 px-6 text-sm font-medium whitespace-nowrap">
                    <Search className="w-4 h-4 mr-2" />
                    Rechercher
                  </Button>
                </div>
              </div>
            </div>

            {/* Right — Food visual */}
            <div className="hidden lg:flex justify-center relative">
              <div className="relative">
                {/* Main plate */}
                <div className="w-80 h-80 rounded-full bg-gradient-to-br from-[#E62050]/10 to-orange-100 flex items-center justify-center">
                  <span className="text-[140px] leading-none select-none">
                    🍛
                  </span>
                </div>
                {/* Floating food items */}
                <div className="absolute -top-4 -right-4 w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center animate-float">
                  <span className="text-4xl">🍕</span>
                </div>
                <div
                  className="absolute bottom-8 -left-8 w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center animate-float"
                  style={{ animationDelay: "1s" }}
                >
                  <span className="text-4xl">🍔</span>
                </div>
                <div
                  className="absolute top-1/2 -right-12 w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center animate-float"
                  style={{ animationDelay: "0.5s" }}
                >
                  <span className="text-3xl">🥗</span>
                </div>
                {/* Delivery badge */}
                <div className="absolute bottom-0 right-4 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-black">
                      Livraison en cours
                    </p>
                    <p className="text-xs text-gray-500">
                      Arrive dans 12 min
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CUISINE CATEGORIES ─── */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-black">
              Explorer par categorie
            </h2>
            <button className="text-sm font-medium text-[#E62050] hover:underline hidden sm:block">
              Voir tout
            </button>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-4">
            {cuisineCategories.map((cat) => (
              <button
                key={cat.label}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-gray-50 group-hover:bg-gray-100 flex items-center justify-center transition-colors">
                  <span className="text-2xl sm:text-3xl">{cat.emoji}</span>
                </div>
                <span className="text-xs font-medium text-gray-700 group-hover:text-black transition-colors">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── POPULAR RESTAURANTS ─── */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-black">
                Les plus populaires pres de vous
              </h2>
              <p className="text-gray-500 mt-1 text-sm">
                Decouvrez les restaurants les mieux notes de votre quartier
              </p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularRestaurants.map((r) => (
              <div
                key={r.name}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
              >
                {/* Image area */}
                <div className="relative h-44 bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
                  <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                    {r.image}
                  </span>
                  {r.promo && (
                    <div className="absolute top-3 left-3 bg-[#E62050] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                      {r.promo}
                    </div>
                  )}
                </div>
                {/* Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <h3 className="font-bold text-black">{r.name}</h3>
                    <div className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-md">
                      <Star className="w-3.5 h-3.5 text-black fill-black" />
                      <span className="text-xs font-semibold">{r.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">{r.cuisine}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {r.time}
                    </span>
                    <span>·</span>
                    <span>{r.fee}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROMO BANNER ─── */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-3xl bg-black overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#E62050]/20 to-transparent" />
            <div className="relative grid md:grid-cols-2 items-center p-8 md:p-12 lg:p-16 gap-8">
              <div>
                <div className="inline-block bg-[#E62050] text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                  OFFRE SPECIALE
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
                  Votre 1ere commande
                  <br />
                  livree gratuitement
                </h2>
                <p className="text-gray-400 mt-4 max-w-sm">
                  Inscrivez-vous maintenant et profitez de la livraison offerte
                  sur votre premiere commande. Sans minimum d&apos;achat.
                </p>
                <div className="mt-6 flex gap-3">
                  <Button className="bg-white text-black hover:bg-gray-100 rounded-full px-6 h-12 font-semibold">
                    Creer un compte
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 hover:text-white rounded-full px-6 h-12"
                  >
                    En savoir plus
                  </Button>
                </div>
              </div>
              <div className="hidden md:flex justify-center">
                <div className="relative">
                  <div className="w-56 h-56 rounded-full bg-[#E62050]/20 flex items-center justify-center">
                    <span className="text-[100px] leading-none">🛵</span>
                  </div>
                  <div
                    className="absolute -top-2 right-0 text-5xl animate-float"
                    style={{ animationDelay: "0.3s" }}
                  >
                    🎉
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-black">
              Comment ca marche
            </h2>
            <p className="text-gray-500 mt-3 max-w-md mx-auto">
              Commander sur Amara Eats, c&apos;est simple comme bonjour
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {howItWorks.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="relative mx-auto mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center mx-auto">
                    <step.icon className="w-8 h-8 text-[#E62050]" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-black text-white text-sm font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-black">{step.title}</h3>
                <p className="text-sm text-gray-500 mt-2 max-w-xs mx-auto leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BECOME PARTNER / DRIVER ─── */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Restaurant partner */}
            <div className="rounded-2xl bg-gray-50 p-8 md:p-10 flex flex-col justify-between min-h-[280px] group hover:bg-gray-100 transition-colors">
              <div>
                <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-5">
                  <Store className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-2xl font-extrabold text-black">
                  Devenez restaurant partenaire
                </h3>
                <p className="text-gray-500 mt-3 max-w-sm leading-relaxed">
                  Developpez votre activite en touchant de nouveaux clients.
                  Inscription gratuite, commission juste.
                </p>
              </div>
              <div className="mt-6">
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:gap-3 transition-all">
                  Commencer
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Become driver */}
            <div className="rounded-2xl bg-gray-50 p-8 md:p-10 flex flex-col justify-between min-h-[280px] group hover:bg-gray-100 transition-colors">
              <div>
                <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center mb-5">
                  <Truck className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-2xl font-extrabold text-black">
                  Livrez et gagnez avec Amara
                </h3>
                <p className="text-gray-500 mt-3 max-w-sm leading-relaxed">
                  Gerez votre emploi du temps, livrez quand vous voulez et
                  soyez paye chaque semaine.
                </p>
              </div>
              <div className="mt-6">
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:gap-3 transition-all">
                  Devenir livreur
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── APP DOWNLOAD ─── */}
      <section className="py-16 md:py-20 bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
                Commandez depuis votre telephone
              </h2>
              <p className="text-gray-400 mt-4 max-w-md leading-relaxed">
                Telechargez l&apos;application Amara Eats et commandez vos
                plats preferes ou que vous soyez. Disponible sur iOS et
                Android.
              </p>
              <div className="flex gap-3 mt-8">
                {/* App Store button */}
                <button className="flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl px-5 py-3 transition-colors">
                  <Smartphone className="w-6 h-6 text-white" />
                  <div className="text-left">
                    <p className="text-[10px] text-gray-400 leading-none">
                      Telecharger sur
                    </p>
                    <p className="text-sm font-semibold text-white">
                      App Store
                    </p>
                  </div>
                </button>
                {/* Play Store button */}
                <button className="flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl px-5 py-3 transition-colors">
                  <Smartphone className="w-6 h-6 text-white" />
                  <div className="text-left">
                    <p className="text-[10px] text-gray-400 leading-none">
                      Disponible sur
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Google Play
                    </p>
                  </div>
                </button>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="relative">
                <div className="w-64 h-[420px] rounded-[40px] bg-gradient-to-b from-gray-800 to-gray-900 border-4 border-gray-700 p-3">
                  <div className="w-full h-full rounded-[32px] bg-white overflow-hidden flex flex-col">
                    <div className="bg-[#E62050] px-4 py-5">
                      <p className="text-white text-xs font-semibold">
                        Amara Eats
                      </p>
                      <p className="text-white/80 text-[10px] mt-0.5">
                        Abidjan, Cocody
                      </p>
                    </div>
                    <div className="flex-1 p-3 space-y-3">
                      <div className="h-8 bg-gray-100 rounded-lg flex items-center px-3">
                        <Search className="w-3 h-3 text-gray-400" />
                        <span className="text-[10px] text-gray-400 ml-2">
                          Que voulez-vous manger ?
                        </span>
                      </div>
                      <div className="flex gap-2">
                        {["🍕", "🍔", "🍗", "🥘"].map((e) => (
                          <div
                            key={e}
                            className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-lg"
                          >
                            {e}
                          </div>
                        ))}
                      </div>
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex gap-2">
                          <div className="w-16 h-12 rounded-lg bg-gray-100" />
                          <div className="flex-1 space-y-1">
                            <div className="h-2.5 bg-gray-100 rounded w-3/4" />
                            <div className="h-2 bg-gray-50 rounded w-1/2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Floating notification */}
                <div
                  className="absolute -right-16 top-24 bg-white rounded-xl shadow-xl px-4 py-3 animate-float"
                  style={{ animationDelay: "0.5s" }}
                >
                  <p className="text-xs font-semibold text-black">
                    Commande confirmee ✓
                  </p>
                  <p className="text-[10px] text-gray-500">Arrive dans 20 min</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST / FEATURES ─── */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Truck,
                title: "Livraison rapide",
                desc: "En moyenne 30 minutes de la commande a votre porte",
              },
              {
                icon: ShieldCheck,
                title: "Paiement securise",
                desc: "Mobile money, carte bancaire ou paiement a la livraison",
              },
              {
                icon: Star,
                title: "Restaurants verifies",
                desc: "Tous nos partenaires sont selectionnes et controles",
              },
              {
                icon: Clock,
                title: "Suivi en temps reel",
                desc: "Suivez votre commande et votre livreur en direct",
              },
            ].map((f) => (
              <div key={f.title} className="text-center">
                <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-6 h-6 text-black" />
                </div>
                <h3 className="font-bold text-black">{f.title}</h3>
                <p className="text-sm text-gray-500 mt-2">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-gray-50 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-16">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                  <Utensils className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-extrabold text-black">
                  Amara<span className="text-[#E62050]"> Eats</span>
                </span>
              </Link>
              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                La livraison de repas africaine. Commandez en ligne et
                faites-vous livrer vos plats preferes.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-black text-sm mb-4">
                Decouvrir
              </h4>
              <ul className="space-y-2.5 text-sm text-gray-500">
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Restaurants pres de moi
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Cuisines populaires
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Offres du moment
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Villes desservies
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-black text-sm mb-4">
                Amara Eats
              </h4>
              <ul className="space-y-2.5 text-sm text-gray-500">
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    A propos de nous
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Devenir partenaire
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Devenir livreur
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Carrieres
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-black text-sm mb-4">Aide</h4>
              <ul className="space-y-2.5 text-sm text-gray-500">
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Centre d&apos;aide
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Contactez-nous
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Conditions generales
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-black transition-colors">
                    Politique de confidentialite
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-400">
              &copy; {new Date().getFullYear()} Amara Eats. Tous droits
              reserves.
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span>Abidjan</span>
              <span>·</span>
              <span>Dakar</span>
              <span>·</span>
              <span>Douala</span>
              <span>·</span>
              <span>Bamako</span>
              <span>·</span>
              <span>Lome</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
