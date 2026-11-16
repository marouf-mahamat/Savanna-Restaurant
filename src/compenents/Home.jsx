import React from "react";
import img from "../assets/plat1.jpg";
const Home = () => {
  return (
    <div className="flex flex-col-reverse gap-10 md:flex-row justify-center items-center md:my-10 my-10">
      <div>
        <p>--Exceptional cuisine</p>
        <h1 className="text-5xl  md:text-5xl font-bold text-center md:text-left mt-4 md:mt-0">
          Taste Crafted to <br />{" "}
          <span className="text-orange-500">Perfection</span>
        </h1>
        <p className="mt-4">
          Crafting Experience Coffe Experience ,One Cupe at a time.
        </p>
        <div className="mt-4 flex gap-2">
          <a
            className="shadow-xl hover:bg-orange-500 transition duration-600 border-2 border-gray-300 rounded-md p-2"
            href=""
          >
            Order Now
          </a>
          <a
            className="shadow-xl bg-orange-500 border-2  border-gray-300 rounded-md  p-2"
            href=""
          >
            Reserve table
          </a>
        </div>
      </div>
      <div>
        <img
          src={img}
          alt="Ndole"
          className="w-200 h-120 object-cover border-8 border-accent shadow-xl "
          style={{ borderRadius: "30% 70% 70% 30% /67% 62% 38% 33%" }}
        />
      </div>
    </div>
  );
};

export default Home;
