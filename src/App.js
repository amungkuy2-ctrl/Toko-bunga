import "./App.css";

import { useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProductCard from "./components/ProductCard";
import Features from "./components/Features";

import Beranda from "./pages/Beranda";
import Bunga from "./pages/Bunga";
import Buket from "./pages/Buket";
import Keranjang from "./pages/Keranjang";
import Kontak from "./pages/Kontak";

function App() {
  const [menu, setMenu] = useState("beranda");

  return (
  <div>
    <Navbar />
    <ProductCard />
    <Features />

    <div className="main-layout">

      <Sidebar setMenu={setMenu} />

      <div className="content">

        {menu === "beranda" && <Beranda />}

        {menu === "bunga" && <Bunga />}

        {menu === "buket" && <Buket />}

        {menu === "keranjang" && <Keranjang />}

        {menu === "kontak" && <Kontak />}

      </div>

    </div>

  </div>
);}

export default App;