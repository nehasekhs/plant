// src/components/CartModal.jsx
import React, { useContext } from "react";
import { motion } from "framer-motion";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartModal({ isOpen, onClose }) {
  // ✅ FIXED: use useContext(CartContext), not CartContext()
  const { cart, loading, updateQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce(
    (s, i) => s + (i.productId?.price || 0) * i.quantity,
    0
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div
        initial={{ y: 200, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 200, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative bg-white w-full max-w-lg rounded-t-xl md:rounded-xl shadow-2xl p-6 md:p-8"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Your Cart</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
          >
            Close
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : cart.length === 0 ? (
          <p className="text-center text-gray-500">Your cart is empty</p>
        ) : (
          <>
            <div className="space-y-3 max-h-64 overflow-auto">
              {cart.map((item) => (
                <div key={item._id} className="flex items-center gap-4">
                  <img
                    src={item.productId?.images?.[0]}
                    alt={item.productId?.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium">
                          {item.productId?.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          ₹{item.productId?.price?.toLocaleString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">
                          ₹
                          {(item.productId?.price * item.quantity).toLocaleString()}
                        </div>
                        <button
                          className="text-xs text-red-600 mt-1"
                          onClick={() => removeFromCart(item._id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(item._id, Math.max(1, item.quantity - 1))
                        }
                        className="w-8 h-8 flex items-center justify-center rounded-full border"
                      >
                        –
                      </button>
                      <div className="w-10 text-center">{item.quantity}</div>
                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.quantity + 1)
                        }
                        className="w-8 h-8 flex items-center justify-center rounded-full border"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-lg">
                  ₹{total.toLocaleString()}
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate("/checkout")}
                  className="flex-1 bg-green-600 text-white py-2 rounded-md"
                >
                  Checkout
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 border rounded-md"
                >
                  Continue
                </button>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
