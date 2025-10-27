import React from "react";
import heroBg from "../assets/hero-bg.webp";

const Hero = () => {
  return (
    <section className="relative h-screen">
      {/* Background image */}
      <div className="absolute inset-0">
     <img
  src={heroBg}
  alt="Hero background"
  className="w-full h-full object-cover object-top"
/>

        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 py-32 text-center text-white flex flex-col justify-center h-full">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Elevate Your Style
        </h1>
        <p className="text-lg md:text-2xl mb-8">
          Discover timeless pieces crafted for every occasion.
        </p>
        <a
          href="#shop"
          className="inline-block bg-white text-black font-semibold px-8 py-3 rounded-full hover:bg-gray-200 transition"
        >
          Shop Now
        </a>
      </div>
    </section>
  );
};

export default Hero;
