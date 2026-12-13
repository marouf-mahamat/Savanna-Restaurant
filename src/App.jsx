import { Routes, Route } from "react-router";

import Navbar from "./compenents/Navbar";
import Home from "./compenents/Home";
// import Panier from "./compenents/Panier";

// import Menu from "./pages/Menu";
// import PlatsPrincip from "./pages/PlatsPrincip";
// import Reservation from "./pages/Reservation";
// import Contact from "./pages/Contact";
// import Commander from "./pages/Commander";
// import Confirmcommande from "./pages/Confirmcommande";
// import Mescommande from "./pages/Mescommande";
// import Avis from "./pages/Avis";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/plats-principaux" element={<PlatsPrincip />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/panier" element={<Panier />} />
        <Route path="/commander" element={<Commander />} />
        <Route path="/confirmation" element={<Confirmcommande />} />
        <Route path="/mes-commandes" element={<Mescommande />} />
        <Route path="/avis" element={<Avis />} /> */}
      </Routes>
    </>
  );
}

export default App;
