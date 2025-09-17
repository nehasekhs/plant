import React, { useEffect } from 'react';
import Swiper from 'swiper';
import { Pagination, Autoplay } from 'swiper/modules';
import { motion } from "framer-motion";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import Footer from './Footer';

// Initialize Swiper modules
Swiper.use([Pagination, Autoplay]);

function CustomerReview() {
  useEffect(() => {
    new Swiper('.swiper', {
      speed: 400,
      spaceBetween: 30,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      grabCursor: true,
      breakpoints: {
        640: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });
  }, []);

  const reviews = [
    { img: '/asserts/review-1.jpg', name: 'John Doe', title: 'Designer' },
    { img: '/asserts/review-2 (1).jpg', name: 'Jane Smith', title: 'Developer' },
    { img: '/asserts/review-3.jpg', name: 'Alice Johnson', title: 'Manager' },
    { img: '/asserts/review-4.jpg', name: 'Robert King', title: 'Mentor' },
  ];

  return (
    <>
    <div className='bg-green-950 text-white flex flex-col items-center gap-3 mt-[-10] text-center mb-0 md:mb-0 relative py-40'>
      <div className='absolute top-0 left-0 opacity-50'>
        <motion.img
      src="/public/asserts/leaf-3.png"
      alt="Leaf Decoration"
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="w-28 sm:w-24 md:w-32 lg:w-40 xl:w-52"
    />
      </div>

<motion.h2
  className="font-bold text-3xl text-yellow-500 md:text-3xl xl:text-4xl title"
  initial={{ opacity: 0, y: -50 }}  // start slightly above
  animate={{ opacity: 1, y: 0 }}    // animate to natural position
  transition={{ duration: 0.8 }}
>
  Customer Review
</motion.h2>

<motion.p
  className="text-[18px] max-w-2xl mt-4 mb-10 space-y-10"
  initial={{ opacity: 0, y: -30 }}  // slightly above
  animate={{ opacity: 1, y: 0 }}    // drop into view
  transition={{ duration: 0.8, delay: 0.2 }}  // delay for a staggered effect
>
  Follow instructions for more
</motion.p>

      <div className='container'>
        <div className='swiper py-12'>
          <div className='swiper-wrapper'>
            {reviews.map((review, idx) => (
              <div className='swiper-slide' key={idx}>
                <div className='flex flex-col gap-5 bg-green-900 rounded-md p-6 title'>
                  <p>
                    Pain itself is something to be avoided. Guilt, as well as the desire for greater pleasures,
                    can resemble suffering, but is caused by things like harshness or the pursuit of gain.
                  </p>
                  <div className='flex items-center gap-4'>
                    <img
                      src={review.img}
                      alt={`${review.name}_image`}
                      className="w-14 h-14 rounded-full"
                    />
                    <div>
                      <p className='text-yellow-500 uppercase'>{review.name}</p>
                      <p>{review.title}</p>
                    </div>
                  </div>
                  <i className="ri-double-quotes-r text-4xl ml-auto"></i>
                </div>
              </div>
            ))}
          </div>
          <div className="swiper-pagination " />
        </div>
      </div>

      {/* Custom Swiper pagination styling */}
      <style>{`
        .swiper-pagination-bullet {
          background-color: white;
          opacity: 0.4;
           width: 12px;  /* Increases the width */
          height: 12px; /* Increases the height */
          margin: 0 8px; /* Adds space between dots */
              }
          .swiper-pagination {
           margin-top: 20px; /* pushes dots a bit lower */
  }
        .swiper-pagination-bullet-active {
          background-color: #22c55e; /* Tailwind blue-500 */
          opacity: 1;
           width: 16px;  /* Bigger size for active dot */
           height: 16px; /* Bigger size for active dot */
        }
      `}</style>
    </div>
    <Footer/>
    </>
  );
}

export default CustomerReview;
