import React from "react";
import heroImg from "../assets/messi.png";

function Hero() {
  return (
    <section className="bg-gradient-to-br from-indigo-50 to-blue-100 min-h-screen flex flex-col md:flex-row items-center justify-center px-8 py-16">
      {/* Left Section - Text */}
      <div className="flex-1 text-center md:text-left space-y-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Join the <span className="text-indigo-600">FC BARCELONA</span> ⚽
        </h1>

        <p className="text-lg text-gray-600 max-w-lg mx-auto md:mx-0">
          Experience the thrill of football like never before. Passion,
          teamwork, and energy — all led by the legend{" "}
          <span className="font-semibold">Lionel Messi</span>.
        </p>

        <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-full shadow-md transition">
            Join Now
          </button>
          <button className="border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white font-semibold py-3 px-6 rounded-full shadow-md transition">
            Learn More
          </button>
        </div>
      </div>

      {/* Right Section - Messi Image */}
      <div className="flex-1 mt-10 md:mt-0 flex justify-center relative">
        {/* Background Glow */}
        <div className="absolute w-72 h-72 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-3xl opacity-30 top-10 left-10"></div>

        {/* Messi Image */}
        <img
          src={heroImg}
          alt="Lionel Messi"
          className="w-full max-w-md rounded-2xl shadow-2xl z-10"
        />

        {/* Floating Tags */}
       
      </div>
    </section>
  );
}

export default Hero;
