import React from "react";
import { FaInstagram, FaFacebookF, FaTwitter, FaPinterestP, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-gray-300 py-16 px-6 md:px-20">
      {/* Top Section */}
      <div className="grid md:grid-cols-4 gap-10 mb-16">
        {/* Column 1 */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Customer Love</h3>
          <ul className="space-y-2">
            <li>Email or text us — we got you</li>
            <li><a href="#" className="hover:underline">Returns & exchanges</a></li>
            <li><a href="#" className="hover:underline">Order lookup</a></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">About Ref</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Stores</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
            <li><a href="#" className="hover:underline">Affiliates</a></li>
            <li><a href="#" className="hover:underline">FAQ</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
            <li><a href="#" className="hover:underline">Size guide</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Extras</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">E-gift cards</a></li>
            <li><a href="#" className="hover:underline">Sign in</a></li>
            <li><a href="#" className="hover:underline">Nigeria</a></li>
          </ul>
        </div>

        {/* Column 4 - Newsletter */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">We make great emails</h3>
          <p className="text-sm mb-4">Give us your email and we’ll prove it.</p>
          <form className="flex items-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-md outline-none text-black"
            />
            <button
              type="submit"
              className="bg-white text-black font-semibold px-4 py-2 rounded-r-md hover:bg-gray-200 transition"
            >
              Sign Up
            </button>
          </form>

          {/* Socials */}
          <div className="flex space-x-5 mt-6 text-lg">
            <a href="#" className="hover:text-white"><FaInstagram /></a>
            <a href="#" className="hover:text-white"><FaFacebookF /></a>
            <a href="#" className="hover:text-white"><FaTwitter /></a>
            <a href="#" className="hover:text-white"><FaPinterestP /></a>
            <a href="#" className="hover:text-white"><FaYoutube /></a>
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div className="border-t border-gray-700 pt-8 pb-6 text-sm">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left space-y-1">
            <p>Free shipping</p>
            <p>Oh, and we updated our return policy</p>
            <p>Ref stores — we’re all over the place</p>
            <p>Committed to climate action — and we have big plans</p>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 pt-8 text-xs text-gray-400 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="space-x-3 text-center md:text-left">
          <a href="#" className="hover:underline">Do not sell or share my info</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">California Privacy Notice</a>
          <a href="#" className="hover:underline">Sitemap</a>
          <a href="#" className="hover:underline">Accessibility</a>
          <a href="#" className="hover:underline">CA Supply Chain</a>
        </div>
        <p className="text-center">© 2025 Reformation</p>
      </div>
    </footer>
  );
};

export default Footer;
