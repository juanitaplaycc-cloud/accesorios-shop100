import { Link } from "react-router-dom";
import { useContext } from "react";
import { Context } from "../../Context/Context.jsx";
import "./NavBar2.css";

export default function NavBar() {
  const { cart } = useContext(Context);

  const count = cart?.reduce((acc, item) => acc + (item.quanty || 0), 0) || 0;

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link className="navbar__brand" to="/">
          SHOP
        </Link>

        <nav className="navbar__links">
          <Link className="navbar__link" to="/products">Accesorios</Link>
          <Link className="navbar__link" to="/category/anillos">Anillos</Link>
          <Link className="navbar__link" to="/category/aretes">Aretes</Link>
          <Link className="navbar__link" to="/category/aretes">Collares</Link>

          <Link className="navbar__cart" to="/cart">
            Carrito <span className="navbar__badge">{count}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}