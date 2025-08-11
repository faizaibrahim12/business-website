"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
	{ name: "Home", href: "#home" },
	{ name: "Services", href: "#services" },
	{ name: "About", href: "#about" },
	{ name: "Contact", href: "#contact" },
];

export default function Navbar() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [darkMode, setDarkMode] = useState(false);

	React.useEffect(() => {
		if (darkMode) {
			document.documentElement.classList.add("dark");
		} else {
			document.documentElement.classList.remove("dark");
		}
	}, [darkMode]);

	return (
		<nav className="w-full fixed top-0 left-0 z-50 bg-white dark:bg-gray-900 shadow-md transition-colors duration-300">
			<div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
				<div className="flex items-center gap-2">
					<Image src="/image/images.jpg" alt="Logo" width={40} height={40} />
					<span className="font-bold text-xl text-blue-600 dark:text-blue-400">Business</span>
				</div>
				<div className="hidden md:flex gap-8">
					{navLinks.map(link => (
						<a key={link.name} href={link.href} className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors duration-200">
							{link.name}
						</a>
					))}
				</div>
				<div className="flex items-center gap-4">
					<button
						aria-label="Toggle dark mode"
						onClick={() => setDarkMode(!darkMode)}
						className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
					>
						{darkMode ? "🌙" : "☀️"}
					</button>
					<button
						aria-label="Open menu"
						className="md:hidden p-2 rounded bg-gray-100 dark:bg-gray-800"
						onClick={() => setMenuOpen(!menuOpen)}
					>
						<span className="text-2xl">☰</span>
					</button>
				</div>
			</div>
			{menuOpen && (
				<div className="md:hidden bg-white dark:bg-gray-900 px-4 py-2 flex flex-col gap-2">
					{navLinks.map(link => (
						<a key={link.name} href={link.href} className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors duration-200">
							{link.name}
						</a>
					))}
				</div>
			)}
		</nav>
	);
}
