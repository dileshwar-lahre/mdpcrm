export default function Home() {
  return (
    <main className="bg-[#0B1220] text-white min-h-screen overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0B1220]/70 backdrop-blur-md border-b border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center gap-3">

            <img
              src="/images/mydigitalpatron.png"
              alt="Logo"
              className="w-9 h-9 rounded-md object-cover"
            />

            <h1 className="text-xl font-bold tracking-wide">
              Mydigitalpatron
            </h1>

          </div>

          {/* MENU */}
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <a href="#features" className="hover:text-cyan-400 transition">Features</a>
            <a href="#pricing" className="hover:text-cyan-400 transition">Pricing</a>
            <a href="#analytics" className="hover:text-cyan-400 transition">Analytics</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>

          {/* BUTTONS */}
          <div className="flex items-center gap-3">

            <a
              href="/login"
              className="px-4 py-2 rounded-lg border border-cyan-500/30 hover:bg-cyan-500/10 transition text-sm"
            >
              Login
            </a>

            <a
              href="/dashboard"
              className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 transition text-sm font-medium text-black"
            >
              Get Started
            </a>

          </div>

        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 px-6">
        <div className="max-w-6xl mx-auto text-center">

          {/* BADGE */}
          <div className="inline-block px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs mb-6">
            🚀 Powered by Ads Intelligence CRM
          </div>

          {/* TITLE */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Track Ads, Leads & Revenue
            <span className="text-cyan-400"> in One CRM</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Manage Google Ads, Facebook Ads, Instagram Ads and all your campaigns
            from a single powerful dashboard with real-time analytics.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-10 flex justify-center gap-4">

            <a
              href="/dashboard"
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-medium rounded-xl transition"
            >
              Start Free
            </a>

            <a
              href="/login"
              className="px-6 py-3 border border-cyan-500/30 rounded-xl hover:bg-cyan-500/10 transition"
            >
              Login
            </a>

          </div>

          {/* STATS */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="p-6 rounded-xl bg-white/5 border border-cyan-500/10">
              <h2 className="text-3xl font-bold text-cyan-400">10K+</h2>
              <p className="text-gray-400 text-sm mt-2">Leads Tracked</p>
            </div>

            <div className="p-6 rounded-xl bg-white/5 border border-cyan-500/10">
              <h2 className="text-3xl font-bold text-cyan-400">500+</h2>
              <p className="text-gray-400 text-sm mt-2">Active Campaigns</p>
            </div>

            <div className="p-6 rounded-xl bg-white/5 border border-cyan-500/10">
              <h2 className="text-3xl font-bold text-cyan-400">₹2Cr+</h2>
              <p className="text-gray-400 text-sm mt-2">Ad Spend Managed</p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}