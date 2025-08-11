"use client"
import React from "react";
import { FaChartLine, FaLaptopCode, FaUsers } from "react-icons/fa";

const services = [
  {
    icon: <FaChartLine className="text-blue-600 dark:text-blue-400 text-4xl" />,
    title: "Business Growth",
    description: "Strategies and solutions to accelerate your business growth and maximize ROI.",
  },
  {
    icon: <FaLaptopCode className="text-blue-600 dark:text-blue-400 text-4xl" />,
    title: "Web Development",
    description: "Custom websites and web apps built with the latest technologies for your needs.",
  },
  {
    icon: <FaUsers className="text-blue-600 dark:text-blue-400 text-4xl" />,
    title: "Consulting",
    description: "Expert advice and support to help you make informed business decisions.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-700 dark:text-blue-400 mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow p-8 flex flex-col items-center text-center">
              {service.icon}
              <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">{service.title}</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
