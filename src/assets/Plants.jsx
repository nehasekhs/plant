import React, { useEffect, useState } from 'react';
import { ShoppingCart, ListFilter, X, ChevronRight, ArrowLeft, ArrowRight, ChevronLeft, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* --- PriceFilter Component --- */
function PriceFilter({ min = 0, max = 10000, step = 100, onChange }) {
  const [from, setFrom] = useState(min);
  const [to, setTo] = useState(max);

  const update = (newFrom, newTo) => {
    if (newFrom <= newTo && newFrom >= min && newTo <= max) {
      setFrom(newFrom);
      setTo(newTo);
      onChange?.({ from: newFrom, to: newTo });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-[18px] text-gray-500">From</span>
          <ChevronLeft
            className="cursor-pointer text-green-700 hover:text-green-900"
            onClick={() => update(Math.max(min, from - step), to)}
          />
          <input
            type="number"
            className="w-20 border border-gray-300 rounded px-2 py-1 text-center focus:outline-none focus:ring-2 focus:ring-green-500"
            value={from}
            onChange={(e) => update(Number(e.target.value), to)}
            min={min}
            max={to}
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[18px] text-gray-500">To</span>
          <input
            type="number"
            className="w-20 border border-gray-300 rounded px-2 py-1 text-center focus:outline-none focus:ring-2 focus:ring-green-500"
            value={to}
            onChange={(e) => update(from, Number(e.target.value))}
            min={from}
            max={max}
          />
          <ChevronRight
            className="cursor-pointer text-green-700 hover:text-green-900"
            onClick={() => update(from, Math.min(max, to + step))}
          />
        </div>
      </div>
    </div>
  );
}

/* --- Custom Dropdown Component --- */
function CustomSelect({ value, onChange, options }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        className="flex items-center gap-2 text-green-700 font-medium focus:outline-none"
        onClick={() => setOpen(!open)}
        type="button"
      >
        {value}
        <ChevronDown size={16} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="absolute bg-white shadow-lg border border-gray-200 mt-1 rounded-md z-50 w-48"
          >
            {options.map((opt) => {
              const isActive = value === opt;
              return (
                <motion.li
                  key={opt}
                  className="relative inline-block px-2 py-1 cursor-pointer"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  initial="rest"
                  animate="rest"
                  whileHover="hover"
                >
                  <span
                    className={`text-green-700 ${
                      isActive ? "font-semibold" : "font-normal"
                    }`}
                  >
                    {opt}
                  </span>
                  <motion.span
                    className="absolute left-0 bg-green-600"
                    style={{
                      height: "1.5px",
                      bottom: "-0.5px", // slightly below text for descenders
                    }}
                    variants={{
                      rest: { width: isActive ? "100%" : "0%" },
                      hover: { width: "100%" },
                    }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                  />
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}


/* --- Main Plants Component --- */
function Plants() {
  const [plants, setPlants] = useState([]);
  const [isListFilterOpen, setIsListFilterOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);
  const [priceRange, setPriceRange] = useState({ from: 0, to: 10000 });
  const [sortOption, setSortOption] = useState("Sort By");

  useEffect(() => {
    fetch('/products.json')
      .then((res) => res.json())
      .then((data) => setPlants(data))
      .catch((err) => console.error('Failed to load plants:', err));
  }, []);

  const sortedPlants = [...plants].sort((a, b) => {
    switch (sortOption) {
      case "Sort by":
        return b.sales - a.sales;
      case "Alphabetically, A-Z":
        return a.name.localeCompare(b.name);
      case "Alphabetically, Z-A":
        return b.name.localeCompare(a.name);
      case "Price, low to high":
        return a.price - b.price;
      case "Price, high to low":
        return b.price - a.price;
      case "Date, old to new":
        return new Date(a.date) - new Date(b.date);
      case "Date, new to old":
        return new Date(b.date) - new Date(a.date);
      default:
        return 0;
    }
  });

  const filteredPlants = sortedPlants.filter(
    (p) => p.price >= priceRange.from && p.price <= priceRange.to
  );

  return (
    <>
      <div className="relative items-center">
        <img
          src="https://www.ugaoo.com/cdn/shop/collections/category_banners-09_11b6262f-2373-44cb-ba09-b0642fffccde.webp?v=1753120340&width=2000"
          alt="Plants Banner"
          className="w-[2000px] h-[35vh] mt-30 object-fill"
        />
      </div>

      <div className="mt-6 px-6 sm:px-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-green-800">Plants</h1>
          <p className="mt-3 text-gray-700">
            Explore our wide range of indoor and outdoor plants to beautify your home and garden with nature’s finest.
          </p>
        </div>
        
         <button
              onClick={() => setIsListFilterOpen(true)}
              className="flex items-center gap-2 border-2 border-green-700 bg-white text-green-700 py-2 px-8 rounded-lg text-sm font-medium transition"
            >
              <ListFilter size={18} /> Filter
            </button>
        <div className="flex items-center gap-4  border-2 border-green-700 bg-white py-2 px-4 rounded-lg font-medium transition">
          <CustomSelect
            value={sortOption}
            onChange={setSortOption}
            options={[

              "Best selling",
              "Alphabetically, A-Z",
              "Alphabetically, Z-A",
              "Price, low to high",
              "Price, high to low",
              "Date, old to new",
              "Date, new to old",
            ]}
          />
          <div>
           
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <AnimatePresence>
        {isListFilterOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40"
              style={{ backgroundColor: "rgba(0, 128, 0, 0.2)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsListFilterOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween" }}
              className="fixed top-0 right-0 w-100 max-w-full h-full bg-white shadow-lg z-50 overflow-y-auto"
            >
              <div className="flex justify-between items-center px-5 py-4 border-b">
                <h2 className="text-lg font-semibold text-green-800">Filters</h2>
                <button onClick={() => setIsListFilterOpen(false)}>
                  <X size={20} />
                </button>
              </div>

              <div className="p-5 space-y-4">
                {[
                  "Type of Plants",
                  "Price",
                  "Ideal plants location",
                  "Indoor/Outdoor",
                  "Maintenance",
                  "Pot Size",
                  "Water Schedule",
                  "Color",
                  "Size",
                ].map((category) => (
                  <div
                    key={category}
                    className="flex justify-between items-center py-2 border-b cursor-pointer hover:text-green-700"
                    onClick={() => setActiveFilter(category)}
                  >
                    <h3>{category}</h3>
                    <ArrowRight size={18} />
                  </div>
                ))}
              </div>
            </motion.div>

            <AnimatePresence>
              {activeFilter && (
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "tween" }}
                  className="fixed top-0 right-0 w-100 h-full bg-white shadow-lg z-[60] overflow-y-auto"
                >
                  <div className="flex items-center gap-3 px-5 py-4 border-b">
                    <button onClick={() => setActiveFilter(null)}>
                      <ArrowLeft size={20} />
                    </button>
                    <h2 className="text-lg font-semibold">{activeFilter}</h2>
                  </div>

                  <div className="p-5 space-y-2">
                    {activeFilter === "Type of Plants" && (
                      <>
                        <label className="block"><input type="checkbox" className="mr-2" /> Air Plane</label>
                        <label className="block"><input type="checkbox" className="mr-2" /> Cacti & Succulents</label>
                        <label className="block"><input type="checkbox" className="mr-2" /> Climbers</label>
                        <label className="block"><input type="checkbox" className="mr-2" /> Creepers/Groundcovers</label>
                        <label className="block"><input type="checkbox" className="mr-2" /> Flowering Plants</label>
                        <label className="block"><input type="checkbox" className="mr-2" /> Focal Plants</label>
                        <label className="block"><input type="checkbox" className="mr-2" /> Fruit Plants</label>
                        <label className="block"><input type="checkbox" className="mr-2" /> Hedge Plants</label>
                        <label className="block"><input type="checkbox" className="mr-2" /> Ground Covers</label>
                      </>
                    )}
                    {activeFilter === "Price" && (
                      <PriceFilter
                        min={0}
                        max={10000}
                        step={100}
                        onChange={(range) => setPriceRange(range)}
                      />
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </AnimatePresence>

      {/* Cards */}
      <div className="mt-12 px-6 sm:px-20 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredPlants.map((plant) => (
            <div
              key={plant.id}
              className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            >
              <div className="relative w-full pt-[100%] overflow-hidden rounded-t-lg">
                <img
                  src={plant.imageUrl}
                  alt={plant.name}
                  className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                {plant.discount > 0 && (
                  <div className="absolute top-2 left-2 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                    {plant.discount}% OFF
                  </div>
                )}
              </div>

              <div className="p-4 flex flex-col justify-between h-[150px]">
                <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">{plant.name}</h3>
                <div className="mt-auto">
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold text-green-700">₹{plant.price}</p>
                    {plant.originalPrice > plant.price && (
                      <p className="text-xs line-through text-gray-400">₹{plant.originalPrice}</p>
                    )}
                  </div>
                  <button className="mt-3 w-full bg-green-700 hover:bg-green-800 text-white py-2 rounded-lg text-sm font-medium transition">
                    <ShoppingCart size={16} className="inline-block mr-1" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Plants;
