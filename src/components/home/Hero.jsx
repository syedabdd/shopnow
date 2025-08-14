import React from "react";
import Slide from "./Slide";

function Hero() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:justify-between gap-8 py-12">

          {/* Left Content */}
          <div className="text-center lg:text-left lg:w-1/2">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
              One stop solution{" "}
              <span className="text-pink-500">Store-S</span>
            </h1>
            <p className="mt-4 text-gray-600">
              Discover the latest headphones, earphones, mobiles, tablets etc.
            </p>
            <p className="mt-2 text-gray-600">
              Exclusive deals just for you!
            </p>
            <button className="mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-md shadow">
              Shop Now
            </button>
          </div>

          {/* Right Image / Slider */}
          <div className="w-full flex justify-center">
            <Slide />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
