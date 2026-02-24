import { createContext, useMemo, useState } from "react";

export const Context = createContext(null);

export default function ContextProvider({ children }) {
  const [cart, setCart] = useState([]);

  
  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => String(p.id) === String(product.id));
      if (exists) {
        return prev.map((p) =>
          String(p.id) === String(product.id)
            ? { ...p, quantity: (p.quantity || 1) + 1 }
            : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((p) =>
          String(p.id) === String(id)
            ? { ...p, quantity: (p.quantity || 1) - 1 }
            : p
        )
        .filter((p) => (p.quantity || 1) > 0)
    );
  };

  
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => String(p.id) !== String(id)));
  };

  const clearCart = () => setCart([]);


  const cartTotal = useMemo(() => {
    return cart.reduce(
      (acc, p) => acc + (Number(p.price) || 0) * (p.quantity || 1),
      0
    );
  }, [cart]);

  const value = {
    cart,
    addToCart,
    decreaseQty,
    removeFromCart,
    clearCart,
    cartTotal,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
}