"use client";

import { useState } from "react";
import { FaTimes, FaGoogle } from "react-icons/fa";

export default function Page() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="w-[420px] bg-[#0B1220] border border-yellow-500/20 rounded-2xl p-6 relative shadow-2xl">

        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 text-gray-400 hover:text-white"
        >
          <FaTimes />
        </button>

        <div className="flex justify-center mb-4">
          <FaGoogle className="text-yellow-400 text-4xl" />
        </div>

        <h1 className="text-xl font-bold text-center text-yellow-400">
          Connect Google Business
        </h1>

        <p className="text-center text-gray-400 text-sm mt-2">
          Manage Google Ads, business profile & analytics in one place
        </p>

        <button className="w-full mt-6 py-3 bg-yellow-400 text-black font-medium rounded-lg hover:bg-yellow-500 transition">
          Continue with Google
        </button>

      </div>

    </div>
  );
}