import "./Keranjang.css";

function Keranjang() {
  return (
    <div className="keranjang">

      <h1 className="judul">
        Keranjang Belanja
      </h1>

      <div className="keranjang-box">

        <h2>Buket Mawar</h2>

        <p>Jumlah : 1</p>

        <p>Total : Rp 70.000</p>

        <button>
          Checkout
        </button>

      </div>

    </div>
  );
}

export default Keranjang;