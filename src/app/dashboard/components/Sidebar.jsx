"use client";

import {
  FaBars,
  FaHome,
  FaUsers,
  FaBullhorn,
  FaChartBar,
  FaFileAlt,
  FaCog,
  FaTimes,
} from "react-icons/fa";

export default function Sidebar({ collapsed, setCollapsed }) {

  const menu = [
    { name: "Dashboard", icon: <FaHome /> },
    { name: "Leads", icon: <FaUsers /> },
    { name: "Campaigns", icon: <FaBullhorn /> },
    { name: "Reports", icon: <FaFileAlt /> },
    { name: "Analytics", icon: <FaChartBar /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-[#0B1220] border-r border-cyan-500/10 transition-all duration-300 z-50
      ${collapsed ? "w-20" : "w-64"}`}
    >

      {/* TOP LOGO + TOGGLE */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">

        {!collapsed && (
          <div className="text-cyan-400 font-bold text-lg">
            AdsCRM
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-cyan-400 text-lg hover:text-cyan-300"
        >
          {collapsed ? <FaBars /> : <FaTimes />}
        </button>

      </div>

      {/* MENU */}
      <div className="p-3 space-y-2">

        {menu.map((item, i) => (
          <button
            key={i}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-gray-300 hover:bg-cyan-500/10 hover:text-cyan-400 transition"
          >

            <span className="text-lg">{item.icon}</span>

            {!collapsed && (
              <span className="text-sm font-medium">
                {item.name}
              </span>
            )}

          </button>
        ))}

      </div>

    </aside>
  );
}