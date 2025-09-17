import React from 'react';

function Footer() {
  return (
    <footer className="bg-yellow-100 text-green-950 pt-32 pb-10 md:pt-60 relative">
      {/* Floating subscribe box */}
     <div className="absolute left-1/2 transform -translate-x-1/2 w-full max-w-xl px-4 -top-24 md:-top-20 lg:-top-16">
  <div className="bg-green-900 px-5 py-6 space-y-3 rounded-md shadow-lg text-white">
    <h3 className="text-lg md:text-xl font-semibold text-center">
      <span className="text-yellow-500">Subscribe</span> to our newsletter
    </h3>

    <div className="flex flex-col md:flex-row gap-3">
      {/* Input with Icon */}
      <div className="flex items-center w-full bg-white text-green-900 rounded-md overflow-hidden">
        <span className="px-3 text-lg text-red-500">
          <i className="ri-search-line"></i>
        </span>
        <input
          type="email"
          placeholder="Your Email Address"
          className="w-full px-2 py-2 text-sm outline-none"
        />
      </div>

      {/* Button */}
      <button className="flex items-center justify-center gap-2 bg-green-950 text-white px-4 py-2 rounded-md hover:opacity-80 duration-300 text-sm">
        <span>Subscribe</span>
        <i className="ri-send-plane-2-fill"></i>
      </button>
    </div>
  </div>
</div>



      {/* 2. Social Icons */}
     <div className="flex justify-center relative">
  <div className="w-full">
    <div className="border-b-2 border-green-500 w-full"></div>
    <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 md:top-[-18px]">
      <div className="bg-yellow-100 px-4 py-1 rounded text-lg text-center space-x-2">
        {/* Social icons */}
        <i className="ri-facebook-fill hover:text-yellow-500 duration-300 cursor-pointer"></i>
        <i className="ri-twitter-x-line hover:text-yellow-500 duration-300 cursor-pointer"></i>
        <i className="ri-instagram-line hover:text-yellow-500 duration-300 cursor-pointer"></i>
        <i className="ri-linkedin-fill hover:text-yellow-500 duration-300 cursor-pointer"></i>
      </div>
    </div>
  </div>
</div>

      {/* 3. Footer Content */}
   <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-2 text-center md:text-start">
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
      <a href="#" >Plants</a>
      <a href="#" >Flowers</a>
      <a href="#" >Gardening</a>
      <a href="#" >Seeds</a>
      <a href="#" >Shipping</a>
    </div>
    </div>
    <div>
    <p className="text-lg font-semibold mb-2">Popular Services</p>
    <div className="flex flex-col space-y-2 font-medium">
      <a href="#">Tree Planting</a>
      <a href="#">Grass Cutting</a>
      <a href="#">Weeds Control</a>
      <a href="#">Project</a>
    </div>
  </div>

  {/* Column 3: Contact Info */}
  <div>
    <p className="text-lg font-semibold mb-2">Contact Us</p>
    <div className="flex flex-col space-y-2 font-medium">
      <a href="tel:+889932465">88 333 78 901</a>
      <a href="mailto:lightcodecom@gmail.com">lightcodecomp@gmail.com</a>
      <p className="mt-2">1234 Tailwind Ave, CSS, Weland, India</p>
    </div>
  </div>

  {/* Footer (full width) */}
  <div className="col-span-1 md:col-span-3 text-center mt-10 opacity-50">
    <p> Copyright &copy; 2025 LightCode. All rights reserved.</p>
  </div>

  {/* Floral Image (optional decoration) */}
  <div className="absolute bottom-0 left-0 opacity-20 pointer-events-none w-full">
    <img src="/asserts/floral-1.png" className="w-full lg:w-1/2" alt="Decorative floral" />
  </div>
</div>
 <a href="#" className='fixed right-4 bottom-0 bg-yellow-500 shadow-sm inline-blick px-3 py-1 md:py-2 rounded-md text-lg z-50 hover:-translate-y-1 duration-300' id="scrool-up">
 <i className='ri-arrow-up-line'></i>
 </a>
    </footer>
  );
}

export default Footer;
