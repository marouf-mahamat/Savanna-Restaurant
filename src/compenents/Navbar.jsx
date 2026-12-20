import React, { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router";
import { Search, ShoppingCart, X, Menu } from "lucide-react";
import logo from "../assets/images/savana-logo.png";

const links = [
  { label: "Accueil", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "À propos", href: "/#apropos", anchor: true },
  { label: "Réservation", href: "/reservation" },
  { label: "Contact", href: "/#contact", anchor: true },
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
      setScrolled(window.scrollY > 20);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Gestion de la recherche et de Escape
  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  // Fermeture du menu mobile au changement de route
  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.hash]);

  // Navigation vers les ancres
  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const id = location.hash.slice(1);

      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  }, [location.pathname, location.hash]);

  const handleAnchorClick = (e, href) => {
    e.preventDefault();

    setOpen(false);
    setSearchOpen(false);

    if (location.pathname === "/") {
      const id = href.split("#")[1];

      navigate(href);

      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    } else {
      navigate(href);
    }
  };

  // Recherche
  const handleSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    console.log("Recherche :", query);
  };

  // Style des liens
  const getLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-300
    hover:text-[#C08A00]
    ${isActive ? "text-[#C08A00]" : "text-[#211B12]"}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-[8%] lg:px-[6%]">
      <div className="mx-auto max-w-7xl pt-4 sm:pt-5">
        {/* NAVBAR */}
        <nav
          className={`flex h-[72px] items-center justify-between rounded-2xl border px-4 shadow-lg transition-all duration-300 sm:px-6
          ${
            scrolled
              ? "border-[#C08A00]/20 bg-white/95 shadow-black/10 backdrop-blur-xl"
              : "border-white/30 bg-white/85 backdrop-blur-xl"
          }`}
          aria-label="Navigation principale"
        >
          {/* LOGO */}
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src={logo}
              alt="Savana Restaurant"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </Link>

          {/* LIENS DESKTOP */}
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((item) => (
              <li key={item.label}>
                {item.anchor ? (
                  <a
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition hover:text-[#C08A00]
                    ${
                      location.hash === item.href.split("#")[1]
                        ? "text-[#C08A00]"
                        : "text-[#211B12]"
                    }`}
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    to={item.href}
                    end={item.href === "/"}
                    className={getLinkClass}
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>

          {/* ACTIONS DESKTOP */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Rechercher"
              className="grid h-10 w-10 place-items-center rounded-xl text-[#211B12] transition hover:bg-[#FDB913]/15 hover:text-[#C08A00]"
            >
              {searchOpen ? <X size={20} /> : <Search size={20} />}
            </button>

            <Link
              to="/panier"
              aria-label="Panier"
              className="relative grid h-10 w-10 place-items-center rounded-xl text-[#211B12] transition hover:bg-[#FDB913]/15 hover:text-[#C08A00]"
            >
              <ShoppingCart size={21} />

              <span className="absolute right-1 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-[#C08A00] px-1 text-[10px] font-bold text-white">
                0
              </span>
            </Link>

            <Link
              to="/reservation"
              className="ml-2 inline-flex items-center justify-center rounded-md bg-[#C08A00] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#17130D]"
            >
              Réserver
            </Link>
          </div>

          {/* ACTIONS MOBILE */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Rechercher"
              className="grid h-10 w-10 place-items-center rounded-xl text-[#211B12] transition hover:bg-[#FDB913]/15"
            >
              {searchOpen ? <X size={21} /> : <Search size={21} />}
            </button>

            <Link
              to="/panier"
              aria-label="Panier"
              className="grid h-10 w-10 place-items-center rounded-xl text-[#211B12] transition hover:bg-[#FDB913]/15"
            >
              <ShoppingCart size={21} />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-xl text-[#211B12] transition hover:bg-[#FDB913]/15"
            >
              {open ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </nav>

        {/* BARRE DE RECHERCHE */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            searchOpen ? "mt-3 max-h-24 opacity-100" : "mt-0 max-h-0 opacity-0"
          }`}
        >
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-3 rounded-2xl border border-[#C08A00]/20 bg-white p-3 shadow-xl"
          >
            <Search size={20} className="shrink-0 text-[#C08A00]" />

            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un plat, une boisson..."
              className="min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-gray-400"
            />

            <button
              type="submit"
              className="rounded-xl bg-[#C08A00] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#17130D]"
            >
              Rechercher
            </button>
          </form>
        </div>

        {/* MENU MOBILE */}
        <div
          className={`mt-2 overflow-hidden rounded-2xl border border-[#C08A00]/20 bg-white shadow-xl transition-all duration-300 lg:hidden ${
            open
              ? "max-h-96 opacity-100"
              : "pointer-events-none max-h-0 border-transparent opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-1 p-3">
            {links.map((item) => (
              <li key={item.label}>
                {item.anchor ? (
                  <a
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#211B12] transition hover:bg-[#FDB913]/15 hover:text-[#C08A00]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    to={item.href}
                    end={item.href === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-sm font-semibold transition hover:bg-[#FDB913]/15 ${
                        isActive
                          ? "bg-[#FDB913]/15 text-[#C08A00]"
                          : "text-[#211B12]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}

            <li className="pt-2">
              <Link
                to="/reservation"
                onClick={() => setOpen(false)}
                className="block rounded-xl bg-[#C08A00] px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-[#17130D]"
              >
                Réserver une table
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
