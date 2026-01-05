import React from "react";
import heroImage from "../assets/inven.png"; // 👈 Import your image

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="flex justify-between items-center px-10 py-5 shadow-md bg-white">
        <h1 className="text-2xl font-bold text-blue-600">InventoryPro</h1>
        <nav className="space-x-6">
          <a href="/login" className="text-gray-700 hover:text-blue-600">
            Login
          </a>
          <a href="/signup" className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700">
            Sign Up
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="grid md:grid-cols-2 gap-10 items-center px-10 py-20">
        {/* Left Text */}
        <div>
          <h2 className="text-4xl font-bold text-gray-800 leading-snug">
            Smarter Inventory Management for <span className="text-blue-600">Your Business</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Track stock, manage vendors, predict demand, and never run out of products again — all in one AI-powered
            platform.
          </p>
          <div className="mt-6 space-x-4">
            <a href="/signup" className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
              Get Started
            </a>
            <a href="#features" className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg shadow hover:bg-blue-50">
              Learn More
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img src={heroImage} alt="Inventory Management" className="w-full max-w-md rounded-lg shadow-lg" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-10 py-16 bg-white">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">Features You’ll Love</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
            <h4 className="font-bold text-xl text-blue-600">📦 Stock Tracking</h4>
            <p className="mt-2 text-gray-600">Monitor stock levels in real-time and avoid overstocking or shortages.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
            <h4 className="font-bold text-xl text-blue-600">🤖 AI Predictions</h4>
            <p className="mt-2 text-gray-600">Use AI to predict demand and get smart restocking alerts.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
            <h4 className="font-bold text-xl text-blue-600">📊 Vendor & Orders</h4>
            <p className="mt-2 text-gray-600">Easily manage suppliers, automate purchase orders, and streamline workflow.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
            <h4 className="font-bold text-xl text-blue-600">📊 Role-Based Access Control</h4>
            <p className="mt-2 text-gray-600">Admin can create and manage user roles staff, managers.
           Restrict or allow specific features based on roles.</p>
          </div>

          <div className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
            <h4 className="font-bold text-xl text-blue-600">📊 Detailed Analytics Dashboard</h4>
            <p className="mt-2 text-gray-600">View sales reports, stock trends, and demand predictions.AI-powered analytics to forecast low-stock products.</p>
          </div>
           <div className="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition">
            <h4 className="font-bold text-xl text-blue-600">Expiry & Return Management ⏳</h4>
            <p className="mt-2 text-gray-600">Track product expiry dates and send alerts.Manage returns, damaged stock, or expired items.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
