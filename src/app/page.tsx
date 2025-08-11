"use client"
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import About from "../components/About";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export default function Home() {
	return (
		<div className="font-sans min-h-screen bg-white dark:bg-gray-900">
			<Navbar />
			<main className="pt-20">
				<Hero />
				<Services />
				<About />
				<ContactForm />
			</main>
			<Footer />
		</div>
	);
}
