import React from 'react'

export default function Herosection() {
  return (
    <div className="flex items-center justify-center h-68 bg-gradient-to-r from-purple-500 to-pink-500 text-white mt-8 md:mt-2">
    <div className="text-center p-8 bg-white/10 backdrop-blur-md rounded-xl shadow-lg">
      <h1 className="text-4xl font-bold mb-4">Welcome, masterPhyo! 👋</h1>
      <p className="text-lg mb-6">
        We're glad to see you here. Start exploring your dashboard or
        customize your profile.
      </p>
      <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-100 transition">
        Get Started
      </button>
    </div>
  </div>
  )
}
