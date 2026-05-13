"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const [toolsOpen, setToolsOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);

  return (
    <nav className="w-full bg-[#0B1220] border-b border-cyan-500/10">

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img
            src="/images/mydigitalpatron.png"
            className="w-10 h-10 rounded-md border border-cyan-500/20"
            alt="logo"
          />
          <h1 className="text-white font-bold text-xl">Mydigitalpatron</h1>
        </div>

        {/* MENU */}
        <div className="hidden md:flex items-center gap-10 text-sm text-gray-300">

          <button className="hover:text-cyan-400">Home</button>
          <button className="hover:text-cyan-400">About</button>
          <button className="hover:text-cyan-400">Services</button>

          {/* TOOLS */}
          <div
            className="relative"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => {
              // small delay so click works smoothly
              setTimeout(() => setToolsOpen(false), 150);
            }}
          >
            <button className="hover:text-cyan-400 flex items-center gap-1">
              Tools <span className="text-xs">▼</span>
            </button>

            {toolsOpen && (
              <div
                className="absolute top-10 left-0 w-44 bg-[#111827] border border-cyan-500/10 rounded-xl shadow-lg overflow-hidden z-50"
                onMouseEnter={() => setToolsOpen(true)}
              >
                <div className="px-4 py-2 hover:bg-cyan-500/10 cursor-pointer">
                  CRM
                </div>
                <div className="px-4 py-2 hover:bg-cyan-500/10 cursor-pointer">
                  Payroll
                </div>
              </div>
            )}
          </div>

          {/* CONNECT */}
          <div
            className="relative"
            onMouseEnter={() => setConnectOpen(true)}
            onMouseLeave={() => {
              setTimeout(() => setConnectOpen(false), 150);
            }}
          >
            <button className="hover:text-cyan-400 flex items-center gap-1">
              Connect <span className="text-xs">▼</span>
            </button>

            {connectOpen && (
              <div
                className="absolute top-10 left-0 w-52 bg-[#111827] border border-cyan-500/10 rounded-xl shadow-lg overflow-hidden z-50"
                onMouseEnter={() => setConnectOpen(true)}
              >
                <div className="px-4 py-2 hover:bg-cyan-500/10 cursor-pointer">
                  📸 Instagram
                </div>
                <div className="px-4 py-2 hover:bg-cyan-500/10 cursor-pointer">
                  📘 Facebook
                </div>
                <div className="px-4 py-2 hover:bg-cyan-500/10 cursor-pointer">
                  🔍 Google Business
                </div>
              </div>
            )}
          </div>

        </div>

        {/* LOGOUT */}
<button
  onClick={() => {

    // REMOVE TOKEN
    localStorage.removeItem("token");

    // OPTIONAL
    localStorage.removeItem("user");

    // REDIRECT HOME / LOGIN
    router.push("/login");

  }}
  className="px-5 py-2 rounded-xl bg-cyan-500 text-black font-medium hover:bg-cyan-600 transition"
>
  Logout
</button>
      </div>
    </nav>
  );
}