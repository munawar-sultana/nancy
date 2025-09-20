"use client";

import React from "react";
import Link from "next/link";

const Contact: React.FC = () => {
  return (
    <main className="min-h-screen bg-blue-100 flex flex-col items-center justify-center p-6 text-center">
      <img
        src="/pool3.jpeg"
        alt="Contact Swimming Pool Experts"
        className="w-full max-w-md rounded-2xl shadow-lg mb-6"
      />
      <h2 className="text-3xl font-bold text-blue-800 mb-4">Contact Us</h2>
      <p className="text-lg text-gray-700 mb-4">
        Have questions or need a custom swimming pool design? Reach out today!
      </p>
      <p className="text-gray-600">📞 +92 3013668095</p>
      <p className="text-gray-600">📧 munawarsultana3668@gmail.com</p>

      <Link href="/" className="mt-6 text-blue-700 font-semibold hover:underline">
        ← Back Home
      </Link>
    </main>
  );
};

export default Contact;
