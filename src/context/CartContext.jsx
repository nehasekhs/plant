// src/context/CartContext.jsx
import React, { createContext, useState, useEffect, useMemo } from "react";
import { apiFetch } from "../api";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // ✅ demo user (replace with real auth later)
  const USER_ID = "demo-user-123";

  // ✅ Fetch cart from backend
  async function fetchCart() {
    try {
      const data = await apiFetch("/api/cart", {
        headers: { "x-user-id": USER_ID },
      });
      setCart(Array.isArray(data) ? data : []); // always ensure array
    } catch (err) {
      console.error("❌ Error fetching cart:", err);
    }
  }

  useEffect(() => {
    fetchCart();
  }, []);

  // ✅ Add to cart
  async function addToCart(productId, quantity = 1) {
    try {
      await apiFetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-id": USER_ID,
        },
        body: JSON.stringify({ productId, quantity }),
      });
      await fetchCart();
      setIsSidebarOpen(true);
    } catch (e) {
      console.error("❌ Failed to add to cart:", e);
      alert("Failed to add to cart");
    }
  }

  // ✅ Update quantity
  async function updateQuantity(cartItemId, newQuantity) {
    try {
      await apiFetch(`/api/cart/${cartItemId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-user-id": USER_ID,
        },
        body: JSON.stringify({ quantity: newQuantity }),
      });
      await fetchCart();
    } catch (err) {
      console.error("❌ Error updating quantity:", err);
    }
  }

  // ✅ Remove item
  async function removeFromCart(cartItemId) {
    try {
      await apiFetch(`/api/cart/${cartItemId}`, {
        method: "DELETE",
        headers: { "x-user-id": USER_ID },
      });
      await fetchCart();
    } catch (err) {
      console.error("❌ Error removing item:", err);
    }
  }

  // ✅ Totals calculation
  const totals = useMemo(() => {
    if (!Array.isArray(cart)) return { subtotal: 0, shipping: 0, total: 0 };

    const subtotal = cart.reduce((sum, it) => {
      const price = it.productId?.price || 0;
      return sum + price * it.quantity;
    }, 0);

    const shipping = subtotal >= 499 || subtotal === 0 ? 0 : 49;
    return { subtotal, shipping, total: subtotal + shipping };
  }, [cart]);

  // ✅ Cart count
  const cartCount = useMemo(
    () => cart.reduce((sum, it) => sum + it.quantity, 0),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        totals,
        cartCount,
        isSidebarOpen,
        setIsSidebarOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
