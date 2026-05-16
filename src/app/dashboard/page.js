"use client";
import useAuth from "@/hooks/useAuth";

export default function Dashboard() {
  useAuth();
  return (
    <div className="bg-[#0B1220] min-h-screen text-white">

      {/* CONTAINER */}
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-bold">
            CRM Dashboard
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Track Ads, Leads, Budget & Connected Accounts in one place
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

          <div className="bg-[#111827] border border-cyan-500/10 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Total Leads</p>
            <h2 className="text-3xl font-bold text-cyan-400">1,245</h2>
          </div>

          <div className="bg-[#111827] border border-cyan-500/10 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Active Campaigns</p>
            <h2 className="text-3xl font-bold text-cyan-400">18</h2>
          </div>

          <div className="bg-[#111827] border border-cyan-500/10 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Total Ad Spend</p>
            <h2 className="text-3xl font-bold text-cyan-400">₹2,45,000</h2>
          </div>

          <div className="bg-[#111827] border border-cyan-500/10 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Remaining Budget</p>
            <h2 className="text-3xl font-bold text-cyan-400">₹75,000</h2>
          </div>

        </div>

        {/* CONNECTED ACCOUNTS */}
        <div className="bg-[#111827] border border-cyan-500/10 rounded-xl p-6">

          <h2 className="text-lg font-semibold mb-4 text-cyan-400">
            Connected Channels
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <div className="p-4 rounded-lg bg-black/30 border border-cyan-500/10 hover:border-cyan-400/40 transition">
              📸 Instagram Ads
              <p className="text-green-400 text-sm mt-1">Connected</p>
            </div>

            <div className="p-4 rounded-lg bg-black/30 border border-cyan-500/10 hover:border-cyan-400/40 transition">
              📘 Facebook Ads
              <p className="text-red-400 text-sm mt-1">Not Connected</p>
            </div>

            <div className="p-4 rounded-lg bg-black/30 border border-cyan-500/10 hover:border-cyan-400/40 transition">
              🔍 Google Ads
              <p className="text-green-400 text-sm mt-1">Connected</p>
            </div>

          </div>
        </div>

        {/* ANALYTICS */}
        <div className="bg-[#111827] border border-cyan-500/10 rounded-xl p-6">

          <h2 className="text-lg font-semibold mb-4 text-cyan-400">
            Analytics Overview
          </h2>

          <div className="h-48 flex items-center justify-center text-gray-500 border border-dashed border-cyan-500/20 rounded-lg">
            📊 Leads vs Budget vs Spend Graph (Coming Soon)
          </div>

        </div>

        {/* CAMPAIGNS */}
        <div className="bg-[#111827] border border-cyan-500/10 rounded-xl p-6">

          <h2 className="text-lg font-semibold mb-4 text-cyan-400">
            Active Campaigns
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full text-sm">

              <thead className="text-gray-400 border-b border-white/10">
                <tr>
                  <th className="py-2 text-left">Campaign</th>
                  <th className="text-left">Platform</th>
                  <th className="text-left">Budget</th>
                  <th className="text-left">Status</th>
                  <th className="text-left">Leads</th>
                </tr>
              </thead>

              <tbody className="text-gray-300">

                <tr className="border-b border-white/5">
                  <td className="py-3">Real Estate Ads</td>
                  <td>Google</td>
                  <td>₹50,000</td>
                  <td className="text-green-400">Active</td>
                  <td>320</td>
                </tr>

                <tr>
                  <td className="py-3">Instagram Leads</td>
                  <td>Instagram</td>
                  <td>₹30,000</td>
                  <td className="text-green-400">Active</td>
                  <td>210</td>
                </tr>

              </tbody>

            </table>

          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="flex flex-wrap gap-4">

          <button className="px-5 py-2 bg-cyan-500 text-black rounded-lg font-medium hover:bg-cyan-600 transition">
            Connect Account
          </button>

          <button className="px-5 py-2 border border-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/10 transition">
            Create Campaign
          </button>

          <button className="px-5 py-2 border border-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/10 transition">
            View Reports
          </button>

        </div>

      </div>
    </div>
  );
}