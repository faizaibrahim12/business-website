"use client"
import React from "react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-700 dark:text-blue-400 mb-8">
          About Us
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-200 text-center mb-8">
          Our mission is to empower businesses with innovative digital
          solutions and expert guidance. We are passionate about helping our
          clients succeed in a rapidly evolving marketplace.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Team Member 1 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
            <Image
              src="/image/logo.png" // Make sure this exists in public folder
              alt="logo"
              className="w-20 h-20 rounded-full mb-4"
              width={80}
              height={80}
            />
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Amit Sharma
            </h3>
            <p className="text-gray-600 dark:text-gray-300">Founder & CEO</p>
          </div>

          {/* Team Member 2 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
            <Image
              src="/image/team2.png" // Make sure this exists in public folder
              alt="Team Member"
              className="w-20 h-20 rounded-full mb-4"
              width={80}
              height={80}
            />
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Priya Singh
            </h3>
            <p className="text-gray-600 dark:text-gray-300">Lead Developer</p>
          </div>

          {/* Team Member 3 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
            <Image
              src="/image/team3.png" // Make sure this exists in public folder
              alt="Team Member"
              className="w-20 h-20 rounded-full mb-4"
              width={100}
              height={223}
            />
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Rahul Verma
            </h3>
            <p className="text-gray-600 dark:text-gray-300">Business Analyst</p>
          </div>
        </div>
      </div>
    </section>
  );
}
