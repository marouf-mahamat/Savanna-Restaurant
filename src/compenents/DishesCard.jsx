import React, { useState } from "react";

import { cardishes } from "../data/data.js";
import heroImg from "../assets/images/plat6.jpg";

const DishesCard = () => {
  const [showAll, setShowAll] = useState(false);

  const displayedDishes = showAll ? cardishes : cardishes.slice(0, 4);

  return (
    <div className="bg-[#FBF7EF] px-4 py-5 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div></div>

          {cardishes.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="cursor-pointer text-sm font-semibold text-[#C08A00] transition hover:text-[#FDB913]"
            >
              {showAll ? "Voir moins ←" : "Voir tout →"}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {displayedDishes.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-1 rounded-xl bg-white  p-4 shadow-sm ring-1 ring-black/5 dark:ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={heroImg}
                alt={product.name}
                className="mb-3 h-36 w-full rounded-lg object-cover"
              />
              <span className="text-base font-semibold text-gray-900">
                {product.name}
              </span>

              <span className="text-sm font-medium text-amber-600">
                {product.price}
              </span>
              <button className="mt-3 w-full cursor-pointer rounded-md bg-[#E8A317] px-3 py-2 text-sm font-semibold text-[#2B1B0E] transition hover:bg-[#d29212] active:scale-95">
                Ajouter au panier
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DishesCard;
