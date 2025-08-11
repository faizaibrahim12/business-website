import React from "react";

export default function Hero() {
  return (
    <section id="home" className="w-full flex flex-col items-center justify-center py-24 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <h1 className="text-4xl md:text-6xl font-bold text-blue-700 dark:text-blue-400 mb-4 text-center">Grow Your Business With Us</h1>
      <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 mb-8 text-center max-w-2xl">We provide modern solutions to help your business thrive in the digital age. Discover our services and let us help you reach new heights.</p>
      <a href="#contact" className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold shadow hover:bg-blue-700 transition-colors">Get Started</a>
    </section>
  );
}

