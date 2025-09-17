import React from 'react';
import Cart from './Cart';
import About from './About';
import { motion } from "framer-motion";
const Home = () => {
  return (
    <>
    <div className="min-h-screen flex flex-col lg:flex-row items-center bg-green-950 px-4 py-10">
  <div className='w-64 h-64 bg-green-700 rounded-full blur-3xl -z-10 opacity-40 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'></div>
  <div className="w-64 h-64 bg-grren-700 rounded-full blur-3xl -z-10 opacity-40 absolute right-0 bottom-0"></div>
  
  {/* Left Side - Text */}

    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative w-full lg:w-1/2 text-white flex flex-col justify-center items-start pt-8 sm:pt-12 md:pt-16 lg:pl-24 mb-10 lg:mb-0"
    >
      {/* Background Blur Circle */}
      <div className="w-64 h-64 bg-green-700 rounded-full blur-3xl -z-10 opacity-40 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
      >
        <span className="text-yellow-500">Plants</span> make a
        <div className="h-4" />
        positive <span className="text-yellow-500">impact</span> on
        <div className="h-4" />
        your environment.
      </motion.h1>

      {/* Paragraph */}
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-white text-base sm:text-lg leading-relaxed"
      >
        Plants bring life, beauty, and freshness to every space. <br />
        Start your green journey today and make nature a part of your home.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex flex-wrap gap-4 mt-6 justify-center sm:justify-start"
      >
        {/* Shop Now */}
        <a
  href="/plants"
  className="bg-yellow-500 text-white px-6 py-3 rounded-md flex items-center gap-2
    hover:border-4 hover:bg-white hover:text-green-900 hover:border-yellow-500
    focus:border-4 focus:bg-white focus:text-green-900 focus:border-yellow-500
    active:border-4 active:bg-white active:text-green-900 active:border-yellow-500
    transition"
>
  <span className="font-bold">Shop Now</span>
  <i className="ri-leaf-line"></i>
</a>


        {/* Know More */}
        <button className="bg-yellow-500 text-white px-6 py-3 rounded-md flex items-center gap-2
          hover:bg-white hover:border-4 hover:border-yellow-500 hover:text-green-900
          focus:bg-white focus:border-4 focus:border-yellow-500 focus:text-green-900
          active:bg-white active:border-4 active:border-yellow-500 active:text-green-900
          transition">
          <span className="font-bold">Know More</span>
          <i className="ri-leaf-line"></i>
        </button>
      </motion.div>

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="space-x-4 gap-5 text-lg mt-6"
      >
        <i className="ri-facebook-fill hover:text-yellow-500"></i>
        <i className="ri-twitter-x-line hover:text-yellow-500"></i>
        <i className="ri-instagram-line hover:text-yellow-500"></i>
        <i className="ri-linkedin-fill hover:text-yellow-500"></i>
      </motion.div>
    </motion.div>


      {/* Right Side - Image */}
      <div className="w-full lg:w-1/2 flex justify-center items-center relative">
        <div className="relative w-72 sm:w-80 md:w-96">
           <motion.img
      src="/public/asserts/home.png"
      alt="Right Side"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="rounded-lg w-full h-auto"
    />
          {/* Decorative Icons */}
          <i className="ri-flower-line text-yellow-500 opacity-30 text-4xl sm:text-5xl md:text-6xl absolute bottom-0 left-0 m-4 animate-movingY animate-rotating  "></i>
          <i className="ri-leaf-line text-yellow-500 opacity-30 text-4xl sm:text-5xl md:text-6xl absolute -top-6 -right-6 xl:top-5 animate-movingY animate-rotating "></i>
          <i className="ri-plant-line text-yellow-500 opacity-30 text-4xl sm:text-5xl md:text-6xl absolute -top-6 -left-6 xl:bottom-12 animate-movingY animate-combined "></i>
        </div>
      </div>
    </div>

     <Cart />
     <About/>
     </>
  );
};

export default Home;
