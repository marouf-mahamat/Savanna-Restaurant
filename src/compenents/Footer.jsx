import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#17130D] text-white"
    >
      {/* Barre décorative */}
      <div className="h-1 w-full bg-gradient-to-r from-[#8A5700] via-[#FDB913] to-[#8A5700]" />

      <div className="mx-auto max-w-7xl px-[6%] pt-16 pb-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* COLONNE 1 : LOGO ET PRESENTATION */}
          <div>
            <h2 className="mb-5 text-2xl font-bold tracking-wide">
              SAVANA<span className="text-[#FDB913]">.</span>
            </h2>

            <p className="mb-6 text-sm leading-7 text-gray-400">
              Bienvenue chez Savana Restaurant. Découvrez une cuisine africaine
              authentique, préparée avec passion et des ingrédients
              soigneusement sélectionnés.
            </p>

            {/* Réseaux sociaux : emplacements à compléter */}
            <div className="flex gap-4">
              {/* Ajouter ici les liens et icônes Facebook, Instagram, etc. */}
            </div>
          </div>

          {/* COLONNE 2 : LIENS UTILES */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-[#FDB913]">
              Liens utiles
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link to="/" className="transition hover:text-[#FDB913]">
                  Accueil
                </Link>
              </li>

              <li>
                <Link to="/Menu" className="transition hover:text-[#FDB913]">
                  Notre menu
                </Link>
              </li>

              <li>
                <a href="/#apropos" className="transition hover:text-[#FDB913]">
                  À propos
                </a>
              </li>

              <li>
                <a href="/#equipe" className="transition hover:text-[#FDB913]">
                  Notre équipe
                </a>
              </li>

              <li>
                <Link
                  to="/Reservation"
                  className="transition hover:text-[#FDB913]"
                >
                  Réservation
                </Link>
              </li>

              <li>
                <Link to="/Contact" className="transition hover:text-[#FDB913]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* COLONNE 3 : COORDONNEES */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-[#FDB913]">
              Nous contacter
            </h3>

            <div className="space-y-5 text-sm text-gray-400">
              <p>
                <span className="font-semibold text-white">Adresse</span>
                <br />
                Adresse du restaurant à renseigner
              </p>

              <p>
                <span className="font-semibold text-white">Téléphone</span>
                <br />
                Numéro à renseigner
              </p>

              <p>
                <span className="font-semibold text-white">Email</span>
                <br />
                Email à renseigner
              </p>

              <p>
                <span className="font-semibold text-white">Horaires</span>
                <br />
                Horaires d'ouverture à renseigner
              </p>
            </div>
          </div>

          {/* COLONNE 4 : NEWSLETTER */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-[#FDB913]">
              Notre newsletter
            </h3>

            <p className="mb-5 text-sm leading-7 text-gray-400">
              Restez informé de nos nouveautés, de nos plats et de nos offres
              spéciales.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex overflow-hidden rounded-lg border border-white/20"
            >
              <input
                type="email"
                required
                placeholder="Votre adresse email"
                className="min-w-0 flex-1 bg-white/5 px-3 py-3 text-sm text-white outline-none placeholder:text-gray-500"
              />

              <button
                type="submit"
                aria-label="S'inscrire à la newsletter"
                className="bg-[#FDB913] px-4 font-semibold text-black transition hover:bg-[#e5a400]"
              >
                Envoyer
              </button>
            </form>

            {/* Le formulaire pourra être connecté à une API plus tard */}
          </div>
        </div>

        {/* BAS DU FOOTER */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Savana Restaurant. Tous droits
            réservés.
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-xs text-gray-500">
            <a href="/#accueil" className="transition hover:text-[#FDB913]">
              Accueil
            </a>

            <a href="/#apropos" className="transition hover:text-[#FDB913]">
              À propos
            </a>

            <a href="#contact" className="transition hover:text-[#FDB913]">
              Contact
            </a>
          </div>

          <a
            href="/#accueil"
            className="text-xs text-[#FDB913] transition hover:text-white"
          >
            Retour en haut
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
