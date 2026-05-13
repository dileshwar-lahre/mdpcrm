"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="bg-[#0B1220] min-h-screen text-white">

      {/* TOP NAVBAR (FIXED HEIGHT) */}
      <Navbar />

      {/* SIDEBAR */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* MAIN CONTENT (IMPORTANT OFFSET) */}
      <main
        className={`pt-20 transition-all duration-300
        ${collapsed ? "ml-20" : "ml-64"} p-6`}
      >
        {children}
      </main>

    </div>
  );
}