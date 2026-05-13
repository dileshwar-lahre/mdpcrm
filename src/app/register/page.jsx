"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {

  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      setMessage("");

      const response = await fetch(
        "/api/auth/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error);
        setLoading(false);
        return;
      }

      setMessage("Registration Successful 🚀");

      setTimeout(() => {
        router.push("/login");
      }, 2000);

    } catch (error) {

      setMessage("Something went wrong");

    } finally {

      setLoading(false);

    }
  };

  return (

    <main className="min-h-screen bg-[#07111F] flex items-center justify-center px-6">

      {/* CARD */}
      <div className="w-full max-w-md bg-[#0B1727] border border-cyan-500/20 rounded-3xl p-8 shadow-2xl">

        {/* LOGO */}
        <div className="flex justify-center mb-6">

          <img
            src="/images/mydigitalpatron.png"
            alt="Logo"
            className="w-20 h-20 object-contain"
          />

        </div>

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center text-white">
          Create Account
        </h1>

        <p className="text-gray-400 text-center mt-2">
          Start managing your ads & leads
        </p>

        {/* MESSAGE */}
        {message && (

          <div className="mt-5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm rounded-xl p-3 text-center">
            {message}
          </div>

        )}

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          {/* NAME */}
          <div>

            <label className="text-sm text-gray-300 block mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full h-12 rounded-xl bg-[#111C2D] border border-white/10 px-4 text-white outline-none focus:border-cyan-400"
            />

          </div>

          {/* EMAIL */}
          <div>

            <label className="text-sm text-gray-300 block mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full h-12 rounded-xl bg-[#111C2D] border border-white/10 px-4 text-white outline-none focus:border-cyan-400"
            />

          </div>

          {/* PASSWORD */}
          <div>

            <label className="text-sm text-gray-300 block mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full h-12 rounded-xl bg-[#111C2D] border border-white/10 px-4 text-white outline-none focus:border-cyan-400"
            />

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition-all text-black font-semibold"
          >

            {loading
              ? "Creating Account..."
              : "Create Account"}

          </button>

        </form>

        {/* LOGIN LINK */}
        <p className="text-gray-400 text-sm text-center mt-6">

          Already have an account?

          <a
            href="/login"
            className="text-cyan-400 ml-2 hover:underline"
          >
            Login
          </a>

        </p>

      </div>

    </main>
  );
}