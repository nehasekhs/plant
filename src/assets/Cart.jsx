import React from 'react';
import { motion } from 'framer-motion';

function Cart() {
  const cardVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <div className="w-full bg-white text-green-900 py-20">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
        {[
          {
            icon: 'ri-truck-line',
            title: 'Fast Delivery',
          },
          {
            icon: 'ri-plant-line',
            title: 'Original Plants',
          },
          {
            icon: 'ri-customer-service-line',
            title: 'Great Customer Service',
          },
          {
            icon: 'ri-money-dollar-circle-line',
            title: 'Affordable Price',
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="border border-green-900 p-5 cursor-pointer rounded-md hover:shadow-2xl hover:-translate-y-1 duration-300 space-y-5"
          >
            <div className="flex items-center gap-5">
              <i className={`${card.icon} text-3xl md:text-4xl xl:text-5xl text-green-900`}></i>
              <p className="md:text-lg font-bold whitespace-pre-line">{card.title}</p>
            </div>
            <p className="title">
              Lorem ipsum dolor sit amet consectetur adipistcing elit, valit, fecere debitis omnis.
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Cart;
