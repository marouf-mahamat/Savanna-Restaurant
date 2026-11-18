import React from "react";
import img from "../assets/images/plat2.png";

const Home = () => {
  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${img})` }}
    >
      {/* Contenu de ta page */}
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold">Savana Restaurant</h1>

          <p className="mt-4 text-xl">Découvrez nos saveurs</p>
        </div>
      </div>
    </main>
  );
};

export default Home;
