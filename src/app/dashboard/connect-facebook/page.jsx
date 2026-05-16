"use client";

import { useState } from "react";
import { FaTimes, FaFacebook } from "react-icons/fa";

export default function Page() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="w-[420px] bg-[#0B1220] border border-blue-500/20 rounded-2xl p-6 relative shadow-2xl">

        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 text-gray-400 hover:text-white"
        >
          <FaTimes />
        </button>

        <div className="flex justify-center mb-4">
          <FaFacebook className="text-blue-500 text-4xl" />
        </div>

        <h1 className="text-xl font-bold text-center text-blue-400">
          Connect Facebook
        </h1>

        <p className="text-center text-gray-400 text-sm mt-2">
          Manage ads, campaigns & leads from Facebook in one dashboard
        </p>

        <button className="w-full mt-6 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition">
          Continue with Facebook
        </button>

      </div>

    </div>
  );
}