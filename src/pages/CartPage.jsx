import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Context } from "../Context/Context.jsx";

export default function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, clearCart } = useContext(Context);

  const itemsCount = cart.reduce((acc, p) => acc + (p.quantity || 1), 0);
  const cartTotal = cart.reduce((acc, p) => acc + p.price * (p.quantity || 1), 0);

  if (!cart.length) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Carrito</h2>
        <p>Tu carrito está vacío.</p>
        <Link to="/products">Volver a productos</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Carrito</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {cart.map((p) => (
          <li key={p.id} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "center" }}>
            <img
              src={p.img}
              alt={p.name}
              style={{ width: 70, height: 70, objectFit: "cover", borderRadius: 8 }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{p.name}</div>
              <div>Cant: {p.quantity || 1}</div>
              <div>${p.price}</div>
            </div>

            <button onClick={() => removeFromCart(p.id)}>Quitar</button>
          </li>
        ))}
      </ul>
      <hr style={{ margin: "20px 0" }} />

<h3>Total: ${cartTotal}</h3>

<div style={{ display: "flex", gap: 12, marginTop: 16 }}>
  <button onClick={clearCart}>
    Vaciar carrito
  </button>

  <Link to="/checkout">
    <button>
      Finalizar compra
    </button>
  </Link>
</div>

      <hr />

      <p><b>Items:</b> {itemsCount}</p>
      <p><b>Total:</b> ${cartTotal}</p>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={clearCart}>Vaciar</button>
        <button onClick={() => navigate("/checkout")}>Ir a checkout</button>
      </div>
    </div>
  );
}