import React from "react";
import Hero from "../components/Hero";
import Hero2 from "../components/Hero2";
import Hero3 from "../components/Hero3";

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Top Hero Section */}
      <Hero />

      {/* Mid Hero Section */}
      <Hero2 />

      {/* Bottom Hero Section */}
      <Hero3 />

      {/* Collection Highlights */}
      <section className="px-6 md:px-16 py-16 bg-white text-center">
        <h2 className="text-3xl font-semibold mb-10 text-gray-800">
          Shop Our Collections
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <img
              src="/assets/zahara-dress.webp"
              alt="Zahara Dress"
              className="w-full h-[500px] object-cover rounded-xl"
            />
            <p className="mt-3 font-medium">Dresses</p>
          </div>
          <div>
            <img
              src="/assets/ivan-silk-dress.webp"
              alt="Ivan Dress"
              className="w-full h-[500px] object-cover rounded-xl"
            />
            <p className="mt-3 font-medium">Silk Collection</p>
          </div>
          <div>
            <img
              src="/assets/frankie-silk-dress.webp"
              alt="Frankie Dress"
              className="w-full h-[500px] object-cover rounded-xl"
            />
            <p className="mt-3 font-medium">New Arrivals</p>
          </div>
        </div>
      </section>

      {/* Sustainability Banner */}
      <section className="bg-green-50 text-center py-20 px-8">
        <h3 className="text-3xl font-semibold text-gray-900">
          We’re Changing Fashion for Good 🌿
        </h3>
        <p className="text-gray-700 mt-4 text-lg max-w-3xl mx-auto">
          Everything we make is made with people and the planet in mind.
          Sustainable fabrics, ethical production, timeless designs.
        </p>
        <button className="mt-8 bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition">
          Learn More
        </button>
      </section>
    </div>
  );
};

export default Home;
