const express = require('express'); 
const mongoose = require('mongoose'); 
const dotenv = require('dotenv'); 
const cors = require('cors'); 
const paymentRoutes = require('./routes/paymentRoutes');

dotenv.config(); 
const app = express(); 
const PORT = process.env.PORT || 5000; 
app.use(cors()); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));


// Keep raw body (needed for webhook signature verification)
app.use(express.json({
  verify: (req, res, buf) => { req.rawBody = buf; }
}));
app.use(cors());

app.use('/api/payment', paymentRoutes);
// ----- 1. Connect main mongoose instance to Seeds DB (for products) ----- 
const seedsConnection = mongoose.createConnection(process.env.MONGO_CONNECTION_STRING, { 
useNewUrlParser: true, 
useUnifiedTopology: true,
dbName: 'Seeds', }); 
seedsConnection.on('connected', () => { 
console.log('✅ MongoDB connected successfully to Seeds DB'); }); 
seedsConnection.on('error', (err) => { 
console.error('❌ MongoDB connection failed (Seeds):', err.message); }); 

// ----- 2. Separate connection for test.contacts ----- 

const contactsConnection = mongoose.createConnection(process.env.MONGO_CONNECTION_STRING, { 
useNewUrlParser: true, 
useUnifiedTopology: true,
dbName: 'test', }); 
contactsConnection.on('connected', () => { 
console.log('✅ MongoDB connected successfully to Test DB'); }); 
contactsConnection.on('error', (err) => { 
console.error('❌ MongoDB connection failed (Test):', err.message); 
});

 // ----- PRODUCT SCHEMA ----- 
 const productSchema = new mongoose.Schema({
  id: Number,
  category: String,
  name: String,
  price: Number,
  originalPrice: Number,
  discount: Number,
   images: {
    type: [String], // Array of image URLs
    required: true,
    validate: [(val) => val.length > 0, "At least one image is required"],
  },
  rating: Number,
});
 
   // products live inside Seeds.seed collection 
  const Product = seedsConnection.model('Product', productSchema, 'seed'); 

  // ----- CONTACT SCHEMA ----- 
  const contactSchema = new mongoose.Schema({ 
  name: { type: String, required: true }, 
  email: { type: String, required: true },
  tel: { type: String }, 
  message: { type: String, required: true },
 createdAt: { type: Date, default: Date.now }, }); 

 // contacts live inside test.contacts collection 

 const Contact = contactsConnection.model('Contact', contactSchema, 'contacts'); 

 // ----- CART SCHEMA (Amazon-like: scoped by userId) ----- 

const cartSchema = new mongoose.Schema({ 
userId: { type: String, required: true, index: true }, 
productId: { type: mongoose.Schema.Types.ObjectId, 
ref: 'Product', required: true }, 
quantity: { type: Number, default: 1, min: 1 }, 
addedAt: { type: Date, default: Date.now }, });

 // Unique per user & product 

 cartSchema.index({ userId: 1, productId: 1 }, { unique: true }); 

 // cart lives inside Seeds.cart collection 

 const Cart = seedsConnection.model('Cart', cartSchema, 'cart'); 

 // ----- HELPERS ----- 

 const requireUserId = (req, res) => {
 const userId = req.header('x-user-id') || req.body.userId; if (!userId) {
 res.status(400).json({ message: 'Missing x-user-id header' }); 
 return null; } 
 return userId; };

  // ----- API ENDPOINTS ----- // 
  //Get products (all or by category) 

  app.get('/api/products', async (req, res) => {
     try {
       const { category } = req.query;
       const filter = category ? { category: category.toLowerCase() } : {};
       const products = await Product.find(filter);
       res.json(products); 
      } catch (err) {
       console.error('❌ Error fetching products:', err); 
       res.status(500).json({ message: 'Internal server error' });
       }
       });

       // Get single product 

       app.get('/api/products/:id', async (req, res) => { 
        try { 
          const product = await Product.findById(req.params.id); 
          if (!product) 
            return res.status(404).json({ message: 'Product not found' });
         res.json(product);
         } 
         catch (err) { 
          console.error('❌ Error fetching product:', err);
         res.status(500).json({ message: 'Internal server error' }); 
        }
       });

        // Find related products in the same category, excluding this one
   // Get single product + related
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Fetch related products from same category, exclude current one
    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id }
    })
      .limit(4)
      .select("name price images imageUrl"); // 👈 send only required fields

    // Respond with product + related
    res.json({
      product: product.toObject(),
      related,
    });
  } catch (err) {
    console.error("❌ Error fetching product:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});


        // Save contact form 
        app.post('/api/contact', async (req, res) => {
         const { name, email, tel, textarea, message } = req.body; 
         const finalMessage = textarea || message; if (!name || !email || !finalMessage) { 
          return res.status(400).json({ message: 'Name, email, and message are required.' });
         }
          try { 
            const newContact = new Contact({ name, email, tel, message: finalMessage, });
             await newContact.save(); res.status(201).json({ message: 'Contact form submitted successfully.' });
             }
              catch (err) {
             console.error('❌ Error saving contact:', err); 
             res.status(500).json({ message: 'Internal server error' }); 
            }
           });

            // ----- CART API (Amazon-like) ----- // Add product to cart (increments quantity by provided amount or 1)
           app.post('/api/cart', async (req, res) => {
             const userId = requireUserId(req, res);
              if (!userId) return; 
              try {
                 const { productId, quantity = 1 } = req.body; 
                 if (!productId) return res.status(400).json({ message: 'productId is required' });
                 if (Number.isNaN(quantity) || quantity <= 0) { return res.status(400).json({ message: 'quantity must be a positive number' }); 
                }
                 const product = await Product.findById(productId); 
                 if (!product) return res.status(404).json({ message: 'Product not found' });
 const updated = await Cart.findOneAndUpdate(
  { userId, productId }, 
  { $inc: { quantity: Number(quantity) }, 
 $setOnInsert: { addedAt: new Date() },
  },
   { upsert: true, new: true }
                     );
 res.status(201).json(updated);
  } catch (err) { 
  console.error('❌ Error adding to cart:', err); 
    res.status(500).json({ message: 'Internal server error' });
     }
   });

                      // Get cart items for current user 
                     app.get('/api/cart', async (req, res) => { 
                     const userId = requireUserId(req, res); 
                     if (!userId) return; try { 
                      const cartItems = await Cart.find({ userId }).populate('productId'); 
                      res.json(cartItems); 
                    }
                     catch (err) {
                       console.error('❌ Error fetching cart:', err); 
                       res.status(500).json({ message: 'Internal server error' }); 
                      }
                     });
                     // Get cart items for user (returns product details attached as `product`)
app.get('/api/cart', async (req, res) => {
  const userId = requireUserId(req, res);
  if (!userId) return;

  try {
    const cartItems = await Cart.find({ userId }).lean();

    const enriched = await Promise.all(cartItems.map(async (item) => {
      let productDoc = null;
      // If productId is an ObjectId-like value
      if (mongoose.isValidObjectId(item.productId)) {
        productDoc = await Product.findById(item.productId).lean();
      } else {
        // try native collection lookup (handles string ids like "1")
        try {
          productDoc = await seedsConnection.collection('seed').findOne({ _id: item.productId });
        } catch (e) {
          // ignore
        }
        if (!productDoc && !Number.isNaN(Number(item.productId))) {
          productDoc = await Product.findOne({ id: Number(item.productId) }).lean();
        }
      }
      return {
        ...item,
        product: productDoc || null,
      };
    }));

    res.json(enriched);
  } catch (err) {
    console.error('❌ Error fetching cart:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
});


                      // ----- Update quantity of cart item -----
app.patch('/api/cart/:cartItemId', async (req, res) => {
  const userId = requireUserId(req, res);
  if (!userId) return;

  try {
   const { cartItemId } = req.params;
    const { quantity } = req.body;

    if (typeof quantity !== "number" || quantity < 1) {
      return res.status(400).json({ message: "Quantity must be a positive number" });
    }

    const updated = await Cart.findOneAndUpdate(
      { _id: cartItemId, userId },
      { $set: { quantity } },
      { new: true }
    ).populate("productId");

    if (!updated) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("❌ Error updating cart item:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});


// ----- Remove item from cart -----
// app.delete('/api/cart/:cartItemId', async (req, res) => {
//   const userId = requireUserId(req, res);
//   if (!userId) return;

//   try {
//     const { cartItemId } = req.params;

//     const deleted = await Cart.findOneAndDelete({ _id: cartItemId, userId });
//     if (!deleted) return res.status(404).json({ message: 'Cart item not found' });

//     res.json({ message: 'Item removed from cart' });
//   } catch (err) {
//     console.error('❌ Error deleting cart item:', err);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// });

                           // Remove item from cart 
                     // Remove item from cart
app.delete('/api/cart/:id', async (req, res) => {
  const userId = requireUserId(req, res);
  if (!userId) return;

  console.log("🗑️ Incoming delete request:", req.params.id, "userId:", userId);

  try {
    const item = await Cart.findById(req.params.id);

    if (!item) {
      console.log("❌ No cart item found with this _id");
      return res.status(404).json({ message: "Cart item not found" });
    }

    // Compare as string
    if (String(item.userId) !== String(userId)) {
      console.log("⚠️ User mismatch. Item belongs to", item.userId);
      return res.status(403).json({ message: "Not your cart item" });
    }

    await item.deleteOne();
    res.json({ message: "Removed from cart" });
  } catch (err) {
    console.error("❌ Error removing cart item:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});


//     await item.deleteOne();
//     res.json({ message: "Removed from cart" });
//   } catch (err) {
//     console.error("❌ Error removing cart item:", err);
//     res.status(500).json({ message: "Internal server error" });
//   }
// });
// app.use("/api/cart", cartRoutes);

                                // Optional: Clear entire cart

                               app.delete('/api/cart', async (req, res) => { 
                                const userId = requireUserId(req, res);
                               if (!userId) return; try { await Cart.deleteMany({ userId });
                             res.json({ message: 'Cart cleared' });
                             } catch (err) {
                             console.error('❌ Error clearing cart:', err); 
                             res.status(500).json({ message: 'Internal server error' }); 
                            }
                           });

                            // A more specific error handler for the duplicate key error

                           app.post('/api/cart', async (req, res) => {

                             // ... (rest of your code) 
                            try {
                               const updated = await Cart.findOneAndUpdate(
                                 // ... (your existing findOneAndUpdate query) 
                                 ); 
                               res.status(201).json(updated);
                               }
                                catch (err) {
                                   // Log the full error to the console for debugging 
                                console.error('❌ Error adding to cart:', err);
                                 // Check for the specific duplicate key error (code 11000) 
                                 if (err.code === 11000) { return res.status(409).json({ message: 'Item already in cart, please try again.' });
                                 }
                                  // Handle other general errors
                                   res.status(500).json({ message: 'Internal server error' }); 
                            }
                           });
                            // ----- REFACTORED HELPERS ----- 
                            const getUserId = (req) => req.header('x-user-id') || req.body.userId; 
                            // Update your routes to check for the user ID directly 
                            app.post('/api/cart', async (req, res) => { 
                            const userId = getUserId(req); 
                            if (!userId) { return res.status(400).json({ message: 'Missing x-user-id header or userId in body.' }); 
                          }
                           try {
                             // ... rest of your cart logic 
                             } catch (err) {
                               // ... your error handling
                             } 
                            });
                             // ----- START SERVER -----
                              app.listen(PORT, () => {
                                console.log(`🚀 Server running at http://localhost:${PORT}`);
                              });
