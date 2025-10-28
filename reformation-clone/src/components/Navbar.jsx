import React, { useState } from "react";

import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiUser,
  FiMapPin,
  FiMail,
  FiPhone,
  FiPackage
} from "react-icons/fi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white z-50 shadow-sm">
      {/* --- Top Scrolling Banner --- */}
      <div className="bg-black text-white text-sm overflow-hidden whitespace-nowrap">
        <div className="animate-scroll inline-block py-2">
          Free express shipping on orders over ₦200,000 — Our sustainability report is here →
        </div>
      </div>

      {/* --- Logo & Utility Row --- */}
      <div className="flex justify-between items-center px-6 py-3 border-b border-gray-200 relative">
        {/* Left Section (Logo) */}
      <div className="border-b border-gray-200 py-3 flex justify-center md:justify-start px-6">
  <h1 className="text-2xl font-serif tracking-widest text-gray-900">
    REFORMATION
  </h1>
</div>


        {/* Right Utility Links (hidden on small screens) */}
        <div className="hidden md:flex items-center space-x-6 absolute right-6">
          <a href="#" className="text-sm text-gray-700 hover:underline">
            Sustainability
          </a>
          <a href="#" className="text-sm text-gray-700 hover:underline">
            Our Stores
          </a>
          <a href="#" className="flex items-center space-x-1 text-sm text-gray-700 hover:text-black">
            <FiUser />
            <span>Sign In</span>
          </a>
          <a href="#" className="hover:text-black relative">
            <FiShoppingBag size={20} />
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              0
            </span>
          </a>
        </div>

        {/* Mobile Icons */}
        <div className="flex md:hidden items-center space-x-4">
          <button onClick={() => setSideMenuOpen(true)}>
            <FiUser size={22} />
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <FiMenu size={24} />
          </button>
        </div>
      </div>

      {/* --- Main Navbar --- */}
      <nav className="hidden md:flex justify-center py-3 border-b border-gray-100">
        <ul className="flex space-x-8 text-sm font-medium text-gray-800">
          <li className="hover:text-black cursor-pointer">New</li>
          <li className="hover:text-black cursor-pointer">Dresses</li>
          <li className="hover:text-black cursor-pointer">Tops</li>
          <li className="hover:text-black cursor-pointer">Jeans</li>
          <li className="hover:text-black cursor-pointer">Clothing</li>
          <li className="hover:text-black cursor-pointer">Sweaters</li>
          <li className="hover:text-black cursor-pointer">Weddings</li>
          <li className="hover:text-black cursor-pointer">Shoes</li>
          <li className="hover:text-black cursor-pointer">Accessories</li>
          <li className="hover:text-black cursor-pointer">Holiday</li>
          <li className="hover:text-black cursor-pointer">Curated</li>
        </ul>
      </nav>

      {/* --- Mobile Dropdown Menu --- */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 p-4">
          <ul className="flex flex-col space-y-3 text-gray-800 text-sm">
            <li>New</li>
            <li>Dresses</li>
            <li>Tops</li>
            <li>Jeans</li>
            <li>Clothing</li>
            <li>Sweaters</li>
            <li>Weddings</li>
            <li>Shoes</li>
            <li>Accessories</li>
            <li>Holiday</li>
            <li>Curated</li>
          </ul>
        </div>
      )}

      {/* --- Side Menu (Sign In, Favorites, Orders, etc.) --- */}
      {sideMenuOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-end z-50">
          <div className="w-72 bg-white h-full p-6 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">Account</h2>
              <button
                className="text-xl"
                onClick={() => setSideMenuOpen(false)}
              >
                ✕
              </button>
            </div>

            <ul className="space-y-4 text-gray-700 text-sm">
              <li className="flex items-center space-x-2">
                <FiUser /> <span>Sign In</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiHeart /> <span>Favourites</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiPackage /> <span>Order Lookup</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiMapPin /> <span>Stores</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiMail /> <span>Contact Ref</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiPhone /> <span>Location</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
