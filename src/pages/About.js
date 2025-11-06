import React from "react";

function About() {
  return (
    <div className="mt-20">
      <section className="bg-gradient-to-b from-gray-50 to-white py-16 px-6 md:px-20 text-gray-800">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-8 text-blue-700">
            About FC BARCELONA Football Club
          </h2>

          {/* Intro Paragraph */}
          <p className="text-lg md:text-xl text-center mb-12 leading-relaxed text-gray-700">
            Founded in <span className="font-semibold">2012</span>, FC BARCELONA Football Club (FCB)
            was built with one goal — to unite passionate players and fans through
            the love of football. We believe in discipline, teamwork, and
            sportsmanship — both on and off the field.
          </p>

          {/* Two-column section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left side - Image */}
            <img
              src="https://wallpapers.com/images/featured/messi-celebration-r7zhm1mmr67my86e.jpg"
              alt=" FC BARCELONA"
              className="rounded-2xl shadow-lg"
            />

            {/* Right side - Text content */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-blue-600">Our Journey</h3>
              <p className="text-gray-700 mb-4">
                Over the past decade, FC BARCELONA has grown from a small local team
                into a competitive force in regional football. With dedication,
                passion, and community support, our players have made a mark on
                and off the pitch.
              </p>
              <p className="text-gray-700 mb-4">
                Our club nurtures young talent through structured coaching,
                mentoring, and real match experience. We aim to inspire the next
                generation of footballers and create a strong football culture in
                our community.
              </p>

              <h3 className="text-2xl font-bold mb-4 text-blue-600">Achievements</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>🏆 3× Regional Champions (2018, 2020, 2024)</li>
                <li>🥇 2× Youth League Winners</li>
                <li>🥈 State Cup Finalists (2022)</li>
                <li>⚽ Over 200 registered youth players trained</li>
              </ul>
            </div>
          </div>

          {/* Motto */}
          <div className="mt-16 text-center">
            <p className="text-xl italic text-gray-600">
              “One Team. One Dream. One Goal — Victory.”
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
