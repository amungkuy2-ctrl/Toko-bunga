import "./Sidebar.css";

function Sidebar({ setMenu }) {
  return (
    <div className="sidebar">

      <div
        className="menu-item"
        onClick={() => setMenu("beranda")}
      >
        🏠 Beranda
      </div>

      <div
        className="menu-item"
        onClick={() => setMenu("bunga")}
      >
        🌸 Bunga
      </div>

      <div
        className="menu-item"
        onClick={() => setMenu("buket")}
      >
        💐 Buket
      </div>

      <div
        className="menu-item"
        onClick={() => setMenu("keranjang")}
      >
        🛒 Keranjang
      </div>

      <div
        className="menu-item"
        onClick={() => setMenu("kontak")}
      >
        📞 Kontak
      </div>

    </div>
  );
}

export default Sidebar;