import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { apiFetch } from "../api";
import { X } from "lucide-react";

function CartSidebar() {
  const { cart, totals, isSidebarOpen, setIsSidebarOpen, fetchCart,removeFromCart } = useContext(CartContext);
  const [busyId, setBusyId] = useState(null);

  // 🗑️ Remove product from cart
async function handleRemove(item) {
    try {
      setBusyId(item._id); // cart item ID
      await removeFromCart(item._id); // call context method
    } catch (e) {
      console.error("❌ Remove failed:", e);
      alert("Failed to remove item");
    } finally {
      setBusyId(null);
    }
  }
  // ➕➖ Update Quantity
  // async function updateQty(cartItemId, nextQty) {
  //     try {
  //       setBusyId(cartItemId._id);
  //       await apiFetch(`/api/cart/${cartItemId._id}`, {
  //         method: 'PATCH',
  //         body: JSON.stringify({ quantity: nextQty }),
  //       });
  //       await fetchCart();
  //     } catch (e) {
  //       console.error(e);
  //       alert('Failed to update quantity');
  //     } finally {
  //       setBusyId(null);
  //     }
  //   }
 async function updateQty(cartItemId, newQuantity) {
  const USER_ID = localStorage.getItem("userId") || "demo-user-123"; // fallback

  try {
    setBusyId(cartItemId);
    const qty = Number(newQuantity);

    if (!qty || isNaN(qty) || qty < 1) {
      console.warn("⛔ Skipping invalid qty:", qty);
      return;
    }

    await apiFetch(`/api/cart/${cartItemId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-user-id": USER_ID,
      },
      body: JSON.stringify({ quantity: qty }),
    });

    await fetchCart();
  } catch (e) {
    console.error("❌ Error updating quantity:", e);
    alert("Failed to update quantity");
  } finally {
    setBusyId(null);
  }
}

  // 🔥 Recommended Products (static for now)
  const recommended = [
    {
      id: 1,
      name: "Organic Fertilizer",
      price: 199,
      image:
        "https://img.freepik.com/free-photo/fertilizer_144627-15761.jpg?w=200",
    },
    {
      id: 2,
      name: "Garden Tools Kit",
      price: 499,
      image:
        "https://img.freepik.com/free-photo/gardening-tools_144627-22515.jpg?w=200",
    },
  ];

  return (
    <>
      <div
        className={`fixed top-0 right-0 h-full bg-white w-[380px] shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-bold">CART</h3>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="text-gray-500 hover:text-red-600"
          >
            <X size={22} />
          </button>
        </div>

        {/* Banner */}
        <div className="relative">
          <img
            src="\bg\add to cart.png"
            alt="Cart Banner"
            className="w-full h-40 object-cover"
          />
        </div>

        {/* Cart Items */}
        <div className="p-4 overflow-y-auto h-[calc(100vh-300px)]">
          {cart.length === 0 ? (
            <p className="text-center text-gray-500">Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-3 mb-4 border-b pb-3"
              >
                {/* Product Image */}
                <img
                  src={item.productId?.imageUrl}
                  alt={item.productId?.name}
                  className="w-16 h-16 object-cover rounded"
                />

                {/* Product Info */}
                <div className="flex-1">
                  {/* Name */}
                  <h4 className="text-sm font-medium text-green-700">
                    {item.productId?.name}
                  </h4>

                  {/* Quantity box under name */}
                  <div className="mt-2 flex items-center">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                      <button
                       onClick={() => updateQty(item._id, item.quantity - 1)} 
                        disabled={item.quantity <= 1 || busyId === item._id}
                      className="px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                    >
                      −
                    </button>
                      <div className="w-8 text-center text-sm font-medium">
                        {item.quantity}
                      </div>
                      <button
                        onClick={() => updateQty(item._id, item.quantity + 1)} 
                        disabled={busyId === item._id}
                        className="px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Price Section */}
                <div className="text-right">
                  {item.productId?.originalPrice && (
                    <p className="text-xs text-gray-400 line-through">
                      ₹{item.productId.originalPrice}
                    </p>
                  )}
                  <p className="font-bold text-green-700 text-sm">
                    ₹{item.productId?.price}
                  </p>
                  <button
                    disabled={busyId === item._id}
                    onClick={() => handleRemove(item)}
                    className="text-gray-400 hover:text-red-600 mt-1"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Recommended Products */}
        <div className="p-4 border-t bg-gray-50">
          <h4 className="font-semibold mb-3">You may also like</h4>
          <div className="grid grid-cols-2 gap-3">
            {recommended.map((rec) => (
              <div
                key={rec.id}
                className="border rounded-lg p-2 flex flex-col items-center text-center hover:shadow"
              >
                <img
                  src={rec.image}
                  alt={rec.name}
                  className="w-16 h-16 object-cover rounded mb-2"
                />
                <p className="text-xs font-semibold text-gray-700">
                  {rec.name}
                </p>
                <p className="text-sm text-green-700 font-bold">
                  ₹{rec.price}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-white">
          <div className="flex justify-between font-bold mb-4">
            <span>Subtotal</span>
            <span>₹{totals.subtotal}</span>
          </div>
          <Link
            to="/cartpage"
            onClick={() => setIsSidebarOpen(false)}
            className="block text-center w-full bg-green-700 text-white px-4 py-2 rounded-lg shadow hover:bg-green-800"
          >
            Proceed To Payment
          </Link>
        </div>
      </div>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </>
  );
}

export default CartSidebar;
