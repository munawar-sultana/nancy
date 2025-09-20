"use client";

import React from "react";
import Link from "next/link";

const Home: React.FC = () => {
  return (
    <main className="min-h-screen bg-blue-50 flex flex-col items-center justify-center text-center p-6">
      <img
        src="/pool1.jpeg"
        alt="Luxury Swimming Pool"
        className="w-full max-w-3xl rounded-2xl shadow-lg mb-6"
      />
      <h1 className="text-4xl font-bold text-blue-800 mb-4">
        Welcome to Crystal Swimming Pools
      </h1>
      <p className="text-lg text-gray-600 mb-6">
        Dive into luxury, comfort, and relaxation with our world-class swimming pools.
      </p>

      <nav className="flex gap-6">
        <Link href="/about" className="text-blue-700 font-semibold hover:underline">
          About
        </Link>
        <Link href="/contact" className="text-blue-700 font-semibold hover:underline">
          Contact
        </Link>
      </nav>
    </main>
  );
};

export default Home;
