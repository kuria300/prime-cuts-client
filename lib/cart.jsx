"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

// React Compiler is on in next.config, so no manual memoisation needed.
export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [open, setOpen] = useState(false);

  const add = (product) => {
    setLines((l) => l.some((x) => x.product.id === product.id)
      ? l.map((x) => (x.product.id === product.id ? { ...x, qty: x.qty + 1 } : x))
      : [...l, { product, qty: 1 }]);
    setOpen(true);
  };
  const setQty = (id, qty) =>
    setLines((l) => (qty <= 0 ? l.filter((x) => x.product.id !== id) : l.map((x) => (x.product.id === id ? { ...x, qty } : x))));

  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.qty * l.product.price, 0);
  return <CartContext.Provider value={{ lines, open, setOpen, add, setQty, count, subtotal }}>{children}</CartContext.Provider>;
}
