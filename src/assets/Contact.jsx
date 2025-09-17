import React from 'react';

const Contact = () => {
  return (
    <>
    <div className="w-full mt-20">
      {/* Top Image */}
      <img 
        src="https://www.ugaoo.com/cdn/shop/files/Contact-Us_Desktop.jpg?v=1731391919&width=1500"
        alt="Contact Us"
        className="w-full h-[500px]  sm:h-[250px] md:h-[350px] lg:h-[500px] object-fill"
      />

      {/* Contact Details & Form Section */}
      <section className="bg-white" id="contact">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-4">
            <div className="mb-6 max-w-3xl text-center sm:text-center md:mx-auto md:mb-12">
              <p className="text-3xl font-bold uppercase tracking-wide text-green-600 mb-4 title">Contact</p>
              <h2 className="font-heading mb-4 font-bold tracking-tight text-green-900 text-3xl sm:text-5xl">
                Indore Plant Shop
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-xl text-gray-600">
                Growing greener homes, one plant at a time. Reach out for queries, support, or just to talk plants!
              </p>
            </div>
          </div>
          <div className="flex items-stretch justify-center">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="h-full pr-6">
                <p className="mt-3 mb-12 text-lg text-gray-600">
                  Welcome to Indore Plant, your one-stop destination for indoor plants, garden tools, and green decor. We're passionate about bringing nature closer to you and are here to assist with all your gardening needs.
                </p>
                <ul className="mb-6 md:mb-0">
                  <li className="flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-green-800 text-white">
                      {/* Location Icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"></path>
                        <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"></path>
                      </svg>
                    </div>
                    <div className="ml-4 mb-4">
                      <h3 className="mb-2 text-lg font-medium text-green-900">Our Address</h3>
                      <p className="text-gray-600">Indore Plant HQ<br />123 Green Street, Garden City, USA</p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-green-800 text-white">
                      {/* Phone Icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"></path>
                        <path d="M15 7a2 2 0 0 1 2 2"></path>
                        <path d="M15 3a6 6 0 0 1 6 6"></path>
                      </svg>
                    </div>
                    <div className="ml-4 mb-4">
                      <h3 className="mb-2 text-lg font-medium text-green-900">Contact</h3>
                      <p className="text-gray-600">Phone: +1 (888) 555-PLNT</p>
                      <p className="text-gray-600">Email: hello@indoreplant.com</p>
                    </div>
                  </li>
                  <li className="flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-green-800 text-white">
                      {/* Clock Icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"></path>
                        <path d="M12 7v5l3 3"></path>
                      </svg>
                    </div>
                    <div className="ml-4 mb-4">
                      <h3 className="mb-2 text-lg font-medium text-green-900">Working hours</h3>
                      <p className="text-gray-600">Monday - Friday: 09:00 - 18:00</p>
                      <p className="text-gray-600">Saturday: 10:00 - 14:00</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Contact Form */}
              <div className="card h-fit max-w-6xl p-5 md:p-12" id="form">
                <h2 className="mb-4 text-2xl font-bold text-green-900 text-center title ">Get In Touch</h2>
                <form id="contactForm" action="http://localhost:5000/api/contact" method="POST">
                  <div className="mb-6">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your name"
                      className="mb-4 w-full rounded-md border border-gray-300 py-2 px-4 shadow-sm"
                      required
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your email address"
                      className="mb-4 w-full rounded-md border border-gray-300 py-2 px-4 shadow-sm"
                      required
                    />
                    <input
                      type="tel"
                      name="tel"
                      placeholder="Phone Number"
                      className="mb-4 w-full rounded-md border border-gray-300 py-2 px-4 shadow-sm"
                    />
                    <textarea
                      name="textarea"
                      rows="5"
                      placeholder="Write your message..."
                      className="w-full rounded-md border border-gray-300 py-2 px-4 shadow-sm"
                      required
                    ></textarea>
                  </div>
                  <div className="text-center">
                    <button type="submit" className="w-full bg-green-800 text-white px-6 py-3 font-xl rounded-md">
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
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
};

export default Contact;
