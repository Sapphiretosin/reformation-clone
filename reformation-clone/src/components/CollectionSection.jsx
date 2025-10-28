import React from "react";

const CollectionSection = ({ image, title, text, reverse }) => {
  return (
    <section
      className={`flex flex-col md:flex-row ${
        reverse ? "md:flex-row-reverse" : ""
      } items-center gap-8 md:gap-16 py-16 px-6 md:px-16`}
    >
      {/* Image */}
      <div className="w-full md:w-1/2">
        <img
          src={image}
          alt={title}
          className="w-full h-[500px] object-cover rounded-2xl shadow-md"
        />
      </div>

      {/* Text */}
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
          {title}
        </h2>
        <p className="text-gray-600 text-lg mb-6">{text}</p>
        <button className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default CollectionSection;
