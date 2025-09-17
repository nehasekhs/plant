// src/pages/CartPage.jsx
import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { apiFetch } from '../api';
import { Link } from 'react-router-dom';

function CartPage() {
  const { cart, fetchCart, totals ,removeFromCart} = useContext(CartContext);
  const [busyId, setBusyId] = useState(null);

  async function updateQty(item, nextQty) {
    try {
      setBusyId(item._id);
      await apiFetch(`/api/cart/${item._id}`, {
        method: 'PATCH',
        body: JSON.stringify({ quantity: nextQty }),
      });
      await fetchCart();
    } catch (e) {
      console.error(e);
      alert('Failed to update quantity');
    } finally {
      setBusyId(null);
    }
  }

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

  if (cart.length === 0) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        <h2 className="text-3xl font-bold text-green-800 mb-6">Your Cart 🛒</h2>
        <p className="mb-6">Your cart is empty.</p>
        <Link to="/" className="inline-block bg-green-700 text-white px-6 py-3 rounded-xl shadow hover:bg-green-800">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <>
    <div className="p-6 md:p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-green-800 mb-6">Your Cart 🛒</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item._id} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow">
              <img
                src={item.productId?.imageUrl}
                alt={item.productId?.name}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{item.productId?.name}</h3>
                <p className="text-green-700 font-medium">₹{item.productId?.price}</p>

                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center border rounded-xl overflow-hidden">
                    <button
                      disabled={busyId === item._id}
                      onClick={() => updateQty(item, item.quantity - 1)}
                      className="px-3 py-1.5"
                    >
                      −
                    </button>
                    <div className="w-10 text-center">{item.quantity}</div>
                    <button
                      disabled={busyId === item._id}
                      onClick={() => updateQty(item, item.quantity + 1)}
                      className="px-3 py-1.5"
                    >
                      +
                    </button>
                  </div>
                  <button
                    disabled={busyId === item._id}
                    onClick={() => handleRemove(item)}
                    className="text-red-600 font-medium hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="text-right font-semibold">
                ₹{(item.productId?.price || 0) * item.quantity}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="bg-white p-5 rounded-2xl shadow h-fit">
          <h3 className="text-xl font-bold mb-3">Order Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{totals.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{totals.shipping === 0 ? 'Free' : `₹${totals.shipping}`}</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{totals.total}</span>
            </div>
          </div>
          <button className="w-full mt-4 bg-green-700 text-white px-6 py-3 rounded-xl shadow hover:bg-green-800">
            Proceed to Checkout
          </button>
          <p className="text-xs text-gray-500 mt-2">Secure checkout. 7-day replacement policy.</p>
        </aside>
      </div>
    </div>
          <footer className="relative bg-white ">
  <div className="border-b-2 text-green-600"></div>

  {/* Footer Content */}
  <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-start relative z-10">
    {/* Column 1: Logo */}
    <div>
      <div className="text-green-700">
        <i className="ri-leaf-fill text-7xl"></i>
        <p className="title text-xl sm:text-2xl mt-2">IndorePlants.</p>
      </div>
    </div>

    {/* Column 2: Quick Links */}
    <div>
      <p className="text-lg font-semibold mb-2">Quick Links</p>
      <div className="flex flex-col space-y-2 font-medium">
        <a href="#">Plants</a>
        <a href="#">Flowers</a>
        <a href="#">Gardening</a>
        <a href="#">Seeds</a>
        <a href="#">Shipping</a>
      </div>
    </div>

    {/* Column 3: Popular Services */}
    <div>
      <p className="text-lg font-semibold mb-2">Popular Services</p>
      <div className="flex flex-col space-y-2 font-medium">
        <a href="#">Tree Planting</a>
        <a href="#">Grass Cutting</a>
        <a href="#">Weeds Control</a>
        <a href="#">Project</a>
      </div>
    </div>

    {/* Column 4: Contact Info */}
    <div>
      <p className="text-lg font-semibold mb-2">Contact Us</p>
      <div className="flex flex-col space-y-2 font-medium">
        <a href="tel:+889932465">88 333 78 901</a>
        <a href="mailto:lightcodecom@gmail.com">lightcodecomp@gmail.com</a>
        <p className="mt-2">1234 Tailwind Ave, CSS, Weland, India</p>
      </div>

      {/* Social Icons BELOW Contact */}
      <div className="px-4 py-2 rounded text-lg flex justify-center gap-10 mt-14 mr-24">
        <i className="ri-facebook-fill hover:text-yellow-500 duration-300 cursor-pointer"></i>
        <i className="ri-twitter-x-line hover:text-yellow-500 duration-300 cursor-pointer"></i>
        <i className="ri-instagram-line hover:text-yellow-500 duration-300 cursor-pointer"></i>
        <i className="ri-linkedin-fill hover:text-yellow-500 duration-300 cursor-pointer"></i>
      </div>
    </div>
  </div>

  {/* Copyright */}
  <div className="text-center mt-10 opacity-50 z-10 relative">
    <p>Copyright &copy; 2025 LightCode. All rights reserved.</p>
  </div>

  {/* Floral Image */}
  <div className="absolute bottom-0 left-0 w-full opacity-20 pointer-events-none z-0">
    <img src="/asserts/floral-1.png" alt="Decorative floral" className="w-full lg:w-1/2" />
  </div>

  {/* Scroll to Top Button */}
  <a href="#" className="fixed right-4 bottom-4 bg-yellow-500 shadow-sm px-3 py-2 rounded-md text-lg z-50 hover:-translate-y-1 duration-300">
    <i className="ri-arrow-up-line"></i>
  </a>
</footer>

    </>
  );
}

export default CartPage;