import { useContext, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Context } from "../Context/Context.jsx";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useContext(Context);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });

  const itemsCount = useMemo(
    () => cart.reduce((acc, p) => acc + (p.quantity || 1), 0),
    [cart]
  );

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!cart.length) {
      alert("Tu carrito está vacío.");
      return;
    }

    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      alert("Completa nombre, celular y dirección.");
      return;
    }

    
    alert(
      `Pedido listo ✅\n\nCliente: ${form.name}\nCel: ${form.phone}\nItems: ${itemsCount}\nTotal: $${cartTotal}`
    );

    clearCart();
    navigate("/products");
  };

  if (!cart.length) {
    return (
      <div style={{ padding: 16 }}>
        <h2>Checkout</h2>
        <p>Tu carrito está vacío.</p>
        <button onClick={() => navigate("/products")}>Volver a productos</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, maxWidth: 520 }}>
      <h2>Checkout</h2>

      <div style={{ marginBottom: 12 }}>
        <p><b>Items:</b> {itemsCount}</p>
        <p><b>Total:</b> ${cartTotal}</p>
      </div>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 10 }}>
        <input
          name="name"
          placeholder="Nombre"
          value={form.name}
          onChange={onChange}
        />
        <input
          name="phone"
          placeholder="Celular"
          value={form.phone}
          onChange={onChange}
        />
        <input
          name="address"
          placeholder="Dirección"
          value={form.address}
          onChange={onChange}
        />
        <textarea
          name="notes"
          placeholder="Notas (opcional)"
          rows={3}
          value={form.notes}
          onChange={onChange}
        />

        <button type="submit">Confirmar pedido</button>
        <button type="button" onClick={() => navigate("/cart")}>
          Volver al carrito
        </button>
      </form>
    </div>
  );
}