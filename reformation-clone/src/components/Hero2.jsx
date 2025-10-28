import React from "react";
import hero2Img from "../assets/hero2.webp"; // your second hero image

const Hero2 = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center text-center text-white">
      <img
        src={hero2Img}
        alt="Sustainable Fashion"
        className="absolute inset-0 w-full h-full object-cover oblect-center"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 px-6">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Being naked is the #1 most sustainable option.
        </h2>
        <p className="text-lg md:text-xl mb-8">We’re #2.</p>
        <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
          Learn More
        </button>
      </div>
    </section>
  );
};

export default Hero2;
