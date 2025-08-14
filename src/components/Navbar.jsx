"use client";
import React, { useState, useEffect } from "react";
import { FiShoppingCart, FiMenu, FiX, FiSearch } from "react-icons/fi";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0); // null so SSR matches

  // Set cart count only on client to avoid SSR mismatch
  useEffect(() => {
    setCartCount(); // Replace with your real logic
  }, []);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold">
           <Link href={""}>
            <span className="text-pink-500">Store-S</span>
            </Link>            
          </div>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 justify-center px-4">
            <div className="relative w-full max-w-md">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-pink-500"
              />
              <button className="absolute right-0 top-0 h-full px-4 bg-pink-500 text-white rounded-r-full hover:bg-pink-600">
                <FiSearch />
              </button>
            </div>
          </div>

          {/* Links + Cart */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href={"/"} className="text-gray-700 hover:text-pink-500">Home</Link>
            <Link href={"/store"} className="text-gray-700 hover:text-pink-500">Store</Link>

            <div className="relative">
              <FiShoppingCart className="text-2xl cursor-pointer hover:text-pink-500" />
              {cartCount !== null && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4">
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-pink-500"
            />
          </div>
          <a href="#" className="block py-2 text-gray-700 hover:text-pink-500">Home</a>
          <a href="#" className="block py-2 text-gray-700 hover:text-pink-500">Store</a>
          <div className="mt-2 flex items-center">
            <FiShoppingCart className="text-2xl" />
            {cartCount !== null && (
              <span className="ml-2 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
