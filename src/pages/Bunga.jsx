import "./Bunga.css";

import layerd from "../components/images/Layerd.jpeg";
import polos from "../components/images/Polos.jpg";

function Bunga() {
  return (
    <div className="bunga-page">
      <h1 className="judul">Daftar Bunga</h1>

      <div className="card-container">

        <div className="card">
          <img src={layerd} alt="Layerd" />

          <h2>Layerd</h2>

          <p>
            Buket bunga cantik dengan tampilan elegan dan mewah.
          </p>

          <h3>Rp 85.000</h3>

          <button>Beli Sekarang</button>
        </div>

        <div className="card">
          <img src={polos} alt="Polos" />

          <h2>Polos</h2>

          <p>
            Buket mawar merah elegan dengan balutan hitam.
          </p>

          <h3>Rp 70.000</h3>

          <button>Beli Sekarang</button>
        </div>

      </div>
    </div>
  );
}

export default Bunga;