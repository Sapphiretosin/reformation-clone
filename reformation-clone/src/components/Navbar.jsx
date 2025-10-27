import React, { useState } from "react";
import HamburgerMenu from "./HamburgerMenu";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md px-4 md:px-8 py-3 fixed w-full z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <div className="text-2xl font-bold text-purple-700 cursor-pointer">
          Reformation
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 font-medium text-gray-700">
          <a href="#">New</a>
          <a href="#">Clothing</a>
          <a href="#">Bestsellers</a>
          <a href="#">Shoes</a>
          <a href="#">Bags</a>
        </div>

        {/* Hamburger button */}
        <button
          className="md:hidden p-2 border rounded-md hover:bg-gray-100"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Hamburger Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md mt-2 p-4 transition-all duration-300">
          <HamburgerMenu />
        </div>
      )}
    </nav>
  );
}

export default Navbar;
