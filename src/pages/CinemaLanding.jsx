import React from "react";

const movies = [
  { title: "KKM", image: "https://via.placeholder.com/200x300?text=KKM", tag: "New" },
  { title: "NUN RISES", image: "https://via.placeholder.com/200x300?text=NUN", tag: "Trending" },
  { title: "JOKER", image: "https://via.placeholder.com/200x300?text=JOKER", tag: "Top Rated" },
  { title: "AVATAR", image: "https://via.placeholder.com/200x300?text=AVATAR", tag: "Sci-Fi" },
  { title: "BLACK ADAM", image: "https://via.placeholder.com/200x300?text=BLACK+ADAM", tag: "Action" },
];

const plans = [
  {
    title: "Basic Plan",
    price: "$7.99/mo",
    features: ["1 Device", "HD Available", "Limited Ads"],
  },
  {
    title: "Standard Plan",
    price: "$12.99/mo",
    features: ["2 Devices", "Full HD", "No Ads"],
  },
  {
    title: "Premium Plan",
    price: "$19.99/mo",
    features: ["4 Devices", "Ultra HD", "Offline Viewing"],
  },
];

export default function CinemaLandingPage() {
  return (
    <div className="bg-[#0f0f1b] text-white font-sans">
      {/* Navbar */}
      <nav className="p-4 md:px-12 flex justify-between items-center bg-[#15151f] shadow-lg">
        <h1 className="text-2xl font-bold text-red-500">CineMax</h1>
        <ul className="hidden md:flex gap-6 text-sm text-gray-300">
          <li className="hover:text-white cursor-pointer">Home</li>
          <li className="hover:text-white cursor-pointer">Movies</li>
          <li className="hover:text-white cursor-pointer">Plans</li>
          <li className="hover:text-white cursor-pointer">Contact</li>
        </ul>
        <button className="bg-red-500 px-4 py-2 rounded text-sm hover:bg-red-600">Subscribe</button>
      </nav>

      {/* Hero Section */}
      <section className="px-6 md:px-12 py-14 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            Watch Thrillers & Streaming Movies Anytime 🎬
          </h2>
          <p className="text-gray-400 mb-6">
            Enjoy the latest hits and timeless classics with a subscription tailored for you.
          </p>
          <div className="flex gap-4">
            <button className="bg-red-500 px-5 py-2 rounded-md hover:bg-red-600">Get Started</button>
            <button className="border border-gray-500 px-5 py-2 rounded-md hover:border-white">Learn More</button>
          </div>
        </div>
        <div className="md:w-1/2">
          <img
            src="https://image.tmdb.org/t/p/w500/kqjL17yufvn9OVLyXYpvtyrFfak.jpg"
            alt="Hero Movie"
            className="rounded-lg shadow-lg w-full"
          />
        </div>
      </section>

      {/* Movie Recommendations */}
      <section className="px-6 md:px-12 py-12">
        <h3 className="text-2xl font-bold mb-6">Now Showing</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {movies.map((movie, idx) => (
            <div key={idx} className="bg-[#1e1e2d] rounded-lg p-2 shadow hover:scale-105 transition">
              <img src={movie.image} alt={movie.title} className="rounded mb-2 w-full h-60 object-cover" />
              <div className="text-sm text-center font-semibold">{movie.title}</div>
              <div className="text-xs text-red-400 text-center">{movie.tag}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="px-6 md:px-12 py-12 bg-[#15151f]">
        <h3 className="text-2xl font-bold mb-8 text-center">Choose Your Plan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div key={idx} className="bg-[#1e1e2d] p-6 rounded-lg shadow-lg text-center">
              <h4 className="text-xl font-bold text-red-500 mb-2">{plan.title}</h4>
              <p className="text-2xl font-semibold mb-4">{plan.price}</p>
              <ul className="text-sm text-gray-300 mb-6">
                {plan.features.map((feat, i) => (
                  <li key={i} className="mb-1">• {feat}</li>
                ))}
              </ul>
              <button className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">Select</button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0d0d15] py-6 text-center text-sm text-gray-400">
        <p>© 2025 CineMax. All rights reserved.</p>
        <p>Designed by masterPhyo</p>
      </footer>
    </div>
  );
}
