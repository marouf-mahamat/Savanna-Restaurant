import React from "react";

import DishesCard from "./DishesCard";

import {
  ArrowRight,
  CalendarDays,
  ChefHat,
  ConciergeBell,
  Gem,
  UtensilsCrossed,
  Users,
} from "lucide-react";
import heroImg from "../assets/images/plat2.png";
import { div } from "motion/react-client";

const features = [
  { icon: ChefHat, label: "Cuisine authentique" },
  { icon: Gem, label: "Produits frais" },
  { icon: ConciergeBell, label: "Service rapide" },
  { icon: Users, label: "Ambiance conviviale" },
];

const Home = () => {
  return (
    <>
      <section
        id="accueil"
        className="relative min-h-screen w-full overflow-hidden bg-black"
      >
        {/* Image plein écran */}
        <img
          src={heroImg}
          alt="Plat africain aux feuilles, poulet, plantains et fufu"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />

        {/* Dégradés sombres : gauche (texte) et bas (icônes) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />

        {/* Contenu (pt-36 laisse la place à la navbar fixe) */}
        <div className="relative z-10 flex min-h-screen flex-col justify-center px-[8%] pb-40 pt-36">
          <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#FDB913] px-4 py-2 text-sm text-white">
            <UtensilsCrossed size={18} className="text-[#FDB913]" />
            Bienvenue chez Savana Restaurant
          </span>

          <h1 className="text-6xl font-extrabold leading-[0.95] text-white md:text-8xl">
            Savana
            <span className="block text-[#FDB913]">Restaurant</span>
          </h1>

          <p className="mt-6 max-w-md text-xl text-white md:text-2xl">
            Une expérience culinaire unique, inspirée par les saveurs
            africaines.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-3 rounded-full bg-[#FDB913] px-6 py-3 font-semibold text-black transition hover:bg-[#e6a700]"
            >
              <UtensilsCrossed size={18} />
              Découvrir notre menu
              <ArrowRight size={18} />
            </a>
            <a
              href="#reservation"
              className="inline-flex items-center gap-3 rounded-full border-2 border-[#FDB913] px-6 py-3 font-semibold text-white transition hover:bg-[#FDB913]/10"
            >
              <CalendarDays size={18} className="text-[#FDB913]" />
              Réserver une table
            </a>
          </div>
        </div>

        {/* Rangée d'avantages en bas */}
        <div className="absolute inset-x-0 bottom-8 z-10 px-[8%]">
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4 md:divide-x md:divide-[#FDB913]/40">
            {features.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex flex-col items-center gap-3 text-center"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full border border-[#FDB913]/70 bg-black/40 text-[#FDB913]">
                  <Icon size={26} />
                </span>
                <span className="text-sm font-semibold text-white md:text-lg">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="py-10 px-[8%]">
        <h2 className="text-6xl p-4 "> Nos spécialités </h2>
        <p className="text-3xl px-4">Decouvrer nos plats les plus populaires</p>
        <DishesCard />
      </section>
      <section id="apropos" className="scroll-mt-28">
        {/* Contenu de ta section À propos */}
      </section>
    </>
  );
};

export default Home;
