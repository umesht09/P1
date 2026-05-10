const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { protect } = require('../middleware/authMiddleware');

// ─────────────────────────────────────────
// @desc    Create a Stripe Checkout Session
// @route   POST /api/payment/checkout
// @access  Private (JWT required)
//
// Expected body:
// {
//   "items": [
//     { "name": "Product Name", "price": 29.99, "image": "https://...", "quantity": 2 }
//   ],
//   "successUrl": "http://localhost:3000/success",   // optional override
//   "cancelUrl":  "http://localhost:3000/cancel"     // optional override
// }
// ─────────────────────────────────────────
router.post('/checkout', protect, async (req, res) => {
  const { items, successUrl, cancelUrl } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'items array is required and must not be empty' });
  }

  try {
    // Build Stripe line_items from cart items
    const lineItems = items.map((item) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          images: item.image ? [item.image] : [],
        },
        unit_amount: Math.round(item.price * 100), // dollars → cents
      },
      quantity: item.quantity || 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: successUrl || `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  cancelUrl  || `${process.env.CLIENT_URL}/cancel`,
      // Pass user id as metadata for webhook handling later
      metadata: {
        userId: req.user._id.toString(),
      },
    });

    res.json({ url: session.url, sessionId: session.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─────────────────────────────────────────
// @desc    Retrieve a Checkout Session (to confirm order on success page)
// @route   GET /api/payment/session/:sessionId
// @access  Private (JWT required)
// ─────────────────────────────────────────
router.get('/session/:sessionId', protect, async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.sessionId, {
      expand: ['line_items'],
    });
    res.json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
