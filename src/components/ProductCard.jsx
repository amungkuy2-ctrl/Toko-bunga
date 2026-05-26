import "./ProductCard.css";

import polos from "./images/Polos.jpg";

function ProductCard() {
  return (
    <div className="product-card">

      <img
        src={polos}
        alt="Buket Mawar"
      />

      <div className="product-info">

        <span className="badge">
          BEST SELLER
        </span>

        <h1>Polos</h1>

        <p>
          Buket mawar merah elegan dengan balutan hitam.
        </p>

        <h2>Rp 70.000</h2>

        <button>
          Beli Sekarang
        </button>

      </div>

    </div>
  );
}

export default ProductCard;