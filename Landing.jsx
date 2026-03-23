import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Tilt from "react-parallax-tilt";
import hero from "../assets/hero.png";
import Register from "./Register";
const Landing = () => {
  const navigate = useNavigate();
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-950 via-indigo-950 to-black text-white overflow-x-hidden overflow-y-auto scroll-smooth">
      {showRegister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
           onClick={() => navigate("/register")}
          ></div>
          <div className="relative z-10">
            <Register onClose={() => setShowRegister(false)} />
          </div>
        </div>
      )}

      {/* GLOW BACKGROUND EFFECTS */}
      <div className="absolute w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-20 top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-emerald-500 rounded-full blur-3xl opacity-20 bottom-10 right-10"></div>

      {/* NAVBAR */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6">
        <h1 className="text-2xl font-bold text-indigo-400 tracking-wide">
          Civilytics
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#" className="hover:text-white transition">Features</a>
          <a href="#" className="hover:text-white transition">Pricing</a>
          <a href="#" className="hover:text-white transition">AI Insights</a>
          <a href="#" className="hover:text-white transition">About</a>
        </div>

        <button
          onClick={() => setShowRegister(true)}
          className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-lg font-medium transition shadow-lg shadow-indigo-500/30"
        >
          Get Started
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 text-center mt-16 px-6">
        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
          Master UPSC with <span className="text-indigo-400">AI Analytics</span>
        </h2>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg">
          Unlock your potential with personalized AI-powered insights,
          mock test analytics, smart study planner and current affairs summaries.
        </p>

        <button
         onClick={() => navigate("/register")}
          className="mt-8 bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-xl text-lg font-semibold transition shadow-lg shadow-indigo-500/40"
        >
          Start Your Free Trial
        </button>
      </section>

      {/* PREMIUM DASHBOARD IMAGE PREVIEW */}
      <section className="relative z-10 mt-20 flex justify-center px-6">
        <Tilt
          glareEnable={true}
          glareMaxOpacity={0.3}
          scale={1.05}
          transitionSpeed={1500}
          tiltMaxAngleX={10}
          tiltMaxAngleY={10}
          onClick={() => navigate("/login")}
          className="cursor-pointer"
        >
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-4 w-full max-w-6xl">

            {/* 🔥 ADD YOUR DASHBOARD IMAGE HERE */}
            <img
              src={hero}
              alt="Dashboard Preview"
              className="rounded-xl w-full object-cover"
            />

         

          </div>
        </Tilt>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 text-center mt-20 py-6 text-gray-500">
        © 2026 Civilytics. Built for UPSC Aspirants.
      </footer>

    </div>
  );
};

export default Landing;