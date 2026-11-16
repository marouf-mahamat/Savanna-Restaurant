import React from "react";
import Navbar from "./compenents/Navbar";
import Home from "./compenents/Home";

export default function App() {
  return (
    <>
      <div className=" md:px-[4%]">
        <Navbar />
        <Home />
      </div>
    </>
  );
}
