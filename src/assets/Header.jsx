import React, { useState, useEffect ,useContext} from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from 'react-router-dom';

const navItems = [
  { name: "Home", path: "/" },
  { name: "Review", path: "/customerreview" },
  { name: "About", path: "/about" },
  {
    name: "Seeds",
    path: "/seeds",
    dropdown: [
      { name: "Herb Seeds", path: "/herbseeds" },
      { name: "Flower Seeds", path: "/flowerseeds" },
      { name: "Vegetable Seeds", path: "/vegetableseeds" },
      { name: "Microgreen Seeds", path:"/microgreenseeds"},
      { name: "Fruit Seeds", path:"/fruitseeds"},
      { name: "Seeds Kit", path:"/seedskit"},
    ],
  },
  { name: "Plants",
    path: "/plants",
    dropdown:[
      {name: "XL Plants", path:"/xlplants"},
      {name: "Indoor Plant", path:"/indoorplant"},
      {name: "Flowering Plant",path:"/floweringplant"},
      {name: "Low Maintenance Plant", path:"/lowmaintenace"},
      {name: "Air Purifying Plant",path:"/airpurifying"},
      {name: "Fruit Plant", path:"/fruitplant"},
      {name: "Low Light Plant", path:"/lowlightplant"},
      {name: "Hanging Plant", path:"/hangingplant"},
      {name: "Bungles", path:"/bundle"},
    ] },
  { name: "Contact", path: "/contact" },
  { name: "Blog", path: "/blogs" },
];

function Header() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBorder, setShowBorder] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const { cart } = useContext(CartContext);
  
  const { setIsSidebarOpen } = useContext(CartContext);
  useEffect(() => {
    const handleScroll = () => {
      setShowBorder(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
    

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`bg-green-950 text-white fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
        showBorder ? "border-b-4 border-yellow-400" : "border-b-0"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-16 sm:h-20">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src="/asserts/cart-4.png" className="w-8 h-8 sm:w-10 sm:h-10" />
          <div className="text-2xl font-bold tracking-wide">Indore Plant</div>
        </div>
    
        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-6 text-lg font-medium relative">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <li
                key={item.name}
                className="relative"
                onMouseEnter={() => setHoveredNav(item.name)}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <NavLink
                  to={item.path}
                  className={`transition-opacity hover:opacity-80 ${
                    isActive ? "text-white font-semibold" : "text-white/80"
                  }`}
                >
                  {item.name}
                </NavLink>
                   
                {/* Active underline icon */}
                {isActive && (
                  <img
                    src="/asserts/cart-4.png"
                    alt="Active"
                    className="absolute left-1/2 transform -translate-x-1/2 mt-1 w-4 h-4"
                  />
                )}

                {/* Dropdown for Seeds */}
                {item.dropdown && hoveredNav === item.name && (
                  <motion.ul
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="absolute left-0 mt-2 bg-white shadow-lg rounded-lg overflow-hidden"
                  >
                    {item.dropdown.map((sub) => (
                     <li key={sub.name} className="relative group whitespace-nowrap">
  
  <NavLink
    to={sub.path}
    className="inline-block px-4 py-2 text-sm text-gray-800 hover:text-green-700"
  >
    {sub.name}
    <div className="mx-auto mt-1 h-[1px] bg-green-400 transition-all duration-300 w-0 group-hover:w-full"></div>
  </NavLink>
</li>

                    ))}
                  </motion.ul>
                )}
              </li>
            );
          })}
          {/* 🛒 Cart Icon after Blog */}
  {/* 🛒 Cart Icon after Blog */}
<li 
  className="relative cursor-pointer"
  onClick={() => setIsSidebarOpen(true)} // 👈 open sidebar
>
  <ShoppingCart size={28} />
  {cart.length > 0 && (
    <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 py-0.5 rounded-full">
      {cart.length}
    </span>
  )}
</li>

        </ul>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.4 }}
            className="fixed top-0 left-0 w-72 h-full bg-black/80 text-white p-6 z-50"
          >
            <button
              className="self-end mb-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={28} />
            </button>

            <ul className="flex flex-col gap-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </NavLink>
                  {item.dropdown && (
                    <ul className="ml-4 mt-2 flex flex-col gap-2 text-sm text-white/80">
                      {item.dropdown.map((sub) => (
                        <li key={sub.name}>
                          <NavLink
                            to={sub.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {sub.name}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Header;
