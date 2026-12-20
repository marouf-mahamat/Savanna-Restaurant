import React from "react";
import { Link } from "react-router";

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
import teamImg from "../assets/images/chef-savana.jpg";

const features = [
  { icon: ChefHat, label: "Cuisine authentique" },
  { icon: Gem, label: "Produits frais" },
  { icon: ConciergeBell, label: "Service rapide" },
  { icon: Users, label: "Ambiance conviviale" },
];

const Home = () => {
  return (
    <main className="w-full overflow-x-hidden">
      <section
        id="accueil"
        className="relative flex min-h-[760px] flex-col justify-center overflow-hidden bg-black pt-24 sm:min-h-[820px] lg:min-h-screen lg:pt-20"
      >
        <img
          src={heroImg}
          alt="Cuisine africaine Savana Restaurant"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:px-12">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-[#FDB913]/70 bg-black/30 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm sm:text-sm">
              <UtensilsCrossed size={17} className="shrink-0 text-[#FDB913]" />
              Bienvenue chez Savana Restaurant
            </span>

            <h1 className="text-4xl font-extrabold leading-[1.08] text-white min-[400px]:text-5xl sm:text-6xl lg:text-8xl">
              Savana
              <span className="block text-[#FDB913]">Restaurant</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-gray-200 sm:mt-7 sm:text-lg sm:leading-8 lg:text-2xl">
              Une expérience culinaire unique, inspirée par les saveurs
              africaines.
            </p>

            <div className="mt-7 flex w-full flex-col gap-3 min-[480px]:flex-row sm:mt-9 pb-[70px] sm:gap-4">
              <Link
                to="/menu"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#FDB913] px-5 py-3 text-center text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-white sm:px-7 sm:text-base"
              >
                <UtensilsCrossed size={18} />
                Découvrez nos plats
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/reservation"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#FDB913] px-5 py-3 text-center text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#FDB913] hover:text-black sm:px-7 sm:text-base"
              >
                <CalendarDays size={18} />
                Réserver une table
              </Link>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full  pb-8   sm:px-6 lg:absolute lg:inset-x-0 lg:bottom-7 lg:px-12 py-8 lg:pb-0">
          <div className="mx-auto max-w-7xl">
            <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-6 md:grid-cols-4 md:divide-x md:divide-[#FDB913]/30">
              {features.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex flex-col items-center  gap-2 text-center sm:gap-3"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-[#FDB913]/70 bg-black/40 text-[#FDB913] sm:h-14 sm:w-14">
                    <Icon size={22} />
                  </span>

                  <span className="text-xs font-semibold text-white sm:text-sm lg:text-base">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= SPÉCIALITÉS ================= */}
      <section id="menu" className="bg-[#FBF7EF] py-14 sm:py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#C08A00] sm:text-sm sm:tracking-[3px]">
              Notre sélection
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#17130D] sm:text-4xl lg:text-5xl">
              Nos spécialités
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8 lg:text-lg">
              Découvrez nos plats les plus populaires et laissez-vous séduire
              par la richesse de nos saveurs africaines.
            </p>
          </div>
        </div>

        <DishesCard />
      </section>

      {/* ================= À PROPOS ================= */}
      <section
        id="apropos"
        className="scroll-mt-24 overflow-hidden bg-[#FAF7F0] py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="mb-10 text-center sm:mb-14 lg:mb-16">
            <span className="inline-block rounded-full border border-[#C08A00]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#C08A00] sm:px-5 sm:text-sm sm:tracking-[3px]">
              Notre histoire
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#17130D] sm:text-4xl lg:text-6xl">
              Découvrez l'univers de{" "}
              <span className="font-serif italic text-[#C08A00]">Savana</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8 lg:text-lg">
              Bien plus qu'un restaurant, un lieu où la passion de la cuisine
              africaine rencontre le plaisir de partager.
            </p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* IMAGE */}
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div className="relative h-[280px] overflow-hidden rounded-2xl shadow-xl min-[480px]:h-[350px] sm:h-[450px] lg:h-[540px] lg:rounded-3xl">
                <img
                  src={heroImg}
                  alt="Cuisine africaine chez Savana Restaurant"
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-5 sm:bottom-8 sm:left-9">
                  <p className="font-serif text-2xl italic text-white sm:text-3xl">
                    Le goût de l'Afrique
                  </p>

                  <p className="mt-2 text-[10px] tracking-[2px] text-[#FDB913] sm:text-xs sm:tracking-[3px]">
                    DANS CHAQUE ASSIETTE
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-3 -right-2 -z-0 h-20 w-20 rounded-2xl bg-[#C08A00]/20 sm:-bottom-5 sm:-right-5 sm:h-40 sm:w-40" />

              <div className="absolute -left-2 top-5 grid h-16 w-16 place-items-center rounded-xl bg-[#17130D] shadow-xl sm:-left-5 sm:top-8 sm:h-24 sm:w-24">
                <div className="text-center">
                  <ChefHat
                    size={24}
                    className="mx-auto text-[#FDB913] sm:h-[29px] sm:w-[29px]"
                  />
                  <span className="mt-1 block text-[10px] font-semibold text-white sm:text-xs">
                    Passion
                  </span>
                </div>
              </div>
            </div>

            {/* TEXTE */}
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-[2px] text-[#C08A00] sm:text-sm sm:tracking-[3px]">
                Qui sommes-nous ?
              </span>

              <h3 className="mt-4 text-3xl font-bold leading-tight text-[#17130D] sm:text-4xl lg:text-5xl">
                Une passion pour la cuisine,
                <span className="font-serif italic text-[#C08A00]">
                  {" "}
                  un plaisir à partager.
                </span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
                Bienvenue chez Savana Restaurant, un espace dédié aux amoureux
                de la bonne cuisine et des saveurs africaines. Nous mettons à
                l'honneur une cuisine authentique, inspirée de la richesse de
                nos traditions culinaires.
              </p>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                Notre philosophie est simple : proposer des plats savoureux,
                préparés avec soin, dans un cadre accueillant où chaque client
                peut profiter d'un véritable moment de plaisir et de
                convivialité.
              </p>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                Que vous veniez en famille, entre amis ou pour une occasion
                particulière, Savana vous accueille pour transformer chaque
                repas en une belle expérience.
              </p>

              {/* VALEURS */}
              <div className="mt-7 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:mt-8 sm:gap-4">
                {features.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-[#C08A00]/20 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-4"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FDB913]/15 text-[#C08A00] sm:h-11 sm:w-11">
                      <Icon size={21} />
                    </span>

                    <span className="text-xs font-bold text-[#17130D] sm:text-sm">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* BOUTONS */}
              <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row sm:mt-9">
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C08A00] px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-[#17130D] sm:px-6"
                >
                  Découvrir notre menu
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/reservation"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#17130D] px-5 py-3.5 text-center text-sm font-bold text-[#17130D] transition hover:bg-[#17130D] hover:text-white sm:px-6"
                >
                  <CalendarDays size={18} />
                  Réserver
                </Link>
              </div>
            </div>
          </div>

          {/* SLOGAN */}
          <div className="mt-14 rounded-2xl bg-[#17130D] px-5 py-10 text-center shadow-xl sm:mt-20 sm:rounded-3xl sm:px-10 sm:py-14 lg:mt-24 lg:px-12 lg:py-16">
            <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#FDB913] sm:text-sm sm:tracking-[4px]">
              Savana Restaurant
            </span>

            <h3 className="mx-auto mt-4 max-w-3xl font-serif text-2xl italic leading-relaxed text-white sm:mt-5 sm:text-4xl lg:text-5xl">
              « Le goût de l'Afrique, dans chaque assiette. »
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:mt-5 sm:text-base">
              Des saveurs authentiques, un accueil chaleureux et le plaisir de
              partager un bon repas.
            </p>
          </div>
        </div>
      </section>

      {/* ================= NOTRE ÉQUIPE ================= */}
      <section
        id="equipe"
        className="scroll-mt-24 bg-white py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 lg:mb-16">
            <span className="inline-block rounded-full border border-[#C08A00]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#C08A00] sm:px-5 sm:text-sm sm:tracking-[3px]">
              Derrière chaque saveur
            </span>

            <h2 className="mt-5 text-3xl font-bold text-[#17130D] sm:text-4xl lg:text-6xl">
              Une équipe passionnée,
              <span className="block font-serif italic text-[#C08A00]">
                un savoir-faire unique.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8 lg:text-lg">
              Chez Savana Restaurant, chaque expérience culinaire est le
              résultat d'un travail d'équipe, de passion et d'un engagement
              permanent pour la qualité.
            </p>
          </div>

          {/* CARTES ÉQUIPE */}
          <div className="grid gap-5 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
            {/* CARTE 1 */}
            <div className="group overflow-hidden rounded-2xl bg-[#FAF7F0] shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative h-64 overflow-hidden sm:h-[350px]">
                <img
                  src={teamImg}
                  alt="Chef cuisinier de Savana Restaurant"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <span className="absolute bottom-5 left-5 rounded-full bg-[#FDB913] px-4 py-2 text-xs font-bold text-black">
                  En cuisine
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-[#FDB913]/20 text-[#C08A00] sm:h-12 sm:w-12">
                  <ChefHat size={25} />
                </div>

                <h3 className="text-xl font-bold text-[#17130D] sm:text-2xl">
                  L'art de la cuisine
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                  Notre cuisine met à l'honneur les saveurs africaines, les
                  recettes traditionnelles et le plaisir de préparer des plats
                  savoureux.
                </p>
              </div>
            </div>

            {/* CARTE 2 */}
            <div className="group overflow-hidden rounded-2xl bg-[#FAF7F0] shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative h-64 overflow-hidden sm:h-[350px]">
                <img
                  src={teamImg}
                  alt="Équipe de cuisine de Savana Restaurant"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <span className="absolute bottom-5 left-5 rounded-full bg-[#FDB913] px-4 py-2 text-xs font-bold text-black">
                  Notre équipe
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-[#FDB913]/20 text-[#C08A00] sm:h-12 sm:w-12">
                  <Users size={25} />
                </div>

                <h3 className="text-xl font-bold text-[#17130D] sm:text-2xl">
                  L'esprit d'équipe
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                  Chaque membre de notre équipe contribue à créer une expérience
                  agréable grâce à son engagement, son sérieux et sa passion.
                </p>
              </div>
            </div>

            {/* CARTE 3 */}
            <div className="group overflow-hidden rounded-2xl bg-[#FAF7F0] shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-xl md:col-span-2 lg:col-span-1">
              <div className="relative h-64 overflow-hidden sm:h-[350px]">
                <img
                  src={heroImg}
                  alt="Accueil et service chez Savana Restaurant"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <span className="absolute bottom-5 left-5 rounded-full bg-[#FDB913] px-4 py-2 text-xs font-bold text-black">
                  À votre service
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-[#FDB913]/20 text-[#C08A00] sm:h-12 sm:w-12">
                  <ConciergeBell size={25} />
                </div>

                <h3 className="text-xl font-bold text-[#17130D] sm:text-2xl">
                  L'accueil avant tout
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                  Nous accordons une importance particulière à l'accueil, à
                  l'écoute et à la satisfaction de chaque personne qui franchit
                  nos portes.
                </p>
              </div>
            </div>
          </div>

          {/* ENGAGEMENT */}
          <div className="relative mt-12 overflow-hidden rounded-2xl bg-[#17130D] px-5 py-10 text-center sm:mt-16 sm:rounded-3xl sm:px-10 sm:py-14 lg:mt-20 lg:px-12 lg:py-16">
            <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full border-[20px] border-[#FDB913]/10 sm:h-64 sm:w-64 sm:border-[30px]" />

            <div className="relative z-10">
              <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#FDB913] sm:text-sm sm:tracking-[4px]">
                Notre engagement
              </span>

              <h3 className="mx-auto mt-4 max-w-3xl text-2xl font-bold leading-tight text-white sm:mt-5 sm:text-4xl lg:text-5xl">
                Votre satisfaction est au cœur de notre passion.
              </h3>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-300 sm:mt-5 sm:text-base sm:leading-8">
                Nous faisons de chaque repas une occasion de découvrir, de
                partager et de savourer le meilleur de la cuisine africaine.
              </p>

              <Link
                to="/menu"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#FDB913] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-white sm:mt-8 sm:px-7 sm:py-4"
              >
                Venez nous découvrir
                <ArrowRight size={19} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION CONTACT ================= */}
      <section
        id="contact"
        className="bg-[#FBF7EF] px-5 py-20 sm:px-8 lg:px-[8%]"
      >
        <div className="mx-auto max-w-7xl">
          {/* TITRE */}
          <div className="mb-14 text-center">
            <span className="text-sm font-bold uppercase tracking-[3px] text-[#C08A00]">
              Restons en contact
            </span>

            <h2 className="mt-3 text-3xl font-bold text-[#17130D] sm:text-4xl">
              Contactez-nous
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              Une question, une réservation ou une demande particulière ? Notre
              équipe est à votre écoute pour vous accompagner.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
            {/* INFORMATIONS DU RESTAURANT */}
            <div className="space-y-6 lg:col-span-2">
              <div className="rounded-2xl bg-[#17130D] p-8 text-white shadow-xl">
                <h3 className="mb-8 text-2xl font-bold">Nos coordonnées</h3>

                <div className="space-y-7">
                  <div>
                    <p className="mb-2 font-semibold text-[#FDB913]">
                      Notre adresse
                    </p>
                    <p className="text-sm leading-6 text-gray-300">
                      Adresse du restaurant à renseigner.
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 font-semibold text-[#FDB913]">
                      Téléphone
                    </p>
                    <p className="text-sm text-gray-300">
                      Numéro à renseigner.
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 font-semibold text-[#FDB913]">
                      Adresse email
                    </p>
                    <p className="break-all text-sm text-gray-300">
                      Email à renseigner.
                    </p>
                  </div>
                </div>

                <div className="mt-9 border-t border-white/10 pt-7">
                  <p className="mb-3 font-semibold text-[#FDB913]">
                    Nos réseaux sociaux
                  </p>
                  {/* Liens des réseaux sociaux à ajouter ultérieurement */}
                </div>
              </div>

              {/* HORAIRES */}
              <div className="rounded-2xl border border-[#E8DCC5] bg-white p-8">
                <h3 className="mb-6 text-xl font-bold text-[#17130D]">
                  Nos horaires
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between gap-3 border-b border-gray-100 pb-3">
                    <span>Lundi - Vendredi</span>
                    <span className="text-gray-500">À renseigner</span>
                  </div>

                  <div className="flex justify-between gap-3 border-b border-gray-100 pb-3">
                    <span>Samedi</span>
                    <span className="text-gray-500">À renseigner</span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span>Dimanche</span>
                    <span className="text-gray-500">À renseigner</span>
                  </div>
                </div>
              </div>
            </div>

            {/* FORMULAIRE */}
            <div className="rounded-2xl border border-[#E8DCC5] bg-white p-6 shadow-sm sm:p-9 lg:col-span-3">
              <h3 className="mb-3 text-2xl font-bold text-[#17130D]">
                Envoyez-nous un message
              </h3>

              <p className="mb-8 text-sm leading-6 text-gray-500">
                Remplissez le formulaire ci-dessous pour nous faire part de vos
                questions ou demandes.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(
                    "Formulaire validé. La connexion au serveur reste à configurer.",
                  );
                }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Votre nom
                    </label>
                    <input
                      type="text"
                      placeholder="Votre nom complet"
                      required
                      className="w-full rounded-lg border border-gray-200 bg-[#FBF7EF] px-4 py-3 text-sm outline-none transition focus:border-[#C08A00]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Votre email
                    </label>
                    <input
                      type="email"
                      placeholder="exemple@email.com"
                      required
                      className="w-full rounded-lg border border-gray-200 bg-[#FBF7EF] px-4 py-3 text-sm outline-none transition focus:border-[#C08A00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Sujet du message
                  </label>
                  <input
                    type="text"
                    placeholder="Ex : Demande de renseignement"
                    required
                    className="w-full rounded-lg border border-gray-200 bg-[#FBF7EF] px-4 py-3 text-sm outline-none transition focus:border-[#C08A00]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Votre message
                  </label>
                  <textarea
                    rows="6"
                    placeholder="Écrivez votre message ici..."
                    required
                    className="w-full resize-none rounded-lg border border-gray-200 bg-[#FBF7EF] px-4 py-3 text-sm outline-none transition focus:border-[#C08A00]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#FDB913] px-6 py-4 text-sm font-bold text-[#17130D] transition hover:bg-[#E5A400] sm:w-auto"
                >
                  Envoyer mon message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* ================= FIN SECTION CONTACT ================= */}
    </main>
  );
};

export default Home;
