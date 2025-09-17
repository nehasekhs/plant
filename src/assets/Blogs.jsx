import React, { useState } from "react";


const blogData = [
  {
    src: "https://www.ugaoo.com/cdn/shop/files/image_4_65d278b2-54dd-43d9-9dc1-4067e883329a_600x600.png?v=1738551383",
    alt: "Gardening Basics",
    title:
      "Dive in and find everything you need to know about the basics of gardening & plant care and create the perfect home garden of your dreams!",
  },
  {
    src: "https://www.ugaoo.com/cdn/shop/files/image_5_600x600.png?v=1738551377",
    alt: "Garden Maintenance",
    title:
      "Find out how to tackle every garden maintenance problem, from pest infestations to overgrown weeds that bother your plants. A happy garden is a healthy garden!",
  },
  {
    src: "https://www.ugaoo.com/cdn/shop/files/image_6_600x600.png?v=1738551349",
    alt: "Kitchen Gardening",
    title:
      "Grow the freshest produce of lush herbs and microgreen superfoods in the comfort of your own home! Here's everything there is to know about kitchen gardening basics.",
  },
  {
    src: "https://www.ugaoo.com/cdn/shop/files/image_7_600x600.png?v=1738551344",
    alt: "Ornamental Gardening",
    title:
      "Make the most exciting part of home gardening even better with stunning plant decor ideas and mesmerizing blooms. Discover the beauty of ornamental gardening!",
  },
  {
    src: "https://www.ugaoo.com/cdn/shop/files/image_8_600x600.png?v=1738569067",
    alt: "Green Lifestyle",
    title:
      "Get festive with dreamy seasonal plants and give yourself or your loved ones the perfect green gifts of love. The world is your canvas, paint it green!",
  },
];

const articleData = [
  {
    img: "https://www.ugaoo.com/cdn/shop/articles/gardens_growyourownfood_plantsofinstagram_5f9211c9-c260-48d5-9135-8a8011b116c7.jpg?v=1745578474&width=1100",
    title: "What Kind of Plant Parent Are You? Let's Find Out!",
    subtitle: "Green Lifestyle",
    fullText: `If you're here, the chances that you're a plant lover are super high. 
    And well, who can blame you? Whether your love for the green is newly discovered or you've been head over heels for a while,
    we're right there with you! We've been plant lovers for the longest time. But every day, we find something new to love. 
    It's a loop, really, and it never ends! (trust us) Over all these years of bringing home/growing just about any plant we see, 
    we've figured that we're definitely the obsessive, "you have to see my new plant"-type plant parents. But wait, 
    are you still figuring out what kind you are? Let's dive in and find out!`,
  },
  {
    img: "https://www.ugaoo.com/cdn/shop/articles/A_realistic_image_of_low_light_plants_like_Peace_Lilies_Aglaonema_Pink_Beauty_and_more_in_darkdim_3396b2c7-5263-4a9c-a454-06ada609d8a8.jpg?v=1744716904&width=1100",
    title: "7 Unique Plants to Add Color to Dark Corners: Make Every Corner Pop!",
    subtitle: "Green Lifestyle",
    fullText: `Not sure how to add some life and light to your dark, lonely corners? We've all been there! 
    There just are some times when no decor piece is good enough and no lamp is perfect enough for such corners. Nothing seems 
    to click like a puzzle piece and everything just screams "out of place." Yes, decorating such corners can be pretty difficult. 
    But guess what? We've got a quick fix—it's plants! Continue reading this blog and discover 7 jaw-droppingly beautiful and unique 
    low-light plants that can add life, color, and character to just about any space they grace!`,
  },
  {
    img: "https://www.ugaoo.com/cdn/shop/articles/Screenshot_21.png?v=1744377295&width=1100",
    title: "The Psychology of Plant Colors: Can Garden Hues Affect Your Mood?",
    subtitle: "Green Lifestyle",
    fullText: `Ever wondered why being around plants just feels so good? It’s not just their leafy charm or gorgeous looks—plant colors play a big role too! 
    From calming greens to cheerful yellows and passionate reds, the hues in your garden can actually influence your mood and mindset. 
    In this blog, we’ll explore how different plant colors can lift your spirits, energize your space, and turn your garden into a personal mood booster.`,
  },
];

function Blogs() {
  const [showMore, setShowMore] = useState(false);
  const [showMore1, setShowMore1] = useState(false);
  const [showMore2, setShowMore2] = useState(false);
  const [activeIndex, setActiveIndex] = useState();

  const [expandedArticles, setExpandedArticles] = useState(
    Array(articleData.length).fill(false)
  );

  const toggleReadMore = (index) => {
    const updated = [...expandedArticles];
    updated[index] = !updated[index];
    setExpandedArticles(updated);
  };
  const toggleOverlay = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };


  return (
    <>
      <div className="bg-yellow-50 min-h-screen p-6">
        <h1 className="mt-40 mb-20 text-center text-2xl sm:text-3xl md:text-4xl text-green-950 tracking-wide leading-[2.5rem] sm:leading-[3.5rem] md:leading-[4rem] font-serif">
             Explore our Blogs for Simpler, Happier, and Greener <br />Home Gardening
</h1>
       
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-10 max-w-7xl mx-auto px-4">
          {blogData.map(({ src, alt, title }, idx) => (
            <div
              key={idx}
              className="cursor-pointer overflow-hidden rounded-md group"
              onClick={() => toggleOverlay(idx)}
            >
              <div className="relative">
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 bg-green-950 bg-opacity-10 transition-opacity duration-300 flex flex-col items-center justify-center px-4 text-center title ${
                    activeIndex === idx
                      ? "opacity-70"
                      : "opacity-0 group-hover:opacity-70"
                  }`}
                >
                  <p className="text-white text-2xl sm:text-3xl font-bold mb-2">{alt}</p>
                  <h3 className="text-white text-sm sm:text-base max-w-[90%]">{title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

          
        <div className="mt-28 px-4">
          <div className="text-center title text-5xl text-green-900 mb-12">
            <h1>Recent Articles</h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {articleData.map((article, index) => {
              const showFull = expandedArticles[index];
              const shortText = article.fullText.slice(0, 200) + "...";

return (
                <div key={index} className="bg-white shadow-lg rounded-2xl overflow-hidden">
                  <img src={article.img} alt={`Article ${index + 1}`} className="w-full h-72 object-cover" />
                  <div className="p-5">
                    <h2 className="text-xl text-green-700 mb-2 title">{article.subtitle}</h2>
                    <h1 className="text-xl text-green-900 mb-4">{article.title}</h1>
                    <p className="text-gray-700 mb-4">{showFull ? article.fullText : shortText}</p>
                    <button
                      onClick={() => toggleReadMore(index)}
                      className="text-green-700 font-semibold hover:underline"
                    >
                      {showFull ? "Read Less ←" : "Read More →"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

       <div className="mt-36 flex flex-col items-center justify-center gap-8">
  <div className="flex items-center justify-center w-full px-4">
    <div className="flex-grow h-px bg-gray-400"></div>
    <h1 className="text-4xl text-gray-600 title mx-8 whitespace-nowrap">Suggested For You</h1>
    <div className="flex-grow h-px bg-gray-400"></div>
  </div>

  <div className="flex mt-10 flex-col lg:flex-row justify-center items-center gap-20 w-full h-[110vh] px-8">
    
    {/* Left image full height */}
    <div className="w-lg lg:w-1/2 h-full relative">
      <img
        src="https://www.ugaoo.com/cdn/shop/files/dea77a9fa0.jpg?v=1738238634"
        className="w-full h-full object-fill rounded"
        alt="Left Image"
      />
      
      <div className="absolute bottom-[-30px] left-0 w-full bg-white bg-opacity-90 px-5 py-4 rounded-b-lg shadow-lg">
        <h2 className="text-lg font-semibold text-green-900">Kitchen Gardening</h2>
        <p className="text-sm text-gray-700">Nature Collection</p>
        {showMore && (
          <p className="mt-2 text-gray-600 text-sm leading-relaxed">
            This collection focuses on lush, eco-friendly indoor plants that enhance your
            living space with nature’s calming presence.
          </p>
        )}
        <div className="flex justify-end">
          <button
            onClick={() => setShowMore(!showMore)}
            className="mt-2 text-green-700 text-[15px] hover:underline"
          >
            {showMore ? "Show Less" : "Read More"}
          </button>
        </div>
      </div>
    </div>

    {/* Right two stacked images */}
    <div className="w-full lg:w-1/2 flex flex-col gap-10 h-full">
      {[showMore1, showMore2].map((show, idx) => {
        const imgSrc =
          idx === 0
            ? "https://www.ugaoo.com/cdn/shop/files/f477c449cf.jpg?v=1738549320"
            : "https://www.ugaoo.com/cdn/shop/files/sunflowers-6007847_1280.jpg?v=1738715301";

        const setShow = idx === 0 ? setShowMore1 : setShowMore2;
        const toggle = () => setShow((prev) => !prev);

        return (
          <div key={idx} className="relative h-1/2 w-[500px]">
            <img
              src={imgSrc}
              className="w-full h-full object-fill rounded"
              alt={`Right Image ${idx + 1}`}
            />
            <div className="absolute bottom-[-20px] left-0 w-full bg-white bg-opacity-90 px-5 py-1.5 rounded-b-lg shadow-lg">
              <h2 className="text-lg font-semibold text-green-900">Gardening Basis</h2>
              <p className="text-sm text-gray-700">Nature Collection</p>
              {show && (
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                  This collection focuses on lush, eco-friendly indoor plants that enhance your
                  living space with nature’s calming presence.
                </p>
              )}
              <div className="flex justify-end">
                <button
                  onClick={toggle}
                  className="mt-2 text-green-700 text-[15px] hover:underline"
                >
                  {show ? "Show Less" : "Read More"}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
</div>

<div className="mt-52 flex justify-between items-center px-24">
  {/* Left Column - Text */}
  <div className="text-green-600 text-6xl tracking-wider space-y-10 w-1/2">
    <span className="block font-serif">THIS SEASON'S</span>
    <span className="block ml-24 font-serif">BEST PICKS</span>
    <span className="block ml-64 title">for you!</span>
  </div>

  {/* Right Column - Image */}
  <div className="w-52 mr-80">
  <img
    src="https://www.ugaoo.com/cdn/shop/files/Component_25_3a95d809-6a78-46c5-897b-ff5e1a86e9bb.png?v=1738565606"
    alt="Seasonal Picks"
    className="max-w-full h-auto block mb-3 hover:scale-110 mt-[-20px]"  // space below first image
  />
  <img
    src="https://www.ugaoo.com/cdn/shop/files/Component_26_7a64b5c8-552b-4d24-869d-6b55efa150eb.png?v=1738565602"
    alt="Seasonal Pinks"
    className="max-w-full h-auto block ml-80 hover:scale-110"  // shifted right with margin-left
  />
  <img
  src="https://www.ugaoo.com/cdn/shop/files/Component_27_caba9211-62f8-4a5f-adc6-a9a695480277.png?v=1738565567"
  alt="seasonal picks"
   className="max-w-full h-auto block ml-5 mt-[-20px] hover:scale-110 mb-16"
   />
</div>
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

export default Blogs;
