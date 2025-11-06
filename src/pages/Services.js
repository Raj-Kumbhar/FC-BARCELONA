import React from "react";

function Services() {
  return (
    <section className="bg-gradient-to-b from-white to-indigo-50 py-16 px-6 md:px-20 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-blue-700">
          Our Services
        </h2>

        {/* Intro */}
        <p className="text-lg text-center max-w-3xl mx-auto mb-16 text-gray-700">
          At <span className="font-semibold text-indigo-600">FC BARCELONA Football Club</span>, 
          we’re more than just a team — we’re a community. From training programs to tournaments, 
          we offer professional and youth-level opportunities for every football enthusiast.
        </p>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition">
            <div className="text-indigo-600 text-5xl mb-4">⚽</div>
            <h3 className="text-2xl font-bold mb-3">Player Training</h3>
            <p className="text-gray-600">
              Professional coaching sessions designed to build core strength, 
              agility, and tactical understanding for players of all skill levels.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition">
            <div className="text-indigo-600 text-5xl mb-4">🏆</div>
            <h3 className="text-2xl font-bold mb-3">Tournaments & Leagues</h3>
            <p className="text-gray-600">
              Participate in local and regional football leagues that 
              test your skills and foster competitive spirit.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition">
            <div className="text-indigo-600 text-5xl mb-4">🤝</div>
            <h3 className="text-2xl font-bold mb-3">Membership Program</h3>
            <p className="text-gray-600">
              Join our exclusive membership to enjoy early access to matches, 
              club merchandise discounts, and special training sessions.
            </p>
          </div>
        </div>

        {/* Extra Section */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-blue-700 mb-4">Community Development</h3>
          <p className="text-gray-700 max-w-2xl mx-auto">
            We believe in giving back to the community. Our outreach programs help young 
            children develop not only as players but as disciplined and confident individuals.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Services;
