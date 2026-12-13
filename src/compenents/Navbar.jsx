import React, { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router";
import { Search, ShoppingCart, X } from "lucide-react";
import logo from "../assets/images/savana-logo.png";

const links = [
  { label: "Accueil", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "À propos", href: "/#apropos", anchor: true },
  { label: "Réservation", href: "/reservation" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const inputRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  // Gestion du scroll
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

  // Gestion de la recherche et de Escape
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

  // Fermer le menu mobile au changement de route
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  // Gestion de l'ancre À propos
  useEffect(() => {
    if (location.pathname === "/" && location.hash === "#apropos") {
      requestAnimationFrame(() => {
        document.getElementById("apropos")?.scrollIntoView({
          behavior: "smooth",
        });
      });
    }
  }, [location.pathname, location.hash]);

  const handleAboutClick = (e) => {
    e.preventDefault();

    setOpen(false);

    if (location.pathname === "/" && location.hash === "#apropos") {
      document.getElementById("apropos")?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      navigate("/#apropos");
    }
  };

  // Gestion de la recherche
  const handleSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    console.log("Recherche :", query);
  };

  // Style des liens desktop
  const getLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium
    transition-colors duration-300
    hover:text-[#FDB913]
    ${isActive ? "text-[#FDB913]" : scrolled ? "text-black" : "text-white"}`;

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-[8%]">
      {/* NAVBAR */}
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
        {/* LOGO */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="Savana Restaurant"
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* LIENS DESKTOP */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              {l.anchor ? (
                <a
                  href={l.href}
                  onClick={handleAboutClick}
                  className={`rounded-lg px-3 py-2 text-sm font-medium
                  transition-colors duration-300
                  hover:text-[#FDB913]
                  ${
                    location.hash === "#apropos"
                      ? "text-[#FDB913]"
                      : scrolled
                        ? "text-black"
                        : "text-white"
                  }`}
                >
                  {l.label}
                </a>
              ) : (
                <NavLink
                  to={l.href}
                  end={l.href === "/"}
                  className={getLinkClass}
                >
                  {l.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>

        {/* ACTIONS DESKTOP */}
        <div className="hidden items-center gap-2 md:flex">
          {/* RECHERCHE */}
          <button
            type="button"
            onClick={() => setSearchOpen((s) => !s)}
            aria-label={searchOpen ? "Fermer la recherche" : "Rechercher"}
            aria-expanded={searchOpen}
            className={`cursor-pointer rounded-lg px-3 py-2
            transition-colors duration-300
            hover:text-[#FDB913]
            ${scrolled ? "text-black" : "text-white"}`}
          >
            {searchOpen ? <X /> : <Search />}
          </button>

          {/* PANIER */}
          <Link
            to="/panier"
            aria-label="Panier"
            className={`relative rounded-lg px-3 py-2
            transition-colors duration-300
            hover:text-[#FDB913]
            ${scrolled ? "text-black" : "text-white"}`}
          >
            <ShoppingCart />

            <span
              className="absolute right-1 top-0 grid h-5 w-5
              place-items-center rounded-full
              bg-red-600 text-xs font-bold text-white"
            ></span>
          </Link>
        </div>

        {/* ACTIONS MOBILE */}
        <div className="flex items-center gap-1 md:hidden">
          {/* RECHERCHE MOBILE */}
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

          {/* MENU MOBILE */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className={`grid h-10 w-10 cursor-pointer
            place-items-center rounded-lg
            transition-colors duration-300
            ${
              scrolled
                ? "text-black hover:bg-white/95"
                : "text-white hover:bg-white/95"
            }`}
          >
            {open ? (
              <X size={22} />
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* BARRE DE RECHERCHE */}
      <div
        className={`overflow-hidden transition-all duration-300
        ${searchOpen ? "mt-3 max-h-24 opacity-100" : "max-h-0 opacity-0"}`}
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
            placeholder:text-gray-400"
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

      {/* MENU MOBILE DÉROULANT */}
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
                {l.anchor ? (
                  <a
                    href={l.href}
                    onClick={handleAboutClick}
                    className={`block rounded-lg px-3 py-2.5
                    text-sm font-medium transition
                    hover:bg-[#FDB913]/10
                    hover:text-[#FDB913]
                    ${
                      location.hash === "#apropos"
                        ? "bg-[#FDB913]/10 text-[#FDB913]"
                        : "text-black"
                    }`}
                  >
                    {l.label}
                  </a>
                ) : (
                  <NavLink
                    to={l.href}
                    end={l.href === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5
                      text-sm font-medium transition
                      hover:bg-[#FDB913]/10
                      hover:text-[#FDB913]
                      ${
                        isActive
                          ? "bg-[#FDB913]/10 text-[#FDB913]"
                          : "text-black"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
