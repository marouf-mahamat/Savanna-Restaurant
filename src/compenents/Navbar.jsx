import React from "react";
import { Container } from "lucide-react";

const Navbar = () => {
  return (
    <>
      <div className="sticky top-0 z-50 w-full border-b transition-all duration-300     flex border-1 shadow-xl  backdrop-blur-xl border-gray-300 shadow-sm mt-8 rounded-2xl justify-center md:justify-between items-center p-4 ">
        <a className="flex items-center" href="#">
          <Container className="m-2" /> Savana Restaurant
        </a>

        <ul className="hidden md:flex space-x-4 ">
          <li>
            <a
              href="#accueil"
              className="btn  hover:bg-orange-500 transition duration-600 rounded-md  btn-sm btn-ghost text-[15px]"
            >
              Accueil
            </a>
          </li>
          <li>
            <a
              href="#a-propos"
              className="btn rounded-md  hover:bg-orange-500 transition duration-600 btn-sm btn-ghost text-[15px]"
            >
              Menu
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="btn rounded-md btn-sm  hover:bg-orange-500 transition duration-600 btn-ghost text-[15px]"
            >
              A propos
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="btn btn-sm  hover:text-white  hover:bg-orange-500 transition duration-600 rounded-md btn-ghost text-[15px]"
            >
              Contact
            </a>
          </li>
          <button className="btn btn-sm text-white rounded-md bg-orange-500 transition duration-600  text-[15px]">
            Commander
          </button>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
