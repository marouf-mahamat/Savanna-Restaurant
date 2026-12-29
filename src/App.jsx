import { Route, Routes } from "react-router";

import Footer from "./compenents/Footer";
import Home from "./compenents/Home";
import Navbar from "./compenents/Navbar";

// Importe tes pages lorsque tu les actives
import Menu from "./pages/Menu";
// import Reservation from "./pages/Reservation";
// import Contact from "./pages/Contact";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Contenu principal */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Active tes routes lorsque tes pages seront prêtes */}
          <Route
            path="/Menu"
            element={
              <Menu
                h1="Notre menu"
                p=" une variete de plats pour tous les gouts"
              />
            }
          />
          {/* <Route path="/Reservation" element={<Reservation />} /> */}
          {/* <Route path="/Contact" element={<Contact />} /> */}
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
