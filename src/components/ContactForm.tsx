"use client";
import React, { useState } from "react";

export default function ContactForm() {
	const [form, setForm] = useState({ name: "", email: "", message: "" });
	const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
	const [success, setSuccess] = useState("");

	const validate = () => {
		const newErrors: { name?: string; email?: string; message?: string } = {};
		if (!form.name.trim()) newErrors.name = "Name is required.";
		if (!form.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) newErrors.email = "Valid email required.";
		if (!form.message.trim()) newErrors.message = "Message is required.";
		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!validate()) return;
		// TODO: Send to backend API
		setSuccess("Thank you for contacting us!");
		setForm({ name: "", email: "", message: "" });
	};

	return (
		<section id="contact" className="py-20 bg-white dark:bg-gray-900">
			<div className="max-w-xl mx-auto px-4">
				<h2 className="text-3xl md:text-4xl font-bold text-center text-blue-700 dark:text-blue-400 mb-8">Contact Us</h2>
				<form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
					<input
						type="text"
						name="name"
						placeholder="Your Name"
						value={form.name}
						onChange={handleChange}
						className="p-3 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
					/>
					{errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}
					<input
						type="email"
						name="email"
						placeholder="Your Email"
						value={form.email}
						onChange={handleChange}
						className="p-3 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
					/>
					{errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}
					<textarea
						name="message"
						placeholder="Your Message"
						value={form.message}
						onChange={handleChange}
						rows={5}
						className="p-3 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
					/>
					{errors.message && <span className="text-red-500 text-sm">{errors.message}</span>}
					<button type="submit" className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold shadow hover:bg-blue-700 transition-colors">Send Message</button>
					{success && <span className="text-green-600 text-sm text-center">{success}</span>}
				</form>
			</div>
		</section>
	);
}
