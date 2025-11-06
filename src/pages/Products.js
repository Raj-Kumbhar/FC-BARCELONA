import React from "react";

function Products() {
  return (
    <section className="bg-gradient-to-b from-white to-indigo-50 py-16 px-6 md:px-20 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-blue-700">
          Club Merchandise & Products
        </h2>

        {/* Intro */}
        <p className="text-lg text-center max-w-3xl mx-auto mb-16 text-gray-700">
          Support your favorite team with official{" "}
          <span className="font-semibold text-indigo-600">FC BARCELONA Football Club</span> merchandise.  
          Show your pride both on and off the pitch!
        </p>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10">
          {/* Product 1 */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-6 flex flex-col items-center text-center">
            <img
              src="https://thumblr.uniid.it/product/166058/bdae87b6fab0.jpg?width=3840&format=webp&q=75"
              alt="Xander FC Jersey"
              className="w-56 h-56 object-cover rounded-xl mb-6"
            />
            <h3 className="text-xl font-bold text-blue-700">Official Jersey</h3>
            <p className="text-gray-600 mt-2">
              Wear the official FC BARCELONA jersey and represent the pride of champions.
            </p>
            <p className="text-indigo-600 font-semibold text-lg mt-4">₹1499</p>
            <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-6 rounded-full transition">
              Buy Now
            </button>
          </div>

          {/* Product 2 */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-6 flex flex-col items-center text-center">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5jXwDWjhfi6N-nGMQPPuKdNzUMaw88JA59A&s"
              alt="Football"
              className="w-56 h-56 object-cover rounded-xl mb-6"
            />
            <h3 className="text-xl font-bold text-blue-700">Club Football</h3>
            <p className="text-gray-600 mt-2">
              Premium football designed for durability, grip, and precision.
            </p>
            <p className="text-indigo-600 font-semibold text-lg mt-4">₹899</p>
            <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-6 rounded-full transition">
              Buy Now
            </button>
          </div>

          {/* Product 3 */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-6 flex flex-col items-center text-center">
            <img
              src="https://assets.ajio.com/medias/sys_master/root/h84/h22/10958558068766/-1117Wx1400H-460172216-blue-OUTFIT.jpg"
              alt="Water Bottle"
              className="w-56 h-56 object-cover rounded-xl mb-6"
            />
            <h3 className="text-xl font-bold text-blue-700"> Bags</h3>
            <p className="text-gray-600 mt-2">
              Carry your football gear in style with our durable, lightweight FC BARCELONA sports bag — built for players and fans alike.
            </p>
            <p className="text-indigo-600 font-semibold text-lg mt-4">₹499</p>
            <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-6 rounded-full transition">
              Buy Now
            </button>
          </div>

        {/* Product 4 - Goalkeeper Gloves */}
<div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-6 flex flex-col items-center text-center">
  <img
    src="data:image/jpeg;base64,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"
    alt="Goalkeeper Gloves"
    className="w-56 h-56 object-cover rounded-xl mb-6"
  />
  <h3 className="text-xl font-bold text-blue-700">Pro Goalkeeper Gloves</h3>
  <p className="text-gray-600 mt-2">
    Durable and flexible gloves designed for precision grip and comfort — made for serious players.
  </p>
  <p className="text-indigo-600 font-semibold text-lg mt-4">₹1299</p>
  <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-6 rounded-full transition">
    Buy Now
  </button>
</div>



          {/* Product 5 */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-6 flex flex-col items-center text-center">
            <img
              src="https://m.media-amazon.com/images/I/61Fyq8eBkiL._AC_UY1000_.jpg"
              alt="Shoes"
              className="w-56 h-56 object-cover rounded-xl mb-6"
            />
            <h3 className="text-xl font-bold text-blue-700">Training Shoes</h3>
            <p className="text-gray-600 mt-2">
              Comfortable, lightweight shoes made for high-performance training.
            </p>
            <p className="text-indigo-600 font-semibold text-lg mt-4">₹2499</p>
            <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-6 rounded-full transition">
              Buy Now
            </button>
          </div>

         {/* Product 4 - Club Hoodie */}
<div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-6 flex flex-col items-center text-center">
  <img
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdsF97boNCx5JofqK3GJy3PPxdYcLio1tOrQ&s"
    alt="Club Hoodie"
    className="w-56 h-56 object-cover rounded-xl mb-6"
  />
  <h3 className="text-xl font-bold text-blue-700">FC BARCELONA Hoodie</h3>
  <p className="text-gray-600 mt-2">
    Stay warm and stylish with our official FC BARCELONA hoodie — perfect for both players and supporters.
  </p>
  <p className="text-indigo-600 font-semibold text-lg mt-4">₹1799</p>
  <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-6 rounded-full transition">
    Buy Now
  </button>
</div>

        </div>
      </div>
    </section>
  );
}

export default Products;
