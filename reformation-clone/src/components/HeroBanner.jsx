import React from "react";

function HeroBanner() {
  return (
    <section className="bg-purple-100 text-purple-900 p-20 text-center">
      <h1 className="text-4xl font-bold mb-4">The Holiday Collection</h1>
      <p className="text-xl mb-6">Being naked is the #1 most sustainable option. We’re #2.</p>
      <button className="bg-purple-700 text-white px-6 py-2 rounded hover:bg-purple-800">
        Shop Now
      </button>
    </section>
  );
}

export default HeroBanner;
