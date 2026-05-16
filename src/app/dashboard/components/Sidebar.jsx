"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  FaBars,
  FaHome,
  FaUsers,
  FaBullhorn,
  FaChartBar,
  FaFileAlt,
  FaCog,
  FaTimes,
  FaFacebook,
  FaInstagram,
  FaGoogle,
} from "react-icons/fa";

export default function Sidebar({
  collapsed,
  setCollapsed,
}) {

  const router = useRouter();

  // HYDRATION SAFE
  const [mounted, setMounted] =
    useState(false);

  // CONNECT DROPDOWN
  const [connectOpen, setConnectOpen] =
    useState(false);

  // GOOGLE ADS STATUS
  const [
    googleAdsConnected,
    setGoogleAdsConnected,
  ] = useState(false);

  const [
    googleAdsName,
    setGoogleAdsName,
  ] = useState("");

  // LOAD USER DATA
  useEffect(() => {

    setMounted(true);

    try {

      // =========================
      // URL PARAMS CHECK
      // =========================

      const params =
        new URLSearchParams(
          window.location.search
        );

      const connected =
        params.get(
          "googleAdsConnected"
        );

      const name =
        params.get(
          "googleAdsName"
        );

      // =========================
      // UPDATE LOCAL STORAGE
      // =========================

      if (
        connected === "true"
      ) {

        let user = {};

        const oldUser =
          localStorage.getItem(
            "user"
          );

        if (oldUser) {

          user =
            JSON.parse(oldUser);

        }

        user.googleAdsConnected =
          true;

        user.googleAdsName =
          name || "";

        localStorage.setItem(
          "user",
          JSON.stringify(user)
        );

      }

      // =========================
      // LOAD USER FROM STORAGE
      // =========================

      const userData =
        localStorage.getItem(
          "user"
        );

      if (!userData) return;

      const user =
        JSON.parse(userData);

      // =========================
      // GOOGLE ADS STATUS
      // =========================

      if (
        user?.googleAdsConnected
      ) {

        setGoogleAdsConnected(
          true
        );

        setGoogleAdsName(
          user?.googleAdsName ||
          user?.name ||
          ""
        );

      }

    }

    catch (error) {

      console.log(
        "Sidebar Error ❌",
        error
      );

    }

  }, []);

  // MENU
  const menu = [

    {
      name: "Dashboard",
      icon: <FaHome />,
      path: "/dashboard",
    },

    {
      name: "Leads",
      icon: <FaUsers />,
      path: "/dashboard/leads",
    },

    {
      name: "Campaigns",
      icon: <FaBullhorn />,
      path: "/dashboard/campaigns",
    },

    {
      name: "Reports",
      icon: <FaFileAlt />,
      path: "/dashboard/reports",
    },

    {
      name: "Analytics",
      icon: <FaChartBar />,
      path: "/dashboard/analytics",
    },

    {
      name: "Settings",
      icon: <FaCog />,
      path: "/dashboard/settings",
    },

  ];

  // SSR SAFE
  if (!mounted) {

    return (
      <aside className="fixed top-16 left-0 h-[calc(100vh-64px)] w-20 bg-[#0B1220] border-r border-cyan-500/10" />
    );

  }

  return (

    <aside
      className={`fixed top-16 left-0 h-[calc(100vh-64px)] bg-[#0B1220] border-r border-cyan-500/10 transition-all duration-300 z-40 overflow-y-auto ${
        collapsed
          ? "w-20"
          : "w-64"
      }`}
    >

      {/* TOP */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">

        {!collapsed && (

          <div className="text-cyan-400 font-bold text-lg">

            AdsCRM

          </div>

        )}

        <button
          onClick={() =>
            setCollapsed(
              !collapsed
            )
          }
          className="text-cyan-400 text-lg hover:text-cyan-300"
        >

          {collapsed
            ? <FaBars />
            : <FaTimes />}

        </button>

      </div>

      {/* MENU */}
      <div className="p-3 space-y-2">

        {/* CONNECT BOX */}
        <div className="bg-cyan-500/5 border border-cyan-500/10 rounded-xl overflow-hidden">

          {/* CONNECT HEADER */}
          <button
            onClick={() =>
              setConnectOpen(
                !connectOpen
              )
            }
            className="w-full flex items-center justify-between px-3 py-3 hover:bg-cyan-500/10 transition"
          >

            <div className="flex items-center gap-3 text-cyan-400">

              <FaGoogle />

              {!collapsed && (

                <span className="font-medium text-sm">

                  Connect Channels

                </span>

              )}

            </div>

            {!collapsed && (

              <span className="text-xs text-cyan-400">

                {connectOpen
                  ? "▼"
                  : "▶"}

              </span>

            )}

          </button>

          {/* DROPDOWN */}
          {connectOpen &&
            !collapsed && (

            <div className="px-2 pb-2 space-y-1">

              {/* FACEBOOK */}
              <button
             onClick={() => {
  window.location.href = "/api/auth/facebook";
}}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-blue-500/10 transition"
              >

                <div className="flex items-center gap-2 text-gray-300 text-sm">

                  <FaFacebook className="text-blue-500" />

                  Facebook

                </div>

                <span className="text-xs text-cyan-400">

                  Connect

                </span>

              </button>

              {/* INSTAGRAM */}
            <button
  onClick={() => {
    window.location.href = "/api/auth/instagram";
  }}
  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-pink-500/10 transition"
>
  <div className="flex items-center gap-2 text-gray-300 text-sm">
    <FaInstagram className="text-pink-500" />
    <span>Instagram</span>
  </div>

  <span className="text-xs text-cyan-400">
    Connect
  </span>
</button>

              {/* GOOGLE ADS */}
              <div className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-yellow-500/10 transition">

                <div className="flex items-center gap-2 text-gray-300 text-sm">

                  <FaGoogle className="text-yellow-400" />

                  <div className="flex flex-col">

                    <span>

                      Google Ads

                    </span>

                    {googleAdsConnected && (

                      <span className="text-[10px] text-green-400 truncate max-w-[120px]">

                        {googleAdsName}

                      </span>

                    )}

                  </div>

                </div>

                {googleAdsConnected ? (

                  <span className="text-xs text-green-400 font-medium">

                    Connected ✅

                  </span>

                ) : (

                  <button
                    onClick={() => {

                      window.location.href =
                        "/api/auth/google-ads";

                    }}
                    className="text-xs text-cyan-400 hover:text-cyan-300"
                  >

                    Connect

                  </button>

                )}

              </div>

            </div>

          )}

        </div>

        {/* MENU ITEMS */}
        {menu.map(
          (item, i) => (

            <button
              key={i}
              onClick={() =>
                router.push(
                  item.path
                )
              }
              className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-gray-300 hover:bg-cyan-500/10 hover:text-cyan-400 transition"
            >

              <span className="text-lg">

                {item.icon}

              </span>

              {!collapsed && (

                <span className="text-sm font-medium">

                  {item.name}

                </span>

              )}

            </button>

          )
        )}

      </div>

    </aside>

  );

}