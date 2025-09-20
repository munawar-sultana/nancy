"use client";

import React from "react";
import Link from "next/link";

const About: React.FC = () => {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      <img
        src="/pool2.jpeg"
        alt="About Our Swimming Pools"
        className="w-full max-w-2xl rounded-2xl shadow-lg mb-6"
      />
      <h2 className="text-3xl font-bold text-blue-800 mb-4">About Us</h2>
      <p className="text-lg text-gray-600 max-w-2xl mb-6">
        We design and build premium swimming pools tailored to your lifestyle. 
        With years of experience, our team ensures the highest quality and comfort.
      </p>
      <Link href="/" className="text-blue-700 font-semibold hover:underline">
        ← Back Home
      </Link>
    </main>
  );
};

export default About;
