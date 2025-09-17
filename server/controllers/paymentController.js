const Razorpay = require('razorpay');
const crypto = require('crypto');
const Order = require('../models/Order');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create an order (server-side)
exports.createOrder = async (req, res) => {
  try {
    // Expected: { amount } where amount is in INR (e.g., 199.99)
    const { amount, currency = 'INR', receipt } = req.body;
    if (!amount) return res.status(400).json({ error: 'amount is required' });

    // Convert to paise (smallest currency unit)
    const amountInPaise = Math.round(Number(amount) * 100);

    const options = {
      amount: req.body.amount * 100,
      currency: "INR",
      receipt: receipt || `rcpt_${Date.now()}`,
      payment_capture: 1
    };

    const order = await razorpay.orders.create(options);

    // Save order to DB
    await Order.create({
      amount: options.amount,
      currency: options.currency,
      orderId: order.id,
      receipt: options.receipt,
      status: 'created'
    });

    // Return minimal order info to client
    return res.json({ id: order.id, amount: order.amount, currency: order.currency });
  } catch (err) {
    console.error('createOrder error', err);
    return res.status(500).json({ error: err.message });
  }
};

// Verify payment (called by client once checkout returns success)
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature)
      return res.status(400).json({ error: 'missing fields' });

    // Generate expected signature
    const generated_signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generated_signature === razorpay_signature) {
      // Mark order as paid
      await Order.findOneAndUpdate(
        { orderId: razorpay_order_id },
        { paymentId: razorpay_payment_id, signature: razorpay_signature, status: 'paid' },
        { new: true }
      );
      return res.json({ success: true, message: 'Payment verified' });
    } else {
      return res.status(400).json({ success: false, message: 'Invalid signature' });
    }
  } catch (err) {
    console.error('verifyPayment error', err);
    return res.status(500).json({ error: err.message });
  }
};

// Webhook endpoint (recommended) — verify x-razorpay-signature header
exports.webhook = async (req, res) => {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const signature = req.headers['x-razorpay-signature'];

    if (!webhookSecret) return res.status(400).json({ error: 'webhook secret not set' });

    const expectedSignature = crypto.createHmac('sha256', webhookSecret)
      .update(req.rawBody) // rawBody must be set (see server.js)
      .digest('hex');

    if (expectedSignature !== signature) {
      return res.status(400).json({ error: 'Invalid webhook signature' });
    }

    // Process webhook payload
    const event = req.body.event;
    const payload = req.body.payload;

    // Example: payment.captured => update order status if needed
    if (event === 'payment.captured') {
      const payment = payload.payment.entity;
      // find order by payment.order_id and mark paid (if not already)
      await Order.findOneAndUpdate(
        { orderId: payment.order_id },
        { paymentId: payment.id, status: 'paid' }
      );
    }

    // respond 200 quickly
    return res.status(200).json({ status: 'ok' });
  } catch (err) {
    console.error('webhook error', err);
    return res.status(500).json({ error: err.message });
  }
};
