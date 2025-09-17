import React from 'react';

// helper to load external script
function loadScript(src) {
  return new Promise(resolve => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

 function Checkout({ amount }) {
  // amount in INR (e.g., 199.99)
  const handlePayment = async () => {
    // 1) request server to create order
    const res = await fetch('/api/payment/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount })
    });
    const order = await res.json();
    if (!res.ok) {
      alert('Failed to create order: ' + (order.error || 'unknown'));
      return;
    }

    // 2) load Razorpay checkout script
    const ok = await loadScript('https://checkout.razorpay.com/v1/checkout.js');
    if (!ok) { alert('Razorpay SDK failed to load'); return; }

    // 3) open checkout
    const options = {
      key: 'rzp_test_RBAanpXD67sutR', // your key id (public)
      amount: order.amount,           // amount in paise (order.amount is already in paise from server)
      currency: order.currency,
      name: 'Plant Shop',
      description: 'Plant purchase',
      order_id: order.id,             // pass the order_id returned by server
      handler: async function (response) {
        // response contains: razorpay_order_id, razorpay_payment_id, razorpay_signature
        // 4) verify payment on server
        const verifyRes = await fetch('/api/payment/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(response)
        });
        const verifyData = await verifyRes.json();
        if (verifyRes.ok && verifyData.success) {
          alert('Payment successful ✅');
          // TODO: redirect to order page / update cart etc.
        } else {
          alert('Payment verification failed ❌: ' + (verifyData.message || verifyData.error));
        }
      },
      prefill: {
        name: 'Guest User',
        email: 'guest@example.com',
        contact: '9999999999'
      },
      notes: { product: 'Plants' },
      theme: { color: '#28a745' }
    };

    const rzp = new window.Razorpay(options);
    rzp.on('payment.failed', function (response) {
      console.error('Payment failed:', response.error);
      alert('Payment failed: ' + response.error.description);
    });
    rzp.open();
  };

  return (
    <div>
      <p>Amount: ₹{amount}</p>
      <button onClick={handlePayment}>Pay ₹{amount}</button>
    </div>
  );
}
export default Checkout;