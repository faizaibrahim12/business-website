import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full py-8 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-200 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex gap-4 items-center">
          <span className="font-bold text-lg text-blue-600 dark:text-blue-400">BusinessName</span>
          <span className="text-sm">© {new Date().getFullYear()} All rights reserved.</span>
        </div>
        <div className="flex gap-6">
          <a href="#home" className="hover:text-blue-600 dark:hover:text-blue-400">Home</a>
          <a href="#services" className="hover:text-blue-600 dark:hover:text-blue-400">Services</a>
          <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400">About</a>
          <a href="#contact" className="hover:text-blue-600 dark:hover:text-blue-400">Contact</a>
        </div>
        <div className="flex gap-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebook className="text-xl hover:text-blue-600 dark:hover:text-blue-400" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <FaTwitter className="text-xl hover:text-blue-600 dark:hover:text-blue-400" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin className="text-xl hover:text-blue-600 dark:hover:text-blue-400" />
          </a>
        </div>
      </div>
    </footer>
  );
}
