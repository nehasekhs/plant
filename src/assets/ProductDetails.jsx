import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { apiFetch } from "../api";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Loader2,
  Package,
  Heart,
  Star,
} from "lucide-react";

function ProductDetails() {
  const { id } = useParams();
  const { fetchCart } = useContext(CartContext);
   const navigate = useNavigate(); 
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [pincode, setPincode] = useState("");
  const [deliveryMsg, setDeliveryMsg] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (product) {
      const firstImage =
        product.images?.[0] || product.imageUrl?.[0] || product.imageUrl;
      setSelectedImage(firstImage);
    }
  }, [product]);

  function checkDelivery() {
    if (pincode.length !== 6) {
      setDeliveryMsg("❌ Please enter a valid 6-digit PIN code");
      return;
    }
    if (pincode.startsWith("56")) {
      setDeliveryMsg("✅ Delivery available at your location");
    } else {
      setDeliveryMsg("❌ Delivery not available for this PIN code");
    }
  }

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await apiFetch(`/api/products/${id}`);
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product", err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  async function addToCart() {
    try {
      await apiFetch("/api/cart", {
        method: "POST",
        body: JSON.stringify({ productId: product._id, quantity }),
      });
      
      await fetchCart();
      alert("Added to cart ✅");
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    }
  }

  const addToCartFromRelated = async (item) => {
    try {
        await apiFetch("/api/cart", {
            method: "POST",
            body: JSON.stringify({ productId: item._id, quantity: 1 }),
        });
        await fetchCart();
        alert(`Added ${item.name} to cart ✅`);
    } catch (err) {
        console.error(err);
        alert(`Failed to add ${item.name} to cart`);
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600">
        <Loader2 className="h-8 w-8 text-green-700 animate-spin" />
        <span className="ml-3 text-lg font-medium">Loading product details...</span>
      </div>
    );
  if (!product)
    return (
      <div className="flex items-center justify-center min-h-screen flex-col">
        <Package className="h-24 w-24 text-red-500 mb-4" />
        <p className="text-3xl font-bold text-red-600">Product Not Found</p>
        <p className="text-gray-500 mt-2">The product you are looking for does not exist.</p>
        <Link to="/" className="mt-6 px-6 py-3 bg-green-700 text-white font-semibold rounded-lg hover:bg-green-800 transition-colors">
          Go to Homepage
        </Link>
      </div>
    );

  return (
    <div className="container mx-auto px-4 md:px-8 py-8 bg-white min-h-screen">
      <div className="lg:grid lg:grid-cols-2 lg:gap-12 p-6 lg:p-12 transition-all duration-300">
        {/* IMAGE SECTION */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-lg mb-6 relative group">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-[450px] object-contain rounded-lg border border-gray-200 transition-all duration-300"
            />
             <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-sm hover:bg-gray-100 transition-colors duration-300">
                <Heart size={24} className="text-gray-500 cursor-pointer hover:text-red-500" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 w-full max-w-lg">
            {(product.images?.length
              ? product.images
              : product.imageUrl
              ? [product.imageUrl]
              : []
            ).map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className={`w-full h-24 object-cover rounded-md cursor-pointer transition-all duration-300 ${
                  selectedImage === image
                    ? "ring-2 ring-green-600 ring-offset-2 scale-105"
                    : "opacity-80 hover:opacity-100 hover:scale-105"
                }`}
                onClick={() => setSelectedImage(image)}
              />
            ))}
          </div>
        </div>

        {/* DETAILS SECTION */}
        <div className="mt-8 lg:mt-0 lg:pl-8">
          <span className="text-sm font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full mb-2 inline-block">
            Best Seller
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-2">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-5">
            <p className="text-4xl font-bold text-green-700">
              ₹{product.price.toLocaleString()}
            </p>
            {product.originalPrice && (
              <p className="text-lg text-gray-500 line-through">
                ₹{product.originalPrice.toLocaleString()}
              </p>
            )}
            <p
              className={`ml-auto px-3 py-1 text-sm font-semibold rounded-full ${
                product.stock > 0
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </p>
          </div>

          <div className="flex items-center gap-2 mb-4 text-sm">
            <span className="text-yellow-500 flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.round(product.rating)
                      ? "text-yellow-500 fill-current"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </span>
            <span className="text-gray-600 font-medium">
              {product.rating} ({product.reviews || 0} Reviews)
            </span>
          </div>

          <p className="text-gray-700 leading-relaxed text-base mb-6">
            {product.description}
          </p>

          <div className="space-y-4 mb-6">
            {product.benefits?.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  Key Benefits:
                </h2>
                <ul className="list-disc pl-5 text-gray-600 space-y-1">
                  {product.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            )}
            {product.ingredients?.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  Ingredients:
                </h2>
                <ul className="list-disc pl-5 text-gray-600 space-y-1">
                  {product.ingredients.map((ing, i) => (
                    <li key={i}>{ing}</li>
                  ))}
                </ul>
              </div>
            )}
            {product.usage && (
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">
                  How to Use:
                </h2>
                <p className="text-gray-600">{product.usage}</p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="font-semibold text-gray-800"></span>
            <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
              <button
                 onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center rounded-full  text-green-600 text-lg font-bold
               hover:bg-green-600 hover:text-white transition-colors"
              >
                 –
              </button>
              <div className="w-12 text-center text-lg font-medium">
                {quantity}
              </div>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center rounded-full  text-green-600 text-lg font-bold
               hover:bg-green-600 hover:text-white transition-colors"
              >
               +
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <button
              onClick={addToCart}
              disabled={product.stock === 0}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 text-white font-semibold rounded-lg transition-colors transform ${
                product.stock > 0
                  ? "bg-green-700 hover:bg-green-800 active:scale-95"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button className="flex-1 py-3 px-6 bg-yellow-500 hover:bg-yellow-600 active:scale-95 text-white font-semibold rounded-lg transition-colors transform">
              Buy Now
            </button>
          </div>

          <div className="p-6 bg-gray-100 rounded-lg mb-6">
            <h3 className="text-base font-semibold text-gray-600 mb-2">
              Check Delivery
            </h3>
            <div className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
              <input
                type="text"
                maxLength={6}
                placeholder="Enter PIN code"
                className="flex-1 px-4 py-3 text-sm focus:outline-none bg-transparent"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
              />
              <button
                onClick={checkDelivery}
                className="px-5 py-3 text-green-600 font-medium hover:bg-green-50 transition-colors"
              >
                Check
              </button>
            </div>
            {deliveryMsg && (
              <p
                className={`mt-2 text-sm ${
                  deliveryMsg.includes("available")
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {deliveryMsg}
              </p>
            )}
          </div>

          <div className="border-t pt-6 text-sm space-y-3">
            <div className="flex justify-between font-medium text-gray-700">
              <span>Subtotal ({quantity} items)</span>
              <span>₹{(product.price * quantity).toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-medium text-gray-700">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="border-t border-dashed pt-4 flex justify-between font-bold text-xl text-gray-900">
              <span>Total</span>
              <span>₹{(product.price * quantity).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <div className="bg-gray-50 rounded-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-green-800 mb-4">
            About the Seeds
          </h2>
          <p className="text-gray-700 leading-relaxed text-base">
            Well, we all know where Popeye got his strength from and he was not
            exaggerating. A perennial, it takes very well to growing in pots.
            This green leafy superfood is packed with nutrients, vitamins,
            minerals, and antioxidants that offer a wide range of health
            benefits! Easy to cook and tasty when raw, spinach is one of the
            easiest things to grow.
          </p>
          <div className="mt-6">
            <SeedDetails />
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Plant Parents Also Picked
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {product.related?.map((item) => (
            <Link
              to={`/products/${item._id}`}
              key={item._id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
            >
              <img
                src={item.images?.[0] || item.imageUrl?.[0]}
                alt={item.name}
                className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {item.name}
                </h3>
                <div className="flex items-center space-x-2 mb-1">
                  <p className="text-xl font-bold text-green-700">
                    ₹{item.price.toLocaleString()}
                  </p>
                  {item.originalPrice && (
                    <p className="text-sm line-through text-gray-500">
                      ₹{item.originalPrice.toLocaleString()}
                    </p>
                  )}
                </div>
                {item.rating && (
                  <p className="text-sm text-gray-600 mb-2 flex items-center gap-1">
                    <Star size={14} className="text-yellow-500 fill-current" />
                    {item.rating.toFixed(1)} ({item.reviews || 0})
                  </p>
                )}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    addToCartFromRelated(item);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-green-700 text-white font-semibold py-3 rounded-lg hover:bg-green-800 transition-colors mt-4"
                >
                  <ShoppingCart size={18} /> Add to Cart
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function SeedDetails() {
  const [openIndex, setOpenIndex] = useState(null);

  const items = [
    {
      title: "No. of Seeds: Approx. 45 to 50 Seeds",
      content:
        "The seeds have a successful germination rate of over 70%. The seeds in the packet can be used for several sowings. Follow the sowing instructions on the back of the packet.",
    },
    {
      title: "Sowing: All Season",
      content:
        "The seeds can be grown in all seasons through the year, other than in frost. Start germinating your seeds indoors in warm well-lit rooms.",
    },
    {
      title: "Germination: 7–10 Days",
      content:
        "Germinate your seeds indoors in seedling cups in a mix of cocopeat and compost and place it in a well-ventilated area. Follow the sowing instructions at the back of the packet.",
    },
    {
      title: "Harvest: 60–70 Days",
      content:
        "The approximate number of days it takes from sowing of seeds and successful germination to the time you can harvest it. PS: All other growing conditions need to be met.",
    },
  ];

  return (
    <div className="border border-gray-200 rounded-lg divide-y divide-gray-200 shadow-sm">
      {items.map((item, index) => (
        <div key={index}>
          <button
            className="w-full flex justify-between items-center text-left px-6 py-5 text-gray-800 font-semibold text-lg hover:bg-green-50 transition-colors focus:outline-none"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            {item.title}
            <span
              className={`transform transition-transform duration-300 ${
                openIndex === index ? "rotate-90" : ""
              }`}
            >
              <ChevronRight size={24} className="text-gray-500" />
            </span>
          </button>
          {openIndex === index && (
            <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed bg-gray-50">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ProductDetails;