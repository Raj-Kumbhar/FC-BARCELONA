import React from "react";

function Works() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 to-white py-16 px-6 md:px-20 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-blue-700">
          Our Works & Highlights
        </h2>

        {/* Intro */}
        <p className="text-lg text-center max-w-3xl mx-auto mb-16 text-gray-700">
          Take a look at some of the incredible moments and achievements of{" "}
          <span className="font-semibold text-indigo-600"> FC BARCELONA Football Club</span>.  
          From thrilling victories to unforgettable matches, every moment tells a story of teamwork and passion.
        </p>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          {/* Image 1 */}
          <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
            <img
              src="https://imageio.forbes.com/specials-images/imageserve/6474565b2377758094569955/FC-Barcelona-could-still-be-temporarily-suspended-from-the-Champions-League-/960x0.jpg?format=jpg&width=960"
              alt="Match Celebration"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 bg-white">
              <h3 className="font-bold text-xl text-blue-700">Championship Victory</h3>
              <p className="text-gray-600 text-sm mt-2">
                Our team lifting the regional cup with pride and unity.
              </p>
            </div>
          </div>

          {/* Image 2 */}
          <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
            <img
              src="https://images.unsplash.com/photo-1527950285759-4d9f1b69c461?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zm9vdGJhbGwlMjB0cmFpbmluZ3xlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
              alt="Training Session"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 bg-white">
              <h3 className="font-bold text-xl text-blue-700">Intense Training</h3>
              <p className="text-gray-600 text-sm mt-2">
                Pre-season training sessions that shape champions.
              </p>
            </div>
          </div>

          {/* Image 3 */}
          <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
            <img
              src="https://cdn.mos.cms.futurecdn.net/5YdoxRDm6ajjjgKd2Ciyfj.jpg"
              alt="Team Spirit"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 bg-white">
              <h3 className="font-bold text-xl text-blue-700">Team Spirit</h3>
              <p className="text-gray-600 text-sm mt-2">
                Together we win — a family united by football passion.
              </p>
            </div>
          </div>

          {/* Image 4 */}
          <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
            <img
              src="https://www.shutterstock.com/image-photo/action-sport-outdoors-group-kids-260nw-1797567688.jpg"
              alt="Youth Program"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 bg-white">
              <h3 className="font-bold text-xl text-blue-700">Youth Development</h3>
              <p className="text-gray-600 text-sm mt-2">
                Training the next generation of football talent at  FC BARCELONA.
              </p>
            </div>
          </div>

          {/* Image 5 */}
          <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
            <img
              src="https://www.shutterstock.com/shutterstock/photos/2231463689/display_1500/stock-vector-soccer-football-friendly-match-exhibition-game-logo-icon-sign-symbol-poster-design-concept-2231463689.jpg"
              alt="Friendly Match"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 bg-white">
              <h3 className="font-bold text-xl text-blue-700">Friendly Match</h3>
              <p className="text-gray-600 text-sm mt-2">
                Building friendships through friendly matches and sportsmanship.
              </p>
            </div>
          </div>

          {/* Image 6 */}
          <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
            <img
              src="https://images.squarespace-cdn.com/content/v1/58ee0b551e5b6c8ff18b94ad/3071f1c3-4fd7-41ef-a400-214eecbaafe0/Messi+World+Cup+Argentina.jpg"
              alt="Trophy Ceremony"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 bg-white">
              <h3 className="font-bold text-xl text-blue-700">Trophy Ceremony</h3>
              <p className="text-gray-600 text-sm mt-2">
                Celebrating our success with supporters who make it possible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Works;
