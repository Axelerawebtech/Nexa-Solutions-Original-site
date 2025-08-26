import React from 'react';

const AboutUs = () => {
  return (
    <div>

      {/* ✅ Hero Image Section 1 */}
      <div className="relative w-full h-[90vw] md:h-[50vw] min-h-[300px]">
        <img
          src="/about-header-img-3.jpeg"
          alt="K7 Marketing Banner"
          className=" absolute inset-0 w-full h-full object-cover shadow-lg"
        />
        <div className="absolute inset-0  bg-opacity-40 flex items-center justify-center px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl sm:text-3xl md:text-5xl pt-16 sm:pt-20 font-bold text-[#1d2951] drop-shadow-md">
              Welcome to K7 Marketing Group!
            </h1>
            <p className="text-sm sm:text-md md:text-xl text-[#1d2951] drop-shadow-md mt-2">
              Crafting innovative marketing strategies that drive results.
            </p>
          </div>
        </div>
      </div>

      {/* ✅ Hero Image Section 2 */}
      
<div className="relative w-full min-h-[300px] h-[200vw] md:h-[70vw]">
  <img
    src="/about-header.jpg"
    alt="Our Mission"
    className="absolute inset-0 w-full h-full object-cover shadow-lg"
  />
  <div className="absolute inset-0  bg-opacity-50 flex items-center justify-center px-4 py-10 md:py-0">
    <div className="w-full max-w-screen-lg flex flex-col items-center justify-center text-center">
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#749DBD] drop-shadow-md mb-4">
        Our Mission
      </h2>
      <div className="w-full sm:w-11/12 md:w-4/5 lg:w-3/4 xl:w-2/3 bg-transparent backdrop-blur-md p-4 sm:p-6 text-left text-gray-200">
        <p className="text-sm  md:text-lg drop-shadow-md mt-2">
          At K7 Marketing Group, we specialize in crafting innovative marketing strategies that drive results.
        </p>
        <p className="text-sm  md:text-lg drop-shadow-md mt-2">
          Our team of experts is dedicated to helping businesses of all sizes amplify their brand presence, connect with their target audience, and achieve their goals.
        </p>
        <p className="text-sm  md:text-lg drop-shadow-md mt-2">
          From digital marketing and social media management to SEO optimization and creative content development, we offer a comprehensive suite of services tailored to your unique needs.
        </p>
        <p className="text-sm  md:text-lg drop-shadow-md mt-2">
          With a passion for creativity and a commitment to excellence, we pride ourselves on delivering measurable outcomes and building lasting partnerships.
        </p>
        <p className="text-sm  md:text-lg drop-shadow-md mt-2">
          Let us be your trusted partner in navigating the ever-evolving marketing landscape and taking your business to new heights.
        </p>
      </div>
    </div>
  </div>
</div>


    </div>
  );
};

export default AboutUs;
