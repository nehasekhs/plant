import React from 'react'
import CustomerReview from './CustomerReview'
import { motion } from "framer-motion";
 function About() {
  return (
    <>
    <div className='bg-green-950 text-white mt-10 flex flex-col items-center gap-3 text-center mb-4 md:mb-0'>
        
      
        <div className="text-center">
 <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative top-11 font-bold text-3xl title text-yellow-500 md:text-3xl xl:text-4xl"
      >
        About Us
      </motion.h2>

      {/* Animated Paragraph */}
      <motion.p
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative top-12 text-[18px] max-w-2xl mx-auto"
      >
        Follow instruction for more
      </motion.p>
      </div>
      
      <div className='absolute w-full flex justify-end translate-x-[10px] mt-[-20px] sm:mt-[-40px] md:mt-[-30px] sm:translate-x-[50px] md:translate-x-[50px] opacity-50'>
       <motion.img
      src="/public/asserts/leaf-3.png"
      alt="Leaf Decoration"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="w-28 sm:w-24 md:w-32 lg:w-40 xl:w-52"
    />
      </div>
      

<div className='container space-y-10 xl:space-y-0'>
  <div className='flex flex-col items-center lg:flex-row gap-10'>

    {/* Image with motion - from left to center */}
    <motion.div
      className='w-full lg:w-1/2 flex justify-center'
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <img
        src="/asserts/plant-1.png"  // Fix pathing: should be public relative
        className='w-full sm:w-2/3 lg:w-full xl:w-2/3 mx-auto'
        alt="plant"
      />
    </motion.div>

    {/* Text with motion - from right to center */}
    <motion.div
      className='w-full lg:w-1/2 text-left px-5'
      initial={{ x: 200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h3 className='text-2xl mb-3'>
        Make your <span className="text-yellow-500"> Organic</span> garden
      </h3>
      <p className='title mt-10'>
        Pain itself is the foundation of the problem. It is the most important thing that we are free from the evil of things,
        and in this respect, we should seek things in the greatest extent. We should avoid everything that is
        harmful to the well-being of the body. Actions to avoid and comply with the necessary things.
      </p>
    </motion.div>

  </div>
</div>

        <div className='container space-y-10 xl:space-y-0'>
            <div className='flex flex-col items-center lg:flex-row-reverse gap-10'>
                
                <motion.div
      className='w-full lg:w-1/2 flex justify-center'
      initial={{ x: 200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <img
        src="/asserts/plant-1.png"  // Fix pathing: should be public relative
        className='w-full sm:w-2/3 lg:w-full xl:w-2/3 mx-auto'
        alt="plant"
      />
    </motion.div>
        {/* Text with motion - from right to center */}
    <motion.div
      className='w-full lg:w-1/2 text-left px-5'
      initial={{ x: -200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h3 className='text-2xl mb-3'>
        Make your <span className="text-yellow-500"> Organic</span> garden
      </h3>
      <p className='title mt-10'>
        Pain itself is the foundation of the problem. It is the most important thing that we are free from the evil of things,
        and in this respect, we should seek things in the greatest extent. We should avoid everything that is
        harmful to the well-being of the body. Actions to avoid and comply with the necessary things.
      </p>
    </motion.div>

  </div>
</div>
        <section className="bg-green-900 w-full gap-3 min-h-screen py-20">
  {/* Section Heading */}
  <div className="text-center mb-12 space-y-7">
     <div className="text-center">
 <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative top-11 font-bold text-3xl title text-yellow-500 md:text-3xl xl:text-4xl"
      >
        Your choice Plan
      </motion.h2>
     <motion.p
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative top-12 text-[18px] max-w-2xl mx-auto"
      >
        Follow instruction for more
      </motion.p>
      </div>
      </div>
  <br></br>
  <br></br>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-24 px-14 sm:px-8 md:px-16 lg:px-32 xl:px-60 py-16">
  {/* Card Component */}
  {[
    {
      src: "/asserts/cart-1.png",
      name: "Boston Fern",
      species: "Nephrolepis exaltata",
      price: "$5",
    },
    {
      src: "/asserts/cart-2.png",
      name: "Rubber Plant",
      species: "Ficus elastica",
      price: "$6",
    },
    {
      src: "/asserts/cart-3.png",
      name: "Peace Lily",
      species: "Spathiphyllum wallisii",
      price: "$4",
    },
    {
      src: "/asserts/cart-4.png",
      name: "Desert Rose",
      species: "Adenium obesum",
      price: "$5",
    },
  ].map((plant, idx) => (
     <motion.div
    key={idx}
    initial={{ opacity: 0, y: -50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: idx * 0.2 }}
    className="flex justify-center items-center p-4"
  >
    <div key={idx} className="flex justify-center items-center p-4">
      <div className="relative bg-green-950 pt-24 px-6 pb-6 rounded-md text-white text-center w-60 max-w-xs group space-y-3 shadow-md">
        <img
          src={plant.src}
          alt={plant.name}
          className=" absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-32 w-48 h-48 transition-all duration-300
         group-hover:-top-8 group-active:-top-8 active:-top-8"
    />

        <p className="text-sm italic text-left">{plant.species}</p>
        <h3 className="text-xl font-semibold mb-2 text-left">{plant.name}</h3>
        <div className="flex justify-start text-yellow-400 mb-2">
          <i className="ri-star-fill"></i>
          <i className="ri-star-fill"></i>
          <i className="ri-star-half-fill"></i>
          <i className="ri-star-line text-gray-400"></i>
          <i className="ri-star-line text-gray-400"></i>
        </div>
        <div className="flex justify-between items-center px-2">
          <p className="text-lg font-bold">{plant.price}</p>
          <button className="text-white bg-green-600 p-2 rounded-full hover:bg-green-700">
            <i className="ri-shopping-cart-fill"></i>
          </button>
        </div>
      </div>
    </div>
    </motion.div>
  ))}
</div>

</section>


    </div>
    <CustomerReview/>
    </>
  )
}
export default About