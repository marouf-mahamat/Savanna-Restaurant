import React from "react";
import { Search, ShoppingCart, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "../assets/images/savana-logo.png";

const links = [
  { label: "Accueil", href: "#accueil" },
  { label: "Menu", href: "#menu" },
  { label: "À propos", href: "#apropos" },
  { label: "Réservation", href: "#reservation" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    console.log("Recherche :", query);
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-[8%]">
      <nav
        className={`mx-auto mt-6 flex h-20 items-center justify-between
          rounded-2xl border border-[#C08A00]/60 px-6 sm:px-8
          shadow-xl transition-all duration-500
          ${
            scrolled
              ? "bg-white/95 backdrop-blur-xl"
              : "bg-white/10 backdrop-blur-md"
          }`}
        aria-label="Navigation principale"
      >
        <a href="#accueil" className="flex items-center">
          <img
            src={logo}
            alt="Savana Restaurant"
            className="h-14 w-auto object-contain"
          />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium
                  transition-colors duration-300
                  hover:text-[#FDB913]
                  ${scrolled ? "bg-white/95" : "text-white"}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => setSearchOpen((s) => !s)}
            aria-label={searchOpen ? "Fermer la recherche" : "Rechercher"}
            aria-expanded={searchOpen}
            className={`cursor-pointer rounded-lg px-3 py-2
              transition-colors duration-300
              hover:text-[#FDB913]
              ${scrolled ? "bg-white/95" : "text-white"}`}
          >
            {searchOpen ? <X /> : <Search />}
          </button>

          <a
            href="#panier"
            aria-label="Panier"
            className={`relative rounded-lg px-3 py-2
              transition-colors duration-300
              hover:text-[#FDB913]
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#FDB913]
              ${scrolled ? "text-black" : "text-white"}`}
          >
            <ShoppingCart />

            <span
              className="absolute right-1 top-0 grid h-5 w-5
                place-items-center rounded-full
                bg-red-600 text-xs font-bold text-white"
            ></span>
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={() => setSearchOpen((s) => !s)}
            aria-label={searchOpen ? "Fermer la recherche" : "Rechercher"}
            aria-expanded={searchOpen}
            className={`grid h-10 w-10 cursor-pointer
              place-items-center rounded-lg
              transition-colors duration-300
              ${
                scrolled
                  ? "text-black hover:bg-white/95"
                  : "text-white hover:bg-white/95"
              }`}
          >
            {searchOpen ? <X size={22} /> : <Search size={22} />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`grid h-10 w-10 cursor-pointer
              place-items-center rounded-lg
              transition-colors duration-300
              ${
                scrolled
                  ? "text-black hover:bg-white/95"
                  : "text-white hover:bg-white/95"
              }`}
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
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          searchOpen ? "mt-3 max-h-24 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <form
          onSubmit={handleSearch}
          className="mx-auto flex items-center gap-2
            rounded-2xl border border-[#C08A00]/50
            bg-white/95 px-4 py-3
            shadow-xl backdrop-blur-xl"
        >
          <Search size={20} className="text-[#FDB913]" />

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un plat, une boisson..."
            className="w-full bg-transparent text-sm
              text-black outline-none
              placeholder:text-white/50"
          />

          <button
            type="submit"
            className="cursor-pointer rounded-lg
              bg-[#FDB913] px-4 py-1.5
              text-sm font-medium text-[#160D05]
              transition hover:bg-[#e6a700]"
          >
            Rechercher
          </button>
        </form>
      </div>

      <div
        className={`mt-2 grid overflow-hidden rounded-2xl
         bg-white/95 backdrop-blur-xl
          transition-all duration-300 md:hidden
          ${
            open
              ? "grid-rows-[1fr] border border-[#C08A00]/40"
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
                  className="block rounded-lg px-3 py-2.5
                    text-sm font-medium text-black
                    transition hover:bg-white/10
                    hover:text-[#FDB913]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
