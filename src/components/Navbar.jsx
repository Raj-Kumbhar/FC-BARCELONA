import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom"; // ✅ Add this import

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="flex justify-between items-center py-4 px-8 bg-white shadow-md relative">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-indigo-600">
        FC BARCELONA<span className="text-gray-800">.</span>
      </h1>

      {/* Desktop Links */}
      <ul className="hidden md:flex space-x-8 text-gray-600 font-medium">
        <li><Link to="/" className="hover:text-indigo-500 transition">Home</Link></li>
        <li><Link to="/about" className="hover:text-indigo-500 transition">About</Link></li>
        <li><Link to="/services" className="hover:text-indigo-500 transition">Services</Link></li>
        <li><Link to="/works" className="hover:text-indigo-500 transition">Works</Link></li>
        <li><Link to="/products" className="hover:text-indigo-500 transition">Products</Link></li>
        <li><Link to="/contact" className="hover:text-indigo-500 transition">Contact</Link></li>
        

        

      </ul>

      {/* Sign Up Button (Desktop) */}
      <button className="bg-indigo-500 text-white px-5 py-2 rounded-full hover:bg-indigo-600 transition hidden md:block">
        Sign Up
      </button>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-gray-700 focus:outline-none"
        onClick={toggleMenu}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md md:hidden">
          <ul className="flex flex-col items-center py-4 space-y-4 text-gray-600 font-medium">
            <li><Link to="/" className="hover:text-indigo-500 transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-indigo-500 transition">About</Link></li>
            <li><Link to="/services" className="hover:text-indigo-500 transition">Services</Link></li>
            <li><Link to="/works" className="hover:text-indigo-500 transition">Works</Link></li>
            <li><Link to="/products" className="hover:text-indigo-500 transition">Products</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-500 transition">Contact</Link></li>
            <li>
              <button className="bg-indigo-500 text-white px-5 py-2 rounded-full hover:bg-indigo-600 transition">
                Sign Up
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
