import React, { useEffect, useState,useContext } from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function FlowerSeeds() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  
   useEffect(() => {
    fetch("http://localhost:5000/api/products?category=flower")   // 👈 Backend API
      .then((res) => res.json())
      .then((data) => {
        const flowerProducts = data.filter(
          (product) => product.category?.toLowerCase() === "flower"
        );
        setProducts(flowerProducts);
      })
      .catch((err) => console.error("Failed to load products:", err));
  }, []);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    return (
      <div className="flex mt-1">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            size={20}
            className={i < fullStars ? 'text-yellow-500' : 'text-gray-300'}
            fill={i < fullStars ? 'currentColor' : 'none'}
          />
        ))}
      </div>
    );
  };

  return (
    <>
      {/* Banner */}
      <div className="relative items-center">
        <img
          src="\bg\flower.jpg"
          alt="Flower Seeds Banner"
          className="w-full h-[70vh] mt-20 object-fill"
        />
      </div>

      {/* Title & Description */}
      <div className="mt-6 px-6 sm:px-20">
        <h1 className="text-4xl sm:text-5xl font-bold text-green-800">Flower Seeds</h1>
        <p className="mt-3 max-w-3xl text-gray-700">
          Brighten your garden with our vibrant and high-quality flower seeds.
          Ideal for both beginners and experienced gardeners who love color and fragrance.
        </p>
      </div>

      {/* Product Grid */}
      <div className="mt-12 px-6 sm:px-20 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white overflow-hidden group hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
                <div
                className="relative w-full pt-[100%] overflow-hidden rounded-t-lg cursor-pointer"
                onClick={() => navigate(`/product/${product._id}`)}
              >
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {product.discount ? (
                  <div className="absolute top-2 left-2 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                    {product.discount}% OFF
                  </div>
                ) : null}
              </div>
              {/* Details */}
              <div className="p-4 text-center">
                <h3
                  className="text-sm font-semibold text-gray-900 line-clamp-2 cursor-pointer hover:text-green-800"
                  onClick={() => navigate(`/product/${product._id}`)}
                ></h3>
                <h2 className="font-semibold text-gray-800 line-clamp-1 group-hover:text-green-800 transition">
                  {product.name}
                </h2>
                <div className="mx-auto mt-1 h-[1px] bg-green-400 transition-all duration-300 w-0 group-hover:w-full"></div>

                {/* Stars */}
                <div className="flex justify-center">
                  {renderStars(product.rating || 5)}
                </div>

                {/* Price */}
                <div className="mt-2 flex items-center justify-center gap-5">
                  <p className="text-green-700 font-bold text-lg">₹{product.price}</p>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>

                {/* Add to Cart */}
                  <button
                    onClick={() => addToCart(product._id, 1)}
                    className="mt-3 w-full bg-green-700 hover:bg-green-800 text-white py-2 rounded-lg text-sm font-medium transition"
                  >
                    Add to Cart
                  </button>
              </div>
            </div>
          ))}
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

export default FlowerSeeds;
