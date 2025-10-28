import React from "react";
import heroImg from "../assets/hero-bg.webp"; // 

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center text-white">
      <img
        src={heroImg}
        alt="Holiday Collection"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          The Holiday Collection
        </h1>
        <p className="text-lg md:text-2xl mb-8">
          → Beat Mariah to the punch
        </p>
        <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
