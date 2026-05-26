import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">

      <div className="logo-section">
        <h1>Toko Bunga Mutia</h1>

        <p>
          Menyampaikan Keindahan, Menyentuh Hati
        </p>
      </div>

      <div className="search-box">

        <input
          type="text"
          placeholder="Cari bunga favorit..."
        />

        <button>
          🔍
        </button>

      </div>

    </div>
  );
}

export default Navbar;