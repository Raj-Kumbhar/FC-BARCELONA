import React from "react";

const  Contact = (()=>{
  return (
    <section className="bg-gradient-to-b from-indigo-50 to-white py-16 px-6 md:px-20 text-gray-800">
      <div className="max-w-5xl mx-auto">
        {/* Page Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-8 text-blue-700">
          Contact Us
        </h2>

        {/* Intro */}
        <p className="text-center text-lg text-gray-700 max-w-3xl mx-auto mb-12">
          Have questions, feedback, or want to join{" "}
          <span className="font-semibold text-indigo-600">Xander Football Club</span>?  
          We’d love to hear from you! Send us a message and we’ll get back to you soon.
        </p>

        {/* Contact Form */}
        <form className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Write your message here..."
              className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-indigo-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-indigo-700 transition"
            >
              Send Message
            </button>
          </div>
        </form>

        {/* Contact Info */}
        <div className="mt-16 text-center text-gray-600">
          <p className="text-lg">
            📍 Pune, Maharashtra | ☎️ +91 98765 43210 | ✉️ contact@xanderfc.com
          </p>
          <p className="mt-4 text-gray-500 italic">
            “Play hard. Stay humble. Believe in the team.”
          </p>
        </div>
      </div>
    </section>
  );
})

export default Contact;
