import React from "react";
import { Search, ShoppingCart, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "../assets/images/savana-logo.png";

const links = [
  { label: "Accueil", href: "#produit" },
  { label: "Menu", href: "#fonctionnalites" },
  { label: "A propos", href: "#tarifs" },
  { label: "Presentation", href: "#presentation" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Focus automatique à l'ouverture + fermeture avec Échap
  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    console.log("Recherche :", query); // remplace par ta logique de recherche
  };

  return (
    <>
      <header
        className={`absolute top-0 left-0 z-50 w-full px-[4%] transition-all duration-300 ${
          scrolled
            ? "bg-[#160D05]/90 backdrop-blur-xl shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav
          className="border-1 py-8 px-8 border-gray-300 shadow-xl
         mt-8 rounded-2xl mx-auto flex h-16 max-w-22xl items-center justify-between sm:px-6"
          aria-label="Navigation principale"
        >
          {/* Logo */}
          <a href="#accueil" className="cursor flex items-center">
            <img
              src={logo}
              alt="Savana Restaurant"
              className="h-14 w-auto object-contain"
            />
          </a>

          {/* Liens desktop */}
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="rounded-lg cursor px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-900/5 hover:text-[#C08A00]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions desktop */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label={searchOpen ? "Fermer la recherche" : "Rechercher"}
              aria-expanded={searchOpen}
              className=" cursorrounded-lg px-3 py-2 text-sm font-medium text-white transition hover:text-[#C08A00]"
            >
              {searchOpen ? <X /> : <Search />}
            </button>
            <a
              href="#panier"
              className="rounded-lg cursor px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:text-[#C08A00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C08A00]"
            >
              <ShoppingCart />
            </a>
          </div>

          {/* Actions mobile : recherche + burger */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label={searchOpen ? "Fermer la recherche" : "Rechercher"}
              aria-expanded={searchOpen}
              className="cursor grid h-10 w-10 place-items-center rounded-lg text-white hover:bg-white/10"
            >
              {searchOpen ? (
                <X size={22} />
              ) : (
                <Search className="cursor" size={22} />
              )}
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-lg text-white hover:bg-white/10"
              aria-expanded={open}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Barre de recherche */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            searchOpen ? "max-h-24 opacity-100 mt-3" : "max-h-0 opacity-0"
          }`}
        >
          <form
            onSubmit={handleSearch}
            className="mx-auto flex items-center gap-2 rounded-2xl border border-[#C08A00]/50 bg-[#160D05]/95 px-4 py-3 shadow-xl backdrop-blur-xl"
          >
            <Search size={20} className="text-[#C08A00]" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un plat, une boisson..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/50"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#C08A00] px-4 py-1.5 text-sm font-medium text-[#160D05] transition hover:bg-[#d89e0a]"
            >
              Rechercher
            </button>
          </form>
        </div>

        {/* Menu mobile */}
        <div
          className={`grid overflow-hidden transition-all duration-300 md:hidden ${
            open
              ? "grid-rows-[1fr] border-t border-white/10"
              : "grid-rows-[0fr]"
          }`}
        >
          <div className="min-h-0">
            <ul className="flex flex-col gap-1 px-4 py-3 sm:px-6">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white hover:bg-white/10 hover:text-[#C08A00]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
