"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

function Slide() {
  const images = [
    "https://images.pexels.com/photos/2942361/pexels-photo-2942361.jpeg",
    "https://images.pexels.com/photos/276452/pexels-photo-276452.jpeg",
    "https://images.pexels.com/photos/394565/pexels-photo-394565.jpeg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // fade out
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setFade(true); // fade in
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="w-full flex justify-center px-4">
      <div
        className={`relative w-full max-w-5xl h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] transition-opacity duration-500 ${
          fade ? "opacity-100" : "opacity-0"
        }`}
      >
        <Image
          src={images[currentIndex]}
          alt="Product"
          fill
          className="object-contain"
          priority
          sizes="(max-width: 640px) 100vw,
                 (max-width: 1024px) 90vw,
                 800px"
        />
      </div>
    </div>
  );
}

export default Slide;
