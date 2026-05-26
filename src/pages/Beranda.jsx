import "./Beranda.css";

import ProductCard from "../components/ProductCard";
import Features from "../components/Features";

function Beranda() {
  return (
    <div className="beranda">

      <div className="hero-section">

        <div className="hero-text">

          <span className="tagline">
            ✨ Toko Bunga Premium
          </span>

          <h1>
            Hadiahkan
            <span> Keindahan </span>
            Untuk Orang Tersayang
          </h1>

          <p>
            Buket bunga elegan dengan desain modern,
            cocok untuk wisuda, ulang tahun,
            anniversary, dan momen spesial lainnya.
          </p>

          <div className="hero-buttons">

            <button className="shop-btn">
              Belanja Sekarang
            </button>

            <button className="explore-btn">
              Jelajahi
            </button>

          </div>

        </div>

        <div className="hero-image">

          <img
            src={require("../components/images/Polos.jpg")}
            alt="Buket"
          />

        </div>

      </div>

      <Features />

      <div className="produk-section">

        <div className="section-title">

          <h2>Produk Terlaris</h2>

          <p>
            Pilihan buket favorit pelanggan kami
          </p>

        </div>

        <ProductCard />

      </div>

    </div>
  );
}

export default Beranda;