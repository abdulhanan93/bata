"use client";
import { useState } from "react";

export default function BataPage() {
  const [active, setActive] = useState<"home" | "about" | "contact">("home");

  return (
    <div className="flex flex-col items-center min-h-screen w-full">
      {/* ✅ Navigation */}
      <nav className="flex gap-6 mt-6 fixed top-4 bg-black/80 backdrop-blur-sm px-6 py-3 rounded-lg shadow-md z-10">
        <button
          onClick={() => setActive("home")}
          className={`px-4 py-2 rounded font-medium transition ${
            active === "home" ? "bg-red-600 text-white" : "bg-gray-200"
          }`}
        >
          Home
        </button>
        <button
          onClick={() => setActive("about")}
          className={`px-4 py-2 rounded font-medium transition ${
            active === "about" ? "bg-red-600 text-white" : "bg-gray-200"
          }`}
        >
          About
        </button>
        <button
          onClick={() => setActive("contact")}
          className={`px-4 py-2 rounded font-medium transition ${
            active === "contact" ? "bg-red-600 text-white" : "bg-gray-200"
          }`}
        >
          Contact
        </button>
      </nav>

      {/* 🏡 Home Section */}
      {active === "home" && (
        <section
          className="flex flex-col items-center justify-center text-center h-screen w-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url('ss.jpg')",
          }}
        >
          <div className="bg-black/50 p-8 rounded-md">
            <h1 className="text-5xl font-bold text-white">Welcome to Bata</h1>
            <p className="text-lg text-white-200 mt-8 max-w-2xl">
              Step into comfort and style — explore the latest Bata footwear collection today!
            </p>
          </div>
        </section>
      )}

      {/* 👟 About Section */}
      {active === "about" && (
        <section className="pt-24 pb-12 px-6 text-center w-full max-w-5xl">
          <h2 className="text-4xl font-bold mb-8 text-red-600">Our Shoe Collection</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
            {[
              "leather.jpg",
              "loofer.jpg",
              "green.jpg",
              "joger.jpg",
              "yellow.jpg",
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Bata Shoe"
                className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
              />
            ))}
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-3 text-gray-800">Our Stockists</h3>
            <ul className="space-y-2 text-gray-700">
              <li>🏬 Bata Showroom – lahore</li>
              <li>🏬 Bata Store – faislabad</li>
              <li>🏬 Bata Outlet – islamabad</li>
              <li>🏬 Bata shoes – karachi</li>
            </ul>
          </div>
        </section>
      )}

      {/* 📩 Contact Section */}
      {active === "contact" && (
        <section className="pt-24 pb-12 text-center w-full max-w-md">
          <h2 className="text-4xl font-bold mb-6 text-red-600">GET IN TOUCH</h2>
          <p className="mb-6 text-gray-600 text-lg">Email: contact@bata.com</p>

          <form
            className="flex flex-col gap-4 text-left px-6"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message Sent Successfully!");
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded focus:outline-red-600"
              required
            />
            <input
              type="text"
              placeholder="Father's Name"
              className="border p-3 rounded focus:outline-red-600"
              required
            />
            <textarea
              placeholder="Your Message"
              className="border p-3 rounded h-28 focus:outline-red-600"
              required
            ></textarea>
            <button
              type="submit"
              className="bg-red-600 text-white py-3 rounded hover:bg-red-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
