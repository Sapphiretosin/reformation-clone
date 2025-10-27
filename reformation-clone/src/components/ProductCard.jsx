// src/components/ProductCard.jsx
import React from "react";

function ProductCard({ img, title, price }) {
  return (
    <div className="bg-white shadow-md rounded-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img src={img} alt={title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 mt-1">{price}</p>
      </div>
    </div>
  );
}

export default ProductCard;
