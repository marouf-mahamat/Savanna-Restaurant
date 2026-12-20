import React, { useState } from "react";

import { cardishes } from "../data/data.js";
import heroImg from "../assets/images/plat6.jpg";

import { ShoppingCart, ArrowRight } from "lucide-react";

const DishesCard = () => {
  const [showAll, setShowAll] = useState(false);

  const displayedDishes = showAll ? cardishes : cardishes.slice(0, 4);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* EN-TÊTE */}
        <div className="mb-7 flex flex-col gap-4 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between sm:mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[2px] text-[#C08A00] sm:text-sm sm:tracking-[3px]">
              Notre sélection
            </span>

            <h3 className="mt-2 text-2xl font-bold text-[#17130D] sm:text-3xl">
              Nos plats populaires
            </h3>
          </div>

          {cardishes.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C08A00]/30 px-4 py-2.5 text-sm font-semibold text-[#C08A00] transition hover:bg-[#C08A00] hover:text-white"
            >
              {showAll ? "Voir moins" : "Voir tout"}

              <ArrowRight
                size={18}
                className={`transition-transform duration-300 ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </div>

        {/* CARTES DES PLATS */}
        <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {displayedDishes.map((product) => (
            <article
              key={product.id}
              className="group min-w-0 overflow-hidden rounded-2xl bg-[#FAF7F0] shadow-md ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-xl sm:hover:-translate-y-2"
            >
              {/* IMAGE */}
              <div className="relative h-52 overflow-hidden sm:h-48 lg:h-52">
                <img
                  src={heroImg}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-70" />

                <span className="absolute bottom-3 left-3 rounded-full bg-[#FDB913] px-3 py-2 text-[10px] font-bold text-[#17130D] shadow-md sm:bottom-4 sm:left-4 sm:px-4 sm:text-xs">
                  Spécialité Savana
                </span>
              </div>

              {/* INFORMATIONS */}
              <div className="p-4 sm:p-5">
                <h3 className="break-words text-base font-bold text-[#17130D] transition group-hover:text-[#C08A00] sm:text-lg">
                  {product.name}
                </h3>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-base font-bold text-[#C08A00]">
                    {product.price}
                  </span>

                  <span className="text-[10px] font-medium text-gray-500 sm:text-xs">
                    Savana Restaurant
                  </span>
                </div>

                {/* BOUTON PANIER */}
                <button
                  type="button"
                  className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#E8A317] px-3 py-3 text-sm font-bold text-[#2B1B0E] transition duration-300 hover:bg-[#17130D] hover:text-white active:scale-95"
                >
                  <ShoppingCart size={18} />
                  Ajouter au panier
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* MESSAGE SI AUCUN PLAT */}
        {displayedDishes.length === 0 && (
          <p className="py-10 text-center text-sm text-gray-500">
            Aucun plat disponible pour le moment.
          </p>
        )}
      </div>
    </div>
  );
};

export default DishesCard;
