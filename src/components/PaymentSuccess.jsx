// src/components/PaymentSuccess.jsx
import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function PaymentSuccess() {
  const { state } = useLocation();
  const orderId = state?.orderId;
  const totalAmount = state?.totalAmount;

  return (
    <div className="max-w-xl mx-auto p-8 text-center">
      <h1 className="text-3xl font-bold text-green-700 mb-4">Payment Successful ✅</h1>
      <p className="mb-2">Order ID: <span className="font-mono">{orderId}</span></p>
      <p className="mb-6">Amount Paid: <strong>₹{totalAmount?.toLocaleString()}</strong></p>
      <Link to="/" className="inline-block bg-green-600 text-white px-6 py-2 rounded">Continue Shopping</Link>
    </div>
  );
}
