import React from "react";
import hero3Img from "../assets/hero3.webp"; // your third hero image

const Hero3 = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center text-center text-white">
      <img
        src={hero3Img}
        alt="Weddings and Parties"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 px-6">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          → Weddings + Parties
        </h2>
        <p className="text-lg md:text-xl mb-8">Because the dress matters.</p>
        <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
          Explore
        </button>
      </div>
    </section>
  );
};

export default Hero3;
