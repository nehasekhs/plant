// src/pages/Seeds.jsx
import React, {  } from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';
import { CartContext } from '../context/CartContext'; // Import CartContext

function Seeds() {
  const [products, setProducts] = React.useState([]);
  const { addToCart } = React.useContext(CartContext); // Use CartContext
  const navigate = useNavigate();

  React.useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const data = await apiFetch('/api/products', { headers: {} });
      setProducts(data);
    } catch (e) {
      console.error('Failed to load products:', e);
    }
  }

  const renderStars = (rating) => {
    const full = Math.floor(rating || 0);
    return (
      <div className="flex mt-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={18}
            className={i < full ? 'text-yellow-500' : 'text-gray-300'}
            fill={i < full ? 'currentColor' : 'none'}
          />
        ))}
      </div>
    );
  };
  
  // The handleAddToCart function is no longer needed here.

  return (
    <>
      {/* Banner */}
      <div className="relative items-center">
        <img
          src="https://www.gardengatemagazine.com/review/wp-content/uploads/2024/03/seedling-tray-gardengate-channel-323-article-227070.jpg"
          alt="Banner"
          className="w-full h-[50vh] md:h-[60vh] mt-4 md:mt-10 object-fill"
        />
      </div>

      {/* Title */}
      <div className="mt-6 px-6 sm:px-20">
        <h1 className="text-4xl sm:text-5xl font-bold text-green-800">Seeds</h1>
        <p className="mt-3 max-w-3xl text-gray-700">
          High-yielding varieties with great germination. Handpicked like Amazon’s bestsellers, fulfilled locally.
        </p>
      </div>

      {/* Grid with New Card Style */}
      <div className="mt-12 px-6 sm:px-20 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div
              key={p._id}
              className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 group"
            >
              {/* Image Section */}
              <div
                className="relative w-full pt-[100%] overflow-hidden rounded-t-lg cursor-pointer"
                onClick={() => navigate(`/product/${p._id}`)}
              >
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {p.discount ? (
                  <div className="absolute top-2 left-2 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                    {p.discount}% OFF
                  </div>
                ) : null}
              </div>

              {/* Content Section */}
              <div className="p-4 flex flex-col justify-between h-[150px]">
                <h3
                  className="text-sm font-semibold text-gray-900 line-clamp-2 cursor-pointer hover:text-green-800"
                  onClick={() => navigate(`/product/${p._id}`)}
                >
                   <h2 className="font-semibold text-gray-800 line-clamp-1 group-hover:text-green-800 transition">
                  {p.name}
                </h2>
                  <div className="mx-auto mt-1 h-[1px] bg-green-400 transition-all duration-300 w-0 group-hover:w-full"></div>
                </h3>
                <div className="mt-auto">
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold text-green-700">₹{p.price}</p>
                    {p.originalPrice ? (
                      <p className="text-xs line-through text-gray-400">₹{p.originalPrice}</p>
                    ) : null}
                  </div>
                  <button
                    onClick={() => addToCart(p._id, 1)}
                    className="mt-3 w-full bg-green-700 hover:bg-green-800 text-white py-2 rounded-lg text-sm font-medium transition"
                  >
                    <ShoppingCart size={16} className="inline-block mr-1" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">● Why Grow Plants from Organic Seeds?</h2>
          <ol className="list-decimal list-inside space-y-4 text-gray-950">
            <li>
              <span className="text-black font-semibold">Endless Variety</span><br /><br />
              <p className="text-sm font-normal text-gray-600 mt-1">
                Choose from everyday essentials to rare seeds, curated for quality.
              </p>
            </li>
            <li>
              <span className="font-semibold text-black">Adapted & Resilient</span><br /><br />
              <p className="text-sm text-gray-600">
                Stronger roots, better yields, happier gardens.
              </p>
            </li>
            <li>
              <span className="font-semibold text-black">Grow Year-Round</span><br /><br />
              <p className="text-sm text-gray-600">
                Start indoors early; extend harvests effortlessly.
              </p>
            </li>
            <li>
              <span className="font-semibold text-black text-sm">Satisfying to Grow</span><br /><br />
              <p className="text-sm text-gray-600">
                From seed to plate—super rewarding.
              </p>
            </li>
          </ol>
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

export default Seeds;