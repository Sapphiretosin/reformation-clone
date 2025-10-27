import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import "./index.css";

// Image imports — adjust extensions to match your actual files
import zahara from "./assets/zahara-dress.webp";
import stassie from "./assets/stassie-t-strap-pump.webp";
import lilibeth from "./assets/lilibeth-silk-dress.webp";
import ivan from "./assets/ivan-silk-dress.webp";
import irene from "./assets/irene-cashmere-sweater-scarf-set.webp";
import frankie from "./assets/frankie-silk-dress.webp";
import chloe from "./assets/chloe-two-piece.webp";
import camela from "./assets/camela-dress.webp";
import newCollection from "./assets/new.jpeg";
import dateNight from "./assets/date-night.jpeg";
import bestsellers from "./assets/bestsellers.jpeg";
import shoe from "./assets/shoes.jpeg";


// Product array
const products = [
  { img: zahara, title: "Zahara Dress", price: "₦ 522,400" },
  { img: stassie, title: "Stassie T-strap Pump", price: "₦ 474,600" },
  { img: lilibeth, title: "Lilibeth Silk Dress", price: "₦ 474,600" },
  { img: ivan, title: "Ivan Silk Dress", price: "₦ 474,600" },
  { img: irene, title: "Irene Cashmere Sweater & Scarf Set", price: "₦ 347,200" },
  { img: frankie, title: "Frankie Silk Dress", price: "₦ 474,600" },
  { img: chloe, title: "Chloe Two Piece", price: "₦ 474,600" },
  { img: camela, title: "Camela Dress", price: "₦ 554,200" },
  { img: shoe, title: "Shoes", price: "₦ 300,000" },
  { img: newCollection, title: "New", price: "₦ 400,000" },
  { img: dateNight, title: "Date Night", price: "₦ 450,000" },
  { img: bestsellers, title: "Bestsellers", price: "₦ 480,000" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />  {/* Hero section */}

      <main className="px-4 md:px-16 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <img
                src={product.img}
                alt={product.title}
                className="w-full h-72 object-cover rounded-t-lg"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {product.title}
                </h3>
                <p className="text-gray-600">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}


